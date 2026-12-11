// Compares the public props of each registry item's Vue and React sources:
// prop names, which are optional, and default values. Used by
// tests/parity.test.ts so the two frameworks cannot drift apart unnoticed.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Props React adds for DOM pass-through that Vue gets from attrs and slots. */
const REACT_ONLY = new Set(["className", "children", "style", "ref", "asChild"]);

function parse(name, text) {
  return ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

const norm = (text) => text.replace(/\s+/g, "").replace(/'/g, '"').replace(/,([\]}])/g, "$1");

/** Members of a type literal or of a same-file interface / type alias. */
function membersOf(sf, typeNode) {
  if (!typeNode) return null;
  if (ts.isTypeLiteralNode(typeNode)) return typeNode.members;
  if (ts.isTypeReferenceNode(typeNode)) {
    const name = typeNode.typeName.getText(sf);
    for (const st of sf.statements) {
      if (ts.isInterfaceDeclaration(st) && st.name.text === name) return st.members;
      if (ts.isTypeAliasDeclaration(st) && st.name.text === name) return membersOf(sf, st.type);
    }
  }
  if (ts.isParenthesizedTypeNode(typeNode)) return membersOf(sf, typeNode.type);
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    const all = typeNode.types.map((t) => membersOf(sf, t)).filter(Boolean);
    return all.length ? all.flat() : null;
  }
  return null;
}

/** A same-file type alias of a union of literals is compared by its definition. */
function resolveAlias(sf, typeNode) {
  if (ts.isTypeReferenceNode(typeNode) && !typeNode.typeArguments) {
    const name = typeNode.typeName.getText(sf);
    for (const st of sf.statements) {
      if (ts.isTypeAliasDeclaration(st) && st.name.text === name && ts.isUnionTypeNode(st.type)) return st.type.getText(sf);
    }
  }
  return typeNode.getText(sf);
}

/** Exported interfaces and object type aliases, by name, as prop maps. */
export function sharedTypes(source, isVue) {
  const text = isVue ? [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n") : source;
  const sf = parse(isVue ? "x.ts" : "x.tsx", text);
  const out = {};
  for (const st of sf.statements) {
    const exported = st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported) continue;
    if (ts.isInterfaceDeclaration(st)) out[st.name.text] = propsFromMembers(sf, st.members);
    if (ts.isTypeAliasDeclaration(st) && ts.isTypeLiteralNode(st.type)) out[st.name.text] = propsFromMembers(sf, st.type.members);
  }
  return out;
}

/** A default that names a module-level const (`items = EMPTY`) compares by its value. */
function constValue(sf, expr) {
  if (!ts.isIdentifier(expr)) return expr;
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      if (ts.isIdentifier(d.name) && d.name.text === expr.text && d.initializer) return d.initializer;
    }
  }
  return expr;
}

function propsFromMembers(sf, members) {
  const props = {};
  for (const m of members) {
    if (!ts.isPropertySignature(m) || !m.name) continue;
    const name = m.name.getText(sf).replace(/["']/g, "");
    // A prop repeated across union branches is optional if any branch says so.
    const optional = Boolean(m.questionToken) || Boolean(props[name]?.optional);
    let type = m.type ? norm(resolveAlias(sf, m.type)) : undefined;
    if (props[name]?.type && type) type = [...new Set([...props[name].type.split("|"), ...type.split("|")])].sort().join("|");
    else if (type?.includes("|")) type = type.split("|").sort().join("|");
    props[name] = { optional, default: undefined, type };
  }
  return props;
}

/** Strips Vue's `() => x` factory wrapper so it compares with React's `x`. */
function defaultText(sf, expr) {
  if (ts.isArrowFunction(expr) && !ts.isBlock(expr.body)) {
    let body = expr.body;
    while (ts.isParenthesizedExpression(body)) body = body.expression;
    return norm(body.getText(sf));
  }
  return norm(expr.getText(sf));
}

/** Vue's v-model bindings, emitted events and named slots. */
export function vueApi(source) {
  const script = source.match(/<script setup lang="ts"[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "";
  const sf = parse("x.ts", script);
  const models = [];
  const emits = [];
  const updates = [];
  const visit = (node) => {
    if (ts.isCallExpression(node)) {
      const callee = node.expression.getText(sf);
      if (callee === "defineModel") {
        const first = node.arguments[0];
        models.push(first && ts.isStringLiteral(first) ? first.text : "modelValue");
      }
      if (callee === "defineEmits") {
        for (const m of membersOf(sf, node.typeArguments?.[0]) ?? []) {
          const name = m.name?.getText(sf).replace(/["']/g, "");
          if (name && !name.startsWith("update:")) emits.push(name);
          if (name?.startsWith("update:")) updates.push(name.slice(7));
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  const slots = new Set();
  for (const m of source.matchAll(/<slot\s+name="([\w-]+)"|\$slots\.([\w]+)|slots\.([\w]+)/g)) {
    slots.add(m[1] ?? m[2] ?? m[3]);
  }
  slots.delete("default");
  // `update:x` is a v-model only when x is also a prop; otherwise it is a plain
  // event, which React spells onXChange.
  const declared = vueProps(source) ?? {};
  for (const u of updates) {
    if (u in declared) models.push(u);
    else emits.push(`${u}-change`);
  }
  return { models: [...new Set(models)], emits, slots: [...slots] };
}

export function vueProps(source) {
  const script = source.match(/<script setup lang="ts"[^>]*>([\s\S]*?)<\/script>/);
  if (!script) return null;
  const sf = parse("x.ts", script[1]);
  let result = null;
  const visit = (node) => {
    if (result) return;
    if (ts.isCallExpression(node) && node.expression.getText(sf) === "defineProps") {
      const members = membersOf(sf, node.typeArguments?.[0]);
      if (!members) return;
      result = propsFromMembers(sf, members);
      const parent = node.parent;
      if (ts.isCallExpression(parent) && parent.expression.getText(sf) === "withDefaults") {
        const defaults = parent.arguments[1];
        if (defaults && ts.isObjectLiteralExpression(defaults)) {
          for (const p of defaults.properties) {
            if (ts.isPropertyAssignment(p) && result[p.name.getText(sf)]) {
              result[p.name.getText(sf)].default = defaultText(sf, p.initializer);
            }
          }
        }
      }
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return result;
}

let program = null;
/** A type-checked program over registry/react, to see props inherited from DOM and Radix types. */
function reactProgram() {
  if (program) return program;
  const configPath = join(root, "registry/react/tsconfig.json");
  const config = ts.getParsedCommandLineOfConfigFile(configPath, {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
  program = ts.createProgram(config.fileNames, config.options);
  return program;
}

/** Every prop name the React component accepts, inherited ones included. */
function allReactPropNames(file, tag) {
  const p = reactProgram();
  const sf = p.getSourceFile(file);
  if (!sf) return new Set();
  const checker = p.getTypeChecker();
  const symbol = checker.getSymbolAtLocation(sf)?.exports?.get(tag);
  if (!symbol?.valueDeclaration) return new Set();
  const type = checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration);
  const param = type.getCallSignatures()[0]?.getParameters()[0];
  if (!param) return new Set();
  const paramType = checker.getTypeOfSymbolAtLocation(param, symbol.valueDeclaration);
  return new Set(paramType.getProperties().map((s) => s.name));
}

export function reactProps(source, tag, file) {
  const sf = parse("x.tsx", source);
  let fn = null;
  for (const st of sf.statements) {
    if (ts.isFunctionDeclaration(st) && st.name?.text === tag) fn = st;
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        if (d.name.getText(sf) !== tag || !d.initializer) continue;
        let init = d.initializer;
        // React.forwardRef(function X(props, ref) {...}) and React.memo(...)
        while (ts.isCallExpression(init) && init.arguments[0]) init = init.arguments[0];
        if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) fn = init;
      }
    }
  }
  const param = fn?.parameters[0];
  if (!param) {
    // An alias such as `export const DxDialog = Dialog.Root`: only the checker sees its props.
    if (!file) return null;
    const names = allReactPropNames(file, tag);
    if (!names.size) return null;
    const result = {};
    Object.defineProperty(result, INHERITED, { value: new Set([...names].map(camel)), enumerable: false });
    return result;
  }
  const members = membersOf(sf, param.type);
  if (!members) return null;
  const result = propsFromMembers(sf, members);
  // Defaults live in the parameter, or in `const { a = 1 } = props` when the
  // props type is a union that cannot be destructured in the signature.
  let binding = ts.isObjectBindingPattern(param.name) ? param.name : null;
  if (!binding && ts.isIdentifier(param.name) && fn.body && ts.isBlock(fn.body)) {
    for (const st of fn.body.statements) {
      if (!ts.isVariableStatement(st)) continue;
      const d = st.declarationList.declarations[0];
      let init = d?.initializer;
      while (init && (ts.isAsExpression(init) || ts.isParenthesizedExpression(init) || ts.isSatisfiesExpression(init))) init = init.expression;
      if (d && ts.isObjectBindingPattern(d.name) && init?.getText(sf) === param.name.text) binding = d.name;
    }
  }
  if (binding) {
    for (const el of binding.elements) {
      const name = (el.propertyName ?? el.name).getText(sf).replace(/["']/g, "");
      if (el.initializer && result[name]) result[name].default = norm(constValue(sf, el.initializer).getText(sf));
    }
  }
  for (const name of REACT_ONLY) delete result[name];
  if (file) {
    const inherited = new Set([...allReactPropNames(file, tag)].map(camel).filter((n) => !(n in result)));
    Object.defineProperty(result, INHERITED, { value: inherited, enumerable: false });
  }
  return result;
}

const INHERITED = Symbol("inherited");
/** Defaults that render the same as no default (Vue casts a missing boolean to false). */
const EMPTY = new Set([undefined, "undefined", "null", "false", '""']);
/** React-only escape hatches: DOM refs and ids that Vue gets through attrs and template refs. */
const reactEscapeHatch = (name) => name === "id" || /Ref$/.test(name);
/** Vue attribute names whose React spelling differs. */
const REACT_SPELLING = { for: "htmlFor" };
/** React may take a node where Vue takes a string (Vue passes rich content through a slot). */
const richer = (vueType, reactType) => vueType === "string" && /^(React\.)?ReactNode$/.test(reactType);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());

/**
 * Differences between the Vue and React APIs of one item, as readable lines.
 * Framework idioms count as equal: a Vue v-model `x` is React `x` /
 * `defaultX` / `onXChange` (`modelValue` is `value`, `checked` or `pressed`);
 * a Vue emit `select` is React `onSelect`; a Vue named slot is a React prop;
 * `ariaLabel` is `aria-label`; `for` is `htmlFor`; React may add `id` and `*Ref`
 * escape hatches; and `undefined`, `null`, `false` and `""` defaults all count as
 * no default.
 */
export function diffProps(vue, react, api = { models: [], emits: [], slots: [] }) {
  const issues = [];
  const r = {};
  for (const [name, spec] of Object.entries(react)) r[camel(name)] = spec;
  const inherited = react[INHERITED] ?? new Set();
  const v = { ...vue };
  const covered = new Set();

  for (const model of api.models) {
    const names = model === "modelValue" ? ["value", "checked", "pressed"] : [model];
    const has = (n) => n in r || inherited.has(n);
    const hit = names.find(has) ?? names.find((n) => has(`default${cap(n)}`));
    if (!hit) {
      issues.push(`v-model "${model}" has no React value prop`);
      continue;
    }
    for (const n of [hit, `default${cap(hit)}`, `on${cap(hit)}Change`, "onChange", "onValueChange"]) covered.add(n);
    delete v[model];
  }
  for (const e of api.emits) {
    const handler = `on${cap(camel(e))}`;
    if (handler in r || inherited.has(handler)) covered.add(handler);
    else issues.push(`Vue emits "${e}" but React has no ${handler}`);
  }
  for (const slot of api.slots) {
    const name = camel(slot);
    if (name in r) covered.add(name);
  }

  for (const name of Object.keys(v)) {
    const reactName = REACT_SPELLING[name] ?? name;
    if (!(reactName in r) && !inherited.has(reactName)) issues.push(`prop "${name}" is in Vue but not React`);
  }
  for (const name of Object.keys(r)) {
    if (!(name in v) && !covered.has(name) && !reactEscapeHatch(name)) issues.push(`prop "${name}" is in React but not Vue`);
  }
  for (const name of Object.keys(v)) {
    if (!r[name]) continue;
    const vd = EMPTY.has(v[name].default) ? undefined : v[name].default;
    const rd = EMPTY.has(r[name].default) ? undefined : r[name].default;
    if (v[name].optional !== r[name].optional) issues.push(`prop "${name}" is ${v[name].optional ? "optional" : "required"} in Vue but not in React`);
    if (v[name].type && r[name].type && v[name].type !== r[name].type && !richer(v[name].type, r[name].type)) issues.push(`prop "${name}" is typed ${v[name].type} in Vue, ${r[name].type} in React`);
    if (vd !== rd) issues.push(`prop "${name}" defaults to ${vd ?? "nothing"} in Vue, ${rd ?? "nothing"} in React`);
  }
  return issues;
}

/** Compares every registry item that has a single Vue SFC and a matching React export. */
export function checkParity(items) {
  const report = [];
  for (const item of items) {
    const vuePath = join(root, "registry/vue", `${item.slug}.vue`);
    const reactPath = join(root, "registry/react", `${item.slug}.tsx`);
    if (!existsSync(vuePath) || !existsSync(reactPath)) continue;
    const vueSource = readFileSync(vuePath, "utf8");
    const api = vueApi(vueSource);
    const vue = vueProps(vueSource) ?? (api.models.length || api.emits.length ? {} : null);
    const reactSource = readFileSync(reactPath, "utf8");
    // The catalog tag, else the component named after the file (avatar.tsx -> DxAvatar).
    const fileTag = `Dx${item.slug.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}`;
    const react = reactProps(reactSource, item.tag, reactPath) ?? reactProps(reactSource, fileTag, reactPath);
    if (!vue && !react) continue;
    if (!vue || !react) {
      report.push({ slug: item.slug, issues: [`props declared in ${vue ? "Vue" : "React"} only, or the React export is not named ${item.tag}`] });
      continue;
    }
    const issues = diffProps(vue, react, api);
    // Shared row/item shapes (e.g. DxSidebarGroup) must match field for field.
    const vueTypes = sharedTypes(vueSource, true);
    const reactTypes = sharedTypes(reactSource, false);
    for (const [name, fields] of Object.entries(vueTypes)) {
      if (!reactTypes[name]) continue;
      for (const line of diffProps(fields, reactTypes[name])) issues.push(`type ${name}: ${line}`);
    }
    if (issues.length) report.push({ slug: item.slug, issues });
  }
  return report;
}

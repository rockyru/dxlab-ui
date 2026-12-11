// Generates app/data/ui/registrySources.generated.ts from the real component
// files in registry/vue/*.vue and registry/react/*.tsx, so the docs code tabs
// and /r/*.json serve exactly what the site renders. It also lifts the --dx-*
// tokens out of app/assets/dxlab-ui.css for the shared `dx-tokens` item.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const OUTPUT = join(root, "app/data/ui/registrySources.generated.ts");
export const TOKEN_SOURCE = join(root, "app/assets/dxlab-ui.css");
const LIGHT_SELECTOR = ":root";
const DARK_SELECTOR = '[data-dx-surface="dark"]';

const FRAMEWORK_RUNTIME = new Set(["vue", "react", "react-dom", "react-native"]);

function packageName(spec) {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

/** Every module specifier a file loads at runtime (type-only imports excluded). */
export function importSpecifiers(source) {
  const specs = [];
  const fromRe = /^\s*(?:import|export)\s+(?!type\b)[^"';]*?\bfrom\s+["']([^"']+)["']/gm;
  const bareRe = /^\s*import\s+["']([^"']+)["']/gm;
  for (const m of source.matchAll(fromRe)) specs.push(m[1]);
  for (const m of source.matchAll(bareRe)) specs.push(m[1]);
  return specs;
}

function isLocal(spec) {
  return spec.startsWith(".") || spec.startsWith("~") || spec.startsWith("@/");
}

export function detectDependencies(source) {
  const deps = new Set();
  for (const spec of importSpecifiers(source)) {
    if (isLocal(spec)) continue;
    const name = packageName(spec);
    if (!FRAMEWORK_RUNTIME.has(name)) deps.add(name);
  }
  return [...deps].sort();
}

/** `./DxButton.vue`, `@/components/ui/button` -> `button`. */
function localSlug(spec) {
  const file = spec.split("/").pop() || "";
  return file
    .replace(/\.(vue|tsx?|jsx?)$/, "")
    .replace(/^Dx(?=[A-Z])/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

/** Other registry items this file imports (local imports that name a registry slug). */
export function detectRegistryDependencies(source, slugs, self) {
  const deps = new Set();
  for (const spec of importSpecifiers(source)) {
    if (!isLocal(spec)) continue;
    const slug = localSlug(spec);
    if (slug !== self && slugs.has(slug)) deps.add(slug);
  }
  return [...deps].sort();
}

function cssBlock(css, selector) {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`build-registry: ${selector} block not found in ${TOKEN_SOURCE}`);
  const open = css.indexOf("{", start);
  return css.slice(open + 1, css.indexOf("}", open));
}

function customProperties(block) {
  const vars = {};
  for (const m of block.matchAll(/--(dx-[\w-]+)\s*:\s*([^;]+);/g)) {
    vars[m[1]] = m[2].replace(/\s+/g, " ").trim();
  }
  return vars;
}

/** The --dx-* custom properties (light = :root, dark = the dark surface overrides). */
export function readTokens(css = readFileSync(TOKEN_SOURCE, "utf8")) {
  return {
    light: customProperties(cssBlock(css, LIGHT_SELECTOR)),
    dark: customProperties(cssBlock(css, DARK_SELECTOR)),
  };
}

function readDir(dir, ext) {
  const abs = join(root, dir);
  let files;
  try {
    files = readdirSync(abs).filter((f) => f.endsWith(ext));
  } catch {
    return {};
  }
  return Object.fromEntries(
    files.sort().map((f) => [basename(f, ext), readFileSync(join(abs, f), "utf8")]),
  );
}

export function buildRegistrySources() {
  const vue = readDir("registry/vue", ".vue");
  const react = readDir("registry/react", ".tsx");
  const slugs = [...new Set([...Object.keys(vue), ...Object.keys(react)])].sort();
  const vueSlugs = new Set(Object.keys(vue));
  const reactSlugs = new Set(Object.keys(react));
  const entries = {};
  for (const slug of slugs) {
    const e = {};
    if (vue[slug] !== undefined) {
      e.vue = vue[slug];
      e.vueDependencies = detectDependencies(vue[slug]);
      e.vueRegistryDependencies = detectRegistryDependencies(vue[slug], vueSlugs, slug);
    }
    if (react[slug] !== undefined) {
      e.react = react[slug];
      e.reactDependencies = detectDependencies(react[slug]);
      e.reactRegistryDependencies = detectRegistryDependencies(react[slug], reactSlugs, slug);
    }
    entries[slug] = e;
  }
  return entries;
}

/** React Native items in registry/native/*.tsx. They have their own catalog, not web parity. */
export function buildNativeSources() {
  const native = readDir("registry/native", ".tsx");
  const slugs = new Set(Object.keys(native));
  return Object.fromEntries(
    Object.entries(native).map(([slug, source]) => [
      slug,
      {
        source,
        dependencies: detectDependencies(source),
        registryDependencies: detectRegistryDependencies(source, slugs, slug),
      },
    ]),
  );
}

export function renderRegistrySources(
  entries = buildRegistrySources(),
  tokens = readTokens(),
  native = buildNativeSources(),
) {
  return `// AUTO-GENERATED by scripts/build-registry.mjs. Do not edit by hand.
// Edit registry/vue/*.vue, registry/react/*.tsx, registry/native/*.tsx or the --dx-* tokens in
// app/assets/dxlab-ui.css, then run \`npm run registry:build\`.

export interface RegistrySource {
  vue?: string;
  vueDependencies?: string[];
  /** Slugs of other registry items this file imports. */
  vueRegistryDependencies?: string[];
  react?: string;
  reactDependencies?: string[];
  reactRegistryDependencies?: string[];
}

/** --dx-* custom properties (names without the leading --) from app/assets/dxlab-ui.css. */
export const registryTokens: { light: Record<string, string>; dark: Record<string, string> } = ${JSON.stringify(tokens, null, 2)};

export const registrySources: Record<string, RegistrySource> = ${JSON.stringify(entries, null, 2)};

export interface NativeSource {
  source: string;
  dependencies: string[];
  /** Slugs of other native items this file imports. */
  registryDependencies: string[];
}

/** React Native items from registry/native/*.tsx. */
export const nativeSources: Record<string, NativeSource> = ${JSON.stringify(native, null, 2)};
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = renderRegistrySources();
  writeFileSync(OUTPUT, out);
  console.log(
    `registry: wrote ${Object.keys(buildRegistrySources()).length} web and ${Object.keys(buildNativeSources()).length} native component(s) to ${OUTPUT.replace(root + "/", "")}`,
  );
}

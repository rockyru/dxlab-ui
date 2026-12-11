import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import {
  buildAiComponentPrompt,
  buildShadcnCliCommand,
  buildShadcnRegistryItem,
  componentIconMap,
  dxDesignTokens,
  dxIconMap,
  dxIcons,
  uiCategories,
  uiComponents,
  uiPillars,
} from "../app/data/uiLibrary.ts";
import { blockAndTemplateComponents } from "../app/data/ui/blocks.ts";
import { chartComponents } from "../app/data/ui/charts.ts";

const composedSlugs = new Set([...chartComponents, ...blockAndTemplateComponents].map((c) => c.slug));
const composedItems = () => uiComponents.filter((c) => composedSlugs.has(c.slug));

test("DXLAB UI registry covers all 4 BoardUI pillars across 100 unique items", () => {
  assert.equal(uiComponents.length, 100);
  assert.equal(dxIcons.length, 74);
  for (const iconDef of dxIcons) {
    assert.ok(iconDef.paths.length >= 1, `Icon ${iconDef.name} missing SVG paths`);
  }
  for (const iconSlug of ["icon", "icon-set"]) {
    const entry = uiComponents.find((c) => c.slug === iconSlug);
    assert.ok(entry, `Missing icon library entry: ${iconSlug}`);
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), entry.fileName)),
      `Missing Vue component file for ${iconSlug}: ${entry.fileName}`,
    );
  }
  assert.ok(uiCategories.includes("Layouts & App Shells"));
  const shellSlugs = ["app-shell", "topbar", "sidebar", "page-header", "page-layout"];
  for (const slug of shellSlugs) {
    const entry = uiComponents.find((c) => c.slug === slug);
    assert.ok(entry, `Missing layout/shell entry: ${slug}`);
    assert.equal(entry.category, "Layouts & App Shells");
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), entry.fileName)),
      `Missing Vue component file for ${slug}: ${entry.fileName}`,
    );
  }
  const slugs = new Set<string>();
  const tags = new Set<string>();

  for (const pillar of uiPillars) {
    const count = uiComponents.filter((c) => c.pillar === pillar.key).length;
    assert.ok(count >= 4, `Expected >=4 items in pillar ${pillar.key}, got ${count}`);
  }

  for (const comp of uiComponents) {
    assert.ok(!slugs.has(comp.slug), `Duplicate slug: ${comp.slug}`);
    assert.ok(!tags.has(comp.tag), `Duplicate tag: ${comp.tag}`);
    slugs.add(comp.slug);
    tags.add(comp.tag);

    assert.ok(uiCategories.includes(comp.category), `Invalid category on ${comp.slug}`);
    assert.ok(componentIconMap[comp.slug], `Missing componentIconMap entry for ${comp.slug}`);
    assert.ok(dxIconMap[comp.icon], `Invalid icon '${comp.icon}' on ${comp.slug}`);
    assert.ok(comp.props.length >= 1, `${comp.slug} missing prop specs`);
    assert.ok(comp.a11yNotes.length >= 1, `${comp.slug} missing a11y notes`);
    assert.ok(comp.vueSource.includes("<template>"), `${comp.slug} missing Vue template`);
    assert.ok(comp.reactSource.includes("export function"), `${comp.slug} missing React export`);
  }
});

test("Shadcn registry builder outputs valid React & Vue registry-item.json payloads", () => {
  const showcaseSource = fs.readFileSync(
    path.resolve(process.cwd(), "app/components/dx/ShowcasePreview.vue"),
    "utf8",
  );

  for (const comp of uiComponents) {
    assert.ok(
      showcaseSource.includes(`slug === '${comp.slug}'`),
      `ShowcasePreview.vue missing live interactive preview for ${comp.slug}`,
    );

    const reactPayload = buildShadcnRegistryItem(comp, "react");
    assert.equal(
      reactPayload.$schema,
      "https://ui.shadcn.com/schema/registry-item.json",
    );
    assert.equal(reactPayload.name, comp.slug);
    assert.equal(reactPayload.files[0]?.path, `components/ui/${comp.slug}.tsx`);
    assert.ok(reactPayload.files[0]?.content.includes("export function"));

    const vuePayload = buildShadcnRegistryItem(comp, "vue");
    assert.ok(vuePayload.files[0]?.path.endsWith(".vue"));
    assert.ok(vuePayload.files[0]?.content.includes("<template>"));
  }
});

test("CLI command, design tokens, and AI agent prompt generator work accurately", () => {
  assert.equal(
    buildShadcnCliCommand("metric-card", "react", "https://ui.dxlab.cloud"),
    "npx shadcn@latest add https://ui.dxlab.cloud/r/metric-card.json",
  );
  assert.equal(
    buildShadcnCliCommand("metric-card", "vue", "https://ui.dxlab.cloud"),
    "npx shadcn-vue@latest add https://ui.dxlab.cloud/r/vue/metric-card.json",
  );

  assert.ok(dxDesignTokens.length >= 15);
  const sample = uiComponents[0]!;
  const prompt = buildAiComponentPrompt(sample, "react", "https://ui.dxlab.cloud");
  assert.ok(prompt.includes("npx shadcn@latest add"));
  assert.ok(prompt.includes("export function"));
});

test("registry files under registry/ are the source of truth for their catalog entries", async () => {
  // @ts-expect-error plain .mjs build script without type declarations
  const { renderRegistrySources } = await import("../scripts/build-registry.mjs");
  const generated = fs.readFileSync(
    path.resolve(process.cwd(), "app/data/ui/registrySources.generated.ts"),
    "utf8",
  );
  assert.equal(
    generated,
    renderRegistrySources(),
    "registrySources.generated.ts is stale: run `npm run registry:build`",
  );

  const radio = uiComponents.find((c) => c.slug === "radio-card");
  assert.ok(radio);
  const vueFile = fs.readFileSync(
    path.resolve(process.cwd(), "registry/vue/radio-card.vue"),
    "utf8",
  );
  const reactFile = fs.readFileSync(
    path.resolve(process.cwd(), "registry/react/radio-card.tsx"),
    "utf8",
  );

  const vueItem = buildShadcnRegistryItem(radio, "vue");
  assert.equal(vueItem.files[0]?.content, vueFile);
  assert.deepEqual(vueItem.dependencies, ["reka-ui"]);

  const reactItem = buildShadcnRegistryItem(radio, "react");
  assert.equal(reactItem.files[0]?.content, reactFile);
  assert.deepEqual(reactItem.dependencies, ["radix-ui"]);
});

test("the site renders registry components directly, with no app-side copy to drift", async () => {
  const { existsSync, readFileSync } = await import("node:fs");
  const root = new URL("../", import.meta.url);
  const config = readFileSync(new URL("nuxt.config.ts", root), "utf8");
  for (const file of ["button.vue"]) {
    assert.ok(config.includes(`"${file}"`), `${file} should be registered from registry/vue in nuxt.config.ts`);
  }
  assert.equal(existsSync(new URL("app/components/dx/Button.vue", root)), false);
  assert.ok(!readFileSync(new URL("app/assets/dxlab-ui.css", root), "utf8").includes(".dx-btn {"));
});

test("every registry slug is wired: primitives fileName and ShowcasePreview import point at registry/vue", () => {
  const root = process.cwd();
  const slugs = fs
    .readdirSync(path.resolve(root, "registry/vue"))
    .filter((f) => f.endsWith(".vue"))
    .map((f) => f.replace(/\.vue$/, ""))
    .filter((slug) => !composedSlugs.has(slug));
  assert.equal(slugs.length, 61);
  const primitives = fs.readFileSync(path.resolve(root, "app/data/ui/primitives.ts"), "utf8");
  const preview = fs.readFileSync(path.resolve(root, "app/components/dx/ShowcasePreview.vue"), "utf8");
  for (const slug of slugs) {
    const start = primitives.indexOf(`    slug: "${slug}",`);
    assert.ok(start >= 0, `primitives.ts has no entry for ${slug}`);
    const end = primitives.indexOf("    vueSource:", start);
    assert.ok(
      primitives.slice(start, end).includes(`fileName: "registry/vue/${slug}.vue"`),
      `${slug} entry must set fileName: "registry/vue/${slug}.vue"`,
    );
    // The button demo renders through the auto-registered DxButton, so it has no direct import.
    assert.ok(
      slug === "button" || preview.includes(`from "~~/registry/vue/${slug}.vue"`),
      `ShowcasePreview must import ~~/registry/vue/${slug}.vue`,
    );
    const entry = uiComponents.find((c) => c.slug === slug);
    assert.equal(entry?.fileName, `registry/vue/${slug}.vue`);
  }
});

const REGISTRY_DIRS = [
  { dir: "registry/vue", ext: ".vue", framework: "vue" as const },
  { dir: "registry/react", ext: ".tsx", framework: "react" as const },
];

function registryFiles() {
  const root = process.cwd();
  return REGISTRY_DIRS.flatMap(({ dir, ext, framework }) =>
    fs
      .readdirSync(path.resolve(root, dir))
      .filter((f) => f.endsWith(ext))
      .map((f) => ({
        file: `${dir}/${f}`,
        slug: f.slice(0, -ext.length),
        framework,
        source: fs.readFileSync(path.resolve(root, dir, f), "utf8"),
      })),
  );
}

test("dx-tokens theme item carries every --dx-* token from app/assets/dxlab-ui.css", async () => {
  // @ts-expect-error plain .mjs build script without type declarations
  const { readTokens } = await import("../scripts/build-registry.mjs");
  const { buildDxTokensRegistryItem } = await import("../app/data/uiLibrary.ts");
  const item = buildDxTokensRegistryItem();
  assert.equal(item.name, "dx-tokens");
  assert.equal(item.type, "registry:theme");
  assert.equal(item.$schema, "https://ui.shadcn.com/schema/registry-item.json");
  assert.deepEqual(item.cssVars, readTokens());

  const css = fs.readFileSync(path.resolve(process.cwd(), "app/assets/dxlab-ui.css"), "utf8");
  const rootBlock = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
  const declared = [...rootBlock.matchAll(/--(dx-[\w-]+)\s*:/g)].map((m) => m[1]);
  assert.deepEqual(Object.keys(item.cssVars?.light ?? {}).sort(), [...new Set(declared)].sort());
  for (const name of ["dx-ink", "dx-accent", "dx-line", "dx-paper", "dx-success", "dx-warning", "dx-danger"]) {
    assert.ok(item.cssVars?.light?.[name], `dx-tokens light is missing ${name}`);
    if (name !== "dx-accent") assert.ok(item.cssVars?.dark?.[name], `dx-tokens dark is missing ${name}`);
  }
  for (const value of [...Object.values(item.cssVars?.light ?? {}), ...Object.values(item.cssVars?.dark ?? {})]) {
    assert.ok(!/[\n;{}]/.test(value), `token value must be a single declaration value: ${value}`);
  }
});

test("dx-shadcn maps every standard shadcn variable onto a real --dx-* token", async () => {
  const { buildShadcnBridgeRegistryItem, buildDxTokensRegistryItem, registryItemUrl } = await import("../app/data/uiLibrary.ts");
  const origin = "http://ui.localhost:3001";
  const tokens = buildDxTokensRegistryItem().cssVars?.light ?? {};
  for (const framework of ["react", "vue"] as const) {
    const item = buildShadcnBridgeRegistryItem(framework, origin);
    assert.equal(item.name, "dx-shadcn");
    assert.equal(item.type, "registry:theme");
    assert.deepEqual(item.registryDependencies, [registryItemUrl("dx-tokens", framework, origin)]);
    // Same map in light and dark, so the dark block re-reads the dark tokens.
    assert.deepEqual(item.cssVars?.dark, item.cssVars?.light);
    const vars = item.cssVars?.light ?? {};
    for (const name of [
      "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
      "primary", "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground",
      "accent", "accent-foreground", "destructive", "border", "input", "ring", "radius",
    ]) {
      assert.ok(vars[name], `dx-shadcn is missing --${name}`);
    }
    for (const [name, value] of Object.entries(vars)) {
      const m = /^var\(--(dx-[\w-]+)\)$/.exec(value);
      assert.ok(m, `--${name} must be a single var(--dx-*): ${value}`);
      assert.ok(m[1] in tokens, `--${name} points at --${m[1]}, which dx-tokens does not define`);
    }
  }
});

test("every registry item depends on dx-tokens (and on any registry file it imports) by absolute URL", async () => {
  const { registryItemUrl } = await import("../app/data/uiLibrary.ts");
  const origin = "http://ui.localhost:3001";
  for (const comp of uiComponents) {
    for (const framework of ["react", "vue"] as const) {
      const item = buildShadcnRegistryItem(comp, framework, origin);
      const deps = item.registryDependencies ?? [];
      assert.ok(
        deps.includes(registryItemUrl("dx-tokens", framework, origin)),
        `${framework} ${comp.slug} must list dx-tokens in registryDependencies`,
      );
      for (const dep of deps) assert.match(dep, /^https?:\/\/[^/]+\/r\/(vue\/)?[\w-]+\.json$/);
    }
  }
  assert.equal(registryItemUrl("modal", "vue", origin), `${origin}/r/vue/modal.json`);
  assert.equal(registryItemUrl("modal", "react", origin), `${origin}/r/modal.json`);

  // Local imports between registry files become registryDependencies.
  for (const { slug, framework, source } of registryFiles()) {
    const comp = uiComponents.find((c) => c.slug === slug);
    assert.ok(comp, `${slug} has no catalog entry`);
    const item = buildShadcnRegistryItem(comp, framework, origin);
    const local = [...source.matchAll(/^\s*import\s+[^"']*?["']((?:\.|@\/|~)[^"']+)["']/gm)].map((m) => m[1]!);
    for (const spec of local) {
      const target = (spec.split("/").pop() ?? "")
        .replace(/\.(vue|tsx?)$/, "")
        .replace(/^Dx(?=[A-Z])/, "")
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase();
      if (target === slug || !uiComponents.some((c) => c.slug === target)) continue;
      assert.ok(
        item.registryDependencies?.includes(registryItemUrl(target, framework, origin)),
        `${framework} ${slug} imports ${spec} but does not depend on ${target}`,
      );
    }
  }
});

test("every chart, block and template is a real file in registry/vue and registry/react", () => {
  const root = process.cwd();
  const items = composedItems();
  assert.equal(items.length, 37);
  for (const { slug, vueSource, reactSource } of items) {
    const vue = path.resolve(root, `registry/vue/${slug}.vue`);
    const react = path.resolve(root, `registry/react/${slug}.tsx`);
    assert.ok(fs.existsSync(vue), `registry/vue/${slug}.vue is missing`);
    assert.ok(fs.existsSync(react), `registry/react/${slug}.tsx is missing`);
    assert.equal(vueSource, fs.readFileSync(vue, "utf8"), `${slug} Vue source must come from registry/vue`);
    assert.equal(reactSource, fs.readFileSync(react, "utf8"), `${slug} React source must come from registry/react`);
  }
});

test("Vue blocks import what they use, so they work outside Nuxt", () => {
  for (const c of composedItems()) {
    const src = c.vueSource;
    assert.ok(!/<NuxtLink\b/.test(src), `${c.slug} uses NuxtLink`);
    for (const tag of new Set([...src.matchAll(/<(Dx[A-Z]\w*)/g)].map((m) => m[1]!))) {
      assert.match(src, new RegExp(`import ${tag} from "\\./`), `${c.slug} uses <${tag}> without importing it`);
    }
    for (const api of ["ref", "computed", "watch"]) {
      if (new RegExp(`\\b${api}\\(`).test(src)) {
        assert.match(src, new RegExp(`import \\{[^}]*\\b${api}\\b[^}]*\\} from "vue"`), `${c.slug} calls ${api}() without importing it`);
      }
    }
  }
});

test("registry files avoid `typeof window` / `typeof document`", () => {
  // The server build textually replaces these with "undefined", which also hits
  // the component source stored as strings in registrySources.generated.ts and
  // breaks the build. Use globalThis.matchMedia?.(...) or similar instead.
  for (const { file, source } of registryFiles()) {
    assert.ok(!/typeof\s+(window|document)\b/.test(source), `${file} uses typeof window/document`);
  }
});

test("registry files use --dx-* tokens: no hex colour outside a var(...) fallback", () => {
  const fallback = /var\(\s*--[\w-]+\s*,\s*#[0-9a-fA-F]{3,8}\s*\)/g;
  const hex = /(?<![\w&-])#[0-9a-fA-F]{3,8}(?![\w-])/g;
  for (const { file, source } of registryFiles()) {
    let rest = source;
    // Strip innermost fallbacks repeatedly so nested var(--a, var(--b, #fff)) is covered.
    for (let prev = ""; prev !== rest; ) {
      prev = rest;
      rest = rest.replace(fallback, "var()");
    }
    const lines = rest.split("\n");
    const hits = lines
      .map((line, i) => ({ line: i + 1, found: line.match(hex) }))
      .filter((l) => l.found)
      .map((l) => `${file}:${l.line} ${l.found!.join(", ")}`);
    assert.deepEqual(hits, [], `raw hex colours must be var(--dx-<token>, <hex>):\n${hits.join("\n")}`);
  }
});

test("registry dependencies are exactly the npm packages each file imports, and all are installed", () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf8"));
  const installed = new Set([...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})]);
  const runtime = new Set(["vue", "react", "react-dom"]);
  for (const { file, slug, framework, source } of registryFiles()) {
    const imported = new Set<string>();
    const re = /^\s*(?:import|export)\s+(?!type\b)(?:[^"';]*?\bfrom\s+)?["']([^"']+)["']/gm;
    for (const m of source.matchAll(re)) {
      const spec = m[1]!;
      if (/^(\.|~|@\/)/.test(spec)) continue;
      const parts = spec.split("/");
      const name = spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
      if (!runtime.has(name)) imported.add(name);
    }
    const comp = uiComponents.find((c) => c.slug === slug);
    assert.ok(comp, `${file} has no catalog entry`);
    const item = buildShadcnRegistryItem(comp, framework);
    assert.deepEqual(item.dependencies, [...imported].sort(), `${file}: dependencies must match its imports`);
    for (const dep of imported) assert.ok(installed.has(dep), `${file} imports ${dep}, which is not in package.json`);
  }
  const datePicker = uiComponents.find((c) => c.slug === "date-picker");
  assert.ok(datePicker);
  assert.deepEqual(buildShadcnRegistryItem(datePicker, "vue").dependencies, ["@internationalized/date", "reka-ui"]);
});

test("registry and docs CSS are squircle-synced (run `node scripts/squircle.mjs`)", async () => {
  const { transformVue, transformTsx, transformCss } = await import("../scripts/squircle.mjs");
  const root = path.resolve(import.meta.dirname, "..");
  const check = (dir: string, ext: string, fn: (s: string) => string) => {
    for (const f of fs.readdirSync(path.join(root, dir)).filter((x) => x.endsWith(ext))) {
      const src = fs.readFileSync(path.join(root, dir, f), "utf8");
      assert.equal(fn(src), src, `${dir}/${f} is out of date: run node scripts/squircle.mjs`);
    }
  };
  check("registry/vue", ".vue", transformVue);
  check("registry/react", ".tsx", transformTsx);
  check("app/components/dx", ".vue", transformVue);
  const css = fs.readFileSync(path.join(root, "app/assets/dxlab-ui.css"), "utf8");
  assert.equal(transformCss(css), css, "dxlab-ui.css is out of date: run node scripts/squircle.mjs");
  assert.match(fs.readFileSync(path.join(root, "registry/vue/card.vue"), "utf8"), /@supports \(corner-shape: squircle\)/);
});

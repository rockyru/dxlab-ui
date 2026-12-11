import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { buildNativeRegistryIndex, buildNativeRegistryItem, nativeCatalog, nativeItemUrl, NATIVE_TOKENS_ITEM } from "../app/data/nativeRegistry.ts";
import { nativeSources } from "../app/data/ui/registrySources.generated.ts";

/**
 * The contract for registry/native: phone-first React Native items. They are
 * not held to web prop parity, but they share the web's data shapes, read
 * every colour from dx-tokens and stay accessible.
 */
const dir = path.join(import.meta.dirname, "../registry/native");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".tsx"));
const read = (slug: string) => fs.readFileSync(path.join(dir, `${slug}.tsx`), "utf8");
const pascal = (slug: string) => slug.replace(/(^|-)(\w)/g, (_, __, ch: string) => ch.toUpperCase());

const ALLOWED_IMPORTS = new Set(["react", "react-native", "react-native-safe-area-context", "@/lib/dx-tokens"]);

test("every native file has a catalog entry and the other way round", () => {
  assert.deepEqual(files.map((f) => f.replace(/\.tsx$/, "")).sort(), nativeCatalog.map((e) => e.slug).sort());
  assert.deepEqual(Object.keys(nativeSources).sort(), nativeCatalog.map((e) => e.slug).sort());
});

for (const { slug } of nativeCatalog) {
  test(`native ${slug} follows the contract`, () => {
    const src = read(slug);
    assert.match(src, new RegExp(`export function Dx${pascal(slug)}\\(`), "exports Dx<Name>");

    for (const m of src.matchAll(/from "([^"]+)"/g)) {
      const spec = m[1]!;
      const ok = ALLOWED_IMPORTS.has(spec) || (spec.startsWith("./") && files.includes(`${spec.slice(2)}.tsx`));
      assert.ok(ok, `imports ${spec}`);
    }
    assert.match(src, /useDxColors\(\)/, "colours come from dx-tokens");

    // Web-only leftovers.
    for (const bad of [/className=/, /var\(--/, /onClick=/, /react-dom/, /aria-[a-z]+=/]) {
      assert.doesNotMatch(src, bad);
    }

    // Colour literals only for shadows and the sheet's backdrop, which are the same in both themes.
    for (const line of src.split("\n")) {
      if (/["']#[0-9a-f]{3,8}["']/i.test(line)) {
        assert.match(line, /shadowColor|backgroundColor: "#000"/, `hard-coded colour: ${line.trim()}`);
      }
    }

    // Every pressable says what it is to screen readers.
    for (const m of src.matchAll(/<Pressable\b/g)) {
      const tag = src.slice(m.index, src.indexOf(">\n", m.index));
      assert.match(tag, /accessibilityRole=/, `a Pressable in ${slug} has no accessibilityRole`);
    }
  });
}

function interfaceFields(src: string, name: string): string[] | undefined {
  const start = src.indexOf(`export interface ${name} `);
  if (start < 0) return undefined;
  let depth = 0;
  let i = src.indexOf("{", start);
  const open = i;
  for (; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}" && --depth === 0) break;
  }
  const body = src.slice(open + 1, i);
  return [...body.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]!).sort();
}

test("native items with a web twin keep its data shapes", () => {
  const shapes: Record<string, string[]> = {
    "tool-approval": ["DxToolCall"],
    "run-timeline": ["DxRunStep"],
    segmented: ["DxSegmentOption"],
    toast: [],
  };
  for (const [slug, names] of Object.entries(shapes)) {
    const web = fs.readFileSync(path.join(import.meta.dirname, `../registry/react/${slug}.tsx`), "utf8");
    for (const name of names) {
      assert.deepEqual(interfaceFields(read(slug), name), interfaceFields(web, name), `${slug} ${name}`);
    }
  }
  // Toast's options match the web toast's, minus className (no CSS on native).
  const web = interfaceFields(fs.readFileSync(path.join(import.meta.dirname, "../registry/react/toast.tsx"), "utf8"), "DxToastProps")!;
  const native = interfaceFields(read("toast"), "DxToastProps")!;
  assert.deepEqual(native.filter((f) => f !== "position"), web.filter((f) => f !== "className"));
  for (const e of nativeCatalog) {
    if (e.webTwin) assert.ok(fs.existsSync(path.join(import.meta.dirname, `../registry/react/${e.webTwin}.tsx`)), e.webTwin);
  }
});

test("registry items install into components/ui with dx-tokens and their siblings", () => {
  const origin = "https://ui.dxlab.cloud";
  for (const { slug, kind } of nativeCatalog) {
    const item = buildNativeRegistryItem(slug, origin)!;
    assert.equal(item.type, kind === "block" ? "registry:block" : "registry:ui");
    assert.equal(item.files?.[0]?.target, `components/ui/${slug}.tsx`);
    assert.equal(item.registryDependencies?.[0], nativeItemUrl("dx-tokens", origin));
    for (const dep of item.dependencies ?? []) assert.equal(dep, "react-native-safe-area-context");
  }
  assert.deepEqual(buildNativeRegistryItem("tool-approval", origin)!.registryDependencies, [
    nativeItemUrl("dx-tokens", origin),
    nativeItemUrl("button", origin),
  ]);
  assert.ok(buildNativeRegistryItem("agent-chat", origin)!.registryDependencies!.includes(nativeItemUrl("tool-approval", origin)));
  assert.equal(buildNativeRegistryItem("dx-tokens", origin)!.type, "registry:lib");
  assert.equal(buildNativeRegistryItem("data-table", origin), undefined);
});

test("the native index lists dx-tokens and every catalog item, and only those", () => {
  const index = buildNativeRegistryIndex("https://example.test");
  assert.equal(index.$schema, "https://ui.shadcn.com/schema/registry.json");
  assert.deepEqual(
    index.items.map((i) => i.name),
    [NATIVE_TOKENS_ITEM, ...nativeCatalog.map((e) => e.slug)],
  );
  for (const item of index.items) {
    for (const dep of item.registryDependencies ?? []) {
      assert.ok(dep.startsWith("https://example.test/r/native/"), `${item.name} depends on ${dep}`);
    }
  }
});

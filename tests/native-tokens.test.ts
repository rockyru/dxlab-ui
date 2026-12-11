import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildNativeTokensRegistryItem,
  renderNativeTokensSource,
  toNativeTokens,
} from "../app/data/nativeTokens.ts";
import { registryTokens } from "../app/data/ui/registrySources.generated.ts";

const native = toNativeTokens();

test("every colour token reaches React Native, with dark complete", () => {
  const light = Object.keys(native.colors.light).sort();
  assert.deepEqual(Object.keys(native.colors.dark).sort(), light);
  assert.equal(native.colors.light.ink, registryTokens.light["dx-ink"]);
  assert.equal(native.colors.dark.ink, registryTokens.dark["dx-ink"]);
  // Not overridden in dark: falls back to the light value.
  assert.equal(native.colors.dark.accentFill, registryTokens.light["dx-accent-fill"]);
  assert.equal(native.colors.dark.accentSoft, "rgba(255, 87, 34, 0.18)");
  for (const v of Object.values(native.colors.dark)) assert.doesNotMatch(v, /var\(/);
});

test("radii are numbers and the ease is four bezier points", () => {
  assert.deepEqual(native.radius, { sm: 5, md: 8, lg: 10 });
  assert.deepEqual(native.ease, [0.16, 1, 0.3, 1]);
});

test("no token is silently dropped", () => {
  const handled = Object.keys(native.colors.light).length + Object.keys(native.radius).length + 1;
  // dx-mono is a CSS font stack; the native file sets its own per-platform family.
  assert.equal(handled, Object.keys(registryTokens.light).length - 1);
});

test("unsupported values fail loudly", () => {
  assert.throws(() => toNativeTokens({ light: { "dx-radius-sm": "0.5rem", "dx-ease": "cubic-bezier(0,0,1,1)" }, dark: {} }));
  assert.throws(() => toNativeTokens({ light: { "dx-ease": "ease-out" }, dark: {} }));
});

test("the registry item installs lib/dx-tokens.ts", () => {
  const item = buildNativeTokensRegistryItem();
  assert.equal(item.type, "registry:lib");
  assert.equal(item.files?.[0].target, "lib/dx-tokens.ts");
  const src = renderNativeTokensSource();
  assert.match(src, /from "react-native"/);
  assert.match(src, /export function useDxColors/);
  assert.match(src, /accentFill: "#c43c0e"/);
});

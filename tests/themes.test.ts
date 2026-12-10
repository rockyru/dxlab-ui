import assert from "node:assert/strict";
import { test } from "node:test";
import { scoreTokenSet } from "../app/data/contrast.ts";
import {
  ACCENT_PRESETS,
  ACCENT_PRESET_KEYS,
  ACCENT_TOKEN_KEYS,
  applyOverrides,
  deriveAccentTheme,
  diffOverrides,
  normalizeColor,
  themeFromQuery,
  themeQuery,
  themeToCss,
  type AccentTheme,
} from "../app/data/themes.ts";
import {
  DX_THEME_PRESET_ITEMS,
  customThemeItemUrl,
  resolveThemeRegistryItem,
} from "../app/data/uiLibrary.ts";
import { registryTokens } from "../app/data/ui/registrySources.generated.ts";

const failing = (theme: AccentTheme) =>
  scoreTokenSet({
    light: { ...registryTokens.light, ...theme.light },
    dark: { ...registryTokens.dark, ...theme.dark },
  })
    .filter((s) => !s.pass)
    .map((s) => `${s.fg} on ${s.bg} (${s.mode}) ${s.ratio}`);

test("the Signal preset is exactly the shipped dx-tokens accent", () => {
  const signal = ACCENT_PRESETS.signal.theme;
  for (const key of ACCENT_TOKEN_KEYS) {
    assert.equal(signal.light[key], registryTokens.light[key], `light ${key}`);
    const dark = registryTokens.dark[key] ?? registryTokens.light[key];
    assert.equal(signal.dark[key], dark, `dark ${key}`);
  }
});

test("the primary button label is light on the shipped tokens", () => {
  assert.equal(registryTokens.light["dx-on-accent"], "#ffffff");
});

test("every preset meets WCAG in light and dark", () => {
  for (const key of ACCENT_PRESET_KEYS) {
    assert.deepEqual(failing(ACCENT_PRESETS[key].theme), [], key);
  }
});

test("a theme derived from any brand colour meets WCAG, with a white label in light mode", () => {
  // Extremes too: the lightness search clamps at black/white and must still pass.
  for (const brand of ["#1e3a8a", "#312e81", "#ffffff", "#000000", "#ffff00", "#00ff00", "#00ffff", "#161311", "#ffeb3b", "#7c3aed", "#00bcd4", "#e91e63", "#111111", "#f5f5f5", "#0052ff", "#ff5722", "#a3e635"]) {
    const theme = deriveAccentTheme(brand);
    assert.deepEqual(failing(theme), [], brand);
    assert.equal(theme.light["dx-on-accent"], "#ffffff");
    for (const key of ACCENT_TOKEN_KEYS) {
      assert.ok(normalizeColor(theme.light[key]), `${brand} light ${key}`);
      assert.ok(normalizeColor(theme.dark[key]), `${brand} dark ${key}`);
    }
  }
  // A colour that already passes is kept as the brand accent.
  assert.equal(deriveAccentTheme("#7C3AED").light["dx-accent"], "#7c3aed");
  assert.throws(() => deriveAccentTheme("red"));
});

test("overrides accept only known tokens and plain colours", () => {
  assert.equal(normalizeColor("#ABC"), "#aabbcc");
  assert.equal(normalizeColor("rgba(1, 2, 3, 0.5)"), "rgba(1, 2, 3, 0.5)");
  assert.equal(normalizeColor("red"), null);
  assert.equal(normalizeColor("#fff;} body{display:none"), null);
  assert.equal(normalizeColor("var(--x)"), null);
  assert.equal(normalizeColor("rgb(1.2.3, 0, 0)"), null);
  const theme = applyOverrides(deriveAccentTheme("#7c3aed"), {
    light: { "dx-accent-ink": "#111111", "dx-paper": "#000000" } as never,
    dark: { "dx-on-accent": "url(x)" },
  });
  assert.equal(theme.light["dx-accent-ink"], "#111111");
  assert.ok(!("dx-paper" in theme.light));
  assert.equal(theme.dark["dx-on-accent"], "#ffffff");
});

test("the custom theme round-trips through its install URL", () => {
  const overrides = { light: { "dx-accent-ink": "#111111" }, dark: { "dx-accent-soft": "rgba(1, 2, 3, 0.2)" } } as const;
  const parsed = themeFromQuery(Object.fromEntries(new URLSearchParams(themeQuery("#7C3AED", overrides))));
  assert.ok(parsed);
  assert.equal(parsed.brand, "#7c3aed");
  assert.equal(parsed.theme.light["dx-accent-ink"], "#111111");
  assert.equal(parsed.theme.dark["dx-accent-soft"], "rgba(1, 2, 3, 0.2)");
  assert.equal(themeFromQuery({}), null);
  assert.equal(themeFromQuery({ accent: "nope" }), null);
  assert.match(customThemeItemUrl("#7c3aed", {}, "vue", "https://x.test"), /^https:\/\/x\.test\/r\/vue\/dx-theme\.json\?accent=%237c3aed$/);
});

test("theme registry items depend on dx-tokens and carry the accent as cssVars", () => {
  assert.deepEqual(DX_THEME_PRESET_ITEMS, ["dx-theme-signal", "dx-theme-cobalt", "dx-theme-emerald", "dx-theme-ink"]);
  const cobalt = resolveThemeRegistryItem("dx-theme-cobalt", {}, "vue", "https://x.test");
  assert.ok(cobalt);
  assert.equal(cobalt.type, "registry:theme");
  assert.deepEqual(cobalt.registryDependencies, ["https://x.test/r/vue/dx-tokens.json"]);
  assert.equal(cobalt.cssVars?.light?.["dx-accent"], "#0052ff");
  assert.equal(resolveThemeRegistryItem("dx-theme", {}), null);
  assert.equal(resolveThemeRegistryItem("button", {}), undefined);
  const custom = resolveThemeRegistryItem("dx-theme", { accent: "#7c3aed" });
  assert.equal(custom?.cssVars?.light?.["dx-accent"], "#7c3aed");
});

test("a dark brand gets a lighter dark-mode fill that still carries a white label", () => {
  const theme = deriveAccentTheme("#1e3a8a");
  assert.notEqual(theme.dark["dx-accent-fill"], theme.light["dx-accent-fill"]);
  assert.deepEqual(failing(theme), []);
});

test("diffOverrides lists only the tokens that differ", () => {
  const base = ACCENT_PRESETS.cobalt.theme;
  const edited = applyOverrides(base, { dark: { "dx-accent-ink": "#ffffff" } });
  assert.deepEqual(diffOverrides(edited, base), { dark: { "dx-accent-ink": "#ffffff" } });
  assert.deepEqual(diffOverrides(base, base), {});
});

test("themeToCss writes every accent token for light and dark", () => {
  const css = themeToCss(ACCENT_PRESETS.cobalt.theme);
  for (const key of ACCENT_TOKEN_KEYS) assert.equal(css.split(`--${key}:`).length, 3, key);
  assert.match(css, /\[data-dx-surface="dark"\], \.dark \{/);
});

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DX_CONTRAST_PAIRS,
  contrastLevel,
  contrastRatio,
  parseColor,
  scoreContrast,
  scoreTokenSet,
  toOpaqueHex,
  unscoredContrastPairs,
} from "../app/data/contrast.ts";
import {
  buildAiComponentPrompt,
  buildContrastPromptSection,
  buildDxTokensRegistryItem,
  uiComponents,
} from "../app/data/uiLibrary.ts";
import { registryTokens } from "../app/data/ui/registrySources.generated.ts";

test("contrastRatio matches the WCAG reference values", () => {
  assert.equal(contrastRatio("#000000", "#ffffff"), 21);
  assert.equal(contrastRatio("#ffffff", "#ffffff"), 1);
  assert.equal(contrastRatio("#777777", "#ffffff"), 4.48);
  assert.equal(contrastRatio("#211C19", "#FFFFFF"), contrastRatio("#FFFFFF", "#211C19"));
});

test("parseColor reads hex and rgb(a), and translucent backgrounds composite over the backdrop", () => {
  assert.deepEqual(parseColor("#fff"), [255, 255, 255, 1]);
  assert.deepEqual(parseColor("rgba(255, 87, 34, 0.18)"), [255, 87, 34, 0.18]);
  assert.deepEqual(parseColor("rgb(0 0 0 / 50%)"), [0, 0, 0, 0.5]);
  assert.equal(parseColor("var(--dx-ink)"), null);
  assert.equal(toOpaqueHex("rgba(0, 0, 0, 0.5)", "#ffffff"), "#808080");
  // A 0-alpha background is the backdrop itself.
  assert.equal(contrastRatio("#000000", "rgba(0,0,0,0)", "#ffffff"), 21);
});

test("contrastLevel thresholds", () => {
  assert.equal(contrastLevel(7), "AAA");
  assert.equal(contrastLevel(4.5), "AA");
  assert.equal(contrastLevel(3), "Fail");
  assert.equal(contrastLevel(3, "large"), "AA");
  assert.equal(contrastLevel(4.5, "large"), "AAA");
  assert.equal(contrastLevel(3, "ui"), "AA");
  assert.equal(contrastLevel(9, "ui"), "AA");
  assert.equal(contrastLevel(2.99, "ui"), "Fail");
});

test("every contrast pair resolves against the shipped tokens in both modes", () => {
  const scores = scoreTokenSet(registryTokens);
  assert.equal(scores.length, DX_CONTRAST_PAIRS.length * 2);
  for (const s of scores) assert.ok(s.ratio >= 1 && s.ratio <= 21, `${s.fg}/${s.bg} ${s.ratio}`);
  // Dark mode inherits tokens it does not override (e.g. dx-on-accent).
  assert.ok(scoreContrast(registryTokens.dark, "dark", registryTokens.light).some((s) => s.fg === "dx-on-accent"));
});

test("core text pairs stay at WCAG AA", () => {
  const must = ["dx-ink", "dx-muted", "dx-accent-ink"];
  for (const s of scoreTokenSet(registryTokens)) {
    if (must.includes(s.fg)) assert.ok(s.pass, `${s.fg} on ${s.bg} (${s.mode}) is ${s.ratio}:1`);
  }
});

test("dx-tokens registry item carries contrast scores in meta", () => {
  const item = buildDxTokensRegistryItem();
  const contrast = item.meta?.contrast as { scores: { ratio: number; mode: string }[] };
  assert.ok(contrast);
  assert.equal(contrast.scores.length, DX_CONTRAST_PAIRS.length * 2);
  assert.ok(contrast.scores.every((s) => typeof s.ratio === "number"));
});

test("AI component prompt includes contrast scores and rules", () => {
  const section = buildContrastPromptSection();
  assert.match(section, /dx-ink on dx-paper \(light\): \d+\.\d+:1 AAA/);
  assert.match(section, /4\.5:1/);
  const prompt = buildAiComponentPrompt(uiComponents[0]!, "vue");
  assert.ok(prompt.includes(section));
});

test("pass/fail uses the unrounded ratio, so 4.4977 does not pass as 4.5", () => {
  const [s] = scoreContrast(
    { fg: "#765cf9", bg: "#ffffff" },
    "light",
    {},
    [{ fg: "fg", bg: "bg", use: "text", label: "boundary" }],
  );
  assert.equal(s!.ratio, 4.5);
  assert.equal(s!.pass, false);
  assert.equal(s!.level, "Fail");
});

test("pairs in a colour syntax the scorer cannot read are reported, not silently dropped", () => {
  const light = { ...registryTokens.light, "dx-accent-soft": "hsl(18 100% 91%)" };
  const missing = unscoredContrastPairs({ light, dark: registryTokens.dark });
  assert.deepEqual(missing, [{ mode: "light", fg: "dx-accent-ink", bg: "dx-accent-soft" }]);
  assert.deepEqual(unscoredContrastPairs(registryTokens), []);
});

test("every shipped token pair meets its WCAG ratio, so the prompt lists no gaps", () => {
  const failing = scoreTokenSet(registryTokens).filter((s) => !s.pass);
  assert.deepEqual(failing.map((s) => `${s.fg} on ${s.bg} (${s.mode}) ${s.ratio}`), []);
  assert.ok(!buildContrastPromptSection().includes("Known gaps"));
});

test("the AI prompt names the mode of each known gap", () => {
  const scores = scoreTokenSet({
    light: { ...registryTokens.light, "dx-accent-fill": "#ff5722" },
    dark: registryTokens.dark,
  });
  const gaps = buildContrastPromptSection(scores).split("\n").pop()!;
  assert.ok(gaps.includes("dx-on-accent on dx-accent-fill (light)"));
  assert.ok(gaps.includes("dx-on-accent on dx-accent-fill (dark)"));
});

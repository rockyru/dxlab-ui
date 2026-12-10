// WCAG 2.2 contrast scores for the --dx-* token pairs the components actually
// draw text and controls with. Pure functions, so the tokens page, the AI
// prompt, the dx-tokens registry item and the dev console all share one source.

export type ContrastUse = "text" | "large" | "ui";
export type ContrastLevel = "AAA" | "AA" | "Fail";
export type ContrastMode = "light" | "dark";

export interface ContrastPair {
  /** Token names without the leading --, e.g. "dx-ink". */
  fg: string;
  bg: string;
  use: ContrastUse;
  label: string;
}

export interface ContrastScore extends ContrastPair {
  mode: ContrastMode;
  fgValue: string;
  bgValue: string;
  /** Rounded to two decimals, e.g. 4.53. */
  ratio: number;
  level: ContrastLevel;
  /** The minimum ratio this pair needs for its use (4.5 text, 3 large text or UI). */
  required: number;
  pass: boolean;
}

/** Foreground/background pairs the registry components render. */
export const DX_CONTRAST_PAIRS: ContrastPair[] = [
  { fg: "dx-ink", bg: "dx-paper", use: "text", label: "Body text on paper" },
  { fg: "dx-ink", bg: "dx-wash", use: "text", label: "Body text on wash" },
  { fg: "dx-muted", bg: "dx-paper", use: "text", label: "Muted text on paper" },
  { fg: "dx-muted", bg: "dx-wash", use: "text", label: "Muted text on wash" },
  { fg: "dx-accent-ink", bg: "dx-paper", use: "text", label: "Accent text on paper" },
  { fg: "dx-accent-ink", bg: "dx-accent-soft", use: "text", label: "Accent text on soft accent" },
  { fg: "dx-on-accent", bg: "dx-accent-fill", use: "text", label: "Primary button label (12.5–14.5px)" },
  { fg: "dx-accent", bg: "dx-paper", use: "ui", label: "Focus ring & accent UI on paper" },
  { fg: "dx-accent-fill", bg: "dx-paper", use: "ui", label: "Checked box & selected day fill on paper" },
  { fg: "dx-border-input", bg: "dx-paper", use: "ui", label: "Input & control border on paper" },
  { fg: "dx-border-input", bg: "dx-wash", use: "ui", label: "Input & control border on wash" },
  { fg: "dx-success", bg: "dx-success-bg", use: "text", label: "Success text on success tint" },
  { fg: "dx-warning", bg: "dx-warning-bg", use: "text", label: "Warning text on warning tint" },
  { fg: "dx-danger", bg: "dx-danger-bg", use: "text", label: "Danger text on danger tint" },
  { fg: "dx-inverse-ink", bg: "dx-inverse-bg", use: "text", label: "Inverse text" },
];

export const CONTRAST_REQUIRED: Record<ContrastUse, number> = {
  text: 4.5,
  large: 3,
  ui: 3,
};

type Rgba = [number, number, number, number];

/** Parses #rgb, #rrggbb, #rrggbbaa, rgb() and rgba(). Returns null for anything else. */
export function parseColor(value: string): Rgba | null {
  const v = value.trim().toLowerCase();
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (hex) {
    let h = hex[1]!;
    if (h.length === 3) h = [...h].map((c) => c + c).join("");
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const fn = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (fn) {
    const a = fn[4] === undefined ? 1 : fn[4].endsWith("%") ? parseFloat(fn[4]) / 100 : parseFloat(fn[4]);
    return [Number(fn[1]), Number(fn[2]), Number(fn[3]), Math.min(1, Math.max(0, a))];
  }
  return null;
}

/** Alpha-composites a translucent colour over an opaque backdrop. */
function over([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
}

/** A colour as opaque #rrggbb, compositing any alpha over `backdrop`. */
export function toOpaqueHex(value: string, backdrop = "#ffffff"): string | null {
  const c = parseColor(value);
  const base = parseColor(backdrop);
  if (!c || !base) return null;
  const [r, g, b] = c[3] < 1 ? over(c, base) : c;
  return `#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}`;
}

export function relativeLuminance([r, g, b]: Rgba): number {
  const ch = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

/**
 * Unrounded WCAG contrast ratio between two colours. A translucent background
 * is laid over `backdrop` first, and a translucent foreground over the result.
 * Pass/fail checks must use this, not the rounded display value.
 */
export function rawContrastRatio(fg: string, bg: string, backdrop = "#ffffff"): number | null {
  const f = parseColor(fg);
  const b = parseColor(bg);
  const base = parseColor(backdrop);
  if (!f || !b || !base) return null;
  const solidBg = b[3] < 1 ? over(b, base) : b;
  const solidFg = f[3] < 1 ? over(f, solidBg) : f;
  const l1 = relativeLuminance(solidFg);
  const l2 = relativeLuminance(solidBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** WCAG contrast ratio rounded to two decimals, for display. */
export function contrastRatio(fg: string, bg: string, backdrop = "#ffffff"): number | null {
  const raw = rawContrastRatio(fg, bg, backdrop);
  return raw === null ? null : Math.round(raw * 100) / 100;
}

/**
 * The WCAG level a ratio reaches for its use: body text needs 4.5:1 for AA and
 * 7:1 for AAA, large text 3:1 and 4.5:1, and UI boundaries (1.4.11) 3:1 for AA,
 * with no AAA level.
 */
export function contrastLevel(ratio: number, use: ContrastUse = "text"): ContrastLevel {
  if (use === "ui") return ratio >= 3 ? "AA" : "Fail";
  if (use === "large") return ratio >= 4.5 ? "AAA" : ratio >= 3 ? "AA" : "Fail";
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  return "Fail";
}

/**
 * Scores every pair for one mode. `tokens` holds that mode's values; dark mode
 * falls back to `fallback` (the light values) for tokens it does not override,
 * as the CSS cascade does. Pairs whose colours cannot be resolved are skipped.
 */
export function scoreContrast(
  tokens: Record<string, string>,
  mode: ContrastMode = "light",
  fallback: Record<string, string> = {},
  pairs: ContrastPair[] = DX_CONTRAST_PAIRS,
): ContrastScore[] {
  const get = (name: string) => tokens[name] ?? fallback[name];
  const backdrop = get("dx-paper") ?? (mode === "dark" ? "#161311" : "#ffffff");
  const scores: ContrastScore[] = [];
  for (const pair of pairs) {
    const fgValue = get(pair.fg);
    const bgValue = get(pair.bg);
    if (!fgValue || !bgValue) continue;
    const raw = rawContrastRatio(fgValue, bgValue, backdrop);
    if (raw === null) continue;
    const required = CONTRAST_REQUIRED[pair.use];
    scores.push({
      ...pair,
      mode,
      fgValue,
      bgValue,
      ratio: Math.round(raw * 100) / 100,
      level: contrastLevel(raw, pair.use),
      required,
      pass: raw >= required,
    });
  }
  return scores;
}

/** Light and dark scores for a full token set (dark inherits unset light values). */
export function scoreTokenSet(tokens: {
  light: Record<string, string>;
  dark: Record<string, string>;
}): ContrastScore[] {
  return [
    ...scoreContrast(tokens.light, "light"),
    ...scoreContrast(tokens.dark, "dark", tokens.light),
  ];
}

/** One line per score, e.g. "dx-ink on dx-paper (light): 16.1:1 AAA". */
/** Pairs of `pairs` that scoreTokenSet could not score (a token missing or in a colour syntax it cannot read). */
export function unscoredContrastPairs(
  tokens: { light: Record<string, string>; dark: Record<string, string> },
  pairs: ContrastPair[] = DX_CONTRAST_PAIRS,
): { mode: ContrastMode; fg: string; bg: string }[] {
  const scored = new Set(scoreTokenSet(tokens).map((s) => `${s.mode}:${s.fg}:${s.bg}`));
  return (["light", "dark"] as const).flatMap((mode) =>
    pairs
      .filter((p) => !scored.has(`${mode}:${p.fg}:${p.bg}`))
      .map((p) => ({ mode, fg: p.fg, bg: p.bg })),
  );
}

export function formatContrastScore(s: ContrastScore): string {
  const verdict = s.pass ? s.level : `Fail, needs ${s.required}:1 for ${s.use === "text" ? "body text" : s.use === "large" ? "large text" : "UI"}`;
  return `${s.fg} on ${s.bg} (${s.mode}): ${s.ratio}:1 ${verdict}`;
}

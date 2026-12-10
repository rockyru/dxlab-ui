// Accent themes for the dx-tokens: the shipped presets, a theme derived from
// any brand colour, per-token overrides, and the CSS / registry install output.
// Pure functions, so the docs UI, the /r/dx-theme* routes and the tests share
// one source. A theme only sets the accent family below; surfaces, status and
// radius stay as dx-tokens ships them.
import { parseColor, rawContrastRatio } from "./contrast.ts";

/** The accent tokens a theme sets (names without the leading --). */
export const ACCENT_TOKEN_KEYS = [
  "dx-accent",
  "dx-accent-hover",
  "dx-accent-ink",
  "dx-accent-secondary",
  "dx-accent-soft",
  "dx-accent-fill",
  "dx-on-accent",
] as const;
export type AccentTokenKey = (typeof ACCENT_TOKEN_KEYS)[number];

export const ACCENT_TOKEN_ROLES: Record<AccentTokenKey, string> = {
  "dx-accent": "Brand colour: focus rings, charts, active indicators",
  "dx-accent-hover": "Hovered accent strokes and indicators",
  "dx-accent-ink": "Accent text and links (4.5:1 on paper and soft)",
  "dx-accent-secondary": "Hover borders and secondary accents",
  "dx-accent-soft": "Tinted backgrounds, halos and selection",
  "dx-accent-fill": "Solid fills that carry a label: primary button, checked boxes, selected days",
  "dx-on-accent": "Label and icon colour on --dx-accent-fill",
};

export type ThemeMode = "light" | "dark";
export type AccentTokens = Record<AccentTokenKey, string>;
export interface AccentTheme {
  light: AccentTokens;
  dark: AccentTokens;
}
export type ThemeOverrides = Partial<Record<ThemeMode, Partial<Record<AccentTokenKey, string>>>>;

export type AccentPresetKey = "signal" | "cobalt" | "emerald" | "ink";

export const ACCENT_PRESETS: Record<
  AccentPresetKey,
  { label: string; description: string; theme: AccentTheme }
> = {
  signal: {
    label: "Signal",
    description: "Signal Orange, the default DXLAB accent.",
    theme: {
      light: {
        "dx-accent": "#ff5722",
        "dx-accent-hover": "#e64a19",
        "dx-accent-ink": "#bd380f",
        "dx-accent-secondary": "#ff9254",
        "dx-accent-soft": "#ffe2d2",
        "dx-accent-fill": "#c43c0e",
        "dx-on-accent": "#ffffff",
      },
      dark: {
        "dx-accent": "#ff5722",
        "dx-accent-hover": "#e64a19",
        "dx-accent-ink": "#ff8a65",
        "dx-accent-secondary": "#ff9254",
        "dx-accent-soft": "rgba(255, 87, 34, 0.18)",
        "dx-accent-fill": "#c43c0e",
        "dx-on-accent": "#ffffff",
      },
    },
  },
  cobalt: {
    label: "Cobalt",
    description: "Electric blue for product and developer tools.",
    theme: {
      light: {
        "dx-accent": "#0052ff",
        "dx-accent-hover": "#0040cc",
        "dx-accent-ink": "#003ecb",
        "dx-accent-secondary": "#4d88ff",
        "dx-accent-soft": "#dce8ff",
        "dx-accent-fill": "#0052ff",
        "dx-on-accent": "#ffffff",
      },
      dark: {
        "dx-accent": "#4d88ff",
        "dx-accent-hover": "#75a4ff",
        "dx-accent-ink": "#75a4ff",
        "dx-accent-secondary": "#4d88ff",
        "dx-accent-soft": "rgba(0, 82, 255, 0.22)",
        "dx-accent-fill": "#0052ff",
        "dx-on-accent": "#ffffff",
      },
    },
  },
  emerald: {
    label: "Emerald",
    description: "Calm green for health, finance and status-heavy apps.",
    theme: {
      light: {
        "dx-accent": "#0d8a47",
        "dx-accent-hover": "#0a6e38",
        "dx-accent-ink": "#0a6e38",
        "dx-accent-secondary": "#34b36e",
        "dx-accent-soft": "#d6f5e3",
        "dx-accent-fill": "#0a7a3e",
        "dx-on-accent": "#ffffff",
      },
      dark: {
        "dx-accent": "#22a35e",
        "dx-accent-hover": "#34b36e",
        "dx-accent-ink": "#4ade80",
        "dx-accent-secondary": "#34b36e",
        "dx-accent-soft": "rgba(13, 138, 71, 0.22)",
        "dx-accent-fill": "#0a7a3e",
        "dx-on-accent": "#ffffff",
      },
    },
  },
  ink: {
    label: "Ink",
    description: "Monochrome charcoal; inverts to warm white in dark mode.",
    theme: {
      light: {
        "dx-accent": "#211c19",
        "dx-accent-hover": "#000000",
        "dx-accent-ink": "#211c19",
        "dx-accent-secondary": "#665b54",
        "dx-accent-soft": "#eae4df",
        "dx-accent-fill": "#211c19",
        "dx-on-accent": "#ffffff",
      },
      dark: {
        "dx-accent": "#f5f1ed",
        "dx-accent-hover": "#ffffff",
        "dx-accent-ink": "#f5f1ed",
        "dx-accent-secondary": "#a99e96",
        "dx-accent-soft": "rgba(245, 241, 237, 0.16)",
        // A near-white fill needs a dark label; white on it would be invisible.
        "dx-accent-fill": "#f5f1ed",
        "dx-on-accent": "#211c19",
      },
    },
  },
};

export const ACCENT_PRESET_KEYS = Object.keys(ACCENT_PRESETS) as AccentPresetKey[];

export function isAccentPresetKey(v: unknown): v is AccentPresetKey {
  return typeof v === "string" && v in ACCENT_PRESETS;
}

// --- colour maths (OKLab, so lightness steps look even across hues) --------

type Lab = [number, number, number];

const toLinear = (c: number) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (c: number) => {
  const v = Math.min(1, Math.max(0, c));
  return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));
};

function hexToOklab(hex: string): Lab {
  const c = parseColor(hex)!;
  const [r, g, b] = [c[0], c[1], c[2]].map(toLinear) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToHex([L, A, B]: Lab): string {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707612701 * s,
  ];
  return `#${rgb.map((c) => fromLinear(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Mixes two colours in OKLab; `t` is the share of `b` (0–1). */
export function mixOklab(a: string, b: string, t: number): string {
  const A = hexToOklab(a);
  const B = hexToOklab(b);
  return oklabToHex([0, 1, 2].map((i) => A[i]! * (1 - t) + B[i]! * t) as Lab);
}

/**
 * Steps OKLab lightness darker (-1) or lighter (+1) until `ok` holds. If no
 * step does, it ends at pure black or white, the most contrast available;
 * tests/themes.test.ts checks that extreme brand colours still pass, and the
 * theme builder warns when a theme (with hand edits) does not.
 */
function shiftLightness(hex: string, dir: -1 | 1, ok: (h: string) => boolean): string {
  const [L0, a, b] = hexToOklab(hex);
  for (let L = L0; L >= 0 && L <= 1; L += dir * 0.004) {
    const h = oklabToHex([L, a, b]);
    if (ok(h)) return h;
  }
  return dir < 0 ? "#000000" : "#ffffff";
}

function nudge(hex: string, deltaL: number): string {
  const [L, a, b] = hexToOklab(hex);
  return oklabToHex([Math.min(1, Math.max(0, L + deltaL)), a, b]);
}

const ratio = (fg: string, bg: string, backdrop?: string) => rawContrastRatio(fg, bg, backdrop) ?? 0;

/** #rgb / #rrggbb (any case) as lowercase #rrggbb, or null. */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const m = value.trim().toLowerCase().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (!m) return null;
  const h = m[1]!.length === 3 ? [...m[1]!].map((c) => c + c).join("") : m[1]!;
  return `#${h}`;
}

/**
 * A token value as a safe CSS colour: #rrggbb, or rgba() rebuilt from its parsed
 * numbers. Anything else (var(), keywords, stray CSS) is refused with null, so
 * an override can never inject text into a stylesheet.
 */
export function normalizeColor(value: unknown): string | null {
  const hex = normalizeHex(value);
  if (hex) return hex;
  if (typeof value !== "string") return null;
  const c = parseColor(value);
  if (!c || !/^rgba?\(/i.test(value.trim())) return null;
  const [r, g, b, a] = c;
  if (![r, g, b, a].every(Number.isFinite) || [r, g, b].some((n) => n > 255)) return null;
  const alpha = Math.round(a * 1000) / 1000;
  return alpha >= 1
    ? `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
    : `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;
}

/** Surfaces a derived theme is measured against (the shipped dx-tokens). */
export const THEME_SURFACES = { light: "#ffffff", dark: "#161311" } as const;

/**
 * A full accent theme from one brand colour. Every token is pushed only as far
 * as WCAG needs: the label fill until white reads at 5:1 (headroom for the
 * button gradient), accent text until 4.6:1 on paper and soft, the brand
 * colour itself until it reaches 3:1 for focus rings.
 */
export function deriveAccentTheme(brand: string, surfaces = THEME_SURFACES): AccentTheme {
  const base = normalizeHex(brand);
  if (!base) throw new Error(`deriveAccentTheme: "${brand}" is not a #rrggbb colour`);
  const { light: paper, dark: darkPaper } = surfaces;

  const accent = shiftLightness(base, -1, (h) => ratio(h, paper) >= 3);
  const fill = shiftLightness(base, -1, (h) => ratio("#ffffff", h) >= 5);
  const soft = mixOklab(base, "#ffffff", 0.84);
  const ink = shiftLightness(base, -1, (h) => ratio(h, paper) >= 4.6 && ratio(h, soft) >= 4.6);
  const secondary = mixOklab(base, "#ffffff", 0.3);

  const [r, g, b] = parseColor(base)!;
  const darkSoft = `rgba(${r}, ${g}, ${b}, 0.18)`;
  const darkAccent = shiftLightness(base, 1, (h) => ratio(h, darkPaper) >= 3);
  // On dark surfaces the fill must also stand out from the paper (3:1, for
  // checked boxes and selected days) while keeping its white label.
  const darkFill =
    ratio(fill, darkPaper) >= 3
      ? fill
      : shiftLightness(fill, 1, (h) => ratio(h, darkPaper) >= 3 && ratio("#ffffff", h) >= 4.5);
  const darkInk = shiftLightness(
    base,
    1,
    (h) => ratio(h, darkPaper) >= 4.6 && ratio(h, darkSoft, darkPaper) >= 4.6,
  );

  return {
    light: {
      "dx-accent": accent,
      "dx-accent-hover": nudge(accent, -0.06),
      "dx-accent-ink": ink,
      "dx-accent-secondary": secondary,
      "dx-accent-soft": soft,
      "dx-accent-fill": fill,
      "dx-on-accent": "#ffffff",
    },
    dark: {
      "dx-accent": darkAccent,
      "dx-accent-hover": nudge(darkAccent, 0.06),
      "dx-accent-ink": darkInk,
      "dx-accent-secondary": secondary,
      "dx-accent-soft": darkSoft,
      "dx-accent-fill": darkFill,
      "dx-on-accent": "#ffffff",
    },
  };
}

/** Keeps only known accent tokens with safe colour values. */
export function sanitizeOverrides(raw: unknown): ThemeOverrides {
  const out: ThemeOverrides = {};
  if (!raw || typeof raw !== "object") return out;
  for (const mode of ["light", "dark"] as const) {
    const src = (raw as Record<string, unknown>)[mode];
    if (!src || typeof src !== "object") continue;
    for (const key of ACCENT_TOKEN_KEYS) {
      const v = normalizeColor((src as Record<string, unknown>)[key]);
      if (v) (out[mode] ??= {})[key] = v;
    }
  }
  return out;
}

export function applyOverrides(theme: AccentTheme, overrides: ThemeOverrides = {}): AccentTheme {
  const clean = sanitizeOverrides(overrides);
  return {
    light: { ...theme.light, ...clean.light },
    dark: { ...theme.dark, ...clean.dark },
  };
}

/** The tokens of `theme` that differ from `base`, as overrides. */
export function diffOverrides(theme: AccentTheme, base: AccentTheme): ThemeOverrides {
  const out: ThemeOverrides = {};
  for (const mode of ["light", "dark"] as const) {
    for (const key of ACCENT_TOKEN_KEYS) {
      if (theme[mode][key] !== base[mode][key]) (out[mode] ??= {})[key] = theme[mode][key];
    }
  }
  return out;
}

export function hasOverrides(overrides: ThemeOverrides): boolean {
  return Boolean(Object.keys(overrides.light ?? {}).length || Object.keys(overrides.dark ?? {}).length);
}

/** The theme as CSS to paste after dx-tokens (light on :root, dark on the dark surface). */
export function themeToCss(theme: AccentTheme, comment = "DXLAB UI accent theme"): string {
  const block = (sel: string, tokens: AccentTokens) =>
    [`${sel} {`, ...ACCENT_TOKEN_KEYS.map((k) => `  --${k}: ${tokens[k]};`), "}"].join("\n");
  return [
    `/* ${comment}. Load after dx-tokens to override its accent. */`,
    block(":root", theme.light),
    "",
    block('[data-dx-surface="dark"], .dark', theme.dark),
  ].join("\n");
}

/**
 * Query string for the custom theme item: ?accent=<hex> plus one
 * `light.<token>` / `dark.<token>` parameter per override.
 */
export function themeQuery(brand: string, overrides: ThemeOverrides = {}): string {
  const params = new URLSearchParams();
  params.set("accent", normalizeHex(brand) ?? brand);
  const clean = sanitizeOverrides(overrides);
  for (const mode of ["light", "dark"] as const) {
    for (const [k, v] of Object.entries(clean[mode] ?? {})) params.set(`${mode}.${k}`, v);
  }
  return params.toString();
}

/** Reads themeQuery's parameters back. Null when the accent is missing or invalid. */
export function themeFromQuery(
  query: Record<string, unknown>,
): { brand: string; overrides: ThemeOverrides; theme: AccentTheme } | null {
  const first = (v: unknown) => (Array.isArray(v) ? v[0] : v);
  const brand = normalizeHex(first(query.accent));
  if (!brand) return null;
  const raw: Record<ThemeMode, Record<string, unknown>> = { light: {}, dark: {} };
  for (const [k, v] of Object.entries(query)) {
    const m = k.match(/^(light|dark)\.(dx-[a-z-]+)$/);
    if (m) raw[m[1] as ThemeMode][m[2]!] = first(v);
  }
  const overrides = sanitizeOverrides(raw);
  return { brand, overrides, theme: applyOverrides(deriveAccentTheme(brand), overrides) };
}

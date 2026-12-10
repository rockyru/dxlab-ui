import { blockAndTemplateComponents } from "./ui/blocks.ts";
import { chartComponents } from "./ui/charts.ts";
import { primitiveComponents } from "./ui/primitives.ts";
import { registrySources, registryTokens } from "./ui/registrySources.generated.ts";
import { formatContrastScore, scoreTokenSet, type ContrastScore } from "./contrast.ts";
import {
  ACCENT_PRESETS,
  ACCENT_PRESET_KEYS,
  themeFromQuery,
  themeQuery,
  type AccentPresetKey,
  type AccentTheme,
  type ThemeOverrides,
} from "./themes.ts";
import type {
  DxTokenItem,
  ShadcnRegistryPayload,
  UiCategory,
  UiComponentEntry,
  UiPillar,
  UiPropSpec,
} from "./ui/types.ts";

export {
  componentIconMap,
  dxIconMap,
  dxIcons,
  getComponentIcon,
  type DxIconCategory,
  type DxIconDef,
  type DxIconName,
} from "./ui/icons.ts";

export type {
  DxTokenItem,
  ShadcnRegistryPayload,
  UiCategory,
  UiComponentEntry,
  UiPillar,
  UiPropSpec,
};

export const dxDesignTokens: DxTokenItem[] = [
  {
    name: "Charcoal Ink",
    cssVar: "--dx-ink",
    value: "#211C19",
    darkValue: "#F5F1ED",
    role: "Primary typography, dark buttons & high-contrast strokes",
    group: "Brand & Signal",
  },
  {
    name: "Signal Orange",
    cssVar: "--dx-accent",
    value: "#FF5722",
    darkValue: "#FF5722",
    role: "Primary CTA, focus rings, active indicators & sparklines",
    group: "Brand & Signal",
  },
  {
    name: "Signal Hover",
    cssVar: "--dx-accent-hover",
    value: "#E64A19",
    darkValue: "#FF6E40",
    role: "Pressed & hovered primary controls",
    group: "Brand & Signal",
  },
  {
    name: "Signal Ink",
    cssVar: "--dx-accent-ink",
    value: "#BD380F",
    darkValue: "#FF8A65",
    role: "WCAG AA accessible accent text & eyebrows",
    group: "Brand & Signal",
  },
  {
    name: "Warm Secondary",
    cssVar: "--dx-accent-secondary",
    value: "#FF9254",
    darkValue: "#FF9254",
    role: "Interactive card hover borders & secondary accents",
    group: "Brand & Signal",
  },
  {
    name: "Signal Fill",
    cssVar: "--dx-accent-fill",
    value: "#C43C0E",
    darkValue: "#C43C0E",
    role: "Primary buttons, checked boxes & selected days, under a white --dx-on-accent label (5.25:1)",
    group: "Brand & Signal",
  },
  {
    name: "Soft Peach",
    cssVar: "--dx-accent-soft",
    value: "#FFE2D2",
    darkValue: "rgba(255, 87, 34, 0.18)",
    role: "Focus halos, text selection & subtle chart fills",
    group: "Brand & Signal",
  },
  {
    name: "Pure Paper",
    cssVar: "--dx-paper",
    value: "#FFFFFF",
    darkValue: "#1B1715",
    role: "Default card, input & dialog surface",
    group: "Surfaces & Lines",
  },
  {
    name: "Warm Wash",
    cssVar: "--dx-wash",
    value: "#FFF9F5",
    darkValue: "#231E1B",
    role: "Tinted callouts, hover rows & warm theme canvas",
    group: "Surfaces & Lines",
  },
  {
    name: "Subtle Stone",
    cssVar: "--dx-surface-subtle",
    value: "#FAF8F6",
    darkValue: "#151210",
    role: "Table headers, segmented tracks & card footers",
    group: "Surfaces & Lines",
  },
  {
    name: "Architectural Line",
    cssVar: "--dx-line",
    value: "#EDE4DD",
    darkValue: "#2D2724",
    role: "1px structural hairlines & grid dividers",
    group: "Surfaces & Lines",
  },
  {
    name: "Strong Border",
    cssVar: "--dx-border-strong",
    value: "#D9CCC3",
    darkValue: "#413834",
    role: "Secondary buttons, keycaps & hover outlines",
    group: "Surfaces & Lines",
  },
  {
    name: "Input Border",
    cssVar: "--dx-border-input",
    value: "#8F8178",
    darkValue: "#75695F",
    role: "Form-control boundaries (3:1 on every surface, WCAG 1.4.11)",
    group: "Surfaces & Lines",
  },
  {
    name: "Muted Copy",
    cssVar: "--dx-muted",
    value: "#665B54",
    darkValue: "#A99E96",
    role: "Descriptions, captions & inactive tabs",
    group: "Surfaces & Lines",
  },
  {
    name: "Success Emerald",
    cssVar: "--dx-success",
    value: "#15803D",
    darkValue: "#4ADE80",
    role: "Healthy status dots, positive deltas & SLA ticks",
    group: "Semantic Feedback",
  },
  {
    name: "Warning Amber",
    cssVar: "--dx-warning",
    value: "#B45309",
    darkValue: "#FBBF24",
    role: "Degraded latency warnings & caution banners",
    group: "Semantic Feedback",
  },
  {
    name: "Danger Crimson",
    cssVar: "--dx-danger",
    value: "#C2271A",
    darkValue: "#F87171",
    role: "Destructive actions, validation alerts & negative trends",
    group: "Semantic Feedback",
  },
];

export const uiPillars: { key: UiPillar; label: string; description: string }[] = [
  {
    key: "Primitives",
    label: "Core Primitives",
    description: "Accessible buttons, toggles, form inputs, pickers, overlays, and feedback atoms.",
  },
  {
    key: "Charts",
    label: "Charts & Data Viz",
    description: "SVG & CSS analytics cards, sparklines, heatmaps, and gauges.",
  },
  {
    key: "Blocks",
    label: "Agentic AI & Blocks",
    description: "AI prompt composers, thinking waves, multi-agent boards, data grids, and auth cards.",
  },
  {
    key: "Templates",
    label: "Shells & Templates",
    description: "App shells, sticky topbars, grouped sidebars, page layouts, and multi-section SaaS/AI templates.",
  },
];

export const uiCategories: UiCategory[] = [
  "Buttons & Toggles",
  "Forms & Pickers",
  "Navigation & Overlays",
  "Data Display & Feedback",
  "Charts & Analytics",
  "Agentic AI & Blocks",
  "Layouts & App Shells",
  "Page Templates",
];

/**
 * Components rebuilt as real files under registry/ replace their hand-written
 * source strings, so the code tabs and /r/*.json match what the site renders.
 */
function withRegistrySource(comp: UiComponentEntry): UiComponentEntry {
  const src = registrySources[comp.slug];
  if (!src) return comp;
  return {
    ...comp,
    vueSource: src.vue ?? comp.vueSource,
    reactSource: src.react ?? comp.reactSource,
    vueDependencies: src.vueDependencies ?? comp.vueDependencies,
    reactDependencies: src.reactDependencies ?? comp.reactDependencies,
    vueRegistryDependencies: src.vueRegistryDependencies,
    reactRegistryDependencies: src.reactRegistryDependencies,
  };
}

export const uiComponents: UiComponentEntry[] = [
  ...primitiveComponents,
  ...chartComponents,
  ...blockAndTemplateComponents,
].map(withRegistrySource);

export function buildShadcnCliCommand(
  slug: string,
  framework: "react" | "vue" = "react",
  origin = "https://ui.dxlab.cloud",
): string {
  if (framework === "vue") {
    return `npx shadcn-vue@latest add ${origin}/r/vue/${slug}.json`;
  }
  return `npx shadcn@latest add ${origin}/r/${slug}.json`;
}

export const DX_TOKENS_ITEM = "dx-tokens";
export const DEFAULT_REGISTRY_ORIGIN = "https://ui.dxlab.cloud";

/** Absolute URL of a registry item: /r/<name>.json (React) or /r/vue/<name>.json. */
export function registryItemUrl(
  name: string,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): string {
  const base = origin.replace(/\/+$/, "");
  return framework === "vue" ? `${base}/r/vue/${name}.json` : `${base}/r/${name}.json`;
}

/**
 * The shared `dx-tokens` theme item: every --dx-* custom property, generated
 * from app/assets/dxlab-ui.css by scripts/build-registry.mjs.
 */
export function buildDxTokensRegistryItem(): ShadcnRegistryPayload {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: DX_TOKENS_ITEM,
    type: "registry:theme",
    title: "DXLAB UI tokens",
    author: "DXLAB <https://ui.dxlab.cloud>",
    description:
      "The --dx-* design tokens (colour, status, radius, type and motion) every DXLAB UI component reads.",
    cssVars: {
      light: { ...registryTokens.light },
      dark: { ...registryTokens.dark },
    },
    meta: {
      contrast: {
        standard: "WCAG 2.2 (1.4.3 text, 1.4.11 non-text)",
        scores: dxContrastScores().map(
          ({ fg, bg, mode, use, ratio, level, required, pass }) => ({
            fg, bg, mode, use, ratio, level, required, pass,
          }),
        ),
      },
    },
  };
}

/** Registry name of the item that maps shadcn's variables onto the --dx-* tokens. */
export const DX_SHADCN_ITEM = "dx-shadcn";

/**
 * shadcn's standard theme variables, each pointing at a --dx-* token, so
 * shadcn components in the same app follow the DXLAB theme (accent presets
 * and custom themes included). Written to both light and dark: a var()
 * resolves where it is declared, so the dark block re-reads the dark tokens.
 */
export const SHADCN_VARIABLE_MAP: Record<string, string> = {
  background: "var(--dx-paper)",
  foreground: "var(--dx-ink)",
  card: "var(--dx-paper)",
  "card-foreground": "var(--dx-ink)",
  popover: "var(--dx-paper)",
  "popover-foreground": "var(--dx-ink)",
  primary: "var(--dx-accent-fill)",
  "primary-foreground": "var(--dx-on-accent)",
  secondary: "var(--dx-recess)",
  "secondary-foreground": "var(--dx-ink)",
  muted: "var(--dx-recess)",
  "muted-foreground": "var(--dx-muted)",
  accent: "var(--dx-accent-soft)",
  "accent-foreground": "var(--dx-accent-ink)",
  destructive: "var(--dx-danger)",
  border: "var(--dx-line)",
  input: "var(--dx-border-input)",
  ring: "var(--dx-accent)",
  radius: "var(--dx-radius-lg)",
  "chart-1": "var(--dx-accent)",
  "chart-2": "var(--dx-accent-secondary)",
  "chart-3": "var(--dx-success-solid)",
  "chart-4": "var(--dx-warning-solid)",
  "chart-5": "var(--dx-danger-solid)",
  sidebar: "var(--dx-wash)",
  "sidebar-foreground": "var(--dx-ink)",
  "sidebar-primary": "var(--dx-accent-fill)",
  "sidebar-primary-foreground": "var(--dx-on-accent)",
  "sidebar-accent": "var(--dx-recess)",
  "sidebar-accent-foreground": "var(--dx-ink)",
  "sidebar-border": "var(--dx-line)",
  "sidebar-ring": "var(--dx-accent)",
};

/** The `dx-shadcn` theme item: shadcn's variables, defined from dx-tokens. */
export function buildShadcnBridgeRegistryItem(
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: DX_SHADCN_ITEM,
    type: "registry:theme",
    title: "DXLAB UI tokens for shadcn components",
    author: "DXLAB <https://ui.dxlab.cloud>",
    description:
      "Points shadcn's standard variables (--background, --primary, --border, --ring, --radius…) at the --dx-* tokens, so shadcn and DXLAB UI components share one theme. Replaces the values of those variables in your CSS.",
    registryDependencies: [registryItemUrl(DX_TOKENS_ITEM, framework, origin)],
    cssVars: { light: { ...SHADCN_VARIABLE_MAP }, dark: { ...SHADCN_VARIABLE_MAP } },
  };
}

/** Registry name of an accent preset item, e.g. dx-theme-cobalt. */
export const DX_THEME_ITEM = "dx-theme";
export const themeItemName = (preset: AccentPresetKey) => `${DX_THEME_ITEM}-${preset}`;
export const DX_THEME_PRESET_ITEMS = ACCENT_PRESET_KEYS.map(themeItemName);

/**
 * An accent theme as a registry:theme item. It depends on dx-tokens, so the
 * CLI writes the full token set first and then these accent values over it.
 * The contrast scores are measured with the theme applied.
 */
export function buildThemeRegistryItem(
  name: string,
  title: string,
  description: string,
  theme: AccentTheme,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload {
  const scores = scoreTokenSet({
    light: { ...registryTokens.light, ...theme.light },
    dark: { ...registryTokens.dark, ...theme.dark },
  });
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:theme",
    title,
    author: "DXLAB <https://ui.dxlab.cloud>",
    description,
    registryDependencies: [registryItemUrl(DX_TOKENS_ITEM, framework, origin)],
    cssVars: { light: { ...theme.light }, dark: { ...theme.dark } },
    meta: {
      contrast: {
        standard: "WCAG 2.2 (1.4.3 text, 1.4.11 non-text)",
        scores: scores.map(({ fg, bg, mode, use, ratio, level, required, pass }) => ({
          fg, bg, mode, use, ratio, level, required, pass,
        })),
      },
    },
  };
}

export function buildPresetThemeRegistryItem(
  preset: AccentPresetKey,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload {
  const p = ACCENT_PRESETS[preset];
  return buildThemeRegistryItem(
    themeItemName(preset),
    `DXLAB UI ${p.label} theme`,
    `${p.description} Accent tokens over dx-tokens, light and dark.`,
    p.theme,
    framework,
    origin,
  );
}

/** The `dx-theme` item for a custom brand colour (served from /r/dx-theme.json?accent=…). */
export function buildCustomThemeRegistryItem(
  brand: string,
  theme: AccentTheme,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload {
  return buildThemeRegistryItem(
    DX_THEME_ITEM,
    `DXLAB UI custom theme (${brand})`,
    `Accent tokens derived from ${brand} over dx-tokens, light and dark.`,
    theme,
    framework,
    origin,
  );
}

/** Install URL for a custom theme: /r/dx-theme.json?accent=<hex>&light.<token>=… */
export function customThemeItemUrl(
  brand: string,
  overrides: ThemeOverrides = {},
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): string {
  return `${registryItemUrl(DX_THEME_ITEM, framework, origin)}?${themeQuery(brand, overrides)}`;
}

/**
 * The theme item a registry slug names: dx-shadcn, a preset (dx-theme-cobalt)
 * or the custom dx-theme, built from `query`. Undefined when the slug is not a theme;
 * null when it is dx-theme but the query has no valid ?accent=#rrggbb.
 */
export function resolveThemeRegistryItem(
  slug: string,
  query: Record<string, unknown>,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload | null | undefined {
  if (slug === DX_SHADCN_ITEM) return buildShadcnBridgeRegistryItem(framework, origin);
  const preset = ACCENT_PRESET_KEYS.find((k) => themeItemName(k) === slug);
  if (preset) return buildPresetThemeRegistryItem(preset, framework, origin);
  if (slug !== DX_THEME_ITEM) return undefined;
  const custom = themeFromQuery(query);
  return custom ? buildCustomThemeRegistryItem(custom.brand, custom.theme, framework, origin) : null;
}

/** WCAG contrast scores for the shipped dx-tokens, light and dark. */
export function dxContrastScores(): ContrastScore[] {
  return scoreTokenSet(registryTokens);
}

export function buildShadcnRegistryItem(
  comp: UiComponentEntry,
  framework: "react" | "vue" = "react",
  origin = DEFAULT_REGISTRY_ORIGIN,
): ShadcnRegistryPayload {
  const isBlock = comp.pillar === "Blocks" || comp.pillar === "Templates";
  const itemType = isBlock ? "registry:block" : "registry:ui";
  const internal =
    (framework === "vue" ? comp.vueRegistryDependencies : comp.reactRegistryDependencies) ?? [];

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: comp.slug,
    type: itemType,
    title: `${comp.title} (DXLAB UI)`,
    author: "DXLAB <https://ui.dxlab.cloud>",
    description: comp.description,
    dependencies:
      (framework === "vue" ? comp.vueDependencies : comp.reactDependencies) ??
      comp.dependencies ??
      [],
    registryDependencies: [DX_TOKENS_ITEM, ...internal].map((name) =>
      registryItemUrl(name, framework, origin),
    ),
    files: [
      framework === "vue"
        ? {
            path: `components/dx/${comp.slug}.vue`,
            type: itemType,
            target: `components/dx/${comp.slug}.vue`,
            content: comp.vueSource,
          }
        : {
            path: comp.reactFileName,
            type: itemType,
            target: comp.reactFileName,
            content: comp.reactSource,
          },
    ],
  };
}

export function buildAiComponentPrompt(
  comp: UiComponentEntry,
  framework: "vue" | "react" = "vue",
  origin = "https://ui.dxlab.cloud",
): string {
  const cli = buildShadcnCliCommand(
    comp.slug,
    framework === "vue" ? "vue" : "react",
    origin,
  );
  return [
    `Implement the DXLAB UI "${comp.title}" (${comp.category}) component in ${framework === "vue" ? "Vue 3 / Nuxt 4" : "React / Next.js + Tailwind CSS"}.`,
    `Registry install command: \`${cli}\``,
    `Design tokens: Charcoal Ink (#211C19), Signal Orange (#FF5722), Warm Wash (#FFF9F5), Hairline (#EDE4DD).`,
    buildContrastPromptSection(),
    `Accessibility requirements:\n${comp.a11yNotes.map((n) => `- ${n}`).join("\n")}`,
    `Reference source:\n\`\`\`${framework === "vue" ? "vue" : "tsx"}\n${framework === "vue" ? comp.vueSource : comp.reactSource}\n\`\`\``,
  ].join("\n\n");
}

/**
 * The contrast block of the AI prompt: the measured light-mode ratios, then
 * the rules that keep new UI at WCAG AA. Failing pairs are called out so the
 * model does not copy them into new text.
 */
export function buildContrastPromptSection(scores = dxContrastScores()): string {
  const light = scores.filter((s) => s.mode === "light");
  const failing = scores.filter((s) => !s.pass);
  const lines = [
    "Contrast scores (WCAG 2.2, measured from the dx-tokens):",
    ...light.map((s) => `- ${formatContrastScore(s)}`),
    "Contrast rules: body text needs 4.5:1, large text (24px, or 18.66px bold) and UI boundaries need 3:1. Use --dx-accent-ink, not --dx-accent, for accent-coloured text.",
  ];
  if (failing.length) {
    lines.push(
      `Known gaps in the shipped tokens (below their required ratio), do not add new uses of: ${failing.map((s) => `${s.fg} on ${s.bg} (${s.mode})`).join(", ")}.`,
    );
  }
  return lines.join("\n");
}

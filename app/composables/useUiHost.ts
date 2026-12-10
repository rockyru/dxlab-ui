import { registryTokens } from "~/data/ui/registrySources.generated";
import {
  ACCENT_PRESETS,
  applyOverrides,
  deriveAccentTheme,
  normalizeHex,
  type AccentPresetKey,
  type AccentTheme,
  type ThemeOverrides,
} from "~/data/themes";
export type UiThemeMode = "light" | "warm" | "dark";
export type UiRadiusPreset = "sharp" | "machined" | "soft";
/** A shipped accent preset, or "custom" for a theme built from any brand colour. */
export type UiAccentPreset = AccentPresetKey | "custom";

export interface UiTocHeading {
  id: string;
  text: string;
  depth?: 2 | 3;
}

export const UI_RADIUS_PRESETS: Record<
  UiRadiusPreset,
  { label: string; sm: string; md: string; lg: string }
> = {
  sharp: { label: "Sharp", sm: "0px", md: "0px", lg: "0px" },
  machined: { label: "Default", sm: "5px", md: "8px", lg: "10px" },
  soft: { label: "Rounded", sm: "8px", md: "12px", lg: "16px" },
};

/**
 * The custom theme before overrides: the preset it was edited from, or the
 * theme derived from the brand colour.
 */
export function customBaseTheme(customAccent: string, customBase: AccentPresetKey | null): AccentTheme {
  if (customBase) return ACCENT_PRESETS[customBase].theme;
  return deriveAccentTheme(normalizeHex(customAccent) ?? DEFAULT_CUSTOM_ACCENT);
}

/** The accent theme in effect: a preset, or the custom base plus its overrides. */
export function resolveAccentTheme(
  preset: UiAccentPreset,
  customAccent: string,
  customOverrides: ThemeOverrides,
  customBase: AccentPresetKey | null = null,
): AccentTheme {
  if (preset !== "custom") return ACCENT_PRESETS[preset].theme;
  return applyOverrides(customBaseTheme(customAccent, customBase), customOverrides);
}

export const DEFAULT_CUSTOM_ACCENT = "#7c3aed";

export function useUiHost() {
  const reqUrl = useRequestURL();
  // The registry is served by this site, so its origin is the current host.
  const registryOrigin = computed(() => `${reqUrl.protocol}//${reqUrl.host}`);
  const mainSiteOrigin = "https://dxlab.cloud";

  const theme = useState<UiThemeMode>("dx-ui-theme", () => "light");
  const radiusPreset = useState<UiRadiusPreset>(
    "dx-ui-radius",
    () => "machined",
  );
  const accentPreset = useState<UiAccentPreset>("dx-ui-accent", () => "signal");
  /** Brand colour for the "custom" accent; the theme is derived from it. */
  const customAccent = useState<string>("dx-ui-custom-accent", () => DEFAULT_CUSTOM_ACCENT);
  /** Per-token edits on top of the derived custom theme. */
  const customOverrides = useState<ThemeOverrides>("dx-ui-custom-overrides", () => ({}));
  /** The preset a custom theme was edited from (its tokens reset to that preset), or null. */
  const customBase = useState<AccentPresetKey | null>("dx-ui-custom-base", () => null);
  const preferredFramework = useState<"react" | "vue">(
    "dx-ui-framework",
    () => "react",
  );
  const cmdOpen = useState<boolean>("dx-ui-cmd-open", () => false);
  const mobileRailOpen = useState<boolean>("dx-ui-rail-open", () => false);

  const tocItems = useState<UiTocHeading[]>("dx-ui-toc", () => []);
  const activeTocId = useState<string>("dx-ui-toc-active", () => "");
  const pageContextMeta = useState<{
    title?: string;
    slug?: string;
    tag?: string;
    category?: string;
    aiPrompt?: string;
  }>("dx-ui-page-meta", () => ({}));

  // Radius preference applies to component previews only, not the docs chrome.
  const radiusVars = computed<Record<string, string>>(() => {
    const rad = UI_RADIUS_PRESETS[radiusPreset.value];
    return {
      "--dx-radius-sm": rad.sm,
      "--dx-radius-md": rad.md,
      "--dx-radius-lg": rad.lg,
    };
  });

  const accentTheme = computed(() =>
    resolveAccentTheme(accentPreset.value, customAccent.value, customOverrides.value, customBase.value),
  );

  const calibrationVars = computed<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(
        theme.value === "dark" ? accentTheme.value.dark : accentTheme.value.light,
      ).map(([k, v]) => [`--${k}`, v]),
    ),
  );

  /** The shipped dx-tokens with the chosen accent theme applied, per mode. */
  const calibratedTokens = computed<{ light: Record<string, string>; dark: Record<string, string> }>(() => ({
    light: { ...registryTokens.light, ...accentTheme.value.light },
    dark: { ...registryTokens.dark, ...accentTheme.value.dark },
  }));

  /** Every --dx-* token with the chosen accent and radius, light and dark. */
  function exportCalibratedCss(): string {
    const rad = UI_RADIUS_PRESETS[radiusPreset.value];
    const light: Record<string, string> = {
      ...calibratedTokens.value.light,
      "dx-radius-sm": rad.sm,
      "dx-radius-md": rad.md,
      "dx-radius-lg": rad.lg,
    };
    const dark = calibratedTokens.value.dark;
    const block = (sel: string, tokens: Record<string, string>) =>
      [`${sel} {`, ...Object.entries(tokens).map(([k, v]) => `  --${k}: ${v};`), "}"].join("\n");
    return [
      "/* DXLAB UI — dx-tokens with your accent and radius */",
      block(":root", light),
      "",
      block('[data-dx-surface="dark"], .dark', dark),
    ].join("\n");
  }

  return {
    registryOrigin,
    mainSiteOrigin,
    theme,
    radiusPreset,
    accentPreset,
    customAccent,
    customOverrides,
    customBase,
    accentTheme,
    preferredFramework,
    tocItems,
    activeTocId,
    pageContextMeta,
    calibrationVars,
    calibratedTokens,
    radiusVars,
    exportCalibratedCss,
    cmdOpen,
    mobileRailOpen,
  };
}

export function useUiToc(
  headings: MaybeRefOrGetter<UiTocHeading[]>,
  meta?: MaybeRefOrGetter<{
    title?: string;
    slug?: string;
    tag?: string;
    category?: string;
    aiPrompt?: string;
  }>,
) {
  const { tocItems, activeTocId, pageContextMeta } = useUiHost();
  let observer: IntersectionObserver | null = null;

  function setupObserver() {
    observer?.disconnect();
    if (typeof IntersectionObserver === "undefined") return;
    const list = toValue(headings);
    const elements = list
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target?.id) {
          activeTocId.value = visible[0].target.id;
        }
      },
      { rootMargin: "-84px 0px -65% 0px", threshold: 0 },
    );

    for (const el of elements) {
      observer.observe(el);
    }
  }

  watchEffect(() => {
    const list = toValue(headings);
    tocItems.value = list;
    if (list.length && !list.some((h) => h.id === activeTocId.value)) {
      activeTocId.value = list[0]?.id ?? "";
    }
    pageContextMeta.value = meta ? toValue(meta) : {};
  });

  onMounted(() => {
    nextTick(setupObserver);
  });

  watch(
    () => toValue(headings),
    () => {
      if (import.meta.client) nextTick(setupObserver);
    },
  );

  onBeforeUnmount(() => {
    observer?.disconnect();
  });
}

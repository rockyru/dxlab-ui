import { registryTokens } from "~/data/ui/registrySources.generated";
export type UiThemeMode = "light" | "warm" | "dark";
export type UiRadiusPreset = "sharp" | "machined" | "soft";
export type UiAccentPreset = "signal" | "cobalt" | "phosphor" | "mono";

export interface UiTocHeading {
  id: string;
  text: string;
  depth?: 2 | 3;
}

export const UI_ACCENT_PRESETS: Record<
  UiAccentPreset,
  {
    label: string;
    accent: string;
    hover: string;
    ink: string;
    darkInk: string;
    /** Label colour on the accent fill (4.5:1). */
    onAccent: string;
    secondary: string;
    soft: string;
    darkSoft: string;
  }
> = {
  signal: {
    label: "Signal",
    accent: "#FF5722",
    hover: "#E64A19",
    ink: "#BD380F",
    darkInk: "#FF8A65",
    onAccent: "#211C19",
    secondary: "#FF9254",
    soft: "#FFE2D2",
    darkSoft: "rgba(255, 87, 34, 0.18)",
  },
  mono: {
    label: "Ink",
    accent: "#211C19",
    hover: "#000000",
    ink: "#211C19",
    darkInk: "#F5F1ED",
    onAccent: "#FFFFFF",
    secondary: "#665B54",
    soft: "#EAE4DF",
    darkSoft: "rgba(245, 241, 237, 0.16)",
  },
  cobalt: {
    label: "Cobalt",
    accent: "#0052FF",
    hover: "#0040CC",
    ink: "#003ECB",
    darkInk: "#75A4FF",
    onAccent: "#FFFFFF",
    secondary: "#4D88FF",
    soft: "#DCE8FF",
    darkSoft: "rgba(0, 82, 255, 0.22)",
  },
  phosphor: {
    label: "Emerald",
    accent: "#0D8A47",
    hover: "#0A6E38",
    ink: "#0A6E38",
    darkInk: "#4ADE80",
    onAccent: "#FFFFFF",
    secondary: "#34B36E",
    soft: "#D6F5E3",
    darkSoft: "rgba(13, 138, 71, 0.22)",
  },
};

export const UI_RADIUS_PRESETS: Record<
  UiRadiusPreset,
  { label: string; sm: string; md: string; lg: string }
> = {
  sharp: { label: "Sharp", sm: "0px", md: "0px", lg: "0px" },
  machined: { label: "Default", sm: "5px", md: "8px", lg: "10px" },
  soft: { label: "Rounded", sm: "8px", md: "12px", lg: "16px" },
};

/** Accent tokens (names without the leading --) an accent preset sets in one mode. */
export function accentTokenOverrides(
  preset: UiAccentPreset,
  isDark: boolean,
): Record<string, string> {
  const acc = UI_ACCENT_PRESETS[preset];
  const mono = preset === "mono" && isDark;
  return {
    "dx-accent": mono ? "#F5F1ED" : acc.accent,
    "dx-accent-hover": mono ? "#FFFFFF" : acc.hover,
    "dx-accent-ink": isDark ? acc.darkInk : acc.ink,
    "dx-accent-secondary": acc.secondary,
    "dx-accent-soft": isDark ? acc.darkSoft : acc.soft,
    // Ink in dark mode fills the accent near-white, so its label must be dark.
    "dx-on-accent": mono ? "#211C19" : acc.onAccent,
  };
}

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

  const calibrationVars = computed<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(
        accentTokenOverrides(accentPreset.value, theme.value === "dark"),
      ).map(([k, v]) => [`--${k}`, v]),
    ),
  );

  /** The shipped dx-tokens with the chosen accent preset applied, per mode. */
  const calibratedTokens = computed(() => ({
    light: { ...registryTokens.light, ...accentTokenOverrides(accentPreset.value, false) },
    dark: { ...registryTokens.dark, ...accentTokenOverrides(accentPreset.value, true) },
  }));

  function exportCalibratedCss(): string {
    const rad = UI_RADIUS_PRESETS[radiusPreset.value];
    const acc = UI_ACCENT_PRESETS[accentPreset.value];
    return [
      "/* DXLAB UI — Design System CSS Variables */",
      ":root {",
      "  --dx-ink: #211C19;",
      "  --dx-muted: #665B54;",
      "  --dx-paper: #FFFFFF;",
      "  --dx-wash: #FFF9F5;",
      "  --dx-surface-subtle: #FAF8F6;",
      "  --dx-line: #EDE4DD;",
      "  --dx-border-strong: #D9CCC3;",
      "  --dx-border-input: #8F8178;",
      `  --dx-accent: ${acc.accent};`,
      `  --dx-accent-hover: ${acc.hover};`,
      `  --dx-accent-ink: ${acc.ink};`,
      `  --dx-accent-soft: ${acc.soft};`,
      `  --dx-on-accent: ${acc.onAccent};`,
      `  --dx-radius-sm: ${rad.sm};`,
      `  --dx-radius-md: ${rad.md};`,
      `  --dx-radius-lg: ${rad.lg};`,
      "}",
      "",
      '[data-dx-surface="dark"], .dark {',
      "  --dx-ink: #F5F1ED;",
      "  --dx-muted: #A99E96;",
      "  --dx-paper: #161311;",
      "  --dx-wash: #1F1B18;",
      "  --dx-surface-subtle: #120F0E;",
      "  --dx-line: #2B2522;",
      "  --dx-border-strong: #3E3632;",
      "  --dx-border-input: #75695F;",
      `  --dx-accent-ink: ${acc.darkInk};`,
      `  --dx-accent-soft: ${acc.darkSoft};`,
      "}",
    ].join("\n");
  }

  return {
    registryOrigin,
    mainSiteOrigin,
    theme,
    radiusPreset,
    accentPreset,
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

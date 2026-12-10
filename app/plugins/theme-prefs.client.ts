import { isAccentPresetKey, normalizeHex, sanitizeOverrides } from "~/data/themes";

/**
 * Keeps the accent choice (preset, custom brand colour and token overrides)
 * across visits in localStorage. Restored after hydration, so hydration
 * matches the prerendered default; the resolved token values (`vars`) are
 * saved too, for the boot script in nuxt.config.ts to paint them before the
 * app loads. Its style is removed once the app's own vars are in place.
 */
const KEY = "dx-ui-accent-theme";

export default defineNuxtPlugin((nuxtApp) => {
  const { accentPreset, customAccent, customOverrides, customBase, accentTheme } = useUiHost();

  nuxtApp.hook("app:mounted", () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Record<string, unknown> | null;
      if (saved) {
        const brand = normalizeHex(saved.customAccent);
        if (brand) customAccent.value = brand;
        customOverrides.value = sanitizeOverrides(saved.customOverrides);
        customBase.value = isAccentPresetKey(saved.customBase) ? saved.customBase : null;
        if (saved.preset === "custom" || isAccentPresetKey(saved.preset)) accentPreset.value = saved.preset;
      }
    } catch {
      // Private mode or a corrupt entry: keep the defaults.
    }
    nextTick(() => document.getElementById("dx-theme-boot")?.remove());

    watch(
      [accentPreset, customAccent, customOverrides, customBase],
      () => {
        try {
          localStorage.setItem(
            KEY,
            JSON.stringify({
              preset: accentPreset.value,
              customAccent: customAccent.value,
              customOverrides: customOverrides.value,
              customBase: customBase.value,
              vars: accentPreset.value === "signal" ? undefined : accentTheme.value,
            }),
          );
        } catch {
          // Storage full or blocked: the choice still applies for this visit.
        }
      },
      { deep: true },
    );
  });
});

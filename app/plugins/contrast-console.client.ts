import {
  formatContrastScore,
  scoreTokenSet,
  unscoredContrastPairs,
} from "~/data/contrast";

/**
 * Dev-only contrast console. In `npm run dev` it logs a table of every token
 * pair that misses its WCAG ratio (again if the accent preset changes), and exposes `window.dxContrast()` for the full light + dark report.
 * Production builds drop it (import.meta.dev is false).
 */
export default defineNuxtPlugin(() => {
  if (!import.meta.dev) return;

  const { calibratedTokens, accentPreset } = useUiHost();

  const report = () => {
    const scores = scoreTokenSet(calibratedTokens.value);
    console.table(
      scores.map((s) => ({
        mode: s.mode,
        pair: `--${s.fg} on --${s.bg}`,
        use: s.use,
        ratio: s.ratio,
        level: s.level,
        pass: s.pass,
      })),
    );
    return scores;
  };

  (window as unknown as { dxContrast: typeof report }).dxContrast = report;

  watch(
    calibratedTokens,
    (tokens) => {
      const failing = scoreTokenSet(tokens).filter((s) => !s.pass);
      const unscored = unscoredContrastPairs(tokens);
      const tag = `[dx-contrast] ${accentPreset.value} preset`;
      for (const p of unscored) {
        console.warn(`${tag}: could not score --${p.fg} on --${p.bg} (${p.mode}); token missing or not hex/rgb().`);
      }
      if (!failing.length && !unscored.length) {
        console.info(`${tag}: every token pair meets its WCAG ratio.`);
        return;
      }
      if (!failing.length) return;
      console.groupCollapsed(
        `${tag}: ${failing.length} pair(s) below WCAG. Run dxContrast() for the full report.`,
      );
      for (const s of failing) console.warn(formatContrastScore(s));
      console.groupEnd();
    },
    { immediate: true },
  );
});

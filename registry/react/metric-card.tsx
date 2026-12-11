export function DxMetricCard({ label, value, delta, trend = "up", sparkline = [22, 31, 29, 46, 52, 68, 89] }: { label: string; value: string; delta?: string; trend?: "up" | "down" | "flat"; sparkline?: number[] }) {
  const min = Math.min(...sparkline);
  const range = Math.max(...sparkline) - min || 1;
  const d = sparkline.map((v, i) => `${i === 0 ? "M" : "L"}${((i / Math.max(1, sparkline.length - 1)) * 88).toFixed(1)},${(28 - ((v - min) / range) * 24 - 2).toFixed(1)}`).join(" ");
  return (
    <article className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-3 rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4.5">
      <span className="text-xs font-medium text-[var(--dx-muted,#665B54)]">{label}</span>
      <div className="flex items-end justify-between gap-4">
        <strong className="text-3xl font-bold tracking-tight text-[var(--dx-ink,#211C19)] tabular-nums">{value}</strong>
        <svg className="h-8 w-22" viewBox="0 0 88 32" fill="none"><path d={d} stroke={trend === "down" ? "var(--dx-danger,#C2271A)" : "var(--dx-accent,#FF5722)"} strokeWidth="2" strokeLinecap="round" /></svg>
      </div>
      {delta && <span className={`w-fit rounded-full px-2 py-0.5 font-mono text-xs font-semibold ${trend === "down" ? "bg-[var(--dx-danger-bg,#fef2f2)] text-[var(--dx-danger,#c2271a)]" : "bg-[var(--dx-success-bg,#ecfdf3)] text-[var(--dx-success,#15803d)]"}`}>{delta}</span>}
    </article>
  );
}

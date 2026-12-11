import * as React from "react";

export function DxChartCard({ title, unit = "", series }: { title: string; unit?: string; series: { label: string; value: number }[] }) {
  const [active, setActive] = React.useState(Math.max(0, series.length - 1));
  const max = Math.max(1, ...series.map((s) => s.value));
  const pt = series[active];
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4.5">
      <header className="mb-3 flex justify-between">
        <h3 className="text-sm font-semibold text-[var(--dx-ink,#211C19)]">{title}</h3>
        {pt && <strong className="font-mono text-sm text-[var(--dx-accent-ink,#BD380F)]">{pt.value} {unit}</strong>}
      </header>
      <div className="grid h-28 grid-flow-col items-end gap-2 border-b border-[var(--dx-line,#EDE4DD)]">
        {series.map((s, i) => (
          <div key={s.label} tabIndex={0} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="flex h-full cursor-pointer items-end justify-center">
            <div style={{ height: `${Math.max(10, Math.round((s.value / max) * 100))}%` }} className={`supports-[corner-shape:squircle]:rounded-t-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full max-w-8 rounded-t ${i === active ? "bg-[var(--dx-accent,#FF5722)]" : "bg-[var(--dx-accent-soft,#FFE2D2)]"}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function DxAreaChart({ title, total, points = [28, 36, 33, 49, 54, 66, 74, 92] }: { title: string; total: string; points?: number[] }) {
  const max = Math.max(1, ...points);
  const line = points.map((v, i) => `${i === 0 ? "M" : "L"}${Math.round((i / (points.length - 1)) * 280)},${Math.round(96 - (v / max) * 78)}`).join(" ");
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4.5">
      <header className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold text-[var(--dx-ink,#211C19)]">{title}</h3>
        <strong className="font-mono text-base text-[var(--dx-ink,#211C19)]">{total}</strong>
      </header>
      <svg viewBox="0 0 280 106" className="h-28 w-full">
        <defs>
          <linearGradient id="dxArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--dx-accent,#FF5722)" }} stopOpacity="0.3" />
            <stop offset="100%" style={{ stopColor: "var(--dx-accent,#FF5722)" }} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line} L280,104 L0,104 Z`} fill="url(#dxArea)" />
        <path d={line} fill="none" style={{ stroke: "var(--dx-accent,#FF5722)" }} strokeWidth="2.2" />
      </svg>
    </section>
  );
}

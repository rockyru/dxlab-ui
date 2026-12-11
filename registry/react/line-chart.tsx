export function DxLineChart({ title, primary, secondary }: { title: string; primary: number[]; secondary: number[] }) {
  const max = Math.max(1, ...primary, ...secondary);
  const path = (arr: number[]) => arr.map((v, i) => `${i === 0 ? "M" : "L"}${Math.round((i / (arr.length - 1)) * 270)},${Math.round(92 - (v / max) * 76)}`).join(" ");
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4.5">
      <h3 className="mb-3 text-sm font-semibold text-[var(--dx-ink,#211C19)]">{title}</h3>
      <svg viewBox="0 0 270 98" className="h-28 w-full">
        <path d={path(secondary)} fill="none" style={{ stroke: "var(--dx-muted,#665B54)" }} strokeWidth="1.75" strokeDasharray="4 4" />
        <path d={path(primary)} fill="none" style={{ stroke: "var(--dx-accent,#FF5722)" }} strokeWidth="2.25" />
      </svg>
    </section>
  );
}

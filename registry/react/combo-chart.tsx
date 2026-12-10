export function DxComboChart({ bars, line }: { bars: number[]; line: number[] }) {
  const max = Math.max(1, ...bars, ...line);
  const pts = line.map((v, i) => `${i * (240 / line.length) + 17},${90 - (v / max) * 76}`).join(" ");
  return (
    <svg viewBox="0 0 240 96" className="h-26 w-full">
      {bars.map((b, i) => (
        <rect key={i} x={i * (240 / bars.length) + 6} y={90 - (b / max) * 76} width="22" height={(b / max) * 76} rx="4" style={{ fill: "var(--dx-accent-soft,#FFE2D2)" }} />
      ))}
      <polyline points={pts} fill="none" style={{ stroke: "var(--dx-ink,#211C19)" }} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

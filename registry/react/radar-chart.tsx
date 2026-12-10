export function DxRadarChart({ axes }: { axes: { label: string; score: number }[] }) {
  const pts = axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const r = (a.score / 100) * 42;
    return `${(60 + Math.cos(angle) * r).toFixed(1)},${(60 + Math.sin(angle) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="42" fill="none" style={{ stroke: "var(--dx-line,#EDE4DD)" }} />
      <polygon points={pts} fill="rgba(255,87,34,0.22)" style={{ stroke: "var(--dx-accent,#FF5722)" }} strokeWidth="2" />
    </svg>
  );
}

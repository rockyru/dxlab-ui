export function DxActivityRings({ rings }: { rings: { label: string; percent: number; color: string }[] }) {
  return (
    <div className="flex items-center gap-5">
      <svg width="96" height="96" viewBox="0 0 96 96">
        {rings.map((r, i) => {
          const rad = 38 - i * 10;
          const circ = 2 * Math.PI * rad;
          return (
            <g key={r.label}>
              <circle cx="48" cy="48" r={rad} fill="none" style={{ stroke: "var(--dx-line,#EDE4DD)" }} strokeWidth="6" />
              <circle cx="48" cy="48" r={rad} fill="none" stroke={r.color} strokeWidth="6" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - r.percent / 100)} transform="rotate(-90 48 48)" />
            </g>
          );
        })}
      </svg>
      <div className="flex flex-col gap-1 text-xs">
        {rings.map((r) => (
          <div key={r.label}><strong className="font-mono">{r.percent}%</strong> {r.label}</div>
        ))}
      </div>
    </div>
  );
}

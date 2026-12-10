const shades = ["bg-[var(--dx-line,#EDE4DD)]", "bg-[color-mix(in_srgb,var(--dx-accent,#FF5722)_24%,var(--dx-paper,#FFFFFF))]", "bg-[color-mix(in_srgb,var(--dx-accent,#FF5722)_48%,var(--dx-paper,#FFFFFF))]", "bg-[color-mix(in_srgb,var(--dx-accent,#FF5722)_74%,var(--dx-paper,#FFFFFF))]", "bg-[var(--dx-accent,#FF5722)]"];

export function DxHeatmapChart({ cells }: { cells: number[] }) {
  return (
    <div className="grid grid-cols-12 gap-1">
      {cells.map((lvl, idx) => (
        <span key={idx} title={`Level ${lvl}`} className={`aspect-square rounded-xs ${shades[Math.min(4, Math.max(0, lvl))]}`} />
      ))}
    </div>
  );
}

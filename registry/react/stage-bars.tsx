export function DxStageBars({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--dx-line,#EDE4DD)] gap-0.5">
        {segments.map((s) => (
          <span key={s.label} style={{ width: `${s.value}%`, background: s.color }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-[var(--dx-muted,#665B54)]">
        {segments.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <i style={{ background: s.color }} className="h-2 w-2 rounded-full" />
            {s.label} ({s.value}%)
          </span>
        ))}
      </div>
    </div>
  );
}

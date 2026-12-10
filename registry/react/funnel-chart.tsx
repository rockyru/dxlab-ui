export function DxFunnelChart({ stages }: { stages: { label: string; count: number }[] }) {
  const top = stages[0]?.count || 1;
  return (
    <div className="flex w-full flex-col gap-2.5">
      {stages.map((s) => {
        const pct = Math.round((s.count / top) * 100);
        return (
          <div key={s.label}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-[var(--dx-ink,#211C19)]">{s.label}</span>
              <span className="font-mono text-[var(--dx-accent-ink,#BD380F)]">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[var(--dx-line,#EDE4DD)]">
              <div style={{ width: `${pct}%` }} className="h-full rounded-full bg-[var(--dx-accent,#FF5722)]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

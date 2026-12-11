export function DxAgentTrace({ title = "Agent execution trace", elapsed, steps }: { title?: string; elapsed?: string; steps: { label: string; detail?: string; status: "done" | "running" | "pending" }[] }) {
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-3 rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4">
      <header className="flex items-center justify-between">
        <strong className="text-xs font-semibold text-[var(--dx-ink,#211C19)]">{title}</strong>
        {elapsed && <span className="rounded-full bg-[var(--dx-accent-soft,#FFE2D2)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--dx-accent-ink,#BD380F)]">{elapsed}</span>}
      </header>
      <ol className="flex flex-col gap-2 text-xs">
        {steps.map((s, i) => (
          <li key={i} className="grid grid-cols-[18px_1fr_auto] items-center gap-2.5">
            <span className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${s.status === "done" ? "border-[var(--dx-success-border,#bbf7d0)] bg-[var(--dx-success-bg,#f0fdf4)] text-[var(--dx-success,#15803d)]" : s.status === "running" ? "border-[var(--dx-accent,#FF5722)] bg-[var(--dx-accent-soft,#FFE2D2)] text-[var(--dx-accent,#FF5722)]" : "border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)]"}`}>
              {s.status === "done" ? "✓" : "·"}
            </span>
            <span className="truncate font-medium text-[var(--dx-ink,#211C19)]">{s.label}</span>
            {s.detail && <code className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{s.detail}</code>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function DxMultiAgentPanel({ agents }: { agents: { role: string; model: string; task: string; state: "working" | "done" }[] }) {
  return (
    <div className="grid w-full gap-2">
      {agents.map((a) => (
        <div key={a.role} className="supports-[corner-shape:squircle]:rounded-[calc(12px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center justify-between gap-3 rounded-xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-3.5 py-2.5">
          <div>
            <strong className="block text-xs font-semibold text-[var(--dx-ink,#211C19)]">{a.role}</strong>
            <span className="text-[11px] text-[var(--dx-muted,#665B54)]">{a.task}</span>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${a.state === "working" ? "bg-[var(--dx-accent-soft,#FFE2D2)] text-[var(--dx-accent-ink,#BD380F)]" : "bg-[var(--dx-success-bg,#ecfdf3)] text-[var(--dx-success,#15803d)]"}`}>
            {a.model}
          </span>
        </div>
      ))}
    </div>
  );
}

export function DxAgentThinking({ label = "Reasoning across workspace...", tokens = "412 tok" }: { label?: string; tokens?: string }) {
  return (
    <div role="status" aria-live="polite" className="inline-flex items-center gap-2.5 rounded-full border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-3.5 py-1.5 text-xs font-medium text-[var(--dx-ink,#211C19)]">
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--dx-accent,#FF5722)]" />
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--dx-accent,#FF5722)] [animation-delay:150ms]" />
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--dx-accent,#FF5722)] [animation-delay:300ms]" />
      </span>
      <span>{label}</span>
      {tokens && <code className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{tokens}</code>}
    </div>
  );
}

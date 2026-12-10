export function DxAgentComposer({ value, onChange, onSubmit, modelName = "Claude Sonnet", contextChips = ["AGENTS.md"] }: { value: string; onChange: (v: string) => void; onSubmit?: (v: string) => void; modelName?: string; contextChips?: string[] }) {
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-2xl border border-[var(--dx-border-strong,#D9CCC3)] bg-white p-3.5 focus-within:border-[var(--dx-accent,#FF5722)] focus-within:ring-2 focus-within:ring-[var(--dx-accent-soft,#FFE2D2)]">
      {contextChips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {contextChips.map((c) => (
            <span key={c} className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-md border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)] px-2 py-0.5 font-mono text-[11px] text-[var(--dx-ink,#211C19)]">{c}</span>
          ))}
        </div>
      )}
      <textarea
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ask the agent to inspect routes or generate code..."
        className="w-full resize-none bg-transparent text-sm text-[var(--dx-ink,#211C19)] outline-none"
      />
      <div className="flex items-center justify-between border-t border-[var(--dx-line,#EDE4DD)] pt-2">
        <span className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-md border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)] px-2.5 py-1 text-xs font-semibold">{modelName}</span>
        <button type="button" onClick={() => onSubmit?.(value)} className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-md bg-[var(--dx-accent,#FF5722)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--dx-accent-hover,#E64A19)]">
          Run prompt →
        </button>
      </div>
    </div>
  );
}

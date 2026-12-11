import * as React from "react";

export function DxSettingsPanel() {
  const [reveal, setReveal] = React.useState(false);
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4.5">
      <span className="text-[11px] font-semibold uppercase text-[var(--dx-accent-ink,#BD380F)]">Security</span>
      <h3 className="text-sm font-semibold text-[var(--dx-ink,#211C19)]">Scoped Edge API Token</h3>
      <div className="supports-[corner-shape:squircle]:rounded-[calc(8px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] mt-3 flex items-center justify-between rounded-lg border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)] px-3 py-2 font-mono text-xs">
        <span>{reveal ? "dx_live_98a4c210e77b4f19c" : "dx_live_••••••••••••f19c"}</span>
        <button type="button" onClick={() => setReveal(!reveal)} className="font-sans font-semibold text-[var(--dx-accent-ink,#BD380F)]">
          {reveal ? "Hide" : "Reveal"}
        </button>
      </div>
    </section>
  );
}

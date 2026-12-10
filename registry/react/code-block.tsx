import * as React from "react";

export function DxCodeBlock({ code, language = "tsx", filename }: { code: string; language?: string; filename?: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-hidden rounded-2xl border border-[var(--dx-code-line,#2E2825)] bg-[var(--dx-code-bg,#181412)] text-[var(--dx-code-fg,#F6F1EC)]">
      <div className="flex items-center justify-between border-b border-[var(--dx-code-line,#2E2825)] bg-[var(--dx-code-bar,#211C19)] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--dx-code-muted,#D6CBC3)]">
          <span className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded bg-[FF5722]/20 px-1.5 py-0.5 text-[10px] uppercase text-[var(--dx-code-accent,#FF9E80)]">{language}</span>
          {filename && <span>{filename}</span>}
        </div>
        <button
          type="button"
          onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded border border-[var(--dx-code-line,#3A322E)] bg-[var(--dx-code-chip,#28221F)] px-2.5 py-1 text-[11px] font-medium hover:border-[FF5722]"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-xs leading-relaxed"><code>{code}</code></pre>
    </div>
  );
}

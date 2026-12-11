import * as React from "react";
import { DxButton } from "./button";

export type DxContextKind = "system" | "tools" | "files" | "messages" | "other";

export interface DxContextSegment {
  id: string;
  label: string;
  tokens: number;
  kind?: DxContextKind;
}

const compactFmt = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

const STRIPES =
  "bg-[repeating-linear-gradient(135deg,var(--dx-border-strong,#d9ccc3)_0_3px,transparent_3px_6px)]";

const COLOR: Record<DxContextKind | "reserved" | "free", string> = {
  system: "bg-[var(--dx-ink,#211c19)]",
  tools: "bg-[var(--dx-accent-secondary,#ff9254)]",
  files: "bg-[var(--dx-muted,#665b54)]",
  messages: "bg-[var(--dx-accent,#ff5722)]",
  other: "bg-[var(--dx-border-strong,#d9ccc3)]",
  reserved: STRIPES,
  free: "bg-[var(--dx-surface-subtle,#faf8f6)] shadow-[inset_0_0_0_1px_var(--dx-border-strong,#d9ccc3)]",
};

const PCT_TONE = {
  ok: "",
  warning: "font-semibold text-[var(--dx-warning,#b45309)]",
  danger: "font-semibold text-[var(--dx-danger,#c2271a)]",
} as const;

export function DxContextWindow({
  segments,
  limit,
  reservedOutputTokens = 0,
  warnAt = 0.8,
  model = "",
  title = "Context window",
  compactable = false,
  compactLabel = "Compact context",
  onCompact,
}: {
  segments: DxContextSegment[];
  /** The model's context window, in tokens. */
  limit: number;
  /** Tokens held back for the reply. */
  reservedOutputTokens?: number;
  /** Share of the window (0–1) at which the meter turns amber. */
  warnAt?: number;
  model?: string;
  title?: string;
  /** Shows a compact button once the warning level is reached. */
  compactable?: boolean;
  compactLabel?: string;
  onCompact?: () => void;
}) {
  const titleId = React.useId();
  const parts = segments.map((s) => ({ ...s, tokens: Math.max(0, s.tokens), kind: s.kind ?? "other" }));
  const used = parts.reduce((a, s) => a + s.tokens, 0);
  const reserved = Math.max(0, reservedOutputTokens);
  const cap = Math.max(0, limit);
  const taken = used + reserved;
  const free = Math.max(0, cap - taken);
  // Bars are drawn against the larger of the window and what is in it, so an overflow never spills out.
  const scale = Math.max(cap, taken);
  const width = (v: number) => (scale ? `${(v / scale) * 100}%` : "0%");
  const fill = cap ? taken / cap : taken > 0 ? Infinity : 0;
  const pct = fill === Infinity ? 100 : Math.round(fill * 100);
  const tone = fill >= 1 ? "danger" : fill >= warnAt ? "warning" : "ok";
  const share = (v: number) => (cap ? `${Math.round((v / cap) * 100)}%` : "—");
  const valueText =
    fill >= 1
      ? `Full: ${compactFmt.format(taken)} of ${compactFmt.format(cap)} tokens`
      : `${pct}% of ${compactFmt.format(cap)} tokens used`;

  const legend: { key: string; label: string; tokens: number; kind: keyof typeof COLOR }[] = [
    ...parts.map((s) => ({ key: s.id, label: s.label, tokens: s.tokens, kind: s.kind })),
    ...(reserved > 0 ? [{ key: "__reserved", label: "Reserved for output", tokens: reserved, kind: "reserved" as const }] : []),
    { key: "__free", label: "Free", tokens: free, kind: "free" as const },
  ];

  return (
    <section
      aria-labelledby={titleId}
      data-tone={tone}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211c19)]"
    >
      <header className="flex items-center justify-between gap-2.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        {model && <span className="font-mono text-[11px] text-[var(--dx-muted,#665b54)]">{model}</span>}
      </header>
      <p className="m-0 text-[12.5px] text-[var(--dx-muted,#665b54)]">
        <strong className="text-xl font-[680] tabular-nums text-[var(--dx-ink,#211c19)]">{compactFmt.format(taken)}</strong> of{" "}
        {compactFmt.format(cap)} tokens <span className={PCT_TONE[tone]}>· {pct}%</span>
      </p>
      <div
        role="meter"
        aria-label="Context used"
        aria-valuenow={Math.min(100, pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={valueText}
        className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-[var(--dx-surface-subtle,#faf8f6)] shadow-[inset_0_0_0_1px_var(--dx-line,#ede4dd)]"
      >
        {parts.map((s) =>
          s.tokens > 0 ? <span key={s.id} data-kind={s.kind} className={`h-full ${COLOR[s.kind]}`} style={{ width: width(s.tokens) }} /> : null,
        )}
        {reserved > 0 && <span data-kind="reserved" className={`h-full ${STRIPES}`} style={{ width: width(reserved) }} />}
      </div>
      <ul className="m-0 flex list-none flex-col gap-[5px] p-0">
        {legend.map((s) => (
          <li key={s.key} data-kind={s.kind} className="grid grid-cols-[8px_minmax(0,1fr)_auto_3.5em] items-center gap-2 text-xs">
            <span
              aria-hidden="true"
              className={`supports-[corner-shape:squircle]:rounded-[calc(2px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] size-2 rounded-[2px] ${COLOR[s.kind]}`}
            />
            <span className="truncate">{s.label}</span>
            <span className="font-mono font-semibold">{compactFmt.format(s.tokens)}</span>
            <span className="text-right font-mono text-[var(--dx-muted,#665b54)]">{share(s.tokens)}</span>
          </li>
        ))}
      </ul>
      {compactable && tone !== "ok" && (
        <footer className="flex items-center justify-between gap-2.5 border-t border-[var(--dx-line,#ede4dd)] pt-2.5">
          <span className="text-xs text-[var(--dx-muted,#665b54)]">
            {tone === "danger" ? "The window is full." : "The window is nearly full."}
          </span>
          <DxButton variant="secondary" size="sm" onClick={onCompact}>
            {compactLabel}
          </DxButton>
        </footer>
      )}
    </section>
  );
}

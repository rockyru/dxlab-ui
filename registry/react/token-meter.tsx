import * as React from "react";

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

const COLOR = {
  input: "bg-[var(--dx-accent,#FF5722)]",
  cached: "bg-[var(--dx-accent-secondary,#FF9254)]",
  output: "bg-[var(--dx-ink,#211C19)]",
  reasoning: "bg-[var(--dx-muted,#665B54)]",
} as const;

const METER = {
  ok: "bg-[var(--dx-success-solid,#22c55e)]",
  warning: "bg-[var(--dx-warning-solid,#f59e0b)]",
  danger: "bg-[var(--dx-danger-solid,#ef4444)]",
} as const;

// Prop names match the Vercel AI SDK's usage object, so `{...usage}` works.
export function DxTokenMeter({
  inputTokens,
  outputTokens,
  cachedInputTokens = 0,
  reasoningTokens = 0,
  costUsd,
  budgetUsd,
  model = "",
  title = "Usage",
}: {
  inputTokens: number;
  outputTokens: number;
  /** Input tokens served from the prompt cache (counted inside inputTokens). */
  cachedInputTokens?: number;
  /** Reasoning tokens (counted inside outputTokens). */
  reasoningTokens?: number;
  costUsd?: number;
  budgetUsd?: number;
  model?: string;
  title?: string;
}) {
  const titleId = React.useId();
  const cached = Math.max(0, Math.min(cachedInputTokens, inputTokens));
  const reasoning = Math.max(0, Math.min(reasoningTokens, outputTokens));
  const segments = [
    { key: "input", label: "Input", value: Math.max(0, inputTokens - cached) },
    { key: "cached", label: "Cached", value: cached },
    { key: "output", label: "Output", value: Math.max(0, outputTokens - reasoning) },
    { key: "reasoning", label: "Reasoning", value: reasoning },
  ] as const;
  const total = segments.reduce((a, s) => a + s.value, 0);
  const share = (v: number) => (total ? `${(v / total) * 100}%` : "0%");
  // A zero budget is spent as soon as anything costs money.
  const budgetShare =
    costUsd === undefined || budgetUsd === undefined
      ? undefined
      : budgetUsd <= 0
        ? costUsd > 0
          ? Infinity
          : 0
        : costUsd / budgetUsd;
  const budgetPct = budgetShare === Infinity ? 100 : Math.round((budgetShare ?? 0) * 100);
  const tone = (budgetShare ?? 0) >= 1 ? "danger" : (budgetShare ?? 0) >= 0.8 ? "warning" : "ok";

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)]"
    >
      <header className="flex items-center justify-between gap-2.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        {model && <span className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{model}</span>}
      </header>
      <p className="m-0 text-[12.5px] text-[var(--dx-muted,#665B54)]">
        <strong className="text-xl font-[680] tabular-nums text-[var(--dx-ink,#211C19)]">{compact.format(total)}</strong> tokens
        {costUsd !== undefined && <span> · {usd.format(costUsd)}</span>}
      </p>
      <div aria-hidden="true" className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-[var(--dx-surface-subtle,#FAF8F6)]">
        {segments.map((s) =>
          s.value > 0 ? <span key={s.key} data-kind={s.key} className={`h-full ${COLOR[s.key]}`} style={{ width: share(s.value) }} /> : null,
        )}
      </div>
      <dl className="m-0 grid grid-cols-4 gap-2">
        {segments.map((s) => (
          <div key={s.key} data-kind={s.key}>
            <dt className="flex items-center gap-1.5 text-[11.5px] text-[var(--dx-muted,#665B54)]">
              <span aria-hidden="true" className={`supports-[corner-shape:squircle]:rounded-[calc(2px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] size-2 rounded-[2px] ${COLOR[s.key]}`} />
              {s.label}
            </dt>
            <dd className="mt-0.5 font-mono text-[12.5px] font-semibold">{compact.format(s.value)}</dd>
          </div>
        ))}
      </dl>
      {budgetShare !== undefined && (
        <div data-tone={tone} className="flex flex-col gap-1.5 border-t border-[var(--dx-line,#EDE4DD)] pt-2.5">
          <div className="flex justify-between text-xs text-[var(--dx-muted,#665B54)]">
            <span>Budget</span>
            <span className="font-mono text-[var(--dx-ink,#211C19)]">
              {usd.format(costUsd!)} of {usd.format(budgetUsd!)}
            </span>
          </div>
          <div
            role="meter"
            aria-label="Budget used"
            aria-valuenow={Math.min(100, budgetPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuetext={budgetShare === Infinity ? "Over a zero budget" : `${budgetPct}% of budget used`}
            className="h-1.5 overflow-hidden rounded-full bg-[var(--dx-surface-subtle,#FAF8F6)]"
          >
            <span className={`block h-full rounded-full ${METER[tone]}`} style={{ width: `${Math.min(1, budgetShare) * 100}%` }} />
          </div>
        </div>
      )}
    </section>
  );
}

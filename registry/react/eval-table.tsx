import * as React from "react";
import { DxBadge } from "./badge";

export interface DxEvalResult {
  id: string;
  name: string;
  /** Score from 0 to 1. */
  score: number;
  /** The previous run's score, to show the change. */
  baseline?: number;
  /** Overrides the pass/fail worked out from `threshold`. */
  passed?: boolean;
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
const trendClass = (d: number) =>
  d > 0 ? "text-[var(--dx-success,#15803d)]" : d < 0 ? "text-[var(--dx-danger,#c2271a)]" : "";

export function DxEvalTable({
  results,
  threshold = 0.8,
  title = "Eval results",
}: {
  results: DxEvalResult[];
  /** Scores at or above this pass. */
  threshold?: number;
  title?: string;
}) {
  const titleId = React.useId();
  const passes = (r: DxEvalResult) => r.passed ?? r.score >= threshold;
  const n = results.length || 1;
  const mean = results.reduce((a, r) => a + r.score, 0) / n;
  const withBase = results.filter((r) => r.baseline !== undefined);
  const summaryDelta = withBase.length
    ? withBase.reduce((a, r) => a + r.score, 0) / withBase.length - withBase.reduce((a, r) => a + r.baseline!, 0) / withBase.length
    : undefined;

  const cell = "border-t border-[var(--dx-line,#EDE4DD)] px-2 py-[7px] whitespace-nowrap";

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)]"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-1.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        <div className="flex gap-3 text-xs text-[var(--dx-muted,#665B54)] [&_strong]:tabular-nums [&_strong]:text-[var(--dx-ink,#211C19)]">
          <span>
            <strong>
              {results.filter(passes).length}/{results.length}
            </strong>{" "}
            passed
          </span>
          <span>
            mean <strong>{pct(mean)}</strong>
          </span>
          {summaryDelta !== undefined && (
            <span className={trendClass(summaryDelta)}>
              {summaryDelta >= 0 ? "+" : "−"}
              {Math.abs(Math.round(summaryDelta * 100))} vs baseline
            </span>
          )}
        </div>
      </header>
      {/* Focusable so keyboard users can scroll it when the table overflows. */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={titleId}
        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-x-auto rounded-[var(--dx-radius-sm,5px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#FF5722)]"
      >
        <table className="w-full border-collapse text-left text-[12.5px]">
          <thead>
            <tr className="text-[11px] font-semibold text-[var(--dx-muted,#665B54)]">
              <th scope="col" className="px-2 py-[7px] font-semibold">Eval</th>
              <th scope="col" className="px-2 py-[7px] font-semibold">Score</th>
              <th scope="col" className="px-2 py-[7px] text-right font-semibold">Change</th>
              <th scope="col" className="px-2 py-[7px] text-right font-semibold">Result</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => {
              const ok = passes(r);
              const d = r.baseline === undefined ? undefined : Math.round((r.score - r.baseline) * 100);
              return (
                <tr key={r.id}>
                  <th scope="row" className={`${cell} font-[560]`}>
                    {r.name}
                  </th>
                  <td className={cell}>
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="relative h-1.5 w-24 rounded-full bg-[var(--dx-surface-subtle,#FAF8F6)]">
                        <span
                          className={`absolute inset-y-0 left-0 rounded-full ${ok ? "bg-[var(--dx-success-solid,#22c55e)]" : "bg-[var(--dx-danger-solid,#ef4444)]"}`}
                          style={{ width: pct(Math.max(0, Math.min(1, r.score))) }}
                        />
                        <span className="absolute -inset-y-[3px] -ml-px w-0.5 bg-[var(--dx-ink,#211C19)]" style={{ left: pct(threshold) }} />
                      </span>
                      <span className="font-mono text-[11.5px] tabular-nums">{pct(r.score)}</span>
                    </span>
                  </td>
                  <td className={`${cell} text-right`}>
                    {d === undefined ? (
                      <span className="text-[var(--dx-muted,#665B54)]">
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">no baseline</span>
                      </span>
                    ) : (
                      <span className={`font-mono text-[11.5px] tabular-nums ${trendClass(d)}`}>
                        <span aria-hidden="true">{d === 0 ? "±0" : `${d > 0 ? "+" : "−"}${Math.abs(d)}`}</span>
                        <span className="sr-only">{d === 0 ? "no change" : `${d > 0 ? "up" : "down"} ${Math.abs(d)} points`}</span>
                      </span>
                    )}
                  </td>
                  <td className={`${cell} text-right`}>
                    <DxBadge tone={ok ? "success" : "danger"}>{ok ? "Pass" : "Fail"}</DxBadge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

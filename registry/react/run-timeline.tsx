import * as React from "react";

export interface DxRunStep {
  id: string;
  label: string;
  /** What ran: a tool call, a model turn, reasoning, or a message. */
  kind?: "tool" | "model" | "reasoning" | "message";
  state: "pending" | "running" | "done" | "error" | "skipped";
  /** Milliseconds from the start of the run. */
  startMs: number;
  /** How long it took. Running steps without it extend to the end of the run. */
  durationMs?: number;
  detail?: string;
}

const STATE_LABEL: Record<DxRunStep["state"], string> = {
  pending: "Pending",
  running: "Running",
  done: "Done",
  error: "Failed",
  skipped: "Skipped",
};

const BAR: Record<DxRunStep["state"], string> = {
  pending: "bg-[var(--dx-border-strong,#D9CCC3)]",
  skipped: "bg-[var(--dx-border-strong,#D9CCC3)]",
  done: "bg-[var(--dx-success-solid,#22c55e)]",
  error: "bg-[var(--dx-danger-solid,#ef4444)]",
  running:
    "bg-[repeating-linear-gradient(-45deg,var(--dx-accent,#FF5722)_0_6px,var(--dx-accent-secondary,#FF9254)_6px_12px)] bg-[length:17px_17px] animate-[dx-run-stripes_0.8s_linear_infinite] motion-reduce:animate-none",
};

const keyframes = "@keyframes dx-run-stripes{to{background-position:17px 0}}";

function formatMs(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  if (ms < 59_500) return `${(ms / 1000).toFixed(ms < 9_950 ? 1 : 0)}s`;
  // Round to whole seconds first, so 119.7s reads "2m 0s", not "1m 60s".
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}m ${total % 60}s`;
}

export function DxRunTimeline({
  steps,
  title = "Run timeline",
  totalMs,
}: {
  steps: DxRunStep[];
  title?: string;
  /** Length of the run in ms. Defaults to the end of the last step. */
  totalMs?: number;
}) {
  const titleId = React.useId();
  const total = totalMs || Math.max(1, ...steps.map((s) => s.startMs + (s.durationMs ?? 0)));
  const bar = (s: DxRunStep) => {
    const length = s.durationMs ?? (s.state === "running" ? total - s.startMs : 0);
    const left = Math.min(100, (s.startMs / total) * 100);
    const width = Math.max(1.2, Math.min(100 - left, (length / total) * 100));
    return { left: `${left}%`, width: `${width}%` };
  };

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)]"
    >
      <style href="dx-run-timeline-keyframes" precedence="default">
        {keyframes}
      </style>
      <header className="flex items-baseline justify-between">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        <span className="font-mono text-[11.5px] text-[var(--dx-muted,#665B54)]">{formatMs(total)}</span>
      </header>
      <ol className="m-0 flex list-none flex-col gap-[9px] p-0">
        {steps.map((s) => (
          <li
            key={s.id}
            data-state={s.state}
            className="grid grid-cols-[minmax(0,150px)_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 text-[12.5px]"
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <span
                className={`truncate ${s.state === "pending" || s.state === "skipped" ? "text-[var(--dx-muted,#665B54)]" : ""}`}
              >
                {s.label}
              </span>
              {s.kind && <span className="flex-none font-mono text-[10px] text-[var(--dx-muted,#665B54)]">{s.kind}</span>}
            </span>
            <span aria-hidden="true" className="relative h-2 rounded-full bg-[var(--dx-surface-subtle,#FAF8F6)]">
              <span className={`absolute inset-y-0 rounded-full ${BAR[s.state]}`} style={bar(s)} />
            </span>
            <span className="flex gap-2 whitespace-nowrap font-mono text-[11px] text-[var(--dx-muted,#665B54)]">
              <span
                className={
                  s.state === "error"
                    ? "text-[var(--dx-danger,#c2271a)]"
                    : s.state === "running"
                      ? "text-[var(--dx-accent-ink,#BD380F)]"
                      : undefined
                }
              >
                {STATE_LABEL[s.state]}
              </span>
              {s.durationMs !== undefined && <span>{formatMs(s.durationMs)}</span>}
              <span className="sr-only">, started at {formatMs(s.startMs)}</span>
            </span>
            {s.detail && (
              <span className="col-start-2 col-end-[-1] font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{s.detail}</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

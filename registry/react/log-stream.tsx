import * as React from "react";
import { DxButton } from "./button";

export type DxLogLevel = "debug" | "info" | "warn" | "error";

export interface DxLogLine {
  id: string;
  message: string;
  level?: DxLogLevel;
  /** Timestamp, already formatted. */
  ts?: string;
  /** Where the line came from, e.g. a service or agent name. */
  source?: string;
}

const LEVELS: DxLogLevel[] = ["debug", "info", "warn", "error"];

const LINE: Record<DxLogLevel, string> = {
  debug: "",
  info: "",
  warn: "bg-[var(--dx-warning-bg,#fffbeb)]",
  error: "bg-[var(--dx-danger-bg,#fef2f2)]",
};
const LEVEL_TEXT: Record<DxLogLevel, string> = {
  debug: "text-[var(--dx-muted,#665b54)]",
  info: "text-[var(--dx-ink,#211c19)]",
  warn: "text-[var(--dx-warning,#b45309)]",
  error: "text-[var(--dx-danger,#c2271a)]",
};

export function DxLogStream({
  lines,
  title = "Logs",
  live = false,
  maxHeight = 280,
  emptyText = "No log lines yet.",
}: {
  lines: DxLogLine[];
  title?: string;
  /** Shows a live indicator while lines are still arriving. */
  live?: boolean;
  /** Height of the scrolling area, in px. */
  maxHeight?: number;
  emptyText?: string;
}) {
  const titleId = React.useId();
  const viewport = React.useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = React.useState<DxLogLevel[]>([]);
  // Follows the newest line until the reader scrolls up.
  const [follow, setFollow] = React.useState(true);

  const counts: Record<DxLogLevel, number> = { debug: 0, info: 0, warn: 0, error: 0 };
  for (const l of lines) counts[l.level ?? "info"]++;
  const visible = lines.filter((l) => !hidden.includes(l.level ?? "info"));
  const lastId = lines[lines.length - 1]?.id;

  const toBottom = () => {
    const el = viewport.current;
    if (el) el.scrollTop = el.scrollHeight;
  };
  React.useEffect(() => {
    if (follow) toBottom();
  }, [visible.length, lastId, follow]);

  const toggle = (level: DxLogLevel) =>
    setHidden((h) => (h.includes(level) ? h.filter((l) => l !== level) : [...h, level]));
  const onScroll = () => {
    const el = viewport.current;
    if (el) setFollow(el.scrollHeight - el.scrollTop - el.clientHeight < 8);
  };

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211c19)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 id={titleId} className="m-0 flex items-center gap-2 text-[13.5px] font-[640]">
          {title}
          {live && (
            <span className="inline-flex items-center gap-[5px] text-[11px] font-semibold text-[var(--dx-success,#15803d)]">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-[var(--dx-success-solid,#22c55e)] animate-pulse motion-reduce:animate-none" />
              Live
            </span>
          )}
        </h3>
        <div role="group" aria-label="Show levels" className="flex gap-1">
          {LEVELS.map((level) => {
            const on = !hidden.includes(level);
            return (
              <button
                key={level}
                type="button"
                data-level={level}
                aria-pressed={on}
                onClick={() => toggle(level)}
                className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex cursor-pointer items-center gap-[5px] rounded-[var(--dx-radius-sm,5px)] border px-2 py-[3px] font-mono text-[11px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)] ${
                  on
                    ? "border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-surface-subtle,#faf8f6)] text-[var(--dx-ink,#211c19)]"
                    : "border-[var(--dx-line,#ede4dd)] bg-transparent text-[var(--dx-muted,#665b54)] line-through"
                }`}
              >
                {level} <span className="text-[var(--dx-muted,#665b54)]">{counts[level]}</span>
              </button>
            );
          })}
        </div>
      </header>
      <div
        ref={viewport}
        role="log"
        aria-labelledby={titleId}
        tabIndex={0}
        onScroll={onScroll}
        style={{ maxHeight: `${maxHeight}px` }}
        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] py-1.5 font-mono text-xs leading-[1.55] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)]"
      >
        {!visible.length && <p className="m-0 px-3 py-2.5 text-[var(--dx-muted,#665b54)]">{emptyText}</p>}
        {visible.map((l) => {
          const level = l.level ?? "info";
          return (
            <div key={l.id} data-level={level} className={`flex gap-2.5 px-3 py-px ${LINE[level]}`}>
              {l.ts && <span className="flex-none text-[var(--dx-muted,#665b54)]">{l.ts}</span>}
              <span className={`w-[5ch] flex-none font-semibold uppercase ${LEVEL_TEXT[level]}`}>{level}</span>
              {l.source && <span className="flex-none text-[var(--dx-muted,#665b54)]">{l.source}</span>}
              <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{l.message}</span>
            </div>
          );
        })}
      </div>
      {!follow && (
        <footer className="-mt-1 flex justify-end">
          <DxButton
            variant="ghost"
            size="sm"
            onClick={() => {
              setFollow(true);
              toBottom();
            }}
          >
            Jump to latest
          </DxButton>
        </footer>
      )}
    </section>
  );
}

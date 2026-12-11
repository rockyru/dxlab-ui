import * as React from "react";
import { DxBadge } from "./badge";
import { DxButton } from "./button";

export interface DxRunAttempt {
  attempt: number;
  error: string;
  /** When it failed, already formatted. */
  at?: string;
}

export function DxRunFailure({
  error,
  title = "Run failed",
  step = "",
  code = "",
  attempt = 1,
  maxAttempts = 3,
  history = [],
  retrying = false,
  retryLabel = "Retry step",
  skipLabel = "Skip",
  onRetry,
  onSkip,
}: {
  error: string;
  title?: string;
  /** The step that failed, e.g. a tool name. */
  step?: string;
  /** Error code or class, e.g. "RATE_LIMITED". */
  code?: string;
  attempt?: number;
  maxAttempts?: number;
  /** Earlier failed attempts, oldest first. */
  history?: DxRunAttempt[];
  /** Shows the retry button as busy. */
  retrying?: boolean;
  retryLabel?: string;
  skipLabel?: string;
  onRetry?: () => void;
  onSkip?: () => void;
}) {
  const titleId = React.useId();
  const exhausted = attempt >= maxAttempts;

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-danger-border,#fecaca)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)]"
    >
      <header className="flex items-center justify-between gap-2.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        <DxBadge tone={exhausted ? "danger" : "warning"} mono>
          Attempt {attempt}/{maxAttempts}
        </DxBadge>
      </header>
      {step && (
        <p className="m-0 text-[12.5px] text-[var(--dx-muted,#665B54)]">
          Failed at <code className="font-mono text-xs font-semibold text-[var(--dx-ink,#211C19)]">{step}</code>
        </p>
      )}
      <div className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-1 rounded-[var(--dx-radius-md,8px)] bg-[var(--dx-danger-bg,#fef2f2)] px-3 py-2.5">
        {code && <span className="font-mono text-[10.5px] font-bold tracking-[0.02em] text-[var(--dx-danger,#c2271a)]">{code}</span>}
        <p className="m-0 whitespace-pre-wrap font-mono text-xs leading-normal [overflow-wrap:anywhere]">{error}</p>
      </div>
      {history.length > 0 && (
        <details className="text-xs">
          <summary className="supports-[corner-shape:squircle]:rounded-[calc(3px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] cursor-pointer rounded-[3px] text-[var(--dx-muted,#665B54)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#FF5722)]">
            Earlier attempts ({history.length})
          </summary>
          <ol className="mb-0 mt-2 flex list-none flex-col gap-[5px] p-0">
            {history.map((h) => (
              <li key={h.attempt} className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-2">
                <span className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">#{h.attempt}</span>
                <span className="truncate">{h.error}</span>
                {h.at && <span className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{h.at}</span>}
              </li>
            ))}
          </ol>
        </details>
      )}
      <footer className="flex items-center justify-end gap-2">
        {exhausted && <p className="m-0 mr-auto text-xs text-[var(--dx-danger,#c2271a)]">No retries left.</p>}
        <DxButton variant="ghost" size="sm" onClick={onSkip}>
          {skipLabel}
        </DxButton>
        <DxButton variant="primary" size="sm" loading={retrying} disabled={exhausted} onClick={onRetry}>
          {retryLabel}
        </DxButton>
      </footer>
    </section>
  );
}

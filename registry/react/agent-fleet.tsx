import * as React from "react";

export interface DxFleetAgent {
  id: string;
  name: string;
  model?: string;
  status: "idle" | "running" | "waiting" | "blocked" | "failed" | "done";
  /** What the agent is doing now. */
  task?: string;
  /** 0 to 1, when the task reports progress. */
  progress?: number;
  /** Last heartbeat, already formatted (e.g. "12s ago"). */
  lastSeen?: string;
}

const ORDER: DxFleetAgent["status"][] = ["running", "waiting", "blocked", "failed", "idle", "done"];
const LABEL: Record<DxFleetAgent["status"], string> = {
  idle: "Idle",
  running: "Running",
  waiting: "Waiting",
  blocked: "Blocked",
  failed: "Failed",
  done: "Done",
};
const DOT: Record<DxFleetAgent["status"], string> = {
  idle: "bg-[var(--dx-border-strong,#D9CCC3)]",
  running: "bg-[var(--dx-accent,#FF5722)]",
  waiting: "bg-[var(--dx-warning-solid,#f59e0b)]",
  blocked: "bg-[var(--dx-warning-solid,#f59e0b)]",
  failed: "bg-[var(--dx-danger-solid,#ef4444)]",
  done: "bg-[var(--dx-success-solid,#22c55e)]",
};

function Dot({ status }: { status: DxFleetAgent["status"] }) {
  return <span aria-hidden="true" className={`size-[7px] rounded-full ${DOT[status]}`} />;
}

export function DxAgentFleet({
  agents,
  title = "Agent fleet",
  selectedId,
  onSelect,
}: {
  agents: DxFleetAgent[];
  title?: string;
  /** Highlights one agent, e.g. the one open in a detail panel. */
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const titleId = React.useId();
  const counts = ORDER.map((status) => ({ status, n: agents.filter((a) => a.status === status).length })).filter((c) => c.n > 0);

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-1.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        <ul aria-label="Agents by status" className="m-0 flex list-none flex-wrap gap-2.5 p-0 text-[11.5px] text-[var(--dx-muted,#665B54)]">
          {counts.map((c) => (
            <li key={c.status} className="inline-flex items-center gap-[5px]">
              <Dot status={c.status} />
              {c.n} {LABEL[c.status].toLowerCase()}
            </li>
          ))}
        </ul>
      </header>
      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {agents.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              data-status={a.status}
              aria-current={a.id === selectedId ? "true" : undefined}
              onClick={() => onSelect?.(a.id)}
              className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-[3px] rounded-[var(--dx-radius-md,8px)] border border-transparent bg-transparent px-2.5 py-2 text-left text-inherit hover:bg-[var(--dx-wash,#FFF9F5)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#FF5722)] aria-[current=true]:border-[var(--dx-accent,#FF5722)] aria-[current=true]:bg-[var(--dx-wash,#FFF9F5)]"
            >
              <span className="flex min-w-0 items-baseline gap-2">
                <span className="text-[13px] font-semibold">{a.name}</span>
                {a.model && <span className="font-mono text-[10.5px] text-[var(--dx-muted,#665B54)]">{a.model}</span>}
              </span>
              <span
                className={`inline-flex items-center gap-[5px] text-[11.5px] font-[560] ${a.status === "failed" ? "text-[var(--dx-danger,#c2271a)]" : ""}`}
              >
                <Dot status={a.status} />
                {LABEL[a.status]}
              </span>
              {a.task && <span className="truncate text-xs text-[var(--dx-muted,#665B54)]">{a.task}</span>}
              {a.progress !== undefined && (
                <>
                  <span aria-hidden="true" className="col-span-full h-1 overflow-hidden rounded-full bg-[var(--dx-surface-subtle,#FAF8F6)]">
                    <span
                      className="block h-full rounded-full bg-[var(--dx-accent,#FF5722)]"
                      style={{ width: `${Math.round(Math.max(0, Math.min(1, a.progress)) * 100)}%` }}
                    />
                  </span>
                  <span className="sr-only">, {Math.round(a.progress * 100)}% done</span>
                </>
              )}
              {a.lastSeen && (
                <span className="col-start-2 row-start-2 text-right font-mono text-[10.5px] text-[var(--dx-muted,#665B54)]">{a.lastSeen}</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

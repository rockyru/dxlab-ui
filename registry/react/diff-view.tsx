import * as React from "react";
import { DxButton } from "./button";

type Row = { kind: "hunk" | "add" | "del" | "ctx" | "meta"; text: string; old?: number; new?: number };

function parsePatch(patch: string) {
  const rows: Row[] = [];
  let file = "";
  let oldNo = 0;
  let newNo = 0;
  let inHunk = false;
  // Drop the empty piece after a trailing newline; any other blank line is context whose leading space was stripped.
  const lines = patch.replace(/\r\n/g, "\n").split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  for (const line of lines) {
    const h = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (h) {
      oldNo = Number(h[1]);
      newNo = Number(h[2]);
      inHunk = true;
      rows.push({ kind: "hunk", text: line });
    } else if (!inHunk) {
      const m = /^(\+\+\+|---) (?:[ab]\/)?(.+)$/.exec(line);
      const target = m?.[2];
      if (target && target !== "/dev/null" && (m?.[1] === "+++" || !file)) file = target;
    } else if (line.startsWith("diff --git")) {
      break; // one file per view
    } else if (line.startsWith("+")) {
      rows.push({ kind: "add", text: line.slice(1), new: newNo++ });
    } else if (line.startsWith("-")) {
      rows.push({ kind: "del", text: line.slice(1), old: oldNo++ });
    } else if (line.startsWith("\\")) {
      rows.push({ kind: "meta", text: line.slice(2) });
    } else if (line.startsWith(" ") || line === "") {
      rows.push({ kind: "ctx", text: line.slice(1), old: oldNo++, new: newNo++ });
    }
  }
  return { rows, file };
}

const SIGN = { add: "+", del: "-", ctx: " " } as const;
const SR = { add: "Added: ", del: "Removed: ", ctx: "" } as const;
const ROW = {
  add: "bg-[var(--dx-success-bg,#ecfdf3)]",
  del: "bg-[var(--dx-danger-bg,#fef2f2)]",
  ctx: "",
} as const;
const SIGN_TEXT = {
  add: "text-[var(--dx-success,#15803d)]",
  del: "text-[var(--dx-danger,#c2271a)]",
  ctx: "text-[var(--dx-muted,#665b54)]",
} as const;

export function DxDiffView({
  patch,
  fileName = "",
  maxHeight = 360,
  reviewable = false,
  acceptLabel = "Accept",
  rejectLabel = "Reject",
  onAccept,
  onReject,
}: {
  /** One file's unified diff, as git diff or an agent's patch prints it. */
  patch: string;
  /** Overrides the name read from the patch's +++ line. */
  fileName?: string;
  /** Height of the scrolling area, in px. */
  maxHeight?: number;
  /** Shows Accept and Reject, for a patch that waits on a person. */
  reviewable?: boolean;
  acceptLabel?: string;
  rejectLabel?: string;
  onAccept?: () => void;
  onReject?: () => void;
}) {
  const titleId = React.useId();
  const { rows, file } = React.useMemo(() => parsePatch(patch), [patch]);
  const name = fileName || file || "Changes";
  const added = rows.filter((r) => r.kind === "add").length;
  const removed = rows.filter((r) => r.kind === "del").length;

  return (
    <section
      aria-labelledby={titleId}
      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211c19)]"
    >
      <header className="flex items-center justify-between gap-2.5">
        <h3 id={titleId} className="m-0 min-w-0 truncate font-mono text-[12.5px] font-semibold">
          {name}
        </h3>
        <span className="flex flex-none gap-2 font-mono text-xs font-semibold">
          <span aria-hidden="true" className="text-[var(--dx-success,#15803d)]">
            +{added}
          </span>
          <span aria-hidden="true" className="text-[var(--dx-danger,#c2271a)]">
            −{removed}
          </span>
          <span className="sr-only">
            {added} lines added, {removed} removed
          </span>
        </span>
      </header>
      <div
        role="region"
        aria-labelledby={titleId}
        tabIndex={0}
        style={{ maxHeight: `${maxHeight}px` }}
        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)]"
      >
        <table className="w-full border-collapse font-mono text-xs leading-[1.6]">
          <tbody>
            {rows.map((r, i) =>
              r.kind === "hunk" || r.kind === "meta" ? (
                <tr key={i} data-kind={r.kind}>
                  <td colSpan={3} className="bg-[var(--dx-surface-subtle,#faf8f6)] px-2.5 py-[3px] text-[var(--dx-muted,#665b54)]">
                    {r.text}
                  </td>
                </tr>
              ) : (
                <tr key={i} data-kind={r.kind} className={ROW[r.kind]}>
                  <td aria-hidden="true" className="w-[1%] select-none whitespace-nowrap px-2 text-right text-[var(--dx-muted,#665b54)]">
                    {r.old ?? ""}
                  </td>
                  <td aria-hidden="true" className="w-[1%] select-none whitespace-nowrap px-2 text-right text-[var(--dx-muted,#665b54)]">
                    {r.new ?? ""}
                  </td>
                  <td className="whitespace-pre pl-1 pr-2.5">
                    <span aria-hidden="true" className={`inline-block w-[2ch] select-none ${SIGN_TEXT[r.kind]}`}>
                      {SIGN[r.kind]}
                    </span>
                    {SR[r.kind] && <span className="sr-only">{SR[r.kind]}</span>}
                    {r.text}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
      {reviewable && (
        <footer className="flex justify-end gap-2">
          <DxButton variant="ghost" size="sm" onClick={onReject}>
            {rejectLabel}
          </DxButton>
          <DxButton variant="primary" size="sm" onClick={onAccept}>
            {acceptLabel}
          </DxButton>
        </footer>
      )}
    </section>
  );
}

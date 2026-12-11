import * as React from "react";
import { DxBadge } from "./badge";
import { DxButton } from "./button";

/** The shape of a Vercel AI SDK tool part, so `part` can be passed straight in. */
export interface DxToolCall {
  toolCallId: string;
  toolName: string;
  state:
    | "input-streaming"
    | "input-available"
    | "approval-requested"
    | "approval-responded"
    | "output-available"
    | "output-error"
    | "output-denied";
  input?: unknown;
  output?: unknown;
  errorText?: string;
  /** The AI SDK's record of the person's answer, once there is one. */
  approval?: { approved?: boolean };
}

type Verdict = { tone: "neutral" | "warning" | "success" | "danger"; label: string };

function verdictOf({ state, approval }: DxToolCall, pending: boolean): Verdict {
  switch (state) {
    case "input-streaming":
      return { tone: "neutral", label: "Preparing" };
    case "input-available":
      return pending ? { tone: "warning", label: "Waiting for you" } : { tone: "neutral", label: "Running" };
    case "approval-requested":
      return { tone: "warning", label: "Waiting for you" };
    case "approval-responded":
      if (approval?.approved === true) return { tone: "success", label: "Approved" };
      if (approval?.approved === false) return { tone: "danger", label: "Denied" };
      return { tone: "neutral", label: "Responded" };
    case "output-available":
      return { tone: "success", label: approval?.approved ? "Approved" : "Completed" };
    case "output-denied":
      return { tone: "danger", label: "Denied" };
    case "output-error":
      return { tone: "danger", label: "Failed" };
    default:
      return { tone: "neutral", label: state };
  }
}

export function DxToolApproval({
  toolCall,
  title = "Approval needed",
  description = "",
  approveLabel = "Approve",
  denyLabel = "Deny",
  approveOnInput = false,
  onRespond,
}: {
  toolCall: DxToolCall;
  title?: string;
  /** Why the agent wants to run this tool, or what it will change. */
  description?: string;
  approveLabel?: string;
  denyLabel?: string;
  /**
   * Also ask in the `input-available` state, for AI SDK v5-style tools that
   * wait for your app to supply the result. Off by default, because tools
   * that run on their own pass through that state too.
   */
  approveOnInput?: boolean;
  onRespond?: (response: { toolCallId: string; approved: boolean }) => void;
}) {
  const titleId = React.useId();
  const pending = toolCall.state === "approval-requested" || (approveOnInput && toolCall.state === "input-available");
  const verdict = verdictOf(toolCall, pending);
  const inputText = toolCall.input === undefined ? "" : JSON.stringify(toolCall.input, null, 2);
  const respond = (approved: boolean) => onRespond?.({ toolCallId: toolCall.toolCallId, approved });

  return (
    <section
      aria-labelledby={titleId}
      data-state={toolCall.state}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-2.5 rounded-[var(--dx-radius-lg,10px)] border bg-[var(--dx-paper,#fff)] px-[15px] py-3.5 text-[var(--dx-ink,#211C19)] ${
        pending ? "border-[var(--dx-warning-border,#fde68a)]" : "border-[var(--dx-line,#EDE4DD)]"
      }`}
    >
      <header className="flex items-center justify-between gap-2.5">
        <h3 id={titleId} className="m-0 text-[13.5px] font-[640]">
          {title}
        </h3>
        <DxBadge tone={verdict.tone} dot>
          {verdict.label}
        </DxBadge>
      </header>
      {description && <p className="m-0 text-[12.8px] text-[var(--dx-muted,#665B54)]">{description}</p>}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[var(--dx-muted,#665B54)]">Tool</span>
        <code className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)] px-[7px] py-0.5 font-mono text-xs font-semibold">
          {toolCall.toolName}
        </code>
      </div>
      {inputText && (
        <pre
          tabIndex={0}
          aria-label="Tool input"
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] m-0 max-h-[180px] overflow-auto rounded-[var(--dx-radius-md,8px)] bg-[var(--dx-recess,#F5EFE9)] px-3 py-2.5 font-mono text-[11.5px] leading-[1.55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#FF5722)]"
        >
          <code>{inputText}</code>
        </pre>
      )}
      {toolCall.errorText && <p className="m-0 text-xs text-[var(--dx-danger,#c2271a)]">{toolCall.errorText}</p>}
      {pending && (
        <footer className="flex justify-end gap-2">
          <DxButton variant="secondary" size="sm" onClick={() => respond(false)}>
            {denyLabel}
          </DxButton>
          <DxButton variant="primary" size="sm" onClick={() => respond(true)}>
            {approveLabel}
          </DxButton>
        </footer>
      )}
    </section>
  );
}

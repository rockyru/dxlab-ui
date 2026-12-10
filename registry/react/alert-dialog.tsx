"use client";

import * as React from "react";
import { AlertDialog } from "radix-ui";

const MOTION_CSS = `
@keyframes dx-alert-dialog-fade-in { from { opacity: 0; } }
@keyframes dx-alert-dialog-fade-out { to { opacity: 0; } }
@keyframes dx-alert-dialog-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
@keyframes dx-alert-dialog-out { to { opacity: 0; transform: translateY(4px) scale(0.98); } }
`;

export interface DxAlertDialogProps {
  title: string;
  description?: string;
  actionLabel?: string;
  cancelLabel?: string;
  /** "danger" styles the action for destructive, irreversible steps. */
  tone?: "default" | "danger";
  onAction?: () => void;
  onCancel?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog (rendered with `asChild`, so pass a single button). */
  trigger?: React.ReactElement;
  className?: string;
  /** Extra content under the description. */
  children?: React.ReactNode;
}

const btnBase =
  "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex min-h-8 cursor-pointer items-center justify-center rounded-[var(--dx-radius-md,8px)] border px-3.5 py-1.5 text-[13px] font-semibold outline-none transition-[background-color,border-color,box-shadow] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]";

export function DxAlertDialog({
  title,
  description,
  actionLabel = "Continue",
  cancelLabel = "Cancel",
  tone = "default",
  onAction,
  onCancel,
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  className = "",
  children,
}: DxAlertDialogProps) {
  const danger = tone === "danger";

  return (
    <AlertDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <style href="dx-alert-dialog-motion" precedence="default">
        {MOTION_CSS}
      </style>
      {trigger ? <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger> : null}
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-[70] bg-[rgba(24,20,18,0.48)] backdrop-blur-[4px] data-[state=open]:animate-[dx-alert-dialog-fade-in_180ms_ease-out] data-[state=closed]:animate-[dx-alert-dialog-fade-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none" />
        <AlertDialog.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          data-tone={tone}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] fixed inset-0 z-[71] m-auto grid h-fit max-h-[calc(100dvh-40px)] w-[min(440px,calc(100vw-40px))] grid-cols-[auto_1fr] gap-3.5 overflow-y-auto rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] px-5 pb-4 pt-5 text-[var(--dx-ink,#211c19)] shadow-[0_24px_64px_rgba(24,20,18,0.24)] outline-none data-[state=open]:animate-[dx-alert-dialog-in_220ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-alert-dialog-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none ${className}`}
        >
          {danger ? (
            <span
              aria-hidden="true"
              className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--dx-danger-bg,#fef2f2)] text-[var(--dx-danger,#c2271a)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9v4M12 17h.01" />
                <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
              </svg>
            </span>
          ) : null}
          <div className={`min-w-0 ${danger ? "col-start-2" : "col-span-full"}`}>
            <AlertDialog.Title className="m-0 text-base font-semibold">{title}</AlertDialog.Title>
            {description ? (
              <AlertDialog.Description className="mt-[5px] text-[13px] leading-normal text-[var(--dx-muted,#665b54)]">
                {description}
              </AlertDialog.Description>
            ) : null}
            {children ? <div className="mt-2.5 text-[13px]">{children}</div> : null}
          </div>
          <footer className="col-span-full mt-1 flex flex-wrap justify-end gap-2">
            <AlertDialog.Cancel
              onClick={onCancel}
              className={`${btnBase} border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] hover:bg-[var(--dx-recess,#f5efe9)] focus-visible:border-[var(--dx-accent,#ff5722)]`}
            >
              {cancelLabel}
            </AlertDialog.Cancel>
            <AlertDialog.Action
              onClick={onAction}
              className={`${btnBase} border-transparent ${
                danger
                  ? "text-[var(--dx-inverse-ink,#fff)] bg-[color-mix(in_oklab,var(--dx-danger-solid,#ef4444),black_30%)] hover:bg-[color-mix(in_oklab,var(--dx-danger-solid,#ef4444),black_40%)]"
                  : "text-[var(--dx-on-accent,#fff)] bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] hover:bg-[color-mix(in_oklab,var(--dx-accent-fill,var(--dx-accent,#c43c0e)),black_12%)]"
              }`}
            >
              {actionLabel}
            </AlertDialog.Action>
          </footer>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

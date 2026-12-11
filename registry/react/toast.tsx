"use client";

import * as React from "react";
import { Toast } from "radix-ui";

export type DxToastVariant = "default" | "success" | "warning" | "danger";

const MOTION_CSS = `
@keyframes dx-toast-in { from { opacity: 0; transform: translateY(12px) scale(0.98); } }
@keyframes dx-toast-out { to { opacity: 0; transform: translateX(16px); } }
@keyframes dx-toast-swipe-out {
  from { transform: translateX(var(--radix-toast-swipe-end-x, 0)); }
  to { opacity: 0; transform: translateX(100%); }
}
`;

const DOT_CLASSES: Record<DxToastVariant, string> = {
  default: "bg-[var(--dx-accent,#ff5722)]",
  success: "bg-[var(--dx-success-solid,#22c55e)]",
  warning: "bg-[var(--dx-warning-solid,#f59e0b)]",
  danger: "bg-[var(--dx-danger-solid,#ef4444)]",
};

export interface DxToastProps {
  title: string;
  description?: string;
  variant?: DxToastVariant;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Optional action button label (e.g. "Undo"). Calls `onAction` when pressed. */
  actionLabel?: string;
  /** Screen-reader alternative for the action. Defaults to `actionLabel`. */
  actionAltText?: string;
  onAction?: () => void;
  /** Milliseconds before the toast closes itself. */
  duration?: number;
  closeLabel?: string;
  className?: string;
}

export function DxToast({
  title,
  description,
  variant = "default",
  open,
  defaultOpen,
  onOpenChange,
  actionLabel,
  actionAltText,
  onAction,
  duration = 5000,
  closeLabel = "Dismiss notification",
  className = "",
}: DxToastProps) {
  return (
    <Toast.Provider duration={duration}>
      <style href="dx-toast-motion" precedence="default">
        {MOTION_CSS}
      </style>
      <Toast.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        data-variant={variant}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center gap-2.5 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-inverse-line,#2e2825)] bg-[var(--dx-inverse-bg,#181513)] py-[11px] pl-3.5 pr-3 text-[var(--dx-inverse-ink,#fff)] shadow-[0_14px_30px_rgba(24,20,18,0.28)] outline-none focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[state=open]:animate-[dx-toast-in_240ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-toast-out_160ms_ease-in] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-[translate] data-[swipe=end]:animate-[dx-toast-swipe-out_160ms_ease-out] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[swipe=end]:animate-none motion-reduce:data-[swipe=cancel]:transition-none ${className}`}
      >
        <span aria-hidden="true" className={`size-[7px] shrink-0 rounded-full ${DOT_CLASSES[variant]}`} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Toast.Title className="text-[13px] font-semibold">{title}</Toast.Title>
          {description ? (
            <Toast.Description className="text-xs text-[color-mix(in_srgb,var(--dx-inverse-ink,#fff)_70%,transparent)]">{description}</Toast.Description>
          ) : null}
        </div>
        {actionLabel ? (
          <Toast.Action
            altText={actionAltText || actionLabel}
            onClick={onAction}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] shrink-0 rounded-[var(--dx-radius-sm,5px)] px-2 py-1 text-xs font-semibold text-[var(--dx-accent-secondary,#ff9254)] outline-none hover:bg-[color-mix(in_srgb,var(--dx-inverse-ink,#fff)_10%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent-secondary,#ff9254)]"
          >
            {actionLabel}
          </Toast.Action>
        ) : null}
        <Toast.Close
          aria-label={closeLabel}
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex shrink-0 rounded-[var(--dx-radius-sm,5px)] p-1 text-[color-mix(in_srgb,var(--dx-inverse-ink,#fff)_55%,transparent)] outline-none hover:bg-[color-mix(in_srgb,var(--dx-inverse-ink,#fff)_10%,transparent)] hover:text-[var(--dx-inverse-ink,#fff)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent-secondary,#ff9254)]"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </Toast.Close>
      </Toast.Root>
      <Toast.Viewport className="fixed bottom-0 right-0 z-[80] m-0 flex w-[min(380px,100vw)] max-w-[100vw] list-none flex-col gap-2 p-5 outline-none" />
    </Toast.Provider>
  );
}

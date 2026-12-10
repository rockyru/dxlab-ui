"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";

const MOTION_CSS = `
@keyframes dx-dialog-fade-in { from { opacity: 0; } }
@keyframes dx-dialog-fade-out { to { opacity: 0; } }
@keyframes dx-dialog-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
@keyframes dx-dialog-out { to { opacity: 0; transform: translateY(4px) scale(0.98); } }
`;

/** Root: holds the open state (`open` / `defaultOpen` / `onOpenChange`). */
export const DxDialog = DialogPrimitive.Root;
/** The element that opens the dialog. Use `asChild` to render your own button. */
export const DxDialogTrigger = DialogPrimitive.Trigger;
/** Any element that closes the dialog. Use `asChild` to render your own button. */
export const DxDialogClose = DialogPrimitive.Close;

export interface DxDialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Close when the backdrop is clicked or Escape is pressed. */
  dismissible?: boolean;
  /** Show the × button in the top-right corner. */
  showClose?: boolean;
  closeLabel?: string;
}

/** The panel, rendered in a portal over a blurred backdrop. */
export const DxDialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  DxDialogContentProps
>(function DxDialogContent(
  {
    dismissible = true,
    showClose = true,
    closeLabel = "Close dialog",
    className = "",
    children,
    onEscapeKeyDown,
    onInteractOutside,
    ...props
  },
  ref,
) {
  return (
    <DialogPrimitive.Portal>
      <style href="dx-dialog-motion" precedence="default">
        {MOTION_CSS}
      </style>
      <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[rgba(24,20,18,0.48)] backdrop-blur-[4px] data-[state=open]:animate-[dx-dialog-fade-in_180ms_ease-out] data-[state=closed]:animate-[dx-dialog-fade-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none" />
      <DialogPrimitive.Content
        ref={ref}
        onEscapeKeyDown={(event) => {
          if (!dismissible) event.preventDefault();
          onEscapeKeyDown?.(event);
        }}
        onInteractOutside={(event) => {
          if (!dismissible) event.preventDefault();
          onInteractOutside?.(event);
        }}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] fixed inset-0 z-[71] m-auto flex h-fit max-h-[calc(100dvh-40px)] w-[min(500px,calc(100vw-40px))] flex-col overflow-hidden rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] shadow-[0_24px_64px_rgba(24,20,18,0.24)] outline-none data-[state=open]:animate-[dx-dialog-in_220ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-dialog-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none ${className}`}
        {...props}
      >
        {children}
        {showClose ? (
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] absolute right-3.5 top-3.5 inline-flex rounded-[var(--dx-radius-sm,5px)] p-[5px] text-[var(--dx-muted,#665b54)] outline-none transition-[background-color,color,box-shadow] hover:bg-[var(--dx-recess,#f5efe9)] hover:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

/** Title and description block at the top of the panel. */
export function DxDialogHeader({ className = "", ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      className={`min-w-0 border-b border-[var(--dx-line,#ede4dd)] pb-[13px] pl-[18px] pr-12 pt-4 ${className}`}
      {...props}
    />
  );
}

export const DxDialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function DxDialogTitle({ className = "", ...props }, ref) {
  return <DialogPrimitive.Title ref={ref} className={`m-0 text-base font-semibold ${className}`} {...props} />;
});

export const DxDialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function DxDialogDescription({ className = "", ...props }, ref) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={`mt-[3px] text-[12.5px] text-[var(--dx-muted,#665b54)] ${className}`}
      {...props}
    />
  );
});

/** Scrolling body between the header and the footer. */
export function DxDialogBody({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`flex-1 overflow-y-auto px-[18px] py-4 text-[13.5px] ${className}`} {...props} />;
}

/** Action row at the bottom of the panel. */
export function DxDialogFooter({ className = "", ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={`flex justify-end gap-2 border-t border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-[18px] py-[11px] ${className}`}
      {...props}
    />
  );
}

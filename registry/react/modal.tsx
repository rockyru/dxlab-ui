"use client";

import * as React from "react";
import { Dialog } from "radix-ui";

const MOTION_CSS = `
@keyframes dx-modal-fade-in { from { opacity: 0; } }
@keyframes dx-modal-fade-out { to { opacity: 0; } }
@keyframes dx-modal-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
@keyframes dx-modal-out { to { opacity: 0; transform: translateY(4px) scale(0.98); } }
`;

export interface DxModalProps {
  title: string;
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog (rendered with `asChild`, so pass a single button). */
  trigger?: React.ReactElement;
  /** Footer actions. Pass a function to receive `close`. */
  footer?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** Close when the backdrop is clicked or Escape is pressed. */
  dismissible?: boolean;
  closeLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export function DxModal({
  title,
  description,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  trigger,
  footer,
  dismissible = true,
  closeLabel = "Close dialog",
  className = "",
  children,
}: DxModalProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const close = React.useCallback(() => setOpen(false), [setOpen]);
  const guard = (event: Event) => {
    if (!dismissible) event.preventDefault();
  };
  const footerContent = typeof footer === "function" ? footer(close) : footer;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <style href="dx-modal-motion" precedence="default">
        {MOTION_CSS}
      </style>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[rgba(24,20,18,0.48)] backdrop-blur-[4px] data-[state=open]:animate-[dx-modal-fade-in_180ms_ease-out] data-[state=closed]:animate-[dx-modal-fade-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none" />
        <Dialog.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          onEscapeKeyDown={guard}
          onInteractOutside={guard}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] fixed inset-0 z-[71] m-auto flex h-fit max-h-[calc(100dvh-40px)] w-[min(500px,calc(100vw-40px))] flex-col overflow-hidden rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] shadow-[0_24px_64px_rgba(24,20,18,0.24)] outline-none data-[state=open]:animate-[dx-modal-in_220ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-modal-out_140ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none ${className}`}
        >
          <header className="flex items-start justify-between gap-3.5 border-b border-[var(--dx-line,#ede4dd)] px-[18px] pb-[13px] pt-4">
            <div className="min-w-0">
              <Dialog.Title className="m-0 text-base font-semibold">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-[3px] text-[12.5px] text-[var(--dx-muted,#665b54)]">
                  {description}
                </Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close
              aria-label={closeLabel}
              className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex shrink-0 rounded-[var(--dx-radius-sm,5px)] p-[5px] text-[var(--dx-muted,#665b54)] outline-none transition-[background-color,color,box-shadow] hover:bg-[var(--dx-recess,#f5efe9)] hover:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Dialog.Close>
          </header>
          <div className="flex-1 overflow-y-auto px-[18px] py-4 text-[13.5px]">{children}</div>
          {footerContent ? (
            <footer className="flex justify-end gap-2 border-t border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-[18px] py-[11px]">
              {footerContent}
            </footer>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

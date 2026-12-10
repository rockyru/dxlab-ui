"use client";

import * as React from "react";
import { Dialog } from "radix-ui";

export type DxDrawerSide = "right" | "left" | "bottom" | "top";

const MOTION_CSS = `
@keyframes dx-drawer-fade-in { from { opacity: 0; } }
@keyframes dx-drawer-fade-out { to { opacity: 0; } }
@keyframes dx-drawer-in-right { from { transform: translateX(100%); } }
@keyframes dx-drawer-out-right { to { transform: translateX(100%); } }
@keyframes dx-drawer-in-left { from { transform: translateX(-100%); } }
@keyframes dx-drawer-out-left { to { transform: translateX(-100%); } }
@keyframes dx-drawer-in-bottom { from { transform: translateY(100%); } }
@keyframes dx-drawer-out-bottom { to { transform: translateY(100%); } }
@keyframes dx-drawer-in-top { from { transform: translateY(-100%); } }
@keyframes dx-drawer-out-top { to { transform: translateY(-100%); } }
`;

const SIDE_CLASSES: Record<DxDrawerSide, string> = {
  right:
    "inset-y-0 right-0 w-[min(400px,100%)] border-l data-[state=open]:animate-[dx-drawer-in-right_280ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-drawer-out-right_200ms_ease-in]",
  left:
    "inset-y-0 left-0 w-[min(400px,100%)] border-r data-[state=open]:animate-[dx-drawer-in-left_280ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-drawer-out-left_200ms_ease-in]",
  bottom:
    "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-[var(--dx-radius-lg,10px)] border-t data-[state=open]:animate-[dx-drawer-in-bottom_280ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-drawer-out-bottom_200ms_ease-in]",
  top:
    "inset-x-0 top-0 max-h-[85dvh] rounded-b-[var(--dx-radius-lg,10px)] border-b data-[state=open]:animate-[dx-drawer-in-top_280ms_cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-[dx-drawer-out-top_200ms_ease-in]",
};

export interface DxDrawerProps {
  title: string;
  description?: string;
  side?: DxDrawerSide;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the drawer (rendered with `asChild`, so pass a single button). */
  trigger?: React.ReactElement;
  /** Footer actions. Pass a function to receive `close`. */
  footer?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** Close when the backdrop is clicked or Escape is pressed. */
  dismissible?: boolean;
  closeLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export function DxDrawer({
  title,
  description,
  side = "right",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  trigger,
  footer,
  dismissible = true,
  closeLabel = "Close drawer",
  className = "",
  children,
}: DxDrawerProps) {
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
      <style href="dx-drawer-motion" precedence="default">
        {MOTION_CSS}
      </style>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[rgba(24,20,18,0.48)] backdrop-blur-[4px] data-[state=open]:animate-[dx-drawer-fade-in_200ms_ease-out] data-[state=closed]:animate-[dx-drawer-fade-out_180ms_ease-in] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none" />
        <Dialog.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          data-side={side}
          onEscapeKeyDown={guard}
          onInteractOutside={guard}
          className={`fixed z-[71] flex flex-col border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] shadow-[0_24px_64px_rgba(24,20,18,0.24)] outline-none motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none ${SIDE_CLASSES[side]} ${className}`}
        >
          {side === "bottom" ? (
            <span aria-hidden="true" className="mt-2 h-1 w-9 self-center rounded-full bg-[var(--dx-border-strong,#d9ccc3)]" />
          ) : null}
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
          <div className="min-h-0 flex-1 overflow-y-auto px-[18px] py-4 text-[13.5px]">{children}</div>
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

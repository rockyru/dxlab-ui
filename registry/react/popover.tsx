"use client";

import * as React from "react";
import { Popover } from "radix-ui";

/** Root part: holds the open state (`open` / `defaultOpen` / `onOpenChange`). */
export const DxPopoverRoot = Popover.Root;
/** The element that opens the popover. Use `asChild` to render your own button. */
export const DxPopoverTrigger = Popover.Trigger;
/** Positions the panel against another element than the trigger. */
export const DxPopoverAnchor = Popover.Anchor;
/** Any element that closes the popover. Use `asChild` to render your own button. */
export const DxPopoverClose = Popover.Close;

export interface DxPopoverContentProps extends React.ComponentPropsWithoutRef<typeof Popover.Content> {
  /** Draw a small arrow pointing at the trigger. */
  arrow?: boolean;
  /** Pad the panel. Turn off to lay out your own header and body. */
  padded?: boolean;
}

/** The floating panel, rendered in a portal next to the trigger. */
export const DxPopoverContent = React.forwardRef<React.ComponentRef<typeof Popover.Content>, DxPopoverContentProps>(
  function DxPopoverContent(
    {
      arrow = false,
      padded = true,
      side = "bottom",
      align = "center",
      sideOffset = 8,
      collisionPadding = 8,
      className = "",
      children,
      ...props
    },
    ref,
  ) {
    return (
      <Popover.Portal>
        <Popover.Content
          ref={ref}
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[var(--radix-popover-content-available-height)] w-[min(300px,calc(100vw-16px))] origin-[var(--radix-popover-content-transform-origin)] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] text-[13px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] outline-none transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 starting:data-[side=bottom]:-translate-y-1 starting:data-[side=left]:translate-x-1 starting:data-[side=right]:-translate-x-1 starting:data-[side=top]:translate-y-1 motion-reduce:transition-none ${padded ? "p-3.5" : ""} ${className}`}
          {...props}
        >
          {children}
          {arrow ? (
            <Popover.Arrow
              width={12}
              height={6}
              className="fill-[var(--dx-paper,#fff)] stroke-[var(--dx-border-strong,#d9ccc3)]"
            />
          ) : null}
        </Popover.Content>
      </Popover.Portal>
    );
  },
);

export interface DxPopoverProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Popover.Root>, "children"> {
  /** Element that opens the popover (rendered with `asChild`, so pass a single button). */
  trigger: React.ReactElement;
  /** Heading shown at the top of the panel; also names the panel for screen readers. */
  title?: string;
  /** Accessible name when there is no visible title. */
  "aria-label"?: string;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  arrow?: boolean;
  /** Show an × button in the corner. */
  closeButton?: boolean;
  closeLabel?: string;
  /** Trap focus and block the page while open. */
  modal?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Ready-made popover with a title and close button. For any other layout,
 * compose DxPopoverRoot, DxPopoverTrigger and DxPopoverContent instead.
 */
export function DxPopover({
  trigger,
  title,
  "aria-label": ariaLabel,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  arrow = false,
  closeButton = true,
  closeLabel = "Close",
  modal = false,
  className = "",
  children,
  ...rootProps
}: DxPopoverProps) {
  const titleId = React.useId();
  const hasHead = Boolean(title) || closeButton;

  return (
    <DxPopoverRoot modal={modal} {...rootProps}>
      <DxPopoverTrigger asChild>{trigger}</DxPopoverTrigger>
      <DxPopoverContent
        side={side}
        align={align}
        sideOffset={sideOffset}
        arrow={arrow}
        padded={false}
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : ariaLabel}
        className={className}
      >
        {hasHead ? (
          <header className="flex items-center justify-between gap-2.5 pl-3.5 pr-2.5 pt-2.5">
            {title ? (
              <p id={titleId} className="m-0 text-[13.5px] font-semibold">
                {title}
              </p>
            ) : null}
            {closeButton ? (
              <DxPopoverClose
                aria-label={closeLabel}
                className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] ml-auto inline-flex shrink-0 cursor-pointer rounded-[var(--dx-radius-sm,5px)] p-1 text-[var(--dx-muted,#665b54)] outline-none transition-[background-color,color,box-shadow] hover:bg-[var(--dx-recess,#f5efe9)] hover:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </DxPopoverClose>
            ) : null}
          </header>
        ) : null}
        <div className={hasHead ? "px-3.5 pb-3.5 pt-2" : "p-3.5"}>{children}</div>
      </DxPopoverContent>
    </DxPopoverRoot>
  );
}

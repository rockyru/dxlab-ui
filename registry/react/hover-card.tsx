"use client";

import * as React from "react";
import { HoverCard } from "radix-ui";

export interface DxHoverCardProps
  extends Omit<React.ComponentPropsWithoutRef<typeof HoverCard.Root>, "children"> {
  /** The link or element that opens the card (rendered with `asChild`). */
  children: React.ReactElement;
  /** Card content. */
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  arrow?: boolean;
  className?: string;
}

export function DxHoverCard({
  children,
  content,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  arrow = true,
  openDelay = 500,
  closeDelay = 200,
  className = "",
  ...rootProps
}: DxHoverCardProps) {
  return (
    <HoverCard.Root openDelay={openDelay} closeDelay={closeDelay} {...rootProps}>
      <HoverCard.Trigger asChild>{children}</HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={8}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] w-[min(300px,calc(100vw-16px))] origin-[var(--radix-hover-card-content-transform-origin)] rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-3.5 text-[13px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] transition-[opacity,scale,translate] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 starting:data-[side=bottom]:-translate-y-1 starting:data-[side=left]:translate-x-1 starting:data-[side=right]:-translate-x-1 starting:data-[side=top]:translate-y-1 motion-reduce:transition-none ${className}`}
        >
          {content}
          {arrow ? (
            <HoverCard.Arrow
              width={12}
              height={6}
              className="fill-[var(--dx-paper,#fff)] stroke-[var(--dx-border-strong,#d9ccc3)]"
            />
          ) : null}
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}

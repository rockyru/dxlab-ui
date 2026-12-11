"use client";

import * as React from "react";
import { Tooltip } from "radix-ui";

export interface DxTooltipProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Tooltip.Root>, "children"> {
  /** Tooltip text or rich content. With no content the tooltip never opens. */
  content?: React.ReactNode;
  /** The trigger. Must be a single element that can hold a ref and focus. */
  children: React.ReactElement;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  delayDuration?: number;
  arrow?: boolean;
  /** Keep the tooltip closed, e.g. while the trigger already shows the text. */
  disabled?: boolean;
  className?: string;
}

export function DxTooltip({
  content,
  children,
  side = "top",
  align = "center",
  sideOffset = 6,
  delayDuration = 300,
  arrow = true,
  disabled = false,
  className = "",
  ...rootProps
}: DxTooltipProps) {
  if (disabled || content == null || content === "") return children;
  return (
    <Tooltip.Provider delayDuration={delayDuration}>
      <Tooltip.Root {...rootProps}>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionPadding={8}
            className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-tooltip,76)] max-w-[260px] origin-[var(--radix-tooltip-content-transform-origin)] select-none rounded-[var(--dx-radius-sm,5px)] bg-[var(--dx-tooltip-bg,#211c19)] px-[9px] py-[5px] text-[11.5px] font-medium leading-[1.4] text-[var(--dx-tooltip-ink,#fff)] shadow-[0_6px_18px_rgba(33,28,25,0.18)] transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.97] starting:opacity-0 starting:data-[side=bottom]:-translate-y-[3px] starting:data-[side=left]:translate-x-[3px] starting:data-[side=right]:-translate-x-[3px] starting:data-[side=top]:translate-y-[3px] motion-reduce:transition-none ${className}`}
          >
            {content}
            {arrow ? (
              <Tooltip.Arrow width={10} height={5} className="fill-[var(--dx-tooltip-bg,#211c19)]" />
            ) : null}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

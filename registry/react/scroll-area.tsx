"use client";

import * as React from "react";
import { ScrollArea } from "radix-ui";

export interface DxScrollAreaProps extends Omit<React.ComponentPropsWithoutRef<typeof ScrollArea.Root>, "children"> {
  /** Fixed height, e.g. "240px". */
  height?: string;
  /** Grow with the content up to this height, then scroll. */
  maxHeight?: string;
  /** Which scrollbars to draw. */
  orientation?: "vertical" | "horizontal" | "both";
  /** Accessible name for the scrolling region (default "Scrollable content"). */
  label?: string;
  children?: React.ReactNode;
}

const bar =
  "flex touch-none select-none p-0.5 transition-colors hover:bg-[var(--dx-surface-subtle,#faf8f6)] motion-reduce:transition-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:w-2.5";
const thumb =
  "relative flex-1 rounded-full bg-[var(--dx-border-strong,#d9ccc3)] before:absolute before:left-1/2 before:top-1/2 before:size-full before:min-h-6 before:min-w-6 before:-translate-x-1/2 before:-translate-y-1/2 before:content-[''] hover:bg-[var(--dx-muted,#665b54)]";

export function DxScrollArea({
  height,
  maxHeight,
  orientation = "vertical",
  type = "hover",
  label,
  className = "",
  style,
  children,
  ...props
}: DxScrollAreaProps) {
  // Only a viewport that actually overflows becomes a focusable, named region.
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = React.useState(false);
  React.useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const measure = () =>
      setScrollable(viewport.scrollHeight > viewport.clientHeight + 1 || viewport.scrollWidth > viewport.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <ScrollArea.Root {...props} type={type} className={`relative w-full overflow-hidden ${className}`} style={{ height, ...style }}>
      {/* Focusable when it overflows, so keyboard users can scroll it with the arrow keys. */}
      <ScrollArea.Viewport
        ref={viewportRef}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? "region" : undefined}
        aria-label={scrollable ? (label ?? "Scrollable content") : undefined}
        style={{ maxHeight }}
        className="size-full focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none"
      >
        {children}
      </ScrollArea.Viewport>
      {orientation !== "horizontal" ? (
        <ScrollArea.Scrollbar orientation="vertical" className={bar}>
          <ScrollArea.Thumb className={thumb} />
        </ScrollArea.Scrollbar>
      ) : null}
      {orientation !== "vertical" ? (
        <ScrollArea.Scrollbar orientation="horizontal" className={bar}>
          <ScrollArea.Thumb className={thumb} />
        </ScrollArea.Scrollbar>
      ) : null}
      {orientation === "both" ? <ScrollArea.Corner /> : null}
    </ScrollArea.Root>
  );
}

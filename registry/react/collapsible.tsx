"use client";

import * as React from "react";
import { Collapsible } from "radix-ui";

export interface DxCollapsibleProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Collapsible.Root>, "title" | "children"> {
  /** Trigger text. Pass `trigger` for a custom trigger instead. */
  title?: string;
  /** Short line shown next to the title, e.g. a count. */
  meta?: string;
  /** Custom trigger element (rendered with `asChild`, so pass one element). */
  trigger?: React.ReactElement;
  children?: React.ReactNode;
}

// Height keyframes driven by Radix's measured --radix-collapsible-content-height.
// React 19 hoists and dedupes this <style> by href.
const keyframes = `@keyframes dx-collapsible-down{from{height:0}to{height:var(--radix-collapsible-content-height)}}@keyframes dx-collapsible-up{from{height:var(--radix-collapsible-content-height)}to{height:0}}`;

export function DxCollapsible({ title, meta, trigger, children, className = "", ...rootProps }: DxCollapsibleProps) {
  return (
    <Collapsible.Root {...rootProps} className={`w-full ${className}`}>
      <Collapsible.Trigger asChild>
        {trigger ?? (
          <button
            type="button"
            className="group supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full cursor-pointer items-center gap-2 rounded-[var(--dx-radius-sm,5px)] border-0 bg-transparent px-2.5 py-2 text-left text-[13px] font-semibold text-[var(--dx-ink,#211c19)] transition-colors hover:bg-[var(--dx-wash,#fff9f5)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-55 motion-reduce:transition-none"
          >
            <span className="min-w-0 flex-1">{title}</span>
            {meta ? <span className="text-[12px] font-medium text-[var(--dx-muted,#665b54)]">{meta}</span> : null}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="flex-none text-[var(--dx-muted,#665b54)] transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        )}
      </Collapsible.Trigger>
      <Collapsible.Content className="overflow-hidden data-[state=closed]:animate-[dx-collapsible-up_160ms_ease-out] data-[state=open]:animate-[dx-collapsible-down_200ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none">
        <div className="px-2.5 pb-2.5 pt-1 text-[13px] leading-[1.55] text-[var(--dx-ink,#211c19)]">{children}</div>
      </Collapsible.Content>
      <style href="dx-collapsible-keyframes" precedence="default">
        {keyframes}
      </style>
    </Collapsible.Root>
  );
}

"use client";

import * as React from "react";
import { Checkbox } from "radix-ui";

export interface DxCheckboxCardProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Checkbox.Root>, "children" | "asChild" | "title"> {
  title: string;
  description?: string;
}

export function DxCheckboxCard({ title, description, className = "", ...props }: DxCheckboxCardProps) {
  const id = React.useId();

  return (
    <Checkbox.Root
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-desc` : undefined}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group flex w-full items-start gap-3 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-3.5 text-left text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,background-color,box-shadow] hover:border-[var(--dx-border-strong,#d9ccc3)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[state=checked]:border-[var(--dx-accent,#ff5722)] data-[state=checked]:bg-[var(--dx-wash,#fff9f5)] data-[state=indeterminate]:border-[var(--dx-accent,#ff5722)] data-[state=indeterminate]:bg-[var(--dx-wash,#fff9f5)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="supports-[corner-shape:squircle]:rounded-[calc(max(0px,calc(var(--dx-radius-sm,5px)-1px))*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[max(0px,calc(var(--dx-radius-sm,5px)-1px))] border-[1.5px] border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] text-[var(--dx-on-accent,#fff)] group-data-[state=checked]:border-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] group-data-[state=checked]:bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] group-data-[state=indeterminate]:border-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] group-data-[state=indeterminate]:bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))]"
      >
        <Checkbox.Indicator className="inline-flex">
          {props.checked === "indeterminate" ? (
            <svg viewBox="0 0 12 12" width="10" height="10">
              <path d="M2.5 6h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" width="10" height="10">
              <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </Checkbox.Indicator>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span id={`${id}-title`} className="text-sm font-semibold">{title}</span>
        {description ? (
          <span id={`${id}-desc`} className="text-[13px] text-[var(--dx-muted,#665b54)]">{description}</span>
        ) : null}
      </span>
    </Checkbox.Root>
  );
}

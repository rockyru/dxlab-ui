"use client";

import * as React from "react";
import { RadioGroup } from "radix-ui";

export interface DxRadioCardOption {
  value: string;
  title: string;
  meta?: string;
  description?: string;
  disabled?: boolean;
}

export interface DxRadioCardsProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroup.Root>,
    "children" | "asChild"
  > {
  options: DxRadioCardOption[];
}

export function DxRadioCards({
  options,
  orientation = "vertical",
  loop = true,
  className = "",
  ...props
}: DxRadioCardsProps) {
  return (
    <RadioGroup.Root
      orientation={orientation}
      loop={loop}
      className={`grid gap-2 ${
        orientation === "horizontal"
          ? "grid-cols-[repeat(auto-fit,minmax(180px,1fr))]"
          : "grid-cols-1"
      } ${className}`}
      {...props}
    >
      {options.map((o) => (
        <RadioGroup.Item
          key={o.value}
          value={o.value}
          disabled={o.disabled}
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group flex w-full items-start gap-3 rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-3.5 text-left text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,background-color,box-shadow] hover:border-[var(--dx-border-strong,#d9ccc3)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:border-[var(--dx-accent,#ff5722)] data-[state=checked]:border-[var(--dx-accent,#ff5722)] data-[state=checked]:bg-[var(--dx-wash,#fff9f5)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] group-data-[state=checked]:border-[var(--dx-accent,#ff5722)]"
          >
            <RadioGroup.Indicator className="size-2 rounded-full bg-[var(--dx-accent,#ff5722)]" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold">{o.title}</span>
              {o.meta ? (
                <span className="font-mono text-[13px] font-semibold text-[var(--dx-accent-ink,#bd380f)]">
                  {o.meta}
                </span>
              ) : null}
            </span>
            {o.description ? (
              <span className="text-[13px] text-[var(--dx-muted,#665b54)]">
                {o.description}
              </span>
            ) : null}
          </span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

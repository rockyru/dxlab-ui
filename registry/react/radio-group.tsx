"use client";

import * as React from "react";
import { RadioGroup } from "radix-ui";

export interface DxRadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface DxRadioGroupProps
  extends Omit<React.ComponentPropsWithoutRef<typeof RadioGroup.Root>, "children" | "asChild"> {
  options: (string | DxRadioOption)[];
  label?: string;
}

export function DxRadioGroup({
  options,
  label,
  orientation = "vertical",
  disabled,
  className = "",
  "aria-label": ariaLabel,
  ...props
}: DxRadioGroupProps) {
  const id = React.useId();
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label ? (
        <span id={`${id}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </span>
      ) : null}
      <RadioGroup.Root
        orientation={orientation}
        disabled={disabled}
        loop
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-label={label ? undefined : ariaLabel}
        className={`flex gap-2.5 ${orientation === "horizontal" ? "flex-row flex-wrap gap-x-[18px]" : "flex-col"}`}
        {...props}
      >
        {items.map((o, i) => {
          const itemId = `${id}-${i}`;
          const off = o.disabled || disabled;
          return (
            <div key={o.value} className="flex items-start gap-[9px]">
              <RadioGroup.Item
                id={itemId}
                value={o.value}
                disabled={o.disabled}
                aria-describedby={o.description ? `${itemId}-desc` : undefined}
                className="mt-px inline-flex size-4 data-[disabled]:opacity-55 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-0 outline-none transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[disabled]:cursor-not-allowed data-[state=checked]:border-[var(--dx-accent,#ff5722)] motion-reduce:transition-none"
              >
                <RadioGroup.Indicator className="size-2 rounded-full bg-[var(--dx-accent,#ff5722)]" />
              </RadioGroup.Item>
              <span className="flex min-w-0 flex-col gap-0.5">
                <label
                  htmlFor={itemId}
                  className={`text-[13px] font-medium leading-[1.35] ${off ? "cursor-not-allowed text-[var(--dx-muted,#665b54)]" : "cursor-pointer text-[var(--dx-ink,#211c19)]"}`}
                >
                  {o.label}
                </label>
                {o.description ? (
                  <span id={`${itemId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
                    {o.description}
                  </span>
                ) : null}
              </span>
            </div>
          );
        })}
      </RadioGroup.Root>
    </div>
  );
}

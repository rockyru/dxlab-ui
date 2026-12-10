"use client";

import * as React from "react";
import { Switch } from "radix-ui";

export interface DxSwitchProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Switch.Root>, "children" | "asChild"> {
  label?: string;
  description?: string;
  size?: "sm" | "md";
}

export function DxSwitch({
  label,
  description,
  size = "md",
  id,
  className = "",
  disabled,
  ...props
}: DxSwitchProps) {
  const autoId = React.useId();
  const switchId = id ?? autoId;
  const descId = `${switchId}-desc`;
  const sm = size === "sm";

  return (
    <label
      htmlFor={switchId}
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full cursor-pointer items-start justify-between gap-3.5 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55 ${className}`}
    >
      {label || description ? (
        <span className="flex flex-col gap-0.5">
          {label ? (
            <span id={`${switchId}-label`} className="text-[13.5px] font-medium text-[var(--dx-ink,#211c19)]">{label}</span>
          ) : null}
          {description ? (
            <span id={descId} className="text-xs text-[var(--dx-muted,#665b54)]">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
      <Switch.Root
        id={switchId}
        disabled={disabled}
        aria-labelledby={label ? `${switchId}-label` : undefined}
        aria-describedby={description ? descId : undefined}
        className={`relative shrink-0 cursor-[inherit] rounded-full border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-line,#ede4dd)] p-0.5 outline-none transition-[background-color,border-color,box-shadow] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[state=checked]:border-[var(--dx-accent,#ff5722)] data-[state=checked]:bg-[var(--dx-accent,#ff5722)] ${
          sm ? "h-[18px] w-8" : "h-[22px] w-[38px]"
        }`}
        {...props}
      >
        <Switch.Thumb
          className={`block rounded-full bg-[var(--dx-paper,#fff)] shadow-[0_1px_2px_rgba(33,28,25,0.2)] transition-transform ${
            sm ? "size-3 data-[state=checked]:translate-x-3.5" : "size-4 data-[state=checked]:translate-x-4"
          }`}
        />
      </Switch.Root>
    </label>
  );
}

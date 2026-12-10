"use client";

import * as React from "react";
import { Toggle } from "radix-ui";

export type DxToggleVariant = "default" | "outline";
export type DxToggleSize = "sm" | "md" | "lg";

export interface DxToggleProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Toggle.Root>, "asChild"> {
  /** Visual style. "outline" adds a visible border. */
  variant?: DxToggleVariant;
  size?: DxToggleSize;
  /** Controlled pressed state. */
  pressed?: boolean;
  /** Initial pressed state when uncontrolled. */
  defaultPressed?: boolean;
  /** Called when the pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
}

const sizes: Record<DxToggleSize, string> = {
  sm: "min-h-7 px-2 text-xs",
  md: "min-h-[34px] px-[11px] text-[13px]",
  lg: "min-h-[42px] px-[15px] text-[14.5px]",
};

export function DxToggle({
  variant = "default",
  size = "md",
  className = "",
  ...props
}: DxToggleProps) {
  return (
    <Toggle.Root
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--dx-radius-md,8px)] border bg-transparent font-[560] text-[var(--dx-ink,#211c19)] outline-none transition-[background-color,color,border-color,box-shadow] motion-reduce:transition-none cursor-pointer hover:bg-[var(--dx-recess,#f5efe9)] focus-visible:shadow-[0_0_0_1px_var(--dx-paper,#fff),0_0_0_4px_var(--dx-accent,#ff5722)] data-[state=on]:bg-[var(--dx-accent-soft,#ffe2d2)] data-[state=on]:hover:bg-[var(--dx-accent-soft,#ffe2d2)] data-[state=on]:text-[var(--dx-accent-ink,#bd380f)] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-transparent [&_svg]:size-[1.15em] [&_svg]:shrink-0 ${
        variant === "outline"
          ? "border-[var(--dx-border-input,#8f8178)] data-[state=on]:border-[var(--dx-accent,#ff5722)]"
          : "border-transparent"
      } ${sizes[size]} ${className}`}
      {...props}
    />
  );
}

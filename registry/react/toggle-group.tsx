"use client";

import * as React from "react";
import { ToggleGroup } from "radix-ui";

export type DxToggleGroupVariant = "default" | "outline";
export type DxToggleGroupSize = "sm" | "md" | "lg";

export interface DxToggleGroupItem {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

interface DxToggleGroupBase {
  items: DxToggleGroupItem[];
  variant?: DxToggleGroupVariant;
  size?: DxToggleGroupSize;
  className?: string;
}

export interface DxToggleGroupSingleProps extends DxToggleGroupBase {
  /** Only one item can be pressed at a time. */
  type?: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export interface DxToggleGroupMultipleProps extends DxToggleGroupBase {
  /** Any number of items can be pressed. */
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type DxToggleGroupProps = (DxToggleGroupSingleProps | DxToggleGroupMultipleProps) &
  Omit<
    React.ComponentPropsWithoutRef<"div">,
    "children" | "defaultValue" | "onChange" | "dir"
  > & {
    /** Layout direction; also sets which arrow keys move focus. */
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
    /** Wrap focus from the last item back to the first. */
    loop?: boolean;
  };

const sizes: Record<DxToggleGroupSize, string> = {
  sm: "min-h-7 px-2 text-xs",
  md: "min-h-[34px] px-[11px] text-[13px]",
  lg: "min-h-[42px] px-[15px] text-[14.5px]",
};

export function DxToggleGroup(allProps: DxToggleGroupProps) {
  const {
    items,
    type = "single",
    variant = "default",
    size = "md",
    orientation = "horizontal",
    loop = true,
    className = "",
    value,
    defaultValue,
    onValueChange,
    ...props
  } = allProps as DxToggleGroupProps & {
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (v: never) => void;
  };

  const itemClass = `supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--dx-radius-md,8px)] border bg-transparent font-[560] text-[var(--dx-ink,#211c19)] outline-none transition-[background-color,color,border-color,box-shadow] motion-reduce:transition-none cursor-pointer hover:bg-[var(--dx-recess,#f5efe9)] focus-visible:shadow-[0_0_0_1px_var(--dx-paper,#fff),0_0_0_4px_var(--dx-accent,#ff5722)] data-[state=on]:bg-[var(--dx-accent-soft,#ffe2d2)] data-[state=on]:hover:bg-[var(--dx-accent-soft,#ffe2d2)] data-[state=on]:text-[var(--dx-accent-ink,#bd380f)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55 data-[disabled]:hover:bg-transparent ${
    variant === "outline"
      ? "border-[var(--dx-border-input,#8f8178)] data-[state=on]:border-[var(--dx-accent,#ff5722)]"
      : "border-transparent"
  } ${sizes[size]}`;

  const children = items.map((o) => (
    <ToggleGroup.Item key={o.value} value={o.value} disabled={o.disabled} className={itemClass}>
      {o.label}
    </ToggleGroup.Item>
  ));
  const rootClass = `inline-flex gap-0.5 ${
    orientation === "vertical" ? "flex-col items-stretch" : "items-center"
  } ${className}`;

  if (type === "multiple") {
    return (
      <ToggleGroup.Root
        type="multiple"
        value={value as string[] | undefined}
        defaultValue={defaultValue as string[] | undefined}
        onValueChange={onValueChange as ((v: string[]) => void) | undefined}
        orientation={orientation}
        loop={loop}
        className={rootClass}
        {...props}
      >
        {children}
      </ToggleGroup.Root>
    );
  }
  return (
    <ToggleGroup.Root
      type="single"
      value={value as string | undefined}
      defaultValue={defaultValue as string | undefined}
      onValueChange={onValueChange as ((v: string) => void) | undefined}
      orientation={orientation}
      loop={loop}
      className={rootClass}
      {...props}
    >
      {children}
    </ToggleGroup.Root>
  );
}

"use client";

import * as React from "react";
import { ToggleGroup } from "radix-ui";

export interface DxSegmentOption {
  value: string;
  label: string;
  count?: string | number;
  disabled?: boolean;
}

export interface DxSegmentedProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof ToggleGroup.Root>,
    "type" | "value" | "defaultValue" | "onValueChange" | "children" | "asChild"
  > {
  items: (string | DxSegmentOption)[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  block?: boolean;
  size?: "sm" | "md";
}

export function DxSegmented({
  items,
  value,
  defaultValue,
  onValueChange,
  block = false,
  size = "md",
  loop = true,
  className = "",
  "aria-label": ariaLabel = "View switcher",
  ...props
}: DxSegmentedProps) {
  const options = items.map((it) => (typeof it === "string" ? { value: it, label: it } : it));
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value ?? "");
  const current = value ?? inner;

  // A segmented control always keeps one segment selected: ignore the empty
  // value ToggleGroup sends when the active item is pressed again.
  const handleChange = (next: string) => {
    if (!next) return;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  return (
    <ToggleGroup.Root
      type="single"
      value={current}
      onValueChange={handleChange}
      loop={loop}
      aria-label={ariaLabel}
      className={`${block ? "flex w-full" : "inline-flex max-w-full"} items-center gap-0.5 rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] p-[3px] ${className}`}
      {...props}
    >
      {options.map((o) => (
        <ToggleGroup.Item
          key={o.value}
          value={o.value}
          disabled={o.disabled}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--dx-radius-sm,5px)] font-[560] text-[var(--dx-muted,#665b54)] outline-none transition-[background-color,color,box-shadow] motion-reduce:transition-none hover:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[state=on]:bg-[var(--dx-paper,#fff)] data-[state=on]:font-[630] data-[state=on]:text-[var(--dx-ink,#211c19)] data-[state=on]:shadow-[0_1px_2px_rgba(33,28,25,0.08),0_0_0_1px_var(--dx-line,#ede4dd)] data-[state=on]:focus-visible:shadow-[0_0_0_1px_var(--dx-accent,#ff5722),0_0_0_4px_var(--dx-accent-soft,#ffe2d2)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55 ${
            block ? "flex-1" : "flex-none"
          } ${size === "sm" ? "px-[9px] py-[3px] text-xs" : "px-[11px] py-[5px] text-[12.5px]"}`}
        >
          <span>{o.label}</span>
          {o.count !== undefined ? (
            <span className="rounded-full bg-[var(--dx-wash,#fff9f5)] px-[5px] text-[11px] text-[var(--dx-accent-ink,#bd380f)]">
              {o.count}
            </span>
          ) : null}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

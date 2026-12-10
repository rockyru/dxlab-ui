"use client";

import * as React from "react";
import { Tabs } from "radix-ui";

export interface DxTabItem {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

export interface DxTabsProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Tabs.Root>, "children" | "asChild"> {
  items: (string | DxTabItem)[];
  /** Panel content keyed by item value. Items without an entry render no panel. */
  panels?: Partial<Record<string, React.ReactNode>>;
  variant?: "underline" | "pills";
  size?: "sm" | "md";
  inline?: boolean;
  "aria-label"?: string;
}

export function DxTabs({
  items,
  panels,
  variant = "underline",
  size = "md",
  inline = false,
  defaultValue,
  className = "",
  "aria-label": ariaLabel = "Section tabs",
  ...props
}: DxTabsProps) {
  const tabs = items.map((it) => (typeof it === "string" ? { value: it, label: it } : it));
  const pills = variant === "pills";
  const sm = size === "sm";

  const trigger = pills
    ? `rounded-full ${sm ? "px-[9px] py-1" : "px-3 py-1.5"} data-[state=active]:bg-[var(--dx-ink,#211c19)] data-[state=active]:text-[var(--dx-paper,#fff)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]`
    : `rounded-[var(--dx-radius-sm,5px)] ${sm ? "px-2 pb-1.5 pt-[5px]" : "px-3 pb-2.5 pt-[9px]"} after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[var(--dx-accent,#ff5722)] after:transition-transform after:duration-200 motion-reduce:after:transition-none data-[state=active]:after:scale-x-100 focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent-soft,#ffe2d2)]`;

  return (
    <Tabs.Root
      defaultValue={defaultValue ?? tabs[0]?.value}
      className={`flex flex-col ${inline ? "w-auto max-w-full gap-0" : "w-full gap-3.5"} ${className}`}
      {...props}
    >
      <Tabs.List
        aria-label={ariaLabel}
        loop
        className={`flex items-center overflow-x-auto ${sm ? "gap-1" : "gap-1.5"} ${
          pills ? "" : "border-b border-[var(--dx-line,#ede4dd)]"
        }`}
      >
        {tabs.map((it) => (
          <Tabs.Trigger
            key={it.value}
            value={it.value}
            disabled={it.disabled}
            className={`group relative inline-flex items-center gap-[7px] whitespace-nowrap font-[560] text-[var(--dx-muted,#665b54)] outline-none transition-[color,background-color,box-shadow] motion-reduce:transition-none hover:text-[var(--dx-ink,#211c19)] data-[state=active]:font-[630] data-[state=active]:text-[var(--dx-ink,#211c19)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 ${
              sm ? "text-[12.5px]" : "text-[13px]"
            } ${trigger}`}
          >
            <span>{it.label}</span>
            {it.badge !== undefined ? (
              <span
                className={`rounded-full border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-1.5 py-px text-[11px] font-[560] text-[var(--dx-muted,#665b54)] ${
                  pills
                    ? "group-data-[state=active]:border-transparent group-data-[state=active]:bg-white/15 group-data-[state=active]:text-inherit"
                    : ""
                }`}
              >
                {it.badge}
              </span>
            ) : null}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((it) =>
        panels?.[it.value] !== undefined ? (
          <Tabs.Content
            key={it.value}
            value={it.value}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-md,8px)] text-[13px] leading-relaxed text-[var(--dx-ink,#211c19)] outline-none focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
          >
            {panels[it.value]}
          </Tabs.Content>
        ) : null,
      )}
    </Tabs.Root>
  );
}

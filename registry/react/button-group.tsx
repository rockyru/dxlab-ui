import * as React from "react";

export interface DxButtonGroupItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DxButtonGroupProps {
  items: DxButtonGroupItem[];
  /** Names the group for assistive tech. */
  "aria-label": string;
  /** Active item. When provided, buttons act as toggles (aria-pressed). */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Fires on every click, whether or not `value` is controlled. */
  onSelect?: (value: string) => void;
  className?: string;
}

export function DxButtonGroup({ items, value, onValueChange, onSelect, className = "", "aria-label": ariaLabel }: DxButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex overflow-hidden rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] ${className}`}
    >
      {items.map((item) => {
        const active = value === item.value;
        return (
          <button
            key={item.value}
            type="button"
            disabled={item.disabled}
            aria-pressed={value === undefined ? undefined : active}
            data-active={active ? "" : undefined}
            onClick={() => {
              onValueChange?.(item.value);
              onSelect?.(item.value);
            }}
            className="relative cursor-pointer border-0 border-l border-[var(--dx-line,#ede4dd)] bg-transparent px-3.5 py-[7px] text-[12.5px] font-semibold text-[var(--dx-ink,#211c19)] transition-[background-color,color] first:border-l-0 hover:enabled:bg-[var(--dx-wash,#fff9f5)] focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-50 data-[active]:bg-[var(--dx-accent-soft,#ffe2d2)] data-[active]:text-[var(--dx-accent-ink,#bd380f)] motion-reduce:transition-none"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

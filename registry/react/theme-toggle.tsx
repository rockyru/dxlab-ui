"use client";

import * as React from "react";
import { ToggleGroup } from "radix-ui";

export type DxTheme = "light" | "dark" | "system";

export interface DxThemeToggleProps {
  /** Controlled value. Applying the theme is up to you. */
  value?: DxTheme;
  defaultValue?: DxTheme;
  onValueChange?: (value: DxTheme) => void;
  size?: "sm" | "md";
  showLabels?: boolean;
  /** Accessible name for the group. */
  label?: string;
  disabled?: boolean;
  className?: string;
}

const options: { value: DxTheme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

function Icon({ theme, className }: { theme: DxTheme; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {theme === "light" ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </>
      ) : theme === "dark" ? (
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      ) : (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </>
      )}
    </svg>
  );
}

export function DxThemeToggle({
  value,
  defaultValue = "system",
  onValueChange,
  size = "md",
  showLabels = false,
  label = "Theme",
  disabled,
  className = "",
}: DxThemeToggleProps) {
  const [inner, setInner] = React.useState<DxTheme>(defaultValue);
  const current = value ?? inner;
  const sm = size === "sm";

  return (
    <ToggleGroup.Root
      type="single"
      value={current}
      // A single toggle group can be cleared by clicking the active item: keep one selected.
      onValueChange={(v) => {
        if (v !== "light" && v !== "dark" && v !== "system") return;
        if (value === undefined) setInner(v);
        onValueChange?.(v);
      }}
      disabled={disabled}
      aria-label={label}
      loop
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center gap-0.5 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] p-0.5 ${className}`}
    >
      {options.map((o) => (
        <ToggleGroup.Item
          key={o.value}
          value={o.value}
          aria-label={o.label}
          title={showLabels ? undefined : o.label}
          className={`supports-[corner-shape:squircle]:rounded-[calc(calc(var(--dx-radius-sm,5px)-1px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex cursor-pointer items-center justify-center gap-[5px] rounded-[calc(var(--dx-radius-sm,5px)-1px)] font-semibold text-[var(--dx-muted,#665b54)] outline-none transition-[background-color,color,box-shadow] hover:text-[var(--dx-ink,#211c19)] focus-visible:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_2px_var(--dx-accent-soft,#ffe2d2)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55 data-[state=on]:bg-[var(--dx-paper,#fff)] data-[state=on]:text-[var(--dx-ink,#211c19)] data-[state=on]:shadow-[0_1px_2px_rgba(0,0,0,0.08)] motion-reduce:transition-none ${
            sm ? "h-[22px] min-w-6 px-[5px] text-[11px]" : "h-[26px] min-w-7 px-[7px] text-[11.5px]"
          }`}
        >
          <Icon theme={o.value} className={`shrink-0 ${sm ? "size-3" : "size-3.5"}`} />
          {showLabels ? <span>{o.label}</span> : null}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

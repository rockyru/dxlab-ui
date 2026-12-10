"use client";

import * as React from "react";

export interface DxNativeSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DxNativeSelectGroup {
  label: string;
  options: DxNativeSelectOption[];
}

export interface DxNativeSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "value" | "defaultValue"> {
  /** Flat options, or option groups rendered as <optgroup>. */
  options: (DxNativeSelectOption | DxNativeSelectGroup)[];
  /** Controlled value. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLSelectElement>) => void;
  /** Disabled hidden first option shown while nothing is selected. */
  placeholder?: string;
  size?: "sm" | "md";
  /** Sets aria-invalid and the error styling. */
  invalid?: boolean;
  selectRef?: React.Ref<HTMLSelectElement>;
}

function isGroup(o: DxNativeSelectOption | DxNativeSelectGroup): o is DxNativeSelectGroup {
  return "options" in o;
}

export function DxNativeSelect({
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  size = "md",
  invalid,
  disabled,
  selectRef,
  className = "",
  ...props
}: DxNativeSelectProps) {
  const [inner, setInner] = React.useState(defaultValue ?? "");
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const showPlaceholder = Boolean(placeholder) && !current;
  // With no matching option the browser would show the first one as selected while the
  // value is still empty; render a hidden empty option instead so the two agree.
  const matches = options.some((o) => (isGroup(o) ? o.options.some((c) => c.value === current) : o.value === current));
  const emptyOption = Boolean(placeholder) || !matches;

  return (
    <div className={`relative block w-full ${disabled ? "opacity-55" : ""} ${className}`}>
      <select
        ref={selectRef}
        value={current}
        disabled={disabled}
        aria-invalid={invalid ? true : undefined}
        data-placeholder={showPlaceholder ? "" : undefined}
        onChange={(e) => {
          if (!controlled) setInner(e.target.value);
          onChange?.(e.target.value, e);
        }}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] block w-full cursor-pointer appearance-none rounded-[var(--dx-radius-sm,5px)] border bg-[var(--dx-paper,#fff)] pl-[11px] pr-8 font-[inherit] transition-[border-color,box-shadow] focus-visible:outline-none disabled:cursor-not-allowed motion-reduce:transition-none ${
          size === "sm" ? "py-[5px] text-[12.5px]" : "py-2 text-[13.5px]"
        } ${showPlaceholder ? "text-[var(--dx-muted,#665b54)]" : "text-[var(--dx-ink,#211c19)]"} ${
          invalid
            ? "border-[var(--dx-danger,#c2271a)] focus-visible:shadow-[0_0_0_3px_var(--dx-danger-bg,#fef2f2)]"
            : "border-[var(--dx-border-input,#8f8178)] hover:enabled:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
        }`}
        {...props}
      >
        {emptyOption ? (
          <option value={matches ? "" : current} disabled hidden>
            {placeholder ?? ""}
          </option>
        ) : null}
        {options.map((o, i) =>
          isGroup(o) ? (
            <optgroup key={`g-${i}`} label={o.label} className="text-[var(--dx-ink,#211c19)]">
              {o.options.map((c) => (
                <option key={c.value} value={c.value} disabled={c.disabled}>
                  {c.label}
                </option>
              ))}
            </optgroup>
          ) : (
            <option key={o.value} value={o.value} disabled={o.disabled} className="text-[var(--dx-ink,#211c19)]">
              {o.label}
            </option>
          ),
        )}
      </select>
      <svg
        viewBox="0 0 12 12"
        width="12"
        height="12"
        aria-hidden="true"
        className="pointer-events-none absolute right-[11px] top-1/2 -translate-y-1/2 text-[var(--dx-muted,#665b54)]"
      >
        <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

"use client";

import * as React from "react";

export interface DxInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "prefix"> {
  inputRef?: React.Ref<HTMLInputElement>;
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  error?: string;
  prefix?: string;
  suffix?: string;
  mono?: boolean;
  clearable?: boolean;
  "aria-label"?: string;
}

export function DxInput(
  {
    inputRef,
    value = "",
    onValueChange,
    label,
    description,
    error,
    prefix,
    suffix,
    mono,
    clearable,
    disabled,
    id,
    className = "",
    "aria-label": ariaLabel,
    ...props
  }: DxInputProps,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const describedBy = [description ? `${inputId}-desc` : "", error ? `${inputId}-err` : ""].filter(Boolean).join(" ") || undefined;
  const affix =
    "inline-flex items-center whitespace-nowrap bg-[var(--dx-surface-subtle,#faf8f6)] px-2.5 font-mono text-xs text-[var(--dx-muted,#665b54)]";

  return (
    <div className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-55" : ""} ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </label>
      ) : null}
      <div
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-stretch overflow-hidden rounded-[var(--dx-radius-sm,5px)] border bg-[var(--dx-paper,#fff)] transition-[border-color,box-shadow] motion-reduce:transition-none ${
          error
            ? "border-[var(--dx-danger,#c2271a)] focus-within:shadow-[0_0_0_3px_var(--dx-danger-bg,#fef2f2)]"
            : "border-[var(--dx-border-strong,#d9ccc3)] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-within:border-[var(--dx-accent,#ff5722)] focus-within:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
        }`}
      >
        {prefix ? <span className={`${affix} border-r border-[var(--dx-line,#ede4dd)]`}>{prefix}</span> : null}
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          disabled={disabled}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onChange={(e) => onValueChange?.(e.target.value)}
          className={`min-w-0 flex-1 bg-transparent px-[11px] py-2 text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80 disabled:cursor-not-allowed ${mono ? "font-mono !text-[12.5px]" : ""}`}
          {...props}
        />
        {clearable && value && !disabled ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => onValueChange?.("")}
            className="inline-flex cursor-pointer items-center border-0 bg-transparent px-[9px] text-[var(--dx-muted,#665b54)] hover:text-[var(--dx-ink,#211c19)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)]"
          >
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        ) : null}
        {suffix ? <span className={`${affix} border-l border-[var(--dx-line,#ede4dd)]`}>{suffix}</span> : null}
      </div>
      {description ? (
        <span id={`${inputId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
      {error ? (
        <span id={`${inputId}-err`} role="alert" className="text-xs font-medium text-[var(--dx-danger,#c2271a)]">
          {error}
        </span>
      ) : null}
    </div>
  );
}

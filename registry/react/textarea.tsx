"use client";

import * as React from "react";

export interface DxTextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange"> {
  inputRef?: React.Ref<HTMLTextAreaElement>;
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  error?: string;
  maxLength?: number;
  mono?: boolean;
  "aria-label"?: string;
}

export function DxTextarea(
  {
    inputRef,
    value = "",
    onValueChange,
    label,
    description,
    error,
    maxLength,
    mono,
    rows = 3,
    disabled,
    id,
    className = "",
    "aria-label": ariaLabel,
    ...props
  }: DxTextareaProps,
) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const atLimit = maxLength !== undefined && value.length >= maxLength;
  const describedBy =
    [description ? `${fieldId}-desc` : "", maxLength !== undefined ? `${fieldId}-count` : "", error ? `${fieldId}-err` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-55" : ""} ${className}`}>
      {label || maxLength !== undefined ? (
        <div className="flex items-baseline justify-between gap-2">
          {label ? (
            <label htmlFor={fieldId} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
              {label}
            </label>
          ) : null}
          {maxLength !== undefined ? (
            <span
              id={`${fieldId}-count`}
              className={`ml-auto font-mono text-[11.5px] tabular-nums ${
                atLimit ? "font-semibold text-[var(--dx-accent-ink,#bd380f)]" : "text-[var(--dx-muted,#665b54)]"
              }`}
            >
              {value.length} / {maxLength}
            </span>
          ) : null}
        </div>
      ) : null}
      <textarea
        ref={inputRef}
        id={fieldId}
        value={value}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        aria-label={label ? undefined : ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        onChange={(e) => onValueChange?.(e.target.value)}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] block max-h-[16em] min-h-[4.5em] w-full resize-none rounded-[var(--dx-radius-sm,5px)] border bg-[var(--dx-paper,#fff)] px-[11px] py-[9px] text-[13.5px] leading-normal text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow] [field-sizing:content] placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80 focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed motion-reduce:transition-none ${
          error
            ? "border-[var(--dx-danger,#c2271a)]"
            : "border-[var(--dx-border-strong,#d9ccc3)] hover:border-[var(--dx-accent-secondary,#ff9254)]"
        } ${mono ? "font-mono !text-[12.5px]" : ""}`}
        {...props}
      />
      {description ? (
        <span id={`${fieldId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
      {error ? (
        <span id={`${fieldId}-err`} role="alert" className="text-xs font-medium text-[var(--dx-danger,#c2271a)]">
          {error}
        </span>
      ) : null}
    </div>
  );
}

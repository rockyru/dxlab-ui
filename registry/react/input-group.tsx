"use client";

import * as React from "react";

export interface DxInputGroupProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "prefix"> {
  inputRef?: React.Ref<HTMLInputElement>;
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  error?: string;
  /** Leading addon: an icon, text or a small button. */
  start?: React.ReactNode;
  /** Trailing addon: an icon, text or a small button. */
  end?: React.ReactNode;
}

const addon =
  "inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[12.5px] text-[var(--dx-muted,#665b54)] [&_button]:inline-flex [&_button]:cursor-pointer [&_button]:items-center [&_button]:gap-1 [&_button]:rounded-[max(0px,calc(var(--dx-radius-sm,5px)-2px))] [&_button]:border-0 [&_button]:bg-[var(--dx-surface-subtle,#faf8f6)] [&_button]:px-2 [&_button]:py-1 [&_button]:text-xs [&_button]:font-semibold [&_button]:text-[var(--dx-ink,#211c19)] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-50 [&_button:hover:not(:disabled)]:bg-[var(--dx-wash,#fff9f5)] [&_button:hover:not(:disabled)]:text-[var(--dx-accent-ink,#bd380f)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-1 [&_button:focus-visible]:outline-[var(--dx-accent,#ff5722)]";

export function DxInputGroup({
  inputRef,
  value = "",
  onValueChange,
  label,
  description,
  error,
  start,
  end,
  disabled,
  id,
  className = "",
  type = "text",
  ...props
}: DxInputGroupProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const describedBy = [description ? `${inputId}-desc` : "", error ? `${inputId}-err` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-55" : ""} ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </label>
      ) : null}
      <div
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center gap-0.5 rounded-[var(--dx-radius-sm,5px)] border bg-[var(--dx-paper,#fff)] px-1 transition-[border-color,box-shadow] motion-reduce:transition-none ${
          error
            ? "border-[var(--dx-danger,#c2271a)] focus-within:shadow-[0_0_0_3px_var(--dx-danger-bg,#fef2f2)]"
            : "border-[var(--dx-border-strong,#d9ccc3)] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-within:border-[var(--dx-accent,#ff5722)] focus-within:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]"
        }`}
      >
        {start ? <span className={`${addon} pl-1.5`}>{start}</span> : null}
        <input
          ref={inputRef}
          id={inputId}
          type={type}
          value={value}
          disabled={disabled}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onChange={(e) => onValueChange?.(e.target.value)}
          className="min-w-0 flex-1 bg-transparent px-[7px] py-2 text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80 disabled:cursor-not-allowed"
          {...props}
        />
        {end ? <span className={`${addon} pr-0.5`}>{end}</span> : null}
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

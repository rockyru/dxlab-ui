"use client";

import * as React from "react";
import { unstable_OneTimePasswordField as OneTimePasswordField } from "radix-ui";

export interface DxInputOtpProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof OneTimePasswordField.Root>,
    "children" | "asChild"
  > {
  length?: number;
  label?: string;
  description?: string;
  invalid?: boolean;
  /** Digits only. Turn off to accept letters too. `validationType` overrides it. */
  numeric?: boolean;
  /** Hide the typed characters, like a password field. */
  mask?: boolean;
  required?: boolean;
  /** Fires with the full code once every cell is filled. */
  onComplete?: (value: string) => void;
}

export function DxInputOtp({
  length = 6,
  label,
  description,
  invalid,
  numeric = true,
  validationType,
  mask = false,
  required,
  onComplete,
  onValueChange,
  id,
  className = "",
  disabled,
  "aria-label": ariaLabel,
  ...props
}: DxInputOtpProps) {
  const autoId = React.useId();
  const wasFull = React.useRef(false);
  const rootId = id ?? autoId;

  const cell = `h-[42px] w-9 rounded-[var(--dx-radius-sm,5px)] border p-0 text-center font-mono text-base font-[650] text-[var(--dx-ink,#211c19)] caret-[var(--dx-accent,#ff5722)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--dx-border-strong,#d9ccc3)] focus:border-[var(--dx-accent,#ff5722)] focus:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed motion-reduce:transition-none ${
    invalid
      ? "border-[var(--dx-danger,#c2271a)] bg-[var(--dx-danger-bg,#fef2f2)]"
      : "border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] hover:border-[var(--dx-accent-secondary,#ff9254)]"
  }`;

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`inline-flex flex-col gap-1.5 data-[disabled]:opacity-55 ${className}`}
    >
      {label ? (
        <span id={`${rootId}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </span>
      ) : null}
      <OneTimePasswordField.Root
        id={rootId}
        role="group"
        validationType={validationType ?? (numeric ? "numeric" : "none")}
        type={mask ? "password" : "text"}
        disabled={disabled}
        onValueChange={(v: string) => {
          onValueChange?.(v);
          // Fire once, when the code becomes full, not on every later edit.
          const full = v.length === length;
          if (full && !wasFull.current) onComplete?.(v);
          wasFull.current = full;
        }}
        aria-labelledby={label ? `${rootId}-label` : undefined}
        aria-label={label ? undefined : (ariaLabel ?? "Verification code")}
        aria-describedby={description ? `${rootId}-desc` : undefined}
        data-invalid={invalid ? "" : undefined}
        className="inline-flex items-center gap-1.5"
        {...props}
      >
        {Array.from({ length }, (_, i) => (
          <OneTimePasswordField.Input key={i} aria-invalid={invalid || undefined} className={cell} />
        ))}
        <OneTimePasswordField.HiddenInput required={required} />
      </OneTimePasswordField.Root>
      {description ? (
        <span id={`${rootId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
    </div>
  );
}

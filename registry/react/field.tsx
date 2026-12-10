"use client";

import * as React from "react";
import { DxLabel } from "./label";

export interface DxFieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: boolean;
  disabled?: boolean;
}

export interface DxFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  /** Id for the control; generated when omitted. */
  controlId?: string;
  /** Render prop: spread the given props onto your input, select or textarea. */
  children: (control: DxFieldControlProps) => React.ReactNode;
}

/** Classes for a plain native control inside a field (optional). */
export const dxFieldControlClass =
  "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-[11px] py-2 text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed disabled:opacity-55 aria-[invalid=true]:border-[var(--dx-danger,#c2271a)] aria-[invalid=true]:focus-visible:shadow-[0_0_0_3px_var(--dx-danger-bg,#fef2f2)] motion-reduce:transition-none";

export function DxField({
  label,
  description,
  error,
  required,
  optional,
  disabled,
  controlId,
  className = "",
  children,
  ...props
}: DxFieldProps) {
  const autoId = React.useId();
  const id = controlId ?? autoId;
  const descId = `${id}-desc`;
  const errId = `${id}-err`;
  const describedBy = [description ? descId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full flex-col gap-1.5 ${className}`}
      {...props}
    >
      <DxLabel htmlFor={id} required={required} optional={optional} disabled={disabled}>
        {label}
      </DxLabel>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        required,
        disabled,
      })}
      {description ? (
        <span id={descId} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
      {error ? (
        <span id={errId} role="alert" className="text-xs font-medium text-[var(--dx-danger,#c2271a)]">
          {error}
        </span>
      ) : null}
    </div>
  );
}

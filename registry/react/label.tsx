"use client";

import * as React from "react";
import { Label } from "radix-ui";

export interface DxLabelProps extends React.ComponentPropsWithoutRef<typeof Label.Root> {
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
}

export function DxLabel({ required, optional, disabled, className = "", children, ...props }: DxLabelProps) {
  return (
    <Label.Root
      data-disabled={disabled ? "" : undefined}
      className={`inline-flex cursor-default select-none items-baseline gap-1 text-[13px] font-semibold leading-[1.3] text-[var(--dx-ink,#211c19)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55 ${className}`}
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="text-[var(--dx-accent-ink,#bd380f)]">
          *
        </span>
      ) : optional ? (
        <span className="text-xs font-medium text-[var(--dx-muted,#665b54)]">(optional)</span>
      ) : null}
    </Label.Root>
  );
}

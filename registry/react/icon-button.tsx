import * as React from "react";
import { DxButton, type DxButtonProps } from "./button";

// Icon-only DxButton: same variants, tokens and corners as the button.
export interface DxIconButtonProps extends Omit<DxButtonProps, "aria-label" | "pressed" | "square" | "leading" | "trailing"> {
  /** Required: icon-only buttons have no visible text. */
  "aria-label": string;
  /** Toggle state. When set (true or false) the button renders aria-pressed. */
  active?: boolean;
  /** Shows a corner indicator dot. */
  dot?: boolean;
  /** Appended to the accessible name when the dot shows, e.g. "3 unread". */
  dotLabel?: string;
}

export function DxIconButton({ active, dot, dotLabel, loading, className = "", children, ...props }: DxIconButtonProps) {
  const label = dot && dotLabel ? `${props["aria-label"]} (${dotLabel})` : props["aria-label"];
  return (
    <DxButton square pressed={active} loading={loading} className={`relative ${className}`} {...props} aria-label={label}>
      {loading ? null : (
        <span aria-hidden="true" className="inline-flex">
          {children}
        </span>
      )}
      {dot ? (
        <span
          aria-hidden="true"
          className="absolute right-[5px] top-[5px] size-[7px] rounded-full bg-[var(--dx-accent,#ff5722)] shadow-[0_0_0_2px_var(--dx-paper,#fff)]"
        />
      ) : null}
    </DxButton>
  );
}

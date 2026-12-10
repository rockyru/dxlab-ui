import * as React from "react";

export type DxSpinnerSize = "sm" | "md" | "lg";

export interface DxSpinnerProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** "sm" (16px), "md" (24px), "lg" (36px), or a number of pixels. */
  size?: DxSpinnerSize | number;
  /** Accessible text announced to screen readers. */
  label?: string;
}

const SIZES: Record<DxSpinnerSize, number> = { sm: 16, md: 24, lg: 36 };

export function DxSpinner({ size = "md", label = "Loading", className = "", ...props }: DxSpinnerProps) {
  const px = typeof size === "number" ? size : SIZES[size] ?? 24;
  return (
    <span role="status" className={`relative inline-flex items-center justify-center leading-none ${className}`} {...props}>
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden="true"
        focusable="false"
        className="flex-none animate-[spin_0.8s_linear_infinite] motion-reduce:animate-[spin_2.4s_linear_infinite]"
      >
        <circle cx="12" cy="12" r="9" opacity="0.25" />
        <path d="M21 12a9 9 0 0 0-9-9" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

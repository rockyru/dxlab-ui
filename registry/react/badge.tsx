import * as React from "react";

export type DxBadgeTone = "neutral" | "accent" | "ink" | "success" | "warning" | "danger";

const tones: Record<DxBadgeTone, string> = {
  neutral:
    "border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] text-[var(--dx-ink,#211c19)]",
  accent:
    "border-[color-mix(in_srgb,var(--dx-accent,#ff5722)_28%,transparent)] bg-[var(--dx-accent-soft,#ffe2d2)] text-[var(--dx-accent-ink,#bd380f)]",
  ink: "border-[var(--dx-ink,#211c19)] bg-[var(--dx-ink,#211c19)] text-[var(--dx-paper,#fff)]",
  success:
    "border-[var(--dx-success-border,#bbf7d0)] bg-[var(--dx-success-bg,#ecfdf3)] text-[var(--dx-success,#15803d)]",
  warning:
    "border-[var(--dx-warning-border,#fde68a)] bg-[var(--dx-warning-bg,#fffbeb)] text-[var(--dx-warning,#b45309)]",
  danger:
    "border-[var(--dx-danger-border,#fecaca)] bg-[var(--dx-danger-bg,#fef2f2)] text-[var(--dx-danger,#c2271a)]",
};

export interface DxBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: DxBadgeTone;
  /** Leading status dot (decorative, hidden from assistive tech). */
  dot?: boolean;
  /** Pulse the dot. Needs `dot`; disabled under reduced motion. */
  pulse?: boolean;
  mono?: boolean;
}

export function DxBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  mono = false,
  className = "",
  children,
  ...props
}: DxBadgeProps) {
  return (
    <span
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--dx-radius-sm,5px)] border px-[9px] py-[3px] font-semibold leading-[1.35] ${
        mono ? "font-mono text-[11.5px]" : "text-xs"
      } ${tones[tone]} ${className}`}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={`supports-[corner-shape:squircle]:rounded-[calc(2px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] size-1.5 shrink-0 rounded-[2px] bg-current ${pulse ? "motion-safe:animate-pulse" : ""}`}
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

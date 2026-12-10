"use client";

import * as React from "react";
import { Progress } from "radix-ui";

export interface DxProgressProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Progress.Root>, "value" | "children" | "asChild"> {
  /** Current value. Omit or pass null for the indeterminate state. */
  value?: number | null;
  max?: number;
  /** Visible label; also the accessible name. */
  label?: string;
  tone?: "accent" | "ink" | "success";
  showValue?: boolean;
}

const fills = {
  accent: "bg-[var(--dx-accent,#ff5722)]",
  ink: "bg-[var(--dx-ink,#211c19)]",
  success: "bg-[var(--dx-success,#15803d)]",
};

export function DxProgress({
  value = null,
  max = 100,
  label,
  tone = "accent",
  showValue = true,
  className = "",
  ...props
}: DxProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const indeterminate = value == null;
  const percent = indeterminate ? 0 : Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label || (showValue && !indeterminate) ? (
        <div className="flex justify-between text-[12.5px]">
          {label ? <span className="font-semibold text-[var(--dx-ink,#211c19)]">{label}</span> : null}
          {showValue && !indeterminate ? (
            <span className="font-mono text-xs tabular-nums text-[var(--dx-muted,#665b54)]">{percent}%</span>
          ) : null}
        </div>
      ) : null}
      <Progress.Root
        value={value}
        max={safeMax}
        getValueLabel={(v, m) => `${Math.round((v / m) * 100)}%`}
        aria-label={label ?? props["aria-label"] ?? "Progress"}
        className="relative h-[7px] w-full overflow-hidden rounded-full bg-[var(--dx-line,#ede4dd)]"
        {...props}
      >
        <Progress.Indicator
          style={indeterminate ? undefined : { width: `${percent}%` }}
          className={`h-full rounded-full motion-safe:transition-[width] ${fills[tone]} ${
            indeterminate ? "w-2/5 motion-safe:animate-pulse motion-reduce:w-full motion-reduce:opacity-45" : ""
          }`}
        />
      </Progress.Root>
    </div>
  );
}

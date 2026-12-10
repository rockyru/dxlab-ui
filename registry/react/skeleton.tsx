import * as React from "react";

export interface DxSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of text rows. */
  lines?: number;
  /** Render a single block instead of text rows (e.g. an image or avatar). */
  block?: boolean;
  circle?: boolean;
  width?: string;
  height?: string;
}

const bar =
  "bg-[var(--dx-line,#ede4dd)] motion-safe:animate-pulse";

/** Decorative placeholder. Set aria-busy="true" on the container that is loading. */
export function DxSkeleton({
  lines = 3,
  block = false,
  circle = false,
  width,
  height,
  className = "",
  ...props
}: DxSkeletonProps) {
  if (block) {
    return (
      <div
        aria-hidden="true"
        style={{ width: width ?? "100%", height: height ?? "48px" }}
        className={`${bar} ${circle ? "rounded-full" : "rounded-[var(--dx-radius-sm,5px)]"} ${className}`}
        {...props}
      />
    );
  }
  return (
    <div aria-hidden="true" className={`flex w-full flex-col gap-2 ${className}`} {...props}>
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          style={{
            height: height ?? "12px",
            width: i === lines - 1 && lines > 1 ? "62%" : (width ?? "100%"),
          }}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] ${bar} rounded-[var(--dx-radius-sm,5px)]`}
        />
      ))}
    </div>
  );
}

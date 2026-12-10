import * as React from "react";

export type DxEmptyVariant = "default" | "dashed";

export interface DxEmptyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Media shown above the title, usually an icon. */
  icon?: React.ReactNode;
  variant?: DxEmptyVariant;
  /** Heading level for the title (2-6). */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function DxEmpty({
  title,
  description,
  icon,
  variant = "default",
  headingLevel = 3,
  className = "",
  children,
  ...props
}: DxEmptyProps) {
  const Heading = `h${headingLevel}` as "h3";
  return (
    <div
      data-variant={variant}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col items-center justify-center gap-2 rounded-[var(--dx-radius-lg,10px)] border px-6 py-10 text-center text-[var(--dx-ink,#211c19)] ${
        variant === "dashed" ? "border-dashed border-[var(--dx-border-strong,#d9ccc3)]" : "border-transparent"
      } ${className}`}
      {...props}
    >
      {icon ? (
        <div
          aria-hidden="true"
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] mb-2 grid size-11 place-items-center rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-recess,#f5efe9)] text-[var(--dx-ink,#211c19)] [&_svg]:size-5"
        >
          {icon}
        </div>
      ) : null}
      {title ? (
        <Heading className="m-0 text-base font-semibold leading-[1.3] text-[var(--dx-ink,#211c19)]">{title}</Heading>
      ) : null}
      {description ? (
        <p className="m-0 max-w-[380px] text-[13.5px] leading-[1.55] text-[var(--dx-muted,#665b54)]">{description}</p>
      ) : null}
      {children ? <div className="mt-3 flex flex-wrap items-center justify-center gap-2">{children}</div> : null}
    </div>
  );
}

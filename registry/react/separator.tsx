import * as React from "react";
import { Separator } from "radix-ui";

export interface DxSeparatorProps extends React.ComponentPropsWithoutRef<typeof Separator.Root> {
  /** Text in the middle of a horizontal line, e.g. "or". */
  label?: string;
}

/** Visual only by default; pass decorative={false} when the line separates real content groups. */
export function DxSeparator({
  orientation = "horizontal",
  decorative = true,
  label,
  className = "",
  ...props
}: DxSeparatorProps) {
  if (label && orientation === "horizontal") {
    // The lines are always decorative; with decorative={false} the whole row is the separator, named by its label.
    return (
      <div
        {...(props as React.HTMLAttributes<HTMLDivElement>)}
        role={decorative ? undefined : "separator"}
        aria-orientation={decorative ? undefined : "horizontal"}
        aria-label={decorative ? undefined : label}
        className={`flex w-full items-center gap-2.5 ${className}`}
      >
        <Separator.Root decorative className="h-px flex-1 bg-[var(--dx-line,#ede4dd)]" />
        <span
          aria-hidden={decorative ? undefined : true}
          className="flex-none text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[var(--dx-muted,#665b54)]">
          {label}
        </span>
        <Separator.Root decorative className="h-px flex-1 bg-[var(--dx-line,#ede4dd)]" />
      </div>
    );
  }
  return (
    <Separator.Root
      {...props}
      orientation={orientation}
      decorative={decorative}
      className={`flex-none bg-[var(--dx-line,#ede4dd)] ${
        orientation === "vertical" ? "min-h-[1em] w-px self-stretch" : "h-px w-full"
      } ${className}`}
    />
  );
}

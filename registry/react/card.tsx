import * as React from "react";

export interface DxCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  kicker?: string;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  /** Header actions (buttons, menus). */
  actions?: React.ReactNode;
  surface?: "paper" | "wash" | "elevated";
  /** Hover lift and accent border. Does not make the card focusable; put a link inside. */
  interactive?: boolean;
  headingLevel?: 2 | 3 | 4;
}

const surfaces = {
  paper: "bg-[var(--dx-paper,#fff)] border-[var(--dx-line,#ede4dd)]",
  wash: "bg-[var(--dx-wash,#fff9f5)] border-[var(--dx-line,#ede4dd)]",
  elevated:
    "bg-[var(--dx-paper,#fff)] border-[var(--dx-border-strong,#d9ccc3)] shadow-[0_8px_24px_rgba(33,28,25,0.08)]",
};

export function DxCard({
  kicker,
  title,
  description,
  footer,
  actions,
  surface = "paper",
  interactive = false,
  headingLevel = 3,
  className = "",
  children,
  ...props
}: DxCardProps) {
  const id = React.useId();
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const hasHead = Boolean(kicker || title || description || actions);

  return (
    <section
      aria-labelledby={title ? `${id}-title` : undefined}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-hidden rounded-[var(--dx-radius-lg,10px)] border text-[var(--dx-ink,#211c19)] ${surfaces[surface]} ${
        interactive
          ? "motion-safe:transition-[transform,border-color,box-shadow] motion-safe:hover:-translate-y-0.5 hover:border-[var(--dx-accent,#ff5722)] hover:shadow-[0_10px_28px_rgba(33,28,25,0.1)] focus-within:border-[var(--dx-accent,#ff5722)]"
          : ""
      } ${className}`}
      {...props}
    >
      {hasHead ? (
        <header className="flex items-start justify-between gap-3 border-b border-[var(--dx-line,#ede4dd)] px-5 pb-3.5 pt-[18px]">
          <div>
            {kicker ? (
              <span className="mb-0.5 block text-[11.5px] font-semibold text-[var(--dx-accent-ink,#bd380f)]">
                {kicker}
              </span>
            ) : null}
            {title ? (
              <Heading id={`${id}-title`} className="m-0 text-[15px] font-semibold tracking-[-0.02em] text-[var(--dx-ink,#211c19)]">
                {title}
              </Heading>
            ) : null}
            {description ? (
              <p className="mt-0.5 text-[12.5px] text-[var(--dx-muted,#665b54)]">{description}</p>
            ) : null}
          </div>
          {actions}
        </header>
      ) : null}
      <div className="p-5">{children}</div>
      {footer ? (
        <footer className="flex items-center justify-between border-t border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-5 py-3 text-xs text-[var(--dx-muted,#665b54)]">
          {footer}
        </footer>
      ) : null}
    </section>
  );
}

import * as React from "react";

export type DxCalloutVariant = "info" | "tip" | "success" | "warning" | "danger";

export interface DxCalloutProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "role"> {
  variant?: DxCalloutVariant;
  title?: string;
  description?: string;
  /** Defaults to "note" for info/tip, "status" otherwise. */
  role?: "note" | "status";
}

const styles: Record<DxCalloutVariant, { box: string; icon: string }> = {
  info: {
    box: "border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)]",
    icon: "border-[var(--dx-line,#ede4dd)] text-[var(--dx-ink,#211c19)]",
  },
  tip: {
    box: "border-[var(--dx-accent-soft,#ffe2d2)] bg-[var(--dx-wash,#fff9f5)]",
    icon: "border-[var(--dx-accent-soft,#ffe2d2)] text-[var(--dx-accent,#ff5722)]",
  },
  success: {
    box: "border-[var(--dx-success-border,#bbf7d0)] bg-[var(--dx-success-bg,#ecfdf3)]",
    icon: "border-[var(--dx-success-border,#bbf7d0)] text-[var(--dx-success,#15803d)]",
  },
  warning: {
    box: "border-[var(--dx-warning-border,#fde68a)] bg-[var(--dx-warning-bg,#fffbeb)]",
    icon: "border-[var(--dx-warning-border,#fde68a)] text-[var(--dx-warning,#b45309)]",
  },
  danger: {
    box: "border-[var(--dx-danger-border,#fecaca)] bg-[var(--dx-danger-bg,#fef2f2)]",
    icon: "border-[var(--dx-danger-border,#fecaca)] text-[var(--dx-danger,#c2271a)]",
  },
};

function Glyph({ variant }: { variant: DxCalloutVariant }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {variant === "success" ? (
        <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>
      ) : variant === "warning" ? (
        <><path d="M12 4 3 20h18L12 4Z" /><path d="M12 10v4M12 17h.01" /></>
      ) : variant === "danger" ? (
        <><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></>
      ) : (
        <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>
      )}
    </svg>
  );
}

export function DxCallout({
  variant = "tip",
  title,
  description,
  role,
  className = "",
  children,
  ...props
}: DxCalloutProps) {
  const s = styles[variant];
  return (
    <aside
      role={role ?? (variant === "info" || variant === "tip" ? "note" : "status")}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-start gap-3.5 rounded-[var(--dx-radius-lg,10px)] border px-[18px] py-4 ${s.box} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] grid size-[26px] flex-none place-items-center rounded-[var(--dx-radius-sm,5px)] border bg-[var(--dx-paper,#fff)] ${s.icon}`}
      >
        <Glyph variant={variant} />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        {title ? (
          <strong className="mb-0.5 block text-[13.5px] font-semibold text-[var(--dx-ink,#211c19)]">{title}</strong>
        ) : null}
        {description ? (
          <p className="m-0 text-[13px] leading-[1.55] text-[var(--dx-muted,#665b54)]">{description}</p>
        ) : null}
        {children}
      </div>
    </aside>
  );
}

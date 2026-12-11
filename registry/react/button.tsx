import * as React from "react";

export type DxButtonVariant =
  | "primary"
  | "dark"
  | "secondary"
  | "outline"
  | "glass"
  | "ghost"
  | "danger";
export type DxButtonSize = "sm" | "md" | "lg";

export interface DxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DxButtonVariant;
  size?: DxButtonSize;
  loading?: boolean;
  /** Toggle state: renders aria-pressed and the recessed look. */
  pressed?: boolean;
  /** Square, icon-only sizing (used by DxIconButton). Give it an aria-label. */
  square?: boolean;
  /** Stretch to the full width of the container. */
  block?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

/*
 * Tactile button. Tune it with CSS tokens on :root or any ancestor:
 * --dx-btn-base, --dx-btn-radius, --dx-btn-highlight (0–1),
 * --dx-btn-depth, --dx-btn-gradient, --dx-btn-shadow-alpha
 */
const base = "var(--dx-btn-base,var(--dx-accent-fill,var(--dx-accent,#c43c0e)))";
const hl = "var(--dx-btn-highlight,0.22)";
/* --_d is lowered by the active: class below, so the shadow tightens on press. */
const d = "var(--_d,var(--dx-btn-depth,2px))";
const g = "var(--dx-btn-gradient,10%)";
const a = "var(--dx-btn-shadow-alpha,0.14)";
const drop = `0 ${d} calc(${d}*2) rgb(33 28 25/${a}), 0 1px 1px rgb(33 28 25/calc(${a}*0.7))`;

const variantStyle: Record<DxButtonVariant, React.CSSProperties> = {
  primary: {
    background: `linear-gradient(180deg, color-mix(in oklab, ${base}, white ${g}), color-mix(in oklab, ${base}, black ${g}))`,
    borderColor: `color-mix(in oklab, ${base}, black 24%)`,
    color: "var(--dx-on-accent,#fff)",
    boxShadow: `inset 0 1px 0 rgb(255 255 255/${hl}), ${drop}, 0 calc(${d}*2) calc(${d}*5) color-mix(in oklab, ${base} 24%, transparent)`,
  },
  dark: {
    background: `linear-gradient(180deg, color-mix(in oklab, var(--dx-charcoal,#211c19), white calc(${g} + 6%)), color-mix(in oklab, var(--dx-charcoal,#211c19), black ${g}))`,
    borderColor: "var(--dx-charcoal-edge,#0f0d0c)",
    color: "var(--dx-inverse-ink,#fff)",
    boxShadow: `inset 0 1px 0 rgb(255 255 255/calc(${hl}*0.7)), ${drop}`,
  },
  secondary: {
    background:
      "linear-gradient(180deg, var(--dx-paper,#fff), color-mix(in oklab, var(--dx-paper,#fff), var(--dx-ink,#211c19) 3%))",
    borderColor: "var(--dx-border-strong,#d9ccc3)",
    color: "var(--dx-ink,#211c19)",
    boxShadow: `inset 0 1px 0 rgb(255 255 255/calc(${hl}*2.5)), ${drop}`,
  },
  outline: {
    background: "transparent",
    border: "1.5px solid var(--dx-ink,#211c19)",
    color: "var(--dx-ink,#211c19)",
  },
  glass: {
    background:
      "linear-gradient(180deg, color-mix(in oklab, var(--dx-ink,#211c19) 9%, transparent), color-mix(in oklab, var(--dx-ink,#211c19) 4%, transparent))",
    borderColor: "color-mix(in oklab, var(--dx-ink,#211c19) 16%, transparent)",
    color: "var(--dx-ink,#211c19)",
    boxShadow: `inset 0 1px 0 rgb(255 255 255/calc(${hl}*0.6)), ${drop}`,
    backdropFilter: "blur(8px)",
  },
  ghost: {
    background: "transparent",
    borderColor: "transparent",
    color: "var(--dx-muted,#665b54)",
  },
  danger: {
    background: "var(--dx-danger-bg,#fef2f2)",
    borderColor: "var(--dx-danger-border,#fecaca)",
    color: "var(--dx-danger,#c2271a)",
    boxShadow: drop,
  },
};

const pressedStyle: React.CSSProperties = {
  background: "var(--dx-recess,#f5efe9)",
  borderColor: "var(--dx-line,#ede4dd)",
  color: "var(--dx-ink,#211c19)",
  boxShadow: `inset 0 1px 3px rgb(33 28 25/calc(${a} + 0.04))`,
  transform: "translateY(1px)",
};

const sizes: Record<DxButtonSize, string> = {
  sm: "gap-1.5 px-3 py-[7px] text-[12.5px]",
  md: "gap-2 px-4 py-2.5 text-[13.5px]",
  lg: "gap-2 px-5 py-[13px] text-[14.5px]",
};

const squareSizes: Record<DxButtonSize, string> = {
  sm: "size-8 p-0 text-[12.5px]",
  md: "size-[38px] p-0 text-[13.5px]",
  lg: "size-[46px] p-0 text-[14.5px]",
};

export function DxButton({
  variant = "secondary",
  size = "md",
  loading = false,
  pressed,
  square = false,
  block = false,
  disabled,
  leading,
  trailing,
  type = "button",
  className = "",
  style,
  children,
  ...props
}: DxButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-pressed={pressed}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-btn-radius,var(--dx-radius-md,8px))*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex select-none items-center justify-center whitespace-nowrap rounded-[var(--dx-btn-radius,var(--dx-radius-md,8px))] border font-[580] leading-tight transition-[border-color,box-shadow,filter,transform] duration-150 hover:enabled:brightness-[1.06] active:enabled:translate-y-px active:enabled:[--_d:calc(var(--dx-btn-depth,2px)/3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-btn-base,var(--dx-accent,#ff5722))] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${square ? squareSizes[size] : sizes[size]} ${block ? "w-full" : ""} ${className}`}
      style={{ ...variantStyle[variant], ...(pressed ? pressedStyle : null), ...style }}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-[13px] animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      ) : null}
      {leading}
      <span>{children}</span>
      {trailing}
    </button>
  );
}

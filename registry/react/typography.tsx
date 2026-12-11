import * as React from "react";

export type DxTypographyVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "lead"
  | "large"
  | "body"
  | "small"
  | "muted"
  | "overline";

export type DxTypographyTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label"
  | "legend"
  | "figcaption";

export interface DxTypographyProps extends React.HTMLAttributes<HTMLElement> {
  /** The text style. Headings render their matching tag. */
  variant?: DxTypographyVariant;
  /** The element to render, when the look and the outline level differ (e.g. an h2 styled as display). */
  as?: DxTypographyTag;
}

const TAGS: Record<DxTypographyVariant, DxTypographyTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  large: "p",
  body: "p",
  small: "p",
  muted: "p",
  overline: "span",
};

const STYLES: Record<DxTypographyVariant, string> = {
  display:
    "text-[length:clamp(2.25rem,1.6rem+2.6vw,3.5rem)] font-[720] leading-[1.04] tracking-[-0.04em] [text-wrap:balance] text-[var(--dx-ink,#211c19)]",
  h1: "text-[length:clamp(1.875rem,1.5rem+1.5vw,2.375rem)] font-[690] leading-[1.1] tracking-[-0.032em] [text-wrap:balance] text-[var(--dx-ink,#211c19)]",
  h2: "text-[1.75rem] font-[670] leading-[1.18] tracking-[-0.026em] [text-wrap:balance] text-[var(--dx-ink,#211c19)]",
  h3: "text-[1.375rem] font-[650] leading-[1.28] tracking-[-0.018em] text-[var(--dx-ink,#211c19)]",
  h4: "text-[1.125rem] font-[640] leading-[1.4] tracking-[-0.01em] text-[var(--dx-ink,#211c19)]",
  lead: "text-[1.1875rem] font-[430] leading-[1.6] text-[var(--dx-muted,#665b54)]",
  large: "text-[1.0625rem] font-[620] leading-[1.5] text-[var(--dx-ink,#211c19)]",
  body: "text-[0.9375rem] font-[430] leading-[1.7] text-[var(--dx-ink,#211c19)]",
  small: "text-[0.8125rem] font-[540] leading-[1.5] text-[var(--dx-ink,#211c19)]",
  muted: "text-[0.84375rem] font-[450] leading-[1.55] text-[var(--dx-muted,#665b54)]",
  overline:
    "block text-[0.71875rem] font-[650] uppercase leading-[1.4] tracking-[0.08em] text-[var(--dx-muted,#665b54)]",
};

export function DxTypography({ variant = "body", as, className = "", ...props }: DxTypographyProps) {
  const Tag = as ?? TAGS[variant];
  return (
    <Tag
      data-variant={variant}
      className={`m-0 [text-wrap:pretty] ${STYLES[variant]} ${className}`}
      {...props}
    />
  );
}

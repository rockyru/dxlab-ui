import * as React from "react";

export type DxItemVariant = "default" | "outline" | "muted";
export type DxItemSize = "default" | "sm";

export interface DxItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: DxItemVariant;
  size?: DxItemSize;
  /** Renders an <a> with hover and focus styles. */
  href?: string;
  /** Element to render when there is no `href`, e.g. "li" inside a list. */
  as?: "div" | "li" | "article" | "section";
  /** Leading media, such as an icon or avatar. */
  media?: React.ReactNode;
  /** Trailing actions, such as buttons or a badge. */
  actions?: React.ReactNode;
}

const variants: Record<DxItemVariant, string> = {
  default: "border-transparent",
  outline: "border-[var(--dx-line,#ede4dd)]",
  muted: "border-transparent bg-[var(--dx-surface-subtle,#faf8f6)]",
};

export function DxItem({
  title,
  description,
  variant = "default",
  size = "default",
  href,
  as = "div",
  media,
  actions,
  className = "",
  children,
  ...props
}: DxItemProps) {
  const sm = size === "sm";
  const Tag = (href ? "a" : as) as "div";
  const link = href
    ? "hover:bg-[var(--dx-recess,#f5efe9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)]"
    : "";
  return (
    <Tag
      {...(href ? { href } : {})}
      data-variant={variant}
      data-size={size}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center rounded-[var(--dx-radius-md,8px)] border text-[var(--dx-ink,#211c19)] no-underline transition-colors motion-reduce:transition-none ${
        sm ? "gap-2.5 px-3 py-[9px]" : "gap-3.5 px-4 py-3.5"
      } ${variants[variant]} ${link} ${className}`}
      {...props}
    >
      {media ? (
        <div
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] grid flex-none place-items-center overflow-hidden rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-recess,#f5efe9)] [&_img]:size-full [&_img]:object-cover [&_svg]:size-[18px] ${
            sm ? "size-7" : "size-9"
          }`}
        >
          {media}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title ? (
          <div className={`font-semibold leading-[1.35] text-[var(--dx-ink,#211c19)] ${sm ? "text-[13px]" : "text-sm"}`}>{title}</div>
        ) : null}
        {description ? (
          <p className={`m-0 leading-[1.5] text-[var(--dx-muted,#665b54)] ${sm ? "text-[12.5px]" : "text-[13px]"}`}>{description}</p>
        ) : null}
        {children}
      </div>
      {actions ? <div className="flex flex-none items-center gap-2">{actions}</div> : null}
    </Tag>
  );
}

import * as React from "react";

export interface DxBreadcrumbItem {
  label: string;
  href?: string;
}

export interface DxBreadcrumbProps {
  items: DxBreadcrumbItem[];
  "aria-label"?: string;
  className?: string;
}

export function DxBreadcrumb({ items, className = "", "aria-label": ariaLabel = "Breadcrumb" }: DxBreadcrumbProps) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-[7px] p-0 text-[12.5px]">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="inline-flex items-center gap-[7px]">
            {i > 0 ? (
              <span aria-hidden="true" className="text-[var(--dx-muted,#665b54)]">
                /
              </span>
            ) : null}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-semibold text-[var(--dx-ink,#211c19)]">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                className="supports-[corner-shape:squircle]:rounded-[calc(max(0px,calc(var(--dx-radius-sm,5px)-2px))*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[max(0px,calc(var(--dx-radius-sm,5px)-2px))] text-[var(--dx-muted,#665b54)] no-underline transition-colors hover:text-[var(--dx-accent-ink,#bd380f)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-[var(--dx-muted,#665b54)]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

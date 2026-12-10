import type { ReactNode } from "react";

export function DxPageHeader({
  title,
  description,
  crumbs = [],
  actions,
}: {
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
  actions?: ReactNode;
}) {
  return (
    <header className="w-full">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-[var(--dx-muted,#665B54)]">
          {crumbs.map((c, i) => (
            <span key={c.label + i} className="inline-flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              <span className={i === crumbs.length - 1 ? "font-semibold text-[var(--dx-ink,#211C19)]" : ""}>{c.label}</span>
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--dx-ink,#211C19)]">{title}</h1>
          {description && <p className="mt-2 max-w-[65ch] text-base text-[var(--dx-muted,#665B54)]">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <hr className="my-6 border-0 border-t border-[var(--dx-line,#EDE4DD)]" />
    </header>
  );
}

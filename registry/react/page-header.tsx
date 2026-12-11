import type { ReactNode } from "react";

export interface DxCrumb {
  label: string;
  to?: string;
  /** @deprecated Use `to`. Still accepted so older callers keep their links. */
  href?: string;
}

export function DxPageHeader({
  title,
  eyebrow = "",
  description = "",
  crumbs = [],
  rule = true,
  actions,
  children,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: DxCrumb[];
  rule?: boolean;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  const lead = children ?? description;
  return (
    <header className="w-full">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-[var(--dx-muted,#665B54)]">
          {crumbs.map((c, i) => (
            <span key={c.label + i} className="inline-flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === crumbs.length - 1 ? (
                <strong aria-current="page" className="font-semibold text-[var(--dx-ink,#211C19)]">{c.label}</strong>
              ) : (c.to ?? c.href) ? (
                <a href={c.to ?? c.href} className="hover:text-[var(--dx-ink,#211C19)]">{c.label}</a>
              ) : (
                <span>{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {eyebrow && <small className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--dx-accent-ink,#BD380F)]">{eyebrow}</small>}
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--dx-ink,#211C19)]">{title}</h1>
          {lead && <p className="mt-2 max-w-[65ch] text-base text-[var(--dx-muted,#665B54)]">{lead}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {rule && <hr className="my-6 border-0 border-t border-[var(--dx-line,#EDE4DD)]" />}
    </header>
  );
}

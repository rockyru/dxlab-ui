import type { ReactNode } from "react";

export function DxTopbar({
  navLabel = "Sections",
  sticky = true,
  leading,
  brand,
  nav,
  actions,
}: {
  navLabel?: string;
  sticky?: boolean;
  leading?: ReactNode;
  brand?: ReactNode;
  nav?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header
      className={`${sticky ? "sticky top-0" : "relative"} z-40 border-b border-[var(--dx-line,#EDE4DD)] bg-[color-mix(in_srgb,var(--dx-paper,#fff)_94%,transparent)] backdrop-blur`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-6">
          {leading}
          {brand}
          {nav && (
            <nav aria-label={navLabel} className="hidden items-center gap-5 text-sm text-[var(--dx-muted,#665B54)] md:flex">
              {nav}
            </nav>
          )}
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}

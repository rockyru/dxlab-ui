import type { ReactNode } from "react";

export function DxTopbar({
  leading,
  brand,
  nav,
  actions,
}: {
  leading?: ReactNode;
  brand?: ReactNode;
  nav?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--dx-line,#EDE4DD)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-6">
          {leading}
          {brand}
          {nav && <nav className="hidden items-center gap-5 text-sm text-[var(--dx-muted,#665B54)] md:flex">{nav}</nav>}
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}

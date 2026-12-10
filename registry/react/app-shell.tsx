import type { ReactNode } from "react";

export function DxAppShell({
  header,
  sidebar,
  aside,
  footer,
  children,
}: {
  header?: ReactNode;
  sidebar?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[var(--dx-ink,#211C19)]">
      {header}
      <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-8 px-6 lg:grid-cols-[224px_minmax(0,1fr)_216px]">
        {sidebar && <aside className="py-6 lg:sticky lg:top-20 lg:self-start">{sidebar}</aside>}
        <main className="min-w-0 py-8">{children}</main>
        {aside && <aside className="hidden py-6 xl:block xl:sticky xl:top-20 xl:self-start">{aside}</aside>}
      </div>
      {footer && <footer className="border-t border-[var(--dx-line,#EDE4DD)] px-6 py-5 text-xs text-[var(--dx-muted,#665B54)]">{footer}</footer>}
    </div>
  );
}

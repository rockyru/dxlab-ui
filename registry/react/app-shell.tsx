import type { ReactNode } from "react";

export function DxAppShell({
  surface = "paper",
  contained = false,
  sidebarOpen,
  mainId = "main",
  header,
  sidebar,
  aside,
  footer,
  children,
}: {
  surface?: "paper" | "wash" | "dark";
  contained?: boolean;
  /**
   * Below the lg breakpoint: true shows the sidebar, false hides it (drive it
   * from a menu button). Left unset, the sidebar stays visible above the
   * content, as it did before this prop existed.
   */
  sidebarOpen?: boolean;
  mainId?: string;
  header?: ReactNode;
  sidebar?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      data-dx-surface={surface}
      className={`flex flex-col bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211C19)] transition-colors ${contained ? "min-h-0" : "min-h-screen"}`}
    >
      {!contained && (
        <a
          href={`#${mainId}`}
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[var(--dx-radius-sm,5px)] focus:bg-[var(--dx-inverse-bg,#211C19)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--dx-inverse-ink,#fff)]"
        >
          Skip to content
        </a>
      )}
      {header}
      <div className="mx-auto grid w-[calc(100%-64px)] max-w-[1380px] flex-1 grid-cols-1 gap-8 lg:grid-cols-[224px_minmax(0,1fr)_216px]">
        {sidebar && (
          <aside className={`py-6 lg:sticky lg:top-20 lg:block lg:self-start ${sidebarOpen === false ? "hidden" : "block"}`}>{sidebar}</aside>
        )}
        <main id={mainId} className="min-w-0 py-8">
          {children}
        </main>
        {aside && <aside className="hidden py-6 xl:sticky xl:top-20 xl:block xl:self-start">{aside}</aside>}
      </div>
      {footer && (
        <footer className="border-t border-[var(--dx-accent-soft,#FFE2D2)] bg-[var(--dx-accent-soft,#FFE2D2)] px-6 py-3.5 text-[13px] text-[var(--dx-ink,#211C19)]">
          {footer}
        </footer>
      )}
    </div>
  );
}

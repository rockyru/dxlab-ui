import type { ReactNode } from "react";

export function DxPageLayout({
  width = "default",
  stickyAside = true,
  header,
  aside,
  footer,
  children,
}: {
  width?: "narrow" | "default" | "wide";
  stickyAside?: boolean;
  header?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const maxW = width === "narrow" ? "max-w-[680px]" : width === "wide" ? "max-w-full" : "max-w-[960px]";
  return (
    <div className={`mx-auto flex w-full flex-col gap-6 ${maxW}`}>
      {header}
      <div className={`grid grid-cols-1 items-start gap-6 ${aside ? "md:grid-cols-[minmax(0,1fr)_220px]" : ""}`}>
        <div className="min-w-0">{children}</div>
        {aside && <aside className={stickyAside ? "md:sticky md:top-20" : undefined}>{aside}</aside>}
      </div>
      {footer && <footer className="border-t border-[var(--dx-line,#EDE4DD)] pt-4">{footer}</footer>}
    </div>
  );
}

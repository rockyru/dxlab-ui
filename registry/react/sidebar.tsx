export interface DxSidebarItem {
  key: string;
  label: string;
  to?: string;
  /** @deprecated Use `to`. Still accepted so older callers keep their links. */
  href?: string;
  active?: boolean;
}
export interface DxSidebarGroup {
  title: string;
  count?: number;
  items: DxSidebarItem[];
}

export function DxSidebar({
  groups,
  label,
  onSelect,
}: {
  groups: DxSidebarGroup[];
  label?: string;
  onSelect?: (key: string) => void;
}) {
  const link = (active?: boolean) =>
    `-ml-px flex w-full border-l-2 py-1.5 pl-3.5 text-left text-[13.5px] ${
      active
        ? "border-[var(--dx-accent,#FF5722)] font-semibold text-[var(--dx-accent-ink,#BD380F)]"
        : "border-transparent text-[var(--dx-muted,#665B54)] hover:text-[var(--dx-ink,#211C19)]"
    }`;
  return (
    <nav aria-label={label || "Sidebar"} className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--dx-ink,#211C19)]">
            <span>{group.title}</span>
            {group.count !== undefined && <small className="text-[var(--dx-muted,#665B54)]">{group.count}</small>}
          </div>
          <ul className="border-l border-[var(--dx-line,#EDE4DD)]">
            {group.items.map((item) => (
              <li key={item.key}>
                {(item.to ?? item.href) ? (
                  <a href={item.to ?? item.href} aria-current={item.active ? "page" : undefined} className={link(item.active)}>
                    {item.label}
                  </a>
                ) : (
                  <button type="button" onClick={() => onSelect?.(item.key)} className={link(item.active)}>
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

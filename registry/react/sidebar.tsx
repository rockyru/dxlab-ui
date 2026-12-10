export interface DxSidebarGroup {
  title: string;
  count?: number;
  items: { key: string; label: string; href?: string; active?: boolean }[];
}

export function DxSidebar({ groups, onSelect }: { groups: DxSidebarGroup[]; onSelect?: (key: string) => void }) {
  return (
    <nav className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--dx-ink,#211C19)]">
            <span>{group.title}</span>
            {group.count !== undefined && <span className="text-[var(--dx-muted,#665B54)]">{group.count}</span>}
          </div>
          <ul className="border-l border-[var(--dx-line,#EDE4DD)]">
            {group.items.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => onSelect?.(item.key)}
                  className={`-ml-px flex w-full border-l-2 py-1.5 pl-3.5 text-left text-[13.5px] ${item.active ? "border-[var(--dx-accent,#FF5722)] font-semibold text-[var(--dx-accent-ink,#BD380F)]" : "border-transparent text-[var(--dx-muted,#665B54)] hover:text-[var(--dx-ink,#211C19)]"}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

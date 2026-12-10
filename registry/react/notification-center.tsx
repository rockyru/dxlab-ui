import * as React from "react";

export function DxNotificationCenter({ initial }: { initial: { id: string; title: string; time: string; unread: boolean }[] }) {
  const [items, setItems] = React.useState(initial);
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-white p-4">
      <header className="mb-3 flex items-center justify-between">
        <strong className="text-sm font-semibold text-[var(--dx-ink,#211C19)]">Notifications</strong>
        <button type="button" onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))} className="text-xs font-semibold text-[var(--dx-accent-ink,#BD380F)]">
          Mark all read
        </button>
      </header>
      <div className="flex flex-col gap-2.5 text-xs">
        {items.map((n) => (
          <div key={n.id} className="flex items-center justify-between gap-3">
            <span className="text-[var(--dx-ink,#211C19)]">{n.unread && <b className="mr-1.5 text-[var(--dx-accent,#FF5722)]">●</b>}{n.title}</span>
            <span className="font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{n.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

import * as React from "react";

export function DxCommandPalette({ items, onPick }: { items: { label: string; hint: string; tag?: string }[]; onPick: (label: string) => void }) {
  const [q, setQ] = React.useState("");
  const filtered = items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full max-w-md overflow-hidden rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] shadow-xl">
      <div className="border-b border-[var(--dx-line,#EDE4DD)] px-4 py-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command or search..." className="w-full bg-transparent text-sm outline-none" />
      </div>
      <ul className="max-h-64 overflow-y-auto p-2">
        {filtered.map((it) => (
          <li key={it.label} onClick={() => onPick(it.label)} className="supports-[corner-shape:squircle]:rounded-[calc(8px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs hover:bg-[var(--dx-wash,#FFF9F5)]">
            <span><strong className="font-semibold text-[var(--dx-ink,#211C19)]">{it.label}</strong> <span className="text-[var(--dx-muted,#665B54)]">· {it.hint}</span></span>
            {it.tag && <code className="font-mono text-[10px] text-[var(--dx-accent-ink,#BD380F)]">{it.tag}</code>}
          </li>
        ))}
      </ul>
    </div>
  );
}

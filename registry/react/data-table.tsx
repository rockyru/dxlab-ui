import * as React from "react";

export function DxDataTable({ columns, rows }: { columns: { key: string; label: string; align?: "left" | "right"; sortable?: boolean }[]; rows: Record<string, string | number>[] }) {
  const [sortKey, setSortKey] = React.useState("");
  const [asc, setAsc] = React.useState(true);
  const sorted = React.useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => (asc ? 1 : -1) * String(a[sortKey] ?? "").localeCompare(String(b[sortKey] ?? ""), undefined, { numeric: true }));
  }, [rows, sortKey, asc]);
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] overflow-x-auto rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)]">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="border-b border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-surface-subtle,#FAF8F6)] text-[11px] uppercase text-[var(--dx-muted,#665B54)]">
          <tr>
            {columns.map((c) => (
              <th key={c.key} onClick={() => c.sortable && (setAsc(sortKey === c.key ? !asc : true), setSortKey(c.key))} className={`px-3.5 py-2.5 ${c.sortable ? "cursor-pointer" : ""} ${c.align === "right" ? "text-right" : ""}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--dx-line,#EDE4DD)]">
          {sorted.map((r, i) => (
            <tr key={i} className="hover:bg-[var(--dx-wash,#FFF9F5)]">
              {columns.map((c) => (
                <td key={c.key} className={`px-3.5 py-2.5 ${c.align === "right" ? "text-right font-mono tabular-nums" : ""}`}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

"use client";

import * as React from "react";

export interface DxTableColumn<Row = object> {
  /** Field of the row this column shows (and sorts by). */
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  /** Right-aligned, tabular figures. */
  numeric?: boolean;
  sortable?: boolean;
  /** CSS width, e.g. "120px" or "30%". */
  width?: string;
  /** Turn the raw value into display text. */
  format?: (value: unknown, row: Row) => string;
  /** Render the cell yourself (wins over format). */
  cell?: (row: Row) => React.ReactNode;
}

export type DxTableSort = { key: string; direction: "asc" | "desc" } | null;

export interface DxTableProps<Row extends object>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: DxTableColumn<Row>[];
  rows: Row[];
  /** Field that identifies a row, used as the React key. Falls back to the row index. */
  rowKey?: string;
  /** Names the table for screen readers; shown above it unless hideCaption. */
  caption?: string;
  hideCaption?: boolean;
  /** Shown in place of rows when there are none. */
  empty?: React.ReactNode;
  density?: "default" | "compact";
  /** Scroll inside the table past this height, keeping the header in view. */
  maxHeight?: string;
  sort?: DxTableSort;
  defaultSort?: DxTableSort;
  onSortChange?: (sort: DxTableSort) => void;
  /** Don't reorder rows: you sort them yourself (e.g. on the server) from onSortChange. */
  manualSort?: boolean;
}

/** Empty for display and sorting: null, undefined, "" and NaN. */
function isEmpty(v: unknown) {
  return v == null || v === "" || (typeof v === "number" && Number.isNaN(v));
}

/** Dates and plain decimal strings ("42", "-3.5") compare as numbers, so mixed columns sort consistently.
 * Leading zeros, exponents, hex and "Infinity" stay text, so ids like "007" keep their order. */
function comparable(v: unknown): number | string {
  if (v instanceof Date) return v.getTime();
  if (typeof v === "number") return v;
  const s = String(v);
  return /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(s) ? Number(s) : s;
}

/** Numbers before text; numbers by value, text with numeric-aware collation. */
export function compareTableValues(a: unknown, b: unknown): number {
  const x = comparable(a);
  const y = comparable(b);
  if (typeof x === "number" && typeof y === "number") return x < y ? -1 : x > y ? 1 : 0;
  if (typeof x === "number") return -1;
  if (typeof y === "number") return 1;
  return x.localeCompare(y, undefined, { numeric: true, sensitivity: "base" });
}

/** Stable sort; empty values go last in both directions. */
export function sortTableRows<R extends object>(rows: R[], sort: DxTableSort): R[] {
  if (!sort) return rows;
  const dir = sort.direction === "asc" ? 1 : -1;
  return rows
    .map((row, index) => ({ row, index }))
    .sort((p, q) => {
      const a = (p.row as Record<string, unknown>)[sort.key];
      const b = (q.row as Record<string, unknown>)[sort.key];
      if (isEmpty(a) || isEmpty(b)) {
        if (isEmpty(a) && isEmpty(b)) return p.index - q.index;
        return isEmpty(a) ? 1 : -1;
      }
      return compareTableValues(a, b) * dir || p.index - q.index;
    })
    .map((e) => e.row);
}

const alignClass = { left: "text-left", center: "text-center", right: "text-right" } as const;

export function DxTable<Row extends object>({
  columns,
  rows,
  rowKey = "id",
  caption,
  hideCaption = false,
  empty = "No rows to show.",
  density = "default",
  maxHeight,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  manualSort = false,
  className = "",
  style,
  ...props
}: DxTableProps<Row>) {
  const [inner, setInner] = React.useState<DxTableSort>(defaultSort);
  const sort = sortProp !== undefined ? sortProp : inner;
  const setSort = (next: DxTableSort) => {
    if (sortProp === undefined) setInner(next);
    onSortChange?.(next);
  };

  const shown = React.useMemo(() => (manualSort ? rows : sortTableRows(rows, sort)), [rows, sort, manualSort]);

  /** Unsorted → ascending → descending → unsorted. */
  const toggleSort = (key: string) => {
    if (sort?.key !== key) setSort({ key, direction: "asc" });
    else if (sort.direction === "asc") setSort({ key, direction: "desc" });
    else setSort(null);
  };

  // Only a wrapper that actually scrolls becomes a focusable, named region.
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = React.useState(false);
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () =>
      setScrollable(el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    const table = el.querySelector("table");
    if (table) observer.observe(table);
    return () => observer.disconnect();
  }, []);

  const pad = density === "compact" ? "px-2.5 py-1.5" : "px-3";
  const alignOf = (c: DxTableColumn<Row>) => c.align ?? (c.numeric ? "right" : "left");

  return (
    <div
      {...props}
      ref={wrapRef}
      role={scrollable ? "region" : undefined}
      aria-label={scrollable ? (caption ?? "Table") : undefined}
      tabIndex={scrollable ? 0 : undefined}
      style={{ maxHeight, ...style }}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full overflow-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none ${className}`}
    >
      <table className="w-full border-separate border-spacing-0 text-[13px] text-[var(--dx-ink,#211c19)]">
        {caption ? (
          <caption
            className={
              hideCaption
                ? "sr-only"
                : "px-3 pb-0.5 pt-2.5 text-left text-[12px] font-semibold text-[var(--dx-muted,#665b54)]"
            }
          >
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {columns.map((col) => {
              const active = sort?.key === col.key ? sort.direction : undefined;
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={col.sortable ? (active === "asc" ? "ascending" : active === "desc" ? "descending" : "none") : undefined}
                  style={{ width: col.width }}
                  className={`${pad} ${density === "compact" ? "" : "py-[9px]"} ${alignClass[alignOf(col)]} ${maxHeight ? "sticky top-0 z-[1]" : ""} whitespace-nowrap border-b border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] text-[11.5px] font-semibold tracking-[0.02em] text-[var(--dx-muted,#665b54)]`}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      data-active={active}
                      onClick={() => toggleSort(col.key)}
                      className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group -mx-1.5 -my-[3px] inline-flex cursor-pointer items-center gap-1 rounded-[var(--dx-radius-sm,5px)] border-0 bg-transparent px-1.5 py-[3px] font-[inherit] tracking-[inherit] text-inherit hover:text-[var(--dx-ink,#211c19)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none data-[active]:text-[var(--dx-ink,#211c19)]"
                    >
                      {col.label}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
                        <path d="m7 9 5-5 5 5" className="opacity-40 group-data-[active=asc]:text-[var(--dx-accent-ink,#bd380f)] group-data-[active=asc]:opacity-100 group-data-[active=desc]:opacity-0" />
                        <path d="m7 15 5 5 5-5" className="opacity-40 group-data-[active=asc]:opacity-0 group-data-[active=desc]:text-[var(--dx-accent-ink,#bd380f)] group-data-[active=desc]:opacity-100" />
                      </svg>
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {shown.map((row, i) => {
            // Rows can be any object type (interfaces included); fields are read by key.
            const fields = row as Record<string, unknown>;
            const k = fields[rowKey];
            return (
              <tr key={k == null ? i : String(k)} className="group/row">
                {columns.map((col) => {
                  const value = fields[col.key];
                  const content = col.cell
                    ? col.cell(row)
                    : isEmpty(value)
                      ? "—"
                      : col.format
                        ? col.format(value, row)
                        : String(value);
                  return (
                    <td
                      key={col.key}
                      className={`${pad} ${density === "compact" ? "" : "py-2.5"} ${alignClass[alignOf(col)]} ${col.numeric ? "tabular-nums" : ""} border-b border-[var(--dx-line,#ede4dd)] align-middle group-last/row:border-b-0 group-hover/row:bg-[var(--dx-wash,#fff9f5)]`}
                    >
                      {content}
                    </td>
                  );
                })}
              </tr>
            );
          })}
          {shown.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-7 text-center text-[var(--dx-muted,#665b54)]">
                {empty}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

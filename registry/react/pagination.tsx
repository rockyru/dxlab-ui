import * as React from "react";

export interface DxPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Page numbers shown on each side of the current page. */
  siblings?: number;
  "aria-label"?: string;
  className?: string;
}

type Slot = { kind: "page"; n: number } | { kind: "gap"; key: string };

function buildSlots(page: number, totalPages: number, siblings: number): Slot[] {
  const total = Math.max(1, totalPages);
  const current = Math.min(Math.max(1, page), total);
  const want = new Set<number>([1, total]);
  for (let n = current - siblings; n <= current + siblings; n++) {
    if (n >= 1 && n <= total) want.add(n);
  }
  const sorted = [...want].sort((a, b) => a - b);
  const out: Slot[] = [];
  sorted.forEach((n, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && n - prev === 2) out.push({ kind: "page", n: n - 1 });
    else if (prev !== undefined && n - prev > 2) out.push({ kind: "gap", key: `gap-${n}` });
    out.push({ kind: "page", n });
  });
  return out;
}

const btn =
  "min-w-[30px] cursor-pointer rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-2.5 py-[5px] text-[12.5px] font-semibold text-[var(--dx-ink,#211c19)] transition-[background-color,border-color,color] hover:enabled:border-[var(--dx-accent-secondary,#ff9254)] hover:enabled:bg-[var(--dx-wash,#fff9f5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none";

export function DxPagination({
  page,
  totalPages,
  onPageChange,
  siblings = 1,
  className = "",
  "aria-label": ariaLabel = "Pagination",
}: DxPaginationProps) {
  const go = (n: number) => onPageChange(Math.min(Math.max(1, n), Math.max(1, totalPages)));
  return (
    <nav aria-label={ariaLabel} className={`inline-flex items-center gap-[5px] ${className}`}>
      <button type="button" className={btn} disabled={page <= 1} aria-label="Previous page" onClick={() => go(page - 1)}>
        Previous
      </button>
      {buildSlots(page, totalPages, siblings).map((s) =>
        s.kind === "page" ? (
          <button
            key={s.n}
            type="button"
            aria-label={`Page ${s.n}`}
            aria-current={s.n === page ? "page" : undefined}
            onClick={() => go(s.n)}
            className={`${btn} tabular-nums ${
              s.n === page
                ? "!border-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] !bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] !text-[var(--dx-on-accent,#fff)]"
                : ""
            }`}
          >
            {s.n}
          </button>
        ) : (
          <span key={s.key} aria-hidden="true" className="px-0.5 text-[var(--dx-muted,#665b54)]">
            …
          </span>
        ),
      )}
      <button type="button" className={btn} disabled={page >= totalPages} aria-label="Next page" onClick={() => go(page + 1)}>
        Next
      </button>
    </nav>
  );
}

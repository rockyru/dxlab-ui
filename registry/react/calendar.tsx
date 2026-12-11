"use client";

import * as React from "react";

export interface DxCalendarProps {
  /** ISO date string (YYYY-MM-DD) or null. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Earliest selectable date, YYYY-MM-DD. */
  min?: string;
  /** Latest selectable date, YYYY-MM-DD. */
  max?: string;
  /** Return true to make a day unselectable. Receives an ISO date, YYYY-MM-DD. */
  disabledDates?: (iso: string) => boolean;
  /** First day of the week: 0 = Sunday, 1 = Monday. */
  weekStartsOn?: 0 | 1;
  locale?: string;
  /** Show days from the neighbouring months in the first and last weeks. */
  showOutsideDays?: boolean;
  /** Show one month, or two side by side. */
  numberOfMonths?: 1 | 2;
  className?: string;
  "aria-label"?: string;
}

// Dates are handled as local calendar days (no time component) via ISO strings.
function parseIso(iso?: string | null): Date | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

function toIso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function addMonths(d: Date, n: number) {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
}

function sameDay(a: Date | null, b: Date | null) {
  return !!a && !!b && toIso(a) === toIso(b);
}

function clamp(d: Date, min: Date | null, max: Date | null) {
  if (min && d < min) return min;
  if (max && d > max) return max;
  return d;
}

export function DxCalendar({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  min,
  max,
  disabledDates,
  weekStartsOn = 0,
  locale = "en-US",
  showOutsideDays = true,
  numberOfMonths = 1,
  className = "",
  "aria-label": ariaLabel,
}: DxCalendarProps) {
  const headingId = React.useId();
  const [uncontrolled, setUncontrolled] = React.useState<string | null>(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;

  const selected = parseIso(value);
  const minDate = parseIso(min);
  const maxDate = parseIso(max);
  const [focused, setFocused] = React.useState<Date>(() => {
    const now = new Date();
    return clamp(selected ?? new Date(now.getFullYear(), now.getMonth(), now.getDate()), minDate, maxDate);
  });
  const gridRef = React.useRef<HTMLDivElement>(null);
  const moveFocus = React.useRef(false);

  // Follow a value set from outside (e.g. a "jump to" button) to its month.
  React.useEffect(() => {
    const d = parseIso(value);
    if (d) setFocused((f) => (sameDay(f, d) ? f : d));
  }, [value]);

  // "Today" is read after mount, so server and client render the same markup.
  const [todayDate, setTodayDate] = React.useState<Date | null>(null);
  React.useEffect(() => setTodayDate(new Date()), []);

  const isDisabledDay = (d: Date) =>
    (!!minDate && d < minDate) || (!!maxDate && d > maxDate) || !!disabledDates?.(toIso(d));

  function commit(iso: string) {
    if (valueProp === undefined) setUncontrolled(iso);
    onValueChange?.(iso);
  }

  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }, [focused]);

  // The first visible month. It follows the focused day so keyboard moves
  // never land on a month that is off screen.
  const [view, setView] = React.useState(() => new Date(focused.getFullYear(), focused.getMonth(), 1));
  const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();
  const viewIndex = monthIndex(view);
  if (monthIndex(focused) < viewIndex || monthIndex(focused) > viewIndex + numberOfMonths - 1) {
    const lead = monthIndex(focused) < viewIndex ? 0 : numberOfMonths - 1;
    setView(new Date(focused.getFullYear(), focused.getMonth() - lead, 1));
  }

  const months = Array.from({ length: numberOfMonths }, (_, n) => {
    const first = new Date(view.getFullYear(), view.getMonth() + n, 1);
    const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
    return {
      first,
      month: first.getMonth(),
      weeks: Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i))),
    };
  });
  const year = view.getFullYear();
  const month = view.getMonth();
  const last = months[months.length - 1]!.first;

  const monthFormat = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const monthLabel = numberOfMonths > 1 ? `${monthFormat.format(view)} – ${monthFormat.format(last)}` : monthFormat.format(view);
  const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full" });

  const prevDisabled = !!minDate && new Date(year, month, 0) < minDate;
  const nextDisabled = !!maxDate && new Date(last.getFullYear(), last.getMonth() + 1, 1) > maxDate;

  function goTo(d: Date) {
    moveFocus.current = true;
    setFocused(d);
  }

  function onGridKeyDown(e: React.KeyboardEvent) {
    const offset = (focused.getDay() - weekStartsOn + 7) % 7;
    let next: Date;
    switch (e.key) {
      case "ArrowLeft":
        next = addDays(focused, -1);
        break;
      case "ArrowRight":
        next = addDays(focused, 1);
        break;
      case "ArrowUp":
        next = addDays(focused, -7);
        break;
      case "ArrowDown":
        next = addDays(focused, 7);
        break;
      case "PageUp":
        next = addMonths(focused, e.shiftKey ? -12 : -1);
        break;
      case "PageDown":
        next = addMonths(focused, e.shiftKey ? 12 : 1);
        break;
      case "Home":
        next = addDays(focused, -offset);
        break;
      case "End":
        next = addDays(focused, 6 - offset);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!isDisabledDay(focused)) commit(toIso(focused));
        return;
      default:
        return;
    }
    e.preventDefault();
    goTo(clamp(next, minDate, maxDate));
  }

  const navClass =
    "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--dx-radius-sm,5px)] text-[var(--dx-muted,#665b54)] outline-none hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div
      aria-label={ariaLabel}
      className={`dx-calendar supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-block min-w-[272px] rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-2.5 text-[var(--dx-ink,#211c19)] ${className}`}
    >
      <div className="mb-1.5 flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={prevDisabled} onClick={() => {
            setView(addMonths(view, -1));
            setFocused(clamp(addMonths(focused, -1), minDate, maxDate));
          }} className={navClass}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span id={headingId} aria-live="polite" className="text-[13px] font-semibold">
          {monthLabel}
        </span>
        <button type="button" aria-label="Next month" disabled={nextDisabled} onClick={() => {
            setView(addMonths(view, 1));
            setFocused(clamp(addMonths(focused, 1), minDate, maxDate));
          }} className={navClass}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div ref={gridRef} className={numberOfMonths > 1 ? "flex gap-4" : undefined}>
        {months.map(({ first, month: shown, weeks }) => (
          <div
            key={toIso(first)}
            role="grid"
            aria-labelledby={numberOfMonths > 1 ? undefined : headingId}
            aria-label={numberOfMonths > 1 ? monthFormat.format(first) : undefined}
            onKeyDown={onGridKeyDown}
            className={numberOfMonths > 1 ? "min-w-[252px]" : undefined}
          >
            <div role="row" className="grid grid-cols-7">
              {weeks[0]!.map((d) => (
                <span
                  key={d.getDay()}
                  role="columnheader"
                  aria-label={weekdayLong.format(d)}
                  className="py-1 text-center text-[11px] font-semibold text-[var(--dx-muted,#665b54)]"
                >
                  {weekdayShort.format(d)}
                </span>
              ))}
            </div>
            {weeks.map((week, w) => (
              <div key={w} role="row" className="grid grid-cols-7">
                {week.map((d) => {
                  const outside = d.getMonth() !== shown;
                  const isSelected = sameDay(d, selected);
                  const isToday = sameDay(d, todayDate);
                  const off = isDisabledDay(d);
                  if (outside && (!showOutsideDays || numberOfMonths > 1)) {
                    return <span key={toIso(d)} role="gridcell" aria-hidden="true" className="p-px" />;
                  }
                  return (
                    <span key={toIso(d)} role="gridcell" aria-selected={isSelected} className="p-px">
                      <button
                        type="button"
                        tabIndex={sameDay(d, focused) ? 0 : -1}
                        aria-label={fullDate.format(d)}
                        aria-current={isToday ? "date" : undefined}
                        aria-disabled={off || undefined}
                        data-selected={isSelected ? "" : undefined}
                        data-today={isToday ? "" : undefined}
                        data-outside-view={outside ? "" : undefined}
                        onClick={() => {
                          if (off) return;
                          setFocused(d);
                          commit(toIso(d));
                        }}
                        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex h-8 w-full cursor-pointer select-none items-center justify-center rounded-[var(--dx-radius-sm,5px)] text-[12.5px] tabular-nums text-[var(--dx-ink,#211c19)] outline-none transition-colors hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:shadow-[0_0_0_2px_var(--dx-accent,#ff5722)] data-[today]:font-bold data-[today]:text-[var(--dx-accent-ink,#bd380f)] data-[outside-view]:text-[var(--dx-muted,#665b54)] data-[selected]:bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] data-[selected]:font-semibold data-[selected]:text-[var(--dx-on-accent,#fff)] aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-35 aria-disabled:hover:bg-transparent motion-reduce:transition-none"
                      >
                        {d.getDate()}
                      </button>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

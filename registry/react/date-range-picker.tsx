"use client";

import * as React from "react";
import { Popover } from "radix-ui";

export interface DxDateRange {
  /** ISO date, YYYY-MM-DD. */
  start: string;
  /** ISO date, YYYY-MM-DD. Same as start for a single day. */
  end: string;
}

export interface DxDateRangePreset {
  label: string;
  /** A fixed range, or a function so relative presets ("Last 7 days") follow today. */
  range: DxDateRange | (() => DxDateRange);
}

export interface DxDateRangePickerProps {
  value?: DxDateRange | null;
  defaultValue?: DxDateRange | null;
  /** Called on Apply. */
  onValueChange?: (value: DxDateRange) => void;
  /** Also called on Apply, mirroring the Vue `apply` event. */
  onApply?: (value: DxDateRange) => void;
  label?: string;
  placeholder?: string;
  /** Earliest selectable date, YYYY-MM-DD. */
  min?: string;
  /** Latest selectable date, YYYY-MM-DD. */
  max?: string;
  /** Shortcuts down the side. Defaults to defaultDateRangePresets(); pass [] to hide them. */
  presets?: DxDateRangePreset[];
  /** Months shown side by side (one on screens up to 600px wide). */
  numberOfMonths?: number;
  disabled?: boolean;
  locale?: string;
  id?: string;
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

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function addMonths(d: Date, n: number) {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
}

function firstOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function monthIndex(d: Date) {
  return d.getFullYear() * 12 + d.getMonth();
}

function sameDay(a: Date | null, b: Date | null) {
  return !!a && !!b && toIso(a) === toIso(b);
}

function clamp(d: Date, min: Date | null, max: Date | null) {
  if (min && d < min) return min;
  if (max && d > max) return max;
  return d;
}

// CLDR first day of the week, for browsers without Intl.Locale weekInfo.
const SUNDAY_FIRST = new Set("AG AS BD BR BS BT BW BZ CA CN CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW".split(" "));
const SATURDAY_FIRST = new Set("AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY".split(" "));

/** 0 = Sunday … 6 = Saturday, from the locale (as Reka does in the Vue version). */
function weekStartFor(locale: string): number {
  try {
    const loc = new Intl.Locale(locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const info = loc.getWeekInfo?.() ?? loc.weekInfo;
    if (info?.firstDay) return info.firstDay % 7;
    const region = loc.maximize().region ?? "US";
    return SUNDAY_FIRST.has(region) ? 0 : SATURDAY_FIRST.has(region) ? 6 : 1;
  } catch {
    return 0;
  }
}

/** Puts start before end; custom presets may list them the wrong way round. */
function ordered(range: DxDateRange): DxDateRange {
  return range.start <= range.end ? range : { start: range.end, end: range.start };
}

/** Today, Yesterday, Last 7/14/30/90 days, This month, Last month, Year to date. */
export function defaultDateRangePresets(): DxDateRangePreset[] {
  const relative = (fn: (t: Date) => [Date, Date]) => () => {
    const [a, b] = fn(startOfDay(new Date()));
    return { start: toIso(a), end: toIso(b) };
  };
  const lastDays = (n: number) => relative((t) => [addDays(t, -(n - 1)), t]);
  return [
    { label: "Today", range: relative((t) => [t, t]) },
    { label: "Yesterday", range: relative((t) => [addDays(t, -1), addDays(t, -1)]) },
    { label: "Last 7 days", range: lastDays(7) },
    { label: "Last 14 days", range: lastDays(14) },
    { label: "Last 30 days", range: lastDays(30) },
    { label: "Last 90 days", range: lastDays(90) },
    { label: "This month", range: relative((t) => [firstOfMonth(t), t]) },
    {
      label: "Last month",
      range: relative((t) => [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)]),
    },
    { label: "Year to date", range: relative((t) => [new Date(t.getFullYear(), 0, 1), t]) },
  ];
}

const navClass =
  "inline-flex size-7 flex-none cursor-pointer items-center justify-center rounded-[var(--dx-radius-sm,5px)] text-[var(--dx-muted,#665b54)] outline-none hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";
const btnClass =
  "cursor-pointer rounded-[var(--dx-radius-sm,5px)] border px-3 py-1.5 text-[12.5px] font-semibold outline-none focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed disabled:opacity-50";

export function DxDateRangePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  onApply,
  label,
  placeholder = "Pick a date range",
  min,
  max,
  presets,
  numberOfMonths = 2,
  disabled,
  locale = "en-US",
  id,
  className = "",
  "aria-label": ariaLabel,
}: DxDateRangePickerProps) {
  const autoId = React.useId();
  const triggerId = id ?? autoId;
  const [uncontrolled, setUncontrolled] = React.useState<DxDateRange | null>(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;
  const [open, setOpen] = React.useState(false);

  const minDate = parseIso(min);
  const maxDate = parseIso(max);
  // Phones get one month, so the picked range is in view without scrolling.
  const [narrow, setNarrow] = React.useState(false);
  const months = narrow ? 1 : Math.max(1, numberOfMonths);
  const weekStart = React.useMemo(() => weekStartFor(locale), [locale]);
  // Built once per locale, not on every hover re-render.
  const { medium, monthFmt, weekdayShort, weekdayLong, fullDate } = React.useMemo(
    () => ({
      medium: new Intl.DateTimeFormat(locale, { dateStyle: "medium" }),
      monthFmt: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      weekdayShort: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: "long" }),
      fullDate: new Intl.DateTimeFormat(locale, { dateStyle: "full" }),
    }),
    [locale],
  );
  /** Days since the start of the week (0 … 6). */
  const weekOffset = (d: Date) => (d.getDay() - weekStart + 7) % 7;

  // Draft range, only committed on Apply.
  const [start, setStart] = React.useState<Date | null>(null);
  const [end, setEnd] = React.useState<Date | null>(null);
  const [hover, setHover] = React.useState<Date | null>(null);
  const [focused, setFocused] = React.useState<Date>(() => startOfDay(new Date()));
  const [view, setView] = React.useState<Date>(() => firstOfMonth(new Date()));
  const [presetList, setPresetList] = React.useState<{ label: string; range: DxDateRange }[]>([]);
  const gridsRef = React.useRef<HTMLDivElement>(null);
  const moveFocus = React.useRef(false);

  const isDisabledDay = (d: Date) => (!!minDate && d < minDate) || (!!maxDate && d > maxDate);

  /** Show `last` in the right-most month. */
  function showEnding(last: Date, shown = months) {
    setView(firstOfMonth(addMonths(firstOfMonth(last), -(shown - 1))));
  }

  function handleOpenChange(next: boolean) {
    if (next) {
      // Resolved on open, so relative presets use the current day.
      setPresetList(
        (presets ?? defaultDateRangePresets()).map((p) => ({
          label: p.label,
          range: ordered(typeof p.range === "function" ? p.range() : p.range),
        })),
      );
      const s = parseIso(value?.start);
      const e = parseIso(value?.end);
      setStart(s);
      setEnd(e);
      setHover(null);
      const isNarrow = window.matchMedia("(max-width: 600px)").matches;
      setNarrow(isNarrow);
      const anchor = clamp(e ?? startOfDay(new Date()), minDate, maxDate);
      setFocused(anchor);
      showEnding(anchor, isNarrow ? 1 : Math.max(1, numberOfMonths));
    }
    setOpen(next);
  }

  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridsRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }, [focused, view]);

  const visible = (d: Date) => monthIndex(d) >= monthIndex(view) && monthIndex(d) < monthIndex(view) + months;

  function goTo(d: Date) {
    const next = clamp(d, minDate, maxDate);
    // Clamped to the same day at min/max: nothing changes, so don't arm a focus move.
    if (sameDay(next, focused)) return;
    if (monthIndex(next) < monthIndex(view)) setView(firstOfMonth(next));
    else if (monthIndex(next) >= monthIndex(view) + months) showEnding(next);
    moveFocus.current = true;
    setFocused(next);
  }

  function shiftView(n: number) {
    setView(addMonths(view, n));
    setFocused(clamp(addMonths(focused, n), minDate, maxDate));
  }

  /** First pick sets the start; the second sets the end (swapping if it's earlier). */
  function pick(d: Date) {
    if (isDisabledDay(d)) return;
    setFocused(d);
    if (!start || end) {
      setStart(d);
      setEnd(null);
    } else if (d < start) {
      setEnd(start);
      setStart(d);
    } else {
      setEnd(d);
    }
    setHover(null);
  }

  function pickPreset(range: DxDateRange) {
    const s = parseIso(range.start);
    const e = parseIso(range.end);
    if (!s || !e) return;
    setStart(s);
    setEnd(e);
    setFocused(e);
    showEnding(e);
  }

  function apply() {
    if (!start || !end) return;
    const range = { start: toIso(start), end: toIso(end) };
    if (valueProp === undefined) setUncontrolled(range);
    onValueChange?.(range);
    onApply?.(range);
    setOpen(false);
  }

  function onGridKeyDown(e: React.KeyboardEvent) {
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
        next = addDays(focused, -weekOffset(focused));
        break;
      case "End":
        next = addDays(focused, 6 - weekOffset(focused));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(focused);
        return;
      default:
        return;
    }
    e.preventDefault();
    goTo(next);
  }


  const committedStart = parseIso(value?.start);
  const committedEnd = parseIso(value?.end);
  const display = committedStart && committedEnd ? medium.formatRange(committedStart, committedEnd) : "";

  // While only the start is picked, preview up to the hovered or focused day.
  const previewTo = start && !end ? (hover ?? focused) : null;
  const other = end ?? previewTo;
  const [lo, hi] = start && other ? (start <= other ? [start, other] : [other, start]) : [start, start];

  const summary =
    start && end
      ? (() => {
          const days = Math.round((startOfDay(end).getTime() - startOfDay(start).getTime()) / 86_400_000) + 1;
          return `${medium.formatRange(start, end)} · ${days} ${days === 1 ? "day" : "days"}`;
        })()
      : start
        ? "Pick an end date"
        : "Pick a start date";

  const prevDisabled = !!minDate && new Date(view.getFullYear(), view.getMonth(), 0) < minDate;
  const lastShown = addMonths(view, months - 1);
  const nextDisabled = !!maxDate && new Date(lastShown.getFullYear(), lastShown.getMonth() + 1, 1) > maxDate;
  const today = startOfDay(new Date());

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full flex-col gap-1.5 data-[disabled]:opacity-55 ${className}`}
    >
      {label ? (
        <span id={`${triggerId}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </span>
      ) : null}
      <Popover.Root open={open} onOpenChange={handleOpenChange}>
        <Popover.Trigger
          id={triggerId}
          disabled={disabled}
          data-placeholder={display ? undefined : ""}
          aria-labelledby={label ? `${triggerId}-label ${triggerId}` : undefined}
          aria-label={label ? undefined : ariaLabel}
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full cursor-pointer items-center gap-2 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] px-[11px] py-2 text-left text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed data-[placeholder]:text-[var(--dx-muted,#665b54)] data-[state=open]:border-[var(--dx-accent,#ff5722)] data-[state=open]:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="shrink-0 text-[var(--dx-muted,#665b54)]">
            <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="truncate tabular-nums">{display || placeholder}</span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            side="bottom"
            align="start"
            sideOffset={6}
            collisionPadding={8}
            aria-labelledby={label ? `${triggerId}-label` : undefined}
            aria-label={label ? undefined : (ariaLabel ?? "Choose dates")}
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              gridsRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
            }}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[calc(100vh-16px)] max-w-[calc(100vw-16px)] origin-[var(--radix-popover-content-transform-origin)] overflow-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] shadow-[0_12px_32px_-12px_rgba(33,28,25,0.22),0_2px_6px_rgba(33,28,25,0.06)] outline-none transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:-translate-y-1 starting:scale-[0.98] starting:opacity-0 motion-reduce:transition-none"
          >
            <div className="flex max-[600px]:flex-col">
              {presetList.length ? (
                <div
                  role="group"
                  aria-label="Presets"
                  className="flex w-[136px] flex-none flex-col gap-0.5 border-r border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-2 py-2.5 max-[600px]:w-auto max-[600px]:flex-row max-[600px]:overflow-x-auto max-[600px]:border-b max-[600px]:border-r-0"
                >
                  {presetList.map((p) => {
                    const s = parseIso(p.range.start);
                    const e = parseIso(p.range.end);
                    const off = !s || !e || (!!minDate && s < minDate) || (!!maxDate && e > maxDate);
                    const active = sameDay(s, start) && sameDay(e, end);
                    return (
                      <button
                        key={p.label}
                        type="button"
                        disabled={off}
                        aria-pressed={active}
                        onClick={() => pickPreset(p.range)}
                        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] cursor-pointer whitespace-nowrap rounded-[var(--dx-radius-sm,5px)] border-0 bg-transparent px-[9px] py-1.5 text-left text-[12.5px] font-medium text-[var(--dx-ink,#211c19)] outline-none transition-colors hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-45 aria-pressed:bg-[var(--dx-accent-soft,#ffe2d2)] aria-pressed:font-semibold aria-pressed:text-[var(--dx-accent-ink,#bd380f)] motion-reduce:transition-none"
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}
              <div className="flex min-w-0 flex-col">
                <div ref={gridsRef} className="flex flex-wrap gap-[18px] px-3 pb-1.5 pt-2.5">
                  {Array.from({ length: months }, (_, mi) => {
                    const first = addMonths(view, mi);
                    const gridStart = addDays(first, -weekOffset(first));
                    const weeks = Array.from({ length: 6 }, (_, w) =>
                      Array.from({ length: 7 }, (_, i) => addDays(gridStart, w * 7 + i)),
                    );
                    const headingId = `${triggerId}-m${mi}`;
                    return (
                      <div key={toIso(first)} className="w-[238px] max-[600px]:w-[min(238px,calc(100vw-50px))]">
                        <div className="mb-1.5 flex items-center justify-between">
                          {mi === 0 ? (
                            <button type="button" aria-label="Previous month" disabled={prevDisabled} onClick={() => shiftView(-1)} className={navClass}>
                              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                                <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                          ) : (
                            <span className="size-7 flex-none" />
                          )}
                          <span id={headingId} aria-live="polite" className="text-[13px] font-semibold">
                            {monthFmt.format(first)}
                          </span>
                          {mi === months - 1 ? (
                            <button type="button" aria-label="Next month" disabled={nextDisabled} onClick={() => shiftView(1)} className={navClass}>
                              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                                <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                          ) : (
                            <span className="size-7 flex-none" />
                          )}
                        </div>
                        {/* Keys are handled on the grids only, so Enter on the month buttons still clicks them. */}
                        <div role="grid" aria-labelledby={headingId} onKeyDown={onGridKeyDown} onMouseLeave={() => setHover(null)}>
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
                                // Neighbouring months' days would repeat across grids: leave them blank.
                                if (d.getMonth() !== first.getMonth()) {
                                  return <span key={toIso(d)} role="gridcell" className="py-px" />;
                                }
                                const off = isDisabledDay(d);
                                const isStart = sameDay(d, lo);
                                const isEnd = sameDay(d, hi);
                                const inRange = !!lo && !!hi && d >= lo && d <= hi;
                                const isToday = sameDay(d, today);
                                const tabbable = visible(focused) ? sameDay(d, focused) : sameDay(d, view);
                                const tone =
                                  isStart || isEnd
                                    ? `bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] font-semibold text-[var(--dx-on-accent,#fff)] ${isStart && isEnd ? "rounded-[var(--dx-radius-sm,5px)]" : isStart ? "rounded-l-[var(--dx-radius-sm,5px)]" : "rounded-r-[var(--dx-radius-sm,5px)]"}`
                                    : inRange
                                      ? "bg-[var(--dx-accent-soft,#ffe2d2)] text-[var(--dx-accent-ink,#bd380f)]"
                                      : `rounded-[var(--dx-radius-sm,5px)] hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] ${isToday ? "font-bold text-[var(--dx-accent-ink,#bd380f)]" : "text-[var(--dx-ink,#211c19)]"}`;
                                return (
                                  <span key={toIso(d)} role="gridcell" aria-selected={inRange} className="py-px">
                                    <button
                                      type="button"
                                      tabIndex={tabbable ? 0 : -1}
                                      aria-label={fullDate.format(d)}
                                      aria-current={isToday ? "date" : undefined}
                                      aria-disabled={off || undefined}
                                      data-range-start={isStart ? "" : undefined}
                                      data-range-end={isEnd ? "" : undefined}
                                      onClick={() => pick(d)}
                                      onMouseEnter={() => setHover(off ? null : d)}
                                      className={`flex h-8 w-full cursor-pointer select-none items-center justify-center text-[12.5px] tabular-nums outline-none transition-colors focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent,#ff5722)] aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-35 motion-reduce:transition-none ${tone}`}
                                    >
                                      {d.getDate()}
                                    </button>
                                  </span>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--dx-line,#ede4dd)] px-3 py-2.5">
                  <span aria-live="polite" className="text-[12px] tabular-nums text-[var(--dx-muted,#665b54)]">
                    {summary}
                  </span>
                  <div className="ml-auto flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className={`${btnClass} border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] hover:border-[var(--dx-accent-secondary,#ff9254)]`}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={!start || !end}
                      onClick={apply}
                      className={`${btnClass} border-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] text-[var(--dx-on-accent,#fff)] enabled:hover:border-[color-mix(in_oklab,var(--dx-accent-fill,var(--dx-accent,#c43c0e)),black_12%)] enabled:hover:bg-[color-mix(in_oklab,var(--dx-accent-fill,var(--dx-accent,#c43c0e)),black_12%)]`}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

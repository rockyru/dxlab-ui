"use client";

import * as React from "react";
import { Popover } from "radix-ui";

export interface DxDatePreset {
  label: string;
  /** ISO date, YYYY-MM-DD. */
  value: string;
}

export interface DxDatePickerProps {
  /** ISO date string (YYYY-MM-DD) or null. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  label?: string;
  placeholder?: string;
  /** Earliest selectable date, YYYY-MM-DD. */
  min?: string;
  /** Latest selectable date, YYYY-MM-DD. */
  max?: string;
  presets?: DxDatePreset[];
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

export function DxDatePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  label,
  placeholder = "Pick a date",
  min,
  max,
  presets = [],
  disabled,
  locale = "en-US",
  id,
  className = "",
  "aria-label": ariaLabel,
}: DxDatePickerProps) {
  const autoId = React.useId();
  const triggerId = id ?? autoId;
  const [uncontrolled, setUncontrolled] = React.useState<string | null>(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;
  const [open, setOpen] = React.useState(false);

  const selected = parseIso(value);
  const minDate = parseIso(min);
  const maxDate = parseIso(max);
  const [focused, setFocused] = React.useState<Date>(() => clamp(selected ?? new Date(), minDate, maxDate));
  const gridRef = React.useRef<HTMLDivElement>(null);
  const moveFocus = React.useRef(false);

  const isDisabledDay = (d: Date) => (!!minDate && d < minDate) || (!!maxDate && d > maxDate);

  function commit(iso: string) {
    if (valueProp === undefined) setUncontrolled(iso);
    onValueChange?.(iso);
    setOpen(false);
  }

  function handleOpenChange(next: boolean) {
    if (next) {
      const today = new Date();
      setFocused(clamp(selected ?? new Date(today.getFullYear(), today.getMonth(), today.getDate()), minDate, maxDate));
    }
    setOpen(next);
  }

  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
  }, [focused]);

  const year = focused.getFullYear();
  const month = focused.getMonth();
  const first = new Date(year, month, 1);
  const start = addDays(first, -first.getDay());
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));

  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(first);
  const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const display = selected ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(selected) : "";

  const prevDisabled = !!minDate && new Date(year, month, 0) < minDate;
  const nextDisabled = !!maxDate && new Date(year, month + 1, 1) > maxDate;

  function goTo(d: Date) {
    moveFocus.current = true;
    setFocused(d);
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
        next = addDays(focused, -focused.getDay());
        break;
      case "End":
        next = addDays(focused, 6 - focused.getDay());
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
    "inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--dx-radius-sm,5px)] text-[var(--dx-muted,#665b54)] outline-none hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`dx-date-picker flex w-full flex-col gap-1.5 data-[disabled]:opacity-55 ${className}`}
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
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full cursor-pointer items-center gap-2 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] px-[11px] py-2 text-left text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed disabled:hover:border-[var(--dx-border-strong,#d9ccc3)] data-[placeholder]:text-[var(--dx-muted,#665b54)] data-[state=open]:border-[var(--dx-accent,#ff5722)] data-[state=open]:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none"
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
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
            }}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] w-[272px] origin-[var(--radix-popover-content-transform-origin)] rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-2.5 text-[var(--dx-ink,#211c19)] shadow-[0_12px_32px_-12px_rgba(33,28,25,0.22),0_2px_6px_rgba(33,28,25,0.06)] outline-none transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 starting:-translate-y-1 motion-reduce:transition-none"
          >
            {presets.length ? (
              <div className="mb-2.5 flex flex-wrap gap-1.5 border-b border-[var(--dx-line,#ede4dd)] pb-2.5">
                {presets.map((p) => {
                  const d = parseIso(p.value);
                  const off = !d || isDisabledDay(d);
                  return (
                    <button
                      key={p.label}
                      type="button"
                      disabled={off}
                      aria-pressed={value === p.value}
                      onClick={() => commit(p.value)}
                      className="cursor-pointer rounded-full border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-[9px] py-1 text-xs font-semibold text-[var(--dx-ink,#211c19)] outline-none transition-colors hover:border-[var(--dx-accent,#ff5722)] hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] disabled:cursor-not-allowed disabled:opacity-45 aria-pressed:border-[var(--dx-accent,#ff5722)] aria-pressed:bg-[var(--dx-wash,#fff9f5)] aria-pressed:text-[var(--dx-accent-ink,#bd380f)] motion-reduce:transition-none"
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
            <div className="mb-1.5 flex items-center justify-between">
              <button type="button" aria-label="Previous month" disabled={prevDisabled} onClick={() => goTo(clamp(addMonths(focused, -1), minDate, maxDate))} className={navClass}>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span id={`${triggerId}-month`} aria-live="polite" className="text-[13px] font-semibold">
                {monthLabel}
              </span>
              <button type="button" aria-label="Next month" disabled={nextDisabled} onClick={() => goTo(clamp(addMonths(focused, 1), minDate, maxDate))} className={navClass}>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div ref={gridRef} role="grid" aria-labelledby={`${triggerId}-month`} onKeyDown={onGridKeyDown}>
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
                    const outside = d.getMonth() !== month;
                    const isSelected = sameDay(d, selected);
                    const isToday = sameDay(d, new Date());
                    const off = isDisabledDay(d);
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
                          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex h-8 w-full cursor-pointer select-none items-center justify-center rounded-[var(--dx-radius-sm,5px)] text-[12.5px] tabular-nums text-[var(--dx-ink,#211c19)] outline-none transition-colors hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:shadow-[0_0_0_2px_var(--dx-accent,#ff5722)] data-[today]:font-bold data-[today]:text-[var(--dx-accent-ink,#bd380f)] data-[outside-view]:opacity-50 data-[outside-view]:text-[var(--dx-muted,#665b54)] data-[selected]:bg-[var(--dx-accent-fill,var(--dx-accent,#c43c0e))] data-[selected]:font-semibold data-[selected]:text-[var(--dx-on-accent,#fff)] aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-35 aria-disabled:hover:bg-transparent motion-reduce:transition-none"
                        >
                          {d.getDate()}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

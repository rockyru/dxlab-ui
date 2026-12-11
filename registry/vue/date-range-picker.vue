<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, useId, watch } from "vue";
import {
  type DateRange,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
  RangeCalendarCell,
  RangeCalendarCellTrigger,
  RangeCalendarGrid,
  RangeCalendarGridBody,
  RangeCalendarGridHead,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarNext,
  RangeCalendarPrev,
  RangeCalendarRoot,
} from "reka-ui";
import {
  type DateValue,
  DateFormatter,
  endOfMonth,
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfYear,
  today,
} from "@internationalized/date";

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

const props = withDefaults(
  defineProps<{
    label?: string;
    placeholder?: string;
    /** Earliest selectable date, YYYY-MM-DD. */
    min?: string;
    /** Latest selectable date, YYYY-MM-DD. */
    max?: string;
    /** Shortcuts down the side. Defaults to Today … Year to date; pass [] to hide them. */
    presets?: DxDateRangePreset[];
    /** Months shown side by side (one on screens up to 600px wide). */
    numberOfMonths?: number;
    disabled?: boolean;
    locale?: string;
    ariaLabel?: string;
  }>(),
  {
    label: undefined,
    placeholder: "Pick a date range",
    min: undefined,
    max: undefined,
    presets: undefined,
    numberOfMonths: 2,
    locale: "en-US",
    ariaLabel: undefined,
  },
);

const model = defineModel<DxDateRange | null>({ default: null });
const emit = defineEmits<{ apply: [range: DxDateRange] }>();

const id = useId();
const tz = getLocalTimeZone();
const open = ref(false);

function toDate(iso?: string | null): DateValue | undefined {
  if (!iso) return undefined;
  try {
    return parseDate(iso);
  } catch {
    return undefined;
  }
}

function builtInPresets(): DxDateRangePreset[] {
  const t = today(tz);
  const r = (a: DateValue, b: DateValue): DxDateRange => ({ start: a.toString(), end: b.toString() });
  const lastDays = (n: number) => r(t.subtract({ days: n - 1 }), t);
  const prev = t.subtract({ months: 1 });
  return [
    { label: "Today", range: r(t, t) },
    { label: "Yesterday", range: r(t.subtract({ days: 1 }), t.subtract({ days: 1 })) },
    { label: "Last 7 days", range: lastDays(7) },
    { label: "Last 14 days", range: lastDays(14) },
    { label: "Last 30 days", range: lastDays(30) },
    { label: "Last 90 days", range: lastDays(90) },
    { label: "This month", range: r(startOfMonth(t), t) },
    { label: "Last month", range: r(startOfMonth(prev), endOfMonth(prev)) },
    { label: "Year to date", range: r(startOfYear(t), t) },
  ];
}

/** Puts start before end; custom presets may list them the wrong way round. */
function ordered(range: DxDateRange): DxDateRange {
  return range.start <= range.end ? range : { start: range.end, end: range.start };
}

// Resolved when the popover opens, so relative presets use the current day.
const presetList = shallowRef<{ label: string; range: DxDateRange }[]>([]);
function resolvePresets() {
  presetList.value = (props.presets ?? builtInPresets()).map((p) => ({
    label: p.label,
    range: ordered(typeof p.range === "function" ? p.range() : p.range),
  }));
}

const minValue = computed(() => toDate(props.min));
const maxValue = computed(() => toDate(props.max));

/** The range being edited; only written to v-model on Apply. */
const draft = shallowRef<DateRange>({ start: undefined, end: undefined });
// First month shown.
const month = shallowRef<DateValue>(today(tz));

// Phones get one month, so the picked range is in view without scrolling.
const narrow = ref(false);
const months = computed(() => (narrow.value ? 1 : Math.max(1, props.numberOfMonths)));

function showRange(end: DateValue | undefined) {
  const anchor = end ?? today(tz);
  month.value = anchor.subtract({ months: months.value - 1 });
}

watch(open, (isOpen) => {
  if (!isOpen) return;
  narrow.value = window.matchMedia("(max-width: 600px)").matches;
  resolvePresets();
  const start = toDate(model.value?.start);
  const end = toDate(model.value?.end);
  draft.value = { start, end };
  showRange(end);
});

function outOfBounds(range: DxDateRange) {
  const s = toDate(range.start);
  const e = toDate(range.end);
  if (!s || !e) return true;
  return (!!minValue.value && s.compare(minValue.value) < 0) || (!!maxValue.value && e.compare(maxValue.value) > 0);
}

function isActive(range: DxDateRange) {
  return draft.value.start?.toString() === range.start && draft.value.end?.toString() === range.end;
}

function pickPreset(range: DxDateRange) {
  if (outOfBounds(range)) return;
  const start = toDate(range.start)!;
  const end = toDate(range.end)!;
  draft.value = { start, end };
  showRange(end);
}

const bodyEl = ref<HTMLElement>();
/** Open on the calendar (the range end, or today), not the first preset. */
function focusDay(e: Event) {
  e.preventDefault();
  void nextTick(() => {
    const day = (draft.value.end ?? today(tz)).toString();
    const root = bodyEl.value;
    const target =
      root?.querySelector<HTMLElement>(`[data-reka-calendar-cell-trigger][data-value='${day}']:not([data-outside-view])`) ??
      root?.querySelector<HTMLElement>("[data-reka-calendar-cell-trigger][tabindex='0']");
    target?.focus();
  });
}

const complete = computed(() => !!draft.value.start && !!draft.value.end);

function apply() {
  const { start, end } = draft.value;
  if (!start || !end) return;
  const range = { start: start.toString(), end: end.toString() };
  model.value = range;
  emit("apply", range);
  open.value = false;
}

const formatter = computed(() => new DateFormatter(props.locale, { dateStyle: "medium" }));
const monthFormatter = computed(() => new DateFormatter(props.locale, { month: "long", year: "numeric" }));

function formatRange(start: DateValue, end: DateValue) {
  return formatter.value.formatRange(start.toDate(tz), end.toDate(tz));
}

const display = computed(() => {
  const s = toDate(model.value?.start);
  const e = toDate(model.value?.end);
  return s && e ? formatRange(s, e) : "";
});

const summary = computed(() => {
  const { start, end } = draft.value;
  if (start && end) {
    const days = end.compare(start) + 1;
    return `${formatRange(start, end)} · ${days} ${days === 1 ? "day" : "days"}`;
  }
  if (start) return "Pick an end date";
  return "Pick a start date";
});
</script>

<template>
  <div class="dx-date-range" :data-disabled="props.disabled ? '' : undefined">
    <span v-if="props.label" :id="`${id}-label`" class="dx-date-range__label">{{ props.label }}</span>
    <PopoverRoot v-model:open="open">
      <PopoverTrigger
        :id="id"
        class="dx-date-range__trigger"
        :disabled="props.disabled"
        :data-placeholder="display ? undefined : ''"
        :aria-labelledby="props.label ? `${id}-label ${id}` : undefined"
        :aria-label="props.label ? undefined : props.ariaLabel"
      >
        <svg class="dx-date-range__icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4" />
          <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
        <span class="dx-date-range__value">{{ display || props.placeholder }}</span>
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent
          side="bottom"
          align="start"
          :side-offset="6"
          :collision-padding="8"
          class="dx-date-range__content"
          @open-auto-focus="focusDay"
        >
          <div ref="bodyEl" class="dx-date-range__body">
            <div v-if="presetList.length" role="group" aria-label="Presets" class="dx-date-range__presets">
              <button
                v-for="p in presetList"
                :key="p.label"
                type="button"
                class="dx-date-range__preset"
                :disabled="outOfBounds(p.range)"
                :aria-pressed="isActive(p.range)"
                @click="pickPreset(p.range)"
              >
                {{ p.label }}
              </button>
            </div>
            <div class="dx-date-range__main">
              <RangeCalendarRoot
                v-slot="{ weekDays, grid }"
                v-model="draft"
                v-model:placeholder="month"
                :number-of-months="months"
                :min-value="minValue"
                :max-value="maxValue"
                :locale="props.locale"
                weekday-format="short"
                fixed-weeks
                class="dx-date-range__calendar"
              >
                <div v-for="(m, i) in grid" :key="m.value.toString()" class="dx-date-range__month">
                  <div class="dx-date-range__month-head">
                    <RangeCalendarPrev v-if="i === 0" class="dx-date-range__nav" aria-label="Previous month">
                      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                        <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </RangeCalendarPrev>
                    <span v-else class="dx-date-range__nav-spacer" />
                    <span class="dx-date-range__heading">{{ monthFormatter.format(m.value.toDate(tz)) }}</span>
                    <RangeCalendarNext v-if="i === grid.length - 1" class="dx-date-range__nav" aria-label="Next month">
                      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                        <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </RangeCalendarNext>
                    <span v-else class="dx-date-range__nav-spacer" />
                  </div>
                  <RangeCalendarGrid class="dx-date-range__grid">
                    <RangeCalendarGridHead>
                      <RangeCalendarGridRow>
                        <RangeCalendarHeadCell v-for="day in weekDays" :key="day" class="dx-date-range__weekday">
                          {{ day }}
                        </RangeCalendarHeadCell>
                      </RangeCalendarGridRow>
                    </RangeCalendarGridHead>
                    <RangeCalendarGridBody>
                      <RangeCalendarGridRow v-for="(week, w) in m.rows" :key="`week-${w}`">
                        <RangeCalendarCell v-for="d in week" :key="d.toString()" :date="d" class="dx-date-range__cell">
                          <RangeCalendarCellTrigger :day="d" :month="m.value" class="dx-date-range__day" />
                        </RangeCalendarCell>
                      </RangeCalendarGridRow>
                    </RangeCalendarGridBody>
                  </RangeCalendarGrid>
                </div>
              </RangeCalendarRoot>
              <div class="dx-date-range__footer">
                <span class="dx-date-range__summary" aria-live="polite">{{ summary }}</span>
                <div class="dx-date-range__actions">
                  <button type="button" class="dx-date-range__btn" @click="open = false">Cancel</button>
                  <button type="button" class="dx-date-range__btn dx-date-range__btn--primary" :disabled="!complete" @click="apply">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
  </div>
</template>

<style>
.dx-date-range {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-date-range[data-disabled] {
  opacity: 0.55;
}
.dx-date-range__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-date-range__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 11px;
  border: 1px solid var(--dx-border-input, #8f8178);
  border-radius: var(--dx-radius-sm, 5px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13.5px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.dx-date-range__trigger:hover:not(:disabled) {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-date-range__trigger:focus-visible,
.dx-date-range__trigger[data-state="open"] {
  outline: none;
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-date-range__trigger:disabled {
  cursor: not-allowed;
}
.dx-date-range__trigger[data-placeholder] .dx-date-range__value {
  color: var(--dx-muted, #665b54);
}
.dx-date-range__icon {
  flex-shrink: 0;
  color: var(--dx-muted, #665b54);
}
.dx-date-range__value {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.dx-date-range__content {
  z-index: var(--dx-z-popover, 75);
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  overflow: auto;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 32px -12px rgba(33, 28, 25, 0.22), 0 2px 6px rgba(33, 28, 25, 0.06);
  transform-origin: var(--reka-popover-content-transform-origin);
}
.dx-date-range__content[data-state="open"] {
  animation: dx-date-range-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-date-range__body {
  display: flex;
}
.dx-date-range__presets {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 2px;
  width: 136px;
  padding: 10px 8px;
  border-right: 1px solid var(--dx-line, #ede4dd);
  background: var(--dx-surface-subtle, #faf8f6);
}
.dx-date-range__preset {
  padding: 6px 9px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.dx-date-range__preset:hover:not(:disabled) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-range__preset[aria-pressed="true"] {
  background: var(--dx-accent-soft, #ffe2d2);
  color: var(--dx-accent-ink, #bd380f);
  font-weight: 600;
}
.dx-date-range__preset:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: -2px;
}
.dx-date-range__preset:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
.dx-date-range__main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.dx-date-range__calendar {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding: 10px 12px 6px;
}
.dx-date-range__month {
  width: 238px;
}
.dx-date-range__month-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.dx-date-range__heading {
  font-size: 13px;
  font-weight: 600;
}
.dx-date-range__nav,
.dx-date-range__nav-spacer {
  flex: none;
  width: 28px;
  height: 28px;
}
.dx-date-range__nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
}
.dx-date-range__nav:hover:not([data-disabled]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-range__nav:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 1px;
}
.dx-date-range__nav[data-disabled] {
  cursor: not-allowed;
  opacity: 0.4;
}
.dx-date-range__grid {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.dx-date-range__weekday {
  padding: 4px 0;
  color: var(--dx-muted, #665b54);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}
/* No horizontal gap, so a selected range reads as one band. */
.dx-date-range__cell {
  padding: 1px 0;
  text-align: center;
}
.dx-date-range__day {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 32px;
  border-radius: var(--dx-radius-sm, 5px);
  color: var(--dx-ink, #211c19);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  outline: none;
  user-select: none;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.dx-date-range__day:hover:not([data-disabled]):not([data-selected]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-range__day:focus-visible {
  box-shadow: inset 0 0 0 2px var(--dx-accent, #ff5722);
}
.dx-date-range__day[data-today]:not([data-selected]) {
  color: var(--dx-accent-ink, #bd380f);
  font-weight: 700;
}
.dx-date-range__day[data-highlighted],
.dx-date-range__day[data-selected] {
  border-radius: 0;
  background: var(--dx-accent-soft, #ffe2d2);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-range__day[data-selection-start],
.dx-date-range__day[data-selection-end],
.dx-date-range__day[data-highlighted-start],
.dx-date-range__day[data-highlighted-end] {
  background: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  color: var(--dx-on-accent, #ffffff);
  font-weight: 600;
}
/* Class doubled so the rounded ends also beat the generated squircle block below. */
.dx-date-range__day.dx-date-range__day[data-selection-start],
.dx-date-range__day.dx-date-range__day[data-highlighted-start] {
  border-top-left-radius: var(--dx-radius-sm, 5px);
  border-bottom-left-radius: var(--dx-radius-sm, 5px);
}
.dx-date-range__day.dx-date-range__day[data-selection-end],
.dx-date-range__day.dx-date-range__day[data-highlighted-end] {
  border-top-right-radius: var(--dx-radius-sm, 5px);
  border-bottom-right-radius: var(--dx-radius-sm, 5px);
}
/* Days from the neighbouring months would repeat across the two grids. */
.dx-date-range__day[data-outside-view] {
  visibility: hidden;
}
.dx-date-range__day[data-disabled],
.dx-date-range__day[data-unavailable] {
  cursor: not-allowed;
  opacity: 0.35;
  text-decoration: line-through;
}
.dx-date-range__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid var(--dx-line, #ede4dd);
}
.dx-date-range__summary {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.dx-date-range__actions {
  display: flex;
  gap: 6px;
  margin-left: auto;
}
.dx-date-range__btn {
  padding: 6px 12px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-sm, 5px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.dx-date-range__btn:hover:not(:disabled) {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-date-range__btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-date-range__btn--primary {
  border-color: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  background: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  color: var(--dx-on-accent, #ffffff);
}
/* Darken on hover: the label is light (--dx-on-accent), so a lighter fill would lose contrast. */
.dx-date-range__btn--primary:hover:not(:disabled) {
  border-color: color-mix(in oklab, var(--dx-accent-fill, var(--dx-accent, #c43c0e)), black 12%);
  background: color-mix(in oklab, var(--dx-accent-fill, var(--dx-accent, #c43c0e)), black 12%);
}
.dx-date-range__btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
/* Phones: presets become a scrolling row above one column of months. */
@media (max-width: 600px) {
  .dx-date-range__body {
    flex-direction: column;
  }
  .dx-date-range__presets {
    flex-direction: row;
    width: auto;
    overflow-x: auto;
    border-right: 0;
    border-bottom: 1px solid var(--dx-line, #ede4dd);
  }
  .dx-date-range__month {
    width: min(238px, calc(100vw - 50px));
  }
}
@keyframes dx-date-range-in {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-date-range__trigger,
  .dx-date-range__preset,
  .dx-date-range__day {
    transition: none;
  }
  .dx-date-range__content[data-state="open"] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-date-range__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-range__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-date-range__preset { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-range__nav { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-range__day { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-range__day[data-highlighted],
.dx-date-range__day[data-selected] { corner-shape: squircle; border-radius: 0; }
  .dx-date-range__btn { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

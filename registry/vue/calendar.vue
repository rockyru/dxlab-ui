<script setup lang="ts">
import { computed, shallowRef } from "vue";
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarHeader,
  CalendarHeading,
  CalendarNext,
  CalendarPrev,
  CalendarRoot,
} from "reka-ui";
import { type DateValue, getLocalTimeZone, parseDate, today } from "@internationalized/date";

const props = withDefaults(
  defineProps<{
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
    /** Months shown side by side. */
    numberOfMonths?: 1 | 2;
    ariaLabel?: string;
  }>(),
  { weekStartsOn: 0, locale: "en-US", showOutsideDays: true, numberOfMonths: 1 },
);

/** ISO date string (YYYY-MM-DD) or null. */
const model = defineModel<string | null>({ default: null });

function toDate(iso?: string | null): DateValue | undefined {
  if (!iso) return undefined;
  try {
    return parseDate(iso);
  } catch {
    return undefined;
  }
}

const minValue = computed(() => toDate(props.min));
const maxValue = computed(() => toDate(props.max));
const selected = computed(() => toDate(model.value));

// The visible month; starts at the value, else the earliest allowed date, else today.
const month = shallowRef<DateValue>(selected.value ?? minValue.value ?? today(getLocalTimeZone()));

const calendarValue = computed({
  get: () => selected.value,
  set: (d: DateValue | undefined) => {
    if (d) model.value = d.toString();
  },
});

function isDisabled(d: DateValue) {
  return props.disabledDates ? props.disabledDates(d.toString()) : false;
}
</script>

<template>
  <CalendarRoot
    v-slot="{ weekDays, grid }"
    v-model="calendarValue"
    v-model:placeholder="month"
    :min-value="minValue"
    :max-value="maxValue"
    :locale="props.locale"
    :week-starts-on="props.weekStartsOn"
    :number-of-months="props.numberOfMonths"
    :is-date-disabled="isDisabled"
    :aria-label="props.ariaLabel"
    :data-hide-outside="props.showOutsideDays ? undefined : ''"
    weekday-format="short"
    fixed-weeks
    prevent-deselect
    class="dx-calendar"
  >
    <CalendarHeader class="dx-calendar__header">
      <CalendarPrev class="dx-calendar__nav" aria-label="Previous month">
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </CalendarPrev>
      <CalendarHeading class="dx-calendar__heading" />
      <CalendarNext class="dx-calendar__nav" aria-label="Next month">
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </CalendarNext>
    </CalendarHeader>
    <div class="dx-calendar__months">
      <CalendarGrid v-for="m in grid" :key="m.value.toString()" class="dx-calendar__grid">
        <CalendarGridHead>
          <CalendarGridRow>
            <CalendarHeadCell v-for="day in weekDays" :key="day" class="dx-calendar__weekday">
              {{ day }}
            </CalendarHeadCell>
          </CalendarGridRow>
        </CalendarGridHead>
        <CalendarGridBody>
          <CalendarGridRow v-for="(week, i) in m.rows" :key="`week-${i}`">
            <CalendarCell v-for="d in week" :key="d.toString()" :date="d" class="dx-calendar__cell">
              <CalendarCellTrigger :day="d" :month="m.value" class="dx-calendar__day" />
            </CalendarCell>
          </CalendarGridRow>
        </CalendarGridBody>
      </CalendarGrid>
    </div>
  </CalendarRoot>
</template>

<style>
.dx-calendar {
  display: inline-block;
  min-width: 272px;
  padding: 10px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
}
.dx-calendar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.dx-calendar__heading {
  font-size: 13px;
  font-weight: 600;
}
.dx-calendar__nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
}
.dx-calendar__nav:hover:not([data-disabled]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-calendar__nav:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 1px;
}
.dx-calendar__nav[data-disabled] {
  cursor: not-allowed;
  opacity: 0.4;
}
.dx-calendar__months {
  display: flex;
  gap: 16px;
}
.dx-calendar__grid {
  width: 252px;
  border-collapse: collapse;
  table-layout: fixed;
}
.dx-calendar__weekday {
  padding: 4px 0;
  color: var(--dx-muted, #665b54);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}
.dx-calendar__cell {
  padding: 1px;
  text-align: center;
}
.dx-calendar__day {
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
.dx-calendar__day:hover:not([data-disabled]):not([data-selected]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-calendar__day:focus-visible {
  box-shadow: 0 0 0 2px var(--dx-accent, #ff5722);
}
.dx-calendar__day[data-today]:not([data-selected]) {
  color: var(--dx-accent-ink, #bd380f);
  font-weight: 700;
}
.dx-calendar__day[data-selected] {
  background: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  color: var(--dx-on-accent, #ffffff);
  font-weight: 600;
}
.dx-calendar__day[data-outside-view] {
  color: var(--dx-muted, #665b54);
}
.dx-calendar[data-hide-outside] .dx-calendar__day[data-outside-view] {
  visibility: hidden;
}
.dx-calendar__day[data-disabled],
.dx-calendar__day[data-unavailable] {
  cursor: not-allowed;
  opacity: 0.35;
  text-decoration: line-through;
}
@media (prefers-reduced-motion: reduce) {
  .dx-calendar__day {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-calendar { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-calendar__nav { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-calendar__day { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

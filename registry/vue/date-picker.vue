<script setup lang="ts">
import { computed, ref, shallowRef, useId, watch } from "vue";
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
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from "reka-ui";
import { type DateValue, DateFormatter, getLocalTimeZone, parseDate, today } from "@internationalized/date";

export interface DxDatePreset {
  label: string;
  /** ISO date, YYYY-MM-DD. */
  value: string;
}

const props = withDefaults(
  defineProps<{
    label?: string;
    placeholder?: string;
    /** Earliest selectable date, YYYY-MM-DD. */
    min?: string;
    /** Latest selectable date, YYYY-MM-DD. */
    max?: string;
    presets?: DxDatePreset[];
    disabled?: boolean;
    locale?: string;
    ariaLabel?: string;
  }>(),
  { placeholder: "Pick a date", presets: () => [], locale: "en-US" },
);

/** ISO date string (YYYY-MM-DD) or null. */
const model = defineModel<string | null>({ default: null });
const id = useId();
const open = ref(false);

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

// The month the calendar shows; follows the value whenever the popover opens.
const month = shallowRef<DateValue>(selected.value ?? today(getLocalTimeZone()));
watch(open, (isOpen) => {
  if (isOpen) month.value = selected.value ?? minValue.value ?? today(getLocalTimeZone());
});

const calendarValue = computed({
  get: () => selected.value,
  set: (d: DateValue | undefined) => {
    if (!d) return;
    model.value = d.toString();
    open.value = false;
  },
});

const formatter = computed(() => new DateFormatter(props.locale, { dateStyle: "medium" }));
const display = computed(() =>
  selected.value ? formatter.value.format(selected.value.toDate(getLocalTimeZone())) : "",
);

function outOfRange(iso: string) {
  const d = toDate(iso);
  if (!d) return true;
  return (!!minValue.value && d.compare(minValue.value) < 0) || (!!maxValue.value && d.compare(maxValue.value) > 0);
}

function pickPreset(p: DxDatePreset) {
  if (outOfRange(p.value)) return;
  model.value = p.value;
  open.value = false;
}
</script>

<template>
  <div class="dx-date-picker" :data-disabled="props.disabled ? '' : undefined">
    <span v-if="props.label" :id="`${id}-label`" class="dx-date-picker__label">{{ props.label }}</span>
    <PopoverRoot v-model:open="open">
      <PopoverTrigger
        :id="id"
        class="dx-date-picker__trigger"
        :disabled="props.disabled"
        :data-placeholder="display ? undefined : ''"
        :aria-labelledby="props.label ? `${id}-label ${id}` : undefined"
        :aria-label="props.label ? undefined : props.ariaLabel"
      >
        <svg class="dx-date-picker__icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4" />
          <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
        <span class="dx-date-picker__value">{{ display || props.placeholder }}</span>
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent side="bottom" align="start" :side-offset="6" class="dx-date-picker__content">
          <div v-if="props.presets.length" class="dx-date-picker__presets">
            <button
              v-for="p in props.presets"
              :key="p.label"
              type="button"
              class="dx-date-picker__preset"
              :disabled="outOfRange(p.value)"
              :aria-pressed="model === p.value"
              @click="pickPreset(p)"
            >
              {{ p.label }}
            </button>
          </div>
          <CalendarRoot
            v-slot="{ weekDays, grid }"
            v-model="calendarValue"
            v-model:placeholder="month"
            :min-value="minValue"
            :max-value="maxValue"
            :locale="props.locale"
            weekday-format="short"
            fixed-weeks
            initial-focus
            class="dx-date-picker__calendar"
          >
            <CalendarHeader class="dx-date-picker__header">
              <CalendarPrev class="dx-date-picker__nav" aria-label="Previous month">
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M7.5 3 4.5 6l3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </CalendarPrev>
              <CalendarHeading class="dx-date-picker__heading" />
              <CalendarNext class="dx-date-picker__nav" aria-label="Next month">
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </CalendarNext>
            </CalendarHeader>
            <CalendarGrid v-for="m in grid" :key="m.value.toString()" class="dx-date-picker__grid">
              <CalendarGridHead>
                <CalendarGridRow>
                  <CalendarHeadCell v-for="day in weekDays" :key="day" class="dx-date-picker__weekday">
                    {{ day }}
                  </CalendarHeadCell>
                </CalendarGridRow>
              </CalendarGridHead>
              <CalendarGridBody>
                <CalendarGridRow v-for="(week, i) in m.rows" :key="`week-${i}`">
                  <CalendarCell v-for="d in week" :key="d.toString()" :date="d" class="dx-date-picker__cell">
                    <CalendarCellTrigger :day="d" :month="m.value" class="dx-date-picker__day" />
                  </CalendarCell>
                </CalendarGridRow>
              </CalendarGridBody>
            </CalendarGrid>
          </CalendarRoot>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
  </div>
</template>

<style>
.dx-date-picker {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-date-picker[data-disabled] {
  opacity: 0.55;
}
.dx-date-picker__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-date-picker__trigger {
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
.dx-date-picker__trigger:hover:not(:disabled) {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-date-picker__trigger:focus-visible,
.dx-date-picker__trigger[data-state="open"] {
  outline: none;
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-date-picker__trigger:disabled {
  cursor: not-allowed;
}
.dx-date-picker__trigger[data-placeholder] .dx-date-picker__value {
  color: var(--dx-muted, #665b54);
}
.dx-date-picker__icon {
  flex-shrink: 0;
  color: var(--dx-muted, #665b54);
}
.dx-date-picker__value {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.dx-date-picker__content {
  z-index: var(--dx-z-popover, 75);
  width: 272px;
  padding: 10px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 32px -12px rgba(33, 28, 25, 0.22), 0 2px 6px rgba(33, 28, 25, 0.06);
  transform-origin: var(--reka-popover-content-transform-origin);
}
.dx-date-picker__content[data-state="open"] {
  animation: dx-date-picker-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-date-picker__presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
}
.dx-date-picker__preset {
  padding: 4px 9px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: 999px;
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.dx-date-picker__preset:hover:not(:disabled),
.dx-date-picker__preset[aria-pressed="true"] {
  border-color: var(--dx-accent, #ff5722);
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-picker__preset:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 2px;
}
.dx-date-picker__preset:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
.dx-date-picker__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.dx-date-picker__heading {
  font-size: 13px;
  font-weight: 600;
}
.dx-date-picker__nav {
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
.dx-date-picker__nav:hover:not([data-disabled]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-picker__nav:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 1px;
}
.dx-date-picker__nav[data-disabled] {
  cursor: not-allowed;
  opacity: 0.4;
}
.dx-date-picker__grid {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.dx-date-picker__weekday {
  padding: 4px 0;
  color: var(--dx-muted, #665b54);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}
.dx-date-picker__cell {
  padding: 1px;
  text-align: center;
}
.dx-date-picker__day {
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
.dx-date-picker__day:hover:not([data-disabled]):not([data-selected]) {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-date-picker__day:focus-visible {
  box-shadow: 0 0 0 2px var(--dx-accent, #ff5722);
}
.dx-date-picker__day[data-today]:not([data-selected]) {
  color: var(--dx-accent-ink, #bd380f);
  font-weight: 700;
}
.dx-date-picker__day[data-selected] {
  background: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  color: var(--dx-on-accent, #ffffff);
  font-weight: 600;
}
.dx-date-picker__day[data-outside-view] {
  color: var(--dx-muted, #665b54);
  opacity: 0.5;
}
.dx-date-picker__day[data-disabled],
.dx-date-picker__day[data-unavailable] {
  cursor: not-allowed;
  opacity: 0.35;
  text-decoration: line-through;
}
@keyframes dx-date-picker-in {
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
  .dx-date-picker__trigger,
  .dx-date-picker__preset,
  .dx-date-picker__day {
    transition: none;
  }
  .dx-date-picker__content[data-state="open"] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-date-picker__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-picker__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-date-picker__preset { corner-shape: round; border-radius: 999px; }
  .dx-date-picker__nav { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-date-picker__day { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

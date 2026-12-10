<script setup lang="ts" generic="Row extends object">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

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
}

export type DxTableSort = { key: string; direction: "asc" | "desc" } | null;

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
function compareTableValues(a: unknown, b: unknown): number {
  const x = comparable(a);
  const y = comparable(b);
  if (typeof x === "number" && typeof y === "number") return x < y ? -1 : x > y ? 1 : 0;
  if (typeof x === "number") return -1;
  if (typeof y === "number") return 1;
  return x.localeCompare(y, undefined, { numeric: true, sensitivity: "base" });
}

/** Stable sort; empty values go last in both directions. */
function sortTableRows<R extends object>(rows: R[], sort: DxTableSort): R[] {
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

const props = withDefaults(
  defineProps<{
    columns: DxTableColumn<Row>[];
    rows: Row[];
    /** Field that identifies a row, used as the render key. Falls back to the row index. */
    rowKey?: string;
    /** Names the table for screen readers; shown above it unless hideCaption. */
    caption?: string;
    hideCaption?: boolean;
    emptyText?: string;
    density?: "default" | "compact";
    /** Scroll inside the table past this height, keeping the header in view. */
    maxHeight?: string;
    /** Don't reorder rows: you sort them yourself (e.g. on the server) from update:sort. */
    manualSort?: boolean;
  }>(),
  {
    rowKey: "id",
    caption: undefined,
    hideCaption: false,
    emptyText: "No rows to show.",
    density: "default",
    maxHeight: undefined,
    manualSort: false,
  },
);

const sort = defineModel<DxTableSort>("sort", { default: null });

const shown = computed(() => (props.manualSort ? props.rows : sortTableRows(props.rows, sort.value)));

/** Rows can be any object type (interfaces included); fields are read by key. */
function field(row: Row, key: string): unknown {
  return (row as Record<string, unknown>)[key];
}

function keyOf(row: Row, index: number) {
  const k = field(row, props.rowKey);
  return k == null ? index : String(k);
}

function alignOf(col: DxTableColumn<Row>) {
  return col.align ?? (col.numeric ? "right" : "left");
}

function display(col: DxTableColumn<Row>, row: Row) {
  const value = field(row, col.key);
  if (isEmpty(value)) return "—";
  return col.format ? col.format(value, row) : String(value);
}

// Only a wrapper that actually scrolls becomes a focusable, named region.
const wrap = ref<HTMLElement>();
const scrollable = ref(false);
let observer: ResizeObserver | undefined;
function measure() {
  const el = wrap.value;
  scrollable.value = !!el && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
}
onMounted(() => {
  measure();
  observer = new ResizeObserver(measure);
  if (wrap.value) {
    observer.observe(wrap.value);
    const table = wrap.value.querySelector("table");
    if (table) observer.observe(table);
  }
});
onBeforeUnmount(() => observer?.disconnect());

function ariaSort(col: DxTableColumn<Row>) {
  if (!col.sortable) return undefined;
  if (sort.value?.key !== col.key) return "none";
  return sort.value.direction === "asc" ? "ascending" : "descending";
}

/** Unsorted → ascending → descending → unsorted. */
function toggleSort(col: DxTableColumn<Row>) {
  const cur = sort.value;
  if (cur?.key !== col.key) sort.value = { key: col.key, direction: "asc" };
  else if (cur.direction === "asc") sort.value = { key: col.key, direction: "desc" };
  else sort.value = null;
}
</script>

<template>
  <div
    ref="wrap"
    :class="['dx-table-root', `dx-table-root--${props.density}`, { 'dx-table-root--scroll': props.maxHeight }]"
    :style="{ maxHeight: props.maxHeight }"
    :role="scrollable ? 'region' : undefined"
    :aria-label="scrollable ? (props.caption ?? 'Table') : undefined"
    :tabindex="scrollable ? 0 : undefined"
  >
    <table class="dx-table__table">
      <caption v-if="props.caption" :class="['dx-table__caption', { 'dx-table__sr': props.hideCaption }]">
        {{ props.caption }}
      </caption>
      <thead>
        <tr>
          <th
            v-for="col in props.columns"
            :key="col.key"
            scope="col"
            :aria-sort="ariaSort(col)"
            :class="['dx-table__th', `dx-table__cell--${alignOf(col)}`]"
            :style="{ width: col.width }"
          >
            <button
              v-if="col.sortable"
              type="button"
              class="dx-table__sort"
              :data-active="sort?.key === col.key ? sort.direction : undefined"
              @click="toggleSort(col)"
            >
              {{ col.label }}
              <svg class="dx-table__sort-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path class="dx-table__sort-up" d="m7 9 5-5 5 5" />
                <path class="dx-table__sort-down" d="m7 15 5 5 5-5" />
              </svg>
            </button>
            <template v-else>{{ col.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in shown" :key="keyOf(row, i)" class="dx-table__row">
          <td
            v-for="col in props.columns"
            :key="col.key"
            :class="['dx-table__td', `dx-table__cell--${alignOf(col)}`, { 'dx-table__td--numeric': col.numeric }]"
          >
            <slot :name="`cell-${col.key}`" :row="row" :value="field(row, col.key)">{{ display(col, row) }}</slot>
          </td>
        </tr>
        <tr v-if="shown.length === 0">
          <td :colspan="props.columns.length" class="dx-table__empty">
            <slot name="empty">{{ props.emptyText }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.dx-table-root {
  width: 100%;
  overflow: auto;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
}
.dx-table-root:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-table__table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  color: var(--dx-ink, #211c19);
  font-size: 13px;
}
.dx-table__caption {
  padding: 10px 12px 2px;
  color: var(--dx-muted, #665b54);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
}
.dx-table__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.dx-table__th {
  padding: 9px 12px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
  background: var(--dx-surface-subtle, #faf8f6);
  color: var(--dx-muted, #665b54);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.dx-table-root--scroll .dx-table__th {
  position: sticky;
  top: 0;
  z-index: 1;
}
.dx-table__td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
  vertical-align: middle;
}
.dx-table-root--compact .dx-table__th {
  padding: 6px 10px;
}
.dx-table-root--compact .dx-table__td {
  padding: 6px 10px;
}
.dx-table__row:last-child .dx-table__td {
  border-bottom: 0;
}
.dx-table__row:hover .dx-table__td {
  background: var(--dx-wash, #fff9f5);
}
.dx-table__td--numeric {
  font-variant-numeric: tabular-nums;
}
.dx-table__cell--left {
  text-align: left;
}
.dx-table__cell--center {
  text-align: center;
}
.dx-table__cell--right {
  text-align: right;
}
.dx-table__sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: -3px -6px;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  cursor: pointer;
}
.dx-table__sort:hover,
.dx-table__sort[data-active] {
  color: var(--dx-ink, #211c19);
}
.dx-table__sort:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-table__sort-icon {
  flex: none;
}
.dx-table__sort-up,
.dx-table__sort-down {
  opacity: 0.4;
}
.dx-table__sort[data-active="asc"] .dx-table__sort-up,
.dx-table__sort[data-active="desc"] .dx-table__sort-down {
  opacity: 1;
  color: var(--dx-accent-ink, #bd380f);
}
.dx-table__sort[data-active="asc"] .dx-table__sort-down,
.dx-table__sort[data-active="desc"] .dx-table__sort-up {
  opacity: 0;
}
.dx-table__empty {
  padding: 28px 12px;
  color: var(--dx-muted, #665b54);
  text-align: center;
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-table-root { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-table__sort { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

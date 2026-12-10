<script setup lang="ts">
export interface DxTableColumn {
  key: string;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
}

const props = defineProps<{
  columns: DxTableColumn[];
  rows: Record<string, string | number>[];
  emptyText?: string;
  ariaLabel?: string;
}>();

const sortKey = ref("");
const sortAsc = ref(true);

function toggleSort(col: DxTableColumn) {
  if (!col.sortable) return;
  if (sortKey.value === col.key) {
    sortAsc.value = !sortAsc.value;
  } else {
    sortKey.value = col.key;
    sortAsc.value = true;
  }
}

const sortedRows = computed(() => {
  if (!sortKey.value) return props.rows;
  const key = sortKey.value;
  return [...props.rows].sort((a, b) => {
    const va = a[key] ?? "";
    const vb = b[key] ?? "";
    const cmp =
      typeof va === "number" && typeof vb === "number"
        ? va - vb
        : String(va).localeCompare(String(vb), undefined, { numeric: true });
    return sortAsc.value ? cmp : -cmp;
  });
});
</script>

<template>
  <div class="dx-table-wrap" tabindex="0" role="region" :aria-label="props.ariaLabel || 'Data table'">
    <table class="dx-table">
      <thead>
        <tr>
          <th
            v-for="col in props.columns"
            :key="col.key"
            :class="[
              { 'is-right': col.align === 'right', 'is-sortable': col.sortable },
            ]"
            @click="toggleSort(col)"
          >
            {{ col.label }}
            <span v-if="col.sortable && sortKey === col.key" aria-hidden="true">
              {{ sortAsc ? " ↑" : " ↓" }}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rIdx) in sortedRows" :key="rIdx">
          <td
            v-for="col in props.columns"
            :key="col.key"
            :class="{ 'is-right': col.align === 'right' }"
          >
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="!sortedRows.length">
          <td :colspan="props.columns.length">
            {{ props.emptyText || "No records to display." }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from "vue";

export interface DxTreeNode {
  id: string;
  label: string;
  badge?: string;
  children?: DxTreeNode[];
}

interface Row {
  node: DxTreeNode;
  level: number;
  parentId: string | null;
  posInSet: number;
  setSize: number;
  expandable: boolean;
}

const props = withDefaults(
  defineProps<{
    nodes: DxTreeNode[];
    ariaLabel?: string;
  }>(),
  { ariaLabel: "Tree" },
);

/** Selected node id. */
const selected = defineModel<string>();
/** Ids of expanded folders. */
const expanded = defineModel<string[]>("expanded", { default: () => [] });

const focusId = ref<string | null>(null);
const root = ref<HTMLElement | null>(null);

const rows = computed<Row[]>(() => {
  const out: Row[] = [];
  const walk = (list: DxTreeNode[], level: number, parentId: string | null) => {
    list.forEach((node, i) => {
      const expandable = !!node.children?.length;
      out.push({ node, level, parentId, posInSet: i + 1, setSize: list.length, expandable });
      if (expandable && expanded.value.includes(node.id)) walk(node.children!, level + 1, node.id);
    });
  };
  walk(props.nodes, 1, null);
  return out;
});

// Roving tabindex: the focused row, else the selected row, else the first.
const tabId = computed(() => {
  const ids = rows.value.map((r) => r.node.id);
  if (focusId.value && ids.includes(focusId.value)) return focusId.value;
  if (selected.value && ids.includes(selected.value)) return selected.value;
  return ids[0];
});

function setExpanded(id: string, open: boolean) {
  const has = expanded.value.includes(id);
  if (open && !has) expanded.value = [...expanded.value, id];
  if (!open && has) expanded.value = expanded.value.filter((x) => x !== id);
}

async function focusRow(id: string) {
  focusId.value = id;
  await nextTick();
  root.value?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(id)}"]`)?.focus();
}

function activate(row: Row) {
  selected.value = row.node.id;
  if (row.expandable) setExpanded(row.node.id, !expanded.value.includes(row.node.id));
}

function onKeydown(e: KeyboardEvent, row: Row, index: number) {
  const list = rows.value;
  const isOpen = expanded.value.includes(row.node.id);
  switch (e.key) {
    case "ArrowDown":
      if (list[index + 1]) focusRow(list[index + 1]!.node.id);
      break;
    case "ArrowUp":
      if (list[index - 1]) focusRow(list[index - 1]!.node.id);
      break;
    case "Home":
      focusRow(list[0]!.node.id);
      break;
    case "End":
      focusRow(list[list.length - 1]!.node.id);
      break;
    case "ArrowRight":
      if (row.expandable && !isOpen) setExpanded(row.node.id, true);
      else if (row.expandable && list[index + 1]) focusRow(list[index + 1]!.node.id);
      break;
    case "ArrowLeft":
      if (row.expandable && isOpen) setExpanded(row.node.id, false);
      else if (row.parentId) focusRow(row.parentId);
      break;
    case "Enter":
    case " ":
      activate(row);
      break;
    default:
      return;
  }
  e.preventDefault();
}
</script>

<template>
  <div ref="root" class="dx-tree-view" role="tree" :aria-label="props.ariaLabel">
    <div
      v-for="(row, i) in rows"
      :key="row.node.id"
      class="dx-tree-view__row"
      role="treeitem"
      :data-node-id="row.node.id"
      :aria-level="row.level"
      :aria-setsize="row.setSize"
      :aria-posinset="row.posInSet"
      :aria-expanded="row.expandable ? expanded.includes(row.node.id) : undefined"
      :aria-selected="selected === row.node.id"
      :data-selected="selected === row.node.id ? '' : undefined"
      :tabindex="tabId === row.node.id ? 0 : -1"
      :style="{ paddingLeft: `${8 + (row.level - 1) * 16}px` }"
      @click="activate(row)"
      @focus="focusId = row.node.id"
      @keydown="onKeydown($event, row, i)"
    >
      <svg
        class="dx-tree-view__chevron"
        :data-open="expanded.includes(row.node.id) ? '' : undefined"
        :style="{ visibility: row.expandable ? 'visible' : 'hidden' }"
        viewBox="0 0 12 12"
        width="10"
        height="10"
        aria-hidden="true"
      >
        <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span class="dx-tree-view__label">{{ row.node.label }}</span>
      <span v-if="row.node.badge" class="dx-tree-view__badge">{{ row.node.badge }}</span>
    </div>
  </div>
</template>

<style>
.dx-tree-view {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 100%;
  padding: 4px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 12px;
}
.dx-tree-view__row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: var(--dx-radius-sm, 5px);
  color: var(--dx-ink, #211c19);
  cursor: pointer;
  user-select: none;
  outline: none;
}
.dx-tree-view__row:hover {
  background: var(--dx-wash, #fff9f5);
}
.dx-tree-view__row:focus-visible {
  box-shadow: inset 0 0 0 2px var(--dx-accent, #ff5722);
}
.dx-tree-view__row[data-selected] {
  background: var(--dx-accent-soft, #ffe2d2);
  color: var(--dx-accent-ink, #bd380f);
  font-weight: 600;
}
.dx-tree-view__chevron {
  flex-shrink: 0;
  color: var(--dx-muted, #665b54);
  transition: transform 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-tree-view__chevron[data-open] {
  transform: rotate(90deg);
}
.dx-tree-view__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-tree-view__badge {
  color: var(--dx-muted, #665b54);
  font-size: 10.5px;
}
@media (prefers-reduced-motion: reduce) {
  .dx-tree-view__chevron {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-tree-view { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-tree-view__row { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

<script setup lang="ts">
import {
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "reka-ui";

export interface DxDropdownMenuAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxDropdownMenuCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxDropdownMenuSeparator {
  type: "separator";
}
export interface DxDropdownMenuLabel {
  type: "label";
  label: string;
}
export type DxDropdownMenuEntry =
  | DxDropdownMenuAction
  | DxDropdownMenuCheckbox
  | DxDropdownMenuSeparator
  | DxDropdownMenuLabel;

const props = withDefaults(
  defineProps<{
    items: DxDropdownMenuEntry[];
    label?: string;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    disabled?: boolean;
  }>(),
  { label: "Actions", side: "bottom", align: "start", sideOffset: 6 },
);

const emit = defineEmits<{
  select: [item: DxDropdownMenuAction, event: Event];
  "update:checked": [item: DxDropdownMenuCheckbox, checked: boolean];
}>();

const open = defineModel<boolean>("open", { default: false });

const asAction = (e: DxDropdownMenuEntry) => e as DxDropdownMenuAction;
const asCheckbox = (e: DxDropdownMenuEntry) => e as DxDropdownMenuCheckbox;
const asLabel = (e: DxDropdownMenuEntry) => e as DxDropdownMenuLabel;
</script>

<template>
  <DropdownMenuRoot v-model:open="open">
    <DropdownMenuTrigger as-child :disabled="props.disabled">
      <slot name="trigger" :open="open">
        <button type="button" class="dx-dropdown__trigger">
          <span>{{ props.label }}</span>
          <svg
            class="dx-dropdown__chevron"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </slot>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        :side="props.side"
        :align="props.align"
        :side-offset="props.sideOffset"
        :collision-padding="8"
        loop
        class="dx-dropdown"
      >
        <template v-for="(entry, i) in props.items" :key="i">
          <DropdownMenuSeparator v-if="entry.type === 'separator'" class="dx-dropdown__separator" />
          <DropdownMenuLabel v-else-if="entry.type === 'label'" class="dx-dropdown__label">
            {{ asLabel(entry).label }}
          </DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            v-else-if="entry.type === 'checkbox'"
            :model-value="asCheckbox(entry).checked"
            :disabled="asCheckbox(entry).disabled"
            class="dx-dropdown__item dx-dropdown__item--check"
            @update:model-value="(v: boolean | 'indeterminate') => emit('update:checked', asCheckbox(entry), v === true)"
          >
            <span class="dx-dropdown__check" aria-hidden="true">
              <DropdownMenuItemIndicator>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </DropdownMenuItemIndicator>
            </span>
            <span class="dx-dropdown__text">{{ asCheckbox(entry).label }}</span>
            <kbd v-if="asCheckbox(entry).shortcut" class="dx-dropdown__shortcut">{{ asCheckbox(entry).shortcut }}</kbd>
          </DropdownMenuCheckboxItem>
          <DropdownMenuItem
            v-else
            :disabled="asAction(entry).disabled"
            :data-danger="asAction(entry).danger ? '' : undefined"
            class="dx-dropdown__item"
            @select="(event: Event) => emit('select', asAction(entry), event)"
          >
            <span class="dx-dropdown__text">{{ asAction(entry).label }}</span>
            <kbd v-if="asAction(entry).shortcut" class="dx-dropdown__shortcut">{{ asAction(entry).shortcut }}</kbd>
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<style>
.dx-dropdown__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 12.5px;
  font-weight: 580;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s, background-color 0.15s;
}
.dx-dropdown__trigger:hover {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-dropdown__trigger:focus-visible {
  outline: none;
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-dropdown__trigger[data-state="open"] {
  background: var(--dx-wash, #fff9f5);
}
.dx-dropdown__trigger[data-disabled] {
  cursor: not-allowed;
  opacity: 0.55;
}
.dx-dropdown__chevron {
  color: var(--dx-muted, #665b54);
  transition: transform 0.18s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-dropdown__trigger[data-state="open"] .dx-dropdown__chevron {
  transform: rotate(180deg);
}
.dx-dropdown {
  z-index: 50;
  min-width: max(190px, var(--reka-dropdown-menu-trigger-width));
  max-height: var(--reka-dropdown-menu-content-available-height);
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 28px rgba(33, 28, 25, 0.14);
  transform-origin: var(--reka-dropdown-menu-content-transform-origin);
}
.dx-dropdown:focus {
  outline: none;
}
.dx-dropdown[data-state="open"] {
  animation: dx-dropdown-in 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-dropdown[data-state="closed"] {
  animation: dx-dropdown-out 0.1s ease-in forwards;
}
.dx-dropdown[data-side="bottom"] {
  --dx-dropdown-from: translateY(-4px);
}
.dx-dropdown[data-side="top"] {
  --dx-dropdown-from: translateY(4px);
}
.dx-dropdown[data-side="left"] {
  --dx-dropdown-from: translateX(4px);
}
.dx-dropdown[data-side="right"] {
  --dx-dropdown-from: translateX(-4px);
}
.dx-dropdown__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 6px 9px;
  border-radius: var(--dx-radius-sm, 5px);
  color: var(--dx-ink, #211c19);
  font-size: 12.5px;
  line-height: 1.35;
  cursor: default;
  outline: none;
  user-select: none;
}
.dx-dropdown__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-dropdown__item[data-danger] {
  color: var(--dx-danger, #c2271a);
}
.dx-dropdown__item[data-danger][data-highlighted] {
  background: var(--dx-danger-bg, #fef2f2);
  color: var(--dx-danger, #c2271a);
}
.dx-dropdown__item[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}
.dx-dropdown__item--check {
  justify-content: flex-start;
  gap: 8px;
}
.dx-dropdown__check {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--dx-accent, #ff5722);
}
.dx-dropdown__text {
  flex: 1;
  min-width: 0;
}
.dx-dropdown__shortcut {
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11px;
  opacity: 0.85;
}
.dx-dropdown__label {
  padding: 6px 9px 4px;
  color: var(--dx-muted, #665b54);
  font-size: 10.5px;
  font-weight: 640;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dx-dropdown__separator {
  height: 1px;
  margin: 4px -5px;
  background: var(--dx-line, #ede4dd);
}
@keyframes dx-dropdown-in {
  from {
    opacity: 0;
    transform: var(--dx-dropdown-from, none) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes dx-dropdown-out {
  to {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-dropdown[data-state],
  .dx-dropdown__chevron {
    animation: none;
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-dropdown__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-dropdown { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-dropdown__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

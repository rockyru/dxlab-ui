<script setup lang="ts">
import {
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuItemIndicator,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRoot,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "reka-ui";

export interface DxContextMenuAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxContextMenuCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxContextMenuSeparator {
  type: "separator";
}
export interface DxContextMenuLabel {
  type: "label";
  label: string;
}
export type DxContextMenuEntry =
  | DxContextMenuAction
  | DxContextMenuCheckbox
  | DxContextMenuSeparator
  | DxContextMenuLabel;

const props = defineProps<{
  items: DxContextMenuEntry[];
  disabled?: boolean;
}>();

const emit = defineEmits<{
  select: [item: DxContextMenuAction, event: Event];
  "update:checked": [item: DxContextMenuCheckbox, checked: boolean];
  "update:open": [open: boolean];
}>();

const asAction = (e: DxContextMenuEntry) => e as DxContextMenuAction;
const asCheckbox = (e: DxContextMenuEntry) => e as DxContextMenuCheckbox;
const asLabel = (e: DxContextMenuEntry) => e as DxContextMenuLabel;
</script>

<template>
  <ContextMenuRoot @update:open="(v: boolean) => emit('update:open', v)">
    <ContextMenuTrigger as-child :disabled="props.disabled">
      <slot />
    </ContextMenuTrigger>
    <ContextMenuPortal>
      <ContextMenuContent :collision-padding="8" loop class="dx-context-menu">
        <template v-for="(entry, i) in props.items" :key="i">
          <ContextMenuSeparator v-if="entry.type === 'separator'" class="dx-context-menu__separator" />
          <ContextMenuLabel v-else-if="entry.type === 'label'" class="dx-context-menu__label">
            {{ asLabel(entry).label }}
          </ContextMenuLabel>
          <ContextMenuCheckboxItem
            v-else-if="entry.type === 'checkbox'"
            :model-value="asCheckbox(entry).checked"
            :disabled="asCheckbox(entry).disabled"
            class="dx-context-menu__item dx-context-menu__item--check"
            @update:model-value="(v: boolean | 'indeterminate') => emit('update:checked', asCheckbox(entry), v === true)"
          >
            <span class="dx-context-menu__check" aria-hidden="true">
              <ContextMenuItemIndicator>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </ContextMenuItemIndicator>
            </span>
            <span class="dx-context-menu__text">{{ asCheckbox(entry).label }}</span>
            <kbd v-if="asCheckbox(entry).shortcut" class="dx-context-menu__shortcut">{{ asCheckbox(entry).shortcut }}</kbd>
          </ContextMenuCheckboxItem>
          <ContextMenuItem
            v-else
            :disabled="asAction(entry).disabled"
            :data-danger="asAction(entry).danger ? '' : undefined"
            class="dx-context-menu__item"
            @select="(event: Event) => emit('select', asAction(entry), event)"
          >
            <span class="dx-context-menu__text">{{ asAction(entry).label }}</span>
            <kbd v-if="asAction(entry).shortcut" class="dx-context-menu__shortcut">{{ asAction(entry).shortcut }}</kbd>
          </ContextMenuItem>
        </template>
      </ContextMenuContent>
    </ContextMenuPortal>
  </ContextMenuRoot>
</template>

<style>
.dx-context-menu {
  z-index: var(--dx-z-popover, 75);
  min-width: 200px;
  max-height: var(--reka-context-menu-content-available-height);
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 28px rgba(33, 28, 25, 0.14);
  transform-origin: var(--reka-context-menu-content-transform-origin);
}
.dx-context-menu:focus {
  outline: none;
}
.dx-context-menu[data-state="open"] {
  animation: dx-context-menu-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-context-menu[data-state="closed"] {
  animation: dx-context-menu-out 0.1s ease-in forwards;
}
.dx-context-menu__item {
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
.dx-context-menu__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-context-menu__item[data-danger] {
  color: var(--dx-danger, #c2271a);
}
.dx-context-menu__item[data-danger][data-highlighted] {
  background: var(--dx-danger-bg, #fef2f2);
  color: var(--dx-danger, #c2271a);
}
.dx-context-menu__item[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}
.dx-context-menu__item--check {
  justify-content: flex-start;
  gap: 8px;
}
.dx-context-menu__check {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--dx-accent, #ff5722);
}
.dx-context-menu__text {
  flex: 1;
  min-width: 0;
}
.dx-context-menu__shortcut {
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11px;
  opacity: 0.85;
}
.dx-context-menu__label {
  padding: 6px 9px 4px;
  color: var(--dx-muted, #665b54);
  font-size: 10.5px;
  font-weight: 640;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dx-context-menu__separator {
  height: 1px;
  margin: 4px -5px;
  background: var(--dx-line, #ede4dd);
}
@keyframes dx-context-menu-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes dx-context-menu-out {
  to {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-context-menu[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-context-menu { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-context-menu__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

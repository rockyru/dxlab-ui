<script setup lang="ts">
import {
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarItemIndicator,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRoot,
  MenubarSeparator,
  MenubarTrigger,
} from "reka-ui";

export interface DxMenubarAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxMenubarCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  /** Controlled: update it from the checked-change handler, or the item will not toggle. */
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxMenubarSeparator {
  type: "separator";
}
export interface DxMenubarLabel {
  type: "label";
  label: string;
}
export type DxMenubarEntry = DxMenubarAction | DxMenubarCheckbox | DxMenubarSeparator | DxMenubarLabel;

export interface DxMenubarMenu {
  label: string;
  /** Identifies the menu (and is the open-state value); defaults to the label, so give it when labels repeat. */
  value?: string;
  items: DxMenubarEntry[];
  disabled?: boolean;
}

const props = defineProps<{
  menus: DxMenubarMenu[];
  /** Accessible name of the menubar. */
  ariaLabel?: string;
}>();

const emit = defineEmits<{
  select: [item: DxMenubarAction, menu: DxMenubarMenu, event: Event];
  "update:checked": [item: DxMenubarCheckbox, checked: boolean];
}>();

/** value (or label) of the open menu, or "" when all are closed. */
const open = defineModel<string>("open", { default: "" });

const asAction = (e: DxMenubarEntry) => e as DxMenubarAction;
const asCheckbox = (e: DxMenubarEntry) => e as DxMenubarCheckbox;
const asLabel = (e: DxMenubarEntry) => e as DxMenubarLabel;
</script>

<template>
  <MenubarRoot v-model="open" loop class="dx-menubar" :aria-label="props.ariaLabel">
    <MenubarMenu v-for="menu in props.menus" :key="menu.value ?? menu.label" :value="menu.value ?? menu.label">
      <MenubarTrigger class="dx-menubar__trigger" :disabled="menu.disabled">{{ menu.label }}</MenubarTrigger>
      <MenubarPortal>
        <MenubarContent align="start" :side-offset="6" :collision-padding="8" loop class="dx-menubar__content">
          <template v-for="(entry, i) in menu.items" :key="i">
            <MenubarSeparator v-if="entry.type === 'separator'" class="dx-menubar__separator" />
            <MenubarLabel v-else-if="entry.type === 'label'" class="dx-menubar__label">
              {{ asLabel(entry).label }}
            </MenubarLabel>
            <MenubarCheckboxItem
              v-else-if="entry.type === 'checkbox'"
              :model-value="asCheckbox(entry).checked"
              :disabled="asCheckbox(entry).disabled"
              class="dx-menubar__item dx-menubar__item--check"
              @update:model-value="(v: boolean | 'indeterminate') => emit('update:checked', asCheckbox(entry), v === true)"
            >
              <span class="dx-menubar__check" aria-hidden="true">
                <MenubarItemIndicator>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </MenubarItemIndicator>
              </span>
              <span class="dx-menubar__text">{{ asCheckbox(entry).label }}</span>
              <kbd v-if="asCheckbox(entry).shortcut" class="dx-menubar__shortcut">{{ asCheckbox(entry).shortcut }}</kbd>
            </MenubarCheckboxItem>
            <MenubarItem
              v-else
              :disabled="asAction(entry).disabled"
              :data-danger="asAction(entry).danger ? '' : undefined"
              class="dx-menubar__item"
              @select="(event: Event) => emit('select', asAction(entry), menu, event)"
            >
              <span class="dx-menubar__text">{{ asAction(entry).label }}</span>
              <kbd v-if="asAction(entry).shortcut" class="dx-menubar__shortcut">{{ asAction(entry).shortcut }}</kbd>
            </MenubarItem>
          </template>
        </MenubarContent>
      </MenubarPortal>
    </MenubarMenu>
  </MenubarRoot>
</template>

<style>
.dx-menubar {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
}
.dx-menubar__trigger {
  padding: 5px 10px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 12.5px;
  font-weight: 580;
  cursor: default;
  outline: none;
  user-select: none;
}
.dx-menubar__trigger[data-highlighted],
.dx-menubar__trigger[data-state="open"] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-menubar__trigger:focus-visible {
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-menubar__trigger[data-disabled] {
  opacity: 0.5;
}
.dx-menubar__content {
  z-index: var(--dx-z-popover, 75);
  min-width: 210px;
  max-height: var(--reka-menubar-content-available-height);
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 28px rgba(33, 28, 25, 0.14);
  transform-origin: var(--reka-menubar-content-transform-origin);
}
.dx-menubar__content:focus {
  outline: none;
}
.dx-menubar__content[data-state="open"] {
  animation: dx-menubar-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-menubar__item {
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
.dx-menubar__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-menubar__item[data-danger] {
  color: var(--dx-danger, #c2271a);
}
.dx-menubar__item[data-danger][data-highlighted] {
  background: var(--dx-danger-bg, #fef2f2);
  color: var(--dx-danger, #c2271a);
}
.dx-menubar__item[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}
.dx-menubar__item--check {
  justify-content: flex-start;
  gap: 8px;
}
.dx-menubar__check {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--dx-accent, #ff5722);
}
.dx-menubar__text {
  flex: 1;
  min-width: 0;
}
.dx-menubar__shortcut {
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11px;
  opacity: 0.85;
}
.dx-menubar__label {
  padding: 6px 9px 4px;
  color: var(--dx-muted, #665b54);
  font-size: 10.5px;
  font-weight: 640;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dx-menubar__separator {
  height: 1px;
  margin: 4px -5px;
  background: var(--dx-line, #ede4dd);
}
@keyframes dx-menubar-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-menubar__content[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-menubar { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-menubar__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-menubar__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-menubar__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

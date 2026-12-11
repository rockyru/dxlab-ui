<script setup lang="ts">
import { computed, useId } from "vue";
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from "reka-ui";

export interface DxSelectOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    options: (string | DxSelectOption)[];
    label?: string;
    description?: string;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    ariaLabel?: string;
  }>(),
  { placeholder: "Select an option" },
);

const model = defineModel<string>();
const id = useId();

const items = computed<DxSelectOption[]>(() =>
  props.options.map((o) => (typeof o === "string" ? { value: o, label: o } : o)),
);
</script>

<template>
  <div class="dx-select" :data-disabled="props.disabled ? '' : undefined">
    <span v-if="props.label" :id="`${id}-label`" class="dx-select__label">{{ props.label }}</span>
    <SelectRoot v-model="model" :name="props.name" :disabled="props.disabled" :required="props.required">
      <SelectTrigger
        :id="id"
        class="dx-select__trigger"
        :aria-labelledby="props.label ? `${id}-label` : undefined"
        :aria-label="props.label ? undefined : props.ariaLabel"
        :aria-describedby="props.description ? `${id}-desc` : undefined"
      >
        <SelectValue class="dx-select__value" :placeholder="props.placeholder" />
        <svg class="dx-select__caret" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </SelectTrigger>
      <SelectPortal>
        <SelectContent position="popper" side="bottom" :side-offset="6" class="dx-select__content">
          <SelectViewport class="dx-select__viewport">
            <SelectItem
              v-for="o in items"
              :key="o.value"
              :value="o.value"
              :disabled="o.disabled"
              class="dx-select__item"
            >
              <SelectItemIndicator class="dx-select__indicator">
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </SelectItemIndicator>
              <SelectItemText class="dx-select__item-text">{{ o.label }}</SelectItemText>
              <span v-if="o.hint" class="dx-select__hint">{{ o.hint }}</span>
            </SelectItem>
          </SelectViewport>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
    <span v-if="props.description" :id="`${id}-desc`" class="dx-select__desc">{{ props.description }}</span>
  </div>
</template>

<style>
.dx-select {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-select[data-disabled] {
  opacity: 0.55;
}
.dx-select__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-select__desc {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
}
.dx-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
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
.dx-select__trigger:hover:not([data-disabled]) {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-select__trigger:focus-visible,
.dx-select__trigger[data-state="open"] {
  outline: none;
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-select__trigger[data-disabled] {
  cursor: not-allowed;
}
.dx-select__trigger[data-placeholder] .dx-select__value {
  color: var(--dx-muted, #665b54);
}
.dx-select__value {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-select__caret {
  flex-shrink: 0;
  color: var(--dx-muted, #665b54);
  transition: transform 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-select__trigger[data-state="open"] .dx-select__caret {
  transform: rotate(180deg);
}
.dx-select__content {
  z-index: var(--dx-z-popover, 75);
  width: var(--reka-select-trigger-width);
  min-width: 160px;
  max-height: min(320px, var(--reka-select-content-available-height, 320px));
  overflow: hidden;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 32px -12px rgba(33, 28, 25, 0.22), 0 2px 6px rgba(33, 28, 25, 0.06);
  transform-origin: var(--reka-select-content-transform-origin);
}
.dx-select__content[data-state="open"] {
  animation: dx-select-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-select__viewport {
  padding: 4px;
}
.dx-select__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px 7px 28px;
  border-radius: var(--dx-radius-sm, 5px);
  font-size: 13px;
  outline: none;
  cursor: pointer;
  user-select: none;
}
.dx-select__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-select__item[data-state="checked"] {
  font-weight: 600;
}
.dx-select__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}
.dx-select__indicator {
  position: absolute;
  left: 9px;
  display: inline-flex;
  color: var(--dx-accent, #ff5722);
}
.dx-select__item-text {
  flex: 1;
  min-width: 0;
}
.dx-select__hint {
  margin-left: auto;
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
@keyframes dx-select-in {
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
  .dx-select__trigger,
  .dx-select__caret {
    transition: none;
  }
  .dx-select__content[data-state="open"] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-select__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-select__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-select__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

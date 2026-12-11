<script setup lang="ts">
import { computed, useId } from "vue";
import {
  ComboboxAnchor,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxTrigger,
  ComboboxViewport,
} from "reka-ui";

export interface DxComboboxOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    options: (string | DxComboboxOption)[];
    label?: string;
    description?: string;
    placeholder?: string;
    emptyText?: string;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    ariaLabel?: string;
  }>(),
  { placeholder: "Search…", emptyText: "No matches" },
);

const model = defineModel<string>();
const id = useId();

const items = computed<DxComboboxOption[]>(() =>
  props.options.map((o) => (typeof o === "string" ? { value: o, label: o } : o)),
);

function displayValue(value: unknown) {
  return items.value.find((o) => o.value === value)?.label ?? "";
}
</script>

<template>
  <div class="dx-combobox" :data-disabled="props.disabled ? '' : undefined">
    <label v-if="props.label" :for="id" class="dx-combobox__label">{{ props.label }}</label>
    <ComboboxRoot
      v-model="model"
      :name="props.name"
      :disabled="props.disabled"
      :required="props.required"
      open-on-click
    >
      <ComboboxAnchor class="dx-combobox__anchor">
        <ComboboxInput
          :id="id"
          class="dx-combobox__input"
          :display-value="displayValue"
          :placeholder="props.placeholder"
          :aria-label="props.label ? undefined : props.ariaLabel"
          :aria-describedby="props.description ? `${id}-desc` : undefined"
        />
        <ComboboxTrigger class="dx-combobox__trigger" tabindex="-1" aria-label="Show options">
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </ComboboxTrigger>
      </ComboboxAnchor>
      <ComboboxPortal>
        <ComboboxContent position="popper" side="bottom" :side-offset="6" class="dx-combobox__content">
          <ComboboxViewport class="dx-combobox__viewport">
            <ComboboxEmpty class="dx-combobox__empty">{{ props.emptyText }}</ComboboxEmpty>
            <ComboboxItem
              v-for="o in items"
              :key="o.value"
              :value="o.value"
              :text-value="o.label"
              :disabled="o.disabled"
              class="dx-combobox__item"
            >
              <ComboboxItemIndicator class="dx-combobox__indicator">
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </ComboboxItemIndicator>
              <span class="dx-combobox__item-text">{{ o.label }}</span>
              <span v-if="o.hint" class="dx-combobox__hint">{{ o.hint }}</span>
            </ComboboxItem>
          </ComboboxViewport>
        </ComboboxContent>
      </ComboboxPortal>
    </ComboboxRoot>
    <span v-if="props.description" :id="`${id}-desc`" class="dx-combobox__desc">{{ props.description }}</span>
  </div>
</template>

<style>
.dx-combobox {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-combobox[data-disabled] {
  opacity: 0.55;
}
.dx-combobox__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-combobox__desc {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
}
.dx-combobox__anchor {
  display: flex;
  align-items: center;
  border: 1px solid var(--dx-border-input, #8f8178);
  border-radius: var(--dx-radius-sm, 5px);
  background: var(--dx-paper, #ffffff);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.dx-combobox__anchor:hover {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-combobox__anchor:focus-within {
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-combobox__input {
  flex: 1;
  min-width: 0;
  padding: 8px 11px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13.5px;
}
.dx-combobox__input::placeholder {
  color: var(--dx-muted, #665b54);
  opacity: 0.8;
}
.dx-combobox__input:disabled {
  cursor: not-allowed;
}
.dx-combobox__trigger {
  display: inline-flex;
  align-items: center;
  align-self: stretch;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
}
.dx-combobox__trigger svg {
  transition: transform 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-combobox__trigger[data-state="open"] svg {
  transform: rotate(180deg);
}
.dx-combobox__content {
  z-index: var(--dx-z-popover, 75);
  width: var(--reka-combobox-trigger-width);
  min-width: 180px;
  max-height: min(300px, var(--reka-combobox-content-available-height, 300px));
  overflow: hidden;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 32px -12px rgba(33, 28, 25, 0.22), 0 2px 6px rgba(33, 28, 25, 0.06);
  transform-origin: var(--reka-combobox-content-transform-origin);
}
.dx-combobox__content[data-state="open"] {
  animation: dx-combobox-in 0.14s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-combobox__viewport {
  padding: 4px;
}
.dx-combobox__empty {
  padding: 10px;
  color: var(--dx-muted, #665b54);
  font-size: 12.5px;
  text-align: center;
}
.dx-combobox__item {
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
.dx-combobox__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-combobox__item[data-state="checked"] {
  font-weight: 600;
}
.dx-combobox__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}
.dx-combobox__indicator {
  position: absolute;
  left: 9px;
  display: inline-flex;
  color: var(--dx-accent, #ff5722);
}
.dx-combobox__item-text {
  flex: 1;
  min-width: 0;
}
.dx-combobox__hint {
  margin-left: auto;
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11.5px;
}
@keyframes dx-combobox-in {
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
  .dx-combobox__anchor,
  .dx-combobox__trigger svg {
    transition: none;
  }
  .dx-combobox__content[data-state="open"] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-combobox__anchor { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-combobox__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-combobox__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>

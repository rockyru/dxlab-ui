<script setup lang="ts">
import { computed } from "vue";
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from "reka-ui";

export interface DxAccordionItem {
  /** Stable key for v-model and the body slot name. Defaults to the 1-based index ("1", "2", ...). */
  value?: string;
  title: string;
  body?: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    items: DxAccordionItem[];
    type?: "single" | "multiple";
    collapsible?: boolean;
    numbered?: boolean;
    disabled?: boolean;
  }>(),
  { type: "single", collapsible: true, numbered: true },
);

/** Open item value ("single") or values ("multiple"). */
const model = defineModel<string | string[]>();

const normalized = computed(() =>
  props.items.map((it, i) => ({
    ...it,
    key: it.value ?? String(i + 1),
    index: String(i + 1).padStart(2, "0"),
  })),
);

function onUpdate(value: string | string[] | undefined) {
  model.value = value;
}
</script>

<template>
  <AccordionRoot
    :type="props.type"
    :model-value="model"
    :collapsible="props.collapsible"
    :disabled="props.disabled"
    class="dx-accordion"
    @update:model-value="onUpdate"
  >
    <AccordionItem
      v-for="it in normalized"
      :key="it.key"
      :value="it.key"
      :disabled="it.disabled"
      class="dx-accordion__item"
    >
      <AccordionHeader as="h3" class="dx-accordion__header">
        <AccordionTrigger class="dx-accordion__trigger">
          <span v-if="props.numbered" class="dx-accordion__index" aria-hidden="true">{{ it.index }}</span>
          <span class="dx-accordion__title">{{ it.title }}</span>
          <span class="dx-accordion__chevron" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="dx-accordion__content">
        <div class="dx-accordion__panel" :data-numbered="props.numbered ? '' : undefined">
          <slot :name="it.key" :item="it">{{ it.body }}</slot>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>

<style>
.dx-accordion {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.dx-accordion__item {
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-lg, 10px);
  background: var(--dx-paper, #ffffff);
  transition: border-color 0.15s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1)),
    background-color 0.15s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-accordion__item:hover:not([data-disabled]) {
  border-color: var(--dx-border-strong, #d9ccc3);
}
.dx-accordion__item[data-state="open"] {
  background: var(--dx-surface-subtle, #faf8f6);
}
.dx-accordion__item[data-disabled] {
  opacity: 0.55;
}
.dx-accordion__header {
  margin: 0;
  font: inherit;
}
.dx-accordion__trigger {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  border: 0;
  border-radius: var(--dx-radius-lg, 10px);
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13.5px;
  font-weight: 620;
  text-align: left;
  cursor: pointer;
}
.dx-accordion__trigger[data-disabled] {
  cursor: not-allowed;
}
.dx-accordion__trigger:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: -2px;
}
.dx-accordion__index {
  flex: none;
  color: var(--dx-accent-ink, #bd380f);
  font-size: 11.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.dx-accordion__title {
  flex: 1;
}
.dx-accordion__chevron {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  color: var(--dx-muted, #665b54);
  transition: transform 0.2s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-accordion__trigger[data-state="open"] .dx-accordion__chevron {
  color: var(--dx-ink, #211c19);
  transform: rotate(180deg);
}
.dx-accordion__content {
  overflow: hidden;
}
.dx-accordion__content[data-state="open"] {
  animation: dx-accordion-down 0.2s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-accordion__content[data-state="closed"] {
  animation: dx-accordion-up 0.16s ease-out;
}
.dx-accordion__panel {
  padding: 0 14px 14px;
  color: var(--dx-muted, #665b54);
  font-size: 13px;
  line-height: 1.6;
}
.dx-accordion__panel[data-numbered] {
  padding-left: 38px;
}
@keyframes dx-accordion-down {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}
@keyframes dx-accordion-up {
  from {
    height: var(--reka-accordion-content-height);
  }
  to {
    height: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-accordion__item,
  .dx-accordion__chevron {
    transition: none;
  }
  .dx-accordion__content[data-state="open"],
  .dx-accordion__content[data-state="closed"] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-accordion__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-accordion__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-accordion__chevron { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>

<script lang="ts">
import { defineComponent, h, mergeProps, type Component } from "vue";
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from "reka-ui";

export interface DxTabItem {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

/** Root part: holds the active value (v-model / default-value) and the look. */
export const DxTabsRoot = defineComponent({
  name: "DxTabsRoot",
  inheritAttrs: false,
  props: {
    variant: { type: String as () => "underline" | "pills", default: "underline" },
    size: { type: String as () => "sm" | "md", default: "md" },
    /** Shrink to the tab row's width and drop the gap above the panels. */
    inline: { type: Boolean, default: false },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        TabsRoot,
        mergeProps(attrs, {
          class: "dx-tabs",
          "data-variant": props.variant,
          "data-size": props.size,
          "data-inline": props.inline ? "" : undefined,
        }),
        slots,
      );
  },
});

/** The row of tabs. Give it an aria-label. */
export const DxTabsList = defineComponent({
  name: "DxTabsList",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(TabsList, mergeProps({ loop: true }, attrs, { class: "dx-tabs__list" }), {
        default: () => [h(TabsIndicator, { class: "dx-tabs__indicator" }), slots.default?.()],
      });
  },
});

/** One tab. Put a DxTabsBadge inside for a count. */
export const DxTabsTrigger = defineComponent({
  name: "DxTabsTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(TabsTrigger as Component, mergeProps(attrs, { class: "dx-tabs__trigger" }), slots);
  },
});

/** Small count pill inside a DxTabsTrigger. */
export const DxTabsBadge = defineComponent({
  name: "DxTabsBadge",
  setup(_, { slots }) {
    return () => h("span", { class: "dx-tabs__badge" }, slots.default?.());
  },
});

/** The panel shown while its value is active. */
export const DxTabsContent = defineComponent({
  name: "DxTabsContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(TabsContent as Component, mergeProps(attrs, { class: "dx-tabs__content" }), slots);
  },
});
</script>

<script setup lang="ts">
// Ready-made tabs from an `items` array. For custom triggers or panels,
// compose DxTabsRoot, DxTabsList, DxTabsTrigger and DxTabsContent instead.
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    items: (string | DxTabItem)[];
    variant?: "underline" | "pills";
    size?: "sm" | "md";
    inline?: boolean;
    activationMode?: "automatic" | "manual";
    ariaLabel?: string;
  }>(),
  { variant: "underline", size: "md", activationMode: "automatic", ariaLabel: "Section tabs" },
);

const model = defineModel<string>();

const normalized = computed<DxTabItem[]>(() =>
  props.items.map((item) => (typeof item === "string" ? { value: item, label: item } : item)),
);

function onUpdate(value: string | number) {
  model.value = String(value);
}
</script>

<template>
  <DxTabsRoot
    :model-value="model"
    :default-value="normalized[0]?.value"
    :activation-mode="props.activationMode"
    :variant="props.variant"
    :size="props.size"
    :inline="props.inline"
    @update:model-value="onUpdate"
  >
    <DxTabsList :aria-label="props.ariaLabel">
      <DxTabsTrigger v-for="it in normalized" :key="it.value" :value="it.value" :disabled="it.disabled">
        <span class="dx-tabs__label">{{ it.label }}</span>
        <DxTabsBadge v-if="it.badge !== undefined">{{ it.badge }}</DxTabsBadge>
      </DxTabsTrigger>
    </DxTabsList>
    <template v-for="it in normalized" :key="it.value">
      <DxTabsContent v-if="$slots[it.value]" :value="it.value">
        <slot :name="it.value" :item="it" />
      </DxTabsContent>
    </template>
  </DxTabsRoot>
</template>

<style>
.dx-tabs {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
}
.dx-tabs[data-inline] {
  width: auto;
  max-width: 100%;
  gap: 0;
}
.dx-tabs__list {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
  overflow-x: auto;
}
.dx-tabs[data-size="sm"] .dx-tabs__list {
  gap: 4px;
}
.dx-tabs[data-variant="pills"] .dx-tabs__list {
  border-bottom: 0;
}
.dx-tabs__trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px 10px;
  border: 0;
  background: transparent;
  color: var(--dx-muted, #665b54);
  font: inherit;
  font-size: 13px;
  font-weight: 560;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.dx-tabs[data-size="sm"] .dx-tabs__trigger {
  padding: 5px 8px 6px;
  font-size: 12.5px;
}
.dx-tabs__trigger:hover:not([data-disabled]) {
  color: var(--dx-ink, #211c19);
}
.dx-tabs__trigger[data-state="active"] {
  color: var(--dx-ink, #211c19);
  font-weight: 630;
}
.dx-tabs__trigger:focus-visible {
  outline: none;
  border-radius: var(--dx-radius-sm, 5px);
  box-shadow: inset 0 0 0 2px var(--dx-accent-soft, #ffe2d2);
}
.dx-tabs__trigger[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}
.dx-tabs__indicator {
  position: absolute;
  left: 0;
  bottom: 0;
  width: var(--reka-tabs-indicator-size);
  height: 2px;
  background: var(--dx-accent, #ff5722);
  transform: translateX(var(--reka-tabs-indicator-position));
  transition: width 0.24s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1)),
    transform 0.24s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-tabs[data-variant="pills"] .dx-tabs__indicator {
  display: none;
}
.dx-tabs[data-variant="pills"] .dx-tabs__trigger {
  padding: 6px 12px;
  border-radius: 999px;
}
.dx-tabs[data-variant="pills"][data-size="sm"] .dx-tabs__trigger {
  padding: 4px 9px;
}
.dx-tabs[data-variant="pills"] .dx-tabs__trigger[data-state="active"] {
  background: var(--dx-ink, #211c19);
  color: var(--dx-paper, #ffffff);
}
.dx-tabs[data-variant="pills"] .dx-tabs__trigger:focus-visible {
  border-radius: 999px;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-tabs__badge {
  padding: 1px 6px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: 999px;
  background: var(--dx-surface-subtle, #faf8f6);
  color: var(--dx-muted, #665b54);
  font-size: 11px;
  font-weight: 560;
}
.dx-tabs[data-variant="pills"] .dx-tabs__trigger[data-state="active"] .dx-tabs__badge {
  border-color: transparent;
  background: rgba(255, 255, 255, 0.16);
  color: inherit;
}
.dx-tabs__content {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  line-height: 1.6;
}
.dx-tabs__content:focus-visible {
  outline: none;
  border-radius: var(--dx-radius-md, 8px);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
@media (prefers-reduced-motion: reduce) {
  .dx-tabs__trigger,
  .dx-tabs__indicator {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-tabs__trigger:focus-visible { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-tabs[data-variant="pills"] .dx-tabs__trigger { corner-shape: round; border-radius: 999px; }
  .dx-tabs[data-variant="pills"] .dx-tabs__trigger:focus-visible { corner-shape: round; border-radius: 999px; }
  .dx-tabs__badge { corner-shape: round; border-radius: 999px; }
  .dx-tabs__content:focus-visible { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
}
/* squircle:end */
</style>

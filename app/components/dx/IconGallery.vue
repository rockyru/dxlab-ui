<script setup lang="ts">
import {
  dxIcons,
  type DxIconCategory,
  type DxIconName,
} from "~/data/ui/icons";

const props = withDefaults(
  defineProps<{
    compact?: boolean;
  }>(),
  { compact: false },
);

const query = ref("");
const category = ref<"All" | DxIconCategory>("All");
const copied = ref<DxIconName | "">("");

const categories: ("All" | DxIconCategory)[] = [
  "All",
  "Controls & Inputs",
  "Navigation & Layout",
  "Display & Feedback",
  "Charts & Data",
  "Agentic & System",
];

const visibleIcons = computed(() => {
  if (props.compact) {
    return dxIcons.slice(0, 12);
  }
  const q = query.value.trim().toLowerCase();
  return dxIcons.filter((item) => {
    if (category.value !== "All" && item.category !== category.value) {
      return false;
    }
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.label.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
});

async function copyUsage(name: DxIconName) {
  try {
    await navigator.clipboard.writeText(`<DxIcon name="${name}" />`);
    copied.value = name;
    setTimeout(() => {
      if (copied.value === name) copied.value = "";
    }, 1400);
  } catch {
    copied.value = "";
  }
}
</script>

<template>
  <div class="dx-icon-gallery">
    <div v-if="!compact" class="dx-icon-gallery-bar">
      <DxInput
        v-model="query"
        clearable
        :placeholder="`Filter ${dxIcons.length} icons by name or category...`"
      />
      <DxTabs
        v-model="category"
        size="sm"
        aria-label="Filter icons by category"
        :items="categories"
      />
    </div>

    <div :class="['dx-icon-grid', { 'is-compact': compact }]">
      <button
        v-for="item in visibleIcons"
        :key="item.name"
        type="button"
        :title="`Copy <DxIcon name=&quot;${item.name}&quot; />`"
        :class="['dx-icon-tile', { 'is-copied': copied === item.name }]"
        @click="copyUsage(item.name)"
      >
        <DxIcon :name="item.name" :size="compact ? 18 : 20" />
        <span class="dx-icon-tile-name">
          {{ copied === item.name ? "Copied" : item.name }}
        </span>
      </button>
    </div>

    <p
      v-if="!compact && !visibleIcons.length"
      style="margin: 8px 0 0; text-align: center; font-size: 13px; color: var(--dx-muted)"
    >
      No icons match "{{ query }}".
    </p>
  </div>
</template>

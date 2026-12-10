<script setup lang="ts">
import { dxIconMap, type DxIconName } from "~/data/ui/icons";

const props = withDefaults(
  defineProps<{
    name: DxIconName;
    size?: number;
    strokeWidth?: number;
    label?: string;
  }>(),
  {
    size: 16,
    strokeWidth: 1.5,
    label: "",
  },
);

const paths = computed(() => dxIconMap[props.name]?.paths ?? dxIconMap.icon.paths);
</script>

<template>
  <svg
    class="dx-icon"
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path
      v-for="(d, idx) in paths"
      :key="idx"
      :d="d"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

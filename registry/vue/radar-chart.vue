<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ axes: { label: string; score: number }[] }>();
const polygon = computed(() =>
  props.axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / props.axes.length - Math.PI / 2;
    const r = (a.score / 100) * 42;
    return `${(60 + Math.cos(angle) * r).toFixed(1)},${(60 + Math.sin(angle) * r).toFixed(1)}`;
  }).join(" "),
);
</script>
<template>
  <svg width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="42" fill="none" stroke="var(--dx-line)" />
    <circle cx="60" cy="60" r="24" fill="none" stroke="var(--dx-line)" stroke-dasharray="2 2" />
    <polygon :points="polygon" fill="rgba(255,87,34,0.22)" style="stroke:var(--dx-accent,#FF5722)" stroke-width="2" />
  </svg>
</template>

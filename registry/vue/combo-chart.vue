<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ bars: number[]; line: number[] }>();
const max = computed(() => Math.max(1, ...props.bars, ...props.line));
</script>
<template>
  <svg viewBox="0 0 240 96" style="width:100%;height:104px">
    <rect v-for="(b, i) in props.bars" :key="i" :x="i * (240 / props.bars.length) + 6" :y="90 - (b / max) * 76" width="22" :height="(b / max) * 76" rx="4" fill="var(--dx-accent-soft)" />
    <polyline :points="props.line.map((v, i) => `${i * (240 / props.line.length) + 17},${90 - (v / max) * 76}`).join(' ')" fill="none" stroke="var(--dx-ink)" stroke-width="2.2" stroke-linecap="round" />
  </svg>
</template>

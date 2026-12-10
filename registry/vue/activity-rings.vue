<script setup lang="ts">
defineProps<{ rings: { label: string; percent: number; color: string }[] }>();
</script>
<template>
  <div style="display:flex;align-items:center;gap:18px">
    <svg width="96" height="96" viewBox="0 0 96 96">
      <template v-for="(r, i) in rings" :key="r.label">
        <circle cx="48" cy="48" :r="38 - i * 10" fill="none" stroke="var(--dx-line)" stroke-width="6" />
        <circle cx="48" cy="48" :r="38 - i * 10" fill="none" :stroke="r.color" stroke-width="6" stroke-linecap="round" :stroke-dasharray="2 * Math.PI * (38 - i * 10)" :stroke-dashoffset="2 * Math.PI * (38 - i * 10) * (1 - r.percent / 100)" transform="rotate(-90 48 48)" />
      </template>
    </svg>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:12px">
      <div v-for="r in rings" :key="r.label"><strong>{{ r.percent }}%</strong> {{ r.label }}</div>
    </div>
  </div>
</template>

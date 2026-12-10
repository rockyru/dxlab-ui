<script setup lang="ts">
import DxChartCard from "./chart-card.vue";
import DxMetricCard from "./metric-card.vue";
</script>

<template>
  <div style="display:flex;flex-direction:column;gap:14px">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px">
      <DxMetricCard label="Edge Requests" value="1.42M" delta="+22.4%" trend="up" />
      <DxMetricCard label="Registry Pulls" value="38.9k" delta="+41.0%" trend="up" />
    </div>
    <DxChartCard title="Daily CLI Installs" unit="adds" :series="[{ label: 'Mon', value: 320 }, { label: 'Tue', value: 410 }, { label: 'Wed', value: 380 }, { label: 'Thu', value: 520 }, { label: 'Fri', value: 610 }]" />
  </div>
</template>

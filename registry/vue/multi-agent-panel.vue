<script setup lang="ts">
import DxBadge from "./badge.vue";
defineProps<{ agents: { role: string; model: string; task: string; state: "working" | "done" }[] }>();
</script>
<template>
  <div style="display:grid;gap:8px;width:100%">
    <div v-for="a in agents" :key="a.role" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--dx-line);border-radius:10px;background:var(--dx-paper)">
      <div>
        <strong style="font-size:13px;display:block">{{ a.role }}</strong>
        <small style="color:var(--dx-muted)">{{ a.task }}</small>
      </div>
      <DxBadge :tone="a.state === 'working' ? 'accent' : 'success'" dot :pulse="a.state === 'working'">{{ a.model }}</DxBadge>
    </div>
  </div>
</template>

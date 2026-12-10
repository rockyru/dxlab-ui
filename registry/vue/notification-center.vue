<script setup lang="ts">
import { ref } from "vue";
import DxCard from "./card.vue";
const items = ref([
  { id: "1", title: "ui.dxlab.cloud deployed to Manila edge", time: "2m ago", unread: true },
  { id: "2", title: "Agent completed 59 registry schemas", time: "14m ago", unread: true },
]);
function markAll() { items.value = items.value.map((i) => ({ ...i, unread: false })); }
</script>
<template>
  <DxCard title="Notifications">
    <template #actions><button type="button" style="font-size:12px;color:var(--dx-accent-ink)" @click="markAll">Mark all read</button></template>
    <div style="display:flex;flex-direction:column;gap:10px">
      <div v-for="n in items" :key="n.id" style="display:flex;justify-content:space-between;gap:10px;font-size:12.5px">
        <span><strong v-if="n.unread" style="color:var(--dx-accent)">● </strong>{{ n.title }}</span>
        <small style="color:var(--dx-muted)">{{ n.time }}</small>
      </div>
    </div>
  </DxCard>
</template>

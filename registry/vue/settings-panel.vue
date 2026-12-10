<script setup lang="ts">
import { ref } from "vue";
import DxCard from "./card.vue";
import DxSwitch from "./switch.vue";
const reveal = ref(false);
const strict = ref(true);
</script>
<template>
  <DxCard kicker="Security" title="Scoped Edge API Token">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border:1px solid var(--dx-line);border-radius:8px;font-family:var(--dx-mono);font-size:12px">
        <span>{{ reveal ? "dx_live_98a4c210e77b4f19c" : "dx_live_••••••••••••f19c" }}</span>
        <button type="button" style="color:var(--dx-accent-ink)" @click="reveal = !reveal">{{ reveal ? "Hide" : "Reveal" }}</button>
      </div>
      <DxSwitch v-model="strict" label="Enforce IP & Hostname allowlist" />
    </div>
  </DxCard>
</template>

<script setup lang="ts">
import DxCard from "./card.vue";
import DxProgress from "./progress.vue";
</script>

<template>
  <div style="display:flex;flex-direction:column;gap:14px">
    <DxCard kicker="Current Plan" title="DXLAB Pro · $24/mo" footer="Next renewal Jan 1, 2027">
      <DxProgress label="Included AI Agent Tokens (3.4M / 5M)" :value="68" />
    </DxCard>
  </div>
</template>

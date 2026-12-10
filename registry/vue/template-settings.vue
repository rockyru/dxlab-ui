<script setup lang="ts">
import DxCard from "./card.vue";
import DxInput from "./input.vue";
import DxSwitch from "./switch.vue";
</script>

<template>
  <DxCard kicker="Organization" title="Workspace & Edge Security">
    <div style="display:flex;flex-direction:column;gap:12px">
      <DxInput model-value="ui.dxlab.cloud" label="Custom Registry Domain" prefix="https://" mono />
      <DxSwitch :model-value="true" label="Require signed commits on registry publish" />
    </div>
  </DxCard>
</template>

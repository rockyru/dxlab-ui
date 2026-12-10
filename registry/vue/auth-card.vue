<script setup lang="ts">
import { ref } from "vue";
import DxButton from "./button.vue";
import DxCard from "./card.vue";
import DxInput from "./input.vue";
const email = ref("");
</script>
<template>
  <DxCard kicker="Workspace Access" title="Sign in to DXLAB">
    <form style="display:flex;flex-direction:column;gap:12px" @submit.prevent>
      <DxButton variant="dark" block>Continue with GitHub</DxButton>
      <DxInput v-model="email" type="email" label="Work email" placeholder="you@company.com" />
      <DxButton variant="primary" type="submit" block>Send magic link</DxButton>
    </form>
  </DxCard>
</template>

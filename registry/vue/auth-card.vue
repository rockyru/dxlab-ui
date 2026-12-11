<script setup lang="ts">
import { ref } from "vue";
import DxButton from "./button.vue";
import DxCard from "./card.vue";
import DxInput from "./input.vue";

const props = withDefaults(
  defineProps<{ heading?: string; kicker?: string; providerLabel?: string; submitLabel?: string }>(),
  {
    heading: "Sign in",
    kicker: "Workspace access",
    providerLabel: "Continue with GitHub",
    submitLabel: "Send magic link",
  },
);
const emit = defineEmits<{ submit: [email: string]; provider: [] }>();
const email = ref("");
</script>

<template>
  <DxCard :kicker="props.kicker" :title="props.heading">
    <form class="dx-auth-card__form" @submit.prevent="emit('submit', email)">
      <DxButton v-if="props.providerLabel" type="button" variant="dark" block @click="emit('provider')">{{ props.providerLabel }}</DxButton>
      <DxInput v-model="email" type="email" label="Work email" placeholder="you@company.com" required />
      <DxButton variant="primary" type="submit" block>{{ props.submitLabel }}</DxButton>
    </form>
  </DxCard>
</template>

<style>
.dx-auth-card__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

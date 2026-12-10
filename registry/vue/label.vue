<script setup lang="ts">
import { Label } from "reka-ui";

const props = defineProps<{
  for?: string;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
}>();
</script>

<template>
  <Label :for="props.for" class="dx-label" :data-disabled="props.disabled ? '' : undefined">
    <slot />
    <span v-if="props.required" class="dx-label__required" aria-hidden="true">*</span>
    <span v-else-if="props.optional" class="dx-label__optional">(optional)</span>
  </Label>
</template>

<style>
.dx-label {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  cursor: default;
  user-select: none;
}
.dx-label[data-disabled] {
  cursor: not-allowed;
  opacity: 0.55;
}
.dx-label__required {
  color: var(--dx-accent-ink, #bd380f);
}
.dx-label__optional {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
  font-weight: 500;
}
</style>

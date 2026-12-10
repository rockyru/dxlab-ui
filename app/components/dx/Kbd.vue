<script setup lang="ts">
const props = defineProps<{
  keys: string | string[];
}>();

const list = computed(() =>
  Array.isArray(props.keys)
    ? props.keys
    : props.keys
        .split("+")
        .map((k) => k.trim())
        .filter(Boolean),
);
</script>

<template>
  <span class="dx-kbd-group">
    <template v-for="(keyLabel, index) in list" :key="`${keyLabel}-${index}`">
      <span v-if="index > 0" class="dx-kbd-plus" aria-hidden="true">+</span>
      <kbd class="dx-kbd">{{ keyLabel }}</kbd>
    </template>
  </span>
</template>

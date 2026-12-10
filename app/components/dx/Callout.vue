<script setup lang="ts">
export type DxCalloutTone = "info" | "tip" | "success" | "warning" | "danger";

withDefaults(
  defineProps<{
    tone?: DxCalloutTone;
    title?: string;
    description?: string;
    dismissible?: boolean;
  }>(),
  {
    tone: "tip",
    title: "",
    description: "",
    dismissible: false,
  },
);

defineEmits<{
  dismiss: [];
}>();
</script>

<template>
  <aside
    :role="tone === 'danger' || tone === 'warning' ? 'alert' : 'note'"
    :class="['dx-callout', tone !== 'info' ? `dx-callout-${tone}` : '']"
  >
    <span class="dx-callout-icon" aria-hidden="true">
      <UiIcon
        :name="tone === 'success' ? 'check' : tone === 'tip' ? 'spark' : 'info'"
        :size="14"
      />
    </span>
    <div class="dx-callout-body">
      <strong v-if="title" class="dx-callout-title">{{ title }}</strong>
      <p v-if="description" class="dx-callout-text">{{ description }}</p>
      <slot />
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="dx-modal-close"
      aria-label="Dismiss message"
      @click="$emit('dismiss')"
    >
      <UiIcon name="close" :size="13" />
    </button>
  </aside>
</template>

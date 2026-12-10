<script setup lang="ts">
withDefaults(
  defineProps<{
    kicker?: string;
    title?: string;
    description?: string;
    surface?: "paper" | "wash" | "elevated";
    interactive?: boolean;
    flush?: boolean;
    footer?: string;
  }>(),
  {
    kicker: "",
    title: "",
    description: "",
    surface: "paper",
    interactive: false,
    flush: false,
    footer: "",
  },
);
</script>

<template>
  <section
    :class="[
      'dx-card',
      surface !== 'paper' ? `dx-card-${surface}` : '',
      { 'dx-card-interactive': interactive },
    ]"
  >
    <header
      v-if="kicker || title || description || $slots.actions"
      class="dx-card-head"
    >
      <div>
        <span v-if="kicker" class="dx-card-kicker">{{ kicker }}</span>
        <h3 v-if="title" class="dx-card-title">{{ title }}</h3>
        <p v-if="description" class="dx-card-desc">{{ description }}</p>
      </div>
      <div v-if="$slots.actions">
        <slot name="actions" />
      </div>
    </header>

    <div :class="['dx-card-body', { 'dx-card-body-flush': flush }]">
      <slot />
    </div>

    <footer v-if="footer || $slots.footer" class="dx-card-foot">
      <slot name="footer">
        <span>{{ footer }}</span>
      </slot>
    </footer>
  </section>
</template>

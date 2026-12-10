<script setup lang="ts">
withDefaults(
  defineProps<{
    width?: "narrow" | "default" | "wide";
    stickyAside?: boolean;
  }>(),
  { width: "default", stickyAside: true },
);
</script>

<template>
  <div :class="['dx-page-layout', `is-${width}`]">
    <header v-if="$slots.header" class="dx-page-layout-head">
      <slot name="header" />
    </header>
    <div :class="['dx-page-layout-body', { 'has-aside': $slots.aside }]">
      <div class="dx-page-layout-main">
        <slot />
      </div>
      <aside
        v-if="$slots.aside"
        :class="['dx-page-layout-aside', { 'is-sticky': stickyAside }]"
      >
        <slot name="aside" />
      </aside>
    </div>
    <footer v-if="$slots.footer" class="dx-page-layout-foot">
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    navLabel?: string;
    sticky?: boolean;
  }>(),
  { navLabel: "Sections", sticky: true },
);
</script>

<template>
  <header :class="['dx-docs-header', { 'is-static': !sticky }]">
    <div class="dx-docs-wrap dx-docs-header-inner">
      <div class="dx-docs-header-left">
        <slot name="leading" />
        <slot name="brand" />
        <nav v-if="$slots.nav" class="dx-docs-topnav" :aria-label="navLabel">
          <slot name="nav" />
        </nav>
      </div>
      <div v-if="$slots.actions" class="dx-docs-header-right">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

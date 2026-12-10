<script setup lang="ts">
withDefaults(defineProps<{ width?: "narrow" | "default" | "wide"; stickyAside?: boolean }>(), {
  width: "default",
  stickyAside: true,
});
</script>
<template>
  <div :class="['dx-page-layout', `is-${width}`]">
    <header v-if="$slots.header" class="dx-page-layout-head"><slot name="header" /></header>
    <div :class="['dx-page-layout-body', { 'has-aside': $slots.aside }]">
      <div class="dx-page-layout-main"><slot /></div>
      <aside v-if="$slots.aside" :class="['dx-page-layout-aside', { 'is-sticky': stickyAside }]">
        <slot name="aside" />
      </aside>
    </div>
    <footer v-if="$slots.footer" class="dx-page-layout-foot"><slot name="footer" /></footer>
  </div>
</template>

<style>
.dx-page-layout {
  width: 100%;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
  text-align: left;
}

.dx-page-layout.is-narrow {
  max-width: 680px;
}

.dx-page-layout.is-default {
  max-width: 960px;
}

.dx-page-layout.is-wide {
  max-width: 100%;
}

.dx-page-layout-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.dx-page-layout-body.has-aside {
  grid-template-columns: minmax(0, 1fr) 220px;
}

.dx-page-layout-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.dx-page-layout-aside {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dx-page-layout-aside.is-sticky {
  position: sticky;
  top: 84px;
}

.dx-page-layout-foot {
  padding-top: 28px;
  border-top: 1px solid var(--dx-line);
}

.dx-page-layout-foot .dx-doc-pager {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

@media (max-width: 720px) {
  .dx-page-layout-body.has-aside {
      grid-template-columns: 1fr;
  }
  .dx-page-layout-aside.is-sticky {
      position: static;
  }
}

.dx-viewport-mobile .dx-page-layout-body.has-aside {
  grid-template-columns: 1fr;
}

.dx-viewport-mobile .dx-page-layout-aside.is-sticky {
  position: static;
}
</style>

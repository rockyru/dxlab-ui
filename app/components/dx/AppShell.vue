<script setup lang="ts">
withDefaults(
  defineProps<{
    surface?: "paper" | "wash" | "dark";
    /** Render inside a bounded frame (docs previews) instead of full viewport. */
    contained?: boolean;
    /** Opens the sidebar as a mobile drawer. */
    sidebarOpen?: boolean;
    stickyFooter?: boolean;
    mainId?: string;
    skipLabel?: string;
    sidebarLabel?: string;
    asideLabel?: string;
  }>(),
  {
    surface: "paper",
    contained: false,
    sidebarOpen: false,
    stickyFooter: true,
    mainId: "main",
    skipLabel: "Skip to content",
    sidebarLabel: "Primary navigation",
    asideLabel: "Page context",
  },
);
</script>

<template>
  <div
    :class="['dx-app-shell', { 'is-contained': contained }]"
    :data-dx-surface="surface"
  >
    <a v-if="!contained" class="skip" :href="`#${mainId}`">{{ skipLabel }}</a>

    <slot name="header" />

    <div class="dx-docs-wrap dx-shell-body">
      <aside
        v-if="$slots.sidebar"
        :class="['dx-docs-left', { 'is-open': sidebarOpen }]"
        :aria-label="sidebarLabel"
      >
        <slot name="sidebar" />
      </aside>

      <div class="dx-shell-stage">
        <div :class="['dx-docs-grid', { 'no-aside': !$slots.aside }]">
          <main :id="mainId" class="dx-docs-center">
            <slot />
          </main>

          <aside v-if="$slots.aside" class="dx-docs-right" :aria-label="asideLabel">
            <slot name="aside" />
          </aside>
        </div>
      </div>
    </div>

    <footer
      v-if="$slots.footer"
      :class="['dx-docs-footer', { 'is-static': !stickyFooter || contained }]"
    >
      <div class="dx-docs-wrap dx-docs-footer-inner">
        <slot name="footer" />
      </div>
    </footer>
  </div>
</template>

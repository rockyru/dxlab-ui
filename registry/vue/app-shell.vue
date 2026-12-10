<script setup lang="ts">
withDefaults(
  defineProps<{
    surface?: "paper" | "wash" | "dark";
    contained?: boolean;
    sidebarOpen?: boolean;
    mainId?: string;
  }>(),
  { surface: "paper", contained: false, sidebarOpen: false, mainId: "main" },
);
</script>
<template>
  <div :class="['dx-app-shell', { 'is-contained': contained }]" :data-dx-surface="surface">
    <a v-if="!contained" class="skip" :href="`#${mainId}`">Skip to content</a>
    <slot name="header" />
    <div :class="['dx-docs-wrap', 'dx-docs-grid', { 'no-sidebar': !$slots.sidebar, 'no-aside': !$slots.aside }]">
      <aside v-if="$slots.sidebar" :class="['dx-docs-left', { 'is-open': sidebarOpen }]">
        <slot name="sidebar" />
      </aside>
      <main :id="mainId" class="dx-docs-center"><slot /></main>
      <aside v-if="$slots.aside" class="dx-docs-right"><slot name="aside" /></aside>
    </div>
    <footer v-if="$slots.footer" class="dx-docs-footer">
      <div class="dx-docs-wrap dx-docs-footer-inner"><slot name="footer" /></div>
    </footer>
  </div>
</template>

<style>
.dx-app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--dx-paper);
  color: var(--dx-ink);
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.dx-app-shell p {
  color: var(--dx-muted);
}

.dx-docs-wrap {
  width: calc(100% - 64px);
  margin-inline: auto;
}

.dx-docs-grid {
  flex: 0 1 1240px;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 880px) 220px;
  gap: clamp(48px, 4.5vw, 120px);
  justify-content: space-between;
  align-items: start;
  padding: 40px 0 88px;
}

.dx-docs-grid.no-aside {
  flex-basis: 860px;
  grid-template-columns: minmax(0, 1fr);
}

.dx-docs-left {
  position: sticky;
  top: 88px;
  flex: 0 0 252px;
  width: 252px;
  max-height: calc(100vh - 144px);
  overflow-y: auto;
  padding-block: 28px 64px;
  padding-right: 10px;
}

.dx-docs-center {
  min-width: 0;
  padding-block: 0;
}

.dx-docs-right {
  position: sticky;
  top: 88px;
  max-height: calc(100vh - 144px);
  overflow-y: auto;
  padding-block: 4px 36px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.dx-docs-footer {
  position: sticky;
  bottom: 0;
  z-index: 30;
  
  background: var(--dx-accent-soft, #ffe2d2);
  border-top: 1px solid var(--dx-accent-soft, #f6c4a8);
  padding-block: 14px;
  font-size: 13px;
  color: var(--dx-ink, #211c19);
}

.dx-docs-footer strong {
  color: var(--dx-ink, #211c19);
}

.dx-docs-footer a {
  color: var(--dx-ink, #211c19);
}

.dx-docs-footer a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.dx-docs-footer.is-static {
  position: static;
  z-index: 1;
}

.dx-docs-footer .dx-docs-wrap {
  width: calc(100% - 64px);
}

.dx-docs-footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

@media (max-width: 1160px) {
  .dx-docs-left {
      flex: 0 0 220px;
      width: 220px;
  }
  .dx-docs-grid {
      flex: 1 1 auto;
      max-width: 820px;
      grid-template-columns: minmax(0, 1fr);
      padding: 36px 0 72px;
  }
  .dx-docs-right {
      display: none;
  }
}

@media (max-width: 900px) {
  .dx-docs-wrap,
  .dx-docs-footer .dx-docs-wrap {
      width: calc(100% - 40px);
  }
  .dx-docs-grid,
  .dx-docs-grid.no-aside {
      max-width: none;
      grid-template-columns: 1fr;
      padding: 24px 0 64px;
  }
  .dx-docs-left {
      display: none;
  }
  .dx-docs-left.is-open {
      display: block;
      position: fixed;
      inset: 68px auto 0 0;
      width: 270px;
      max-height: none;
      z-index: 50;
      padding: 18px 18px 40px;
      background: var(--dx-paper);
      border-right: 1px solid var(--dx-line);
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.2);
  }
}

.dx-app-shell.is-contained {
  min-height: 0;
  width: 100%;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  overflow: hidden;
  text-align: left;
}

.dx-app-shell.is-contained .dx-docs-header {
  position: static;
  z-index: 1;
}

.dx-app-shell.is-contained .dx-docs-wrap {
  width: 100%;
  padding-inline: 18px;
}

.dx-app-shell.is-contained .dx-docs-header-inner {
  height: 46px;
  gap: 12px;
}

.dx-app-shell.is-contained .dx-docs-header-left,
.dx-app-shell.is-contained .dx-docs-header-right {
  gap: 14px;
}

.dx-app-shell.is-contained .dx-docs-topnav {
  display: flex;
  gap: 14px;
  font-size: 12.5px;
}

.dx-app-shell.is-contained .dx-docs-burger {
  display: none;
}

.dx-app-shell.is-contained .dx-shell-body {
  gap: 18px;
  padding-inline: 18px;
}

.dx-app-shell.is-contained .dx-shell-stage::before,
.dx-app-shell.is-contained .dx-shell-stage::after {
  display: none;
}

.dx-app-shell.is-contained .dx-docs-grid {
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1fr) 136px;
  gap: 20px;
  padding: 16px 0 18px;
  justify-content: stretch;
}

.dx-app-shell.is-contained .dx-docs-grid.no-aside {
  grid-template-columns: minmax(0, 1fr);
}

.dx-app-shell.is-contained .dx-docs-left {
  position: static;
  flex: 0 0 152px;
  width: 152px;
  max-height: none;
  padding-block: 14px;
  padding-right: 6px;
  display: block;
}

.dx-app-shell.is-contained .dx-docs-right {
  position: static;
  max-height: none;
  padding-block: 14px;
  display: flex;
}

.dx-app-shell.is-contained .dx-docs-left.is-open {
  position: static;
  width: 152px;
  max-height: none;
  z-index: auto;
  padding: 14px 6px 14px 0;
  border-right: 0;
  box-shadow: none;
}

.dx-app-shell.is-contained .dx-docs-center {
  padding-block: 0;
}

.dx-app-shell.is-contained .dx-docs-footer {
  position: static;
  z-index: 1;
  padding-block: 10px;
  font-size: 11.5px;
}

.dx-app-shell.is-contained .dx-docs-footer .dx-docs-wrap {
  width: 100%;
}

.dx-app-shell.is-contained .dx-doc-title {
  font-size: 18px;
  margin-bottom: 4px;
}

.dx-app-shell.is-contained .dx-doc-lead {
  font-size: 12.5px;
}

.dx-app-shell.is-contained .dx-doc-rule {
  margin: 12px 0 14px;
}

.dx-app-shell.is-contained .dx-nav-group + .dx-nav-group {
  margin-top: 12px;
}

.dx-app-shell.is-contained .dx-nav-link {
  min-height: 28px;
  font-size: 12px;
  padding: 5px 8px 5px 12px;
}

@media (max-width: 720px) {
  .dx-app-shell.is-contained .dx-shell-body {
      flex-direction: column;
      gap: 8px;
  }
  .dx-app-shell.is-contained .dx-docs-left,
  .dx-app-shell.is-contained .dx-docs-left.is-open {
      width: auto;
      flex: none;
      padding-bottom: 4px;
  }
  .dx-app-shell.is-contained .dx-docs-topnav {
      display: none;
  }
  .dx-app-shell.is-contained .dx-docs-grid,
  .dx-app-shell.is-contained .dx-docs-grid.no-aside {
      grid-template-columns: 1fr;
      gap: 10px;
      padding: 8px 0 14px;
  }
  .dx-app-shell.is-contained .dx-docs-right {
      display: none;
  }
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-shell-body {
  flex-direction: column;
  gap: 8px;
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-left,
.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-left.is-open {
  width: auto;
  flex: none;
  padding-bottom: 4px;
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-topnav {
  display: none;
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-grid,
.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-grid.no-aside {
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 8px 0 14px;
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-right {
  display: none;
}

@supports (corner-shape: squircle) {
  .dx-app-shell.is-contained { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75);
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-app-shell.is-contained { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75); }
}
/* squircle:end */
</style>

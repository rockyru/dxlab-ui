<script setup lang="ts">
withDefaults(defineProps<{ navLabel?: string; sticky?: boolean }>(), { navLabel: "Sections", sticky: true });
</script>
<template>
  <header :class="['dx-docs-header', { 'is-static': !sticky }]">
    <div class="dx-docs-wrap dx-docs-header-inner">
      <div class="dx-docs-header-left">
        <slot name="leading" />
        <slot name="brand" />
        <nav v-if="$slots.nav" class="dx-docs-topnav" :aria-label="navLabel"><slot name="nav" /></nav>
      </div>
      <div v-if="$slots.actions" class="dx-docs-header-right"><slot name="actions" /></div>
    </div>
  </header>
</template>

<style>
.dx-docs-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--dx-paper) 94%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--dx-line);
}

.dx-docs-header.is-static {
  position: static;
  z-index: 1;
}

.dx-docs-wrap {
  width: calc(100% - 64px);
  margin-inline: auto;
}

.dx-docs-header-inner {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.dx-docs-header-left,
.dx-docs-header-right {
  display: flex;
  align-items: center;
  gap: 28px;
}

.dx-docs-topnav {
  display: flex;
  align-items: center;
  gap: 26px;
  font-size: 14px;
}

.dx-docs-topnav a {
  position: relative;
  padding-block: 4px;
  color: var(--dx-muted);
  transition: color 0.18s ease;
}

.dx-docs-topnav a:hover {
  color: var(--dx-ink);
}

.dx-docs-topnav a.is-active {
  color: var(--dx-accent-ink);
  font-weight: 580;
}

.dx-docs-topnav a::after {
  content: "";
  position: absolute;
  inset: auto 0 -2px 0;
  height: 1.5px;
  background: var(--dx-accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.24s var(--dx-ease);
}

.dx-docs-topnav a:hover::after,
.dx-docs-topnav a.is-active::after {
  transform: scaleX(1);
}

.dx-docs-footer .dx-docs-wrap {
  width: calc(100% - 64px);
}

@media (max-width: 900px) {
  .dx-docs-wrap,
  .dx-docs-footer .dx-docs-wrap {
      width: calc(100% - 40px);
  }
  .dx-docs-topnav {
      display: none;
  }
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

.dx-app-shell.is-contained .dx-docs-footer .dx-docs-wrap {
  width: 100%;
}

@media (max-width: 720px) {
  .dx-app-shell.is-contained .dx-docs-topnav {
      display: none;
  }
}

.dx-viewport-mobile .dx-app-shell.is-contained .dx-docs-topnav {
  display: none;
}
</style>

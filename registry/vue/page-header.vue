<script setup lang="ts">
export interface DxCrumb {
  label: string;
  to?: string;
  /** @deprecated Use `to`. Still accepted so older callers keep their links. */
  href?: string;
}
withDefaults(
  defineProps<{ title: string; eyebrow?: string; description?: string; crumbs?: DxCrumb[]; rule?: boolean }>(),
  { eyebrow: "", description: "", crumbs: () => [], rule: true },
);
</script>
<template>
  <header class="dx-page-header">
    <nav v-if="crumbs.length" class="dx-doc-breadcrumb" aria-label="Breadcrumb">
      <template v-for="(c, i) in crumbs" :key="c.label + i">
        <span v-if="i > 0" aria-hidden="true">/</span>
        <strong v-if="i === crumbs.length - 1" aria-current="page">{{ c.label }}</strong>
        <a v-else-if="c.to ?? c.href" :href="c.to ?? c.href">{{ c.label }}</a>
        <span v-else>{{ c.label }}</span>
      </template>
    </nav>
    <div class="dx-page-header-row">
      <div class="dx-page-header-copy">
        <small v-if="eyebrow" class="eyebrow">{{ eyebrow }}</small>
        <h1 class="dx-doc-title">{{ title }}</h1>
        <p v-if="description || $slots.default" class="dx-doc-lead"><slot>{{ description }}</slot></p>
      </div>
      <div v-if="$slots.actions" class="dx-page-header-actions"><slot name="actions" /></div>
    </div>
    <hr v-if="rule" class="dx-doc-rule">
  </header>
</template>

<style>
.dx-doc-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--dx-muted);
  margin-bottom: 18px;
}

.dx-doc-breadcrumb a:hover {
  color: var(--dx-ink);
}

.dx-doc-breadcrumb strong {
  color: var(--dx-ink);
  font-weight: 580;
}

.dx-doc-title {
  font-size: clamp(30px, 3.4vw, 40px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.1;
  color: var(--dx-ink);
  margin: 0 0 14px;
}

.dx-doc-lead {
  font-size: 16.5px;
  line-height: 1.68;
  color: var(--dx-muted);
  max-width: 65ch;
  margin: 0;
}

.dx-doc-rule {
  border: 0;
  border-top: 1px solid var(--dx-line);
  margin: 32px 0 40px;
}

.dx-page-header {
  width: 100%;
  text-align: left;
}

.dx-page-header-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.dx-page-header-copy {
  min-width: 0;
  flex: 1 1 280px;
}

.dx-page-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.dx-page-header .eyebrow {
  display: inline-block;
  margin-bottom: 8px;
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
</style>

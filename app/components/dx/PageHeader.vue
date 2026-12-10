<script setup lang="ts">
export interface DxCrumb {
  label: string;
  to?: string | { path: string; query?: Record<string, string> };
}

withDefaults(
  defineProps<{
    title: string;
    eyebrow?: string;
    description?: string;
    crumbs?: DxCrumb[];
    rule?: boolean;
  }>(),
  { eyebrow: "", description: "", crumbs: () => [], rule: true },
);
</script>

<template>
  <header class="dx-page-header">
    <nav v-if="crumbs.length" class="dx-doc-breadcrumb" aria-label="Breadcrumb">
      <template v-for="(crumb, i) in crumbs" :key="crumb.label + i">
        <span v-if="i > 0" aria-hidden="true">/</span>
        <strong v-if="i === crumbs.length - 1" aria-current="page">
          {{ crumb.label }}
        </strong>
        <NuxtLink v-else-if="crumb.to" :to="crumb.to">{{ crumb.label }}</NuxtLink>
        <span v-else>{{ crumb.label }}</span>
      </template>
    </nav>

    <div class="dx-page-header-row">
      <div class="dx-page-header-copy">
        <small v-if="eyebrow" class="eyebrow">{{ eyebrow }}</small>
        <h1 class="dx-doc-title">{{ title }}</h1>
        <p v-if="description || $slots.default" class="dx-doc-lead">
          <slot>{{ description }}</slot>
        </p>
      </div>
      <div v-if="$slots.actions" class="dx-page-header-actions">
        <slot name="actions" />
      </div>
    </div>

    <hr v-if="rule" class="dx-doc-rule">
  </header>
</template>

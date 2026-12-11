<script setup lang="ts">
// Renders one sample application by slug. Each app is lazy, so a page only
// downloads the apps it shows.
const props = defineProps<{ slug: string }>();

const apps = {
  "project-management": defineAsyncComponent(() => import("~/components/apps/ProjectManagementApp.vue")),
  inbox: defineAsyncComponent(() => import("~/components/apps/InboxApp.vue")),
  crm: defineAsyncComponent(() => import("~/components/apps/CrmApp.vue")),
  analytics: defineAsyncComponent(() => import("~/components/apps/AnalyticsApp.vue")),
} as const;

const current = computed(() => apps[props.slug as keyof typeof apps]);
</script>

<template>
  <component :is="current" v-if="current" />
</template>

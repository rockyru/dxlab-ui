<script setup lang="ts">
import type { DxIconName } from "~/data/ui/icons";

export interface DxSidebarItem {
  key: string;
  label: string;
  icon?: DxIconName;
  /** Route; renders a NuxtLink. Without it a button emits `select`. */
  to?: string | { path: string; query?: Record<string, string> };
  active?: boolean;
}

export interface DxSidebarGroup {
  title: string;
  count?: number;
  items: DxSidebarItem[];
}

defineProps<{
  groups: DxSidebarGroup[];
  label?: string;
}>();

const emit = defineEmits<{ select: [key: string] }>();
</script>

<template>
  <nav :aria-label="label || 'Sidebar'">
    <div v-for="group in groups" :key="group.title" class="dx-nav-group">
      <div class="dx-nav-group-title">
        <span>{{ group.title }}</span>
        <small v-if="group.count !== undefined">{{ group.count }}</small>
      </div>
      <ul class="dx-nav-list">
        <li v-for="item in group.items" :key="item.key">
          <NuxtLink
            v-if="item.to"
            :to="item.to"
            :class="['dx-nav-link', { 'is-active': item.active }]"
          >
            <DxIcon v-if="item.icon" :name="item.icon" :size="14" class="dx-nav-icon" />
            <span>{{ item.label }}</span>
          </NuxtLink>
          <button
            v-else
            type="button"
            :class="['dx-nav-link', { 'is-active': item.active }]"
            :aria-current="item.active ? 'page' : undefined"
            @click="emit('select', item.key)"
          >
            <DxIcon v-if="item.icon" :name="item.icon" :size="14" class="dx-nav-icon" />
            <span>{{ item.label }}</span>
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>

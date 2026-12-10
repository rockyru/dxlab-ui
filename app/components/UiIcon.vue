<script setup lang="ts">
defineProps<{
  name:
    | "chevron-down"
    | "chevron-left"
    | "chevron-right"
    | "menu"
    | "close"
    | "arrow-right"
    | "arrow-left"
    | "arrow-up-right"
    | "search"
    | "globe"
    | "code"
    | "spark"
    | "copy"
    | "check"
    | "layers"
    | "sliders"
    | "terminal"
    | "info";
  size?: number;
}>();
</script>

<template>
  <svg
    class="ui-icon"
    :class="'ui-icon-' + name"
    :width="size ?? 15"
    :height="size ?? 15"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      v-if="name === 'chevron-down'"
      d="M4 6.25L8 10.25L12 6.25"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'chevron-left'"
      d="M9.75 4L5.75 8L9.75 12"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'chevron-right'"
      d="M6.25 4L10.25 8L6.25 12"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'menu'"
      d="M2.5 4.25H13.5M2.5 8H13.5M2.5 11.75H13.5"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
    />
    <path
      v-else-if="name === 'close'"
      d="M4.25 4.25L11.75 11.75M11.75 4.25L4.25 11.75"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
    />
    <path
      v-else-if="name === 'arrow-right'"
      d="M3 8H13M9 4L13 8L9 12"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'arrow-left'"
      d="M13 8H3M7 4L3 8L7 12"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'arrow-up-right'"
      d="M4.75 11.25L11.25 4.75M5.75 4.75H11.25V10.25"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <template v-else-if="name === 'search'">
      <circle
        cx="7"
        cy="7"
        r="4.75"
        stroke="currentColor"
        stroke-width="1.65"
      />
      <path
        d="M10.75 10.75L13.75 13.75"
        stroke="currentColor"
        stroke-width="1.65"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'globe'">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" stroke-width="1.5" />
      <path
        d="M2.5 8H13.5M8 2.25C9.7 4 9.7 12 8 13.75M8 2.25C6.3 4 6.3 12 8 13.75"
        stroke="currentColor"
        stroke-width="1.4"
      />
    </template>
    <path
      v-else-if="name === 'code'"
      d="M5.5 4.5L2 8L5.5 11.5M10.5 4.5L14 8L10.5 11.5M9 3.5L7 12.5"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'spark'"
      d="M8 2L9.4 6.2L13.5 8L9.4 9.8L8 14L6.6 9.8L2.5 8L6.6 6.2L8 2Z"
      stroke="currentColor"
      stroke-width="1.45"
      stroke-linejoin="round"
    />
    <template v-else-if="name === 'copy'">
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1.5"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <path
        d="M3.5 10.5H3C2.45 10.5 2 10.05 2 9.5V3.5C2 2.95 2.45 2.5 3 2.5H9C9.55 2.5 10 2.95 10 3.5V4"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </template>
    <path
      v-else-if="name === 'check'"
      d="M3.25 8.5L6.5 11.75L12.75 4.75"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'layers'"
      d="M8 2.25L13.75 5.25L8 8.25L2.25 5.25L8 2.25ZM2.25 8.25L8 11.25L13.75 8.25M2.25 11.25L8 14.25L13.75 11.25"
      stroke="currentColor"
      stroke-width="1.45"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else-if="name === 'sliders'"
      d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5M5.5 3V6M10.5 6.5V9.5M7 10V13"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <template v-else-if="name === 'terminal'">
      <rect
        x="2"
        y="2.75"
        width="12"
        height="10.5"
        rx="1.75"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <path
        d="M4.75 6.25L7 8L4.75 9.75M8.25 10H11"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'info'">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" stroke-width="1.5" />
      <path
        d="M8 7.25V11M8 5.15V5.25"
        stroke="currentColor"
        stroke-width="1.65"
        stroke-linecap="round"
      />
    </template>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

export type DxTypographyVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "lead"
  | "large"
  | "body"
  | "small"
  | "muted"
  | "overline";

export type DxTypographyTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label"
  | "legend"
  | "figcaption";

const props = withDefaults(
  defineProps<{
    /** The text style. Headings render their matching tag. */
    variant?: DxTypographyVariant;
    /** The element to render, when the look and the outline level differ (e.g. an h2 styled as display). */
    as?: DxTypographyTag;
  }>(),
  { variant: "body", as: undefined },
);

const TAGS: Record<DxTypographyVariant, DxTypographyTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  large: "p",
  body: "p",
  small: "p",
  muted: "p",
  overline: "span",
};

const tag = computed(() => props.as ?? TAGS[props.variant]);
</script>

<template>
  <component :is="tag" class="dx-type" :data-variant="props.variant">
    <slot />
  </component>
</template>

<style>
.dx-type {
  margin: 0;
  color: var(--dx-ink, #211c19);
  font-family: inherit;
  text-wrap: pretty;
}
.dx-type[data-variant="display"] {
  font-size: clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem);
  font-weight: 720;
  line-height: 1.04;
  letter-spacing: -0.04em;
  text-wrap: balance;
}
.dx-type[data-variant="h1"] {
  font-size: clamp(1.875rem, 1.5rem + 1.5vw, 2.375rem);
  font-weight: 690;
  line-height: 1.1;
  letter-spacing: -0.032em;
  text-wrap: balance;
}
.dx-type[data-variant="h2"] {
  font-size: 1.75rem;
  font-weight: 670;
  line-height: 1.18;
  letter-spacing: -0.026em;
  text-wrap: balance;
}
.dx-type[data-variant="h3"] {
  font-size: 1.375rem;
  font-weight: 650;
  line-height: 1.28;
  letter-spacing: -0.018em;
}
.dx-type[data-variant="h4"] {
  font-size: 1.125rem;
  font-weight: 640;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.dx-type[data-variant="lead"] {
  color: var(--dx-muted, #665b54);
  font-size: 1.1875rem;
  font-weight: 430;
  line-height: 1.6;
}
.dx-type[data-variant="large"] {
  font-size: 1.0625rem;
  font-weight: 620;
  line-height: 1.5;
}
.dx-type[data-variant="body"] {
  font-size: 0.9375rem;
  font-weight: 430;
  line-height: 1.7;
}
.dx-type[data-variant="small"] {
  font-size: 0.8125rem;
  font-weight: 540;
  line-height: 1.5;
}
.dx-type[data-variant="muted"] {
  color: var(--dx-muted, #665b54);
  font-size: 0.84375rem;
  font-weight: 450;
  line-height: 1.55;
}
.dx-type[data-variant="overline"] {
  display: block;
  color: var(--dx-muted, #665b54);
  font-size: 0.71875rem;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>

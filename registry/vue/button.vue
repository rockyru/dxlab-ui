<script setup lang="ts">
export type DxButtonVariant =
  | "primary"
  | "dark"
  | "secondary"
  | "outline"
  | "glass"
  | "ghost"
  | "danger";
export type DxButtonSize = "sm" | "md" | "lg";

const props = withDefaults(
  defineProps<{
    variant?: DxButtonVariant;
    size?: DxButtonSize;
    type?: "button" | "submit" | "reset";
    loading?: boolean;
    disabled?: boolean;
    block?: boolean;
    /** Toggle state: renders aria-pressed and the recessed look. */
    pressed?: boolean;
    /** Square, icon-only sizing (used by DxIconButton). Give it an aria-label. */
    square?: boolean;
  }>(),
  { variant: "secondary", size: "md", type: "button", pressed: undefined },
);
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    :aria-busy="props.loading || undefined"
    :aria-pressed="props.pressed"
    :class="[
      'dx-button',
      `dx-button--${props.variant}`,
      `dx-button--${props.size}`,
      { 'dx-button--block': props.block, 'dx-button--square': props.square },
    ]"
  >
    <span v-if="props.loading" class="dx-button__spinner" aria-hidden="true" />
    <slot name="leading" />
    <span><slot /></span>
    <slot name="trailing" />
  </button>
</template>

<style>
/* Tune with tokens on :root or any ancestor:
   --dx-btn-base, --dx-btn-radius, --dx-btn-highlight (0–1),
   --dx-btn-depth, --dx-btn-gradient, --dx-btn-shadow-alpha */
.dx-button {
  --_base: var(--dx-btn-base, var(--dx-accent-fill, var(--dx-accent, #c43c0e)));
  --_hl: var(--dx-btn-highlight, 0.22);
  --_d: var(--dx-btn-depth, 2px);
  --_g: var(--dx-btn-gradient, 10%);
  --_a: var(--dx-btn-shadow-alpha, 0.14);
  --_drop: 0 var(--_d) calc(var(--_d) * 2) rgb(33 28 25 / var(--_a)),
    0 1px 1px rgb(33 28 25 / calc(var(--_a) * 0.7));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-btn-radius, var(--dx-radius-md, 8px));
  background: linear-gradient(
    180deg,
    var(--dx-paper, #ffffff),
    color-mix(in oklab, var(--dx-paper, #ffffff), var(--dx-ink, #211c19) 3%)
  );
  --_fg: var(--dx-ink, #211c19);
  color: var(--_fg);
  font-family: inherit;
  font-weight: 580;
  line-height: 1.2;
  white-space: nowrap;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / calc(var(--_hl) * 2.5)), var(--_drop);
  cursor: pointer;
  user-select: none;
  transition: border-color 0.18s, box-shadow 0.18s, filter 0.18s, transform 0.12s;
}
.dx-button--sm { padding: 7px 12px; font-size: 12.5px; gap: 6px; }
.dx-button--md { padding: 10px 16px; font-size: 13.5px; }
.dx-button--lg { padding: 13px 20px; font-size: 14.5px; }
.dx-button--block { width: 100%; }
.dx-button--square { padding: 0; gap: 0; }
.dx-button--square.dx-button--sm { width: 32px; height: 32px; }
.dx-button--square.dx-button--md { width: 38px; height: 38px; }
.dx-button--square.dx-button--lg { width: 46px; height: 46px; }

.dx-button:hover:not(:disabled) {
  color: var(--_fg); /* beats host `button:hover { color }` rules */
  border-color: color-mix(in oklab, var(--dx-border-strong, #d9ccc3), var(--dx-ink, #211c19) 14%);
}
.dx-button:active:not(:disabled) {
  --_d: calc(var(--dx-btn-depth, 2px) / 3);
  transform: translateY(1px);
}
.dx-button:focus-visible {
  outline: 2px solid var(--_base);
  outline-offset: 2px;
}

.dx-button--primary {
  background: linear-gradient(
    180deg,
    color-mix(in oklab, var(--_base), white var(--_g)),
    color-mix(in oklab, var(--_base), black var(--_g))
  );
  border-color: color-mix(in oklab, var(--_base), black 24%);
  --_fg: var(--dx-on-accent, #ffffff);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / var(--_hl)),
    var(--_drop),
    0 calc(var(--_d) * 2) calc(var(--_d) * 5) color-mix(in oklab, var(--_base) 24%, transparent);
}
.dx-button--primary:hover:not(:disabled) {
  border-color: color-mix(in oklab, var(--_base), black 24%);
  filter: brightness(1.06);
}

.dx-button--dark {
  background: linear-gradient(
    180deg,
    color-mix(in oklab, var(--dx-charcoal, #211c19), white calc(var(--_g) + 6%)),
    color-mix(in oklab, var(--dx-charcoal, #211c19), black var(--_g))
  );
  border-color: var(--dx-charcoal-edge, #0f0d0c);
  --_fg: var(--dx-inverse-ink, #ffffff);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / calc(var(--_hl) * 0.7)), var(--_drop);
}
.dx-button--dark:hover:not(:disabled) {
  border-color: var(--dx-charcoal-edge, #0f0d0c);
  filter: brightness(1.18);
}

.dx-button--outline {
  background: transparent;
  border: 1.5px solid var(--dx-ink, #211c19);
  box-shadow: none;
}
.dx-button--outline:hover:not(:disabled) {
  border-color: var(--dx-ink, #211c19);
  background: var(--dx-wash, #fff9f5);
}

.dx-button--glass {
  background: linear-gradient(
    180deg,
    color-mix(in oklab, var(--dx-ink, #211c19) 9%, transparent),
    color-mix(in oklab, var(--dx-ink, #211c19) 4%, transparent)
  );
  border-color: color-mix(in oklab, var(--dx-ink, #211c19) 16%, transparent);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / calc(var(--_hl) * 0.6)), var(--_drop);
  backdrop-filter: blur(8px);
}

.dx-button--ghost {
  background: transparent;
  border-color: transparent;
  --_fg: var(--dx-muted, #665b54);
  box-shadow: none;
}
.dx-button--ghost:hover:not(:disabled) {
  background: var(--dx-wash, #fff9f5);
  border-color: var(--dx-line, #ede4dd);
  --_fg: var(--dx-ink, #211c19);
}

.dx-button--danger {
  background: var(--dx-danger-bg, #fef2f2);
  border-color: var(--dx-danger-border, #fecaca);
  --_fg: var(--dx-danger, #c2271a);
  box-shadow: var(--_drop);
}
.dx-button--danger:hover:not(:disabled) {
  background: var(--dx-danger, #c2271a);
  border-color: color-mix(in oklab, var(--dx-danger, #c2271a), black 20%);
  --_fg: var(--dx-inverse-ink, #ffffff);
}

.dx-button[aria-pressed="true"] {
  background: var(--dx-recess, #f5efe9);
  border-color: var(--dx-line, #ede4dd);
  --_fg: var(--dx-ink, #211c19);
  box-shadow: inset 0 1px 3px rgb(33 28 25 / calc(var(--_a) + 0.04));
  filter: none;
  transform: translateY(1px);
}
.dx-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  filter: none;
}
.dx-button__spinner {
  width: 13px;
  height: 13px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 999px;
  animation: dx-button-spin 0.6s linear infinite;
}
@keyframes dx-button-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-button { transition: none; }
  .dx-button:active:not(:disabled),
  .dx-button[aria-pressed="true"] { transform: none; }
  .dx-button__spinner { animation-duration: 1.6s; }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-button { corner-shape: squircle; border-radius: calc(var(--dx-btn-radius, var(--dx-radius-md, 8px)) * 1.75); }
  .dx-button__spinner { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>

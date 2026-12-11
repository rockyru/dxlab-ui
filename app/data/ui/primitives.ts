import { getComponentIcon } from "./icons.ts";
import type { UiCategory, UiComponentEntry, UiPropSpec } from "./types.ts";

interface PrimitiveSeed {
  slug: string;
  tag: string;
  fileName?: string;
  title: string;
  seoTitle: string;
  category: Extract<
    UiCategory,
    | "Buttons & Toggles"
    | "Forms & Pickers"
    | "Navigation & Overlays"
    | "Data Display & Feedback"
  >;
  summary: string;
  description: string;
  variantsCount: number;
  a11yNotes: string[];
  props: UiPropSpec[];
  defaultUsage: string;
  vueSource: string;
  reactSource: string;
}

const seeds: PrimitiveSeed[] = [
  // ================= BUTTONS & TOGGLES (8) =================
  {
    slug: "button",
    tag: "DxButton",
    fileName: "registry/vue/button.vue",
    title: "Button",
    seoTitle: "DxButton — Tactile Action Button Primitive",
    category: "Buttons & Toggles",
    summary: "Tactile action button with 7 variants, 3 sizes, pressed state, loading spinner, and CSS style tokens.",
    description:
      "Accessible Vue 3 and React button primitive featuring Signal Orange primary, charcoal dark, secondary, ghost, and danger tones with loading states.",
    variantsCount: 7,
    a11yNotes: [
      "Sets aria-busy and native disabled automatically during async loading.",
      "Maintains 3px Signal Orange focus-visible ring for keyboard users.",
    ],
    props: [
      { name: "variant", type: "'primary' | 'dark' | 'secondary' | 'outline' | 'glass' | 'ghost' | 'danger'", defaultValue: "'secondary'", description: "Surface and hierarchy emphasis: inset highlight, soft raised, metallic, outline, glass, ghost, danger." },
      { name: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "Control height and padding scale." },
      { name: "loading", type: "boolean", defaultValue: "false", description: "Renders inline spinner and prevents double submit." },
      { name: "block", type: "boolean", defaultValue: "false", description: "Expands width to fill parent container." },
      { name: "pressed", type: "boolean", defaultValue: "undefined", description: "Toggle state; sets aria-pressed and the recessed look." },
      { name: "--dx-btn-*", type: "CSS tokens", defaultValue: "base, radius 8px, highlight 0.22, depth 2px, gradient 10%", description: "Tune colour, radius, inset highlight, shadow depth and surface gradient from CSS." },
    ],
    defaultUsage: `<DxButton variant="primary" size="md">Deploy Worker</DxButton>`,
    vueSource: `<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "dark" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    loading?: boolean;
    disabled?: boolean;
    block?: boolean;
  }>(),
  { variant: "secondary", size: "md", loading: false, disabled: false, block: false },
);
</script>
<template>
  <button
    type="button"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :class="['dx-btn', \`dx-btn-\${size}\`, variant !== 'secondary' ? \`dx-btn-\${variant}\` : '', { 'dx-btn-block': block }]"
  >
    <span v-if="loading" class="dx-spinner" aria-hidden="true" />
    <slot />
  </button>
</template>`,
    reactSource: `import * as React from "react";

export interface DxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const variants = {
  primary: "bg-[#FF5722] border-[#FF5722] text-white hover:bg-[#E64A19]",
  dark: "bg-[#211C19] border-[#211C19] text-white hover:bg-[#FF5722] hover:border-[#FF5722]",
  secondary: "bg-white border-[#D9CCC3] text-[#211C19] hover:bg-[#FFF9F5]",
  ghost: "bg-transparent border-transparent text-[#665B54] hover:bg-[#FFF9F5] hover:text-[#211C19]",
  danger: "bg-red-50 border-red-200 text-red-700 hover:bg-red-600 hover:text-white",
};
const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2.5 text-sm", lg: "px-5 py-3 text-base" };

export function DxButton({ variant = "secondary", size = "md", loading, disabled, className = "", children, ...props }: DxButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={\`inline-flex items-center justify-center gap-2 rounded-md border font-medium transition \${variants[variant]} \${sizes[size]} disabled:opacity-50 \${className}\`}
      {...props}
    >
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />}
      {children}
    </button>
  );
}`,
  },
  {
    slug: "icon-button",
    tag: "DxIconButton",
    fileName: "registry/vue/icon-button.vue",
    title: "Icon Button",
    seoTitle: "DxIconButton — Compact Square Icon Trigger",
    category: "Buttons & Toggles",
    summary: "Icon-only DxButton: same variants, tokens and squircle corners as the button, with a required accessible name, toggle state and notification dot.",
    description:
      "An icon-only DxButton. It shares the button's variants, tokens and corners, and installs with it. The accessible name is required, active works as a toggle, and the optional dot's label is read out with the name.",
    variantsCount: 7,
    a11yNotes: ["ariaLabel is required because there is no visible text. The icon is aria-hidden; active renders aria-pressed; when the dot shows, dotLabel is appended to the accessible name (e.g. 'Notifications (3 unread)')."],
    props: [
      { name: "ariaLabel", type: "string", defaultValue: "required", description: "Accessible name announced by assistive tech." },
      { name: "variant", type: "DxButtonVariant", defaultValue: "'secondary'", description: "Any DxButton variant: primary, dark, secondary, outline, glass, ghost, danger." },
      { name: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "32, 38 or 46px square, matching DxButton heights." },
      { name: "active", type: "boolean", defaultValue: "undefined", description: "Toggle state; when set, renders aria-pressed and the pressed look." },
      { name: "dot", type: "boolean", defaultValue: "false", description: "Shows a corner indicator dot." },
      { name: "dotLabel", type: "string", defaultValue: "undefined", description: "Appended to the accessible name when the dot shows, e.g. '3 unread'." },
      { name: "loading / disabled / type", type: "boolean | string", defaultValue: "false", description: "Same as DxButton." },
    ],
    defaultUsage: `<DxIconButton aria-label="Copy snippet"><svg aria-hidden="true">...</svg></DxIconButton>`,
    vueSource: `<script setup lang="ts">
defineProps<{ ariaLabel: string; active?: boolean; dot?: boolean }>();
</script>
<template>
  <button type="button" class="dx-icon-btn" :aria-label="ariaLabel" :aria-pressed="active">
    <slot />
  </button>
</template>`,
    reactSource: `import * as React from "react";

export function DxIconButton({ label, active, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      className={\`inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border transition \${active ? "border-[#FF5722] bg-[#FFF9F5] text-[#BD380F]" : "border-[#D9CCC3] bg-white text-[#211C19] hover:bg-[#FFF9F5]"}\`}
      {...props}
    >
      {children}
    </button>
  );
}`,
  },
  {
    slug: "button-group",
    tag: "DxButtonGroup",
    fileName: "registry/vue/button-group.vue",
    title: "Button Group",
    seoTitle: "DxButtonGroup — Joined Toolbar & Split Button",
    category: "Buttons & Toggles",
    summary: "Joined button strip with hairline dividers; bind a value to make it a toggle group.",
    description:
      "Connected buttons sharing one border for toolbar-style choices. Bind v-model to mark one item active (rendered with aria-pressed), or leave it unbound and listen to select for plain actions.",
    variantsCount: 3,
    a11yNotes: ["Rendered as role='group' with a required ariaLabel; when a value is bound each button exposes aria-pressed. Buttons are natively focusable, Tab moves between them."],
    props: [
      { name: "items", type: "{ value: string; label: string; disabled?: boolean }[]", defaultValue: "required", description: "Ordered buttons." },
      { name: "ariaLabel", type: "string", defaultValue: "required", description: "Names the group for assistive tech." },
      { name: "v-model (modelValue)", type: "string", defaultValue: "undefined", description: "Active item value; enables aria-pressed on the buttons." },
      { name: "@select", type: "string", defaultValue: "-", description: "Emitted with the clicked item value." },
    ],
    defaultUsage: `<DxButtonGroup v-model="view" aria-label="Preview mode" :items="[{ value: 'preview', label: 'Preview' }, { value: 'diff', label: 'Diff' }, { value: 'raw', label: 'Raw' }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ items: { value: string; label: string }[]; modelValue?: string }>();
defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div class="dx-btn-group" role="group">
    <button v-for="it in items" :key="it.value" type="button" :class="{ 'is-active': it.value === modelValue }" @click="$emit('update:modelValue', it.value)">
      {{ it.label }}
    </button>
  </div>
</template>`,
    reactSource: `export function DxButtonGroup({ items, value, onChange }: { items: { value: string; label: string }[]; value?: string; onChange?: (v: string) => void }) {
  return (
    <div role="group" className="inline-flex overflow-hidden rounded-md border border-[#D9CCC3] bg-white divide-x divide-[#EDE4DD]">
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          onClick={() => onChange?.(it.value)}
          className={\`px-3 py-2 text-xs font-medium transition \${value === it.value ? "bg-[#FFF9F5] text-[#BD380F]" : "text-[#211C19] hover:bg-[#FFF9F5]"}\`}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "segmented",
    tag: "DxSegmented",
    fileName: "registry/vue/segmented.vue",
    title: "Segmented Control",
    seoTitle: "DxSegmented — Pill View & Period Switcher",
    category: "Buttons & Toggles",
    summary: "Single-select segmented pill group with count badges and elevated active thumb.",
    description:
      "Tactile segmented control for timeframe filters, preview surface toggles, and code language tabs across dashboards and developer workbenches.",
    variantsCount: 3,
    a11yNotes: ["Built on Reka UI ToggleGroup (single): roving tabindex, ArrowLeft/ArrowRight navigation, aria-pressed/data-state on each segment; one segment always stays selected."],
    props: [
      { name: "v-model (modelValue)", type: "string", defaultValue: "undefined", description: "Selected segment value." },
      { name: "items", type: "(string | { value: string; label: string; count?: string | number; disabled?: boolean })[]", defaultValue: "required", description: "Segment items; a plain string is used as both value and label." },
      { name: "block", type: "boolean", defaultValue: "false", description: "Fills 100% container width." },
      { name: "size", type: "'sm' | 'md'", defaultValue: "'md'", description: "Control size." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the whole control." },
      { name: "ariaLabel", type: "string", defaultValue: "'View switcher'", description: "Accessible name of the group." },
    ],
    defaultUsage: `<DxSegmented v-model="range" :items="['24h', '7d', '30d']" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: string; options: { value: string; label: string; count?: number }[]; block?: boolean }>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div role="radiogroup" :class="['dx-segmented', { 'dx-segmented-block': props.block }]">
    <button v-for="o in props.options" :key="o.value" type="button" role="radio" :aria-checked="o.value === props.modelValue" :class="['dx-segmented-btn', { 'is-active': o.value === props.modelValue }]" @click="emit('update:modelValue', o.value)">
      <span>{{ o.label }}</span>
      <span v-if="o.count !== undefined" class="dx-segmented-count">{{ o.count }}</span>
    </button>
  </div>
</template>`,
    reactSource: `export function DxSegmented({ value, options, onChange }: { value: string; options: { value: string; label: string; count?: number }[]; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" className="inline-flex items-center gap-1 rounded-lg border border-[#EDE4DD] bg-[#FAF8F6] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={\`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition \${o.value === value ? "bg-white text-[#211C19] shadow-xs ring-1 ring-[#EDE4DD]" : "text-[#665B54] hover:text-[#211C19]"}\`}
        >
          {o.label}
          {o.count !== undefined && <span className="rounded-full bg-[#FFF9F5] px-1.5 text-[10px] text-[#BD380F]">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "switch",
    tag: "DxSwitch",
    fileName: "registry/vue/switch.vue",
    title: "Switch & Switch Card",
    seoTitle: "DxSwitch — Accessible Boolean Toggle Control",
    category: "Buttons & Toggles",
    summary: "ARIA switch control with primary label, helper description, and card layout mode.",
    description:
      "Keyboard-accessible boolean switch primitive built on native button role='switch' semantics with Signal Orange active state and smooth thumb motion.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI / Radix Switch: role='switch', aria-checked, Space/Enter toggle, label click toggles, SSR-safe ids."],
    props: [
      { name: "modelValue / checked", type: "boolean", defaultValue: "false", description: "Checked state (v-model in Vue, checked + onCheckedChange in React)." },
      { name: "label", type: "string", defaultValue: "''", description: "Setting heading; becomes the switch's accessible name." },
      { name: "description", type: "string", defaultValue: "''", description: "Supporting caption, linked with aria-describedby." },
      { name: "size", type: "'sm' | 'md'", defaultValue: "'md'", description: "Track size." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables interaction." },
    ],
    defaultUsage: `<DxSwitch v-model="enabled" label="Zero-retention tab mode" description="Keep payloads local." />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: boolean; label?: string; description?: string }>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
</script>
<template>
  <div class="dx-switch-wrap" @click="emit('update:modelValue', !props.modelValue)">
    <div class="dx-switch-copy">
      <span v-if="props.label" class="dx-switch-label">{{ props.label }}</span>
      <span v-if="props.description" class="dx-switch-desc">{{ props.description }}</span>
    </div>
    <button type="button" role="switch" :aria-checked="props.modelValue" :class="['dx-switch-track', { 'is-on': props.modelValue }]" @click.stop="emit('update:modelValue', !props.modelValue)">
      <span class="dx-switch-thumb" />
    </button>
  </div>
</template>`,
    reactSource: `export function DxSwitch({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label?: string; description?: string }) {
  return (
    <div onClick={() => onChange(!checked)} className="flex cursor-pointer items-start justify-between gap-4">
      <div>
        {label && <div className="text-sm font-medium text-[#211C19]">{label}</div>}
        {description && <div className="text-xs text-[#665B54]">{description}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={(e) => { e.stopPropagation(); onChange(!checked); }}
        className={\`relative h-5.5 w-9.5 rounded-full border p-0.5 transition \${checked ? "border-[#FF5722] bg-[#FF5722]" : "border-[#D9CCC3] bg-[#EDE4DD]"}\`}
      >
        <span className={\`block h-4 w-4 rounded-full bg-white shadow transition-transform \${checked ? "translate-x-4" : ""}\`} />
      </button>
    </div>
  );
}`,
  },
  {
    slug: "checkbox",
    tag: "DxCheckboxCard",
    fileName: "registry/vue/checkbox.vue",
    title: "Checkbox & Checkbox Card",
    seoTitle: "DxCheckboxCard — Selectable Option & Card Box",
    category: "Buttons & Toggles",
    summary: "Custom vector checkbox and full-card multi-select option with Signal border highlight.",
    description:
      "Multi-select checkbox and selectable card primitive for permission scopes, feature flags, and deployment checklists with full keyboard toggling.",
    variantsCount: 3,
    a11yNotes: ["Built on Reka UI / Radix Checkbox: role='checkbox', aria-checked incl. mixed, Space toggles, hidden native input for forms."],
    props: [
      { name: "modelValue / checked", type: "boolean | 'indeterminate'", defaultValue: "false", description: "Selection state (v-model in Vue, checked + onCheckedChange in React)." },
      { name: "title", type: "string", defaultValue: "required", description: "Option title; becomes the accessible name." },
      { name: "description", type: "string", defaultValue: "''", description: "Option subtitle." },
    ],
    defaultUsage: `<DxCheckboxCard v-model="edgeCache" title="Enable Edge Cache" description="Stale-while-revalidate 60s" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: boolean; title: string; description?: string }>();
defineEmits<{ "update:modelValue": [value: boolean] }>();
</script>
<template>
  <button type="button" role="checkbox" :aria-checked="modelValue" :class="['dx-check-card', { 'is-selected': modelValue }]" @click="$emit('update:modelValue', !modelValue)">
    <span class="dx-check-box" aria-hidden="true">{{ modelValue ? "✓" : "" }}</span>
    <span>
      <strong style="display:block;font-size:13px">{{ title }}</strong>
      <small v-if="description" style="color:var(--dx-muted)">{{ description }}</small>
    </span>
  </button>
</template>`,
    reactSource: `export function DxCheckboxCard({ checked, onChange, title, description }: { checked: boolean; onChange: (v: boolean) => void; title: string; description?: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={\`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition \${checked ? "border-[#FF5722] bg-[#FFF9F5] ring-1 ring-[#FF5722]" : "border-[#EDE4DD] bg-white"}\`}
    >
      <span className={\`mt-0.5 flex h-4.5 w-4.5 items-center justify-center rounded border text-[11px] text-white \${checked ? "border-[#FF5722] bg-[#FF5722]" : "border-[#D9CCC3] bg-white"}\`}>
        {checked ? "✓" : ""}
      </span>
      <span>
        <span className="block text-sm font-semibold text-[#211C19]">{title}</span>
        {description && <span className="text-xs text-[#665B54]">{description}</span>}
      </span>
    </button>
  );
}`,
  },
  {
    slug: "radio-card",
    tag: "DxRadioCards",
    fileName: "registry/vue/radio-card.vue",
    title: "Radio Group & Plan Cards",
    seoTitle: "DxRadioCards — Pricing & Runtime Tier Cards",
    category: "Buttons & Toggles",
    summary: "Single-select architectural radio cards for pricing plans, models, and compute tiers.",
    description:
      "BoardUI-style radio card group displaying title, badge price/latency, and description with Signal Orange active ring and ARIA radiogroup support.",
    variantsCount: 3,
    a11yNotes: ["Implements role='radiogroup' and role='radio' with aria-checked."],
    props: [
      { name: "modelValue", type: "string", defaultValue: "required", description: "Selected card value." },
      { name: "options", type: "{ value: string; title: string; meta?: string; description: string }[]", defaultValue: "required", description: "Selectable card definitions." },
    ],
    defaultUsage: `<DxRadioCards v-model="tier" :options="tiers" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: string; options: { value: string; title: string; meta?: string; description: string }[] }>();
defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div role="radiogroup" style="display:flex;flex-direction:column;gap:8px">
    <button v-for="o in options" :key="o.value" type="button" role="radio" :aria-checked="o.value === modelValue" :class="['dx-radio-card', { 'is-selected': o.value === modelValue }]" @click="$emit('update:modelValue', o.value)">
      <span class="dx-radio-dot" aria-hidden="true" />
      <span style="flex:1">
        <strong style="font-size:13.5px">{{ o.title }}</strong>
        <small v-if="o.meta" style="float:right;font-family:var(--dx-mono)">{{ o.meta }}</small>
        <span style="display:block;font-size:12px;color:var(--dx-muted)">{{ o.description }}</span>
      </span>
    </button>
  </div>
</template>`,
    reactSource: `export function DxRadioCards({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; title: string; meta?: string; description: string }[] }) {
  return (
    <div role="radiogroup" className="flex flex-col gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={\`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition \${active ? "border-[#FF5722] bg-[#FFF9F5] ring-1 ring-[#FF5722]" : "border-[#EDE4DD] bg-white"}\`}
          >
            <span className={\`mt-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border \${active ? "border-[#FF5722]" : "border-[#D9CCC3]"}\`}>
              {active && <span className="h-2.5 w-2.5 rounded-full bg-[#FF5722]" />}
            </span>
            <span className="flex-1">
              <span className="flex justify-between text-sm font-semibold text-[#211C19]">
                <span>{o.title}</span>
                {o.meta && <span className="font-mono text-xs text-[#BD380F]">{o.meta}</span>}
              </span>
              <span className="block text-xs text-[#665B54]">{o.description}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: "theme-toggle",
    tag: "DxThemeToggle",
    fileName: "registry/vue/theme-toggle.vue",
    title: "Theme & Surface Toggle",
    seoTitle: "DxThemeToggle — Light, Dark & System Switcher",
    category: "Buttons & Toggles",
    summary: "Tri-state theme control switching between light, dark, and system preference.",
    description:
      "Design-system theme switcher that reports a light, dark, or system choice through v-model; the host app applies it (class, data attribute, or storage).",
    variantsCount: 3,
    a11yNotes: ["Built on Reka UI ToggleGroup (single): labelled group with roving focus and arrow-key navigation; one theme always stays selected. The component only reports the choice, so the host app must apply it."],
    props: [
      { name: "v-model (modelValue)", type: "'light' | 'dark' | 'system'", defaultValue: "'system'", description: "Selected theme preference." },
      { name: "size", type: "'sm' | 'md'", defaultValue: "'md'", description: "Control size." },
      { name: "showLabels", type: "boolean", defaultValue: "false", description: "Shows text labels next to the icons." },
      { name: "label", type: "string", defaultValue: "'Theme'", description: "Accessible name of the group." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the control." },
    ],
    defaultUsage: `<DxThemeToggle v-model="theme" show-labels />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: "light" | "warm" | "dark" }>();
defineEmits<{ "update:modelValue": [value: "light" | "warm" | "dark"] }>();
</script>
<template>
  <div class="dx-shell-theme-group" role="radiogroup" aria-label="Surface theme">
    <button v-for="m in (['light', 'warm', 'dark'] as const)" :key="m" type="button" role="radio" :aria-checked="modelValue === m" :class="['dx-shell-theme-btn', { 'is-active': modelValue === m }]" @click="$emit('update:modelValue', m)">
      {{ m }}
    </button>
  </div>
</template>`,
    reactSource: `export function DxThemeToggle({ value, onChange }: { value: "light" | "warm" | "dark"; onChange: (v: "light" | "warm" | "dark") => void }) {
  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex rounded-lg border border-[#EDE4DD] bg-[#FAF8F6] p-0.5">
      {(["light", "warm", "dark"] as const).map((m) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={value === m}
          onClick={() => onChange(m)}
          className={\`rounded-md px-2.5 py-1 text-xs font-semibold capitalize \${value === m ? "bg-white text-[#211C19] shadow-xs" : "text-[#665B54]"}\`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}`,
  },

  // ================= FORMS & PICKERS (14) =================
  {
    slug: "input",
    tag: "DxInput",
    fileName: "registry/vue/input.vue",
    title: "Input Field",
    seoTitle: "DxInput — Text Field with Prefix & Validation",
    category: "Forms & Pickers",
    summary: "Labelled text field with prefix/suffix affixes, monospace mode, clear button, and an error alert.",
    description:
      "Text input with a real label, optional leading and trailing affixes, a monospace option, a clear button, helper text, and an inline error that is announced and linked with aria-describedby. Extra attributes (autocomplete, inputmode, maxlength) pass through to the input.",
    variantsCount: 4,
    a11yNotes: ["The label is bound with for/id from useId(); description and error are linked with aria-describedby, the error is role='alert' and sets aria-invalid, and the clear button has an accessible name."],
    props: [
      { name: "v-model (modelValue)", type: "string", defaultValue: "''", description: "Bound text value." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label; without it, pass ariaLabel." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text linked via aria-describedby." },
      { name: "error", type: "string", defaultValue: "''", description: "Error message; sets aria-invalid and role='alert'." },
      { name: "prefix / suffix", type: "string", defaultValue: "''", description: "Leading or trailing affix text." },
      { name: "mono", type: "boolean", defaultValue: "false", description: "Monospace input font." },
      { name: "clearable", type: "boolean", defaultValue: "false", description: "Shows a clear button while the field has a value." },
      { name: "type / placeholder / name", type: "string", defaultValue: "'text'", description: "Native input attributes." },
      { name: "disabled / required", type: "boolean", defaultValue: "false", description: "Native disabled and required states." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxInput v-model="url" label="Endpoint" prefix="https://" description="Public hostname only." mono clearable />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: string; label?: string; prefix?: string; suffix?: string; error?: string; hint?: string; mono?: boolean }>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const id = useId();
</script>
<template>
  <div class="dx-field">
    <label v-if="props.label" :for="id" class="dx-field-label">{{ props.label }}</label>
    <div :class="['dx-input-shell', { 'has-error': Boolean(props.error) }]">
      <span v-if="props.prefix" class="dx-input-affix">{{ props.prefix }}</span>
      <input :id="id" :value="props.modelValue" :class="['dx-input-el', { 'is-mono': props.mono }]" @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)">
      <span v-if="props.suffix" class="dx-input-affix dx-input-affix-end">{{ props.suffix }}</span>
    </div>
    <p v-if="props.error" class="dx-field-error" role="alert">{{ props.error }}</p>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxInput({ label, prefix, suffix, error, mono, className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; prefix?: string; suffix?: string; error?: string; mono?: boolean }) {
  const id = React.useId();
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-semibold text-[#211C19]">{label}</label>}
      <div className={\`flex items-center overflow-hidden rounded-md border bg-white focus-within:border-[#FF5722] focus-within:ring-2 focus-within:ring-[#FFE2D2] \${error ? "border-red-500" : "border-[#D9CCC3]"}\`}>
        {prefix && <span className="border-r border-[#EDE4DD] bg-[#FAF8F6] px-2.5 py-2 text-xs text-[#665B54]">{prefix}</span>}
        <input id={id} className={\`flex-1 bg-transparent px-3 py-2 text-sm text-[#211C19] outline-none \${mono ? "font-mono text-xs" : ""} \${className}\`} {...props} />
        {suffix && <span className="border-l border-[#EDE4DD] bg-[#FAF8F6] px-2.5 py-2 text-xs text-[#665B54]">{suffix}</span>}
      </div>
      {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}`,
  },
  {
    slug: "textarea",
    tag: "DxTextarea",
    fileName: "registry/vue/textarea.vue",
    title: "Autogrow Textarea",
    seoTitle: "DxTextarea — Multi-Line Prompt & Note Field",
    category: "Forms & Pickers",
    summary: "Multi-line text field with a live character counter, error state, and optional monospace mode.",
    description:
      "Labelled textarea that grows with its content (where the browser supports field-sizing) up to a maximum height, with a live character counter tied to maxLength, helper text, an inline error, and an optional monospace mode for JSON or prompts.",
    variantsCount: 2,
    a11yNotes: ["The label is bound with for/id; the counter, description and error are linked with aria-describedby, and the error is role='alert' with aria-invalid. The counter is not a live region, so typing is not announced character by character."],
    props: [
      { name: "v-model (modelValue)", type: "string", defaultValue: "''", description: "Text content." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label; without it, pass ariaLabel." },
      { name: "maxLength", type: "number", defaultValue: "undefined", description: "Enforces the native maxlength and shows a used / max counter." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text linked via aria-describedby." },
      { name: "error", type: "string", defaultValue: "''", description: "Error message; sets aria-invalid and role='alert'." },
      { name: "rows", type: "number", defaultValue: "3", description: "Initial visible rows." },
      { name: "mono", type: "boolean", defaultValue: "false", description: "Monospace font." },
      { name: "placeholder / name / disabled / required", type: "string | boolean", defaultValue: "undefined", description: "Native textarea attributes." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxTextarea v-model="notes" label="System instructions" :max-length="400" description="Shown to the model on every run." />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: string; label?: string; maxLength?: number }>();
defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div class="dx-field">
    <div class="dx-field-top">
      <label v-if="label" class="dx-field-label">{{ label }}</label>
      <span v-if="maxLength" class="dx-field-optional">{{ modelValue.length }} / {{ maxLength }}</span>
    </div>
    <div class="dx-input-shell">
      <textarea rows="3" class="dx-input-el" :value="modelValue" @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)" />
    </div>
  </div>
</template>`,
    reactSource: `export function DxTextarea({ label, value = "", maxLength, onChange }: { label?: string; value: string; maxLength?: number; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-xs">
        {label && <label className="font-semibold text-[#211C19]">{label}</label>}
        {maxLength && <span className="font-mono text-[#665B54]">{value.length}/{maxLength}</span>}
      </div>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-[#D9CCC3] bg-white p-3 text-sm text-[#211C19] outline-none focus:border-[#FF5722] focus:ring-2 focus:ring-[#FFE2D2]"
      />
    </div>
  );
}`,
  },
  {
    slug: "select",
    tag: "DxSelect",
    fileName: "registry/vue/select.vue",
    title: "Select",
    seoTitle: "DxSelect — Accessible Single-Select Dropdown",
    category: "Forms & Pickers",
    summary: "Accessible single-select dropdown with option hints and keyboard type-ahead.",
    description:
      "Keyboard-driven select built on Reka UI supporting ArrowUp/ArrowDown navigation, type-ahead, Enter selection, Escape close, and right-aligned metadata hints. Options are not searchable.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Select: trigger exposes combobox/listbox semantics, ArrowUp/ArrowDown navigation, type-ahead by first letter, Enter selects, Escape closes. Not searchable; use a combobox for large lists."],
    props: [
      { name: "v-model (modelValue)", type: "string", defaultValue: "undefined", description: "Selected option value." },
      { name: "options", type: "(string | { value: string; label: string; hint?: string; disabled?: boolean })[]", defaultValue: "required", description: "Options; a plain string is used as both value and label." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible field label." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text below the field." },
      { name: "placeholder", type: "string", defaultValue: "'Select an option'", description: "Text shown when nothing is selected." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Form field name (renders a hidden input)." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the select." },
      { name: "required", type: "boolean", defaultValue: "false", description: "Marks the field as required." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxSelect v-model="region" label="Edge region" :options="[{ value: 'mnl', label: 'Manila (MNL)', hint: '4ms' }, 'Singapore']" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: string; options: { value: string; label: string; hint?: string }[] }>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const q = ref("");
const filtered = computed(() =>
  props.options.filter((o) => o.label.toLowerCase().includes(q.value.toLowerCase())),
);
</script>
<template>
  <div class="dx-field">
    <input v-model="q" placeholder="Filter options..." class="dx-input-el" >
    <ul role="listbox" style="margin:0;padding:4px;border:1px solid var(--dx-line);border-radius:8px;list-style:none">
      <li v-for="o in filtered" :key="o.value" role="option" :aria-selected="o.value === props.modelValue" style="padding:6px 10px;cursor:pointer;display:flex;justify-content:space-between" @click="emit('update:modelValue', o.value)">
        <span>{{ o.label }}</span>
        <small v-if="o.hint">{{ o.hint }}</small>
      </li>
    </ul>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxSelect({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string; hint?: string }[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-md border border-[#D9CCC3] bg-white px-3 py-2 text-sm text-[#211C19] outline-none focus:border-[#FF5722]"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}{o.hint ? \` (\${o.hint})\` : ""}</option>
      ))}
    </select>
  );
}`,
  },
  {
    slug: "input-otp",
    tag: "DxInputOtp",
    fileName: "registry/vue/input-otp.vue",
    title: "OTP Verification Input",
    seoTitle: "DxInputOtp — 6-Digit Security Code Input",
    category: "Forms & Pickers",
    summary: "Segmented one-time passcode input with auto-advance, backspace jump, and clipboard paste.",
    description:
      "Six-cell numeric verification input for magic-link authentication, 2FA enrollment, and destructive deployment confirmations with paste distribution.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI PinInput: one input per cell with auto-advance, Backspace jump, paste distribution, and autocomplete='one-time-code'; label and description are linked via aria-labelledby/aria-describedby."],
    props: [
      { name: "v-model (modelValue)", type: "string", defaultValue: "''", description: "Combined code string." },
      { name: "length", type: "number", defaultValue: "6", description: "Number of code cells." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible field label." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text below the cells." },
      { name: "numeric", type: "boolean", defaultValue: "true", description: "Digits only (numeric keypad)." },
      { name: "mask", type: "boolean", defaultValue: "false", description: "Masks entered characters like a password." },
      { name: "placeholder", type: "string", defaultValue: "''", description: "Placeholder shown in empty cells." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Form field name." },
      { name: "disabled / required / invalid", type: "boolean", defaultValue: "false", description: "Disabled, required, and error states." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
      { name: "@complete", type: "(value: string) => void", defaultValue: "—", description: "Event emitted once every cell is filled." },
    ],
    defaultUsage: `<DxInputOtp v-model="code" :length="6" label="Verification code" @complete="verify" />`,
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: string; length?: number }>(), { length: 6 });
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
function onDigit(i: number, val: string) {
  const chars = props.modelValue.padEnd(props.length, " ").split("");
  chars[i] = val.slice(-1) || " ";
  emit("update:modelValue", chars.join("").trimEnd());
}
</script>
<template>
  <div class="dx-otp-row" role="group" aria-label="Verification code">
    <input v-for="i in props.length" :key="i" class="dx-otp-cell" maxlength="1" inputmode="numeric" :aria-label="\`Digit \${i}\`" :value="props.modelValue[i - 1] || ''" @input="onDigit(i - 1, ($event.target as HTMLInputElement).value)">
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxInputOtp({ value, onChange, length = 6 }: { value: string; onChange: (v: string) => void; length?: number }) {
  return (
    <div role="group" aria-label="One-time code" className="inline-flex items-center gap-2">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          maxLength={1}
          inputMode="numeric"
          aria-label={\`Digit \${i + 1}\`}
          value={value[i] ?? ""}
          onChange={(e) => {
            const next = value.padEnd(length, " ").split("");
            next[i] = e.target.value.slice(-1) || " ";
            onChange(next.join("").trimEnd());
          }}
          className="h-11 w-9.5 rounded-lg border border-[#D9CCC3] bg-white text-center font-mono text-base font-semibold text-[#211C19] outline-none focus:border-[#FF5722] focus:ring-2 focus:ring-[#FFE2D2]"
        />
      ))}
    </div>
  );
}`,
  },
  {
    slug: "slider",
    tag: "DxSlider",
    fileName: "registry/vue/slider.vue",
    title: "Range Slider",
    seoTitle: "DxSlider — Precision Numeric Range Control",
    category: "Forms & Pickers",
    summary: "Tactile range slider with live tabular monospace readout for rates, temperature, and limits.",
    description:
      "Accessible range input for LLM temperature, billable hours, and rate limits featuring tabular monospace value pills and keyboard step precision.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Slider: role='slider' thumb with aria-valuenow/min/max, ArrowLeft/Right, ArrowUp/Down, Home/End, and PageUp/PageDown keys; the readout is aria-hidden so the value is announced once."],
    props: [
      { name: "v-model (modelValue)", type: "number", defaultValue: "0", description: "Numeric slider value." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text next to the label." },
      { name: "min / max / step", type: "number", defaultValue: "0 / 100 / 1", description: "Range bounds and step increment." },
      { name: "unit", type: "string", defaultValue: "''", description: "Suffix appended to the readout, for example '%'." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Form field name." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the slider." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxSlider v-model="temperature" label="Model temperature" :min="0" :max="1" :step="0.1" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: number; label?: string; min?: number; max?: number; step?: number; unit?: string }>();
defineEmits<{ "update:modelValue": [value: number] }>();
</script>
<template>
  <div class="dx-field">
    <div class="dx-field-top">
      <span class="dx-field-label">{{ label }}</span>
      <code style="font-size:12px">{{ modelValue }}{{ unit }}</code>
    </div>
    <input type="range" class="dx-slider-track" :value="modelValue" :min="min ?? 0" :max="max ?? 100" :step="step ?? 1" @input="$emit('update:modelValue', Number(($event.target as HTMLInputElement).value))">
  </div>
</template>`,
    reactSource: `export function DxSlider({ label, value, min = 0, max = 100, step = 1, unit = "", onChange }: { label?: string; value: number; min?: number; max?: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex justify-between text-xs">
        <span className="font-semibold text-[#211C19]">{label}</span>
        <span className="font-mono text-[#BD380F]">{value}{unit}</span>
      </div>
      <input type="range" value={value} min={min} max={max} step={step} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[#FF5722]" />
    </div>
  );
}`,
  },
  {
    slug: "token-input",
    tag: "DxTokenInput",
    fileName: "registry/vue/token-input.vue",
    title: "Tag & Token Input",
    seoTitle: "DxTokenInput — Multi-Chip Tag & Domain Field",
    category: "Forms & Pickers",
    summary: "Multi-value chip input: Enter or comma adds a token, Backspace on an empty field removes the last.",
    description:
      "Tag field for allowlists and recipients. Enter, comma, paste (split on commas and newlines) or blur commit a token; each chip has a remove button and Backspace on an empty field removes the last chip. Duplicates are ignored unless allowed, and add/remove changes are announced politely.",
    variantsCount: 2,
    a11yNotes: ["Chips are a list of tokens, each with a 'Remove <token>' button; Backspace in the empty field removes the last token. Adds and removals are announced through a polite status region."],
    props: [
      { name: "v-model (modelValue)", type: "string[]", defaultValue: "[]", description: "Active tokens." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label; without it, pass ariaLabel." },
      { name: "description", type: "string", defaultValue: "''", description: "Helper text linked via aria-describedby." },
      { name: "placeholder", type: "string", defaultValue: "'Add tag...'", description: "Placeholder of the trailing input." },
      { name: "delimiters", type: "string[]", defaultValue: "[',']", description: "Keys that commit the draft, besides Enter." },
      { name: "allowDuplicates", type: "boolean", defaultValue: "false", description: "Allow the same token more than once." },
      { name: "max", type: "number", defaultValue: "undefined", description: "Maximum number of tokens." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Renders one hidden input per token for form posts." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the field and remove buttons." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxTokenInput v-model="origins" label="Allowed origins" placeholder="Add hostname..." />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: string[]; placeholder?: string }>();
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();
const draft = ref("");
function add() {
  const v = draft.value.trim();
  if (v && !props.modelValue.includes(v)) emit("update:modelValue", [...props.modelValue, v]);
  draft.value = "";
}
</script>
<template>
  <div class="dx-token-box">
    <span v-for="t in props.modelValue" :key="t" class="dx-badge dx-badge-mono">
      {{ t }}
      <button type="button" :aria-label="\`Remove \${t}\`" @click="emit('update:modelValue', props.modelValue.filter((x) => x !== t))">×</button>
    </span>
    <input v-model="draft" :placeholder="props.placeholder || 'Type & Enter...'" style="border:0;outline:none;font-size:12.5px;flex:1;min-width:90px;background:transparent" @keydown.enter.prevent="add">
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxTokenInput({ value, onChange, placeholder = "Add token..." }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = React.useState("");
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#D9CCC3] bg-white px-2.5 py-1.5">
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-full border border-[#EDE4DD] bg-[#FAF8F6] px-2.5 py-0.5 font-mono text-xs text-[#211C19]">
          {t}
          <button type="button" aria-label={\`Remove \${t}\`} onClick={() => onChange(value.filter((x) => x !== t))}>×</button>
        </span>
      ))}
      <input
        value={draft}
        placeholder={placeholder}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && draft.trim()) {
            e.preventDefault();
            if (!value.includes(draft.trim())) onChange([...value, draft.trim()]);
            setDraft("");
          }
        }}
        className="min-w-[90px] flex-1 bg-transparent text-xs outline-none"
      />
    </div>
  );
}`,
  },
  {
    slug: "date-picker",
    tag: "DxDatePicker",
    fileName: "registry/vue/date-picker.vue",
    title: "Date & Schedule Picker",
    seoTitle: "DxDatePicker — Calendar Grid & Quick Presets",
    category: "Forms & Pickers",
    summary: "Popover calendar date picker with min/max bounds and quick presets (Today, +7 days).",
    description:
      "Accessible date picker built on Reka UI Popover + Calendar with @internationalized/date. Binds an ISO YYYY-MM-DD string, respects min/max bounds, and offers optional quick-preset buttons for due dates, retention windows, and scheduled deployments.",
    variantsCount: 2,
    a11yNotes: [
      "Built on Reka UI Popover + Calendar: days render as gridcells (role=grid in the React build), each day button carries an aria-label with the full date, and the selected day exposes aria-selected.",
      "Keyboard: arrow keys move by day/week, PageUp/PageDown change month, Home/End jump to the start/end of the week, Enter or Space selects, Escape closes the popover and returns focus to the trigger.",
      "Dates outside min/max are disabled and presets that fall outside the range are disabled too.",
    ],
    props: [
      { name: "v-model (modelValue)", type: "string | null", defaultValue: "null", description: "Selected date as an ISO string (YYYY-MM-DD)." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible field label." },
      { name: "placeholder", type: "string", defaultValue: "'Pick a date'", description: "Text shown when no date is selected." },
      { name: "min", type: "string", defaultValue: "undefined", description: "Earliest selectable date (YYYY-MM-DD)." },
      { name: "max", type: "string", defaultValue: "undefined", description: "Latest selectable date (YYYY-MM-DD)." },
      { name: "presets", type: "{ label: string; value: string }[]", defaultValue: "[]", description: "Quick-pick buttons shown above the calendar; value is an ISO date." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the picker." },
      { name: "locale", type: "string", defaultValue: "'en-US'", description: "Locale for month, weekday, and date formatting." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxDatePicker v-model="dueDate" label="Invoice due" min="2026-12-01" :presets="[{ label: 'Today', value: '2026-12-10' }, { label: '+7 days', value: '2026-12-17' }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: number; monthLabel?: string }>();
defineEmits<{ "update:modelValue": [day: number] }>();
</script>
<template>
  <div class="dx-calendar-mini">
    <strong style="font-size:12.5px">{{ monthLabel || "December 2026" }}</strong>
    <div class="dx-cal-grid">
      <button v-for="d in 31" :key="d" type="button" :class="['dx-cal-day', { 'is-picked': d === modelValue }]" @click="$emit('update:modelValue', d)">
        {{ d }}
      </button>
    </div>
  </div>
</template>`,
    reactSource: `export function DxDatePicker({ day, onChange, monthLabel = "December 2026" }: { day: number; onChange: (d: number) => void; monthLabel?: string }) {
  return (
    <div className="w-64 rounded-xl border border-[#EDE4DD] bg-white p-3">
      <div className="text-xs font-semibold text-[#211C19]">{monthLabel}</div>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs">
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => onChange(d)}
            className={\`h-7 rounded-md \${d === day ? "bg-[#FF5722] font-semibold text-white" : "text-[#211C19] hover:bg-[#FFF9F5]"}\`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "file-upload",
    tag: "DxFileUpload",
    fileName: "registry/vue/file-upload.vue",
    title: "File Dropzone",
    seoTitle: "DxFileUpload — Drag & Drop Asset Uploader",
    category: "Forms & Pickers",
    summary: "Dashed drop zone built on a real file input, with type and size checks and a removable file list.",
    description:
      "A label wraps a visually hidden input[type=file], so click, Enter and Space open the native picker and drag-and-drop works on the same zone. Files are checked against accept and maxSizeMb before they are selected; rejected files are reported in an alert and through a reject event. Selected files are listed with size and a remove button.",
    variantsCount: 2,
    a11yNotes: ["The drop zone is a label around a focusable input[type=file] (hidden visually, not with display:none), so keyboard and screen readers use the native control; the hint is linked with aria-describedby and rejections are announced with role='alert'."],
    props: [
      { name: "v-model (modelValue)", type: "File[]", defaultValue: "[]", description: "Selected files." },
      { name: "accept", type: "string", defaultValue: "undefined", description: "Extensions, MIME types or wildcards, as in input[accept]; enforced for drops too." },
      { name: "maxSizeMb", type: "number", defaultValue: "10", description: "Per-file size limit; larger files are rejected." },
      { name: "multiple", type: "boolean", defaultValue: "false", description: "Allow several files; otherwise a new pick replaces the old one." },
      { name: "label / description", type: "string", defaultValue: "''", description: "Visible label and helper text." },
      { name: "name / disabled", type: "string | boolean", defaultValue: "undefined", description: "Native input attributes." },
      { name: "@reject", type: "{ file: File; reason: 'type' | 'size' }[]", defaultValue: "-", description: "Emitted when files fail the checks." },
      { name: "ariaLabel", type: "string", defaultValue: "'Choose files'", description: "Accessible name when no visible label is used." },
    ],
    defaultUsage: `<DxFileUpload v-model="files" label="Schema" accept=".json,.sql,.md" :max-size-mb="5" multiple />`,
    vueSource: `<script setup lang="ts">
defineProps<{ accept?: string; maxSizeMb?: number }>();
</script>
<template>
  <label class="dx-dropzone">
    <input type="file" :accept="accept" style="display:none">
    <strong style="display:block;font-size:13px">Drop files here or click to browse</strong>
    <small style="color:var(--dx-muted)">Supports {{ accept || ".json, .md, .csv" }} · up to {{ maxSizeMb || 10 }}MB</small>
  </label>
</template>`,
    reactSource: `export function DxFileUpload({ accept = ".json,.md,.csv", maxSizeMb = 10, onFiles }: { accept?: string; maxSizeMb?: number; onFiles?: (files: FileList | null) => void }) {
  return (
    <label className="block w-full cursor-pointer rounded-xl border border-dashed border-[#D9CCC3] bg-[#FAF8F6] p-5 text-center transition hover:border-[#FF5722] hover:bg-[#FFF9F5]">
      <input type="file" accept={accept} className="hidden" onChange={(e) => onFiles?.(e.target.files)} />
      <span className="block text-sm font-semibold text-[#211C19]">Drop files here or click to browse</span>
      <span className="text-xs text-[#665B54]">{accept} · up to {maxSizeMb}MB</span>
    </label>
  );
}`,
  },

  // Sources for the entries below come from registry/ (see withRegistrySource).
  {
    slug: "label",
    tag: "DxLabel",
    fileName: "registry/vue/label.vue",
    title: "Label",
    seoTitle: "DxLabel — Accessible Form Label",
    category: "Forms & Pickers",
    summary: "Form label with required and optional markers that focuses its control on click.",
    description:
      "Accessible Vue 3 and React label built on Reka UI / Radix Label, with a Signal required marker, an optional hint and a disabled state.",
    variantsCount: 3,
    a11yNotes: [
      "Renders a native <label>: clicking it focuses or toggles the control named by for / htmlFor.",
      "The required asterisk is aria-hidden; also set required on the control so screen readers announce it.",
    ],
    props: [
      { name: "for / htmlFor", type: "string", defaultValue: "undefined", description: "Id of the control this label names." },
      { name: "required", type: "boolean", defaultValue: "false", description: "Shows a visual required marker." },
      { name: "optional", type: "boolean", defaultValue: "false", description: "Shows an (optional) hint." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Dims the label to match a disabled control." },
    ],
    defaultUsage: `<DxLabel for="project" required>Project name</DxLabel>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "field",
    tag: "DxField",
    fileName: "registry/vue/field.vue",
    title: "Field",
    seoTitle: "DxField — Label, Help Text & Error Wrapper",
    category: "Forms & Pickers",
    summary: "Wraps any control with a label, help text and an error message, and wires up the ids.",
    description:
      "Form field helper that pairs a DxLabel with any input, select or textarea, passing id, aria-describedby and aria-invalid to the control through a scoped slot (Vue) or render prop (React).",
    variantsCount: 3,
    a11yNotes: [
      "Links the label to the control with for/id, and help text and errors with aria-describedby.",
      "Sets aria-invalid on the control and announces the error with role='alert'.",
    ],
    props: [
      { name: "label", type: "string", defaultValue: "required", description: "Visible label text." },
      { name: "description", type: "string", defaultValue: "''", description: "Help text under the control." },
      { name: "error", type: "string", defaultValue: "''", description: "Error message; marks the control invalid." },
      { name: "required / optional", type: "boolean", defaultValue: "false", description: "Label markers; required is also passed to the control." },
      { name: "id / controlId", type: "string", defaultValue: "auto", description: "Id for the control (generated when omitted)." },
      { name: "slot / children", type: "{ id, describedBy, invalid, required, disabled }", defaultValue: "required", description: "Scoped slot (Vue) or render prop (React) that receives the control's props." },
    ],
    defaultUsage: `<DxField v-slot="f" label="Project name" description="Lowercase, no spaces." required>
  <input :id="f.id" v-model="name" class="dx-field__control" :aria-describedby="f.describedBy" :aria-invalid="f.invalid || undefined" :required="f.required" />
</DxField>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "radio-group",
    tag: "DxRadioGroup",
    fileName: "registry/vue/radio-group.vue",
    title: "Radio Group",
    seoTitle: "DxRadioGroup — Accessible Radio Buttons",
    category: "Forms & Pickers",
    summary: "Classic single-choice radio buttons with labels, descriptions and arrow-key navigation.",
    description:
      "Compact radio group built on Reka UI / Radix RadioGroup with a group label, per-option help text, horizontal or vertical layout and form submission. For large cards use Radio Cards.",
    variantsCount: 2,
    a11yNotes: [
      "role='radiogroup' named by its label; arrow keys move and select, Tab enters and leaves the group.",
      "Each option text is a <label> for its radio, and its description is linked with aria-describedby.",
    ],
    props: [
      { name: "modelValue / value", type: "string", defaultValue: "undefined", description: "Selected value (v-model in Vue, value + onValueChange in React)." },
      { name: "options", type: "(string | { value; label; description?; disabled? })[]", defaultValue: "required", description: "The choices." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible group label." },
      { name: "orientation", type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: "Layout and arrow-key direction." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Form field name." },
    ],
    defaultUsage: `<DxRadioGroup v-model="runtime" label="Runtime" :options="['Workers', 'Pages', 'Containers']" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "input-group",
    tag: "DxInputGroup",
    fileName: "registry/vue/input-group.vue",
    title: "Input Group",
    seoTitle: "DxInputGroup — Input with Icon & Button Addons",
    category: "Forms & Pickers",
    summary: "Text input with leading and trailing addons: icons, units, or inline action buttons.",
    description:
      "Input shell that holds any leading or trailing content (search icons, units, copy or submit buttons) inside one focus ring, with label, help text and error states.",
    variantsCount: 3,
    a11yNotes: [
      "The input keeps its own label (label or ariaLabel); addons are outside its accessible name.",
      "Buttons inside addons stay in the Tab order and need their own accessible names.",
    ],
    props: [
      { name: "modelValue / value", type: "string", defaultValue: "''", description: "Input text (v-model in Vue, value + onValueChange in React)." },
      { name: "#start / start", type: "slot | ReactNode", defaultValue: "undefined", description: "Leading addon." },
      { name: "#end / end", type: "slot | ReactNode", defaultValue: "undefined", description: "Trailing addon." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label." },
      { name: "description / error", type: "string", defaultValue: "''", description: "Help text and error message." },
    ],
    defaultUsage: `<DxInputGroup v-model="query" aria-label="Search deployments" placeholder="Search…">
  <template #start><SearchIcon /></template>
  <template #end><button type="button">Go</button></template>
</DxInputGroup>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "combobox",
    tag: "DxCombobox",
    fileName: "registry/vue/combobox.vue",
    title: "Combobox",
    seoTitle: "DxCombobox — Searchable Select with Autocomplete",
    category: "Forms & Pickers",
    summary: "Searchable select: type to filter a list, then pick with the keyboard or mouse.",
    description:
      "Autocomplete combobox for long option lists, built on Reka UI Combobox in Vue and on Radix Popover with the WAI-ARIA combobox pattern in React. Shows hints and an empty state.",
    variantsCount: 2,
    a11yNotes: [
      "The input has role='combobox' with aria-expanded and aria-activedescendant; options are role='option' in a listbox.",
      "Typing filters, ArrowUp/ArrowDown move, Enter picks, Escape closes; focus stays in the input.",
    ],
    props: [
      { name: "modelValue / value", type: "string", defaultValue: "undefined", description: "Selected value (v-model in Vue, value + onValueChange in React)." },
      { name: "options", type: "(string | { value; label; hint?; disabled? })[]", defaultValue: "required", description: "The choices." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label." },
      { name: "placeholder", type: "string", defaultValue: "'Search…'", description: "Input placeholder." },
      { name: "emptyText", type: "string", defaultValue: "'No matches'", description: "Shown when nothing matches." },
      { name: "name", type: "string", defaultValue: "undefined", description: "Form field name." },
    ],
    defaultUsage: `<DxCombobox v-model="region" label="Region" :options="regions" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "date-range-picker",
    tag: "DxDateRangePicker",
    fileName: "registry/vue/date-range-picker.vue",
    title: "Date Range Picker",
    seoTitle: "DxDateRangePicker — Range Calendar with Presets",
    category: "Forms & Pickers",
    summary: "Two-month range calendar with preset shortcuts down the side (Last 7 days, Last 30 days, This month …) and Apply.",
    description:
      "Vue 3 and React date range picker. Vue uses Reka UI RangeCalendar; React uses Radix Popover with a built-in keyboard grid. Presets fill the range in one click, the calendar refines it, and nothing changes until Apply.",
    variantsCount: 3,
    a11yNotes: [
      "Each month is a grid: arrow keys move by day and week, Page Up/Down by month, Home/End to the week's ends, Enter or Space picks.",
      "Presets are toggle buttons in a labelled group; the one matching the current range is aria-pressed.",
      "The selected range and day count are announced from a polite live region; Escape or Cancel closes without changing the value.",
    ],
    props: [
      { name: "v-model / value", type: "{ start, end } | null", defaultValue: "null", description: "ISO dates (YYYY-MM-DD). Set on Apply (v-model in Vue, value + onValueChange in React; defaultValue for uncontrolled)." },
      { name: "presets", type: "{ label, range }[]", defaultValue: "Today … Year to date", description: "Side shortcuts. range is { start, end } or a function returning one, so relative presets follow today. Pass [] to hide them." },
      { name: "numberOfMonths", type: "number", defaultValue: "2", description: "Months shown side by side; screens up to 600px wide show one." },
      { name: "min / max", type: "string", defaultValue: "undefined", description: "Selectable bounds, YYYY-MM-DD. Presets outside them are disabled." },
      { name: "label", type: "string", defaultValue: "''", description: "Visible label above the trigger." },
      { name: "placeholder", type: "string", defaultValue: "'Pick a date range'", description: "Trigger text with no value." },
      { name: "locale", type: "string", defaultValue: "'en-US'", description: "Month, weekday and range formatting." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the trigger." },
      { name: "@apply", type: "(range) => void", defaultValue: "—", description: "Fires with the applied range (React: onApply, alongside onValueChange)." },
    ],
    defaultUsage: `<DxDateRangePicker v-model="range" label="Reporting period" />`,
    vueSource: "",
    reactSource: "",
  },

  // ================= NAVIGATION & OVERLAYS (15) =================
  {
    slug: "tabs",
    tag: "DxTabs",
    fileName: "registry/vue/tabs.vue",
    title: "Tabs Navigation",
    seoTitle: "DxTabs — Underline & Pill Tab Bar Primitive",
    category: "Navigation & Overlays",
    summary: "Keyboard-roving tablist with Signal Orange underline or dark pill modes and count badges.",
    description:
      "Accessible Vue 3 and React tab bar supporting ArrowLeft/ArrowRight roving focus, underline and pill visual variants, and metadata count badges. DxTabs builds the tabs from an items array; compose the parts for custom triggers or panels.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Tabs: role='tablist'/'tab'/'tabpanel', aria-selected, roving ArrowLeft/ArrowRight focus with loop, Home/End; use activationMode='manual' to select with Enter/Space."],
    props: [
      { name: "Composable parts", type: "named exports", defaultValue: "—", description: "DxTabsRoot (variant, size, inline), DxTabsList, DxTabsTrigger, DxTabsBadge, DxTabsContent." },
      { name: "v-model (modelValue)", type: "string", defaultValue: "undefined", description: "Active tab value." },
      { name: "items", type: "(string | { value: string; label: string; badge?: string | number; disabled?: boolean })[]", defaultValue: "required", description: "Tab items; a plain string is used as both value and label." },
      { name: "variant", type: "'underline' | 'pills'", defaultValue: "'underline'", description: "Tab bar visual style." },
      { name: "size", type: "'sm' | 'md'", defaultValue: "'md'", description: "Tab size." },
      { name: "inline", type: "boolean", defaultValue: "false", description: "Shrinks the tab bar to its content width." },
      { name: "activationMode", type: "'automatic' | 'manual'", defaultValue: "'automatic'", description: "Select on focus, or only on Enter/Space." },
      { name: "ariaLabel", type: "string", defaultValue: "'Section tabs'", description: "Accessible name of the tab list." },
      { name: "#[value] slot", type: "{ item }", defaultValue: "—", description: "Panel content for the tab with that value, for example #preview." },
      { name: "default slot", type: "{ active }", defaultValue: "—", description: "Content rendered below the tab list." },
    ],
    defaultUsage: `<DxTabs v-model="tab" :items="[{ value: 'vue', label: 'Vue 3' }, { value: 'react', label: 'React' }]">
  <template #vue>Vue source</template>
  <template #react>React source</template>
</DxTabs>`,
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: string; items: { value: string; label: string; badge?: string | number }[]; variant?: "underline" | "pills" }>(), { variant: "underline" });
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
</script>
<template>
  <div class="dx-tabs">
    <div role="tablist" :class="['dx-tablist', { 'dx-tablist-pills': props.variant === 'pills' }]">
      <button v-for="it in props.items" :key="it.value" type="button" role="tab" :aria-selected="it.value === props.modelValue" :class="['dx-tab', { 'is-active': it.value === props.modelValue }]" @click="emit('update:modelValue', it.value)">
        <span>{{ it.label }}</span>
        <span v-if="it.badge !== undefined" class="dx-tab-badge">{{ it.badge }}</span>
      </button>
    </div>
    <slot :active="props.modelValue" />
  </div>
</template>`,
    reactSource: `export function DxTabs({ value, onChange, items }: { value: string; onChange: (v: string) => void; items: { value: string; label: string; badge?: string | number }[] }) {
  return (
    <div role="tablist" className="flex items-center gap-2 border-b border-[#EDE4DD]">
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          role="tab"
          aria-selected={it.value === value}
          onClick={() => onChange(it.value)}
          className={\`relative inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium \${it.value === value ? "font-semibold text-[#211C19] after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-[#FF5722]" : "text-[#665B54]"}\`}
        >
          {it.label}
          {it.badge !== undefined && <span className="rounded-full border border-[#EDE4DD] px-1.5 text-[10px]">{it.badge}</span>}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "breadcrumb",
    tag: "DxBreadcrumb",
    fileName: "registry/vue/breadcrumb.vue",
    title: "Breadcrumb Trail",
    seoTitle: "DxBreadcrumb — Semantic Hierarchy Path Bar",
    category: "Navigation & Overlays",
    summary: "Slash-separated trail in a labelled nav, with aria-current='page' on the last item.",
    description:
      "Ordered-list breadcrumb for deep routes. Earlier items with an href render as links, the last item is plain text marked as the current page, and separators are hidden from assistive tech.",
    variantsCount: 2,
    a11yNotes: ["Wrapped in <nav aria-label='Breadcrumb'> around an ordered list; the last item carries aria-current='page' and separators are aria-hidden."],
    props: [
      { name: "items", type: "{ label: string; href?: string }[]", defaultValue: "required", description: "Ordered segments; the last one is the current page." },
      { name: "ariaLabel", type: "string", defaultValue: "'Breadcrumb'", description: "Accessible name of the nav landmark." },
    ],
    defaultUsage: `<DxBreadcrumb :items="[{ label: 'UI', href: '/ui' }, { label: 'Primitives', href: '/ui/primitives' }, { label: 'Breadcrumb' }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ items: { label: string; href?: string }[] }>();
</script>
<template>
  <nav aria-label="Breadcrumb" style="display:flex;align-items:center;gap:8px;font-size:12.5px">
    <template v-for="(it, idx) in items" :key="it.label">
      <span v-if="idx > 0" aria-hidden="true" style="color:var(--dx-muted)">/</span>
      <a v-if="it.href && idx < items.length - 1" :href="it.href" style="color:var(--dx-muted)">{{ it.label }}</a>
      <strong v-else aria-current="page">{{ it.label }}</strong>
    </template>
  </nav>
</template>`,
    reactSource: `export function DxBreadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
      {items.map((it, idx) => (
        <span key={it.label} className="inline-flex items-center gap-2">
          {idx > 0 && <span aria-hidden="true" className="text-[#665B54]">/</span>}
          {it.href && idx < items.length - 1 ? (
            <a href={it.href} className="text-[#665B54] hover:text-[#211C19]">{it.label}</a>
          ) : (
            <strong aria-current="page" className="font-semibold text-[#211C19]">{it.label}</strong>
          )}
        </span>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: "pagination",
    tag: "DxPagination",
    fileName: "registry/vue/pagination.vue",
    title: "Pagination",
    seoTitle: "DxPagination — Tabular Page & Cursor Controls",
    category: "Navigation & Overlays",
    summary: "Page stepper with Previous/Next, tabular page numbers, and ellipses for long ranges.",
    description:
      "Pagination bar for tables and logs. It always shows the first and last page plus a window around the current one, collapses the rest into ellipses, and disables Previous/Next at the ends.",
    variantsCount: 2,
    a11yNotes: ["Rendered in <nav aria-label='Pagination'>; the current page button has aria-current='page', and every button has a name such as 'Page 3', 'Previous page' or 'Next page'."],
    props: [
      { name: "v-model:page", type: "number", defaultValue: "1", description: "Current 1-based page." },
      { name: "totalPages", type: "number", defaultValue: "required", description: "Total page count." },
      { name: "siblings", type: "number", defaultValue: "1", description: "Page numbers shown on each side of the current page." },
      { name: "ariaLabel", type: "string", defaultValue: "'Pagination'", description: "Accessible name of the nav landmark." },
    ],
    defaultUsage: `<DxPagination v-model:page="page" :total-pages="24" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ page: number; totalPages: number }>();
defineEmits<{ "update:page": [p: number] }>();
</script>
<template>
  <nav aria-label="Pagination" style="display:inline-flex;align-items:center;gap:5px">
    <button type="button" class="dx-btn dx-btn-sm" :disabled="page <= 1" @click="$emit('update:page', page - 1)">Prev</button>
    <button v-for="p in totalPages" :key="p" type="button" :aria-current="p === page ? 'page' : undefined" :class="['dx-btn', 'dx-btn-sm', p === page ? 'dx-btn-primary' : '']" @click="$emit('update:page', p)">
      {{ p }}
    </button>
    <button type="button" class="dx-btn dx-btn-sm" :disabled="page >= totalPages" @click="$emit('update:page', page + 1)">Next</button>
  </nav>
</template>`,
    reactSource: `export function DxPagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  return (
    <nav aria-label="Pagination" className="inline-flex items-center gap-1.5">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className="rounded-md border border-[#D9CCC3] px-2.5 py-1 text-xs disabled:opacity-40">Prev</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          aria-current={p === page ? "page" : undefined}
          onClick={() => onChange(p)}
          className={\`rounded-md border px-2.5 py-1 font-mono text-xs \${p === page ? "border-[#FF5722] bg-[#FF5722] text-white" : "border-[#EDE4DD] bg-white"}\`}
        >
          {p}
        </button>
      ))}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)} className="rounded-md border border-[#D9CCC3] px-2.5 py-1 text-xs disabled:opacity-40">Next</button>
    </nav>
  );
}`,
  },
  {
    slug: "dropdown-menu",
    tag: "DxDropdownMenu",
    fileName: "registry/vue/dropdown-menu.vue",
    title: "Dropdown Action Menu",
    seoTitle: "DxDropdownMenu — Popover Menu with Shortcuts",
    category: "Navigation & Overlays",
    summary: "Floating action menu with keyboard shortcut hints, section dividers, and destructive items.",
    description:
      "Contextual dropdown menu for row actions, workspace switchers, and export formats supporting Escape dismissal and shortcut keycap hints. DxDropdownMenu builds the menu from an items array; compose the parts for custom items.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI DropdownMenu: trigger exposes aria-haspopup and aria-expanded, menu uses role='menu' with ArrowUp/Down, Home/End, type-ahead, Escape dismissal, and focus return to the trigger."],
    props: [
      { name: "Composable parts", type: "named exports", defaultValue: "—", description: "DxDropdownMenuRoot, DxDropdownMenuTrigger, DxDropdownMenuContent, DxDropdownMenuItem (danger), DxDropdownMenuCheckboxItem, DxDropdownMenuLabel, DxDropdownMenuSeparator, DxDropdownMenuGroup, DxDropdownMenuShortcut." },
      { name: "items", type: "DxDropdownMenuEntry[]", defaultValue: "required", description: "Entries: { label, value?, shortcut?, danger?, disabled? }, { type: 'checkbox', label, checked }, { type: 'separator' }, or { type: 'label', label }." },
      { name: "label", type: "string", defaultValue: "'Actions'", description: "Trigger button text." },
      { name: "side", type: "'top' | 'right' | 'bottom' | 'left'", defaultValue: "'bottom'", description: "Preferred side of the trigger." },
      { name: "align", type: "'start' | 'center' | 'end'", defaultValue: "'start'", description: "Alignment against the trigger." },
      { name: "sideOffset", type: "number", defaultValue: "6", description: "Gap between trigger and menu in px." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the trigger." },
      { name: "v-model:open", type: "boolean", defaultValue: "false", description: "Controlled open state." },
      { name: "@select", type: "(item, event) => void", defaultValue: "—", description: "Emitted when an action item is chosen." },
      { name: "@update:checked", type: "(item, checked) => void", defaultValue: "—", description: "Emitted when a checkbox item is toggled." },
      { name: "#trigger slot", type: "{ open }", defaultValue: "—", description: "Replaces the default trigger button." },
    ],
    defaultUsage: `<DxDropdownMenu label="Export" :items="[{ label: 'Copy Vue SFC', shortcut: '⌘C' }, { type: 'separator' }, { label: 'Delete', danger: true }]" @select="onSelect" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ label: string; items: { label: string; shortcut?: string; danger?: boolean }[] }>();
const open = ref(false);
</script>
<template>
  <div style="position:relative;display:inline-block" @keydown.esc="open = false">
    <DxButton size="sm" :aria-expanded="open" @click="open = !open">{{ label }} ▾</DxButton>
    <div v-if="open" role="menu" style="position:absolute;top:calc(100% + 6px);left:0;min-width:190px;padding:6px;border-radius:10px;border:1px solid var(--dx-line);background:var(--dx-paper);box-shadow:0 12px 28px rgba(0,0,0,0.12);z-index:20">
      <button v-for="it in items" :key="it.label" type="button" role="menuitem" style="display:flex;width:100%;justify-content:space-between;padding:7px 10px;border-radius:6px;font-size:12.5px" :style="{ color: it.danger ? 'var(--dx-danger)' : 'var(--dx-ink)' }" @click="open = false">
        <span>{{ it.label }}</span>
        <code v-if="it.shortcut" style="font-size:11px;opacity:0.7">{{ it.shortcut }}</code>
      </button>
    </div>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxDropdownMenu({ label, items }: { label: string; items: { label: string; shortcut?: string; danger?: boolean; onSelect?: () => void }[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-md border border-[#D9CCC3] bg-white px-3 py-1.5 text-xs font-medium">
        {label} ▾
      </button>
      {open && (
        <div role="menu" className="absolute left-0 top-full z-20 mt-1.5 min-w-48 rounded-xl border border-[#EDE4DD] bg-white p-1.5 shadow-lg">
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              role="menuitem"
              onClick={() => { it.onSelect?.(); setOpen(false); }}
              className={\`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs hover:bg-[#FFF9F5] \${it.danger ? "text-red-600" : "text-[#211C19]"}\`}
            >
              <span>{it.label}</span>
              {it.shortcut && <kbd className="font-mono text-[10px] text-[#665B54]">{it.shortcut}</kbd>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}`,
  },
  {
    slug: "tooltip",
    tag: "DxTooltip",
    fileName: "registry/vue/tooltip.vue",
    title: "Tooltip & Micro-Popover",
    seoTitle: "DxTooltip — Accessible Hover & Focus Bubble",
    category: "Navigation & Overlays",
    summary: "High-contrast charcoal tooltip bubble triggered on both pointer hover and keyboard focus.",
    description:
      "Tooltip on Reka UI (Vue) and Radix (React) showing concise explanations and shortcut hints on hover or focus without layout shift.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Tooltip: opens on hover and keyboard focus, closes on Escape, and links the trigger to role='tooltip' via aria-describedby."],
    props: [
      { name: "content", type: "string", defaultValue: "''", description: "Tooltip text (or use the #content slot)." },
      { name: "side", type: "'top' | 'right' | 'bottom' | 'left'", defaultValue: "'top'", description: "Preferred side of the trigger." },
      { name: "align", type: "'start' | 'center' | 'end'", defaultValue: "'center'", description: "Alignment against the trigger." },
      { name: "sideOffset", type: "number", defaultValue: "6", description: "Gap between trigger and bubble in px." },
      { name: "delayDuration", type: "number", defaultValue: "300", description: "Hover delay in ms before opening." },
      { name: "arrow", type: "boolean", defaultValue: "true", description: "Shows the pointer arrow." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the tooltip." },
      { name: "v-model:open", type: "boolean", defaultValue: "false", description: "Optional controlled open state." },
      { name: "default slot", type: "—", defaultValue: "—", description: "The trigger element (must be a single focusable element)." },
      { name: "#content slot", type: "—", defaultValue: "—", description: "Rich tooltip content." },
    ],
    defaultUsage: `<DxTooltip content="Runs locally in browser memory"><DxBadge>Zero server state</DxBadge></DxTooltip>`,
    vueSource: `<script setup lang="ts">
defineProps<{ content: string }>();
const show = ref(false);
const tipId = useId();
</script>
<template>
  <span style="position:relative;display:inline-flex" @mouseenter="show = true" @mouseleave="show = false" @focusin="show = true" @focusout="show = false">
    <span :aria-describedby="tipId"><slot /></span>
    <span v-if="show" :id="tipId" role="tooltip" style="position:absolute;bottom:calc(100% + 7px);left:50%;transform:translateX(-50%);white-space:nowrap;padding:5px 9px;border-radius:6px;background:#211C19;color:#fff;font-size:11.5px;z-index:20">
      {{ content }}
    </span>
  </span>
</template>`,
    reactSource: `import * as React from "react";

export function DxTooltip({ content, children }: { content: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      {open && (
        <span role="tooltip" className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#211C19] px-2.5 py-1 text-[11px] text-white shadow">
          {content}
        </span>
      )}
    </span>
  );
}`,
  },
  {
    slug: "modal",
    tag: "DxModal",
    fileName: "registry/vue/modal.vue",
    title: "Modal Dialog",
    seoTitle: "DxModal — Accessible Teleported Dialog Box",
    category: "Navigation & Overlays",
    summary: "Backdrop-blurred dialog modal with Escape key dismissal and structured action footer.",
    description:
      "Accessible Vue 3 and React modal dialog supporting Escape dismissal, outside click close, ARIA dialog semantics, and confirmation action slots. A ready-made layout over the Dialog parts: compose those directly for anything the props don't cover.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Dialog: role='dialog' with aria-modal, labelled by the title and described by the description, focus trap, focus return to the trigger, and Escape/backdrop dismissal (disable with dismissible=false)."],
    props: [
      { name: "v-model:open", type: "boolean", defaultValue: "false", description: "Dialog visibility." },
      { name: "title", type: "string", defaultValue: "required", description: "Dialog heading." },
      { name: "description", type: "string", defaultValue: "''", description: "Optional subtitle." },
      { name: "dismissible", type: "boolean", defaultValue: "true", description: "Close on backdrop click or Escape." },
      { name: "closeLabel", type: "string", defaultValue: "'Close dialog'", description: "Accessible label of the close button." },
      { name: "default slot", type: "{ close }", defaultValue: "—", description: "Dialog body." },
      { name: "#footer slot", type: "{ close }", defaultValue: "—", description: "Action footer." },
      { name: "#trigger slot", type: "—", defaultValue: "—", description: "Optional element that opens the dialog." },
    ],
    defaultUsage: `<DxModal v-model:open="open" title="Deploy Worker" description="Confirm edge release?">
  <p>Deploy the production bundle now?</p>
  <template #footer="{ close }">
    <DxButton variant="ghost" @click="close">Cancel</DxButton>
    <DxButton @click="close">Deploy</DxButton>
  </template>
</DxModal>`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: boolean; title: string; description?: string }>();
const emit = defineEmits<{ "update:modelValue": [v: boolean] }>();
const id = useId();
</script>
<template>
  <Teleport to="body">
    <div v-if="props.modelValue" class="dx-modal-backdrop" @click.self="emit('update:modelValue', false)">
      <div class="dx-modal-panel" role="dialog" aria-modal="true" :aria-labelledby="id">
        <header class="dx-modal-head">
          <div>
            <h3 :id="id" class="dx-modal-title">{{ props.title }}</h3>
            <p v-if="props.description" class="dx-modal-desc">{{ props.description }}</p>
          </div>
          <button type="button" class="dx-modal-close" aria-label="Close" @click="emit('update:modelValue', false)">✕</button>
        </header>
        <div class="dx-modal-body"><slot /></div>
        <footer v-if="$slots.footer" class="dx-modal-foot"><slot name="footer" /></footer>
      </div>
    </div>
  </Teleport>
</template>`,
    reactSource: `import * as React from "react";

export function DxModal({ open, onClose, title, description, children, footer }: { open: boolean; onClose: () => void; title: string; description?: string; children: React.ReactNode; footer?: React.ReactNode }) {
  if (!open) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" className="w-full max-w-md overflow-hidden rounded-2xl border border-[#EDE4DD] bg-white shadow-2xl">
        <header className="flex items-start justify-between border-b border-[#EDE4DD] px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-[#211C19]">{title}</h3>
            {description && <p className="mt-1 text-xs text-[#665B54]">{description}</p>}
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="text-sm text-[#665B54]">✕</button>
        </header>
        <div className="p-5 text-sm text-[#211C19]">{children}</div>
        {footer && <footer className="flex justify-end gap-2 border-t border-[#EDE4DD] bg-[#FAF8F6] px-5 py-3">{footer}</footer>}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "dialog",
    tag: "DxDialog",
    fileName: "registry/vue/dialog.vue",
    title: "Dialog",
    seoTitle: "DxDialog — Composable Dialog Parts",
    category: "Navigation & Overlays",
    summary: "Composable dialog (the shadcn Dialog): trigger, content, header, title, description, body, footer and close as separate parts.",
    description:
      "The parts DxModal is built from, for layouts its props don't cover: put any element in the trigger, drop the header, add several footers or a form. Built on Reka UI Dialog in Vue and Radix Dialog in React.",
    variantsCount: 2,
    a11yNotes: [
      "role='dialog' with aria-modal, labelled by DxDialogTitle and described by DxDialogDescription; focus is trapped inside and returns to the trigger on close.",
      "Always render a DxDialogTitle (visually hidden if you must). Without a DxDialogDescription, pass aria-describedby=\"undefined\" to DxDialogContent.",
    ],
    props: [
      { name: "DxDialog v-model:open / open", type: "boolean", defaultValue: "false", description: "Open state (React: open, defaultOpen, onOpenChange). The default slot gets { close }." },
      { name: "DxDialogTrigger / DxDialogClose", type: "asChild", defaultValue: "—", description: "Open or close the dialog; as-child renders your own button." },
      { name: "DxDialogContent dismissible", type: "boolean", defaultValue: "true", description: "Close on backdrop click or Escape." },
      { name: "DxDialogContent showClose", type: "boolean", defaultValue: "true", description: "Show the × button in the corner." },
      { name: "DxDialogContent closeLabel", type: "string", defaultValue: "'Close dialog'", description: "Accessible label of the × button." },
      { name: "DxDialogHeader / Title / Description / Body / Footer", type: "parts", defaultValue: "—", description: "Layout parts; each takes class (React: className)." },
    ],
    defaultUsage: `<DxDialog v-slot="{ close }">
  <DxDialogTrigger as-child><DxButton>Rename project</DxButton></DxDialogTrigger>
  <DxDialogContent>
    <DxDialogHeader>
      <DxDialogTitle>Rename project</DxDialogTitle>
      <DxDialogDescription>The URL changes too.</DxDialogDescription>
    </DxDialogHeader>
    <DxDialogBody><input v-model="name" /></DxDialogBody>
    <DxDialogFooter>
      <DxDialogClose as-child><DxButton variant="ghost">Cancel</DxButton></DxDialogClose>
      <DxButton @click="save(); close()">Save</DxButton>
    </DxDialogFooter>
  </DxDialogContent>
</DxDialog>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "drawer",
    tag: "DxDrawer",
    fileName: "registry/vue/drawer.vue",
    title: "Slide-Over Drawer",
    seoTitle: "DxDrawer — Right-Hand Inspector Sheet",
    category: "Navigation & Overlays",
    summary: "Edge-pinned slide-over sheet (shadcn Sheet) for trace details, SQL row inspection, and settings.",
    description:
      "Slide-over sheet (the shadcn Sheet) that opens from any edge, keeping background context while viewing trace payloads, webhook headers, or mobile filter panels.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Dialog: role='dialog' with aria-modal, labelled by the title, focus trap, focus return to the trigger, and Escape/backdrop dismissal (disable with dismissible=false)."],
    props: [
      { name: "v-model:open", type: "boolean", defaultValue: "false", description: "Open state." },
      { name: "title", type: "string", defaultValue: "required", description: "Sheet header title." },
      { name: "description", type: "string", defaultValue: "''", description: "Optional subtitle." },
      { name: "side", type: "'right' | 'left' | 'bottom' | 'top'", defaultValue: "'right'", description: "Edge the sheet slides from." },
      { name: "dismissible", type: "boolean", defaultValue: "true", description: "Close on backdrop click or Escape." },
      { name: "closeLabel", type: "string", defaultValue: "'Close drawer'", description: "Accessible label of the close button." },
      { name: "default slot", type: "{ close }", defaultValue: "—", description: "Sheet body." },
      { name: "#footer slot", type: "{ close }", defaultValue: "—", description: "Action footer." },
      { name: "#trigger slot", type: "—", defaultValue: "—", description: "Optional element that opens the drawer." },
    ],
    defaultUsage: `<DxDrawer v-model:open="inspecting" title="Trace #9841" side="right">Payload details...</DxDrawer>`,
    vueSource: `<script setup lang="ts">
defineProps<{ modelValue: boolean; title: string }>();
defineEmits<{ "update:modelValue": [v: boolean] }>();
</script>
<template>
  <Teleport to="body">
    <div v-if="modelValue" class="dx-modal-backdrop" style="justify-content:flex-end;padding:0" @click.self="$emit('update:modelValue', false)">
      <aside role="dialog" aria-modal="true" style="width:min(400px,100%);height:100%;background:var(--dx-paper);border-left:1px solid var(--dx-line);display:flex;flex-direction:column">
        <header class="dx-modal-head">
          <h3 class="dx-modal-title">{{ title }}</h3>
          <button type="button" class="dx-modal-close" aria-label="Close" @click="$emit('update:modelValue', false)">✕</button>
        </header>
        <div class="dx-modal-body" style="flex:1;overflow-y:auto"><slot /></div>
      </aside>
    </div>
  </Teleport>
</template>`,
    reactSource: `import * as React from "react";

export function DxDrawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <aside onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" className="flex h-full w-full max-w-sm flex-col border-l border-[#EDE4DD] bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#EDE4DD] px-5 py-4">
          <h3 className="text-base font-semibold text-[#211C19]">{title}</h3>
          <button type="button" aria-label="Close" onClick={onClose}>✕</button>
        </header>
        <div className="flex-1 overflow-y-auto p-5 text-sm">{children}</div>
      </aside>
    </div>
  );
}`,
  },

  // Sources for the entries below come from registry/ (see withRegistrySource).
  {
    slug: "popover",
    tag: "DxPopover",
    fileName: "registry/vue/popover.vue",
    title: "Popover",
    seoTitle: "DxPopover — Click-Triggered Floating Panel",
    category: "Navigation & Overlays",
    summary: "Floating panel anchored to a button, for quick settings, filters and inline forms.",
    description:
      "Accessible Vue 3 and React popover built on Reka UI / Radix Popover. It holds any content, flips to stay on screen, and closes on Escape or an outside click. DxPopover is a ready-made layout; compose the parts for anything else.",
    variantsCount: 2,
    a11yNotes: [
      "The trigger gets aria-expanded and aria-controls; the panel is role='dialog'. In React it is named by its title (or ariaLabel); Reka UI names it after the trigger, so give the trigger clear text.",
      "Focus moves into the panel on open and back to the trigger on close; Escape and outside clicks close it.",
    ],
    props: [
      { name: "Composable parts", type: "named exports", defaultValue: "—", description: "DxPopoverRoot, DxPopoverTrigger, DxPopoverAnchor, DxPopoverContent (side, align, sideOffset, arrow, padded), DxPopoverClose." },
      { name: "v-model:open / open", type: "boolean", defaultValue: "false", description: "Open state (v-model in Vue, open + onOpenChange in React)." },
      { name: "#trigger / trigger", type: "slot | ReactElement", defaultValue: "required", description: "The button that opens the popover." },
      { name: "title", type: "string", defaultValue: "''", description: "Panel heading (in React also its accessible name)." },
      { name: "ariaLabel (React)", type: "string", defaultValue: "undefined", description: "Accessible name when there is no title." },
      { name: "side / align", type: "'top' | 'right' | 'bottom' | 'left' / 'start' | 'center' | 'end'", defaultValue: "'bottom' / 'center'", description: "Placement relative to the trigger." },
      { name: "arrow", type: "boolean", defaultValue: "false", description: "Show an arrow pointing at the trigger." },
      { name: "closeButton", type: "boolean", defaultValue: "true", description: "Show an × button." },
    ],
    defaultUsage: `<DxPopover title="Cache rules">
  <template #trigger><DxButton variant="secondary">Cache</DxButton></template>
  <p>Edge TTL: 4 hours</p>
</DxPopover>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "alert-dialog",
    tag: "DxAlertDialog",
    fileName: "registry/vue/alert-dialog.vue",
    title: "Alert Dialog",
    seoTitle: "DxAlertDialog — Confirm Destructive Actions",
    category: "Navigation & Overlays",
    summary: "Confirm step for destructive or irreversible actions, with Cancel and a primary action.",
    description:
      "Accessible confirm dialog built on Reka UI / Radix AlertDialog. It interrupts the user until they choose: outside clicks do not close it, and Cancel gets focus first so Enter never confirms by accident.",
    variantsCount: 2,
    a11yNotes: [
      "role='alertdialog' with aria-modal, labelled by the title and described by the description; focus is trapped inside.",
      "Cancel is focused on open; Escape cancels; clicking the backdrop does nothing; focus returns to the trigger on close.",
    ],
    props: [
      { name: "v-model:open / open", type: "boolean", defaultValue: "false", description: "Open state (v-model in Vue, open + onOpenChange in React)." },
      { name: "title", type: "string", defaultValue: "required", description: "The question being asked." },
      { name: "description", type: "string", defaultValue: "''", description: "What will happen, and whether it can be undone." },
      { name: "actionLabel / cancelLabel", type: "string", defaultValue: "'Continue' / 'Cancel'", description: "Button text." },
      { name: "tone", type: "'default' | 'danger'", defaultValue: "'default'", description: "danger shows a warning icon and a red action." },
      { name: "@action / onAction", type: "() => void", defaultValue: "—", description: "Runs when the action is chosen; the dialog then closes." },
      { name: "@cancel / onCancel", type: "() => void", defaultValue: "—", description: "Runs when Cancel is clicked." },
      { name: "#trigger / trigger", type: "slot | ReactElement", defaultValue: "undefined", description: "Optional element that opens the dialog." },
    ],
    defaultUsage: `<DxAlertDialog
  title="Delete edge-gateway?"
  description="This removes the Worker and its routes. You can't undo this."
  action-label="Delete"
  tone="danger"
  @action="remove"
>
  <template #trigger><DxButton variant="ghost">Delete</DxButton></template>
</DxAlertDialog>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "hover-card",
    tag: "DxHoverCard",
    fileName: "registry/vue/hover-card.vue",
    title: "Hover Card",
    seoTitle: "DxHoverCard — Rich Link Preview on Hover",
    category: "Navigation & Overlays",
    summary: "Rich preview card that opens when a pointer rests on a link or the link gets focus.",
    description:
      "Vue 3 and React hover card built on Reka UI / Radix HoverCard, for previewing a user, repo or deployment behind a link without leaving the page. Open and close delays are adjustable.",
    variantsCount: 2,
    a11yNotes: [
      "Opens on hover and on keyboard focus of the trigger; Escape closes it.",
      "Screen readers skip the card, so the trigger must still make sense alone. Put essential actions elsewhere.",
    ],
    props: [
      { name: "default slot / children", type: "slot | ReactElement", defaultValue: "required", description: "The link or element that opens the card." },
      { name: "#content / content", type: "slot | ReactNode", defaultValue: "required", description: "Card content." },
      { name: "openDelay / closeDelay", type: "number", defaultValue: "500 / 200", description: "Delays in milliseconds." },
      { name: "side / align", type: "'top' | 'right' | 'bottom' | 'left' / 'start' | 'center' | 'end'", defaultValue: "'bottom' / 'center'", description: "Placement relative to the trigger." },
      { name: "arrow", type: "boolean", defaultValue: "true", description: "Show an arrow pointing at the trigger." },
    ],
    defaultUsage: `<DxHoverCard>
  <a href="/deployments/9841">edge-gateway</a>
  <template #content>Deployed 4 min ago · 12 PoPs</template>
</DxHoverCard>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "context-menu",
    tag: "DxContextMenu",
    fileName: "registry/vue/context-menu.vue",
    title: "Context Menu",
    seoTitle: "DxContextMenu — Right-Click Menu",
    category: "Navigation & Overlays",
    summary: "Right-click menu for rows, files and canvas items, with shortcuts, checkboxes and danger items.",
    description:
      "Accessible Vue 3 and React context menu built on Reka UI / Radix ContextMenu. It opens at the pointer and takes the same item list as Dropdown Menu: actions, checkboxes, labels and separators.",
    variantsCount: 2,
    a11yNotes: [
      "role='menu' with menuitem / menuitemcheckbox items; arrow keys move, Enter selects, Escape closes, and focus returns to the trigger.",
      "Right-click has no keyboard equivalent on every platform (Shift+F10 and the Menu key work only where the OS sends a contextmenu event), so offer the same actions in a visible menu or toolbar too.",
    ],
    props: [
      { name: "items", type: "DxContextMenuEntry[]", defaultValue: "required", description: "Actions, checkboxes, labels and separators (same shape as Dropdown Menu)." },
      { name: "default slot / children", type: "slot | ReactElement", defaultValue: "required", description: "The area that opens the menu on right-click." },
      { name: "@select / onSelect", type: "(item, event) => void", defaultValue: "—", description: "Runs when an action is chosen." },
      { name: "@update:checked / onCheckedChange", type: "(item, checked) => void", defaultValue: "—", description: "Runs when a checkbox item is toggled." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Let the browser's own menu open instead." },
    ],
    defaultUsage: `<DxContextMenu :items="[{ label: 'Rename', shortcut: 'F2' }, { type: 'separator' }, { label: 'Delete', danger: true }]" @select="run">
  <div class="file-row">worker.ts</div>
</DxContextMenu>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "command",
    tag: "DxCommand",
    fileName: "registry/vue/command.vue",
    title: "Command",
    seoTitle: "DxCommand — Searchable Command Menu and ⌘K Palette",
    category: "Navigation & Overlays",
    summary: "Searchable, grouped list of actions, inline or as a ⌘K palette dialog.",
    description:
      "Vue 3 and React command menu (the shadcn Command) with grouped results, keywords, shortcuts and full keyboard control. Set dialog to turn it into a modal ⌘K palette. No extra dependencies: it is a combobox and listbox built on Reka UI / Radix Dialog.",
    variantsCount: 2,
    a11yNotes: [
      "The search box is a combobox that controls a listbox; the highlighted option is announced through aria-activedescendant, so focus stays in the box while ArrowUp/ArrowDown move and Enter runs.",
      "Groups are role='group' named by their heading. When nothing matches, the empty text is a status message.",
      "In dialog mode the palette is a modal dialog named by label, with focus trap, Escape to close, and focus returned on close. ⌘K / Ctrl+K toggles it (set hotkey=false to turn that off).",
    ],
    props: [
      { name: "groups", type: "{ heading?: string; items: DxCommandItem[] }[]", defaultValue: "required", description: "Items are { label, value?, hint?, shortcut?, keywords?, disabled? }. value is your own id, passed back in select; it is not shown or searched." },
      { name: "@select / onSelect", type: "(item) => void", defaultValue: "—", description: "Runs when an item is chosen by click or Enter." },
      { name: "placeholder", type: "string", defaultValue: "'Type a command or search…'", description: "Search box placeholder." },
      { name: "emptyText", type: "string", defaultValue: "'No results.'", description: "Shown when nothing matches." },
      { name: "label", type: "string", defaultValue: "'Command palette'", description: "Accessible name of the search box, list and dialog." },
      { name: "dialog", type: "boolean", defaultValue: "false", description: "Render as a modal palette; closes after a choice." },
      { name: "v-model:open / open", type: "boolean", defaultValue: "false", description: "Dialog open state (v-model in Vue, open + onOpenChange in React)." },
      { name: "hotkey", type: "string | false", defaultValue: "'k'", description: "In dialog mode, ⌘/Ctrl + this key toggles the palette." },
    ],
    defaultUsage: `<DxCommand
  v-model:open="open"
  dialog
  :groups="[{ heading: 'Workers', items: [{ label: 'Deploy edge-gateway', shortcut: '⌘D' }] }]"
  @select="run"
/>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "navigation-menu",
    tag: "DxNavigationMenu",
    fileName: "registry/vue/navigation-menu.vue",
    title: "Navigation Menu",
    seoTitle: "DxNavigationMenu — Site Header Links with Panels",
    category: "Navigation & Overlays",
    summary: "Top-level site navigation with plain links and panels of described links.",
    description:
      "Accessible Vue 3 and React navigation menu built on Reka UI / Radix NavigationMenu. Items are links or triggers that open a panel of links; a panel with more than three links lays out in two columns, and a panel near the right edge shifts left to stay on screen.",
    variantsCount: 2,
    a11yNotes: [
      "Renders a nav landmark named by ariaLabel. Triggers are buttons with aria-expanded; panels open on hover, click, Enter or Space and close on Escape.",
      "Arrow keys move between top-level items; Tab moves into an open panel. active links get aria-current='page'.",
    ],
    props: [
      { name: "items", type: "DxNavigationMenuItem[]", defaultValue: "required", description: "Each item is a link { label, href, active? } or a panel trigger { label, children: { label, href, description?, active? }[] }. Items are told apart by label; give value too when two share a label." },
      { name: "ariaLabel / aria-label", type: "string", defaultValue: "'Main'", description: "Name of the nav landmark." },
      { name: "@navigate / onNavigate", type: "(link, event: MouseEvent) => void", defaultValue: "—", description: "Runs on a link click before the browser follows it; call event.preventDefault() and push the route yourself (e.g. with your router). The menu still closes." },
      { name: "v-model:open / value", type: "string", defaultValue: "''", description: "value (or label) of the open item." },
    ],
    defaultUsage: `<DxNavigationMenu
  :items="[
    { label: 'Products', children: [{ label: 'Workers', href: '/workers', description: 'Run code at the edge.' }] },
    { label: 'Docs', href: '/docs' },
  ]"
/>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "menubar",
    tag: "DxMenubar",
    fileName: "registry/vue/menubar.vue",
    title: "Menubar",
    seoTitle: "DxMenubar — Desktop-Style Application Menu",
    category: "Navigation & Overlays",
    summary: "Desktop-style row of menus (File, Edit, View) for editors and tools.",
    description:
      "Accessible Vue 3 and React menubar built on Reka UI / Radix Menubar. Each menu takes the same item list as Dropdown Menu: actions with shortcuts, checkboxes, labels, separators and danger items.",
    variantsCount: 2,
    a11yNotes: [
      "role='menubar' with menuitem triggers; Left/Right move between menus (and switch the open menu), Up/Down move through items, Enter selects, Escape closes and returns focus.",
      "Shortcut labels are display only: wire the real key bindings yourself.",
    ],
    props: [
      { name: "menus", type: "{ label: string; value?: string; items: DxMenubarEntry[]; disabled?: boolean }[]", defaultValue: "required", description: "Menus and their items (same item shape as Dropdown Menu). Menus are told apart by label; give value too when two share a label." },
      { name: "@select / onSelect", type: "(item, menu, event) => void", defaultValue: "—", description: "Runs when an action is chosen." },
      { name: "@update:checked / onCheckedChange", type: "(item, checked) => void", defaultValue: "—", description: "Runs when a checkbox item is toggled. Checkboxes are controlled: write the new value back into the item's checked, or it won't change." },
      { name: "ariaLabel / aria-label", type: "string", defaultValue: "undefined", description: "Accessible name of the menubar." },
      { name: "v-model:open / value", type: "string", defaultValue: "''", description: "value (or label) of the open menu." },
    ],
    defaultUsage: `<DxMenubar
  :menus="[
    { label: 'File', items: [{ label: 'New Worker', shortcut: '⌘N' }, { type: 'separator' }, { label: 'Delete', danger: true }] },
    { label: 'View', items: [{ type: 'checkbox', label: 'Show logs', checked: true }] },
  ]"
  @select="run"
/>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "collapsible",
    tag: "DxCollapsible",
    fileName: "registry/vue/collapsible.vue",
    title: "Collapsible",
    seoTitle: "DxCollapsible — Show and Hide One Section",
    category: "Navigation & Overlays",
    summary: "One section that expands and collapses under its trigger, for advanced options and long lists.",
    description:
      "Vue 3 and React collapsible built on Reka UI / Radix Collapsible, with an animated height. Use it for a single section; use Accordion for a set of them.",
    variantsCount: 2,
    a11yNotes: [
      "The trigger is a button with aria-expanded and aria-controls pointing at the content; Enter and Space toggle it.",
      "Closed content is removed from the accessibility tree and the tab order.",
    ],
    props: [
      { name: "v-model:open / open", type: "boolean", defaultValue: "false", description: "Open state (v-model in Vue, open + onOpenChange in React; defaultOpen for uncontrolled)." },
      { name: "title", type: "string", defaultValue: "''", description: "Trigger text." },
      { name: "meta", type: "string", defaultValue: "''", description: "Short muted text beside the title, such as a count." },
      { name: "#trigger / trigger", type: "slot | ReactElement", defaultValue: "built-in button", description: "Custom trigger element." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Stop it from toggling." },
    ],
    defaultUsage: `<DxCollapsible title="Advanced settings" meta="3">
  <p>Compatibility date, usage model and placement.</p>
</DxCollapsible>`,
    vueSource: "",
    reactSource: "",
  },

  // ================= DATA DISPLAY & FEEDBACK (17) =================
  {
    slug: "icon",
    tag: "DxIcon",
    fileName: "app/components/dx/Icon.vue",
    title: "Icon",
    seoTitle: "DxIcon — Architectural 16px SVG Icon Primitive",
    category: "Data Display & Feedback",
    summary: "16×16 architectural SVG stroke icon primitive with 74 typed glyphs.",
    description:
      "Zero-dependency 16px architectural SVG stroke icon component with 74 typed glyphs covering every DXLAB UI primitive, chart, block, and shell.",
    variantsCount: 74,
    a11yNotes: [
      "Marks decorative icons aria-hidden=\"true\"; promotes icons with a label prop to role=\"img\".",
    ],
    props: [
      { name: "name", type: "DxIconName", defaultValue: "required", description: "Typed glyph key from dxIcons." },
      { name: "size", type: "number", defaultValue: "16", description: "Rendered pixel width & height." },
      { name: "strokeWidth", type: "number", defaultValue: "1.5", description: "SVG stroke width." },
      { name: "label", type: "string", defaultValue: "''", description: "Optional accessible aria-label." },
    ],
    defaultUsage: `<DxIcon name="app-shell" :size="18" />`,
    vueSource: `<script setup lang="ts">
import { dxIconMap, type DxIconName } from "~/data/ui/icons";

const props = withDefaults(
  defineProps<{ name: DxIconName; size?: number; strokeWidth?: number; label?: string }>(),
  { size: 16, strokeWidth: 1.5, label: "" },
);
const paths = computed(() => dxIconMap[props.name]?.paths ?? dxIconMap.icon.paths);
</script>
<template>
  <svg
    class="dx-icon"
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path
      v-for="(d, idx) in paths"
      :key="idx"
      :d="d"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>`,
    reactSource: `import { dxIconMap, type DxIconName } from "./icons";

export function DxIcon({
  name,
  size = 16,
  strokeWidth = 1.5,
  label,
}: {
  name: DxIconName;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const paths = dxIconMap[name]?.paths ?? dxIconMap.icon.paths;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="inline-block shrink-0"
    >
      {paths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}`,
  },
  {
    slug: "icon-set",
    tag: "DxIconGallery",
    fileName: "app/components/dx/IconGallery.vue",
    title: "Icon Set",
    seoTitle: "DxIconGallery — Searchable 74-Glyph SVG Icon Set",
    category: "Data Display & Feedback",
    summary: "Searchable 74-glyph icon explorer with category filter and click-to-copy.",
    description:
      "Interactive searchable icon explorer showcasing all 74 DXLAB UI architectural stroke icons with category filters, live sizing, and one-click code copy.",
    variantsCount: 5,
    a11yNotes: [
      "Each icon tile is a keyboard-focusable button with an explicit copy title.",
    ],
    props: [
      { name: "compact", type: "boolean", defaultValue: "false", description: "Render a compact 12-icon preview grid." },
    ],
    defaultUsage: `<DxIconGallery />`,
    vueSource: `<script setup lang="ts">
import { dxIcons, type DxIconCategory, type DxIconName } from "~/data/ui/icons";

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false });
const query = ref("");
const category = ref<"All" | DxIconCategory>("All");
const copied = ref<DxIconName | "">("");

const visibleIcons = computed(() =>
  dxIcons.filter((item) => {
    if (category.value !== "All" && item.category !== category.value) return false;
    const q = query.value.trim().toLowerCase();
    return !q || item.name.includes(q) || item.label.toLowerCase().includes(q);
  }),
);
</script>
<template>
  <div class="dx-icon-gallery">
    <div v-if="!compact" class="dx-icon-gallery-bar">
      <DxInput v-model="query" clearable placeholder="Filter icons..." />
      <DxSegmented v-model="category" :options="['All', 'Controls & Inputs', 'Navigation & Layout', 'Display & Feedback', 'Charts & Data', 'Agentic & System']" />
    </div>
    <div class="dx-icon-grid">
      <button v-for="item in visibleIcons" :key="item.name" type="button" class="dx-icon-tile">
        <DxIcon :name="item.name" :size="20" />
        <span class="dx-icon-tile-name">{{ copied === item.name ? "Copied" : item.name }}</span>
      </button>
    </div>
  </div>
</template>`,
    reactSource: `import { useState } from "react";
import { dxIcons } from "./icons";
import { DxIcon } from "./icon";

export function DxIconGallery() {
  const [query, setQuery] = useState("");
  const visible = dxIcons.filter((i) => i.name.includes(query.trim().toLowerCase()));
  return (
    <div className="flex flex-col gap-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter 74 icons..."
        className="rounded-md border border-[#D9CCC3] bg-white px-3 py-1.5 text-sm"
      />
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {visible.map((item) => (
          <button key={item.name} type="button" className="flex flex-col items-center gap-1.5 rounded-lg border border-[#EDE4DD] bg-white p-3 text-[#211C19] hover:border-[#FF5722]">
            <DxIcon name={item.name} size={20} />
            <span className="font-mono text-[11px] text-[#665B54]">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "badge",
    tag: "DxBadge",
    fileName: "registry/vue/badge.vue",
    title: "Status Badge",
    seoTitle: "DxBadge — Semantic Status & Live Pulse Pill",
    category: "Data Display & Feedback",
    summary: "Compact status badge with 6 semantic tones, pulsing live dot, and monospace option.",
    description:
      "Semantic status and version pill supporting neutral, Signal Orange accent, dark ink, success, warning, and danger tones with live pulse dots.",
    variantsCount: 6,
    a11yNotes: ["Plain inline span; the label text is the accessible name. The status dot is aria-hidden, so never rely on colour alone: say the status in the text. Pulse animation is disabled under prefers-reduced-motion."],
    props: [
      { name: "tone", type: "'neutral' | 'accent' | 'ink' | 'success' | 'warning' | 'danger'", defaultValue: "'neutral'", description: "Colour tone." },
      { name: "dot", type: "boolean", defaultValue: "false", description: "Leading decorative status dot." },
      { name: "pulse", type: "boolean", defaultValue: "false", description: "Pulse the dot (requires dot; off under reduced motion)." },
      { name: "mono", type: "boolean", defaultValue: "false", description: "Monospace typography." },
    ],
    defaultUsage: `<DxBadge tone="success" dot pulse>Edge Ready</DxBadge>`,
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ tone?: "neutral" | "accent" | "ink" | "success" | "warning" | "danger"; dot?: boolean; pulse?: boolean; mono?: boolean }>(), { tone: "neutral" });
</script>
<template>
  <span :class="['dx-badge', tone !== 'neutral' ? \`dx-badge-\${tone}\` : '', { 'dx-badge-pulse': pulse && dot, 'dx-badge-mono': mono }]">
    <span v-if="dot" class="dx-badge-dot" aria-hidden="true" />
    <slot />
  </span>
</template>`,
    reactSource: `import * as React from "react";

const tones = {
  neutral: "border-[#EDE4DD] bg-[#FAF8F6] text-[#211C19]",
  accent: "border-[#FF5722]/30 bg-[#FFE2D2] text-[#BD380F]",
  ink: "border-[#211C19] bg-[#211C19] text-white",
  success: "border-green-200 bg-green-50 text-green-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  danger: "border-red-200 bg-red-50 text-red-700",
};

export function DxBadge({ tone = "neutral", dot, pulse, mono, children }: { tone?: keyof typeof tones; dot?: boolean; pulse?: boolean; mono?: boolean; children: React.ReactNode }) {
  return (
    <span className={\`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold \${tones[tone]} \${mono ? "font-mono" : ""}\`}>
      {dot && <span className={\`h-1.5 w-1.5 rounded-full bg-current \${pulse ? "animate-ping" : ""}\`} />}
      {children}
    </span>
  );
}`,
  },
  {
    slug: "avatar",
    tag: "DxAvatarStack",
    fileName: "registry/vue/avatar.vue",
    title: "Avatar & Team Stack",
    seoTitle: "DxAvatarStack — Collaborator & Agent Avatars",
    category: "Data Display & Feedback",
    summary: "Overlapping circular initials/image avatar group with overflow counter pill.",
    description:
      "Compact collaborator and multi-agent avatar stack rendering crisp 2px surface rings, deterministic initials, and '+N' overflow counters.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI / Radix Avatar. The root is role=\"img\" labelled with the person's name; the image is decorative (alt=\"\") and the initials fallback is aria-hidden so the name is not read twice. Fallback shows if the image is missing or fails to load."],
    props: [
      { name: "src", type: "string", defaultValue: "undefined", description: "Image URL; falls back to initials when missing or broken." },
      { name: "name", type: "string", defaultValue: "required", description: "Full name: accessible label and source of the initials." },
      { name: "initials", type: "string", defaultValue: "derived from name", description: "Override the initials, e.g. '+4' for an overflow counter." },
      { name: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "24, 33 or 48px." },
      { name: "tone", type: "'accent' | 'ink' | 'neutral'", defaultValue: "'accent'", description: "Fallback colour." },
      { name: "delayMs", type: "number", defaultValue: "0", description: "Delay before the fallback renders." },
    ],
    defaultUsage: `<span class="dx-avatar-group"><DxAvatar name="Ruther Bergonia" src="/me.jpg" /><DxAvatar name="Claude" tone="ink" /><DxAvatar name="More" initials="+4" tone="neutral" /></span>`,
    vueSource: `<script setup lang="ts">
defineProps<{ members: { name: string; initials: string }[] }>();
</script>
<template>
  <div class="dx-avatar-stack">
    <span v-for="m in members" :key="m.name" class="dx-avatar" :title="m.name" :aria-label="m.name">
      {{ m.initials }}
    </span>
  </div>
</template>`,
    reactSource: `export function DxAvatarStack({ members }: { members: { name: string; initials: string }[] }) {
  return (
    <div className="inline-flex items-center -space-x-2">
      {members.map((m) => (
        <span key={m.name} title={m.name} aria-label={m.name} className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border-2 border-white bg-[#FFE2D2] text-xs font-bold text-[#BD380F]">
          {m.initials}
        </span>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "card",
    tag: "DxCard",
    fileName: "registry/vue/card.vue",
    title: "Surface Card",
    seoTitle: "DxCard — Architectural Panel & Surface Card",
    category: "Data Display & Feedback",
    summary: "Hairline architectural container with eyebrow kicker, header actions, and status footer.",
    description:
      "Core container primitive implementing DXLAB's architectural hairline borders across paper, warm wash, and elevated shadow surfaces.",
    variantsCount: 3,
    a11yNotes: ["Renders a section labelled by its title (aria-labelledby) with header and footer elements. Heading level is configurable via headingLevel to keep the page outline valid. Hover lift is disabled under prefers-reduced-motion; interactive does not add focusability, so put a link or button inside."],
    props: [
      { name: "kicker", type: "string", defaultValue: "undefined", description: "Eyebrow above the title." },
      { name: "title", type: "string", defaultValue: "undefined", description: "Card heading." },
      { name: "description", type: "string", defaultValue: "undefined", description: "Supporting copy under the title." },
      { name: "footer", type: "string", defaultValue: "undefined", description: "Footer text (or use the footer slot)." },
      { name: "surface", type: "'paper' | 'wash' | 'elevated'", defaultValue: "'paper'", description: "Surface variant." },
      { name: "interactive", type: "boolean", defaultValue: "false", description: "Hover lift and accent border." },
      { name: "headingLevel", type: "2 | 3 | 4", defaultValue: "3", description: "Heading element for the title." },
      { name: "slots", type: "default, actions, footer", defaultValue: "-", description: "Body, header actions and footer content." },
    ],
    defaultUsage: `<DxCard kicker="Runtime" title="Zero cold start" footer="Cloudflare Edge">Isolated V8 worker.</DxCard>`,
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ kicker?: string; title?: string; description?: string; surface?: "paper" | "wash" | "elevated"; interactive?: boolean; footer?: string }>(), { surface: "paper" });
</script>
<template>
  <section :class="['dx-card', surface !== 'paper' ? \`dx-card-\${surface}\` : '', { 'dx-card-interactive': interactive }]">
    <header v-if="kicker || title || description" class="dx-card-head">
      <div>
        <span v-if="kicker" class="dx-card-kicker">{{ kicker }}</span>
        <h3 v-if="title" class="dx-card-title">{{ title }}</h3>
        <p v-if="description" class="dx-card-desc">{{ description }}</p>
      </div>
      <slot name="actions" />
    </header>
    <div class="dx-card-body"><slot /></div>
    <footer v-if="footer" class="dx-card-foot">{{ footer }}</footer>
  </section>
</template>`,
    reactSource: `import * as React from "react";

export function DxCard({ kicker, title, description, footer, actions, children }: { kicker?: string; title?: string; description?: string; footer?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#EDE4DD] bg-white">
      {(kicker || title || actions) && (
        <header className="flex items-start justify-between gap-3 border-b border-[#EDE4DD] px-4.5 py-3.5">
          <div>
            {kicker && <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#BD380F]">{kicker}</span>}
            {title && <h3 className="text-base font-semibold text-[#211C19]">{title}</h3>}
            {description && <p className="text-xs text-[#665B54]">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className="p-4.5 text-sm text-[#211C19]">{children}</div>
      {footer && <footer className="border-t border-[#EDE4DD] bg-[#FAF8F6] px-4.5 py-2.5 text-xs text-[#665B54]">{footer}</footer>}
    </section>
  );
}`,
  },
  {
    slug: "callout",
    tag: "DxCallout",
    fileName: "registry/vue/callout.vue",
    title: "Inline Callout",
    seoTitle: "DxCallout — Inline Alert & Tip Banner",
    category: "Data Display & Feedback",
    summary: "Contextual notice with a tone-coloured icon tile for engineering tips, warnings, and errors.",
    description:
      "Structured alert banner supporting tip, info, success, warning, and danger tones with automatic ARIA role='alert' promotion on critical messages.",
    variantsCount: 5,
    a11yNotes: ["Uses role=\"note\" for info and tip, and role=\"status\" (polite live region) for success, warning and danger; override with the role prop. The icon is aria-hidden and the variant is never conveyed by colour alone: put the meaning in the title."],
    props: [
      { name: "variant", type: "'info' | 'tip' | 'success' | 'warning' | 'danger'", defaultValue: "'tip'", description: "Semantic variant (icon and colour)." },
      { name: "title", type: "string", defaultValue: "undefined", description: "Heading text." },
      { name: "description", type: "string", defaultValue: "undefined", description: "Body copy (or use the default slot)." },
      { name: "role", type: "'note' | 'status'", defaultValue: "by variant", description: "Override the landmark role." },
    ],
    defaultUsage: `<DxCallout variant="tip" title="Server boundary" description="Keep API keys in Worker secrets." />`,
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ tone?: "info" | "tip" | "success" | "warning" | "danger"; title?: string; description?: string }>(), { tone: "tip" });
</script>
<template>
  <aside :role="tone === 'danger' || tone === 'warning' ? 'alert' : 'note'" :class="['dx-callout', tone !== 'info' ? \`dx-callout-\${tone}\` : '']">
    <span class="dx-callout-icon" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
    </span>
    <div class="dx-callout-body">
      <strong v-if="title" class="dx-callout-title">{{ title }}</strong>
      <p v-if="description" class="dx-callout-text">{{ description }}</p>
      <slot />
    </div>
  </aside>
</template>`,
    reactSource: `export function DxCallout({ tone = "tip", title, description }: { tone?: "tip" | "info" | "success" | "warning" | "danger"; title?: string; description?: string }) {
  const styles = {
    tip: "border-[#FFE2D2] bg-[#FFF9F5] text-[#FF5722]",
    info: "border-[#EDE4DD] bg-[#FAF8F6] text-[#211C19]",
    success: "border-green-200 bg-green-50 text-green-600",
    warning: "border-amber-200 bg-amber-50 text-amber-600",
    danger: "border-red-200 bg-red-50 text-red-600",
  };
  return (
    <aside role={tone === "danger" || tone === "warning" ? "alert" : "note"} className={\`flex items-start gap-3 rounded-xl border p-3.5 \${styles[tone]}\`}>
      <span aria-hidden className="grid size-[26px] flex-none place-items-center rounded-md border border-current/20 bg-white">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        {title && <strong className="block text-[13.5px] font-semibold text-[#211C19]">{title}</strong>}
        {description && <p className="mt-0.5 text-[13px] leading-relaxed text-[#665B54]">{description}</p>}
      </div>
    </aside>
  );
}`,
  },
  {
    slug: "toast",
    tag: "DxToast",
    fileName: "registry/vue/toast.vue",
    title: "Toast Notification",
    seoTitle: "DxToast — Non-Blocking Live Status Toast",
    category: "Data Display & Feedback",
    summary: "Floating notification toast with action button, undo callback, and polite live-region announcement.",
    description:
      "Tactile toast notification card for clipboard confirmations, background deployments, and undoable mutations using aria-live='polite'.",
    variantsCount: 3,
    a11yNotes: ["Built on Reka UI Toast: announced through a polite live region, pauses its timer on hover and focus, closes on Escape or after `duration`, and the action button carries an alt text for screen readers."],
    props: [
      { name: "v-model:open", type: "boolean", defaultValue: "false", description: "Toast visibility." },
      { name: "title", type: "string", defaultValue: "required", description: "Primary toast message." },
      { name: "description", type: "string", defaultValue: "''", description: "Secondary text." },
      { name: "variant", type: "'default' | 'success' | 'warning' | 'danger'", defaultValue: "'default'", description: "Tone of the toast." },
      { name: "actionLabel", type: "string", defaultValue: "''", description: "Optional action button label, for example 'Undo'." },
      { name: "actionAltText", type: "string", defaultValue: "actionLabel", description: "Screen-reader alternative for the action." },
      { name: "duration", type: "number", defaultValue: "5000", description: "Milliseconds before auto-dismiss." },
      { name: "closeLabel", type: "string", defaultValue: "'Dismiss notification'", description: "Accessible label of the close button." },
      { name: "@action", type: "() => void", defaultValue: "—", description: "Emitted when the action button is pressed." },
    ],
    defaultUsage: `<DxToast v-model:open="copied" title="Migration copied to clipboard" action-label="Undo" @action="undo" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; actionLabel?: string }>();
defineEmits<{ action: [] }>();
</script>
<template>
  <div role="status" aria-live="polite" style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 14px;border-radius:10px;background:#211C19;color:#fff;box-shadow:0 14px 30px rgba(0,0,0,0.2)">
    <div>
      <strong style="font-size:13px;display:block">{{ title }}</strong>
      <small v-if="subtitle" style="opacity:0.75">{{ subtitle }}</small>
    </div>
    <button v-if="actionLabel" type="button" style="color:#FF9254;font-size:12px;font-weight:650" @click="$emit('action')">{{ actionLabel }}</button>
  </div>
</template>`,
    reactSource: `export function DxToast({ title, subtitle, actionLabel, onAction }: { title: string; subtitle?: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-between gap-4 rounded-xl bg-[#211C19] px-4 py-3 text-white shadow-xl">
      <div>
        <strong className="block text-xs font-semibold">{title}</strong>
        {subtitle && <span className="text-[11px] text-white/70">{subtitle}</span>}
      </div>
      {actionLabel && (
        <button type="button" onClick={onAction} className="text-xs font-semibold text-[#FF9254] hover:underline">
          {actionLabel}
        </button>
      )}
    </div>
  );
}`,
  },
  {
    slug: "accordion",
    tag: "DxAccordion",
    fileName: "registry/vue/accordion.vue",
    title: "Accordion Disclosure",
    seoTitle: "DxAccordion — Collapsible Disclosure List",
    category: "Data Display & Feedback",
    summary: "Accessible disclosure stack for FAQs, API parameters, and changelog notes.",
    description:
      "Card-style accordion with numbered triggers and rotating chevrons, built on Reka UI for accessible progressive disclosure in docs and inspector panels. DxAccordion builds the sections from an items array; compose the parts for custom headers or panels.",
    variantsCount: 2,
    a11yNotes: ["Built on Reka UI Accordion: each trigger is a button inside a heading with aria-expanded and aria-controls, ArrowUp/Down and Home/End move focus, Enter/Space toggles."],
    props: [
      { name: "Composable parts", type: "named exports", defaultValue: "—", description: "DxAccordionRoot, DxAccordionItem, DxAccordionTrigger (index, headingLevel), DxAccordionContent (inset). The items type is now DxAccordionEntry; DxAccordionItem still works as a type alias." },
      { name: "v-model (modelValue)", type: "string | string[]", defaultValue: "undefined", description: "Open item value ('single') or values ('multiple')." },
      { name: "items", type: "{ value?: string; title: string; body?: string; disabled?: boolean }[]", defaultValue: "required", description: "Sections; value defaults to the 1-based index ('1', '2', ...)." },
      { name: "type", type: "'single' | 'multiple'", defaultValue: "'single'", description: "Allow one or several open items." },
      { name: "collapsible", type: "boolean", defaultValue: "true", description: "Allows closing the open item in single mode." },
      { name: "numbered", type: "boolean", defaultValue: "true", description: "Shows 01, 02, ... index numbers." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables every item." },
      { name: "#[value] slot", type: "{ item }", defaultValue: "—", description: "Custom body for the item with that value, for example #1." },
    ],
    defaultUsage: `<DxAccordion v-model="open" :items="[{ title: 'Does it require Tailwind?', body: 'Works with either dxlab-ui.css or Tailwind v4.' }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ items: { title: string; body: string }[] }>();
</script>
<template>
  <div class="dx-accordion">
    <details v-for="(it, i) in items" :key="it.title" :open="i === 0" class="dx-accordion-item">
      <summary class="dx-accordion-trigger">
        <span class="dx-accordion-index">{{ String(i + 1).padStart(2, "0") }}</span>
        <span class="dx-accordion-title">{{ it.title }}</span>
        <span class="dx-accordion-chevron">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </summary>
      <p class="dx-accordion-panel">{{ it.body }}</p>
    </details>
  </div>
</template>`,
    reactSource: `export function DxAccordion({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((it, i) => (
        <details key={it.title} open={i === 0} className="group rounded-xl border border-[#EDE4DD] bg-white open:bg-[#FAF8F6]">
          <summary className="flex cursor-pointer list-none items-center gap-3 px-3.5 py-3 text-[13.5px] font-semibold text-[#211C19] [&::-webkit-details-marker]:hidden">
            <span className="text-[11.5px] tabular-nums text-[#FF5722]">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1">{it.title}</span>
            <svg className="size-3.5 text-[#665B54] transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
          </summary>
          <p className="px-3.5 pb-3.5 pl-[38px] text-[13px] leading-relaxed text-[#665B54]">{it.body}</p>
        </details>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "tree-view",
    tag: "DxTreeView",
    fileName: "registry/vue/tree-view.vue",
    title: "File & Schema Tree",
    seoTitle: "DxTreeView — Expandable Directory & AST Tree",
    category: "Data Display & Feedback",
    summary: "Monospace expandable tree with selection and full arrow-key navigation.",
    description:
      "Hierarchical tree for file and schema browsers. Folders expand and collapse, one node is selected, and a single tab stop moves with arrow keys: Up/Down between visible rows, Right to expand or enter a folder, Left to collapse or go to the parent, Home/End to jump, Enter or Space to select.",
    variantsCount: 2,
    a11yNotes: ["role='tree' with role='treeitem' rows carrying aria-level, aria-setsize, aria-posinset, aria-selected and, on folders, aria-expanded. Roving tabindex with ArrowUp/Down/Left/Right, Home, End, Enter and Space."],
    props: [
      { name: "nodes", type: "{ id: string; label: string; badge?: string; children?: Node[] }[]", defaultValue: "required", description: "Nested tree data." },
      { name: "v-model (modelValue)", type: "string", defaultValue: "undefined", description: "Selected node id." },
      { name: "v-model:expanded", type: "string[]", defaultValue: "[]", description: "Ids of expanded folders." },
      { name: "ariaLabel", type: "string", defaultValue: "'Tree'", description: "Accessible name of the tree." },
    ],
    defaultUsage: `<DxTreeView v-model="file" v-model:expanded="open" :nodes="[{ id: 'app', label: 'app', children: [{ id: 'app/app.vue', label: 'app.vue' }] }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ nodes: { name: string; badge?: string }[]; active?: string }>();
defineEmits<{ select: [name: string] }>();
</script>
<template>
  <div class="dx-tree" role="tree">
    <div v-for="n in nodes" :key="n.name" role="treeitem" tabindex="0" :class="['dx-tree-row', { 'is-active': n.name === active }]" @click="$emit('select', n.name)">
      <span>{{ n.name }}</span>
      <span v-if="n.badge" style="margin-left:auto;opacity:0.65">{{ n.badge }}</span>
    </div>
  </div>
</template>`,
    reactSource: `export function DxTreeView({ nodes, active, onSelect }: { nodes: { name: string; badge?: string }[]; active?: string; onSelect?: (name: string) => void }) {
  return (
    <div role="tree" className="w-full rounded-xl border border-[#EDE4DD] bg-white p-2 font-mono text-xs">
      {nodes.map((n) => (
        <div
          key={n.name}
          role="treeitem"
          tabIndex={0}
          onClick={() => onSelect?.(n.name)}
          className={\`flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 \${n.name === active ? "bg-[#FFF9F5] font-semibold text-[#BD380F]" : "text-[#211C19] hover:bg-[#FFF9F5]"}\`}
        >
          <span>{n.name}</span>
          {n.badge && <span className="text-[10px] text-[#665B54]">{n.badge}</span>}
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "typography",
    tag: "DxTypography",
    fileName: "registry/vue/typography.vue",
    title: "Typography",
    seoTitle: "DxTypography — Display Headings, Lead & Body Text",
    category: "Data Display & Feedback",
    summary: "The type scale as one component: display, h1 to h4, lead, large, body, small, muted and overline.",
    description:
      "Vue 3 and React text primitive for the DXLAB type scale. Each variant sets size, weight, line height and tracking from one place, and headings render their own tag unless you pass as.",
    variantsCount: 11,
    a11yNotes: [
      "Heading variants render h1 to h4, and display renders h1, so the page outline follows the text.",
      "When the look and the outline level differ, keep the right level with as, e.g. variant=\"display\" as=\"h2\".",
      "Display and h1 scale with the viewport through clamp(), so browser zoom still enlarges them.",
    ],
    props: [
      { name: "variant", type: "'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'lead' | 'large' | 'body' | 'small' | 'muted' | 'overline'", defaultValue: "'body'", description: "The text style. Headings render their matching tag." },
      { name: "as", type: "'h1' … 'h6' | 'p' | 'span' | 'div' | 'label' | 'legend' | 'figcaption'", defaultValue: "undefined", description: "The element to render, when the look and the outline level differ." },
    ],
    defaultUsage: `<DxTypography variant="display">Ship agents with confidence</DxTypography>
<DxTypography variant="lead">Every run traced, every tool call approved.</DxTypography>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "kbd",
    tag: "DxKbd",
    fileName: "registry/vue/kbd.vue",
    title: "Keyboard Shortcut",
    seoTitle: "DxKbd — Tactile Keycap Shortcut Combo",
    category: "Data Display & Feedback",
    summary: "Raised keycap badge for command shortcuts such as ⌘ + K, Shift + Enter, and Esc.",
    description:
      "Semantic HTML <kbd> keycap primitive rendering single keys or multi-key chords across command palettes, menus, and AI prompt composers.",
    variantsCount: 3,
    a11yNotes: ["Native <kbd> elements; the \"+\" separators are aria-hidden so a chord reads as its keys. Prefer words for ambiguous glyphs in critical UI, e.g. Command rather than only the symbol."],
    props: [
      { name: "keys", type: "string | string[]", defaultValue: "required", description: "Chord string split on '+' (\"Shift+Enter\") or an array of keys." },
    ],
    defaultUsage: `<DxKbd :keys="['⌘', 'K']" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ keys: string | string[] }>();
const list = computed(() => (Array.isArray(props.keys) ? props.keys : props.keys.split("+").map((k) => k.trim())));
</script>
<template>
  <span class="dx-kbd-group">
    <template v-for="(k, i) in list" :key="i">
      <span v-if="i > 0" class="dx-kbd-plus" aria-hidden="true">+</span>
      <kbd class="dx-kbd">{{ k }}</kbd>
    </template>
  </span>
</template>`,
    reactSource: `export function DxKbd({ keys }: { keys: string | string[] }) {
  const list = Array.isArray(keys) ? keys : keys.split("+").map((k) => k.trim());
  return (
    <span className="inline-flex items-center gap-1">
      {list.map((k, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className="text-[10px] text-[#665B54]">+</span>}
          <kbd className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded border border-b-2 border-[#D9CCC3] bg-white px-1.5 font-mono text-[11px] font-semibold text-[#211C19]">
            {k}
          </kbd>
        </span>
      ))}
    </span>
  );
}`,
  },
  {
    slug: "progress",
    tag: "DxProgress",
    fileName: "registry/vue/progress.vue",
    title: "Progress Meter",
    seoTitle: "DxProgress — Tabular Quota & Step Progress",
    category: "Data Display & Feedback",
    summary: "Linear quota and build progress bar with tabular monospace percentage readout.",
    description:
      "Accessible progressbar meter for context window budgets, upload completion, and storage quotas in Signal Orange, ink, or green tones.",
    variantsCount: 3,
    a11yNotes: ["Built on Reka UI / Radix Progress: role=\"progressbar\" with aria-valuenow, aria-valuemin and aria-valuemax; the label is the accessible name (ariaLabel when no visible label). Omit the value for the indeterminate state, which drops aria-valuenow. Animations are disabled under prefers-reduced-motion."],
    props: [
      { name: "v-model (modelValue)", type: "number | null", defaultValue: "null", description: "Current value; null/undefined shows the indeterminate state." },
      { name: "max", type: "number", defaultValue: "100", description: "Maximum value." },
      { name: "label", type: "string", defaultValue: "undefined", description: "Visible label and accessible name." },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", description: "Accessible name when no visible label is used." },
      { name: "tone", type: "'accent' | 'ink' | 'success'", defaultValue: "'accent'", description: "Fill colour." },
      { name: "showValue", type: "boolean", defaultValue: "true", description: "Show the percentage readout (hidden when indeterminate)." },
    ],
    defaultUsage: `<DxProgress label="Context window budget" :model-value="68" />`,
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; max?: number; label?: string; tone?: "accent" | "ink" | "success" }>(), { max: 100, tone: "accent" });
const pct = computed(() => Math.max(0, Math.min(100, Math.round((props.value / props.max) * 100))));
</script>
<template>
  <div :class="['dx-progress', props.tone !== 'accent' ? \`dx-progress-\${props.tone}\` : '']">
    <div class="dx-progress-head"><span class="dx-progress-label">{{ props.label }}</span><span class="dx-progress-val">{{ pct }}%</span></div>
    <div class="dx-progress-track" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
      <div class="dx-progress-fill" :style="{ width: \`\${pct}%\` }" />
    </div>
  </div>
</template>`,
    reactSource: `export function DxProgress({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex justify-between text-xs">
        <span className="font-semibold text-[#211C19]">{label}</span>
        <span className="font-mono text-[#665B54]">{pct}%</span>
      </div>
      <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full overflow-hidden rounded-full bg-[#EDE4DD]">
        <div style={{ width: \`\${pct}%\` }} className="h-full rounded-full bg-[#FF5722] transition-all" />
      </div>
    </div>
  );
}`,
  },
  {
    slug: "skeleton",
    tag: "DxSkeleton",
    fileName: "registry/vue/skeleton.vue",
    title: "Skeleton Shimmer",
    seoTitle: "DxSkeleton — Async Loading Placeholder",
    category: "Data Display & Feedback",
    summary: "Warm architectural shimmer placeholder preventing Cumulative Layout Shift during streaming.",
    description:
      "Low-contrast warm stone skeleton loader matching DXLAB card and table dimensions while streaming AI responses or async edge queries.",
    variantsCount: 3,
    a11yNotes: ["Placeholders are aria-hidden; set aria-busy=\"true\" on the container that is loading and announce completion elsewhere. The shimmer only runs when prefers-reduced-motion allows it; otherwise a static block shows."],
    props: [
      { name: "lines", type: "number", defaultValue: "3", description: "Number of text rows." },
      { name: "block", type: "boolean", defaultValue: "false", description: "Single block instead of rows." },
      { name: "circle", type: "boolean", defaultValue: "false", description: "Round block, for avatars." },
      { name: "width", type: "string", defaultValue: "'100%'", description: "CSS width." },
      { name: "height", type: "string", defaultValue: "'12px' (rows) / '48px' (block)", description: "CSS height." },
    ],
    defaultUsage: `<div aria-busy="true"><DxSkeleton :lines="3" /></div>`,
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ lines?: number }>(), { lines: 3 });
</script>
<template>
  <div aria-busy="true" style="display:flex;flex-direction:column;gap:8px;width:100%">
    <div v-for="i in lines" :key="i" class="dx-skeleton" aria-hidden="true" :style="{ height: '12px', width: i === lines ? '62%' : '100%' }" />
  </div>
</template>`,
    reactSource: `export function DxSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div aria-busy="true" className="flex w-full flex-col gap-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} aria-hidden="true" style={{ width: i === lines - 1 ? "62%" : "100%" }} className="h-3 animate-pulse rounded bg-[#EDE4DD]" />
      ))}
    </div>
  );
}`,
  },
  // Sources for the entries below come from registry/ (see withRegistrySource).
  {
    slug: "table",
    tag: "DxTable",
    fileName: "registry/vue/table.vue",
    title: "Table",
    seoTitle: "DxTable — Sortable Data Table",
    category: "Data Display & Feedback",
    summary: "Semantic data table with sortable columns, numeric alignment, a sticky header and an empty state.",
    description:
      "Vue 3 and React table that renders a real <table> from columns and rows. Columns can sort (numbers, dates and text with numeric collation), align numbers on tabular figures, and format or fully render cells. For filtering, selection and pagination, see the Data Table block.",
    variantsCount: 3,
    a11yNotes: [
      "Renders native table markup: a <caption> names the table (kept for screen readers when hideCaption), and header cells use scope=\"col\".",
      "Sortable headers are buttons; the sorted column carries aria-sort=\"ascending\" or \"descending\" and the others aria-sort=\"none\".",
      "When the table overflows, its wrapper becomes a focusable region named by the caption, so keyboard users can scroll it; otherwise it adds no tab stop.",
    ],
    props: [
      { name: "columns", type: "DxTableColumn[]", defaultValue: "required", description: "{ key, label, align?, numeric?, sortable?, width?, format? } plus cell (React) to render the cell yourself. Empty values (null, '', NaN) show — and skip format." },
      { name: "rows", type: "Record<string, unknown>[]", defaultValue: "required", description: "One object per row; each column reads row[column.key]." },
      { name: "rowKey", type: "string", defaultValue: "'id'", description: "Field that identifies a row. Falls back to the row index." },
      { name: "caption", type: "string", defaultValue: "''", description: "Names the table; shown above it." },
      { name: "hideCaption", type: "boolean", defaultValue: "false", description: "Keep the caption for screen readers only." },
      { name: "v-model:sort / sort", type: "{ key, direction } | null", defaultValue: "null", description: "Sort state (v-model in Vue, sort + onSortChange in React; defaultSort for uncontrolled). Clicking a header cycles ascending, descending, off." },
      { name: "manualSort", type: "boolean", defaultValue: "false", description: "Leave row order alone and sort yourself, e.g. on the server." },
      { name: "density", type: "'default' | 'compact'", defaultValue: "'default'", description: "Row padding." },
      { name: "maxHeight", type: "string", defaultValue: "undefined", description: "Scroll inside the table past this height with a sticky header." },
      { name: "emptyText / empty", type: "string | ReactNode", defaultValue: "'No rows to show.'", description: "Shown when rows is empty (#empty slot in Vue)." },
      { name: "#cell-[key] slot", type: "{ row, value }", defaultValue: "—", description: "Vue: custom content for one column's cells, e.g. #cell-status." },
    ],
    defaultUsage: `<DxTable
  caption="Deployments"
  :columns="[
    { key: 'name', label: 'Worker', sortable: true },
    { key: 'requests', label: 'Requests', numeric: true, sortable: true },
  ]"
  :rows="[{ id: 1, name: 'api-gateway', requests: 18420 }]"
/>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "scroll-area",
    tag: "DxScrollArea",
    fileName: "registry/vue/scroll-area.vue",
    title: "Scroll Area",
    seoTitle: "DxScrollArea — Styled Cross-Browser Scrolling",
    category: "Data Display & Feedback",
    summary: "Scroll container with thin, themed scrollbars that keeps native scrolling and keyboard support.",
    description:
      "Vue 3 and React scroll area built on Reka UI / Radix Scroll Area. Native scrolling underneath, custom scrollbars on top, vertical, horizontal or both.",
    variantsCount: 3,
    a11yNotes: [
      "Scrolling stays native, so wheel, touch, and keyboard scrolling all work.",
      "When the content overflows, the viewport becomes a focusable region (named by label, default \"Scrollable content\") so arrow keys and Page Up/Down scroll it; otherwise it adds no tab stop.",
    ],
    props: [
      { name: "height", type: "string", defaultValue: "undefined", description: "Fixed height, e.g. '240px'." },
      { name: "maxHeight", type: "string", defaultValue: "undefined", description: "Grow with content up to this height, then scroll." },
      { name: "orientation", type: "'vertical' | 'horizontal' | 'both'", defaultValue: "'vertical'", description: "Which scrollbars to draw." },
      { name: "type", type: "'hover' | 'scroll' | 'auto' | 'always'", defaultValue: "'hover'", description: "When the scrollbars show." },
      { name: "label", type: "string", defaultValue: "'Scrollable content'", description: "Accessible name for the scrolling region." },
    ],
    defaultUsage: `<DxScrollArea max-height="200px" label="Release notes">
  <p v-for="note in notes" :key="note">{{ note }}</p>
</DxScrollArea>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "separator",
    tag: "DxSeparator",
    fileName: "registry/vue/separator.vue",
    title: "Separator",
    seoTitle: "DxSeparator — Horizontal & Vertical Divider",
    category: "Data Display & Feedback",
    summary: "Thin horizontal or vertical divider, with an optional centred label such as \"or\".",
    description:
      "Vue 3 and React separator built on Reka UI / Radix Separator. Decorative by default; set decorative to false when it separates real groups of content.",
    variantsCount: 3,
    a11yNotes: [
      "Decorative separators (the default) are hidden from assistive tech with role=\"none\".",
      "With decorative set to false it renders role=\"separator\" with aria-orientation.",
      "With a label, the lines are decorative; set decorative to false and the whole row becomes one separator named by the label.",
    ],
    props: [
      { name: "orientation", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Line direction. A vertical line stretches to its flex row's height." },
      { name: "decorative", type: "boolean", defaultValue: "true", description: "Hide it from assistive tech." },
      { name: "label", type: "string", defaultValue: "''", description: "Text in the middle of a horizontal line." },
    ],
    defaultUsage: `<DxSeparator label="or" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "resizable",
    tag: "DxResizable",
    fileName: "registry/vue/resizable.vue",
    title: "Resizable Panels",
    seoTitle: "DxResizable — Draggable Split Panes",
    category: "Data Display & Feedback",
    summary: "Panels split by draggable, keyboard-operable handles, side by side or stacked.",
    description:
      "Vue 3 and React resizable panel group built on Reka UI Splitter and react-resizable-panels. Sizes are percentages with per-panel minimums, maximums and collapsing.",
    variantsCount: 2,
    a11yNotes: [
      "Each handle is a focusable role=\"separator\" with aria-valuenow, aria-valuemin and aria-valuemax.",
      "Arrow keys resize, Home and End jump to the limits, and Enter collapses a collapsible panel.",
      "Handles are named from the panels either side, e.g. \"Resize Files and Editor\"; set label on each panel.",
      "Each panel is a focusable region named by its label, so content that overflows can be scrolled from the keyboard.",
    ],
    props: [
      { name: "panels", type: "DxResizablePanel[]", defaultValue: "required", description: "{ id, label?, defaultSize?, minSize?, maxSize?, collapsible?, collapsedSize? } in percent; React panels also take content." },
      { name: "direction", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Side by side or stacked." },
      { name: "height", type: "string", defaultValue: "'280px'", description: "Height of the group." },
      { name: "withHandle", type: "boolean", defaultValue: "true", description: "Show a grip on each handle." },
      { name: "@layout / onLayout", type: "(sizes: number[]) => void", defaultValue: "—", description: "Panel sizes in percent, in panel order, as they change." },
      { name: "#[id] slot", type: "{ panel }", defaultValue: "—", description: "Vue: content of the panel with that id, e.g. #files." },
    ],
    defaultUsage: `<DxResizable :panels="[{ id: 'files', label: 'Files', defaultSize: 30, minSize: 20 }, { id: 'editor', label: 'Editor' }]">
  <template #files>…</template>
  <template #editor>…</template>
</DxResizable>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "aspect-ratio",
    tag: "DxAspectRatio",
    fileName: "registry/vue/aspect-ratio.vue",
    title: "Aspect Ratio",
    seoTitle: "DxAspectRatio — Fixed-Ratio Media Frame",
    category: "Data Display & Feedback",
    summary: "Frame that holds its width-to-height ratio, for images, video, maps and embeds.",
    description:
      "Vue 3 and React aspect ratio built on Reka UI / Radix Aspect Ratio. Images and video inside fill it and crop to cover, so layouts don't shift while media loads.",
    variantsCount: 3,
    a11yNotes: [
      "Adds no semantics of its own; give images alt text and embeds a title as usual.",
    ],
    props: [
      { name: "ratio", type: "number", defaultValue: "16 / 9", description: "Width divided by height, e.g. 1 for square or 4 / 3." },
    ],
    defaultUsage: `<DxAspectRatio :ratio="16 / 9">
  <img src="/cover.jpg" alt="Dashboard preview" />
</DxAspectRatio>`,
    vueSource: "",
    reactSource: "",
  },
  // ================= SHADCN PARITY (8) =================
  {
    slug: "toggle",
    tag: "DxToggle",
    fileName: "registry/vue/toggle.vue",
    title: "Toggle",
    seoTitle: "DxToggle — Two-State Pressable Button",
    category: "Buttons & Toggles",
    summary: "Two-state pressable button for formatting, mute, pin and other on/off actions.",
    description:
      "Pressable on/off button (the shadcn Toggle) built on Reka UI Toggle and Radix Toggle, with default and outline variants and three sizes.",
    variantsCount: 2,
    a11yNotes: ["Native button with aria-pressed and data-state=on|off. Icon-only toggles need ariaLabel. Pressed state uses the accent-soft / accent-ink pair, which passes WCAG AA."],
    props: [
      { name: "v-model:pressed", type: "boolean", defaultValue: "false", description: "Pressed state (React: pressed / defaultPressed / onPressedChange)." },
      { name: "variant", type: "'default' | 'outline'", defaultValue: "'default'", description: "Visual style." },
      { name: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "Height and padding." },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the toggle." },
      { name: "ariaLabel", type: "string", defaultValue: "—", description: "Accessible name for icon-only content." },
      { name: "default slot", type: "{ pressed }", defaultValue: "—", description: "Text or icon." },
    ],
    defaultUsage: `<DxToggle v-model:pressed="bold" variant="outline" aria-label="Bold"><strong>B</strong></DxToggle>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "toggle-group",
    tag: "DxToggleGroup",
    fileName: "registry/vue/toggle-group.vue",
    title: "Toggle Group",
    seoTitle: "DxToggleGroup — Single or Multiple Toggle Set",
    category: "Buttons & Toggles",
    summary: "Set of toggles with single or multiple selection and roving arrow-key focus.",
    description:
      "Group of pressable toggles (the shadcn Toggle Group) for alignment, formatting and filter bars. Unlike Segmented, single mode lets the active item be cleared.",
    variantsCount: 2,
    a11yNotes: ["Roving focus: Tab enters the group, arrow keys move between items and wrap. Give the group an ariaLabel. Each item exposes aria-pressed (multiple) or radio semantics (single)."],
    props: [
      { name: "v-model", type: "string | string[]", defaultValue: "—", description: "Selected value (string when single, string[] when multiple)." },
      { name: "items", type: "{ value: string; label: string; disabled?: boolean }[]", defaultValue: "required", description: "Toggle items." },
      { name: "type", type: "'single' | 'multiple'", defaultValue: "'single'", description: "Selection mode." },
      { name: "variant / size", type: "'default' | 'outline' / 'sm' | 'md' | 'lg'", defaultValue: "'default' / 'md'", description: "Shared with Toggle." },
      { name: "orientation", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Layout and arrow-key axis." },
      { name: "ariaLabel", type: "string", defaultValue: "—", description: "Accessible name of the group." },
    ],
    defaultUsage: `<DxToggleGroup v-model="align" aria-label="Text alignment" :items="[{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }]" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "spinner",
    tag: "DxSpinner",
    fileName: "registry/vue/spinner.vue",
    title: "Spinner",
    seoTitle: "DxSpinner — Accessible Loading Indicator",
    category: "Data Display & Feedback",
    summary: "Animated loading indicator that announces its label and inherits the text colour.",
    description:
      "SVG loading spinner (the shadcn Spinner) with three sizes or a pixel size, a screen-reader label and a slowed spin under reduced motion.",
    variantsCount: 3,
    a11yNotes: ["role='status' with a visually hidden label (default 'Loading'); the SVG is aria-hidden. Under prefers-reduced-motion the spin slows instead of disappearing."],
    props: [
      { name: "size", type: "'sm' | 'md' | 'lg' | number", defaultValue: "'md'", description: "16, 24 or 36px, or a pixel size." },
      { name: "label", type: "string", defaultValue: "'Loading'", description: "Text announced to screen readers." },
    ],
    defaultUsage: `<DxSpinner size="lg" label="Saving changes" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "empty",
    tag: "DxEmpty",
    fileName: "registry/vue/empty.vue",
    title: "Empty State",
    seoTitle: "DxEmpty — Empty State with Actions",
    category: "Data Display & Feedback",
    summary: "Empty-state block with icon, heading, description and call-to-action.",
    description:
      "Empty state (the shadcn Empty) for blank lists, search with no results and first-run screens, with a plain or dashed container.",
    variantsCount: 2,
    a11yNotes: ["The title is a real heading; set headingLevel (2–6) to fit the page outline. Decorative icons in the #icon slot should be aria-hidden."],
    props: [
      { name: "title", type: "string", defaultValue: "—", description: "Heading text." },
      { name: "description", type: "string", defaultValue: "—", description: "Supporting text." },
      { name: "variant", type: "'default' | 'dashed'", defaultValue: "'default'", description: "Container style." },
      { name: "headingLevel", type: "2 | 3 | 4 | 5 | 6", defaultValue: "3", description: "Heading level of the title." },
      { name: "#icon slot", type: "—", defaultValue: "—", description: "Icon or illustration (React: icon prop)." },
      { name: "default slot", type: "—", defaultValue: "—", description: "Actions." },
    ],
    defaultUsage: `<DxEmpty title="No projects yet" description="Create your first project to get started." variant="dashed"><DxButton>New project</DxButton></DxEmpty>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "item",
    tag: "DxItem",
    fileName: "registry/vue/item.vue",
    title: "Item",
    seoTitle: "DxItem — List Row with Media and Actions",
    category: "Data Display & Feedback",
    summary: "Flexible list row with media, title, description and trailing actions; can be a link.",
    description:
      "List row (the shadcn Item) for people, files, integrations and settings lists, with default, outline and muted variants and an optional link mode.",
    variantsCount: 3,
    a11yNotes: ["Renders a <div> (or the element in `as`) by default, and an <a> with a visible focus ring when href is set. Keep interactive actions outside a linked row."],
    props: [
      { name: "title / description", type: "string", defaultValue: "—", description: "Row text." },
      { name: "variant", type: "'default' | 'outline' | 'muted'", defaultValue: "'default'", description: "Visual style." },
      { name: "size", type: "'default' | 'sm'", defaultValue: "'default'", description: "Density." },
      { name: "as", type: "'h1' … 'h6' | 'p' | 'span' | 'div' | 'label' | 'legend' | 'figcaption'", defaultValue: "'div'", description: "Element to render (Vue only)." },
      { name: "href", type: "string", defaultValue: "—", description: "Renders the row as a link." },
      { name: "#media / #actions slots", type: "—", defaultValue: "—", description: "Leading media and trailing actions (React: media / actions props)." },
    ],
    defaultUsage: `<DxItem title="Ruther B." description="Owner" variant="outline"><template #actions><DxButton size="sm">Invite</DxButton></template></DxItem>`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "calendar",
    tag: "DxCalendar",
    fileName: "registry/vue/calendar.vue",
    title: "Calendar",
    seoTitle: "DxCalendar — Inline Month Calendar",
    category: "Forms & Pickers",
    summary: "Always-visible month calendar with min/max, disabled dates and full keyboard support.",
    description:
      "Inline calendar (the shadcn Calendar) sharing the date pickers' styles: ISO date values, locale-aware headings, week start and an optional two-month view.",
    variantsCount: 2,
    a11yNotes: ["role='grid' labelled by the month heading; arrows move by day or week, PageUp/PageDown by month (Shift for year), Home/End to the week edges. Today has aria-current='date'."],
    props: [
      { name: "v-model", type: "string | null", defaultValue: "null", description: "Selected ISO date (React: value / defaultValue / onValueChange)." },
      { name: "min / max", type: "string", defaultValue: "—", description: "ISO bounds." },
      { name: "disabledDates", type: "(iso: string) => boolean", defaultValue: "—", description: "Disables matching days." },
      { name: "weekStartsOn", type: "0 | 1", defaultValue: "0", description: "Sunday or Monday." },
      { name: "locale", type: "string", defaultValue: "'en-US'", description: "Heading and weekday locale." },
      { name: "showOutsideDays", type: "boolean", defaultValue: "true", description: "Show days of adjacent months." },
      { name: "numberOfMonths", type: "1 | 2", defaultValue: "1", description: "Months shown side by side." },
    ],
    defaultUsage: `<DxCalendar v-model="date" min="2026-12-01" :week-starts-on="1" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "native-select",
    tag: "DxNativeSelect",
    fileName: "registry/vue/native-select.vue",
    title: "Native Select",
    seoTitle: "DxNativeSelect — Styled Native Select",
    category: "Forms & Pickers",
    summary: "Styled native <select> with option groups, placeholder and invalid state.",
    description:
      "Native select (the shadcn Native Select) styled to match Input and Select, for long forms and mobile where the platform picker is the better choice.",
    variantsCount: 2,
    a11yNotes: ["A real <select>, so keyboard, screen reader and mobile pickers work natively. invalid sets aria-invalid; pair it with a label or ariaLabel."],
    props: [
      { name: "v-model", type: "string", defaultValue: "''", description: "Selected value (React: value / defaultValue / onChange)." },
      { name: "options", type: "({ value, label, disabled? } | { label, options })[]", defaultValue: "required", description: "Options and optgroups." },
      { name: "placeholder", type: "string", defaultValue: "—", description: "Disabled, hidden first option. Without it, a value that matches no option shows an empty select." },
      { name: "size", type: "'sm' | 'md'", defaultValue: "'md'", description: "Height." },
      { name: "invalid / disabled / required", type: "boolean", defaultValue: "false", description: "Field states." },
    ],
    defaultUsage: `<DxNativeSelect v-model="region" aria-label="Region" placeholder="Choose a region" :options="[{ value: 'apac', label: 'Asia Pacific' }]" />`,
    vueSource: "",
    reactSource: "",
  },
  {
    slug: "carousel",
    tag: "DxCarousel",
    fileName: "registry/vue/carousel.vue",
    title: "Carousel",
    seoTitle: "DxCarousel — Scroll-Snap Carousel",
    category: "Data Display & Feedback",
    summary: "Dependency-free scroll-snap carousel with prev/next, dots and keyboard control.",
    description:
      "Carousel (the shadcn Carousel) built on CSS scroll-snap instead of Embla: one to four slides per view, horizontal or vertical, with v-model:index.",
    variantsCount: 2,
    a11yNotes: ["Region with aria-roledescription='carousel'; slides are groups labelled 'n of total'. Arrow keys move one slide, buttons are labelled and disabled at the ends, and scrolling is instant under reduced motion."],
    props: [
      { name: "v-model:index", type: "number", defaultValue: "0", description: "First visible slide (React: index / defaultIndex with onIndexChange)." },
      { name: "slidesPerView", type: "1 | 2 | 3 | 4", defaultValue: "1", description: "Slides visible at once." },
      { name: "gap", type: "number", defaultValue: "12", description: "Gap between slides in px." },
      { name: "showDots", type: "boolean", defaultValue: "false", description: "Show slide dots." },
      { name: "orientation", type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: "Scroll axis." },
      { name: "ariaLabel", type: "string", defaultValue: "'Carousel'", description: "Accessible name of the region." },
    ],
    defaultUsage: `<DxCarousel v-model:index="slide" aria-label="Featured" :slides-per-view="2" show-dots><div v-for="n in 6" :key="n">Slide {{ n }}</div></DxCarousel>`,
    vueSource: "",
    reactSource: "",
  },
];

export const primitiveComponents: UiComponentEntry[] = seeds.map((s) => ({
  ...s,
  pillar: "Primitives",
  icon: getComponentIcon(s.slug),
  fileName: s.fileName ?? `app/components/dx/${s.tag.replace(/^Dx/, "")}.vue`,
  reactFileName: `components/ui/${s.slug}.tsx`,
}));

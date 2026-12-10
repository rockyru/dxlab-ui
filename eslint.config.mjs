import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  { ignores: ["verification/**", ".cloudflare/**"] },
  // Registry components ship as shadcn-style single-word files (button.vue, tabs.vue).
  { files: ["registry/vue/**/*.vue"], rules: { "vue/multi-word-component-names": "off" } },
);

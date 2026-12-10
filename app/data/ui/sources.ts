import { registrySources } from "./registrySources.generated.ts";

/**
 * The Vue and React source of a registry item, read from registry/vue/<slug>.vue
 * and registry/react/<slug>.tsx (via the generated file). Those files are the
 * only copy, so they are typechecked and installed exactly as written.
 */
export function sourcesFor(slug: string): { vueSource: string; reactSource: string } {
  const src = registrySources[slug];
  if (!src?.vue || !src?.react) {
    throw new Error(`registry/vue/${slug}.vue or registry/react/${slug}.tsx is missing`);
  }
  return { vueSource: src.vue, reactSource: src.react };
}

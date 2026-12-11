import type { DxIconName } from "./icons.ts";

export type UiPillar =
  | "Primitives"
  | "Charts"
  | "Blocks"
  | "Templates";

export type UiCategory =
  | "Buttons & Toggles"
  | "Forms & Pickers"
  | "Navigation & Overlays"
  | "Data Display & Feedback"
  | "Charts & Analytics"
  | "Agentic AI & Blocks"
  | "Layouts & App Shells"
  | "Page Templates";

export interface UiPropSpec {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface UiComponentEntry {
  slug: string;
  tag: string;
  fileName: string;
  reactFileName: string;
  title: string;
  seoTitle: string;
  pillar: UiPillar;
  category: UiCategory;
  summary: string;
  description: string;
  icon: DxIconName;
  variantsCount: number;
  dependencies?: string[];
  /** npm packages the Vue file imports (overrides `dependencies` for /r/vue). */
  vueDependencies?: string[];
  /** npm packages the React file imports (overrides `dependencies` for /r). */
  reactDependencies?: string[];
  /** Slugs of other registry items the Vue / React file imports. */
  vueRegistryDependencies?: string[];
  reactRegistryDependencies?: string[];
  a11yNotes: string[];
  props: UiPropSpec[];
  defaultUsage: string;
  vueSource: string;
  reactSource: string;
}

export interface DxTokenItem {
  name: string;
  cssVar: string;
  value: string;
  darkValue?: string;
  role: string;
  group: "Brand & Signal" | "Surfaces & Lines" | "Semantic Feedback" | "Geometry & Type";
}

export interface ShadcnRegistryFile {
  path: string;
  type: "registry:ui" | "registry:block" | "registry:page" | "registry:lib";
  target?: string;
  content: string;
}

export interface ShadcnRegistryPayload {
  $schema: string;
  name: string;
  type: "registry:ui" | "registry:block" | "registry:theme" | "registry:lib";
  title: string;
  author: string;
  description: string;
  dependencies?: string[];
  /** Absolute URLs of other registry items (always includes dx-tokens for components). */
  registryDependencies?: string[];
  cssVars?: {
    theme?: Record<string, string>;
    light?: Record<string, string>;
    dark?: Record<string, string>;
  };
  files?: ShadcnRegistryFile[];
  /** Free-form metadata (shadcn's registry-item `meta`), e.g. contrast scores on dx-tokens. */
  meta?: Record<string, unknown>;
}

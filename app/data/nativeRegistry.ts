// The React Native registry at /r/native/<name>.json. Mobile items are built
// for phones (touch targets, safe areas, gestures), not ported from the web,
// so they have their own catalog and contract test rather than web parity.
import { buildNativeTokensRegistryItem } from "./nativeTokens.ts";
import { nativeSources } from "./ui/registrySources.generated.ts";
import type { ShadcnRegistryPayload } from "./ui/types.ts";
import { DEFAULT_REGISTRY_ORIGIN } from "./uiLibrary.ts";

export interface NativeEntry {
  slug: string;
  title: string;
  description: string;
  kind: "ui" | "block";
  /** The web item with the same data shapes, if there is one. */
  webTwin?: string;
}

export const nativeCatalog: NativeEntry[] = [
  { slug: "button", title: "Button", kind: "ui", webTwin: "button",
    description: "Tactile button with primary, dark, secondary, outline, ghost and danger looks; small sizes keep a 44pt touch target." },
  { slug: "input", title: "Input", kind: "ui", webTwin: "input",
    description: "Text field with label, help or error text, prefix and suffix, mono mode and a clear button." },
  { slug: "card", title: "Card", kind: "ui", webTwin: "card",
    description: "Surface for grouped content with kicker, title, actions and footer; pressable when given onPress." },
  { slug: "badge", title: "Badge", kind: "ui", webTwin: "badge",
    description: "Short status label in six tones, with an optional dot that pulses unless Reduce Motion is on." },
  { slug: "switch", title: "Switch", kind: "ui", webTwin: "switch",
    description: "On/off switch; with a label the whole row toggles, as in iOS Settings. Announced as a switch with its state." },
  { slug: "segmented", title: "Segmented control", kind: "ui", webTwin: "segmented",
    description: "Pick one of a few views, the phone's answer to tabs. Optional counts, disabled segments and full width." },
  { slug: "progress", title: "Progress", kind: "ui", webTwin: "progress",
    description: "Determinate or indeterminate bar with label and value; reports its value to screen readers." },
  { slug: "bottom-sheet", title: "Bottom sheet", kind: "ui",
    description: "Gesture-driven sheet for contextual actions: drag down, tap outside or press Back to close. Respects Reduce Motion and safe areas." },
  { slug: "toast", title: "Toast", kind: "ui", webTwin: "toast",
    description: "Short notice on the inverse surface with an optional action. Swipe sideways to dismiss; announced to screen readers." },
  { slug: "metric-card", title: "Metric card", kind: "block", webTwin: "metric-card",
    description: "One number with its change and a small bar trend, read as a single sentence by screen readers." },
  { slug: "tool-approval", title: "Tool approval", kind: "block", webTwin: "tool-approval",
    description: "Approve or deny an agent's tool call from your phone. Takes a Vercel AI SDK tool part as is." },
  { slug: "run-timeline", title: "Run timeline", kind: "block", webTwin: "run-timeline",
    description: "The steps of an agent run on one time axis, stacked to fit a phone screen." },
  { slug: "agent-chat", title: "Agent chat", kind: "block",
    description: "Full-screen agent conversation: AI SDK UIMessage bubbles, inline tool approvals and a composer above the keyboard." },
];

export const NATIVE_TOKENS_ITEM = "dx-tokens";

export function nativeItemUrl(name: string, origin = DEFAULT_REGISTRY_ORIGIN): string {
  return `${origin.replace(/\/+$/, "")}/r/native/${name}.json`;
}

/** The namespace name for components.json: "@dxlab-native": "<origin>/r/native/{name}.json". */
export const NATIVE_NAMESPACE = "@dxlab-native";

/** /r/native/registry.json: every native item, so `shadcn search` and the MCP server can list them. */
export function buildNativeRegistryIndex(origin = DEFAULT_REGISTRY_ORIGIN) {
  const items = [NATIVE_TOKENS_ITEM, ...nativeCatalog.map((e) => e.slug)]
    .map((slug) => buildNativeRegistryItem(slug, origin))
    .filter((item): item is ShadcnRegistryPayload => Boolean(item));
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "dxlab-ui-native",
    homepage: `${DEFAULT_REGISTRY_ORIGIN}/native`,
    items,
  };
}

export function buildNativeRegistryItem(slug: string, origin = DEFAULT_REGISTRY_ORIGIN): ShadcnRegistryPayload | undefined {
  if (slug === NATIVE_TOKENS_ITEM) return buildNativeTokensRegistryItem();
  const entry = nativeCatalog.find((e) => e.slug === slug);
  const src = nativeSources[slug];
  if (!entry || !src) return undefined;
  const type = entry.kind === "block" ? "registry:block" : "registry:ui";
  const path = `components/ui/${slug}.tsx`;
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    type,
    title: `${entry.title} (DXLAB UI, React Native)`,
    author: "DXLAB <https://ui.dxlab.cloud>",
    description: entry.description,
    dependencies: src.dependencies,
    registryDependencies: [NATIVE_TOKENS_ITEM, ...src.registryDependencies].map((n) => nativeItemUrl(n, origin)),
    files: [{ path, type, target: path, content: src.source }],
  };
}

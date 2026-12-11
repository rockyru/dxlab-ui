// React Native has no CSS custom properties, so the native registry ships the
// --dx-* tokens as a plain TypeScript module: colours per scheme, radii as
// numbers, the mono font per platform and the easing curve as bezier points.
import { registryTokens } from "./ui/registrySources.generated.ts";
import type { ShadcnRegistryPayload } from "./ui/types.ts";

export const NATIVE_TOKENS_PATH = "lib/dx-tokens.ts";

type TokenSet = { light: Record<string, string>; dark: Record<string, string> };

export interface NativeTokens {
  colors: { light: Record<string, string>; dark: Record<string, string> };
  radius: Record<string, number>;
  ease: [number, number, number, number];
}

const camel = (name: string) =>
  name.replace(/^dx-/, "").replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

const isColor = (v: string) => /^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(v);

/** Splits the CSS tokens into what React Native can use. Dark is complete, not overrides only. */
export function toNativeTokens(tokens: TokenSet = registryTokens): NativeTokens {
  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};
  const radius: Record<string, number> = {};
  let ease: NativeTokens["ease"] | undefined;

  const merged = { ...tokens.light, ...tokens.dark };
  for (const [name, value] of Object.entries(tokens.light)) {
    const size = /^dx-radius-(\w+)$/.exec(name)?.[1];
    if (size) {
      const px = /^(\d+(?:\.\d+)?)px$/.exec(value)?.[1];
      if (!px) throw new Error(`native tokens: ${name} is not in px (${value})`);
      radius[size] = Number(px);
      continue;
    }
    if (name === "dx-ease") {
      const args = /^cubic-bezier\(([^)]+)\)$/.exec(value)?.[1];
      if (!args) throw new Error(`native tokens: dx-ease is not a cubic-bezier (${value})`);
      const points = args.split(",").map((n) => Number(n.trim()));
      if (points.length !== 4 || points.some(Number.isNaN)) {
        throw new Error(`native tokens: bad dx-ease (${value})`);
      }
      ease = points as NativeTokens["ease"];
      continue;
    }
    if (isColor(value)) {
      light[camel(name)] = value;
      dark[camel(name)] = merged[name] ?? value;
    }
  }
  if (!ease) throw new Error("native tokens: dx-ease missing");
  return { colors: { light, dark }, radius, ease };
}

/** The file `shadcn add` writes to lib/dx-tokens.ts in an Expo app. */
export function renderNativeTokensSource(tokens: NativeTokens = toNativeTokens()): string {
  const obj = (o: object) => JSON.stringify(o, null, 2).replace(/"([A-Za-z_]\w*)":/g, "$1:");
  return `// DXLAB UI design tokens for React Native, generated from the --dx-* CSS tokens.
// Source: https://ui.dxlab.cloud/tokens
import { Platform, useColorScheme } from "react-native";

export const colors = ${obj(tokens.colors)} as const;

export type DxColorScheme = keyof typeof colors;
export type DxColors = { [K in keyof (typeof colors)["light"]]: string };

export const radius = ${obj(tokens.radius)} as const;

/** Monospace family: SF Mono's sibling on iOS, the system mono on Android. */
export const fonts = {
  mono: Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" }),
} as const;

/** The DXLAB ease-out curve, for Easing.bezier(...ease) in Animated or Reanimated. */
export const ease = ${JSON.stringify(tokens.ease)} as const;

/** Colours for the device's light or dark setting. */
export function useDxColors(): DxColors {
  return colors[useColorScheme() === "dark" ? "dark" : "light"];
}
`;
}

export function buildNativeTokensRegistryItem(): ShadcnRegistryPayload {
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "dx-tokens",
    type: "registry:lib",
    title: "DXLAB UI tokens (React Native)",
    author: "DXLAB <https://ui.dxlab.cloud>",
    description:
      "The --dx-* design tokens as a TypeScript module for React Native and Expo: colours for light and dark, radii, mono font and easing.",
    files: [
      {
        path: NATIVE_TOKENS_PATH,
        type: "registry:lib",
        target: NATIVE_TOKENS_PATH,
        content: renderNativeTokensSource(),
      },
    ],
  };
}

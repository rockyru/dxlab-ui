import { ACCENT_PRESET_KEYS } from "../../../app/data/themes";
import {
  buildDxTokensRegistryItem,
  buildShadcnBridgeRegistryItem,
  buildPresetThemeRegistryItem,
  buildShadcnRegistryItem,
  uiComponents,
} from "../../../app/data/uiLibrary";

export default defineEventHandler((event) => {
  setHeader(event, "Content-Type", "application/json; charset=utf-8");
  setHeader(event, "Access-Control-Allow-Origin", "*");
  setHeader(event, "Cache-Control", "public, max-age=3600");

  const origin = getRequestURL(event).origin;
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "dxlab-ui",
    homepage: "https://ui.dxlab.cloud",
    items: [
      buildDxTokensRegistryItem(),
      buildShadcnBridgeRegistryItem("react", origin),
      ...ACCENT_PRESET_KEYS.map((k) => buildPresetThemeRegistryItem(k, "react", origin)),
      ...uiComponents.map((c) => buildShadcnRegistryItem(c, "react", origin)),
    ],
  };
});

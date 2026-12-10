import {
  buildDxTokensRegistryItem,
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
      ...uiComponents.map((c) => buildShadcnRegistryItem(c, "react", origin)),
    ],
  };
});

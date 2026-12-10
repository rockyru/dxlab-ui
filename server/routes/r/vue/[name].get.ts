import {
  DX_TOKENS_ITEM,
  buildDxTokensRegistryItem,
  buildShadcnRegistryItem,
  resolveThemeRegistryItem,
  uiComponents,
} from "../../../../app/data/uiLibrary";

export default defineEventHandler((event) => {
  const raw = String(getRouterParam(event, "name") || "");
  const slug = raw.replace(/\.json$/i, "");

  if (slug === DX_TOKENS_ITEM) {
    setHeader(event, "Content-Type", "application/json; charset=utf-8");
    setHeader(event, "Access-Control-Allow-Origin", "*");
    setHeader(event, "Cache-Control", "public, max-age=3600");
    return buildDxTokensRegistryItem();
  }

  const theme = resolveThemeRegistryItem(slug, getQuery(event), "vue", getRequestURL(event).origin);
  if (theme === null) {
    throw createError({
      statusCode: 400,
      statusMessage: "dx-theme needs ?accent=<hex colour>, e.g. /r/dx-theme.json?accent=%237c3aed",
    });
  }
  if (theme) {
    setHeader(event, "Content-Type", "application/json; charset=utf-8");
    setHeader(event, "Access-Control-Allow-Origin", "*");
    setHeader(event, "Cache-Control", "public, max-age=3600");
    return theme;
  }

  const comp = uiComponents.find((c) => c.slug === slug);

  if (!comp) {
    throw createError({
      statusCode: 404,
      statusMessage: `Vue registry component '${slug}' not found`,
    });
  }

  setHeader(event, "Content-Type", "application/json; charset=utf-8");
  setHeader(event, "Access-Control-Allow-Origin", "*");
  setHeader(event, "Cache-Control", "public, max-age=3600");

  return buildShadcnRegistryItem(comp, "vue", getRequestURL(event).origin);
});

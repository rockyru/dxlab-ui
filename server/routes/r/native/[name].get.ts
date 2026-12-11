import { buildNativeTokensRegistryItem } from "../../../../app/data/nativeTokens";

// React Native registry. Only the tokens so far; components follow.
export default defineEventHandler((event) => {
  const slug = String(getRouterParam(event, "name") || "").replace(/\.json$/i, "");

  if (slug !== "dx-tokens") {
    throw createError({
      statusCode: 404,
      statusMessage: `Native registry item '${slug}' not found`,
    });
  }

  setHeader(event, "Content-Type", "application/json; charset=utf-8");
  setHeader(event, "Access-Control-Allow-Origin", "*");
  setHeader(event, "Cache-Control", "public, max-age=3600");
  return buildNativeTokensRegistryItem();
});

import { buildNativeRegistryIndex } from "../../../../app/data/nativeRegistry";

// Static, so it wins over [name].get.ts for /r/native/registry.json.
export default defineEventHandler((event) => {
  setHeader(event, "Content-Type", "application/json; charset=utf-8");
  setHeader(event, "Access-Control-Allow-Origin", "*");
  setHeader(event, "Cache-Control", "public, max-age=3600");
  return buildNativeRegistryIndex(getRequestURL(event).origin);
});

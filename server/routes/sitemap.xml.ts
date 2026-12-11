import { uiComponents } from "../../app/data/uiLibrary";
import { SITE_URL, escapeXml } from "../../app/utils/seoSchema";

interface SitemapEntry {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

const LASTMOD = "2026-12-11";

export default defineEventHandler((event) => {
  setHeader(event, "Content-Type", "application/xml; charset=utf-8");

  const entries: SitemapEntry[] = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/cli", changefreq: "monthly", priority: "0.9" },
    { path: "/tokens", changefreq: "monthly", priority: "0.9" },
    { path: "/native", changefreq: "monthly", priority: "0.9" },
    ...uiComponents.map((comp) => ({
      path: `/${comp.slug}`,
      changefreq: "monthly" as const,
      priority: "0.8",
    })),
  ];

  const xmlItems = entries
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(`${SITE_URL}${entry.path}`)}</loc>\n` +
        `    <lastmod>${LASTMOD}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`,
    )
    .join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${xmlItems}\n` +
    `</urlset>`
  );
});

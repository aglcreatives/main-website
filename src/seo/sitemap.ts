import { CATALOG_ROOT, catalogPath } from '../data/catalog';
import { PRODUCTS } from '../data/products';

export const SITE_ORIGIN = 'https://aglcreatives.in';

export type SitemapChangeFreq =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface SitemapEntry {
  loc: string;
  changefreq: SitemapChangeFreq;
  priority: string;
  lastmod: string;
}

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Top-level catalog families only (`CATALOG_ROOT` children). Deeper hubs stay routable but out of sitemap. */
const addTopLevelCatalogHubs = (entries: SitemapEntry[], lastmod: string) => {
  for (const family of CATALOG_ROOT) {
    if (!family.children?.length) continue;
    entries.push({
      loc: `${SITE_ORIGIN}${catalogPath([family])}`,
      changefreq: 'weekly',
      priority: '0.9',
      lastmod,
    });
  }
};

export const collectSitemapEntries = (lastmod = new Date().toISOString().slice(0, 10)): SitemapEntry[] => {
  const entries: SitemapEntry[] = [
    { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0', lastmod },
    { loc: `${SITE_ORIGIN}/products`, changefreq: 'weekly', priority: '0.95', lastmod },
    { loc: `${SITE_ORIGIN}/about`, changefreq: 'monthly', priority: '0.8', lastmod },
    { loc: `${SITE_ORIGIN}/contact`, changefreq: 'monthly', priority: '0.85', lastmod },
    { loc: `${SITE_ORIGIN}/request-quote`, changefreq: 'monthly', priority: '0.7', lastmod },
  ];

  addTopLevelCatalogHubs(entries, lastmod);

  for (const product of PRODUCTS) {
    entries.push({
      loc: `${SITE_ORIGIN}/product/${encodeURIComponent(product.slug)}`,
      changefreq: 'weekly',
      priority: '0.65',
      lastmod,
    });
  }

  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.loc)) return false;
    seen.add(entry.loc);
    return true;
  });
};

export const buildSitemapXml = (entries = collectSitemapEntries()): string => {
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
};

export const ROBOTS_TXT = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
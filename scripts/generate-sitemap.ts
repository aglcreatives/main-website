import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROBOTS_TXT, buildSitemapXml, collectSitemapEntries } from '../src/seo/sitemap';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');

mkdirSync(publicDir, { recursive: true });

const entries = collectSitemapEntries();
const sitemapPath = path.join(publicDir, 'sitemap.xml');
const robotsPath = path.join(publicDir, 'robots.txt');

writeFileSync(sitemapPath, buildSitemapXml(entries), 'utf8');
writeFileSync(robotsPath, ROBOTS_TXT, 'utf8');

console.log(`Generated sitemap with ${entries.length} URLs → ${sitemapPath}`);
console.log(`Updated robots.txt → ${robotsPath}`);
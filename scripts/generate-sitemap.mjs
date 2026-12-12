import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storyFolder = path.join(root, 'src', 'data', 'stories');
const configuredSiteUrl = process.env.SITE_URL;
const base = configuredSiteUrl
  ? `${configuredSiteUrl.replace(/\/+$/, '')}/`
  : '/palm-tales/';
const today = new Date().toISOString().slice(0, 10);

const storyIds = fs
  .readdirSync(storyFolder)
  .filter((name) => /^story-\d{2,3}-.+\.js$/.test(name))
  .sort()
  .map((name) => {
    const source = fs.readFileSync(path.join(storyFolder, name), 'utf8');
    return source.match(/id: '([^']+)'/)?.[1];
  })
  .filter(Boolean);

const categoriesSource = fs.readFileSync(
  path.join(root, 'src', 'data', 'categories.js'),
  'utf8'
);
const categorySlugs = [...categoriesSource.matchAll(/slug: '([^']+)'/g)].map(
  (match) => match[1]
);

const urls = [
  { loc: `${base}#/`, priority: '1.0' },
  { loc: `${base}#/stories`, priority: '0.9' },
  { loc: `${base}#/themes`, priority: '0.8' },
  { loc: `${base}#/about`, priority: '0.6' },
  ...categorySlugs.map((slug) => ({ loc: `${base}#/category/${slug}`, priority: '0.7' })),
  ...storyIds.map((id) => ({ loc: `${base}#/stories/${id}`, priority: '0.8' }))
];

const body = urls
  .map(
    ({ loc, priority }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml written with ${urls.length} URLs`);

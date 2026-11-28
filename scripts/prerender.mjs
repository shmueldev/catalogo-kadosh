// ─────────────────────────────────────────────────────────────
//  Se ejecuta después de "vite build" (npm run build).
//  Crea una página /p/<referencia>/index.html por producto con su
//  propio título, descripción e imagen para que al compartir el enlace
//  en WhatsApp o Instagram se vea la foto de ESE cuadro.
//  También genera sitemap.xml y robots.txt.
// ─────────────────────────────────────────────────────────────

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { shareImage } from '../src/utils/images.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const load = (p) => import(pathToFileURL(path.join(root, p)));

const { config } = await load('src/config.js');
const { products } = await load('src/data/products.js');
const { categories } = await load('src/data/categories.js');

const base = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const site = (process.env.SITE_URL || config.siteUrl).replace(/\/$/, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return html.replace(re, `$1${esc(value)}$2`);
};

let count = 0;
for (const p of products) {
  const slug = String(p.reference).toLowerCase();
  const cat = categories.find((c) => c.slug === p.category)?.name ?? p.category;
  const url = `${site}/p/${slug}/`;
  const title = `${p.name} · Ref. ${p.reference} · ${config.businessName}`;
  const desc = p.description || `Cuadro de la colección ${cat}. Pídelo por WhatsApp.`;
  const img = shareImage(p.image, site);

  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, 'name', 'description', desc);
  html = setMeta(html, 'property', 'og:type', 'product');
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', desc);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:image', img);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);

  const dir = path.join(dist, 'p', slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  count++;
}

const today = new Date().toISOString().slice(0, 10);
const urls = [`${site}/`, ...products.map((p) => `${site}/p/${String(p.reference).toLowerCase()}/`)];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);

// GitHub Pages: cualquier ruta desconocida carga la app en vez de un error
fs.writeFileSync(path.join(dist, '404.html'), base);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

// Avisos útiles
const refs = products.map((p) => p.reference);
const dup = refs.filter((r, i) => refs.indexOf(r) !== i);
if (dup.length) console.warn(`  ! Referencias repetidas: ${[...new Set(dup)].join(', ')}`);

console.log(`Páginas de producto generadas: ${count}`);

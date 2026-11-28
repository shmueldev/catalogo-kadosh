import { config } from '../config.js';
import { categories } from '../data/categories.js';

// Ruta base del sitio: '/' en Cloudflare/Docker, '/<repo>/' en GitHub Pages.
export const BASE = import.meta.env.BASE_URL;
// URL pública: la define el build (GitHub Pages) o config.siteUrl.
export const SITE_URL = String(import.meta.env.VITE_SITE_URL || config.siteUrl).replace(/\/$/, '');

/** Convierte 'images/x.webp' o '/images/x.webp' en una ruta que respeta la base. */
export const asset = (p) => BASE + String(p).replace(/^\//, '');

/** Ruta actual sin la base (ej: '/p/flo-001/'). */
export const currentPath = () => {
  const path = window.location.pathname;
  return path.startsWith(BASE) ? '/' + path.slice(BASE.length) : path;
};

export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug);
export const categoryName = (slug) => categoryBySlug(slug)?.name ?? slug;

export const productSlug = (p) => String(p.reference).toLowerCase();
export const productPath = (p) => `${BASE}p/${productSlug(p)}/`;
export const productUrl = (p) => `${SITE_URL}/p/${productSlug(p)}/`;

const fill = (template, vars) =>
  template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '').replace(/\{business\}/g, config.businessName);

export const waLink = (text) =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text.trim())}`;

export const productWaLink = (p) =>
  waLink(
    fill(config.messages.product, {
      name: p.name,
      reference: p.reference,
      category: categoryName(p.category),
      url: productUrl(p),
      business: config.businessName,
    })
  );

export const generalWaLink = () => waLink(fill(config.messages.general, { business: config.businessName }));
export const customWaLink = () => waLink(fill(config.messages.custom, { business: config.businessName }));

export const instagramUrl = () => (config.instagram ? `https://www.instagram.com/${config.instagram}/` : null);

const money = new Intl.NumberFormat(config.locale, {
  style: 'currency',
  currency: config.currency,
  maximumFractionDigits: 0,
});
export const formatPrice = (price) =>
  typeof price === 'number' && price > 0 ? money.format(price) : config.priceFallback;

export const normalize = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export const callLink = () => (config.phone ? `tel:+${config.phone}` : null);

export const prettyPhone = (n) => {
  const d = String(n ?? '');
  return d.length === 12 ? `${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}` : d;
};

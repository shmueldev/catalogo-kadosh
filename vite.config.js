import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { config } from './src/config.js';
import { shareImage } from './src/utils/images.js';

// BASE_PATH: '/' para Cloudflare Pages y Docker; '/<repo>/' para GitHub Pages.
// SITE_URL:  URL pública completa (la pone el workflow de GitHub Actions).
const base = process.env.BASE_PATH || '/';
const siteUrl = (process.env.SITE_URL || config.siteUrl).replace(/\/$/, '');

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Inserta los datos de src/config.js en las etiquetas SEO de index.html
const htmlMeta = () => ({
  name: 'html-meta',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => {
      const values = {
        title: `${config.businessName} · ${config.tagline}`,
        description: config.description,
        siteName: config.businessName,
        url: `${siteUrl}/`,
        image: shareImage(config.home.image, siteUrl),
      };
      return html.replace(/%(\w+)%/g, (m, key) => (key in values ? escape(values[key]) : m));
    },
  },
});

export default defineConfig({
  base,
  plugins: [react(), htmlMeta()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pendingPaths } from './src/data/pending.ts';
import { contentPages } from './src/data/content/index.ts';
import { pricingPublished } from './src/data/pages/pricing.ts';

const norm = (/** @type {string} */ p) => p.replace(/\/$/, '');
// İçeriği yazılmış ve yayına uygun sayfalar sitemap'e girer; needs-data ve yer tutucular girmez.
const readyPaths = contentPages.filter((p) => p.status === 'ready').map((p) => norm(p.path));
const heldPaths = [
  // Fiyatlar: öneri fiyatlar ticari onay bekliyor (src/data/pages/pricing.ts → pricingPublished)
  ...(pricingPublished ? [] : ['/tr/fiyatlar']),
  ...contentPages.filter((p) => p.status !== 'ready').map((p) => norm(p.path)),
  ...pendingPaths.map(norm).filter((p) => !readyPaths.includes(p)),
];

// Canlı alan adı netleşince SITE_URL ortam değişkeniyle verilir.
const site = process.env.SITE_URL ?? 'https://www.shopilens.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // İçeriği bekleyen sayfalar site haritasına girmez.
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        // Sağlayıcı detayları kapsam verisi gelene kadar noindex: sitemap dışı.
        if (/^\/tr\/entegrasyonlar\/[^/]+\/[^/]+$/.test(path)) return false;
        return path !== '' && !heldPaths.includes(path);
      },
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR' } },
    }),
  ],
});

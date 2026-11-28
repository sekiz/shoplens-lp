// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pendingPaths } from './src/data/pending.ts';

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
        return path !== '' && !pendingPaths.map((p) => p.replace(/\/$/, '')).includes(path);
      },
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR' } },
    }),
  ],
});

/**
 * Site haritasında yer alan ama yayın metni henüz teslim edilmemiş sayfalar.
 * Bu sayfalar noindex ile yer tutucu olarak üretilir ve sitemap'e girmez.
 * Metni gelen sayfayı buradan çıkarıp kendi .astro dosyasını oluştur.
 */
export interface PendingPage {
  path: string;
  title: string;
  group: string;
}

export const pendingPages: PendingPage[] = [
  { path: '/tr/entegrasyonlar/pazaryeri', title: 'Pazaryerleri', group: 'Entegrasyonlar' },
  { path: '/tr/entegrasyonlar/kargo', title: 'Kargo', group: 'Entegrasyonlar' },
  { path: '/tr/entegrasyonlar/e-fatura', title: 'E-fatura', group: 'Entegrasyonlar' },
  { path: '/tr/entegrasyonlar/odeme', title: 'Ödeme', group: 'Entegrasyonlar' },
  { path: '/tr/temalar', title: 'Tema galerisi', group: 'Temalar' },
  { path: '/tr/temalar/ozel-tema', title: 'Özel tema ve MCP', group: 'Temalar' },
  { path: '/tr/ajanslar', title: 'Partner programı', group: 'Ajanslar' },
  { path: '/tr/fiyatlar', title: 'Fiyatlar', group: 'Ticari' },
  { path: '/tr/magaza-tasima', title: 'Mağaza taşıma', group: 'Ticari' },
  { path: '/tr/kaynaklar', title: 'Kaynaklar', group: 'Kaynaklar' },
  { path: '/tr/kaynaklar/baslangic', title: 'Başlangıç rehberi', group: 'Kaynaklar' },
  { path: '/tr/yardim', title: 'Yardım merkezi', group: 'Kaynak ve destek' },
  { path: '/tr/iletisim', title: 'İletişim', group: 'İletişim' },
  // Hukuk ekibinin onaylı metinlerine ayrılır.
  { path: '/tr/gizlilik', title: 'Gizlilik', group: 'Yasal' },
  { path: '/tr/cerezler', title: 'Çerezler', group: 'Yasal' },
  { path: '/tr/kullanim-kosullari', title: 'Kullanım koşulları', group: 'Yasal' },
];

export const pendingPaths = pendingPages.map((p) => p.path);

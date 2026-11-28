import type { Seo } from '../types';

export interface IntegrationCategory {
  slug: string;
  label: string;
}

/** Sağlayıcı kaydı. Liste ürün ekibinden gelir. */
export interface Provider {
  slug: string;
  name: string;
  category: IntegrationCategory['slug'];
  /** Desteklenen işlemler, ör. "Sipariş alma", "Stok gönderme" */
  operations: string[];
}

export const integrationCategories: IntegrationCategory[] = [
  { slug: 'pazaryeri', label: 'Pazaryerleri' },
  { slug: 'kargo', label: 'Kargo' },
  { slug: 'e-fatura', label: 'E-fatura' },
  { slug: 'odeme', label: 'Ödeme' },
];

/**
 * Doğrulanmış sağlayıcılar. operations (desteklenen işlemler) ürün ve entegrasyon ekibinden gelir;
 * boşsa kartta yalnız ad ve kategori görünür.
 */
export const providers: Provider[] = [
  { slug: 'trendyol', name: 'Trendyol', category: 'pazaryeri', operations: ['Paket durumu takibi'] },
  { slug: 'hepsiburada', name: 'Hepsiburada', category: 'pazaryeri', operations: [] },
  { slug: 'etsy', name: 'Etsy', category: 'pazaryeri', operations: [] },
];

export const providerPath = (p: Pick<Provider, 'category' | 'slug'>) => `/tr/entegrasyonlar/${p.category}/${p.slug}/`;

export const integrationsDirectory = {
  path: '/tr/entegrasyonlar/',
  seo: {
    title: 'Entegrasyon dizini | ShopiLens',
    description:
      'Pazaryeri, kargo, e-fatura ve ödeme bağlantılarını incele. Sağlayıcını seçerek hangi işlemlerin desteklendiğini gör.',
  } satisfies Seo,
  h1: 'Kullandığın hizmetleri bul.',
  intro:
    'Pazaryeri, kargo, e-fatura ve ödeme bağlantılarını incele. Sağlayıcını seçerek hangi işlemlerin desteklendiğini gör.',
  search: {
    title: 'Bağlantını ara',
    hint: 'Hizmet adını yaz veya kategori seç.',
    allLabel: 'Tümü',
    /** [CMS] Arama sonucu boşken gösterilecek metin; içerik ekibinden bekleniyor. */
    emptyText: 'Aradığın hizmeti bulamadık. Kategori seçerek listeye göz at.',
  },
};

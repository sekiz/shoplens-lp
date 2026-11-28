/**
 * Marka varlığı ve arama/AI motoru ayarları.
 * Köşeli parantezli alanlar ürün ekibinden/hukuktan bekleniyor.
 */
export const organization = {
  name: 'ShopiLens',
  /** [Ticari unvan: hukuk ekibinden] — null ise yapısal veriye yazılmaz */
  legalName: null as string | null,
  /** Tüm kanallarda aynı kullanılacak kanonik tanım (GEO için tutarlılık önemli). */
  description:
    'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.',
  logoPath: '/brand/shopilens-logo.png',
  /** Resmî sosyal profiller ve dizin kayıtları (LinkedIn, X, Instagram, YouTube, Wikidata…) */
  sameAs: [] as string[],
  /** [Destek e-postası / telefonu: ürün ekibinden] */
  contactEmail: null as string | null,
};

export const defaultOgImage = '/og/varsayilan.jpg';

/**
 * AI tarayıcı politikası.
 * - search: AI arama/yanıt motorlarının siteyi okuyup alıntılaması (GEO için açık olmalı)
 * - training: içeriğin model eğitiminde kullanılması (marka/hukuk kararı)
 */
export const aiCrawlerPolicy = {
  search: true,
  training: true,
};

/** AI yanıt motorlarının (atıf yapan arama) botları */
export const aiSearchBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
  'DuckAssistBot',
];

/** Model eğitimi için veri toplayan botlar */
export const aiTrainingBots = [
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
];

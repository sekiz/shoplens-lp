import type { Seo } from '../types';

/**
 * Entegrasyon dizini verisi.
 * Kaynak: ShopiLens panelindeki "Yeni bağlantı" sağlayıcı listesi (28.11.2026 ekran görüntüleri).
 * Paneldeki "Deneysel" etiketi sitede gösterilmez (ürün sahibi kararı).
 * status 'soon' olanlar yol haritası önerisidir; ürün ekibi teyit etmeli.
 * Logolar: src/assets/logos/providers/{logo ?? slug}.svg — dosya yoksa baş harfli kutu gösterilir.
 */
export interface IntegrationCategory {
  slug: 'pazaryeri' | 'odeme' | 'e-fatura' | 'kargo' | 'erp' | 'yapay-zeka';
  label: string;
  /** Tekil ad: "… bağlantısı" cümlelerinde kullanılır */
  noun: string;
  summary: string;
}

export const integrationCategories: IntegrationCategory[] = [
  { slug: 'pazaryeri', label: 'Pazaryerleri', noun: 'pazaryeri', summary: 'Trendyol, Hepsiburada ve Etsy mağazanı bağla; siparişin hangi kanaldan geldiğini tek panelde gör.' },
  { slug: 'odeme', label: 'Ödeme', noun: 'ödeme', summary: 'Yerli banka sanal POS’larını ve ödeme kuruluşlarını dört adımda mağazana bağla.' },
  { slug: 'e-fatura', label: 'E-fatura ve muhasebe', noun: 'fatura', summary: 'Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam ile fatura adımını siparişte takip et.' },
  { slug: 'kargo', label: 'Kargo', noun: 'kargo', summary: 'Kargo sağlayıcı bağlantıları hazırlanıyor; bugün gönderi adımlarını sipariş kaydında takip edersin.' },
  { slug: 'erp', label: 'ERP', noun: 'ERP', summary: 'DİA, Logo, Mikro ve Netsis bağlantıları hazırlanıyor; ön muhasebe için bugün Paraşüt’ü bağlarsın.' },
  { slug: 'yapay-zeka', label: 'Yapay zekâ', noun: 'yapay zekâ', summary: 'Google Gemini, OpenAI veya Wiro hesabını bağla; ürün görsellerini panelden üretip kontrol et.' },
];

type Kind =
  | 'Pazaryeri'
  | 'Banka sanal POS’u'
  | 'Banka sanal POS’u (NestPay)'
  | 'Ödeme hizmeti'
  | 'E-fatura'
  | 'Ön muhasebe'
  | 'ERP'
  | 'Kargo'
  | 'Görsel üretimi';

export interface Provider {
  slug: string;
  name: string;
  category: IntegrationCategory['slug'];
  kind: Kind;
  status: 'live' | 'soon';
  /** Logo dosya adı slug'dan farklıysa (ör. iki bağlantı aynı markayı kullanır) */
  logo?: string;
  /** Doğrulanmış işlemler; boşsa yazılmaz */
  operations: string[];
}

const p = (
  category: Provider['category'], kind: Kind, status: Provider['status'],
  list: (string | [name: string, slug: string, logo?: string])[],
): Provider[] =>
  list.map((item) => {
    const [name, slug, logo] = typeof item === 'string' ? [item, slugify(item)] : item;
    return { slug, name, category, kind, status, ...(logo ? { logo } : {}), operations: [] };
  });

function slugify(s: string) {
  return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const providers: Provider[] = [
  // Pazaryeri
  { slug: 'trendyol', name: 'Trendyol', category: 'pazaryeri', kind: 'Pazaryeri', status: 'live', operations: ['Paket durumu takibi'] },
  ...p('pazaryeri', 'Pazaryeri', 'live', ['Hepsiburada', 'Etsy']),
  ...p('pazaryeri', 'Pazaryeri', 'soon', [['n11', 'n11'], 'Amazon', ['Çiçeksepeti', 'ciceksepeti'], 'Pazarama']),

  // Ödeme — banka sanal POS'ları
  ...p('odeme', 'Banka sanal POS’u', 'live', [
    'Akbank', 'Albaraka Türk', 'Alternatif Bank', 'Anadolubank', 'Denizbank', 'Garanti BBVA', 'Halkbank', 'ING Bank',
    ['İş Bankası', 'is-bankasi'], 'Kuveyt Türk', 'QNB Finansbank', ['Şekerbank', 'sekerbank'],
    ['Türk Ekonomi Bankası (TEB)', 'teb'], 'Türkiye Finans', ['Vakıfbank', 'vakifbank'], ['Yapı Kredi', 'yapi-kredi'], ['Ziraat Bankası', 'ziraat-bankasi'],
  ]),
  ...p('odeme', 'Banka sanal POS’u (NestPay)', 'live', [
    ['Akbank (NestPay)', 'akbank-nestpay', 'akbank'], ['QNB Finansbank (NestPay)', 'qnb-finansbank-nestpay', 'qnb-finansbank'],
  ]),
  // Ödeme — ödeme hizmetleri
  ...p('odeme', 'Ödeme hizmeti', 'live', [
    'Ahlpay', 'Cardplus', 'Hepsipay', ['iPara', 'ipara'], ['IQmoney', 'iqmoney'], 'iyzico', 'Lidio', 'Moka', ['ParamPos', 'parampos', 'param'],
    'Paratika', 'Parolapara', ['PayBull', 'paybull'], ['Payten MSU', 'payten-msu', 'payten'], ['PayTR', 'paytr'], ['PayU', 'payu'],
    ['QNBpay', 'qnbpay'], 'Tami', 'Tosla', ['VakıfPayS', 'vakifpays', 'vakifbank'], 'Vepara', ['ZiraatPay', 'ziraatpay'],
  ]),

  // E-fatura ve muhasebe
  ...p('e-fatura', 'E-fatura', 'live', [
    ['Hepsiburada e-Faturam', 'hepsiburada-e-faturam', 'hepsiburada'], ['Trendyol E-Faturam', 'trendyol-e-faturam', 'trendyol'],
  ]),
  ...p('e-fatura', 'Ön muhasebe', 'live', [['Paraşüt', 'parasut'], ['Paraşüt (muhasebe ve stok)', 'parasut-muhasebe-stok', 'parasut']]),

  // ERP — yakında
  ...p('erp', 'ERP', 'soon', [['DİA', 'dia'], ['Logo', 'logo-yazilim'], 'Mikro', 'Netsis']),

  // Kargo — yakında
  ...p('kargo', 'Kargo', 'soon', [
    ['Yurtiçi Kargo', 'yurtici-kargo'], 'Aras Kargo', ['MNG Kargo', 'mng-kargo'], ['PTT Kargo', 'ptt'], ['Sürat Kargo', 'surat-kargo'], ['HepsiJET', 'hepsijet'],
  ]),

  // Yapay zekâ
  ...p('yapay-zeka', 'Görsel üretimi', 'live', [
    ['Google Gemini Görsel', 'google-gemini'], ['OpenAI Görsel Üretimi', 'openai'], ['Wiro', 'wiro'],
  ]),
];

export const liveProviders = providers.filter((x) => x.status === 'live');
export const providerPath = (x: Pick<Provider, 'category' | 'slug'>) => `/tr/entegrasyonlar/${x.category}/${x.slug}/`;
export const categoryPath = (slug: IntegrationCategory['slug']) => `/tr/entegrasyonlar/${slug}/`;
export const categoryOf = (x: Provider) => integrationCategories.find((c) => c.slug === x.category)!;

/** Kartta ve detay sayfasında görünen tek cümlelik açıklama. Yalnız doğrulanmış kapsam yazılır. */
export function providerBlurb(x: Provider): string {
  if (x.operations.length && x.slug === 'trendyol') return 'Paket durumlarını ShopiLens panelinden takip et.';
  switch (x.kind) {
    case 'Pazaryeri': return `${x.name} mağazanı ShopiLens’e bağla, siparişin geldiği kanalı aynı ekranda gör.`;
    case 'Banka sanal POS’u': return `${x.name} sanal POS’unu ShopiLens mağazana bağla.`;
    case 'Banka sanal POS’u (NestPay)': return `${x.name.replace(' (NestPay)', '')} sanal POS’unu NestPay altyapısıyla ShopiLens mağazana bağla.`;
    case 'Ödeme hizmeti': return `${x.name} hesabını ShopiLens mağazana bağla, ödeme adımını mağazanda kullan.`;
    case 'E-fatura': return `${x.name} hesabını bağla, fatura adımını siparişte takip et.`;
    case 'Ön muhasebe': return `${x.name} hesabını ShopiLens’e bağla.`;
    case 'ERP': return `${x.name} bağlantısı hazırlanıyor.`;
    case 'Kargo': return `${x.name} bağlantısı hazırlanıyor.`;
    case 'Görsel üretimi': return `${x.name} hesabını bağla, ürün görsellerin için yapay zekâ ile görsel üret.`;
  }
}

/** Bağlantı sihirbazı — paneldeki "Yeni bağlantı" adımları */
export const connectSteps = [
  { title: 'Sağlayıcını seç', body: 'Panelde Entegrasyonlar bölümünden yeni bağlantı başlat ve çalıştığın hizmeti listeden seç.' },
  { title: 'Kimlik bilgilerini gir', body: 'Sağlayıcı hesabından aldığın kimlik veya API bilgilerini bağlantı ekranına gir.' },
  { title: 'Bağlantıyı test et', body: 'Canlıya almadan önce bağlantının sorunsuz yanıt verdiğini test adımıyla doğrula.' },
  { title: 'Etkinleştir ve senkronu başlat', body: 'Bağlantıyı etkinleştir, ilk senkronu çalıştır ve durumunu Entegrasyonlar ekranından izle.' },
];

export const integrationsDirectory = {
  path: '/tr/entegrasyonlar/',
  seo: {
    title: 'E-ticaret entegrasyonları: pazaryeri ve ödeme | ShopiLens',
    description:
      'Trendyol, Hepsiburada, banka sanal POS’ları, e-fatura ve yapay zekâ bağlantılarının canlı kapsamını incele. Dört adımda bağla, tek ekrandan izle.',
  } satisfies Seo,
  eyebrow: 'Entegrasyonlar',
  h1: 'Hangi entegrasyon ne yapıyor, bağlamadan önce gör.',
  intro:
    'ShopiLens entegrasyon dizininde yayındaki bağlantıları ve hazırlananları açıkça ayırırız. Pazaryeri, banka sanal POS’u, ödeme hizmeti, e-fatura ve yapay zekâ sağlayıcını seç; desteklenen kapsamı incele.',
  search: {
    title: 'Bağlantını ara',
    hint: 'Hizmet adını yaz veya kategori seç; yayında olanları ve hazırlananları ayrı gör.',
    placeholder: 'Sağlayıcı ara: banka, pazaryeri, ödeme hizmeti…',
    allLabel: 'Tümü',
    emptyTitle: 'Aradığın hizmeti listede bulamadık.',
    emptyText: 'Yazımı kontrol et veya kategori seçerek listeye göz at. Çalıştığın hizmet henüz listede yoksa demo görüşmesinde bize söyle.',
    resultLabel: (n: number) => `${n} bağlantı`,
  },
  liveLabel: 'Yayında',
  soonLabel: 'Yakında',
  soonNote: 'Hazırlanan bağlantılar',
  steps: {
    title: 'Her bağlantı aynı dört adımda kurulur.',
    intro: 'Her sağlayıcıda aynı şeffaf akışı izlersin: seç, kimlik bilgilerini gir, bağlantıyı test et, etkinleştir ve ilk senkronu başlat.',
  },
  monitor: {
    title: 'Bağlantı durumunu ve son senkronu tek ekranda izle.',
    body: 'Entegrasyonlar ekranı, hangi bağlantının etkin olduğunu, son senkron saatini ve dikkat isteyen bağlantıları bir arada gösterir. Sorun çıktığında sürpriz yaşamadan müdahale edersin.',
    stats: [
      { label: 'Aktif', value: '4' },
      { label: 'Son senkron', value: '11.12' },
      { label: 'Hatalı', value: '0' },
      { label: 'Dikkat', value: '1' },
    ],
    sampleLabel: 'Örnek mağaza verileri',
    rows: [
      { name: 'Trendyol', kind: 'Pazaryeri', state: 'Aktif' },
      { name: 'iyzico', kind: 'Ödeme', state: 'Aktif' },
      { name: 'Paraşüt', kind: 'Ön muhasebe', state: 'Dikkat' },
    ],
  },
  missing: {
    title: 'Çalıştığın sağlayıcı listede yok mu?',
    body: 'Yayında olanlar ve hazırlananlar dizinde açıkça işaretlenir. Kullandığın pazaryerini, bankayı, kargo veya ERP yazılımını demo görüşmesinde paylaş; mevcut seçenekleri birlikte netleştirelim.',
  },
  faq: [
    {
      q: 'ShopiLens hangi pazaryerleriyle bağlantı kurar?',
      a: 'ShopiLens’te Trendyol, Hepsiburada ve Etsy bağlantıları yayındadır; n11, Amazon, Çiçeksepeti ve Pazarama hazırlanıyor. Her bağlantının desteklediği işlemler ve aktarım yönü sağlayıcı sayfasında açıkça yazar.',
    },
    {
      q: 'ShopiLens’te hangi banka sanal POS’larını ve ödeme hizmetlerini kullanabilirim?',
      a: 'ShopiLens entegrasyon dizininde Akbank, Garanti BBVA, İş Bankası, Yapı Kredi, Ziraat Bankası ve QNB Finansbank dahil yerli banka sanal POS’ları ile iyzico, PayTR, PayU ve ParamPos gibi ödeme hizmetleri yayındadır. Güncel listenin tamamını yukarıdaki dizinde filtreleyebilirsin.',
    },
    {
      q: 'E-fatura, ön muhasebe ve kargo bağlantılarının durumu nedir?',
      a: 'E-fatura ve ön muhasebede Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam yayındadır. Kargo ve ERP sağlayıcı bağlantıları hazırlanıyor; bugün sipariş kaydı içinde gönderi adımlarını takip eder, satış kayıtlarını dışa aktarabilirsin.',
    },
    {
      q: 'ShopiLens’te bir entegrasyon nasıl kurulur ve nasıl izlenir?',
      a: 'Panelde dört adımlı akışı izlersin: sağlayıcıyı seç, kimlik bilgilerini gir, bağlantıyı test et, etkinleştir ve ilk senkronu başlat. Kurulumdan sonra etkin bağlantıları, son senkronu ve dikkat isteyen kayıtları Entegrasyonlar ekranında izlersin.',
    },
    {
      q: 'Kullandığım sağlayıcı listede yoksa ne yapmalıyım?',
      a: 'Demo görüşmesinde kullandığın pazaryeri, banka, kargo veya muhasebe hizmetini paylaş. ShopiLens’e yeni bağlantılar ekleniyor; hazırlanan bağlantılar dizinde “Yakında” etiketiyle görünür.',
    },
  ],
};

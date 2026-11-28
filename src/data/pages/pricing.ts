import type { Seo } from '../types';

/**
 * Fiyatlar sayfası.
 *
 * DİKKAT — ÖNERİ FİYATLAR: Paket adları, paket içerikleri ve bedeller ürün sahibinin talimatıyla
 * hazırlanmış önerilerdir (rakip referansı ve hesap: docs/icerik/fiyat-onerisi.md).
 * Ticari ekip onaylayana kadar `published: false` kalır; sayfa sitede görünür ama arama motorlarına kapalıdır.
 * Onaydan sonra `published: true` yap.
 *
 * Kurallar: üstü çizili "liste fiyatı", geri sayım, "en çok tercih edilen" gibi kanıtsız ifadeler kullanılmaz.
 * Sayfada rakip adı geçmez. Paket içerikleri yalnız doğrulanmış yeteneklerden oluşur; sayısal limit yazılmaz.
 */
export const pricingPublished = false;

const nf = new Intl.NumberFormat('tr-TR');
export const tl = (n: number) => `₺${nf.format(n)}`;

export interface Plan {
  id: 'vitrin' | 'carsi' | 'pasaj' | 'ozel';
  name: string;
  tagline: string;
  /** Yıllık ödemede aylık karşılık (₺, KDV hariç). null: görüşmeyle belirlenir. */
  monthly: number | null;
  /** "…'den başlayan" gösterimi için alt sınır */
  from?: number;
  recommended?: boolean;
  inheritsLabel?: string;
  highlights: string[];
}

export const plans: Plan[] = [
  {
    id: 'vitrin',
    name: 'Vitrin',
    tagline: 'Kendi mağazanı açmak için.',
    monthly: 3190,
    highlights: [
      'Hazır temalarla e-ticaret sitesi',
      'Ürün, varyant ve kategori yönetimi',
      'Excel ve CSV ile ürün aktarımı',
      'Sipariş ve stok takibi',
      'Ödeme, kargo ve e-fatura bağlantıları',
      'SEO alanları, site haritası ve yapısal veri',
    ],
  },
  {
    id: 'carsi',
    name: 'Çarşı',
    tagline: 'Mağazanın yanında pazaryerlerinde de satmak için.',
    monthly: 4790,
    recommended: true,
    inheritsLabel: 'Vitrin paketine ek:',
    highlights: [
      'Pazaryeri bağlantıları: Trendyol, Hepsiburada, Etsy',
      'Siparişin geldiği kanalı aynı ekranda görme',
      'Satış ve finans özetleri',
      'Sipariş kayıtlarını dışa aktarma',
      'Google Tag Manager desteği',
    ],
  },
  {
    id: 'pasaj',
    name: 'Pasaj',
    tagline: 'Temasını markasına göre geliştirmek isteyenler için.',
    monthly: 7890,
    inheritsLabel: 'Çarşı paketine ek:',
    highlights: [
      'MCP ve CLI ile özel tema geliştirme',
      'Geliştirme kopyasında çalışma',
      'Değişikliği gerçek ürünlerle önizleme',
      'Tema SEO denetimi',
      'Ajansınla ayrı yayın onayı',
    ],
  },
  {
    id: 'ozel',
    name: 'Özel',
    tagline: 'Kapsamı birlikte belirlediğimiz kurulumlar için.',
    monthly: null,
    from: 27500,
    inheritsLabel: 'Pasaj paketine ek:',
    highlights: [
      'Mağaza taşıma için geçiş görüşmesi ve plan',
      'Ürün dosyan ve kanalların üzerinden kapsam çalışması',
      'İhtiyacına göre paket içeriği',
    ],
  },
];

type Cell = boolean | string;
export interface CompareGroup {
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  /** Sütun sırası: vitrin, çarşı, pasaj, özel */
  rows: { label: string; cells: [Cell, Cell, Cell, Cell] }[];
}

const all: [Cell, Cell, Cell, Cell] = [true, true, true, true];
const fromCarsi: [Cell, Cell, Cell, Cell] = [false, true, true, true];
const fromPasaj: [Cell, Cell, Cell, Cell] = [false, false, true, true];

/** Linnworks düzeni: yetenek grupları ve hangi pakette olduğu */
export const compare: CompareGroup[] = [
  {
    title: 'Mağaza ve tema',
    body: 'Hazır bir temayla mağazanı aç, ana sayfanı bölüm ve bloklarla düzenle, yayından önce gerçek ürünlerinle önizle.',
    href: '/tr/platform/e-ticaret-sitesi/',
    linkLabel: 'E-ticaret sitesi kurmayı incele',
    rows: [
      { label: 'Hazır temalar', cells: all },
      { label: 'Bölüm ve bloklarla ana sayfa düzeni', cells: all },
      { label: 'Yayından önce gerçek ürünlerle önizleme', cells: all },
    ],
  },
  {
    title: 'Katalog ve aktarım',
    body: 'Ürünlerini CSV veya XLSX dosyasından önizleyerek aktar. Yeni ürünler pasif eklenir, yayına almak ayrı adımdır.',
    href: '/tr/platform/urun-aktarimi/',
    linkLabel: 'Ürün aktarımını incele',
    rows: [
      { label: 'Ürün, varyant ve kategori yönetimi', cells: all },
      { label: 'Excel ve CSV ile aktarım, önizleme ve alan eşleştirme', cells: all },
      { label: 'Eksik açıklama, özellik ve görselleri görme', cells: all },
    ],
  },
  {
    title: 'Sipariş ve stok',
    body: 'Siparişi aç, ürünlerini ve stok durumunu gör, ekibin için iç not bırak. Fatura ve gönderi adımlarını aynı kayıtta takip et.',
    href: '/tr/platform/siparis-stok/',
    linkLabel: 'Sipariş yönetimini incele',
    rows: [
      { label: 'Sipariş detayı ve iç notlar', cells: all },
      { label: 'Stok kaydı ve stok düzeltme', cells: all },
      { label: 'Fatura ve gönderi adımlarını takip', cells: all },
    ],
  },
  {
    title: 'Entegrasyonlar',
    body: 'Kullandığın hizmetleri entegrasyon dizininde bul. Her bağlantının desteklediği işlemler sağlayıcı sayfasında yazar.',
    href: '/tr/entegrasyonlar/',
    linkLabel: 'Entegrasyon dizinine git',
    rows: [
      { label: 'Ödeme, kargo ve e-fatura bağlantıları', cells: all },
      { label: 'Pazaryeri bağlantıları (Trendyol, Hepsiburada, Etsy)', cells: fromCarsi },
      { label: 'Siparişin geldiği kanalı görme', cells: fromCarsi },
    ],
  },
  {
    title: 'Raporlar ve SEO',
    body: 'Satış ve finans özetlerini incele, siparişlerini dışa aktar. Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
    href: '/tr/platform/seo/',
    linkLabel: 'SEO araçlarını incele',
    rows: [
      { label: 'Ürün başlığı ve açıklaması için SEO alanları', cells: all },
      { label: 'Site haritası, canonical ve yapısal veri', cells: all },
      { label: 'Satış özeti', cells: all },
      { label: 'Finans özeti ve sipariş dışa aktarma', cells: fromCarsi },
      { label: 'Google Tag Manager desteği', cells: fromCarsi },
    ],
  },
  {
    title: 'Tema geliştirme',
    body: 'Ajansın veya geliştiricin MCP ve CLI ile geliştirme kopyasında çalışır. Yayınlama ayrı bir onay gerektirir.',
    href: '/tr/temalar/ozel-tema/',
    linkLabel: 'Tema geliştirmeyi incele',
    rows: [
      { label: 'MCP ve CLI ile özel tema', cells: fromPasaj },
      { label: 'Geliştirme kopyası ve gerçek ürünlerle önizleme', cells: fromPasaj },
      { label: 'Tema SEO denetimi', cells: fromPasaj },
      { label: 'Mağaza taşıma için geçiş planı', cells: [false, false, false, true] },
    ],
  },
];

export const pricing = {
  path: '/tr/fiyatlar/',
  seo: {
    title: 'ShopiLens fiyatları ve e-ticaret paketleri | ShopiLens',
    description:
      'ShopiLens e-ticaret paketlerini ve fiyatlarını karşılaştır: Vitrin, Çarşı, Pasaj ve Özel. Mağazan için gereken paketi seç, demo talep et.',
  } satisfies Seo,
  eyebrow: 'Fiyatlar',
  h1: 'Mağazana göre paket, baştan belli fiyat.',
  intro:
    'ShopiLens paketleri mağazanın bugünkü işine göre ayrılır: kendi siten, pazaryerlerin ve temanı ne kadar özelleştirmek istediğin. Hangisinin sana uyduğunu demo görüşmesinde birlikte netleştiririz.',
  principles: [
    { title: 'Aylık sabit bedel', body: 'Paket fiyatı satışına göre değişmez; ShopiLens satışlarından yüzde almaz.' },
    { title: 'İhtiyacın kadar', body: 'Özel tema veya pazaryeri gerekmiyorsa onları içermeyen paketle başlarsın.' },
    { title: 'Önce görüşme', body: 'Paketini, ürün dosyan ve kanalların üzerinden demo görüşmesinde seçersin.' },
  ],
  plansTitle: 'Paketler',
  period: '/ay',
  yearlyNote: (yearly: string) => `Yıllık ödemede ${yearly}`,
  fromLabel: 'Başlangıç fiyatıdır; kapsam görüşmede belirlenir.',
  vatNote: 'Fiyatlar yıllık ödemede aylık karşılıktır ve KDV hariçtir.',
  recommendedLabel: 'Önerilen',
  planCta: 'Demo talep et',
  customCta: 'Kapsamı görüşelim',
  compareTitle: 'Hangi pakette ne var?',
  compareIntro: 'Yetenekler altı grupta. Her grubun ayrıntısı kendi sayfasında.',
  included: 'Var',
  notIncluded: 'Yok',
  notesTitle: 'Bilmen gerekenler',
  notes: [
    'Ödeme, kargo ve fatura hizmetlerinin kendi ücretleri ilgili sağlayıcıya aittir; paket fiyatına dahil değildir.',
    'Bir bağlantıda kullanılabilen işlemler sağlayıcıya göre değişir. Kapsamı sağlayıcı sayfasından incele.',
    'Özel tema geliştirme işini ajansın veya geliştiricin yapar; ajans hizmet bedeli paket fiyatının dışındadır.',
  ],
  faq: [
    {
      q: 'ShopiLens fiyatlarına KDV dahil mi?',
      a: 'Hayır. ShopiLens paket fiyatları KDV hariç gösterilir ve yıllık ödemede aylık karşılığı ifade eder.',
    },
    {
      q: 'ShopiLens satışlarımdan komisyon alıyor mu?',
      a: 'Hayır. ShopiLens paketleri aylık sabit bedellidir. Ödeme, kargo ve fatura sağlayıcılarının kendi ücretleri ayrıca o sağlayıcılara ödenir.',
    },
    {
      q: 'Hangi ShopiLens paketi bana uygun?',
      a: 'Yalnız kendi sitende satıyorsan Vitrin, pazaryerlerinde de satıyorsan Çarşı, temanı ajansınla özelleştirmek istiyorsan Pasaj uygundur. Demo görüşmesinde ürün dosyan ve kanalların üzerinden birlikte seçeriz.',
    },
    {
      q: 'Mevcut mağazamı ShopiLens’e taşırken hangi paketi seçmeliyim?',
      a: 'Taşıma kapsamı geçiş görüşmesinde belirlenir: ürün dosyan, kullandığın kanallar ve korunması gereken kayıtlar. Görüşmeden sonra sana uyan paketi öneririz.',
    },
  ],
  closingTitle: 'Paketini kendi ürünlerinle seçelim.',
  /** Ticari ekibin onaylaması gerekenler (ziyaretçiye gösterilmez) */
  openItems: [
    'Paket adları, paket içerikleri ve bedeller (öneri) — ticari ekip onayı',
    'KDV hariç gösterim ve yıllık ödeme koşulu — ticari ve mali onay',
    '"Satışlardan yüzde alınmaz" ilkesi — ticari ekip onayı',
    'Aylık ödeme seçeneği, paket değiştirme ve iptal koşulları — ticari ekip',
    'Paket limitleri (ürün, kullanıcı, kanal) — ürün ve ticari ekip',
  ],
};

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
    tagline: 'Kendi vitrinini kurup önizlemeli katalog aktarımıyla güvenle satışa başlamak için.',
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
    tagline: 'Kendi sitenin yanında Trendyol, Hepsiburada ve Etsy kanallarını tek yerden yönetmek için.',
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
    tagline: 'Hazır şablonların ötesine geçip MCP ve CLI ile markana özel tema geliştirmek için.',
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
    tagline: 'Planlı mağaza taşıma, katalog geçişi ve sana özel kurulum kapsamı için.',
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
    body: 'Rust tabanlı tema motoruyla çalışan hazır temalarla vitrinini aç. Ana sayfanı bölüm ve bloklarla düzenle, yayından önce gerçek ürünlerinle önizle.',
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
    body: 'Canlı mağazanı bozmadan toplu aktarım yap. CSV veya XLSX dosyanı önizle, sütunları eşleştir ve hatalı satırları yazmadan önce gör; yeni ürünler pasif eklenir.',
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
    body: 'Sipariş geldiğinde ürünlerini, stok durumunu ve ekibin için bıraktığın iç notları aynı kayıtta gör. Fatura ve gönderi adımlarını tahmine bırakmadan takip et.',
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
    body: 'Banka sanal POS’ları, ödeme hizmetleri, e-fatura ve pazaryeri bağlantılarını tek dizinde incele. Her sağlayıcının desteklediği işlemler ve aktarım yönü sayfasında açıkça yazar.',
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
    body: 'Satış ve finans özetleriyle performansını izle, sipariş kayıtlarını dışa aktar. Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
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
    body: 'Ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyasında çalışır. Değişiklikleri gerçek ürünlerinle önizlersin; canlı mağazaya yayınlama ayrı onay gerektirir.',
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
      'Vitrin, Çarşı, Pasaj ve Özel e-ticaret paketlerini karşılaştır. Sabit bedelli planlar, önizlemeli aktarım ve MCP ile özel tema. Demo talep et.',
  } satisfies Seo,
  eyebrow: 'Paketler ve fiyatlar',
  h1: ['Mağazana göre', 'bir paket.'],
  intro:
    'Satış komisyonu olmayan sabit paketler ve açık entegrasyon kapsamı. İlk vitrininden çok kanallı satışa ve MCP destekli özel tema geliştirmeye kadar ihtiyacın olan paketi seç.',
  heroAlt: 'Turuncu akrilik çerçeveli bir kadın giyim vitrininde bordo saten elbise, lacivert blazer ve pilili etek.',
  viewPlans: 'Paketleri incele',
  viewFeatures: 'Özellikleri karşılaştır',
  plansTitle: 'Paketini seç.',
  displayLabel: 'Fiyat gösterimi',
  monthlyView: 'Aylık karşılık',
  yearlyView: 'Yıllık toplam',
  period: '/ ay',
  yearPeriod: '/ yıl',
  yearlyNote: (amount: string) => `Yıllık toplam ${amount}`,
  monthlyNote: (amount: string) => `Aylık karşılığı ${amount}`,
  fromLabel: 'Başlangıç fiyatı',
  vatNote: 'Yıllık ödeme üzerinden hesaplanır. Fiyatlara KDV eklenir.',
  baseFeatures: 'Pakete dahil',
  faqTitle: 'Sık sorulan sorular',
  recommendedLabel: 'Önerilen',
  planCta: 'Demo talep et',
  customCta: 'Kapsamı görüşelim',
  compareTitle: 'Hangi pakette ne var?',
  compareIntro: 'Her başlığı aç, hangi yeteneğin hangi pakette yer aldığını sürprizsiz ve yan yana karşılaştır.',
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
      a: 'Hayır, ShopiLens paket fiyatları KDV hariç gösterilir. Ekrandaki tutarlar yıllık ödemedeki aylık karşılığı ifade eder.',
    },
    {
      q: 'ShopiLens satışlarımdan komisyon alıyor mu?',
      a: 'Hayır, ShopiLens satışlarından komisyon almaz; paketler sabit bedellidir. Banka sanal POS’ları, ödeme hizmetleri, kargo ve e-fatura sağlayıcılarının kendi ücretleri doğrudan ilgili sağlayıcıya ödenir.',
    },
    {
      q: 'Hangi ShopiLens paketi bana uygun?',
      a: 'Yalnız kendi sitende satıyorsan Vitrin, pazaryerlerini (Trendyol, Hepsiburada, Etsy) ve finans raporlarını eklemek istiyorsan Çarşı, MCP ve CLI ile markana özel tema geliştirmek istiyorsan Pasaj uygundur. Demo görüşmesinde ürün dosyan ve kanalların üzerinden birlikte netleştiririz.',
    },
    {
      q: 'Mevcut mağazamı ShopiLens’e taşırken hangi paketi seçmeliyim?',
      a: 'Mevcut mağazanı taşırken kapsamı geçiş görüşmesinde belirleriz. Ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları birlikte inceler; planlı geçiş gerekiyorsa Özel paketi, değilse ihtiyacına uyan paketi öneririz.',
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

import type { Cta, EditorNote, Seo } from '../types';
import { links } from '../links';

export interface HomeFeature {
  id: string;
  /** Bölümü açan alıntı (ör. ajansa verilen istek). */
  quote?: string;
  title: string;
  body: string;
  cta: Cta;
  /** Demo/örnek kayıt etiketi */
  sampleLabel?: string;
  editorNote?: EditorNote;
}

export const home = {
  path: '/tr/',
  seo: {
    title: 'ShopiLens | E-ticaret sitesi ve pazaryeri entegrasyonları',
    description:
      'Kendi e-ticaret siteni kur. Ürünlerini Excel’den aktar, pazaryeri, kargo ve fatura bağlantılarını ShopiLens ile yönet. Temaları ve örnek mağazayı keşfet.',
  } satisfies Seo,

  hero: {
    eyebrow: 'E-ticaret platformu',
    title: 'Vitrin senin. Arkasında ShopiLens.',
    /** Tasarımda iki farklı boyutta satır */
    titleLine1: 'Vitrin senin.',
    titleLine2: 'Arkasında ShopiLens.',
    intro:
      'Kendi e-ticaret siteni kur, ürünlerini mağazanda ve pazaryerlerinde sat. Siparişten faturaya ve kargoya kadar işini ShopiLens ile yönet.',
    secondaryCta: {
      label: 'Örnek mağazayı gez',
      href: links.demoStore,
      fallback: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    } satisfies Cta,
  },

  features: [
    {
      id: 'tema',
      title: 'Mağazan senin tarzınla açılsın.',
      body: 'Bir tema seç, koleksiyonlarını yerleştir, ürün sayfanı önizle. Müşterin mağazana girdiğinde senin markanı görsün.',
      cta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    },
    {
      id: 'aktarim',
      title: 'Ürünlerin Excel’de mi? Oradan başla.',
      body: 'CSV veya XLSX dosyanı önizle. Hangi ürünlerin ekleneceğini, hangi kayıtların güncelleneceğini ve hangi satırların düzeltilmesi gerektiğini gör.',
      cta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    },
    {
      id: 'seo',
      title: 'Aramadan ürün sayfasına.',
      body: 'Ürün başlıklarını ve açıklamalarını düzenle. Tema denetiminde eksik başlıkları, görsel açıklamalarını ve bağlantı adlarını gör.',
      cta: { label: 'SEO araçlarını incele', href: '/tr/platform/seo/' },
    },
    {
      id: 'rapor',
      title: 'Satışlarını birlikte oku.',
      body: 'Satış ve finans özetini incele, ayrıntılı çalışma için siparişlerini dışa aktar.',
      cta: { label: 'Raporları keşfet', href: '/tr/platform/raporlar/' },
    },
    {
      id: 'rust',
      title: 'Vitrinin arkasında Rust var.',
      body: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur.',
      cta: { label: 'Tema motorunu incele', href: links.themeEngineGuide },
    },
  ] as HomeFeature[],

  /** Tasarım: "Nerede satış yapıyorsun?" */
  channels: {
    title: 'Nerede satış yapıyorsun?',
    intro: 'Kullandığın kanalı seç, bağlantı kapsamını incele.',
    allLink: { label: 'Tüm entegrasyonlar', href: '/tr/entegrasyonlar/' } satisfies Cta,
    linkLabel: 'Bağlantıyı incele',
    /**
     * Kanal adları tasarımdan. Desteklenen sağlayıcı listesi ürün ekibinden teyit edilmeden yayına alınmaz.
     * logo: markanın resmî basın kitinden alınan SVG yolu (yoksa ad yazıyla gösterilir).
     */
    items: [
      { name: 'Trendyol', logo: null as string | null, summary: 'Paket durumlarını ShopiLens panelinden takip et.', href: '/tr/entegrasyonlar/pazaryeri/' },
      { name: 'Hepsiburada', logo: null as string | null, summary: '[Bağlantı kapsamı: ürün ekibinden]', href: '/tr/entegrasyonlar/pazaryeri/' },
      { name: 'Etsy', logo: null as string | null, summary: '[Bağlantı kapsamı: ürün ekibinden]', href: '/tr/entegrasyonlar/pazaryeri/' },
      { name: 'Shopify', logo: null as string | null, summary: '[Bağlantı kapsamı: ürün ekibinden]', href: '/tr/entegrasyonlar/' },
    ],
    editorNote:
      'Logolar markaların resmî kitlerinden ve kullanım koşullarına uygun alınmalı. Shopify ve Etsy için bağlantının yönü (kanal mı, taşıma kaynağı mı) teyit edilmeli.',
  },

  /** Tasarım: koyu sipariş yönetimi bölümü */
  orders: {
    eyebrow: 'Sipariş yönetimi',
    title: ['Sipariş geldi.', 'Sırada ne var?'],
    body: 'Hazırlıktan kargoya, siparişin hangi aşamada olduğunu gör.',
    cta: { label: 'Sipariş yönetimini incele', href: '/tr/platform/siparis-stok/' } satisfies Cta,
    sample: {
      store: 'ATKI',
      label: 'Örnek sipariş',
      number: '#1048',
      product: { name: 'Yün palto', variant: 'Kahve · M beden', price: '₺3.250' },
      steps: [
        { time: '10.24', label: 'Sipariş alındı' },
        { time: '10.41', label: 'Paket hazırlanıyor' },
        { time: '11.12', label: 'Kargoya teslim edildi', current: true },
      ],
    },
  },

  /** Tasarım: Temalar ve MCP */
  themes: {
    eyebrow: 'Temalar ve MCP',
    title: 'Yeni koleksiyonun vitrinde.',
    body: 'Temanı MCP ile geliştir. Değişiklikleri kendi ürünlerinle önizle, hazır olduğunda yayınla.',
    cta: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' } satisfies Cta,
    sample: {
      store: 'ATKI',
      /** Kurgusal alan adı — gerçek bir siteye ait olmadığı teyit edilmeli */
      domain: 'atki.com.tr',
      nav: 'Koleksiyon',
      heroTitle: 'Kış koleksiyonu',
      prompt: 'Kış koleksiyonunu öne çıkar.',
      status: 'Önizleme hazır',
    },
  },

  closing: {
    title: 'Sıradaki vitrin senin.',
    body: 'İlk mağazanı açıyor ya da mevcut operasyonunu taşıyor olabilirsin. ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden değerlendirelim.',
    secondaryCta: { label: 'Geçişi görüş', href: '/tr/magaza-tasima/' } satisfies Cta,
  },

  faq: [
    {
      q: 'Ürünlerimi Excel’den taşıyabilir miyim?',
      a: 'Evet. CSV veya XLSX dosyanı önizleyebilir, alanları eşleştirebilir ve onayından sonra aktarabilirsin. Yeni ürünlerin yayına alınması ayrı bir adımdır.',
    },
    {
      q: 'Kullandığım pazaryeriyle hangi işlemleri yapabilirim?',
      a: 'Entegrasyon dizininde sağlayıcını seç. İlgili sayfada desteklenen işlemleri ve aktarım yönünü görebilirsin.',
    },
    {
      q: 'Kendi temamı geliştirebilir miyim?',
      a: 'Evet. Hazır projeden veya boş şablondan başlayabilir, MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışabilirsin.',
    },
    {
      q: 'Mağazamı taşımadan önce kapsamı öğrenebilir miyim?',
      a: 'Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları ele alabiliriz.',
    },
  ],
};

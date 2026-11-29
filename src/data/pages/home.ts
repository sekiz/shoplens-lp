import type { Cta, Seo } from '../types';
import { coat, order, store, tl } from '../sample';

/**
 * Ana sayfa yayın metinleri — "Web Tasarım ve Frontend Devir Brief'i" §5.
 * Aktarım (05) ve SEO (06) bölümlerinin metinleri home-sections.ts içindedir.
 */
export const home = {
  path: '/tr/',
  seo: {
    title: 'E-ticaret sitesi ve pazaryeri platformu | ShopiLens',
    description:
      'Kendi e-ticaret siteni Rust tabanlı tema motoruyla kur, ürünlerini önizleyerek aktar, pazaryeri, ödeme ve e-fatura süreçlerini yönet. Demo talep et.',
  } satisfies Seo,

  /** 01 — Hero ve örnek panel */
  hero: {
    eyebrow: 'E-ticaret platformu',
    title: 'Vitrin senin. Arkasında ShopiLens.',
    titleLine1: 'Vitrin senin.',
    titleLine2: 'Arkasında ShopiLens.',
    intro:
      'Kendi vitrinini Rust tabanlı tema motoruyla kur, katalog ve tema değişikliklerini canlı mağazaya yazmadan önce önizle. Pazaryeri, ödeme ve e-fatura akışını açık kapsamla yönet.',
    panelCta: 'Örnek paneli keşfet',
    motionPause: 'Hareketi durdur',
    motionPlay: 'Hareketi başlat',
  },

  /** 02 — Satış kanalları. Yalnız ürün ekibinin doğruladığı sağlayıcılar listelenir. */
  channels: {
    title: 'Nerede satış yapıyorsun?',
    intro: 'Kendi sitenin yanında kullandığın pazaryerini seç; desteklenen işlemleri ve aktarım yönünü açıkça gör.',
    allLink: { label: 'Tüm entegrasyonlar', href: '/tr/entegrasyonlar/' } satisfies Cta,
    linkLabel: 'Bağlantıyı incele',
    items: [
      {
        slug: 'trendyol',
        name: 'Trendyol',
        summary: 'Trendyol mağazanı bağla, paket durumlarını ve siparişin geldiği kanalı ShopiLens panelinden takip et.',
      },
      // Kapsam cümleleri ürün ekibinden gelene kadar onaylı genel ifade kullanılır.
      {
        slug: 'hepsiburada',
        name: 'Hepsiburada',
        summary: 'Yerli pazaryeri erişimini kendi vitrininle buluştur; desteklenen işlemleri ve aktarım yönünü bağlantı sayfasında incele.',
      },
      {
        slug: 'etsy',
        name: 'Etsy',
        summary: 'El yapımı ve tasarım ürünlerini yurt dışı alıcılarla buluştur; desteklenen işlemleri ve aktarım yönünü bağlantı sayfasında incele.',
      },
    ],
    editorNote:
      'Hepsiburada ve Etsy kapsam cümleleri ürün ve entegrasyon ekibinden bekleniyor. Logolar Wikimedia Commons kaynaklı; markaların kullanım koşulları teyit edilmeli.',
  },

  /** 03 — Sipariş yönetimi */
  orders: {
    eyebrow: 'Sipariş yönetimi',
    title: ['Sipariş geldi.', 'Sırada ne var?'],
    body: 'Siparişin hangi kanaldan düştüğünü, stok durumunu, fatura ve gönderi adımlarını aynı kayıtta gör. Ekibin için iç not bırak, süreci tahmine bırakma.',
    cta: { label: 'Sipariş yönetimini incele', href: '/tr/platform/siparis-stok/' } satisfies Cta,
    sample: {
      store: store.name,
      label: 'Örnek sipariş',
      number: order.number,
      product: { name: coat.fullName, variant: coat.size, price: tl(coat.price), alt: coat.imageAlt },
      steps: order.steps,
    },
  },

  /** 04 — Temalar ve MCP */
  themes: {
    eyebrow: 'Temalar ve MCP',
    title: 'Yeni koleksiyonun vitrinde.',
    body: 'Hazır şablonların sınırına takılma. Temanı MCP ve CLI araçlarıyla geliştirme kopyasında düzenle, kendi ürünlerinle önizle; canlı mağaza ayrı onayın olmadan değişmez.',
    cta: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' } satisfies Cta,
    sample: {
      store: store.name,
      domain: store.domain,
      nav: 'Koleksiyon',
      prompt: 'Kış koleksiyonunu öne çıkar.',
      run: 'Önizlemeyi çalıştır',
      rerun: 'Baştan izle',
      idle: 'Komut bekleniyor',
      working: 'Önizleme hazırlanıyor…',
      done: 'Önizleme hazır',
      note: 'Bu bir önizlemedir. Yayınlama ayrı bir onay gerektirir.',
      collections: [
        { id: 'kis', title: 'Kış koleksiyonu', sub: 'Yün palto, kaşmir atkı, triko kazak' },
        { id: 'temel', title: 'Temel parçalar', sub: 'Her mevsim' },
      ],
    },
  },

  /** 07 — Planlar ve sık sorulanlar. Her yanıt ilgili detay sayfasına bağlanır. */
  plans: {
    title: 'Mağazan için doğru kapsamı seç.',
    cta: { label: 'Planları incele', href: '/tr/fiyatlar/' } satisfies Cta,
    editorNote: 'Paket bedelleri ve limitler ticari ekip onaylayınca eklenir.',
    faq: [
      {
        q: 'Excel veya CSV dosyamı canlı mağazayı bozmadan nasıl aktarırım?',
        a: 'CSV veya XLSX dosyanı mağazana yazmadan önce önizlersin. Yeni SKU’ları, güncellenecek kayıtları ve hatalı satırları ayrı ayrı görüp sütunları eşleştirirsin; yeni ürünler pasif eklenir ve yayına alma ayrı bir adımdır.',
        link: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
      },
      {
        q: 'Kullandığım pazaryeri, ödeme veya e-fatura bağlantısında hangi işlemler destekleniyor?',
        a: 'Her sağlayıcının desteklediği işlemler ve aktarım yönü entegrasyon dizininde açıkça yazar. Banka sanal POS’ları, ödeme hizmetleri, Paraşüt, Trendyol E-Faturam, Hepsiburada e-Faturam ve pazaryeri sayfalarından kapsamı önceden kontrol edebilirsin.',
        link: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
      },
      {
        q: 'Hazır temanın ötesinde markama özel tema geliştirebilir miyim?',
        a: 'Evet. Rust tabanlı tema motoru üzerinde hazır projeden veya boş şablondan başlayabilir, MCP ve CLI araçlarıyla geliştirme kopyasında çalışabilirsin. Değişiklikleri gerçek ürünlerinle önizlersin; canlıya yayınlama ayrı onay gerektirir.',
        link: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' },
      },
      {
        q: 'ShopiLens satışlarımdan komisyon alıyor mu?',
        a: 'Hayır, ShopiLens satışlarından komisyon almaz; paketler sabit bedellidir. Ödeme, kargo ve fatura sağlayıcılarının kendi ücretleri doğrudan ilgili sağlayıcıya ödenir.',
        link: { label: 'Planları incele', href: '/tr/fiyatlar/' },
      },
      {
        q: 'Mevcut mağazamı taşırken ürün verilerimi ve adreslerimi nasıl korurum?',
        a: 'Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları taşımadan önce birlikte planlarız. Ürünlerini önizlemeli dosya aktarımıyla pasif olarak içeri alır, kontrol ettikten sonra yayına alırsın.',
        link: { label: 'Mağaza taşımayı görüş', href: '/tr/magaza-tasima/' },
      },
    ],
  },

  /** 08 — Kapanış */
  closing: {
    title: 'Sıradaki vitrin senin.',
    body: 'Genel bir sunum yerine kendi ürün dosyan, kullandığın pazaryerleri ve tema hedefin üzerinden canlı bir çalışma görüşmesi yapalım.',
    secondaryCta: { label: 'Mağaza taşımayı görüş', href: '/tr/magaza-tasima/' } satisfies Cta,
  },
};

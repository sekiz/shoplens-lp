import type { Cta, Seo } from '../types';
import { coat, order, store, tl } from '../sample';

/**
 * Ana sayfa yayın metinleri — "Web Tasarım ve Frontend Devir Brief'i" §5.
 * Aktarım (05) ve SEO (06) bölümlerinin metinleri home-sections.ts içindedir.
 */
export const home = {
  path: '/tr/',
  seo: {
    title: 'ShopiLens | E-ticaret sitesi ve pazaryeri entegrasyonları',
    description:
      'Kendi e-ticaret siteni kur. Ürünlerini Excel’den aktar, pazaryeri, kargo ve fatura bağlantılarını ShopiLens ile yönet. Temaları ve örnek mağazayı keşfet.',
  } satisfies Seo,

  /** 01 — Hero ve örnek panel */
  hero: {
    eyebrow: 'E-ticaret platformu',
    title: 'Vitrin senin. Arkasında ShopiLens.',
    titleLine1: 'Vitrin senin.',
    titleLine2: 'Arkasında ShopiLens.',
    intro: 'E-ticaret siteni kur. Siparişlerini, stoklarını ve pazaryerlerini tek panelden yönet.',
    panelCta: 'Örnek paneli keşfet',
    motionPause: 'Hareketi durdur',
    motionPlay: 'Hareketi başlat',
  },

  /** 02 — Satış kanalları. Yalnız ürün ekibinin doğruladığı sağlayıcılar listelenir. */
  channels: {
    title: 'Nerede satış yapıyorsun?',
    intro: 'Kullandığın kanalı seç, bağlantı kapsamını incele.',
    allLink: { label: 'Tüm entegrasyonlar', href: '/tr/entegrasyonlar/' } satisfies Cta,
    linkLabel: 'Bağlantıyı incele',
    items: [
      { slug: 'trendyol', name: 'Trendyol', summary: 'Paket durumlarını ShopiLens panelinden takip et.' },
      // Kapsam cümleleri ürün ekibinden gelene kadar onaylı genel ifade kullanılır.
      { slug: 'hepsiburada', name: 'Hepsiburada', summary: 'Desteklenen işlemleri ve aktarım yönünü bağlantı sayfasında incele.' },
      { slug: 'etsy', name: 'Etsy', summary: 'Desteklenen işlemleri ve aktarım yönünü bağlantı sayfasında incele.' },
    ],
    editorNote:
      'Hepsiburada ve Etsy kapsam cümleleri ürün ve entegrasyon ekibinden bekleniyor. Logolar Wikimedia Commons kaynaklı; markaların kullanım koşulları teyit edilmeli.',
  },

  /** 03 — Sipariş yönetimi */
  orders: {
    eyebrow: 'Sipariş yönetimi',
    title: ['Sipariş geldi.', 'Sırada ne var?'],
    body: 'Hazırlıktan kargoya, siparişin hangi aşamada olduğunu gör.',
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
    body: 'Temanı MCP ile geliştir. Değişiklikleri kendi ürünlerinle önizle, hazır olduğunda yayınla.',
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
    title: 'Mağazan için neler gerekiyor?',
    cta: { label: 'Planları incele', href: '/tr/fiyatlar/' } satisfies Cta,
    editorNote: 'Paket bedelleri ve limitler ticari ekip onaylayınca eklenir.',
    faq: [
      {
        q: 'Excel dosyamı nasıl taşırım?',
        a: 'CSV veya XLSX dosyanı önizler, alanları eşleştirir ve onayından sonra aktarırsın. Yeni ürünlerin yayına alınması ayrı bir adımdır.',
        link: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
      },
      {
        q: 'Kullandığım pazaryerinde hangi işlemler destekleniyor?',
        a: 'Entegrasyon dizininde sağlayıcını seç. İlgili sayfada desteklenen işlemleri ve aktarım yönünü görebilirsin.',
        link: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
      },
      {
        q: 'Kendi temamı geliştirebilir miyim?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayabilir, MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışabilirsin.',
        link: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' },
      },
      {
        q: 'Mevcut mağazamı taşımadan önce kapsamı öğrenebilir miyim?',
        a: 'Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları ele alabiliriz.',
        link: { label: 'Mağaza taşımayı görüş', href: '/tr/magaza-tasima/' },
      },
    ],
  },

  /** 08 — Kapanış */
  closing: {
    title: 'Sıradaki vitrin senin.',
    body: 'ShopiLens’i ürünlerin ve satış yaptığın kanallar üzerinden birlikte inceleyelim.',
    secondaryCta: { label: 'Mağaza taşımayı görüş', href: '/tr/magaza-tasima/' } satisfies Cta,
  },
};

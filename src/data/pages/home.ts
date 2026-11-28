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
      id: 'entegrasyon',
      title: 'Bugün kullandığın hizmetleri bağla.',
      body: 'Satış yaptığın pazaryerini, kargo şirketini veya fatura hizmetini ara. Her bağlantının hangi işlemleri desteklediğini incele.',
      cta: { label: 'Entegrasyonumu bul', href: '/tr/entegrasyonlar/' },
    },
    {
      id: 'siparis',
      title: 'Bir siparişin peşinden git.',
      body: 'Müşterin kobalt sürahiyi seçti. Siparişin geldiği kanalı gör, fatura ve gönderi adımlarını takip et.',
      sampleLabel: 'Kil Atölye · Örnek sipariş',
      cta: { label: 'Sipariş yönetimini keşfet', href: '/tr/platform/siparis-stok/' },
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
      id: 'ozel-tema',
      quote: 'Yeni koleksiyonu öne çıkar.',
      title: 'Ajansın temana özel bir bölüm hazırlasın.',
      body: 'Ajansın geliştirme aracını MCP ile bağlasın, temana özel bir bölüm hazırlasın. Değişikliği gerçek ürünlerinle gör, hazır olduğunda yayınla.',
      cta: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' },
      editorNote:
        'Kaynak metinde bu bölümün başlığı alıntının kendisidir; ayrı H2 tasarım aşamasında netleşir.',
    },
    {
      id: 'rust',
      title: 'Vitrinin arkasında Rust var.',
      body: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur.',
      cta: { label: 'Tema motorunu incele', href: links.themeEngineGuide },
    },
  ] satisfies HomeFeature[],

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

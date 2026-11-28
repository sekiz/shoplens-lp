import type { ContentSection, Cta, EditorNote, Seo } from '../types';
import { links } from '../links';

export interface PlatformPage {
  /** /tr/platform altındaki yol; ana sayfa için boş string */
  slug: string;
  navLabel: string;
  seo: Seo;
  h1: string;
  /** Giriş metni; meta açıklama taslağı olarak da kullanılır. */
  intro: string;
  sections: [ContentSection, ContentSection];
  cta: Cta;
  /** Hazır olunca gösterilecek ek eylem (ör. örnek dosya indirme). */
  extraCta?: Cta;
  editorNote?: EditorNote;
}

const page = (p: Omit<PlatformPage, 'seo'> & { seoTitle: string }): PlatformPage => ({
  ...p,
  seo: { title: p.seoTitle, description: p.intro },
});

export const platformPages: PlatformPage[] = [
  page({
    slug: '',
    navLabel: 'Platform',
    seoTitle: 'Platform | ShopiLens',
    h1: 'Mağazanı kur, satışlarını yönet.',
    intro:
      'Mağazanı bir temayla aç. Ürünlerini içe aktar, satış kanallarını bağla ve gelen siparişleri takip et.',
    sections: [
      {
        title: 'İlk mağazanı kur',
        body: 'Hazır temaları gez. Ürünlerini ve koleksiyonlarını yerleştirerek vitrininin müşteriye nasıl görüneceğini incele.',
      },
      {
        title: 'Zaten satış yapıyorsan',
        body: 'Önce kullandığın pazaryeri, kargo ve fatura hizmetlerini kontrol et. Ardından ürün dosyanın aktarım kapsamına bak.',
      },
    ],
    cta: { label: 'Entegrasyonları incele', href: '/tr/entegrasyonlar/' },
    editorNote: 'Tema önizlemesi ve örnek sipariş.',
  }),
  page({
    slug: 'e-ticaret-sitesi',
    navLabel: 'E-ticaret sitesi kurma',
    seoTitle: 'E-ticaret sitesi kurma | ShopiLens',
    h1: 'Kendi markanla satışa başla.',
    intro:
      'Ürününü, fotoğrafını ve koleksiyonunu kendi vitrinin içinde sun. Ziyaretçin mağazana geldiğinde markanı görsün.',
    sections: [
      {
        title: 'Vitrinini oluştur',
        body: 'Yerleşik bir temayla başla. Bölüm ve bloklarla ana sayfanın içeriğini mağazana göre düzenle.',
      },
      {
        title: 'Yayından önce gez',
        body: 'Ana sayfadan koleksiyona, oradan ürün sayfasına ilerle. Mağazanı gerçek ürünlerinle önizle.',
      },
    ],
    cta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    editorNote: 'Çalışan örnek mağaza.',
  }),
  page({
    slug: 'urun-katalog',
    navLabel: 'Ürün ve katalog',
    seoTitle: 'Ürün ve katalog | ShopiLens',
    h1: 'Kataloğunu satışa hazırla.',
    intro:
      'Ürün, varyant ve kategorilerini düzenle. Eksik açıklama, özellik ve görselleri belirleyerek kataloğunu tamamla.',
    sections: [
      {
        title: 'Eksik bilgileri bul',
        body: 'İçe aktardığın grupta hangi ürünlerin kategori, açıklama veya SEO bilgisine ihtiyaç duyduğunu gör.',
      },
      {
        title: 'Güncellemeyi kontrol et',
        body: 'Önerilen değişiklikleri incele. Yayına alınabilecek ürünleri ve tamamlanması gereken alanları ayır.',
      },
    ],
    cta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    editorNote: 'Eksik alanları olan örnek ürün ve düzeltilmiş kayıt.',
  }),
  page({
    slug: 'urun-aktarimi',
    navLabel: 'Excel ve CSV ile aktarım',
    seoTitle: 'Excel ve CSV ile aktarım | ShopiLens',
    h1: 'Ürünlerin Excel’de mi? Oradan başla.',
    intro:
      'CSV veya XLSX dosyanı önizle. Yeni ürünleri, var olan SKU’ları ve hatalı satırları mağazana yazmadan önce incele.',
    sections: [
      {
        title: 'Sütunları eşleştir',
        body: 'Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara bağla. Yeni oluşacak kategori ve özellikleri gözden geçir.',
      },
      {
        title: 'Onayla ve tamamla',
        body: 'Doğrulama hatalarını gider. Yeni ürünler pasif olarak eklenir. Eksik alanları tamamladıktan sonra uygun ürünleri yayına al.',
      },
    ],
    cta: { label: 'Aktarım rehberini oku', href: links.docImport },
    extraCta: { label: 'Örnek dosyayı indir', href: links.sampleImportFile },
    editorNote:
      'Anonim örnek dosya ve eşleme sonucu. Örnek dosya indirme eylemi dosya hazır olunca açılır. (DOC-IMPORT bağlantısı bekleniyor.)',
  }),
  page({
    slug: 'siparis-stok',
    navLabel: 'Sipariş ve stok',
    seoTitle: 'Sipariş ve stok | ShopiLens',
    h1: 'Siparişin hangi aşamada olduğunu gör.',
    intro:
      'Bir siparişi aç, ürünlerini incele ve stok durumunu kontrol et. Ekibinin ihtiyaç duyduğu ayrıntıyı iç notla kaydet.',
    sections: [
      {
        title: 'Satış kanalını takip et',
        body: 'Siparişin geldiği kanal ve ilgili pakette kullanılabilen işlemler, bağlantıya göre değişir. Kanal detayından kapsamı incele.',
      },
      {
        title: 'Stoku güncelle',
        body: 'Ürünün stok kaydını kontrol et. Düzeltme gerektiğinde etkilenecek kaydı ve değişikliği gözden geçir.',
      },
    ],
    cta: { label: 'Kanal bağlantılarını incele', href: '/tr/entegrasyonlar/pazaryeri/' },
    editorNote: 'Anonim sipariş ve stok düzeltme örneği.',
  }),
  page({
    slug: 'raporlar',
    navLabel: 'Satış raporları',
    seoTitle: 'Satış raporları | ShopiLens',
    h1: 'Satışlarının özetini gör.',
    intro: 'Satış ve finans özetlerini incele. Ayrıntılı çalışma için sipariş kayıtlarını dışa aktar.',
    sections: [
      {
        title: 'Dönemi incele',
        body: 'Satış özetine bakarak incelemek istediğin siparişleri belirle.',
      },
      {
        title: 'Siparişlerle çalış',
        body: 'Dışa aktardığın kayıtlarla ekibinin kullandığı raporlama dosyasında çalışmaya devam et.',
      },
    ],
    cta: { label: 'Raporları demoda gör', href: '/tr/demo/' },
    editorNote: 'Alan adları ve tarih kapsamı gerçek rapordan alınır.',
  }),
  page({
    slug: 'seo',
    navLabel: 'SEO ve ölçümleme',
    seoTitle: 'SEO ve ölçümleme | ShopiLens',
    h1: 'Mağazanı arama için hazırla.',
    intro:
      'Ürünlerinin başlık ve açıklamalarını tamamla. Tema değişikliklerinde sayfanın başlık düzenini ve görsel metinlerini kontrol et.',
    sections: [
      {
        title: 'Platformun hazırladığı alanlar',
        body: 'Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Google Tag Manager desteği ölçüm kurulumuna temel sağlar.',
      },
      {
        title: 'Temanın kontrolü',
        body: 'SEO denetimi, başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri gösterir. Düzeltmeyi önizlemede kontrol et.',
      },
    ],
    cta: { label: 'SEO rehberini aç', href: links.docSeo },
    editorNote: 'Örnek denetim çıktısı ve düzeltme. Arama sırası garantisi verilmez. (DOC-SEO bağlantısı bekleniyor.)',
  }),
];

export const platformPath = (slug: string) => (slug ? `/tr/platform/${slug}/` : '/tr/platform/');

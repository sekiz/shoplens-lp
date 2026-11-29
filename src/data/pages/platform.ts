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
    seoTitle: 'E-ticaret yazılımı: mağaza, katalog, sipariş | ShopiLens',
    h1: 'Mağazanı kur, satış operasyonunu tek yerden yönet.',
    intro:
      'Rust tabanlı tema motoruyla vitrinini aç, Excel dosyanı önizleyerek aktar, kanallarını bağla. Sipariş, stok ve raporları ShopiLens’ten yönet.',
    sections: [
      {
        title: 'İlk mağazanı kur',
        body: 'Hazır temaları gez, ürünlerini ve koleksiyonlarını yerleştir. Vitrininin müşteriye nasıl görüneceğini yayından önce gerçek ürünlerinle incele.',
      },
      {
        title: 'Zaten satış yapıyorsan',
        body: 'Önce kullandığın pazaryeri, kargo ve fatura hizmetlerinin işlem kapsamını kontrol et. Ardından ürün dosyanı mağazaya yazmadan önce önizle.',
      },
    ],
    cta: { label: 'Entegrasyonları incele', href: '/tr/entegrasyonlar/' },
    editorNote: 'Tema önizlemesi ve örnek sipariş.',
  }),
  page({
    slug: 'e-ticaret-sitesi',
    navLabel: 'E-ticaret sitesi kurma',
    seoTitle: 'E-ticaret sitesi kurma: kendi markanla sat | ShopiLens',
    h1: 'Kendi markanla, kalıplara sıkışmadan satışa başla.',
    intro:
      'Rust tabanlı tema motoruyla kendi e-ticaret siteni kur. Ana sayfanı bölüm ve bloklarla düzenle, mağazanı yayından önce gerçek ürünlerinle gez.',
    sections: [
      {
        title: 'Vitrinini oluştur',
        body: 'Yerleşik bir temayla başla, ana sayfanı bölüm ve bloklarla düzenle. Hazır şablon yetmediğinde ajansın MCP ve CLI ile özel tema geliştirir.',
      },
      {
        title: 'Yayından önce gez',
        body: 'Ana sayfadan koleksiyona, oradan ürün sayfasına ilerle. Fotoğraf, fiyat ve beden bilgisini mağazanı yayına almadan önce gerçek ürünlerinle doğrula.',
      },
    ],
    cta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    editorNote: 'Çalışan örnek mağaza.',
  }),
  page({
    slug: 'urun-katalog',
    navLabel: 'Ürün ve katalog',
    seoTitle: 'Ürün ve katalog yönetimi: varyant, kategori | ShopiLens',
    h1: 'Eksik ürün bilgisiyle yayına çıkma.',
    intro:
      'Ürün, varyant ve kategorilerini tek yerden düzenle. Açıklaması, özelliği, görseli veya SEO bilgisi eksik ürünleri yakala; kataloğunu hazırla.',
    sections: [
      {
        title: 'Eksik bilgileri bul',
        body: 'İçe aktardığın grupta hangi ürünlerin kategori, açıklama, görsel veya SEO bilgisine ihtiyaç duyduğunu tek tek aramadan gör.',
      },
      {
        title: 'Güncellemeyi kontrol et',
        body: 'Önerilen değişiklikleri uygulamadan önce incele. Yayına alınabilecek ürünler ile tamamlanması gereken alanları net biçimde ayır.',
      },
    ],
    cta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    editorNote: 'Eksik alanları olan örnek ürün ve düzeltilmiş kayıt.',
  }),
  page({
    slug: 'urun-aktarimi',
    navLabel: 'Excel ve CSV ile aktarım',
    seoTitle: 'Excel ile toplu ürün yükleme (CSV, XLSX) | ShopiLens',
    h1: 'Excel’den ürün aktarırken canlı mağazanı riske atma.',
    intro:
      'CSV veya XLSX ürün dosyanı mağazana yazmadan önce önizle. Yeni ürünleri, güncellenecek SKU’ları ve hatalı satırları gör; yeni ürünler pasiftir.',
    sections: [
      {
        title: 'Sütunları eşleştir',
        body: 'Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok alanlarına kendin bağla. Yeni oluşacak kategori ve özellikleri onaydan önce gözden geçir.',
      },
      {
        title: 'Onayla ve tamamla',
        body: 'Doğrulama hatalarını gider. Yeni ürünler pasif eklenir; eksik alanları katalogda tamamladıktan sonra uygun ürünleri yayına al.',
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
    seoTitle: 'Sipariş ve stok yönetimi: kanal ve kayıt | ShopiLens',
    h1: 'Siparişin hangi aşamada olduğunu tek ekranda gör.',
    intro:
      'Siparişi aç; geldiği kanalı, ürünleri, stok durumunu, fatura ve gönderi adımlarını tek kayıtta izle. Ekibinin notlarını siparişin içine ekle.',
    sections: [
      {
        title: 'Satış kanalını takip et',
        body: 'Siparişin geldiği kanalı, fatura ve gönderi adımlarını aynı kayıtta gör. Kanalda ve pakette kullanılabilen işlemler bağlantıya göre değişir.',
      },
      {
        title: 'Stoku kontrollü güncelle',
        body: 'Ürünün stok kaydını kontrol et. Düzeltme gerektiğinde etkilenecek kaydı ve değişikliği uygulamadan önce gözden geçir.',
      },
    ],
    cta: { label: 'Kanal bağlantılarını incele', href: '/tr/entegrasyonlar/pazaryeri/' },
    editorNote: 'Anonim sipariş ve stok düzeltme örneği.',
  }),
  page({
    slug: 'raporlar',
    navLabel: 'Satış raporları',
    seoTitle: 'E-ticaret satış raporları ve finans özeti | ShopiLens',
    h1: 'Satış ve finans özetini net biçimde gör.',
    intro:
      'Dönemin satış ve finans özetlerini ShopiLens panelinden incele, yakından bakman gereken siparişleri seç. Kendi analizin için kayıtları dışa aktar.',
    sections: [
      {
        title: 'Dönemi incele',
        body: 'Satış ve finans özetine bakarak dönemin genel tablosunu gör, ayrıntısına inmek istediğin siparişleri net biçimde seç.',
      },
      {
        title: 'Siparişlerle çalış',
        body: 'Özetin ötesinde kendi kırılımlarınla çalışmak istediğinde sipariş kayıtlarını dışa aktar ve ekibinin raporlama dosyasında devam et.',
      },
    ],
    cta: { label: 'Raporları demoda gör', href: '/tr/demo/' },
    editorNote: 'Alan adları ve tarih kapsamı gerçek rapordan alınır.',
  }),
  page({
    slug: 'seo',
    navLabel: 'SEO ve ölçümleme',
    seoTitle: 'E-ticaret SEO araçları ve tema denetimi | ShopiLens',
    h1: 'Eksik alt metinle, bozuk başlık yapısıyla yayına çıkma.',
    intro:
      'Site haritası, canonical ve yapısal veriyi ShopiLens yönetir. Tema SEO denetimi eksik alt metin ve başlık sırasını yakalar; düzeltmeyi önizle.',
    sections: [
      {
        title: 'Platformun hazırladığı alanlar',
        body: 'Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Google Tag Manager desteği ölçüm kurulumuna temel sağlar.',
      },
      {
        title: 'Temanın kontrolü',
        body: 'Tema SEO denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini yayından önce gösterir; düzeltmenin sonucunu önizlemede doğrula.',
      },
    ],
    cta: { label: 'SEO rehberini aç', href: links.docSeo },
    editorNote: 'Örnek denetim çıktısı ve düzeltme. Arama sırası garantisi verilmez. (DOC-SEO bağlantısı bekleniyor.)',
  }),
];

export const platformPath = (slug: string) => (slug ? `/tr/platform/${slug}/` : '/tr/platform/');

import type { Seo } from '../types';
import type { Crumb } from '@/lib/schema';

/**
 * Demo talep et (/tr/demo/) — brief: "Demo ve destek: Kullanıcı ihtiyacı → kısa form
 * veya rehber → hata, yükleniyor ve başarı durumları".
 *
 * Onaylanmamış konular sayfada YOK: fiyat, ücretsiz deneme, yanıt süresi, görüşme süresi.
 * Yanıt süresi onaylanırsa başarı metnine eklenebilir: [CMS: yanıt süresi — satış ekibi onayı bekleniyor]
 */

export const demoForm = {
  /**
   * Form hedefi (CRM / form hizmeti) ürün ve satış ekiplerinden gelecek.
   * null iken form "demo modunda" çalışır: doğrular ve başarı durumunu gösterir
   * ama hiçbir yere veri GÖNDERMEZ. Form ve sonuç ekranı önizleme durumunu belirtir.
   * Ayarlandığında alanlar JSON olarak POST edilir; 2xx dışındaki yanıtlar hata sayılır.
   */
  endpoint: null as string | null,
  /** Demo modunda yükleniyor durumunun simülasyon süresi (ms). */
  simulateDelayMs: 800,
  /**
   * Aydınlatma metni bağlantısı. Hukuk ekibinin onaylı metni bekleniyor;
   * /tr/gizlilik/ şimdilik yer tutucu sayfadır.
   */
  privacyHref: '/tr/gizlilik/',
};

export const demoSeo: Seo = {
  title: 'Demo talep et | ShopiLens',
  description:
    'ShopiLens’i kendi ürün dosyan ve satış kanalların üzerinden canlı değerlendir. Kısa formu doldur, katalog aktarımı ve geçiş planını birlikte konuşalım.',
};

export const demoCrumbs: Crumb[] = [
  { name: 'Ana sayfa', path: '/tr/' },
  { name: 'Demo talep et', path: '/tr/demo/' },
];

export const demoCopy = {
  eyebrow: 'Demo görüşmesi',
  h1: ['ShopiLens’i', 'kendi ürünlerinle keşfet.'],
  intro: 'Kataloğundan bir ürün seçelim. Vitrininde nasıl göründüğüne, hangi kanallarda satıldığına ve sipariş geldiğinde ne olduğuna birlikte bakalım.',
  topicsTitle: 'Görüşmede neler var?',
  topics: [
    {
      title: 'Ürün dosyandan kataloğa',
      body: 'CSV veya Excel dosyandaki varyantları, görselleri ve ürün kodlarını aktarım önizlemesinde inceleyelim.',
    },
    {
      title: 'Satış kanalların',
      body: 'Kullandığın pazaryeri, ödeme ve e-fatura bağlantılarının hangi işlemleri desteklediğine bakalım.',
    },
    {
      title: 'Vitrinin ve geçiş planın',
      body: 'Markana uygun tema seçeneklerini değerlendirelim. Mağazanı taşıyorsan korunacak kayıtları ve adresleri belirleyelim.',
    },
  ],
  formTitle: 'Demo talep formu',
  formIntro: '* Zorunlu alanlar',
  contactTitle: 'İletişim bilgilerin',
  storeTitle: 'Mağazan hakkında',
  previewNote: 'Form önizleme modunda. Girdiğin bilgiler ekibe iletilmez.',
};

export const demoFields = {
  name: { label: 'Ad soyad', autocomplete: 'name' },
  email: { label: 'İş e-postası', autocomplete: 'email' },
  phone: { label: 'Telefon', hint: 'İsteğe bağlı', autocomplete: 'tel' },
  company: { label: 'Marka / mağaza adı', autocomplete: 'organization' },
  channels: {
    legend: 'Şu an nerede satış yapıyorsun?',
    hint: 'Birden fazla seçebilirsin.',
    options: [
      { value: 'own-site', label: 'Kendi web sitem' },
      { value: 'trendyol', label: 'Trendyol' },
      { value: 'hepsiburada', label: 'Hepsiburada' },
      { value: 'etsy', label: 'Etsy' },
      { value: 'none', label: 'Henüz satış yapmıyorum' },
      { value: 'other', label: 'Diğer' },
    ],
  },
  interest: {
    label: 'Görüşmede neye odaklanalım?',
    placeholder: 'Konu seç',
    options: [
      { value: 'new-store', label: 'Yeni mağaza açmak' },
      { value: 'migrate', label: 'Mevcut mağazamı taşımak' },
      { value: 'marketplaces', label: 'Pazaryeri entegrasyonları' },
      { value: 'agency', label: 'Ajans veya geliştirici olarak tema geliştirmek' },
    ],
  },
  message: { label: 'Eklemek istediğin bir şey var mı?', hint: 'İsteğe bağlı' },
  consent: {
    before: 'Kişisel verilerimin demo talebim kapsamında işlenmesine ilişkin ',
    link: 'aydınlatma metnini',
    after: ' okudum.',
  },
  submit: 'Demo talep et',
  submitting: 'Gönderiliyor…',
};

export const demoMessages = {
  summaryTitle: (n: number) => (n === 1 ? 'Formda 1 alanı düzeltmen gerekiyor:' : `Formda ${n} alanı düzeltmen gerekiyor:`),
  required: {
    name: 'Adını ve soyadını yaz.',
    email: 'İş e-posta adresini yaz.',
    company: 'Marka veya mağaza adını yaz.',
    interest: 'Ne ile ilgilendiğini seç.',
    consent: 'Devam etmek için aydınlatma metnini okuduğunu onayla.',
  },
  emailInvalid: 'Geçerli bir e-posta adresi yaz. Örnek: ad@markan.com',
  phoneInvalid: 'Telefon numarasını yalnız rakam, boşluk, +, ( ) ve - ile yaz.',
  submitError:
    'Talebin gönderilemedi. Bağlantını kontrol edip yeniden dene; yazdıkların formda duruyor.',
};

export const demoSuccess = {
  previewTitle: 'Önizleme tamamlandı.',
  previewBody: 'Formu denedin. Bu önizlemede demo talebi oluşturulmadı.',
  title: 'Talebin bize ulaştı.',
  body: 'Teşekkürler. Ekibimiz paylaştığın kanal ve katalog bilgilerini inceleyip görüşmeyi planlamak için yazdığın e-posta adresinden sana ulaşacak. Görüşmeye kadar entegrasyon dizinini ve platform detaylarını inceleyebilirsin.',
  home: { label: 'Ana sayfaya dön', href: '/tr/' },
  platform: { label: 'Platformu incele', href: '/tr/platform/' },
};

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
   * ama hiçbir yere veri GÖNDERMEZ. Bu modda yalnız geliştirme ortamında
   * (import.meta.env.DEV) görünen bir uyarı gösterilir.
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
    'ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden değerlendirelim. Kısa formu doldur, ürün dosyanı ve geçiş ihtiyacını birlikte ele alalım.',
};

export const demoCrumbs: Crumb[] = [
  { name: 'Ana sayfa', path: '/tr/' },
  { name: 'Demo talep et', path: '/tr/demo/' },
];

export const demoCopy = {
  eyebrow: 'Demo',
  h1: 'ShopiLens’i kendi ürünlerinle görelim.',
  intro:
    'ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden değerlendirelim. Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları ele alabiliriz.',
  topicsTitle: 'Görüşmede neler konuşuruz',
  topics: [
    { title: 'Ürün dosyan', body: 'Ürünlerini, varyantlarını ve görsellerini nasıl aktarabileceğine birlikte bakarız.' },
    { title: 'Satış kanalların', body: 'Kendi siten ve kullandığın pazaryerlerinin ShopiLens’e nasıl bağlanacağını konuşuruz.' },
    { title: 'Korunması gereken kayıtlar', body: 'Taşıma sırasında kaybolmaması gereken kayıtları ve adresleri birlikte belirleriz.' },
  ],
  formTitle: 'Demo talep formu',
  formIntro: 'Zorunlu alanlar * ile işaretli.',
  devNotice:
    'Geliştirme notu: demoForm.endpoint tanımlı değil. Form demo modunda — doğrulama ve başarı durumu çalışır, veri gönderilmez.',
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
    label: 'Ne ile ilgileniyorsun?',
    placeholder: 'Seç',
    options: [
      { value: 'new-store', label: 'Yeni mağaza açmak' },
      { value: 'migrate', label: 'Mevcut mağazamı taşımak' },
      { value: 'marketplaces', label: 'Pazaryeri entegrasyonları' },
      { value: 'agency', label: 'Ajans veya geliştirici olarak tema geliştirmek' },
    ],
  },
  message: { label: 'Mesaj', hint: 'İsteğe bağlı. Görüşmede özellikle konuşmak istediğin bir konu varsa yaz.' },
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
  title: 'Talebin bize ulaştı.',
  body: 'Teşekkürler. Ekibimiz bilgilerini inceleyip görüşmeyi planlamak için yazdığın e-posta adresinden sana ulaşacak. Bu arada platformu inceleyebilirsin.',
  home: { label: 'Ana sayfaya dön', href: '/tr/' },
  platform: { label: 'Platformu incele', href: '/tr/platform/' },
};

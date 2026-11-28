import type { Cta, Seo } from '../types';
import { coat, order, store, tl } from '../sample';

/**
 * İç sayfaların tasarım bölümleri. Ajans mockup'larındaki örnek veri ve "siz" hitabı
 * yerine ortak örnek veri (ATKI, #1048, kahverengi yün palto) ve "sen" hitabı kullanılır.
 * Otomasyon iddiaları (otomatik fatura, otomatik stok) ürün ekibi teyit etmeden yazılmaz.
 */
export const ordersPage = {
  eyebrow: 'Sipariş yönetimi',
  hero: {
    statusLabel: 'Kargoda',
    meta: [
      { label: 'Kanal', value: order.channel },
      { label: 'Sipariş saati', value: order.steps[0].time },
      { label: 'Toplam', value: tl(order.total) },
    ],
    itemsTitle: 'Sipariş ürünleri',
    qty: '1 adet',
    sampleLabel: `${store.name} · Örnek sipariş`,
  },
  flow: {
    title: 'Sipariş geldiğinde',
    cards: [
      {
        id: 'stok',
        title: 'Stoku kontrol et',
        body: 'Siparişteki ürünün stok kaydını gör. Düzeltme gerektiğinde etkilenecek kaydı ve değişikliği gözden geçir.',
      },
      {
        id: 'fatura',
        title: 'Fatura adımını takip et',
        body: 'Siparişin fatura adımını aynı kayıtta izle. Kullanılabilen işlemler bağladığın fatura hizmetine göre değişir.',
      },
      {
        id: 'kargo',
        title: 'Gönderiyi takip et',
        body: 'Paket hazırlanıp kargoya verildiğinde siparişin hangi aşamada olduğunu gör.',
      },
    ],
    invoiceTitle: 'Fatura',
    invoiceSample: 'Örnek',
    totalLabel: 'Toplam',
    editorNote:
      'Mockup\'taki "stok otomatik güncellenir" ve "fatura otomatik oluşturulur" ifadeleri ürün ekibi teyit edene kadar kullanılmadı.',
  },
  tracking: {
    title: ['Paket çıktı.', 'Takip sürüyor.'],
    imageAlt: 'Karton kutuda turuncu kâğıda sarılı, gönderime hazır bir triko kazak',
  },
  closing: { title: 'Kendi sipariş akışını görelim.' },
};

export const about = {
  path: '/tr/hakkimizda/',
  seo: {
    title: 'Hakkımızda | ShopiLens',
    description:
      'ShopiLens, e-ticaret ekiplerinin mağazadan sevkiyata kadar tüm süreci tek yerden yönetmesi için geliştirildi. Neden ShopiLens’i kurduğumuzu oku.',
  } satisfies Seo,
  hero: {
    eyebrow: 'Hakkımızda',
    title: 'Bir siparişin arkasında çok iş var.',
    body: 'ShopiLens, e-ticaret ekiplerinin mağazadan sevkiyata kadar tüm süreci tek yerden yönetmesi için geliştirildi.',
    imageAlt: 'Paketleme masasında katlanan bir triko kazak ve yanında açık bir kargo kutusu',
  },
  why: {
    title: 'Neden ShopiLens?',
    body: 'Bir ürün satıldığında stok değişir, fatura kesilir, kargo hazırlanır. Biz bu adımları aynı sipariş etrafında bir araya getiriyoruz.',
    steps: [
      { id: 'magaza', label: 'Mağaza' },
      { id: 'siparis', label: 'Sipariş' },
      { id: 'sevkiyat', label: 'Sevkiyat' },
    ],
  },
  tech: {
    /** Onaylı içerik dosyasındaki ifade kullanıldı; mockup'taki hız/maliyet iddiası teyit bekler. */
    title: 'Vitrinin arkasında Rust var.',
    body: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Ajansın MCP ile bağlanıp temana özel bölümler geliştirebilir.',
    cta: { label: 'Tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' } satisfies Cta,
    editorNote: 'Mockup: "hız ve düşük sunucu maliyeti hedefiyle" — ölçülebilir kanıt gelmeden yayınlanmaz.',
  },
  closing: { title: 'Mağazanda nasıl çalışır?' },
};

export { coat };

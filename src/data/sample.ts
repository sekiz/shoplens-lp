/**
 * Örnek veri — TEK KAYNAK (brief §7).
 * Hero paneli, sipariş kartı, stok bildirimi, tema, aktarım ve SEO demoları buradan okur.
 * Kurgusal mağazadır; arayüzde "Örnek" etiketiyle gösterilir. Biçim: tr-TR.
 */
const nf = new Intl.NumberFormat('tr-TR');
export const tl = (n: number) => `₺${nf.format(n)}`;
export const pct = (n: number) => `%${n.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;

export const store = {
  name: 'ATKI',
  type: 'Tekstil mağazası',
  domain: 'atki.com.tr',
};

export const coat = {
  sku: 'ATK-104',
  name: 'Yün palto',
  fullName: 'Kahverengi yün palto',
  color: 'Kahverengi',
  size: 'M beden',
  price: 3250,
  stockBefore: 18,
  stockAfter: 23,
  /** #1048 siparişinden önceki stok (satışla 24 → 23) */
  stockBeforeOrder: 24,
  slug: 'kahverengi-yun-palto',
  imageAlt: 'Kahverengi kemerli yün palto',
};

export const order = {
  number: '#1048',
  total: 3250,
  channel: 'Web Mağaza',
  steps: [
    { time: '10.24', label: 'Sipariş alındı' },
    { time: '10.41', label: 'Paket hazırlanıyor' },
    { time: '11.12', label: 'Kargoya teslim edildi', current: true },
  ],
  customer: 'Örnek müşteri',
  shipping: 'Kargoda',
};

export const period = {
  label: '7 gün',
  orders: 128,
  gross: 192000,
  avgBasket: 1500,
  cancels: 4,
  returns: 0,
  cancelRate: 3.1,
};

/** Aktarım demosu (ATKI-kis-koleksiyonu.xlsx) */
export const importSample = {
  file: 'ATKI-kis-koleksiyonu.xlsx',
  rows: [
    { sku: coat.sku, name: coat.name, image: 'coat', change: `Stok: ${coat.stockBefore} → ${coat.stockAfter}`, status: 'update' as const },
    { sku: 'ATK-105', name: 'Kaşmir atkı', image: 'scarf', change: 'Yeni ürün', status: 'add' as const },
    { sku: 'ATK-106', name: 'Triko kazak', image: 'sweater', change: 'Fiyat eksik', status: 'fix' as const },
  ],
};

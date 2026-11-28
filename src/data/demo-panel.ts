/**
 * İlk ekrandaki panel görseli için ÖRNEK veriler (tasarım ajansının ekranından).
 * Kurgusal mağaza verisidir; görselde "Örnek mağaza verileri" etiketiyle gösterilir.
 */
import { coat, order, period, pct, store, tl } from './sample';

export const demoPanel = {
  label: 'Örnek mağaza verileri',
  store: { name: store.name, type: store.type },
  workspaceLabel: 'Mağaza alanı',
  menu: [
    { label: 'Genel Bakış', icon: 'grid', active: true },
    { label: 'Siparişler', icon: 'bag' },
    { label: 'Katalog', icon: 'box' },
    { label: 'Entegrasyonlar', icon: 'plug' },
  ],
  menuBottom: [
    { label: 'Ayarlar', icon: 'gear' },
    { label: 'Yardım merkezi', icon: 'help' },
  ],
  title: 'Genel Bakış',
  description:
    'Seçtiğin dönemde satışlarını, siparişlerini, iadelerini, stok uyarılarını ve müşteri sorularını tek bakışta gör.',
  periods: ['Bugün', '7 gün', '30 gün'],
  activePeriod: period.label,
  kpis: [
    { label: 'Brüt ciro', value: tl(period.gross), trend: '↑ %24,6', note: 'önceki 7 güne göre', up: true },
    { label: 'Sipariş', value: String(period.orders), trend: '↑ %27,3', note: 'önceki 7 güne göre', up: true },
    { label: 'Ortalama sepet', value: tl(period.avgBasket), trend: '↑ %7,8', note: 'önceki 7 güne göre', up: true },
    { label: 'İade/iptal oranı', value: pct(period.cancelRate), trend: '— Değişim yok', note: `${period.cancels} iptal · ${period.returns} iade`, up: false },
  ],
  queues: [
    { label: 'Bekleyen sevkiyat', value: '28', note: 'Gecikme yok' },
    { label: 'Cevaplanmamış soru', value: '3', note: 'Gecikme yok' },
    { label: 'Stok uyarısı', value: '2', note: '0 az · 2 tükendi', warn: true },
  ],
  channels: {
    title: 'Kanallara göre ciro',
    note: 'İptal ve ödeme bekleyen siparişler hariç · TRY',
    max: 80,
    axis: ['₺80K', '₺60K', '₺40K', '₺20K', '₺0'],
    bars: [
      // Kanal adları tasarımdan; desteklenen sağlayıcı listesi teyit edilince güncellenir.
      { label: 'Web Mağaza', value: 72 },
      { label: 'Trendyol', value: 46 },
      { label: 'Hepsiburada', value: 31 },
      { label: 'N11', value: 15 },
    ],
  },
  statuses: {
    title: 'Sipariş durumları',
    note: 'Seçili dönemdeki tüm siparişler',
    rows: [
      { label: 'Kargoda', count: 72, pct: 56 },
      { label: 'Hazırlanıyor', count: 28, pct: 22 },
      { label: 'Teslim edildi', count: 24, pct: 19 },
      { label: 'İptal edildi', count: 4, pct: 3 },
    ],
  },
  toasts: {
    stock: { title: 'Stok güncellendi', body: `${coat.name} · ${coat.stockAfter} adet` },
    order: { title: 'Yeni sipariş', body: `${store.name} · ${order.number}`, amount: tl(order.total) },
  },
};

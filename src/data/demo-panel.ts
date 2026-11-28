/**
 * İlk ekrandaki panel görseli için ÖRNEK veriler (tasarım ajansının ekranından).
 * Kurgusal mağaza verisidir; görselde "Örnek mağaza verileri" etiketiyle gösterilir.
 */
export const demoPanel = {
  label: 'Örnek mağaza verileri',
  store: { name: 'ATKI', type: 'Tekstil mağazası' },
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
  activePeriod: '7 gün',
  kpis: [
    { label: 'Brüt ciro', value: '₺192.000', trend: '↑ %24,6', note: 'önceki 7 güne göre', up: true },
    { label: 'Sipariş', value: '128', trend: '↑ %27,3', note: 'önceki 7 güne göre', up: true },
    { label: 'Ortalama sepet', value: '₺1.500', trend: '↑ %7,8', note: 'önceki 7 güne göre', up: true },
    { label: 'İade/iptal oranı', value: '%3,1', trend: '— Değişim yok', note: '4 iptal · 0 iade', up: false },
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
    stock: { title: 'Stok güncellendi', body: 'Yün palto · 23 adet' },
    order: { title: 'Yeni sipariş', body: 'ATKI · #1048', amount: '₺3.250' },
  },
};

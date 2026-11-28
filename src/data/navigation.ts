import type { NavGroup, NavLink } from './types';
import { links } from './links';

const platform: NavGroup = {
  label: 'Platform',
  href: '/tr/platform/',
  children: [
    { label: 'Platform', href: '/tr/platform/' },
    { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/' },
    { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/' },
    { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/' },
    { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/' },
    { label: 'Satış raporları', href: '/tr/platform/raporlar/' },
    { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/' },
  ],
};

const entegrasyonlar: NavGroup = {
  label: 'Entegrasyonlar',
  href: '/tr/entegrasyonlar/',
  children: [
    { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/' },
    { label: 'Pazaryerleri', href: '/tr/entegrasyonlar/pazaryeri/' },
    { label: 'Kargo', href: '/tr/entegrasyonlar/kargo/' },
    { label: 'E-fatura ve muhasebe', href: '/tr/entegrasyonlar/e-fatura/' },
    { label: 'Ödeme', href: '/tr/entegrasyonlar/odeme/' },
    { label: 'ERP', href: '/tr/entegrasyonlar/erp/' },
    { label: 'Yapay zekâ', href: '/tr/entegrasyonlar/yapay-zeka/' },
  ],
};

const temalar: NavGroup = {
  label: 'Temalar',
  href: '/tr/temalar/',
  children: [
    { label: 'Tema galerisi', href: '/tr/temalar/' },
    { label: 'Özel tema ve MCP', href: '/tr/temalar/ozel-tema/' },
  ],
};

const ajanslar: NavGroup = {
  label: 'Ajanslar',
  href: '/tr/ajanslar/',
  children: [{ label: 'Partner programı', href: '/tr/ajanslar/' }],
};

const ticari: NavGroup = {
  label: 'Ticari',
  children: [
    { label: 'Fiyatlar', href: '/tr/fiyatlar/' },
    { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/' },
  ],
};

const kaynaklar: NavGroup = {
  label: 'Kaynaklar',
  href: '/tr/kaynaklar/',
  children: [
    { label: 'Kaynaklar', href: '/tr/kaynaklar/' },
    { label: 'Blog', href: '/tr/blog/' },
    { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/' },
  ],
};

const iletisim: NavGroup = {
  label: 'İletişim',
  children: [
    { label: 'Demo ve satış', href: '/tr/demo/' },
    { label: 'Yardım merkezi', href: '/tr/yardim/' },
    { label: 'İletişim', href: '/tr/iletisim/' },
  ],
};

/** Site haritasındaki tüm gruplar (masaüstü ve mobilde aynı adlar). */
export const siteMap: NavGroup[] = [platform, entegrasyonlar, temalar, ajanslar, ticari, kaynaklar, iletisim];

/** Üst menü: Platform · Entegrasyonlar · Temalar · Ajanslar · Fiyatlar */
export const headerNav: (NavGroup | NavLink)[] = [
  platform,
  entegrasyonlar,
  temalar,
  ajanslar,
  { label: 'Fiyatlar', href: '/tr/fiyatlar/' },
];

export const footerNav: NavGroup[] = [
  {
    label: 'Ürün',
    children: [
      { label: 'Platform', href: '/tr/platform/' },
      { label: 'Temalar', href: '/tr/temalar/' },
      { label: 'Fiyatlar', href: '/tr/fiyatlar/' },
    ],
  },
  {
    label: 'Operasyon',
    children: [
      { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' },
      { label: 'Ürün aktarımı', href: '/tr/platform/urun-aktarimi/' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/' },
    ],
  },
  {
    label: 'Kaynaklar',
    children: [
      { label: 'Blog', href: '/tr/blog/' },
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/' },
      { label: 'Yardım merkezi', href: '/tr/yardim/' },
      { label: 'Geliştirici dokümanları', href: links.devDocs },
    ],
  },
  {
    label: 'Şirket',
    children: [
      { label: 'Hakkımızda', href: '/tr/hakkimizda/' },
      { label: 'Ajanslar', href: '/tr/ajanslar/' },
      { label: 'İletişim', href: '/tr/iletisim/' },
    ],
  },
];

/** Footer alt satırı (Güven sayfaları) */
export const legalNav: NavLink[] = [
  { label: 'Gizlilik', href: '/tr/gizlilik/' },
  { label: 'Çerez tercihleri', href: '/tr/cerezler/' },
  { label: 'Kullanım koşulları', href: '/tr/kullanim-kosullari/' },
];

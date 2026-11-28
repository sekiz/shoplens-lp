/**
 * Ajans görselleri (13 adet, 1536×1024 / 3:2) tek merkezden yönetilir.
 * Astro derlemede her görseli otomatik WebP ve duyarlı boyutlara dönüştürür.
 */
import type { ImageMetadata } from 'astro';
import pazaryerleri from '@/assets/visuals/pazaryerleri.png';
import siparis from '@/assets/visuals/siparis.png';
import stok from '@/assets/visuals/stok.png';
import kargo from '@/assets/visuals/kargo.png';
import fatura from '@/assets/visuals/fatura.png';
import temalar from '@/assets/visuals/temalar.png';
import urunAktarimi from '@/assets/visuals/urun-aktarimi.png';
import seo from '@/assets/visuals/seo.png';
import mcp from '@/assets/visuals/mcp.png';
import satisAnalitigi from '@/assets/visuals/satis-analitigi.png';
import kozmetik from '@/assets/visuals/kozmetik.png';
import kahve from '@/assets/visuals/kahve.png';
import elektronik from '@/assets/visuals/elektronik.png';

export interface VisualAsset {
  src: ImageMetadata;
  alt: string;
}

export const visuals = {
  pazaryerleri: {
    src: pazaryerleri,
    alt: 'Üç ayrı satış kanalının siparişlerini tek bir turuncu kutuda buluşturan pazaryeri entegrasyonu görseli',
  },
  siparis: {
    src: siparis,
    alt: 'Kargoya hazır paketlenmiş sipariş kutusu ve hazırlık sürecini anlatan görsel',
  },
  stok: {
    src: stok,
    alt: 'Düzenli raflarda ürün ve stok yönetimini temsil eden görsel',
  },
  kargo: {
    src: kargo,
    alt: 'Etiketlenmiş gönderi paketleri ve kargo entegrasyonunu temsil eden görsel',
  },
  fatura: {
    src: fatura,
    alt: 'Düzenli fatura belgeleri ve e-fatura akışını temsil eden görsel',
  },
  temalar: {
    src: temalar,
    alt: 'Dizüstü bilgisayar ve telefonda duyarlı e-ticaret vitrin temasını gösteren görsel',
  },
  urunAktarimi: {
    src: urunAktarimi,
    alt: 'Excel ve katalog verilerinin mağazaya aktarımını temsil eden görsel',
  },
  seo: {
    src: seo,
    alt: 'Arama görünürlüğü ve ürün SEO optimizasyonunu temsil eden görsel',
  },
  mcp: {
    src: mcp,
    alt: 'MCP ve geliştirici araçlarıyla özel tema geliştirmeyi temsil eden görsel',
  },
  satisAnalitigi: {
    src: satisAnalitigi,
    alt: 'Satış raporları ve gelir analizini temsil eden görsel',
  },
  kozmetik: {
    src: kozmetik,
    alt: 'Buzlu cam şişeler ve turuncu kapaklarla kozmetik mağaza vitrini ürün görseli',
  },
  kahve: {
    src: kahve,
    alt: 'Özel kavrum kahve markası için e-ticaret ürün ve ambalaj görseli',
  },
  elektronik: {
    src: elektronik,
    alt: 'Minimal tasarım elektronik ürünler için e-ticaret vitrin görseli',
  },
} satisfies Record<string, VisualAsset>;

/** İçerik sayfalarının (ContentPage) hero görselleri */
export const pageVisuals: Record<string, VisualAsset> = {
  '/tr/platform/': visuals.satisAnalitigi,
  '/tr/platform/e-ticaret-sitesi/': visuals.temalar,
  '/tr/platform/urun-katalog/': visuals.stok,
  '/tr/platform/urun-aktarimi/': visuals.urunAktarimi,
  '/tr/platform/raporlar/': visuals.satisAnalitigi,
  '/tr/platform/seo/': visuals.seo,
  '/tr/entegrasyonlar/pazaryeri/': visuals.pazaryerleri,
  '/tr/entegrasyonlar/kargo/': visuals.kargo,
  '/tr/entegrasyonlar/e-fatura/': visuals.fatura,
  '/tr/entegrasyonlar/odeme/': visuals.elektronik,
  '/tr/entegrasyonlar/yapay-zeka/': visuals.mcp,
  '/tr/entegrasyonlar/erp/': visuals.stok,
  '/tr/temalar/': visuals.temalar,
  '/tr/temalar/ozel-tema/': visuals.mcp,
  '/tr/ajanslar/': visuals.mcp,
  '/tr/magaza-tasima/': visuals.urunAktarimi,
  '/tr/kaynaklar/': visuals.kahve,
  '/tr/kaynaklar/baslangic/': visuals.kozmetik,
  '/tr/yardim/': visuals.siparis,
  '/tr/iletisim/': visuals.kahve,
};

/** Tema galerisi (/tr/temalar/) için sektör vitrin görselleri */
export const themeShowcaseVisuals: (VisualAsset & { label: string })[] = [
  { ...visuals.kozmetik, label: 'Kozmetik ve bakım' },
  { ...visuals.kahve, label: 'Gıda ve özel kahve' },
  { ...visuals.elektronik, label: 'Elektronik ve aksesuar' },
];

/** Blog yazıları için kapak görselleri (slug → görsel) */
export const blogVisuals: Record<string, VisualAsset> = {
  '2027-e-ticaret-sitesi-nasil-kurulur': visuals.temalar,
  'pazaryeri-entegrasyonu-nedir': visuals.pazaryerleri,
  'kargo-entegrasyonu-nedir': visuals.kargo,
  'e-fatura-entegrasyonu-e-ticaret': visuals.fatura,
  'excel-ile-urun-yukleme': visuals.urunAktarimi,
  'mcp-nedir-e-ticaret-temasi': visuals.mcp,
  'e-ticarette-geo-yapay-zeka-aramalari': visuals.seo,
  'e-ticarette-site-hizi-rust': visuals.elektronik,
  'kendi-siten-mi-pazaryeri-mi': visuals.kozmetik,
};

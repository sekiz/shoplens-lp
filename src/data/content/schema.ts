import type { Cta, Seo } from '../types';

/** İçerik sayfası şeması. Kurallar: docs/icerik/editor-kilavuzu.md */
export interface LinkItem { label: string; href: string; description?: string }

export type Section =
  /** Numaralı işlem adımları */
  | { type: 'steps'; title: string; intro?: string; items: { title: string; body: string }[] }
  /** Kart ızgarası (2–6 kart) */
  | { type: 'cards'; title: string; intro?: string; items: { title: string; body: string; link?: LinkItem }[] }
  /** Başlık + paragraf (+ madde listesi, bağlantı). tone 'dark' lacivert zeminli bölüm. */
  | { type: 'split'; title: string; body: string; bullets?: string[]; link?: LinkItem; tone?: 'light' | 'dark' }
  /** Kapsam ve sınırlar: neler var, neler yok / neye bağlı */
  | { type: 'scope'; title: string; includedTitle?: string; included: string[]; limitsTitle?: string; limits: string[] }
  /** Basit tablo */
  | { type: 'table'; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
  /** Bağlantı listesi */
  | { type: 'links'; title: string; intro?: string; items: LinkItem[] }
  /** Etkileşimli örnek: import = aktarım önizlemesi, seo = arama önizlemesi, theme = tema önizlemesi, orders = sipariş kartı, channels = kanal seçici */
  | { type: 'demo'; demo: 'import' | 'seo' | 'theme' | 'orders' | 'channels' };

export interface PageContent {
  /** Sonda eğik çizgiyle tam yol, ör. '/tr/platform/raporlar/' */
  path: string;
  /** Hero üstündeki turuncu etiket, ör. 'Platform' */
  eyebrow: string;
  /** Menü ve breadcrumb adı */
  navLabel: string;
  /** Breadcrumb'da ana sayfa ile bu sayfa arasındaki üst sayfa */
  parent?: { label: string; href: string };
  seo: Seo;
  h1: string;
  intro: string;
  /** Hero'daki ikinci eylem (ana eylem her zaman Demo talep et) */
  secondaryCta?: Cta;
  sections: Section[];
  faq?: { q: string; a: string }[];
  /** Kapanış bandı başlığı, ör. 'Kendi kataloğunla görelim.' */
  closingTitle: string;
  related?: LinkItem[];
  /** ready: yayına uygun · needs-data: çekirdek veri eksik, noindex */
  status: 'ready' | 'needs-data';
  /** Yayın öncesi beklenen girdiler (kimden, ne). Ziyaretçiye gösterilmez. */
  openItems?: string[];
  /** Ziyaretçiye gösterilmeyen editoryal not */
  editorNote?: string;
}

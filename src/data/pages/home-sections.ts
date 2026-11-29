/**
 * Ana sayfa 05 (Ürün aktarımı) ve 06 (SEO) bölümlerinin metinleri.
 * Sayısal örnek veriler src/data/sample.ts dosyasından okunur.
 */
import type { Cta } from '../types';
import { coat, importSample, store } from '../sample';

export const importSection = {
  id: 'aktarim-baslik',
  title: 'Kış koleksiyonun Excel’de mi?',
  lead: 'Canlı mağazanı riske atmadan aktar. Yeni SKU’ları, güncellenecek kayıtları ve hatalı satırları mağazana yazmadan önce önizle; yeni ürünler pasif eklenir, onayın olmadan yayına girmez.',
  cta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' } satisfies Cta,
  file: importSample.file,
  previewLabel: 'Aktarım önizlemesi',
  tableCaption: `${importSample.file} dosyasının aktarım önizlemesi (örnek veri)`,
  columns: { sku: 'SKU', product: 'Ürün', change: 'Değişiklik', status: 'Durum' },
  status: {
    update: 'Güncellenecek',
    add: 'Eklenecek',
    fix: 'Düzeltme gerekli',
  },
  footer: {
    pending: 'Aktarım için eksik fiyatı tamamla.',
    done: 'Önizleme güncellendi.',
    fixButton: 'Satırı düzelt',
    resetButton: 'Baştan dene',
  },
  fixForm: {
    label: 'Fiyat (₺)',
    placeholder: 'Örn. 1.250',
    confirm: 'Onayla',
    cancel: 'Vazgeç',
    errorRequired: 'Fiyatı gir.',
    errorInvalid: 'Geçerli bir fiyat gir. Örnek: 1.250 veya 1250,50',
    errorPositive: 'Fiyat sıfırdan büyük olmalı.',
    resultPrefix: 'Fiyat:',
  },
};

export const seoSection = {
  id: 'seo-baslik',
  title: 'Müşterin paltonu ararken.',
  body: 'Eksik başlıkları ve açıklamaları yayından önce yakala. Ürün başlığını ve meta açıklamasını düzenlerken arama önizlemesini doğrudan gör; site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
  cta: { label: 'SEO araçlarını incele', href: '/tr/platform/seo/' } satisfies Cta,
  form: {
    heading: 'Ürün bilgisi',
    titleLabel: 'SEO başlığı',
    titleValue: `${coat.fullName} | ${store.name}`,
    titleMax: 60,
    descLabel: 'Meta açıklama',
    descValue:
      'Soğuk günler için kemerli kesim, yumuşak dokulu kahverengi yün palto. Astarlı iç yapısı ve geniş cepleriyle şehirde sıcak ve şık bir kış geçir.',
    descMax: 160,
    urlLabel: 'Ürün adresi',
    url: `${store.domain}/urun/${coat.slug}`,
    overLimit: 'Sınırı aştın; arama sonucunda metin kısaltılarak gösterilir.',
  },
  preview: {
    heading: 'Örnek arama görünümü',
    siteName: store.name,
    note: 'Temsili görünüm. Arama motorları başlığı ve açıklamayı farklı gösterebilir.',
  },
};

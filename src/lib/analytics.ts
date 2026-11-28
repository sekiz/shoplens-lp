/**
 * Analitik olayları (brief §8). GTM dataLayer'a yazar; GTM yoksa sessizce birikir.
 * KİŞİSEL VERİ GÖNDERME: form alanlarının değerleri (ad, e-posta, telefon, mesaj) asla olaya eklenmez.
 *
 * Olaylar:
 *  generate_lead            — tamamlanmış demo talebi (ana dönüşüm)
 *  sample_panel_open        — "Örnek paneli keşfet"
 *  sample_order_open        — panelde #1048'e geçiş
 *  channel_select           — kanal seçimi { channel }
 *  integration_detail_click — sağlayıcı detayına geçiş { channel }
 *  theme_preview_run        — tema önizlemesi çalıştırıldı
 *  import_row_fix           — aktarım demosunda satır düzeltildi
 *  seo_preview_edit         — SEO demosunda metin değişti
 */
type Params = Record<string, string | number | boolean>;

declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  (window.dataLayer = window.dataLayer || []).push({ event, ...params });
}

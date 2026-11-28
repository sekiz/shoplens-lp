# ShopiLens — Türkçe pazarlama sitesi (Astro)

```bash
npm install
npm run dev      # http://localhost:4321/tr/
npm run build    # astro check + statik çıktı (dist/)
```

İşi devralıyorsan önce `DEVIR.md` dosyasını oku. Kaynak belgeler `docs/kaynak/` altında; tasarım değişkenleri brief §3'ten alınmıştır.

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/styles/tokens.css` | Tasarım değişkenleri: renk, Open Sans tipografi ölçeği, 1320px/12 sütun ızgara, hareket. |
| `src/data/sample.ts` | **Tek örnek veri kaynağı** (ATKI, #1048, ATK-104, 7 günlük dönem). Tüm demolar buradan okur. |
| `src/data/pages/*.ts` | Yayın metinleri. Ana sayfa: `home.ts` + `home-sections.ts`; demo formu: `demo.ts`. |
| `src/content/blog/*.md` | Blog yazıları (Markdown). Kurallar: `docs/icerik/blog-kilavuzu.md`. Yeni dosya eklemek yeni yazı yayınlar. |
| `src/data/navigation.ts` | Site haritası, üst menü, mobil menü, footer. |
| `src/data/links.ts` | Ürün ekibinden beklenen adresler (`null` = bağlantı gizlenir) ve `launch.openSignup`. |
| `src/data/pending.ts` | Metni gelmemiş sayfalar: noindex yer tutucu, sitemap dışı. |
| `src/data/seo.ts` | Kurum tanımı, AI tarayıcı politikası. |
| `src/components/home/` | Ana sayfa bölümleri 01–07; `ClosingCta.astro` 08. |
| `src/lib/analytics.ts` | dataLayer olayları (kişisel veri gönderilmez). |
| `docs/` | SEO ve GEO stratejisi, içerik taslakları (onay bekler), teknik denetim. |

## Kurallar

- **Ajans notları** (`editorNote`) yalnız `npm run dev` + `PUBLIC_SHOW_EDITOR_NOTES=true` iken görünür.
- **Lansman:** açık kayıt başlayınca `links.signup` doldurulup `launch.openSignup = true` yapılır.
- **Yeni sayfa metni gelince:** yolu `pending.ts`'ten çıkar, verisini `src/data/pages/` altına ekle, sayfasını oluştur.
- **Sağlayıcı ekleme:** `src/data/pages/integrations.ts` → `providers`. Detay sayfası kapsam verisi gelene kadar noindex.
- **Alan adı:** `SITE_URL` ortam değişkeni (canonical, sitemap, robots.txt, llms.txt).

## Yayın öncesi (brief §9)

- [ ] Demo formu hedefi: `src/data/pages/demo.ts` → `demoForm.endpoint` (boşken form hiçbir yere gönderilmez)
- [ ] Satıcı girişi adresi: `links.panel` (boşken "Giriş yap" gizli)
- [ ] Sağlayıcı kapsamları, fiyatlar, yasal metinler, gerçek tema demoları
- [ ] Marka dosyaları: amblem ve yazı logosu SVG, hero ve kapanış akrilik görselleri, ürün fotoğrafları
- [ ] Pazaryeri logolarının kullanım koşulları teyidi (kaynak: Wikimedia Commons)

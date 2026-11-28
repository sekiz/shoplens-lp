# Devir notu — ShopiLens pazarlama sitesi

Bu not işi devralan geliştirici içindir. Durum tarihi: 28.11.2026. Dal: `main`.

## 1. Beş dakikada başla

```bash
npm install
```

```bash
npm run dev
```

Site `http://localhost:4321/tr/` adresinde açılır. Gereken: Node.js 22.23.4 veya üstü.
Yayın derlemesi: `npm run build` (önce `astro check`, sonra statik çıktı `dist/`).

Okuma sırası:
1. `docs/kaynak/devir-briefi.md` — tasarım ve davranış şartnamesi (asıl kaynak).
2. `docs/kaynak/icerik-dosyasi.md` — ilk onaylı metinler (örnek mağaza kısmı brief ile güncellendi).
3. `README.md` — klasör yapısı ve kurallar.
4. `EKIP.md` — roller, yetkinlikler, skill'ler.
5. `docs/icerik/editor-kilavuzu.md` — metin kuralları ve yazılabilecek doğrulanmış yetenekler.
6. `docs/icerik/beklenen-girdiler.md` — ekiplerden beklenen 59 bilgi, öncelik sırasıyla.

## 2. Ne yapıldı

| Alan | Durum |
|---|---|
| Altyapı | Astro 7, TypeScript, kapsamlı CSS. Çerçeve ve CSS kütüphanesi yok. Statik çıktı. |
| Görsel sistem | Brief §3 değişkenleri `src/styles/tokens.css` içinde. Open Sans (kendi sunucumuzdan). |
| Ana sayfa | Brief §5'teki 8 bölümün tamamı, etkileşimli demolarla. |
| Demo formu | `/tr/demo/` — doğrulama, hata, yükleniyor ve başarı durumları. **Hedef adresi yok** (bkz. §4). |
| Tasarımı gelen iç sayfalar | `/tr/platform/siparis-stok/`, `/tr/hakkimizda/`. |
| İçerik sayfaları | 19 sayfa ortak şablonda (`src/components/ContentPage.astro`), metinler `src/data/content/`. |
| SEO | Başlık, açıklama, canonical, hreflang, JSON-LD grafiği, sitemap, robots.txt, paylaşım görseli. |
| GEO | `llms.txt`, `llms-full.txt`, AI tarayıcı politikası (`src/data/seo.ts`), kanonik tanım. |
| Blog | `/tr/blog/` — 9 yazı, Markdown (`src/content/blog/`), RSS (`/tr/blog/rss.xml`), BlogPosting ve FAQ yapısal verisi. Kurallar: `docs/icerik/blog-kilavuzu.md`. |
| Ölçüm | `src/lib/analytics.ts` dataLayer olayları. GTM kapsayıcısı henüz bağlı değil. |

### Sayfa durumu
- **Yayına uygun (sitemap'te, 21 sayfa):** ana sayfa, demo, hakkımızda, entegrasyon dizini, 7 platform sayfası, 4 entegrasyon kategorisi, özel tema, ajanslar, mağaza taşıma, kaynaklar, başlangıç rehberi, yardım.
- **Metni var ama arama motorlarına kapalı (`status: 'needs-data'`):** iletişim, tema galerisi.
- **Fiyatlar (`/tr/fiyatlar/`):** kendi tasarım sayfası var; paket adları ve bedeller **öneridir**, ticari onay bekliyor. Onay gelince `src/data/pages/pricing.ts` içinde `pricingPublished = true` yapılır. Rakip referansı ve hesap: `docs/icerik/fiyat-onerisi.md`.
- **Yer tutucu (metin yok):** gizlilik, çerezler, kullanım koşulları — hukuk metni bekliyor (`src/data/pending.ts`).
- **Entegrasyon dizini ve sağlayıcı sayfaları:** 64 sağlayıcı (50 yayında, 14 "Yakında"), yayındaki 50'sinin kendi sayfası var ve sitemap'te. Veri: `src/data/pages/integrations.ts` (kaynak: panel ekran görüntüleri). "Yakında" listesi öneridir; ürün ekibi teyit etmeli.
- **Sağlayıcı logoları eksik:** yalnız Trendyol, Hepsiburada ve Etsy var; diğerleri baş harfli kutuyla görünür. `src/assets/logos/providers/{slug}.svg` dosyası eklenince kendiliğinden görünür (dosya adları için `integrations.ts` içindeki `slug` / `logo` alanına bak).

## 3. Mimari kararlar

- **Metin veri dosyasında durur.** Bileşenlerde sabit metin yok. Ana sayfa: `src/data/pages/home.ts` ve `home-sections.ts`. İçerik sayfaları: `src/data/content/*.ts` (`PageContent` şeması).
- **Tek örnek veri kaynağı:** `src/data/sample.ts` (ATKI, #1048, ATK-104). Tüm demolar buradan okur.
- **Rota:** `src/pages/tr/[...page].astro` hem içerik sayfalarını hem yer tutucuları üretir. Kendi dosyası olan sayfalar (ana sayfa, sipariş-stok, demo, hakkımızda, entegrasyon dizini, sağlayıcı detayı) önceliklidir.
- **Bağlantılar sonda eğik çizgiyle** (`trailingSlash: 'always'`). `vercel.json` kök adresi `/tr/` adresine yönlendirir.
- **Eksik adresler** `src/data/links.ts` içinde `null`; `null` bağlantı sitede gizlenir ("Giriş yap" şu an bu yüzden görünmüyor).
- **Ajans notları** (`editorNote`, `openItems`) yalnız `npm run dev` ve `PUBLIC_SHOW_EDITOR_NOTES=true` iken görünür.
- **Lansman anahtarı:** `launch.openSignup` — açık kayıt başlayınca ana eylem "Mağazanı oluştur" olur.
- **İki sütunlu düzen 1200 px ve üstünde** (`75rem`); altında tek sütun.

## 4. Yayından önce mutlaka

1. **Demo formu hiçbir yere gönderilmiyor.** `src/data/pages/demo.ts` → `demoForm.endpoint` boş. Boşken form başarı ekranı gösterir ama veri iletmez. Bu hâliyle yayına çıkarsa talepler kaybolur.
2. **Alan adı:** `SITE_URL` ortam değişkeni verilmezse canonical ve sitemap yer tutucu adres (`www.shopilens.example`) kullanır.
3. **Yasal metinler** ve demo formundaki aydınlatma bağlantısı (`/tr/gizlilik/`).
4. **Çerez izni ve GTM:** İzin mekanizması yok. Analitik etiketleri izin sonrası çalışacak şekilde kurulmalı.
5. **Satıcı girişi adresi:** `links.panel`.

## 5. Geçici varlıklar (değiştirilecek)

| Varlık | Şu an | Beklenen |
|---|---|---|
| ShopiLens amblemi ve yazı logosu | `src/components/brand/Logo.astro` içinde elle çizim | Marka dosyasından SVG (02 çizimi, düz biten L) |
| Akrilik çerçeveler (hero, kapanış, iç sayfalar) | CSS ile çizim | Ajansın 3B görselleri |
| Ürün ve sayfa fotoğrafları | Ajans mockup'larından kesildi, düşük çözünürlük | Orijinal dosyalar; paketleme karelerinde kazak yerine palto |
| Pazaryeri logoları | Wikimedia Commons, tek renge çevrildi (`src/assets/logos/`) | Markaların kullanım koşulları teyidi |
| Paylaşım görseli | `scripts/generate-brand-images.cjs` ile üretildi | Marka onaylı görsel |
| Örnek alan adı `atki.com.tr` | Tema demosunda görünüyor | Gerçek bir siteye ait olmadığı teyidi |

## 6. Açık kararlar (ürün sahibinden)

- Kargo, e-fatura ve ödeme sayfaları sağlayıcı adı olmadan yayında kalsın mı?
- Yardım merkezi yalnız yönlendirme yapıyor; destek kanalı gelene kadar yayında kalsın mı?
- Ana sayfanın SEO başlığı iki iç sayfayla aynı anahtar kelimelere oynuyor (`docs/seo/strateji.md`); değişsin mi?
- "Hakkımızda" üst menüye girsin mi? (Şu an yalnız footer'da; brief'teki menüde yok.)
- AI eğitim botlarına izin açık (`src/data/seo.ts` → `aiCrawlerPolicy.training`); marka ve hukuk kararı.

## 7. Bilinen eksikler

- Diğer platform sayfalarının (katalog, aktarım, raporlar, SEO, e-ticaret sitesi) özel tasarımı gelmedi; ortak şablonda duruyorlar.
- Tema detay sayfaları (`/tr/temalar/{tema}`) ve müşteri hikâyeleri rotası yok; veri gelince eklenecek.
- `docs/teknik/denetim.md` ilk sürümün denetimidir; bulgularının çoğu giderildi ama rapor güncellenmedi.
- `docs/seo/strateji.md` içinde eski örnek mağaza adı (Kil Atölye) ve eski rota (`/tr/kaynaklar/baslangic-rehberi`) geçiyor; sitede geçerli olan ATKI ve `/tr/kaynaklar/baslangic/`.
- `docs/geo/icerik-taslaklari.md` taslaktır; sayfalara giren hâli denetimden geçmiş olandır.
- Otomatik test paketi depoda yok. Kabul testleri (brief §10) geliştirme sırasında Playwright betikleriyle elle koşuldu.
- Barındırma kurulmadı. `vercel.json` hazır; Vercel'e bağlamak yeterli.

## 8. Sık yapılacak işler

| İş | Nerede |
|---|---|
| Metin değiştirmek | `src/data/pages/*.ts`, `src/data/content/*.ts` |
| Yeni içerik sayfası | `src/data/content/` altına `PageContent` nesnesi ekle; rota kendiliğinden oluşur |
| Sayfayı arama motorlarına açmak | İlgili nesnede `status: 'ready'` |
| Sağlayıcı eklemek | `src/data/pages/integrations.ts` → `providers` |
| Eksik adresi bağlamak | `src/data/links.ts` |
| Renk, yazı, ölçü | `src/styles/tokens.css` |
| Menü ve footer | `src/data/navigation.ts` |
| Yeni blog yazısı | `src/content/blog/` altına `.md` dosyası ekle; dosya adı adres olur. Ön bilgi alanları `src/content.config.ts` içinde doğrulanır |
| Yeni tasarımı uygulamak | Sayfaya özel dosya aç (örnek: `src/pages/tr/platform/siparis-stok.astro`); metni veri dosyasında bırak |

## 9. Depo notları

- `icerik-sayfalari` dalı `main` ile aynı noktadadır; silinebilir.
- `.claude/skills/ui-ux-pro-max/` üçüncü taraf bir tasarım bilgi tabanıdır (MIT). Kullanım kuralı `EKIP.md` içinde: brief ve `tokens.css` her zaman önce gelir.
- `CLAUDE.md` Claude Code oturumlarının başta okuduğu kısa kural özetidir.

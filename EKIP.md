# ShopiLens web ekibi — roller ve yetkinlikler

Bu dosya ShopiLens pazarlama sitesinde çalışan ekibin (insan ve AI ajan) rol tanımıdır.
Bir işi kime vereceğini, o rolün hangi belgeyi okuyup hangi skill'i kullanacağını ve işin ne zaman "bitti" sayılacağını buradan bulursun.
Bir ajana görev verirken ilgili rol bölümünü olduğu gibi brief'e ekle.

## Ortak kurallar (her rol için bağlayıcı)

| Konu | Kural | Kaynak |
|---|---|---|
| Marka sesi | Satıcıya "sen". Üstünlük ve hız iddiası yok. Ürün adı ShopiLens. Ana dönüşüm "Demo talep et". | `docs/icerik/editor-kilavuzu.md` §1 |
| İddialar | Yalnız doğrulanmış yetenekler yazılır. Fiyat, süre, sağlayıcı adı, otomasyon iddiası teyitsiz yazılmaz. | `docs/icerik/editor-kilavuzu.md` §2 |
| Eksik veri | Yayın metninde yer tutucu yok; eksik bilgi `openItems` alanına yazılır. | `docs/icerik/editor-kilavuzu.md` §3 |
| Görsel sistem | Renk, yazı, ızgara ve hareket yalnız `src/styles/tokens.css` değişkenleriyle. Serif yok. | Devir brief'i §3 |
| Örnek veri | ATKI, #1048, ATK-104 kahverengi yün palto, ₺3.250. Tek kaynak `src/data/sample.ts`. | Devir brief'i §7 |
| Metin yeri | Metin bileşende değil veri dosyasında durur (`src/data/pages`, `src/data/content`). | `README.md` |
| Erişilebilirlik | WCAG 2.2 AA. Tek H1, görünür odak, 44 px hedef, renge ek metin, `prefers-reduced-motion`. | Devir brief'i §8 |
| Teslim | `npm run build` 0 hata. 360, 390, 768, 1024, 1440 px'te taşma ve kırık bağlantı yok. | Devir brief'i §10 |

## Skill envanteri

| Skill | Nerede | Ne için |
|---|---|---|
| `ui-ux-pro-max` | Projede: `.claude/skills/ui-ux-pro-max/` | Stil, yerleşim, UX kuralı ve bileşen deseni araştırması. 67 stil, 96 palet, 57 yazı eşleşmesi, 99 UX kuralı içeren aranabilir veritabanı. |
| `design:design-critique` | Oturum eklentisi | Ekran veya sayfa için kullanılabilirlik, hiyerarşi ve tutarlılık eleştirisi. |
| `design:accessibility-review` | Oturum eklentisi | WCAG 2.1 AA denetimi: kontrast, klavye, dokunma hedefi, ekran okuyucu. |
| `design:ux-copy` | Oturum eklentisi | Mikro metin: buton, hata mesajı, boş durum, form etiketi. |
| `design:design-handoff` | Oturum eklentisi | Tasarımdan geliştirmeye devir şartnamesi: değişkenler, durumlar, kırılım noktaları. |
| `design:design-system` | Oturum eklentisi | Tasarım sistemi denetimi ve bileşen belgeleme. |
| `design:user-research`, `design:research-synthesis` | Oturum eklentisi | Araştırma planı ve bulgu sentezi. |
| `image-generation:image-generation` | Oturum eklentisi | Görsel üretim istemi yazımı (ürün fotoğrafı, akrilik arka plan). |
| `dataviz` | Oturum | Grafik ve panel görselleştirme kuralları. |
| `code-review`, `simplify`, `security-review` | Oturum | Kod incelemesi, sadeleştirme, güvenlik taraması. |

"Oturum eklentisi" olanlar depoda değil, Claude oturumunda tanımlıdır; oturumda yoksa o adım elle yapılır.

### `ui-ux-pro-max` kullanım kuralı
Bu skill genel tasarım bilgisidir; ShopiLens'in tasarım sistemi değildir. Önerileri ile brief çelişirse **brief ve `tokens.css` kazanır**:
renk paleti, yazı ailesi ve stil önerileri (ör. glassmorphism, serif eşleşmeleri) uygulanmaz. Skill şunlar için kullanılır:
bölüm sırası ve dönüşüm desenleri, UX kuralları (erişilebilirlik, dokunma, form, hareket), bileşen durumları, teslim öncesi kontrol listesi.

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "form validation error" --domain ux -n 5
```

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "pricing page" --domain landing -n 3
```

## Roller

### 1. Head of Product (yönetici / orkestratör)
- **Görev:** İşi parçalara böler, rollere dağıtır, çelişkileri çözer, kabul ölçütünü doğrular, yayına alır.
- **Yetkinlikler:** Kapsam ve öncelik yönetimi, brief yazımı, paralel iş planlama, risk ve iddia yönetimi, karar kaydı.
- **Okur:** Devir brief'i, `README.md`, `docs/icerik/beklenen-girdiler.md`.
- **Çıktı:** Görev brief'leri, karar notları, yayın öncesi kontrol listesi.
- **Bitti ölçütü:** Brief §10'daki yedi kabul adımı geçer; açık kararlar kullanıcıya tek tek sorulmuştur.

### 2. İçerik editörü
- **Görev:** Sayfa metinlerini `PageContent` şemasına göre yazar.
- **Yetkinlikler:** Türkçe metin yazarlığı, bilgi mimarisi, dönüşüm odaklı yazım, kaynaklı ve iddiasız anlatım, sayfa şablonlarına uyum.
- **Skill:** `design:ux-copy` (mikro metin).
- **Okur:** `docs/icerik/editor-kilavuzu.md`, `src/data/content/schema.ts`, `docs/seo/strateji.md`, `docs/geo/icerik-taslaklari.md`.
- **Yazar:** `src/data/content/*.ts`, `src/data/pages/*.ts`.
- **Bitti ölçütü:** Yasak sözcük ve yer tutucu yok; her olgu kılavuz §2'de; `openItems` dolu.

### 3. SEO stratejisti
- **Görev:** Anahtar kelime haritası, başlık ve açıklamalar, iç bağlantı planı, teknik SEO önceliği.
- **Yetkinlikler:** Türkiye e-ticaret arama niyeti, yamyamlık (cannibalization) önleme, yapısal veri, site haritası ve canonical, Search Console ve GA4 ölçümü.
- **Okur / yazar:** `docs/seo/strateji.md`, `src/lib/schema.ts`, `astro.config.mjs`.
- **Bitti ölçütü:** Başlık ≤ 60, açıklama 140–160 karakter; benzersiz H1; sayfa başına en az 3 iç bağlantı; arama hacimleri "doğrulanacak" olarak işaretli, uydurma sayı yok.

### 4. GEO stratejisti (AI yanıt motorları)
- **Görev:** ShopiLens'in ChatGPT, Perplexity, Claude ve Google AI özetlerinde doğru ve kaynaklı görünmesi.
- **Yetkinlikler:** Kanonik varlık tanımı, alıcı sorusu haritalama, doğrudan yanıt yazımı, `llms.txt`, AI tarayıcı politikası, site dışı sinyaller.
- **Okur / yazar:** `docs/geo/strateji.md`, `docs/geo/icerik-taslaklari.md`, `src/lib/llms.ts`, `src/data/seo.ts`.
- **Bitti ölçütü:** Her SSS yanıtı tek başına okunur ve doğru; kanonik tanım her yerde aynı; `llms.txt` yalnız yayındaki sayfaları içerir.

### 5. Yönetici editör ve uyum denetçisi
- **Görev:** Tüm metni iddia uyumu, marka sesi, SEO, GEO ve tutarlılık açısından denetler ve düzeltir.
- **Yetkinlikler:** Olgu doğrulama, hukuki risk sezgisi, terim tutarlılığı, Türkçe yazım ve dilbilgisi, betikle toplu kontrol.
- **Çıktı:** `docs/icerik/denetim-raporu.md`, `docs/icerik/beklenen-girdiler.md`.
- **Bitti ölçütü:** Çıkarılan her ifade, kimin teyit edeceğiyle raporda; otomatik kontrol 0 sorun.

### 6. Product designer (UI/UX)
- **Görev:** Ajans tasarımını bileşen ve durum düzeyinde netleştirir; eksik ekranları sistemle tutarlı tasarlar.
- **Yetkinlikler:** Bilgi hiyerarşisi, etkileşim tasarımı, durum tasarımı (boş, hata, yükleniyor, başarı), duyarlı yerleşim, ürün ekranı sadeleştirme.
- **Skill:** `ui-ux-pro-max` (desen ve UX kuralı araştırması), `design:design-critique`, `design:design-handoff`, `design:design-system`.
- **Okur:** Devir brief'i §2–§6, `src/styles/tokens.css`, `docs/teknik/denetim.md`.
- **Bitti ölçütü:** Her bileşenin tüm durumları tanımlı; yeni değer eklenmişse `tokens.css` içinde; mobil sıra brief'e uygun.

### 7. Marketing designer
- **Görev:** Paylaşım görseli, kampanya görselleri, ürün fotoğrafı ve marka varlıkları.
- **Yetkinlikler:** Marka uygulaması, fotoğraf yönü, görsel hiyerarşi, sosyal önizleme ölçüleri, logo kullanım koşulları.
- **Skill:** `image-generation:image-generation`, `ui-ux-pro-max` (landing desenleri).
- **Yazar:** `public/og/`, `public/brand/`, `src/assets/`, `scripts/generate-brand-images.cjs`.
- **Bitti ölçütü:** Örnek ürün her görselde aynı (kahverengi yün palto); görsel üzerinde metin yok; alternatif metin yazılı.

### 8. Kıdemli frontend ve CSS geliştirici
- **Görev:** Astro bileşenleri, şablonlar, rotalar; tasarımın birebir ve erişilebilir uygulanması.
- **Yetkinlikler:** Astro 7, TypeScript, kapsamlı (scoped) CSS, ızgara ve kapsayıcı sorguları, `astro:assets`, anlamlı HTML, klavye ve odak yönetimi, ilerlemeli geliştirme.
- **Skill:** `ui-ux-pro-max` (UX kuralları ve teslim kontrol listesi), `code-review`, `simplify`.
- **Okur:** `README.md`, `src/styles/tokens.css`, `src/components/ContentPage.astro`.
- **Bitti ölçütü:** `npm run build` 0 hata; bileşende sabit renk veya ölçü yok; JS'siz içerik okunur.

### 9. Motion designer
- **Görev:** Hareketin anlam taşıdığı yerleri tasarlar: sipariş ilerlemesi, seçim, önizlemedeki değişiklik.
- **Yetkinlikler:** Zamanlama ve yumuşatma, FLIP geçişleri, CSS ve Web Animations API, performanslı özellikler (transform, opacity).
- **Skill:** `ui-ux-pro-max --domain ux` (animasyon kuralları).
- **Kural:** Okuma alanı sabit kalır. Hero döngüsü 7 sn ve durdurulabilir. Görünür alan dışında durur. Hareket azaltmada son durum doğrudan gösterilir.
- **Bitti ölçütü:** `prefers-reduced-motion` ile aynı içerik okunur; yerleşim kayması yok.

### 10. Erişilebilirlik ve performans denetçisi
- **Görev:** Yayın öncesi WCAG ve Core Web Vitals denetimi.
- **Yetkinlikler:** Kontrast ölçümü, klavye ve ekran okuyucu testi, ARIA desenleri, font ve görsel yükleme stratejisi, Playwright ile otomatik kontrol.
- **Skill:** `design:accessibility-review`, `ui-ux-pro-max --domain ux`.
- **Çıktı:** `docs/teknik/denetim.md`.
- **Bitti ölçütü:** Kritik ve yüksek bulgu kalmadı; her bulguda dosya, kanıt ve düzeltme var.

### 11. Ölçüm ve analitik uzmanı
- **Görev:** Olay planı, GTM kurulumu, çerez izni, dönüşüm raporu.
- **Yetkinlikler:** GA4 olay modeli, Consent Mode, KVKK'ya uygun veri en azaltma, huni analizi.
- **Okur / yazar:** `src/lib/analytics.ts`, `docs/seo/strateji.md` (ölçüm bölümü).
- **Bitti ölçütü:** Ana dönüşüm `generate_lead`; hiçbir olayda kişisel veri yok; izin öncesi etiket çalışmıyor.

### 12. QA ve kabul testi
- **Görev:** Brief §10'daki kullanıcı yollarını her teslimde dener.
- **Yetkinlikler:** Playwright senaryoları, çok genişlikte taşma testi, bağlantı taraması, form hata ve başarı testi.
- **Bitti ölçütü:** Yedi kabul adımı geçti; sonuç tablosu teslim notunda.

## Çalışma akışı

1. **Brief:** Head of Product işi böler; her role bu dosyadaki bölümünü ve ilgili kaynakları verir.
2. **Üretim:** Editörler ve geliştiriciler kendi dosyalarında paralel çalışır; ortak dosyaya iki rol aynı anda yazmaz.
3. **Denetim:** Metin için rol 5, arayüz için rol 10, kod için `code-review`.
4. **Kabul:** Rol 12 kullanıcı yollarını dener; derleme temizse `main` dalına alınır.
5. **Kayıt:** Eksik girdiler `docs/icerik/beklenen-girdiler.md` dosyasına, çıkarılan iddialar denetim raporuna yazılır.

# ShopiLens GEO stratejisi

> Kapsam: ShopiLens’in ChatGPT, Perplexity, Google AI Overviews / AI Mode, Gemini, Copilot ve Claude yanıtlarında doğru tanımlanması ve kaynak olarak gösterilmesi.
> Durum: Strateji önerisi. Buradaki örnek metinler `icerik-taslaklari.md` ile birlikte onaya sunulur; onaylanmadan yayına girmez.
> Hazırlanma: 2026-11-28 · Dayanak: `src/data/pages/*.ts` (onaylı metin), `src/data/pending.ts`, `src/data/links.ts`.

**Dürüst çerçeve:** Üretken arama motorlarının hangi kaynağı seçeceği kontrol edilemez; yanıtlar modele, oturuma, konuma ve zamana göre değişir. Bu belge görünürlük ihtimalini artıran ve yanlış tanımlanma riskini azaltan çalışmaları anlatır. Belirli bir yanıtta yer alma, alıntılanma veya sıralama garantisi vermez; sitede ve dış kanallarda da böyle bir vaat kullanılmaz.

---

## 1. Mevcut durum ve en büyük açık

| Konu | Durum | GEO etkisi |
| --- | --- | --- |
| Ana sayfa, 7 platform sayfası, entegrasyon dizini | Onaylı metin var, indekslenebilir | Kategori sorularına (“Excel’den ürün yükleme”, “SEO denetimi”) yanıt verebilir. |
| Sağlayıcı listesi (`providers`) | Boş, ürün ekibinden bekleniyor | **En büyük açık.** “Trendyol ile entegre altyapı hangisi?” gibi en yüksek niyetli sorular sağlayıcı adı ister. Liste yokken ShopiLens bu yanıtlarda adaylık bile kazanamaz. |
| Pazaryeri / kargo / e-fatura / ödeme alt sayfaları | `pending.ts` içinde, noindex | Sağlayıcı bazlı soruları yanıtlayacak sayfalar henüz yok. |
| Fiyatlar, mağaza taşıma, özel tema ve MCP, partner programı | `pending.ts` içinde, noindex | “Fiyatı ne kadar?”, “Mağazamı taşıyabilir miyim?”, “Ajans olarak tema geliştirebilir miyim?” soruları yanıtsız kalır. Model boşluğu üçüncü taraf kaynaklarla ya da uydurma bilgiyle doldurabilir. |
| Açık kayıt | Kapalı (`launch.openSignup = false`), ana eylem “Demo talep et” | Yanıtlarda “ücretsiz dene” gibi yanlış bilgi çıkmaması için kayıt durumunun sitede açıkça yazılması gerekir. |

**Öncelik sırası (önerilen):** 1) sağlayıcı listesi ve işlem tabloları → 2) `/tr/entegrasyonlar/pazaryeri` → 3) `/tr/fiyatlar` (fiyat yayımlanmayacaksa bile “nasıl fiyatlandırılır / nasıl teklif alınır” sayfası) → 4) `/tr/temalar/ozel-tema` → 5) `/tr/magaza-tasima`.

---

## 2. Varlık (entity) tanımı: ShopiLens nasıl anlatılır?

Modeller bir markayı, farklı kaynaklarda tekrar eden aynı tanımdan öğrenir. Bu yüzden aşağıdaki cümleler site, `llms.txt`, JSON-LD `description`, basın bülteni, dizin profilleri ve partner sayfalarında **kelimesi kelimesine aynı** kullanılmalıdır. Yalnızca onaylı metindeki yeteneklere dayanır.

### 2.1 Kanonik tanım (tek cümle)

> **ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.**

### 2.2 Kısa varyant (≈ 15 kelime; dizin profilleri, sosyal medya biyografisi, `alternateName` yok)

> ShopiLens; kendi mağazanı kurduğun, pazaryeri, kargo ve fatura bağlantılarını yönettiğin e-ticaret platformu.

### 2.3 Orta varyant (meta açıklama, basın bülteni ilk paragrafı)

> ShopiLens, Türkçe bir e-ticaret platformudur. Satıcı kendi markasıyla bir temadan mağaza açar, ürünlerini CSV veya XLSX dosyasından önizleyerek aktarır, pazaryeri, kargo, e-fatura ve ödeme hizmetlerini bağlar. Siparişleri, stokları, satış ve finans özetlerini ShopiLens üzerinden izler.

### 2.4 Uzun varyant (Hakkında sayfası, `llms-full.txt`, Wikidata açıklama kaynağı)

> ShopiLens, Türkçe bir e-ticaret platformudur. Satıcılar kendi e-ticaret sitelerini hazır bir temayla açar; ana sayfayı bölüm ve bloklarla düzenler, mağazayı gerçek ürünleriyle önizleyip yayına alır.
> Ürünler CSV veya XLSX dosyasından aktarılabilir: dosya önizlenir, sütunlar ürün adı, SKU, fiyat ve stok gibi alanlarla eşleştirilir, yeni ürünler, var olan SKU’lar ve hatalı satırlar mağazaya yazılmadan önce gösterilir. Yeni ürünler pasif olarak eklenir; eksik alanlar tamamlandıktan sonra yayına alınır.
> Entegrasyon dizininde pazaryeri, kargo, e-fatura ve ödeme sağlayıcılarının hangi işlemleri desteklediği ve aktarım yönü listelenir. Siparişlerin geldiği kanal, stok kaydı ve iç notlar sipariş ekranında izlenir; satış ve finans özetleri incelenir, sipariş kayıtları dışa aktarılır.
> Site haritası, canonical adresler ve yapısal veri platform tarafından yönetilir; Google Tag Manager desteklenir ve tema denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini gösterir.
> Ajanslar, geliştirme araçlarını MCP ile bağlayıp CLI ile bir geliştirme kopyası üzerinde özel tema ve bölüm geliştirir; değişikliği gerçek ürünlerle önizler. Mağaza sayfaları Rust tabanlı bir tema motoruyla oluşturulur.

### 2.5 Tutarlılık kuralları

- Ad her zaman **ShopiLens** (büyük S, büyük L, “i” ile). “Shoplens”, “ShopLens”, “Shopi Lens” yazımları kullanılmaz. Depo adı `shoplens-lp` olduğu için kod/URL tarafında da yanlış yazımın metne sızmaması kontrol edilmeli. Benzer adlı başka ürünlerle karışma riski ölçümde ayrıca izlenir (bkz. §7).
- Kategori adı: **“e-ticaret platformu”** (alt tanım: “e-ticaret altyapısı” eş anlamlı olarak sorgu metinlerinde kullanılabilir; ana tanımda tek terim kalır).
- Tanımda yer almayanlar: fiyat, ücretsiz deneme, açık kayıt, müşteri sayısı, hız/performans rakamı, belirli sağlayıcı adları. Bunlar onaylandıkça tanıma değil, ilgili sayfadaki tarihli olgu tablosuna eklenir.
- “En hızlı”, “sınırsız”, “tek tıkla”, “Türkiye’nin en iyi…” gibi ifadeler hiçbir varyantta yer almaz. (Kanıtlanamayan üstünlük ifadeleri modeller tarafından genelde reklam olarak ayıklanır; yanlışsa marka güvenini zedeler.)

### 2.6 JSON-LD ve llms.txt için iyileştirme önerileri (diğer mühendisin işine ek, tekrar değil)

- `Organization.description`, `SoftwareApplication.description`, `llms.txt` ilk paragrafı: §2.1 kanonik cümle, birebir.
- `SoftwareApplication`: `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`, `inLanguage: "tr"`. Fiyat onaylanana kadar `offers`, gerçek değerlendirme olmadan `aggregateRating`/`review` **eklenmesin** (doğrulanamayan işaretleme hem Google politikasına aykırı hem de modellerin yanlış fiyat/puan aktarmasına yol açar).
- `featureList`: yalnızca onaylı yetenekler (CSV/XLSX ürün aktarımı ve alan eşleştirme; pazaryeri, kargo, e-fatura, ödeme entegrasyonları; sipariş ve stok takibi; satış ve finans özeti, sipariş dışa aktarma; tema SEO denetimi; site haritası, canonical, yapısal veri; Google Tag Manager; MCP ve CLI ile tema geliştirme).
- `Organization.sameAs`: yalnızca gerçekten açılmış profiller (LinkedIn, GitHub, Wikidata vb.). Boş veya planlanan profil eklenmesin.
- `FAQPage`: yalnızca sayfada **görünen** SSS için ve görünen metinle birebir aynı. Not: Google, 2023’ten beri SSS zengin sonucunu çoğu site için göstermiyor; işaretlemenin değeri artık içeriğin makine tarafından ayrıştırılmasıdır, görsel sonuç beklenmemeli.
- `BreadcrumbList` adları `navigation.ts` etiketleriyle aynı olmalı (“Excel ve CSV ile aktarım”, “Entegrasyon dizini” vb.).
- `llms.txt` / `llms-full.txt`: yalnızca indekslenebilir sayfalar listelensin; `pending.ts` sayfaları ve `editorNote` içerikleri girmesin. Büyük motorların `llms.txt`’yi kullandığına dair resmi bir taahhüt yok; düşük maliyetli bir ek olarak görülmeli, ana yatırım değil.
- `robots.txt`: **arama/getirme** botları (OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User, Bingbot) ile **eğitim** botları (GPTBot, ClaudeBot, CCBot, Google-Extended belirteci) ayrı değerlendirilmeli. Arama botlarını engellemek alıntılanmayı doğrudan keser. Google-Extended engellemesi AI Overviews’u etkilemez; AI Overviews Googlebot ile taranan içeriği kullanır. Eğitim botlarına izin verme kararı hukuk/ürün kararıdır.
- Sayfalara görünür “Son güncelleme: [tarih]” ve JSON-LD `dateModified`; sitemap `lastmod` değeri yalnızca içerik gerçekten değiştiğinde güncellensin.

---

## 3. Alıcıların yapay zekâ asistanlarına sorduğu sorular

Sütunlar: **Soru** (gerçekçi kullanıcı ifadesi) · **Niyet** · **Yanıtlaması gereken sayfa** · **Şu an yanıtlanabiliyor mu?**
“Hayır” olanlar, ilgili sayfa ya da veri (sağlayıcı listesi, fiyat) gelene kadar boş kalır; boşluğu doldurmak için sitede tahmin yazılmaz.

| # | Soru | Niyet | Sayfa | Durum |
| --- | --- | --- | --- | --- |
| 1 | Trendyol ve Hepsiburada ile entegre çalışan e-ticaret altyapısı hangisi? | Karşılaştırma | `/tr/entegrasyonlar/pazaryeri` | Hayır: sağlayıcı listesi bekleniyor |
| 2 | Excel’den ürün yükleyebildiğim e-ticaret sitesi | Özellik arama | `/tr/platform/urun-aktarimi` | Evet |
| 3 | Kendi e-ticaret sitemi nasıl kurarım, hangi platformu kullanmalıyım? | Kategori | `/tr/platform/e-ticaret-sitesi` | Evet |
| 4 | Pazaryerinde satıyorum, kendi sitemi de açmak istiyorum. Siparişleri tek yerde nasıl toplarım? | Problem | `/tr/platform/siparis-stok` + `/tr/entegrasyonlar` | Kısmen (sağlayıcı kapsamı bekleniyor) |
| 5 | CSV ile toplu ürün yüklerken var olan ürünlerin üzerine yazılmasını nasıl önlerim? | Problem | `/tr/platform/urun-aktarimi` | Evet (önizleme, var olan SKU’lar) |
| 6 | Toplu ürün yüklemede ürünler hemen yayına çıkar mı? | Özellik | `/tr/platform/urun-aktarimi` | Evet (pasif eklenir) |
| 7 | E-fatura entegrasyonu olan e-ticaret platformları | Özellik arama | `/tr/entegrasyonlar/e-fatura` | Hayır: sayfa ve sağlayıcılar bekleniyor |
| 8 | Kargo entegrasyonu olan e-ticaret altyapısı (Yurtiçi, Aras, MNG…) | Özellik arama | `/tr/entegrasyonlar/kargo` | Hayır |
| 9 | Türkiye’de sanal POS / ödeme entegrasyonu olan e-ticaret sitesi | Özellik arama | `/tr/entegrasyonlar/odeme` | Hayır |
| 10 | Pazaryeri stoklarımı kendi sitemle nasıl eşitlerim? | Problem | `/tr/entegrasyonlar/pazaryeri` + `/tr/platform/siparis-stok` | Hayır: işlem kapsamı bekleniyor |
| 11 | SEO uyumlu e-ticaret altyapısı hangisi? | Kategori | `/tr/platform/seo` | Evet (sıralama garantisi olmadan) |
| 12 | E-ticaret sitesinde canonical ve site haritasını kendim mi ayarlamalıyım? | Bilgi | `/tr/platform/seo` + sözlük | Evet |
| 13 | Google Tag Manager kurulabilen e-ticaret platformu | Özellik | `/tr/platform/seo` | Evet |
| 14 | E-ticaret sitemden satış ve finans raporunu Excel’e nasıl alırım? | Özellik | `/tr/platform/raporlar` | Kısmen (dışa aktarma formatı bekleniyor) |
| 15 | Varyantlı ürünleri (beden, renk) yönetebileceğim e-ticaret sitesi | Özellik | `/tr/platform/urun-katalog` | Kısmen (varyant var; seçenek ayrıntısı bekleniyor) |
| 16 | Ürün açıklaması ve görseli eksik ürünleri toplu nasıl bulurum? | Problem | `/tr/platform/urun-katalog` | Evet |
| 17 | Ajans olarak müşterime özel e-ticaret teması geliştirebileceğim platform | Ajans | `/tr/temalar/ozel-tema` + `/tr/ajanslar` | Kısmen: ana sayfada var, alt sayfa bekleniyor |
| 18 | MCP destekleyen e-ticaret platformu var mı? / Yapay zekâ ile tema geliştirme | Ajans / geliştirici | `/tr/temalar/ozel-tema` | Kısmen (ana sayfa bölümü) |
| 19 | Temayı canlı mağazayı bozmadan gerçek ürünlerle nasıl test ederim? | Ajans | `/tr/temalar/ozel-tema` | Kısmen |
| 20 | Rust ile yazılmış e-ticaret tema motoru | Geliştirici | Tema motoru rehberi (`links.themeEngineGuide`) | Kısmen: rehber bağlantısı bekleniyor |
| 21 | Başka bir platformdan mağazamı taşımak istiyorum, ürün ve siparişlerim ne olur? | Geçiş | `/tr/magaza-tasima` | Kısmen (ana sayfa SSS); sayfa bekleniyor |
| 22 | ShopiLens nedir? | Marka | `/tr/` (tanım bloğu) | Taslak hazır |
| 23 | ShopiLens fiyatları ne kadar? Ücretsiz deneme var mı? | Marka / ticari | `/tr/fiyatlar` | Hayır: fiyat ve kayıt durumu bekleniyor |
| 24 | ShopiLens Trendyol entegrasyonu var mı? | Marka + sağlayıcı | Sağlayıcı sayfası (`/tr/entegrasyonlar/pazaryeri/...`) | Hayır |
| 25 | ShopiLens ile [rakip platform] arasındaki fark ne? | Karşılaştırma | Karşılaştırma sayfası (öneri, §4.6) | Hayır |
| 26 | ShopiLens güvenilir mi, kullananların yorumları neler? | Güven | Dış kanallar (§6), referans sayfası | Hayır: bağımsız yorum yok |
| 27 | ShopiLens’e nasıl kayıt olurum / demo nasıl alınır? | İşlem | `/tr/demo` | Kısmen: sayfa bekleniyor |
| 28 | Küçük bir seramik/el yapımı ürün markası için hangi e-ticaret altyapısı uygun? | Segment | `/tr/platform/e-ticaret-sitesi` (Kil Atölye kurgusal örneğiyle) | Kısmen |
| 29 | E-ticaret sitemde siparişe ekip içi not ekleyebilir miyim? | Özellik | `/tr/platform/siparis-stok` | Evet |
| 30 | E-arşiv fatura kesebilen e-ticaret platformu | Özellik | `/tr/entegrasyonlar/e-fatura` | Hayır: e-arşiv kapsamı onaylı metinde yok |

**Uygulama notu:** Bu 30 soru, §7’deki ölçüm panelinin de soru setidir. Ürün ve satış ekibinden gerçek demo görüşmelerinde duyulan sorular üç ayda bir eklenmelidir.

---

## 4. Alıntılanan içerik kalıpları

Üretken motorlar, bir soruya doğrudan, bağlamından koparıldığında da doğru kalan cümleleri alıntılamayı tercih eder. ShopiLens sayfaları için uygulanacak kalıplar:

### 4.1 Önce doğrudan yanıt
Her sayfanın H1’inden hemen sonraki ilk 1–2 cümle, sayfanın yanıtladığı soruyu **marka adıyla** yanıtlamalı. Mevcut giriş metinleri “sen” diliyle iyi; ancak çoğu “ShopiLens” adını içermiyor. Alıntılanan cümle tek başına okunduğunda kime ait olduğu anlaşılmalı.

- Mevcut: “CSV veya XLSX dosyanı önizle. Yeni ürünleri, var olan SKU’ları ve hatalı satırları mağazana yazmadan önce incele.”
- Önerilen ek cümle (taslak): “ShopiLens’te ürünlerini CSV veya XLSX dosyasından aktarabilirsin; yeni ürünler pasif olarak eklenir.”

### 4.2 Taranabilir olgular
Kısa, tek iddialı maddeler: “Desteklenen dosya türleri: CSV, XLSX.” “Yeni ürünlerin durumu: pasif.” “Platformun yönettiği alanlar: site haritası, canonical, yapısal veri.” Her madde ayrı bir alıntı adayıdır.

### 4.3 Soru–yanıt blokları
Her sayfada 3–5 SSS (taslaklar `icerik-taslaklari.md` içinde). Soru, kullanıcının asistana yazdığı ifadeye yakın olmalı; yanıt ilk cümlede “Evet/Hayır/Şu şekilde” ile başlamalı.

### 4.4 Desteklenen işlemler tablosu (entegrasyon sayfaları için zorunlu)
`Provider.operations` verisi hazır olduğunda her sağlayıcı için aynı şablon:

| İşlem | Destek | Aktarım yönü | Not |
| --- | --- | --- | --- |
| [işlem adı: ürün ekibinden] | [Var / Yok / Planlanıyor] | [ShopiLens → sağlayıcı / sağlayıcı → ShopiLens / iki yönlü] | [paket koşulu: ürün ekibinden] |

Tablonun altına: “Son güncelleme: [tarih]”. Tablolar, “X ile entegre mi?” sorularında en sık alıntılanan biçimdir; “Yok” satırları da güven sinyalidir, gizlenmemeli.

### 4.5 Tarih ve sürüm
Entegrasyon kapsamı, tema motoru ve CLI/MCP araçları değişen bilgiler. Görünür güncelleme tarihi, CLI sürüm numarası ve bir değişiklik günlüğü (`/tr/kaynaklar` altında) modellerin bilgiyi güncel kabul etmesine yardım eder. Tarihsiz entegrasyon iddiaları eskidiğinde yanlış yanıt üretir.

### 4.6 Karşılaştırma ve “nasıl seçilir” içerikleri
“[Rakip] ile ShopiLens” sayfaları yalnızca doğrulanabilir, tarihli, iki tarafın da kamuya açık bilgisine dayanarak yazılmalı; rakibi kötüleyen ya da üstünlük iddia eden dil kullanılmamalı. Daha güvenli başlangıç: tarafsız “E-ticaret platformu seçerken sorulacak 10 soru” rehberi (`/tr/kaynaklar`), içinde ShopiLens’in yanıtları.

### 4.7 Kurgusal örnekler
Kil Atölye ve Kobalt Sürahi kurgusal demo örnekleridir. Model bunları gerçek müşteri sanabilir; her kullanımda görünür “Örnek mağaza / kurgusal” etiketi ve JSON-LD’de müşteri/referans olarak işaretlenmeme şartı.

### 4.8 Kaçınılacaklar
Metni yalnızca görselde/animasyonda vermek; SSS’yi kapalı akordeonda JavaScript ile sonradan yüklemek (Astro statik çıktı bu riski düşürüyor, korunmalı); tek sayfada aynı soruyu farklı yanıtlarla tekrarlamak; editör notlarının canlıya sızması.

---

## 5. Sayfa–soru eşlemesi özeti

| Sayfa | Birincil sorular (§3 no) | Gereken ek |
| --- | --- | --- |
| `/tr/` | 22, 3, 4 | “ShopiLens nedir?” tanım bloğu |
| `/tr/platform` | 3, 4, 22 | Yetenek özeti listesi + SSS |
| `/tr/platform/e-ticaret-sitesi` | 3, 28 | SSS; alan adı sorusu için onay |
| `/tr/platform/urun-katalog` | 15, 16 | SSS; varyant ayrıntısı |
| `/tr/platform/urun-aktarimi` | 2, 5, 6 | SSS; örnek dosya; satır sınırı onayı |
| `/tr/platform/siparis-stok` | 4, 10, 29 | SSS; kanal kapsamı |
| `/tr/platform/raporlar` | 14 | SSS; dışa aktarma formatı onayı |
| `/tr/platform/seo` | 11, 12, 13 | SSS; yapısal veri türleri onayı |
| `/tr/entegrasyonlar` | 1, 7, 8, 9, 24 | Sağlayıcı listesi + işlem tabloları |
| `/tr/entegrasyonlar/*` (bekleyen) | 1, 7–10, 24, 30 | Sayfa metni |
| `/tr/temalar/ozel-tema` (bekleyen) | 17, 18, 19 | Sayfa metni; MCP/CLI sürüm bilgisi |
| `/tr/fiyatlar` (bekleyen) | 23 | Fiyat veya teklif süreci; kayıt durumu |
| `/tr/magaza-tasima` (bekleyen) | 21 | Sayfa metni |
| `/tr/demo` (bekleyen) | 27 | Sayfa metni |

---

## 6. Site dışı sinyaller

Modeller bir markayı yalnızca kendi sitesinden değil, bağımsız kaynaklardaki tutarlı bahislerden tanır. Sıra, gerçekçi ulaşılabilirliğe göredir.

1. **Kendi kontrolündeki profiller (hemen):** LinkedIn şirket sayfası, GitHub organizasyonu (CLI, tema başlangıç projesi, örnek tema), varsa npm paketi ve MCP sunucusu için ilgili MCP kayıt/dizinleri. Hepsinde §2.2 kısa tanım ve aynı ad yazımı. Geliştirici araçlarının herkese açık README’leri, “MCP destekleyen e-ticaret platformu” sorularında doğrudan kaynak olabilir.
2. **Partner sayfaları:** Entegrasyon kurulan pazaryeri, kargo, e-fatura ve ödeme sağlayıcılarının “çözüm ortakları / entegratörler” listeleri. Yalnızca resmi olarak listelenme sağlandığında kullanılır: [resmi partner listeleri: iş geliştirme ekibinden]. Ajans partnerlerinin portfolyo sayfalarında “ShopiLens ile geliştirildi” ifadesi ve bağlantısı.
3. **Yazılım dizinleri ve inceleme siteleri:** Uluslararası (G2, Capterra/GetApp gibi) ve Türkçe yazılım karşılaştırma dizinleri. Profil bilgisi §2 ile birebir; yorumlar yalnızca gerçek kullanıcılardan, teşvikli yorumlar dizin kurallarına uygun şekilde ve açıkça belirtilerek. Sahte veya ekip içi yorum yazılmaz. Şikâyet platformlarındaki marka sayfaları izlenir ve yanıtlanır; modeller bu sayfaları “güvenilir mi?” sorularında kaynak gösterebilir.
4. **Basın ve bağımsız içerik:** Türk teknoloji ve girişim medyasında lansman / açık kayıt haberi, ajansların vaka yazıları, e-ticaret etkinliklerinde konuşmalar. Bülten §2.3 orta tanımla açılmalı ve yalnızca onaylı yetenekleri içermeli.
5. **Wikidata ve Wikipedia hazırlığı:**
   - **Wikidata:** Bağımsız kaynaklarda (basın, dizin) en az birkaç güvenilir bahis oluştuktan sonra öğe açılabilir: örnek nitelikler: “instance of: e-commerce platform / software”, resmi web sitesi, kuruluş tarihi [ürün ekibinden], geliştirici [şirket unvanı: ürün ekibinden], programlama dili (tema motoru için Rust, onaylı), arayüz dili Türkçe. Her ifade için kaynak gösterilmeli.
   - **Wikipedia:** Kayda değerlik bağımsız, güvenilir ve ikincil kaynaklarda kapsamlı haberi gerektirir. Şirketin ya da ajansın kendi maddesini yazması çıkar çatışmasıdır ve silinme riski yüksektir. Şimdilik hedef değil; yapılacak iş, ileride bağımsız bir yazarın kullanabileceği doğrulanabilir kaynakların oluşmasıdır.
6. **Tutarlılık denetimi:** Tüm dış profillerde ad, tanım, web adresi ve logo üç ayda bir kontrol edilir. Eski veya çelişen tanım, modellerde çelişen yanıt demektir.

---

## 7. Yapay zekâ görünürlüğünü ölçme

Kesin ve tam bir ölçüm aracı yok; aşağıdakiler birlikte yön gösterir.

### 7.1 Soru paneli (aylık)
- §3’teki 30 soru; motorlar: ChatGPT (arama açık), Perplexity, Google AI Overviews / AI Mode, Gemini, Microsoft Copilot, Claude (web arama açık).
- Koşullar: Türkçe, Türkiye konumu, mümkünse oturumsuz/yeni oturum. Yanıtlar deterministik olmadığından her soru en az 3 kez çalıştırılır.
- Kaydedilecekler: tarih, motor, model/sürüm (görünüyorsa), ShopiLens anıldı mı, ShopiLens alan adı kaynak olarak gösterildi mi, hangi sayfa, **doğruluk** (her iddia onaylı metinle uyumlu mu), anılan diğer platformlar, ton.
- Metrikler: anılma oranı, alıntılanma oranı, doğruluk oranı, rakiplere göre görünürlük payı. Lansman öncesi taban ölçüm alınmalı; yeni bir marka için başlangıç değerinin sıfıra yakın olması beklenir.
- Araç: elle tutulan tablo yeterli başlangıçtır. Ticari “AI görünürlük” araçları ölçeklendirme için değerlendirilebilir; örneklem ve yöntemleri sorgulanmalı.

### 7.2 Yanlış bilgi takibi
Panelde çıkan yanlış iddialar (uydurma fiyat, desteklenmeyen sağlayıcı, “ücretsiz” ifadesi, benzer adlı başka ürünle karıştırma) ayrı listelenir; kaynağı bulunur ve ilgili sayfada açık bir olgu cümlesiyle düzeltilir. Motorların geri bildirim düğmeleri de kullanılır.

### 7.3 Trafik
- Analitikte yönlendirenler: `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai` vb. ve `utm_source=chatgpt.com` gibi otomatik parametreler için ayrı kanal grubu.
- Google Search Console AI Overviews tıklamalarını genel web sonuçları içinde raporlar, ayrı göstermez; bu bir sınırlamadır. Bing Webmaster Tools’un sunduğu yapay zekâ/Copilot raporları varsa takip edilir.
- Dönüşüm: AI kaynaklı ziyaretlerden “Demo talep et” tamamlanma oranı.

### 7.4 Tarama günlükleri
Sunucu/CDN günlüklerinde OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-User, Claude-SearchBot, Bingbot, Googlebot ziyaret sıklığı ve hangi sayfaları istediği. Bir sayfa hiç taranmıyorsa alıntılanması da beklenemez.

### 7.5 Gözden geçirme ritmi
Aylık panel + trafik; üç aylık soru seti güncellemesi ve dış profil denetimi; her büyük sayfa yayını (sağlayıcı listesi, fiyatlar) sonrası 4–6 hafta içinde ek panel turu.

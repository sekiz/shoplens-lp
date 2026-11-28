# ShopiLens — Türkçe SEO stratejisi

> **Kime:** Ajans içerik + SEO ekibi · **Kapsam:** `/tr/` altındaki tüm yayındaki ve bekleyen rotalar · **Tarih:** 28.11.2026
> **Kaynaklar:** `src/data/pages/*.ts`, `src/data/navigation.ts`, `src/data/pending.ts`, `src/data/links.ts`, `astro.config.mjs`, `src/layouts/BaseLayout.astro`
> Bu belge `src/` altında hiçbir değişiklik yapmaz. Koda dokunan maddeler, ilgili mühendise iş olarak iletilmek üzere ayrıca işaretlenmiştir (**[geliştirme]**).

## 0. Önce okunacaklar

**Marka kuralları (her başlık, açıklama ve sayfa metni için geçerli)**

| Kural | Uygulama |
| --- | --- |
| Satıcıya "sen" diye hitap et | "Mağazanı kur", "ürünlerini aktar". Asla "siz/sizin" yok. |
| İşi ve sonucunu söyle | "CSV dosyanı önizle, hatalı satırları yazmadan önce gör." |
| Kanıtlanamayan üstünlük ifadesi yok | **Yasak:** "en hızlı", "en iyi", "sınırsız", "tek tıkla", "1 günde", "%100", "anında". "Tek panel" yerine "aynı panel" tercih edilir. |
| Ürün adı | Her zaman **ShopiLens** (ShopLens, Shopilens, SHOPILENS değil). |
| Arama sırası garantisi yok | "Google'da ilk sayfa", "üst sıralara çık" gibi ifadeler yok. "Mağazanı arama için hazırla" çizgisi korunur. |
| Fiyat / ücretsiz paket / açık kayıt doğrulanmadı | "Ücretsiz dene", "hemen kaydol", "ücretsiz deneme", fiyat rakamı **yok**. `launch.openSignup = false`. |
| Ana dönüşüm | **"Demo talep et"** (`/tr/demo`). İkincil: "Örnek mağazayı gez", "Entegrasyonumu bul". |
| Kurgusal örnekler | **Kil Atölye** (örnek mağaza) ve **Kobalt Sürahi** (örnek ürün) kurgusaldır; her görünümde "Örnek" etiketiyle gösterilir, müşteri referansı gibi sunulmaz. |
| Entegrasyon iddiaları | `providers[]` listesi şu an **boş**. Ürün ekibi onaylamadan hiçbir sağlayıcı adı (Trendyol, Hepsiburada, Yurtiçi Kargo vb.) "destekleniyor" diye yazılmaz. Anahtar kelime olarak hedeflemek ≠ metinde destek iddiası. |

**Hacim notu:** Bu belgedeki hiçbir anahtar kelime için arama hacmi verilmemiştir. Tüm hacimler **"doğrulanacak (Search Console / Ahrefs)"** durumundadır. Önceliklendirme; ticari niyet, ürün kapsamı ve rakiplerin bu sorgular için ayrı sayfa ayırıp ayırmadığı (kasım 2026 SERP kontrolü) üzerinden yapılmıştır.

**Rakip konumlandırma gözlemi (kasım 2026, örnekleme amaçlı)**

| Rakip | Gözlem | ShopiLens için çıkarım |
| --- | --- | --- |
| ideasoft | Ayrı "pazaryeri entegrasyonu" açılış sayfası, sağlayıcı başına yardım sayfaları (ör. "Trendyol Entegrasyonu"), "e-ticaret sitesi" ürün sayfası; "1 günde", "50.000+ firma" gibi iddialar. | Sağlayıcı başına sayfa standart. Bizim farkımız: iddia yerine **desteklenen işlem tablosu**. |
| ikas | `/tr/entegrasyonlar`, `/tr/pazaryeri-entegrasyonlari`, "e-ticaret sitesi kurma rehberi" (blog); "yazılım bilgisi gerekmez" mesajı. | Kategori + rehber kombinasyonu bilgi sorgularını topluyor; `/tr/kaynaklar` altında karşılığı gerekli. |
| Ticimax | Çok sayıda "e-ticaret sitesi nasıl kurulur / gerekenler" blog yazısı; kampanya odaklı başlıklar. | Bilgi niyetli sorgularda içerik derinliği şart; kampanya dili bizim marka sesimize uymaz. |
| T-Soft | Trendyol bağlantısı aramalarda çoğunlukla üçüncü taraf entegratör sayfalarıyla çıkıyor. | Sağlayıcı sayfalarında platformun kendi bağlantısını net anlatmak fark yaratır. |
| Shopify | Türkçe arayüz var; yerel pazaryeri/e-fatura için uygulama mağazasına dayanıyor. | "shopify alternatifi türkiye" sayfasında yerel entegrasyon kapsamı (onaylı olanlar) öne çıkar. |

Rakip iddiaları yalnız gözlemdir; karşılaştırma sayfalarında kullanılacak her bilgi tarihli kaynakla yeniden doğrulanır (bkz. §3).

---

## 1. Anahtar kelime haritası

**Kanibalizasyonu önleme ilkesi:** "e-ticaret sitesi kurma" tek bir sayfaya (`/tr/platform/e-ticaret-sitesi`) atanır. Ana sayfa marka + "e-ticaret altyapısı/platformu", rehber ise bilgi niyetli "nasıl kurulur" varyantlarını alır.

Niyet kısaltmaları: **T** = ticari araştırma, **İ** = işlem (dönüşüm), **B** = bilgi, **N** = navigasyon/marka. Hacim sütunu: tümü **doğrulanacak (Search Console / Ahrefs)**.

### 1.1 Yayındaki sayfalar

| Rota | Birincil anahtar kelime | İkincil / uzun kuyruk | Niyet | Hacim |
| --- | --- | --- | --- | --- |
| `/tr/` | e-ticaret altyapısı | e-ticaret platformu; hazır e-ticaret sitesi; e-ticaret paketi; pazaryeri entegrasyonlu e-ticaret sitesi; shopilens | T / N | doğrulanacak |
| `/tr/platform` | e-ticaret yazılımı | e-ticaret yönetim paneli; online mağaza yönetimi; e-ticaret sistemi; mağaza ve pazaryeri yönetimi | T | doğrulanacak |
| `/tr/platform/e-ticaret-sitesi` | e-ticaret sitesi kurma | e-ticaret sitesi açmak; kendi e-ticaret siteni kur; markalı online mağaza açma; internet mağazası kurma; e-ticaret sitesi kurmak için gerekenler | T | doğrulanacak |
| `/tr/platform/urun-katalog` | ürün katalog yönetimi | varyantlı ürün ekleme; e-ticaret ürün kategorileri düzenleme; ürün özellikleri yönetimi; ürün açıklaması eksik kontrolü | T / B | doğrulanacak |
| `/tr/platform/urun-aktarimi` | excel ile ürün yükleme | toplu ürün yükleme; csv ile ürün aktarma; xlsx ürün içe aktarma; e-ticaret ürün yükleme şablonu; sku ile stok güncelleme | T / B | doğrulanacak |
| `/tr/platform/siparis-stok` | sipariş ve stok yönetimi | e-ticaret stok takibi; pazaryeri sipariş yönetimi; çok kanallı stok yönetimi; sipariş takip sistemi | T | doğrulanacak |
| `/tr/platform/raporlar` | e-ticaret satış raporları | e-ticaret finans raporu; sipariş dışa aktarma excel; satış analizi e-ticaret; mağaza raporlama | T / B | doğrulanacak |
| `/tr/platform/seo` | e-ticaret seo | e-ticaret sitesi seo ayarları; ürün sayfası seo; google tag manager e-ticaret kurulumu; yapısal veri ürün; e-ticaret site haritası | T / B | doğrulanacak |
| `/tr/entegrasyonlar` | e-ticaret entegrasyonları | e-ticaret entegrasyon listesi; pazaryeri kargo e-fatura entegrasyonu; e-ticaret api entegrasyonu; entegrasyon nedir e-ticaret | T | doğrulanacak |

### 1.2 Bekleyen sayfalar (`pending.ts`)

| Rota | Birincil anahtar kelime | İkincil / uzun kuyruk | Niyet | Hacim |
| --- | --- | --- | --- | --- |
| `/tr/entegrasyonlar/pazaryeri` | pazaryeri entegrasyonu | trendyol entegrasyonu*; hepsiburada entegrasyonu*; n11 entegrasyonu*; amazon türkiye entegrasyonu*; pazaryeri stok senkronizasyonu; pazaryeri sipariş entegrasyonu | T | doğrulanacak |
| `/tr/entegrasyonlar/kargo` | kargo entegrasyonu | e-ticaret kargo entegrasyonu; kargo takip entegrasyonu; yurtiçi kargo entegrasyonu*; aras kargo entegrasyonu*; kargo barkodu oluşturma | T | doğrulanacak |
| `/tr/entegrasyonlar/e-fatura` | e-fatura entegrasyonu | e-arşiv fatura entegrasyonu*; e-ticaret e-fatura; pazaryeri e-fatura entegrasyonu; e-fatura entegratörü; siparişten otomatik fatura* | T | doğrulanacak |
| `/tr/entegrasyonlar/odeme` | ödeme entegrasyonu | sanal pos entegrasyonu*; e-ticaret ödeme sistemi; iyzico entegrasyonu*; paytr entegrasyonu*; ödeme altyapısı e-ticaret | T | doğrulanacak |
| `/tr/temalar` | e-ticaret temaları | e-ticaret sitesi teması; hazır e-ticaret tasarımı; mobil uyumlu e-ticaret teması; e-ticaret tema örnekleri | T | doğrulanacak |
| `/tr/temalar/ozel-tema` | özel e-ticaret teması | e-ticaret tema geliştirme; mcp ile tema geliştirme; e-ticaret tema cli; rust tema motoru; ajans için e-ticaret tema | T / B | doğrulanacak |
| `/tr/ajanslar` | e-ticaret ajans partner programı | e-ticaret partner programı; ajanslar için e-ticaret altyapısı; e-ticaret ajansı iş birliği; müşteri mağazası yönetimi | T | doğrulanacak |
| `/tr/fiyatlar` | shopilens fiyatları | e-ticaret paket fiyatları; e-ticaret altyapısı fiyat; e-ticaret sitesi maliyeti | T / N | doğrulanacak |
| `/tr/magaza-tasima` | e-ticaret platform değiştirme | e-ticaret site taşıma; mağaza taşıma; altyapı değişikliği seo kaybı; shopify'dan geçiş*; ürünleri başka platforma taşıma | T | doğrulanacak |
| `/tr/kaynaklar` | e-ticaret rehberi | e-ticaret kaynakları; e-ticarete başlama; online satış rehberi | B | doğrulanacak |
| `/tr/kaynaklar/baslangic-rehberi` | e-ticaret sitesi nasıl kurulur | e-ticarete nasıl başlanır; e-ticaret sitesi kurmak için gerekenler; e-ticaret sitesi açma adımları; etbis kaydı**; mesafeli satış sözleşmesi** | B | doğrulanacak |
| `/tr/demo` | shopilens demo | e-ticaret demo talebi; e-ticaret platformu demo; shopilens satış | İ / N | doğrulanacak |
| `/tr/iletisim` | shopilens iletişim | shopilens destek; shopilens telefon | N | doğrulanacak |
| `/tr/gizlilik`, `/tr/cerezler`, `/tr/kullanim-kosullari` | — (hedeflenmez) | — | N | — |

\* Sağlayıcı adı içeren anahtar kelimeler yalnız ürün ekibi o sağlayıcıyı `providers[]` listesinde onayladıktan sonra metne girer; o zamana kadar kategori sayfası genel kalır.
\*\* Yasal içerikler hukuk ekibi onayından geçer; tavsiye değil bilgilendirme dili kullanılır.

### 1.3 Karşılaştırma / alternatif sorguları (yeni sayfalar için, bkz. §3)

| Hedef sorgu | İkincil | Niyet |
| --- | --- | --- |
| ikas alternatifi | ikas yerine ne kullanılır; ikas vs shopilens; ikas'tan taşıma | T |
| shopify alternatifi türkiye | türkiye için shopify alternatifi; shopify türkiye pazaryeri entegrasyonu; shopify'dan geçiş | T |
| ticimax alternatifi | ticimax vs ikas vs shopilens; ticimax'ten taşıma | T |
| ideasoft alternatifi | ideasoft'tan geçiş; ideasoft karşılaştırma | T |
| t-soft alternatifi | t-soft'tan geçiş | T |
| woocommerce alternatifi | woocommerce'den hazır altyapıya geçiş | T |
| e-ticaret altyapısı karşılaştırma | en uygun e-ticaret altyapısı (yalnız sorgu olarak; metinde "en" iddiası yok); hazır altyapı mı açık kaynak mı | T / B |

---

## 2. SEO başlık ve meta açıklama incelemesi

**Ölçüt:** başlık ≤ 60 karakter (marka ekiyle birlikte), açıklama 140–160 karakter. Uzunluklar Türkçe karakterler dahil karakter sayısıdır.

### 2.1 Bulgular (mevcut durum)

| Rota | Mevcut başlık (krk) | Mevcut açıklama (krk) | Sorun |
| --- | --- | --- | --- |
| `/tr/` | ShopiLens \| E-ticaret sitesi ve pazaryeri entegrasyonları (57) | 153 | Uzunluk uygun. "e-ticaret sitesi" ile `/tr/platform/e-ticaret-sitesi` sayfası çakışıyor; e-fatura ve ödeme eksik; CTA yok. |
| `/tr/platform` | Platform \| ShopiLens (20) | 101 | Başlıkta anahtar kelime yok, çok kısa. Açıklama kısa. |
| `/tr/platform/e-ticaret-sitesi` | E-ticaret sitesi kurma \| ShopiLens (34) | 111 | Başlık iyi ama kısa (niteleyici eklenebilir). Açıklamada "e-ticaret sitesi kurma" geçmiyor; kısa. |
| `/tr/platform/urun-katalog` | Ürün ve katalog \| ShopiLens (27) | 111 | "yönetim" kelimesi yok; açıklama kısa. |
| `/tr/platform/urun-aktarimi` | Excel ve CSV ile aktarım \| ShopiLens (36) | 113 | "ürün yükleme / toplu ürün" geçmiyor (arama dili "aktarım"dan çok "yükleme"). Açıklama kısa. |
| `/tr/platform/siparis-stok` | Sipariş ve stok \| ShopiLens (27) | 115 | "yönetim/takip" yok; açıklama kısa. |
| `/tr/platform/raporlar` | Satış raporları \| ShopiLens (27) | **89** | Açıklama çok kısa; "e-ticaret" niteleyicisi yok. |
| `/tr/platform/seo` | SEO ve ölçümleme \| ShopiLens (28) | 127 | "e-ticaret seo" yok; açıklama kısa. |
| `/tr/entegrasyonlar` | Entegrasyon dizini \| ShopiLens (30) | 116 | "dizin" arama dili değil; "e-ticaret entegrasyonları" yok; açıklama kısa. |
| Bekleyen tüm sayfalar | `{title} \| ShopiLens` | **boş** | Şu an noindex olduğundan sorun değil; yayın öncesi her biri için metin şart. |

**Yapısal not:** Platform sayfalarında meta açıklama `intro` metninden otomatik türetiliyor (`page()` yardımcısı, `platform.ts`). Intro'lar sayfa üstü için doğru uzunlukta ama meta için kısa kalıyor. **Öneri [geliştirme]:** `PlatformPage` tipine isteğe bağlı `seoDescription` alanı eklensin; boşsa `intro`'ya düşsün. Böylece sayfa metnine dokunmadan meta açıklama ayrı yönetilir.

**H1 notu:** H1'ler marka sesinde ("Kataloğunu satışa hazırla.") ve anahtar kelime içermiyor. Bu bilinçli bir tercih olarak korunabilir; o durumda anahtar kelime **başlık etiketi + intro'nun ilk cümlesi + ilk H2** üçlüsünde taşınmalı. Öneriler buna göre yazıldı.

### 2.2 Öneriler — **öneri — onay bekler**

Tüm satırlar marka kurallarına göre kontrol edildi (sen dili, üstünlük ifadesi yok, fiyat/kayıt vaadi yok, sağlayıcı adı yok).

| Rota | Önerilen başlık (krk) | Önerilen meta açıklama (krk) | Durum |
| --- | --- | --- | --- |
| `/tr/` | ShopiLens \| E-ticaret altyapısı ve pazaryeri entegrasyonu (57) | Kendi e-ticaret siteni kur, ürünlerini Excel’den aktar. Pazaryeri, kargo, e-fatura ve ödeme bağlantılarını ShopiLens ile aynı panelden yönet. Demo talep et. (156) | öneri — onay bekler |
| `/tr/platform` | E-ticaret yazılımı: mağaza, sipariş, stok \| ShopiLens (53) | Mağazanı bir temayla aç, ürünlerini içe aktar, satış kanallarını bağla. Siparişini, stoğunu ve satış raporlarını ShopiLens panelinden takip et. (143) | öneri — onay bekler |
| `/tr/platform/e-ticaret-sitesi` | E-ticaret sitesi kurma: kendi markanla sat \| ShopiLens (54) | Kendi e-ticaret siteni kur: bir tema seç, koleksiyonlarını yerleştir, mağazanı gerçek ürünlerinle önizle. Ziyaretçin mağazana geldiğinde markanı görsün. (152) | öneri — onay bekler |
| `/tr/platform/urun-katalog` | Ürün ve katalog yönetimi: varyant, kategori \| ShopiLens (55) | Ürün, varyant ve kategorilerini düzenle. Eksik açıklama, özellik, görsel ve SEO alanlarını bul; kataloğunu tamamlayıp ürünlerini satışa hazırla. (144) | öneri — onay bekler |
| `/tr/platform/urun-aktarimi` | Excel ile toplu ürün yükleme (CSV, XLSX) \| ShopiLens (52) | Ürünlerini Excel’den aktar: CSV veya XLSX dosyanı önizle, sütunları eşleştir. Yeni ürünleri, var olan SKU’ları ve hatalı satırları yazmadan önce gör. (149) | öneri — onay bekler |
| `/tr/platform/siparis-stok` | Sipariş ve stok yönetimi \| ShopiLens (36) | Siparişin hangi kanaldan geldiğini ve hangi aşamada olduğunu gör. Ürünlerin stok durumunu kontrol et, ekibin için iç not ekle, düzeltmeyi gözden geçir. (151) | öneri — onay bekler |
| `/tr/platform/raporlar` | E-ticaret satış raporları ve finans özeti \| ShopiLens (53) | Mağazanın satış ve finans özetlerini incele, incelemek istediğin dönemin siparişlerini belirle. Ayrıntılı analiz için sipariş kayıtlarını dışa aktar. (149) | öneri — onay bekler |
| `/tr/platform/seo` | E-ticaret SEO araçları ve ölçümleme \| ShopiLens (47) | Ürün başlık ve açıklamalarını tamamla. Site haritası, canonical ve yapısal veri platformda; tema SEO denetimi eksik başlık ve alt metinleri gösterir. (149) | öneri — onay bekler |
| `/tr/entegrasyonlar` | E-ticaret entegrasyonları: pazaryeri, kargo \| ShopiLens (55) | Pazaryeri, kargo, e-fatura ve ödeme entegrasyonlarını incele. Kullandığın sağlayıcıyı seç; desteklenen işlemleri ve aktarım yönünü ShopiLens dizininde gör. (155) | öneri — onay bekler |
| `/tr/entegrasyonlar/pazaryeri` | Pazaryeri entegrasyonu: sipariş ve stok \| ShopiLens (51) | Satış yaptığın pazaryerini mağazana bağla. Her pazaryeri bağlantısının sipariş, ürün ve stok tarafında hangi işlemleri desteklediğini ShopiLens’te incele. (154) | öneri — onay bekler |
| `/tr/entegrasyonlar/kargo` | Kargo entegrasyonu: gönderi takibi \| ShopiLens (46) | Kargo şirketini mağazana bağla. Siparişten gönderiye uzanan adımları ve her kargo bağlantısının desteklediği işlemleri ShopiLens entegrasyon dizininde gör. (155) | öneri — onay bekler |
| `/tr/entegrasyonlar/e-fatura` | E-fatura ve e-arşiv entegrasyonu \| ShopiLens (44) | Siparişlerin için fatura adımını entegratörünle bağla. Hangi e-fatura ve e-arşiv sağlayıcısının hangi işlemleri desteklediğini ShopiLens’te incele. (147) | öneri — onay bekler (e-arşiv kapsamı ürün ekibince doğrulanacak) |
| `/tr/entegrasyonlar/odeme` | Ödeme entegrasyonu ve sanal POS \| ShopiLens (43) | Mağazanda kullanacağın ödeme altyapısını seç. Ödeme ve sanal POS bağlantılarının desteklediği işlemleri ShopiLens entegrasyon dizininde karşılaştır. (148) | öneri — onay bekler ("sanal POS" kapsamı doğrulanacak) |
| `/tr/temalar` | E-ticaret temaları ve tema galerisi \| ShopiLens (47) | Mağazana uygun e-ticaret temasını seç. Ana sayfa, koleksiyon ve ürün sayfasını örnek mağazada gez; bölüm ve bloklarla vitrinini markana göre düzenle. (149) | öneri — onay bekler (örnek mağaza bağlantısı `links.demoStore` gelince) |
| `/tr/temalar/ozel-tema` | Özel e-ticaret teması: MCP ve CLI \| ShopiLens (45) | Ajansın ya da geliştiricin MCP ve CLI ile temana özel bölüm hazırlasın. Değişikliği geliştirme kopyasında gerçek ürünlerle gör, hazır olduğunda yayınla. (152) | öneri — onay bekler |
| `/tr/ajanslar` | E-ticaret ajans partner programı \| ShopiLens (44) | Müşterilerin için ShopiLens mağazaları kur, özel tema geliştir, mevcut mağazaları taşı. Partner programının kapsamını incele ve ekibimizle görüş. (145) | öneri — onay bekler (program kapsamı netleşince) |
| `/tr/fiyatlar` | Fiyatlar ve paketler \| ShopiLens (32) | ShopiLens kapsamını ürün sayın, satış kanalların ve entegrasyon ihtiyacına göre birlikte değerlendirelim. Demo talep et, ihtiyacını netleştirelim. (146) | öneri — onay bekler (fiyat yayımlanana kadar rakam, "ücretsiz" yok) |
| `/tr/magaza-tasima` | E-ticaret mağaza taşıma ve platform geçişi \| ShopiLens (54) | Mevcut mağazanı ShopiLens’e taşı. Ürün dosyanı, satış kanallarını, URL yönlendirmelerini ve korunması gereken kayıtları geçiş görüşmesinde planlayalım. (151) | öneri — onay bekler (URL yönlendirme kapsamı doğrulanacak) |
| `/tr/kaynaklar` | E-ticaret rehberleri ve kaynaklar \| ShopiLens (45) | E-ticaret sitesi kurma, ürün aktarımı, pazaryeri ve SEO üzerine rehberleri oku. Mağazanı kurarken ve büyütürken ihtiyaç duyacağın adımları incele. (146) | öneri — onay bekler |
| `/tr/kaynaklar/baslangic-rehberi` | E-ticaret sitesi nasıl kurulur: adım adım \| ShopiLens (53) | E-ticaret siteni adım adım kur: temanı seç, ürünlerini aktar, ödeme, kargo ve e-fatura bağlantılarını yap, yayına almadan önce mağazanı kontrol et. (147) | öneri — onay bekler |
| `/tr/demo` | Demo talep et \| ShopiLens (25) | ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden görmek için demo talep et. Mağaza kurulumu, entegrasyonlar ve geçiş kapsamını konuşalım. (146) | öneri — onay bekler |
| `/tr/iletisim` | İletişim \| ShopiLens (20) | ShopiLens ekibine ulaş. Demo ve satış talepleri ile ajans iş birlikleri için iletişim kanallarını gör; mevcut mağazan için yardım merkezine git. (144) | öneri — onay bekler |

Kısa başlıklar (`/tr/demo`, `/tr/iletisim`, `/tr/fiyatlar`) navigasyon niyetli olduğu için bilinçli olarak kısa bırakıldı.

### 2.3 Teknik SEO bulguları (metin dışı) — **[geliştirme]**

| # | Bulgu | Öneri | Öncelik |
| --- | --- | --- | --- |
| T1 | Bekleyen sayfalar `noindex, nofollow` ile üretiliyor (`[...pending].astro`). Menüden en çok bağlantı alan sayfalar (pazaryeri, demo, fiyatlar) link değerini kesiyor. | `noindex, follow` yapılsın. | P0 |
| T2 | `SITE_URL` yoksa canonical/sitemap `https://www.shopilens.example` oluyor. | Yayın ortamında `SITE_URL` zorunlu; derleme yoksa hata versin. | P0 |
| T3 | Kökten `/tr/`'ye yönlendirme `Astro.redirect(…, 301)` ile; statik çıktıda bu gerçek 301 değil, meta-refresh HTML üretir. | Barındırma katmanında (CDN/sunucu) gerçek 301 tanımlansın. | P0 |
| T4 | JSON-LD yalnız ana sayfada (FAQPage). | Ana sayfa: `Organization` + `WebSite`. Tüm alt sayfalar: `BreadcrumbList`. Ürün sayfaları için `SoftwareApplication` — **`offers`/fiyat ve `aggregateRating` olmadan** (doğrulanmadı). Gerçek SSS olan sayfalarda `FAQPage`. | P1 |
| T5 | `og:image` yok. | Sayfa grubu başına paylaşım görseli (Kil Atölye görselleri "Örnek" etiketiyle). | P1 |
| T6 | `hreflang="tr"` var, `x-default` yok. | Tek dil olduğu için `x-default` → `/tr/` eklenebilir; düşük etki. | P2 |
| T7 | `trailingSlash: 'ignore'` — hem `/tr/platform` hem `/tr/platform/` 200 dönebilir. | Canonical mevcut; yine de barındırmada tek biçime 301 yönlendirme. | P1 |
| T8 | Yardım merkezi, geliştirici dokümanları, DOC-IMPORT, DOC-SEO bağlantıları `null`. | Bağlantılar gelince alt alan adı/dizin kararı: mümkünse `shopilens…/tr/yardim` gibi aynı alan adında. | P1 |

---

## 3. İçerik boşlukları ve site haritasına eklenecek sayfalar

| Öncelik | Yeni rota (öneri) | Hedef sorgu(lar) | Gerekçe | Ön koşul |
| --- | --- | --- | --- | --- |
| **P0** | Bekleyen 4 entegrasyon kategorisi + `/tr/demo`, `/tr/magaza-tasima`, `/tr/kaynaklar/baslangic-rehberi` metinleri | §1.2 | En yüksek ticari niyetli kümeler şu an noindex. Menü bağlantıları var ama sayfalar indekslenmiyor. | İçerik teslimi, `pending.ts`'ten çıkarma |
| **P0** | `/tr/entegrasyonlar/{kategori}/{saglayici}` (ör. `/tr/entegrasyonlar/pazaryeri/trendyol`) | "trendyol entegrasyonu", "hepsiburada entegrasyonu", "yurtiçi kargo entegrasyonu", "iyzico entegrasyonu" vb. | Rakiplerin hepsinde sağlayıcı başına sayfa var; bu sorgular kategori sayfasından sıralanmaz. `Provider.operations` alanı sayfa içeriğinin çekirdeği ("Desteklenen işlemler" tablosu + aktarım yönü). | `providers[]` listesinin ürün ekibinden gelmesi. **Yalnız onaylı sağlayıcılar** için sayfa üretilir; `operations` boşsa sayfa noindex kalır. Sağlayıcı logoları için marka kullanım izni. |
| **P1** | `/tr/magaza-tasima/{kaynak}` (ör. `shopifydan-gecis`, `ikastan-gecis`, `woocommerceden-gecis`, `ticimaxten-gecis`, `ideasofttan-gecis`) | "shopify'dan geçiş", "ikas'tan taşıma", "platform değiştirme" | Karşılaştırma sorgularının en dönüşüm odaklı karşılığı; "ne taşınır, ne kontrol edilir" listesi içerir, rakip kötülemez. | Geçiş kapsamının (ürün, müşteri, sipariş geçmişi, URL yönlendirme) ürün ekibince onaylanması |
| **P1** | `/tr/karsilastirma/{rakip}-alternatifi` (ikas, shopify, ticimax, ideasoft, t-soft) + hub `/tr/karsilastirma` | §1.3 | Ticari araştırma aşamasındaki satıcıyı yakalar. | **Hukuk onayı.** Kurallar: yalnız doğrulanabilir, tarihli ("Kasım 2026 itibarıyla") özellik karşılaştırması; rakip hakkında olumsuz sıfat yok; üstünlük ifadesi yok; fiyat karşılaştırması yok (bizim fiyat doğrulanmadı); "hangi durumda hangisi uygun" dürüst çerçevesi. 6 ayda bir gözden geçirme. |
| **P1** | `/tr/kaynaklar/rehberler/{konu}` | "excel ürün yükleme şablonu", "pazaryeri ve e-ticaret sitesinde stok yönetimi", "e-ticarette e-fatura ve e-arşiv", "ürün sayfası seo kontrol listesi", "e-ticaret sitesi kurmak için gerekenler", "etbis kaydı nasıl yapılır" | Bilgi niyetli trafik + platform sayfalarına iç bağlantı kaynağı. Rakipler bu alanı blog ile dolduruyor. | Yasal içerik (ETBİS, mesafeli satış, e-fatura zorunluluğu) hukuk/mali müşavir onayı; tarih ve kaynak gösterimi |
| **P1** | `/tr/temalar/{tema}` | "{sektör} e-ticaret teması" | Tema galerisi geldiğinde her tema için önizleme + uygun sektör. | Tema listesi, `links.demoStore` |
| **P1** | `/tr/gelistiriciler` | "e-ticaret tema geliştirme", "mcp e-ticaret", "rust tema motoru", "e-ticaret cli" | Rust tema motoru ve MCP/CLI farklılaştırıcı; şu an yalnız ana sayfada bir kart ve harici `themeEngineGuide` bağlantısı var. Ajans/geliştirici kitlesi için iniş sayfası. | `links.devDocs`, `links.themeEngineGuide` |
| **P2** | `/tr/kaynaklar/sozluk` + `/tr/kaynaklar/sozluk/{terim}` | "sku nedir", "e-arşiv fatura nedir", "sanal pos nedir", "canonical nedir", "varyant nedir", "etbis nedir" | Kısa tanım sorguları; düşük rekabet ihtimali, iç bağlantı ağı. İnce içerik riskine karşı her terim ≥ 300 kelime + ilgili platform sayfasına bağlantı. | — |
| **P2** | `/tr/cozumler/{segment}` (ör. `ilk-magaza`, `pazaryeri-saticilari`, `ajanslar` zaten var) | "pazaryeri satıcıları için e-ticaret sitesi", "ilk e-ticaret sitesi" | Niyet/segment bazlı giriş; platform sayfalarıyla kanibalizasyon riski var, bu yüzden P2. | Segment mesajlarının onayı |
| **P2** | `/tr/ornek-magaza` (Kil Atölye anlatısı) | marka sorguları | Örnek mağazayı ve Kobalt Sürahi sipariş akışını anlatan vaka sayfası; **"kurgusal örnek mağaza" ibaresiyle**, müşteri referansı değil. | `links.demoStore` |

**Site haritası önerisi (`navigation.ts` için, [geliştirme] — içerik hazır oldukça):**
- Entegrasyonlar grubu altında kategori sayfaları sağlayıcı listesine bağlanır; sağlayıcı sayfaları menüde değil, kategori sayfasından ve dizin aramasından bağlanır.
- Kaynaklar grubuna "Rehberler", "Karşılaştırmalar", "Sözlük" eklenir.
- Alt menü "Operasyon" grubuna "Pazaryeri entegrasyonu" ve "E-fatura entegrasyonu" eklenir.

---

## 4. İç bağlantı planı

**İlkeler**
1. Her sayfa, kendi kümesinin **hub**'ına ve en az 2 kardeş sayfaya bağlanır.
2. Anahtar kelime anchor'ı her hedef için doğal, kısa ve değişkenli kullanılır; aynı tam eşleşme anchor'ı bir sayfada bir kez.
3. "Buraya tıkla", "detaylar" gibi anlamsız anchor yok (tema SEO denetiminin kendi kuralıyla da tutarlı).
4. Rehberler → ürün sayfası (bilgiden ticariye); ürün sayfaları → `/tr/demo` (dönüşüm).

**Kümeler**

| Küme | Hub | Üyeler |
| --- | --- | --- |
| Mağaza kurma | `/tr/platform/e-ticaret-sitesi` | `/tr/temalar`, `/tr/temalar/ozel-tema`, `/tr/kaynaklar/baslangic-rehberi`, `/tr/platform/seo` |
| Katalog ve aktarım | `/tr/platform/urun-aktarimi` | `/tr/platform/urun-katalog`, `/tr/magaza-tasima`, rehber "Excel ürün yükleme şablonu" |
| Operasyon | `/tr/platform/siparis-stok` | `/tr/entegrasyonlar/*`, `/tr/platform/raporlar` |
| Entegrasyon | `/tr/entegrasyonlar` | 4 kategori → sağlayıcı sayfaları |
| Geçiş / karşılaştırma | `/tr/magaza-tasima` | `/tr/magaza-tasima/{kaynak}`, `/tr/karsilastirma/*` |

**Bağlantı matrisi (kaynak → hedef : önerilen anchor)**

| Kaynak | Hedef | Anchor metni |
| --- | --- | --- |
| `/tr/` | `/tr/platform/e-ticaret-sitesi` | "kendi e-ticaret siteni kur" (hero intro içinde metin bağlantısı) |
| `/tr/` | `/tr/entegrasyonlar/pazaryeri` | "pazaryeri entegrasyonları" (şu an entegrasyon kartı yalnız dizine gidiyor) |
| `/tr/` | `/tr/entegrasyonlar/e-fatura` | "e-fatura bağlantısı" |
| `/tr/` | `/tr/platform/urun-aktarimi` | "Ürün aktarımını incele" (mevcut, korunur) |
| `/tr/platform` | 6 alt platform sayfası | navLabel'lar ("E-ticaret sitesi kurma", "Excel ve CSV ile aktarım" …) — kart ızgarası |
| `/tr/platform/e-ticaret-sitesi` | `/tr/temalar` | "e-ticaret temalarını keşfet" |
| `/tr/platform/e-ticaret-sitesi` | `/tr/kaynaklar/baslangic-rehberi` | "e-ticaret sitesi kurma rehberi" |
| `/tr/platform/e-ticaret-sitesi` | `/tr/platform/urun-aktarimi` | "ürünlerini Excel’den aktar" |
| `/tr/platform/urun-katalog` | `/tr/platform/seo` | "ürün SEO alanlarını tamamla" |
| `/tr/platform/urun-aktarimi` | `/tr/platform/urun-katalog` | "eksik ürün bilgilerini tamamla" |
| `/tr/platform/urun-aktarimi` | `/tr/magaza-tasima` | "mağazanı başka platformdan taşı" |
| `/tr/platform/siparis-stok` | `/tr/entegrasyonlar/kargo` | "kargo entegrasyonu" |
| `/tr/platform/siparis-stok` | `/tr/entegrasyonlar/e-fatura` | "e-fatura entegrasyonu" |
| `/tr/platform/siparis-stok` | `/tr/platform/raporlar` | "satış raporlarını incele" |
| `/tr/platform/raporlar` | `/tr/platform/siparis-stok` | "sipariş ve stok yönetimi" |
| `/tr/platform/seo` | `/tr/platform/urun-katalog` | "ürün başlık ve açıklamalarını düzenle" |
| `/tr/platform/seo` | `/tr/temalar/ozel-tema` | "tema SEO denetimi" |
| `/tr/entegrasyonlar` | 4 kategori sayfası | "Pazaryeri entegrasyonları", "Kargo entegrasyonları", "E-fatura entegrasyonları", "Ödeme entegrasyonları" |
| `/tr/entegrasyonlar/{kategori}` | `/tr/entegrasyonlar/{kategori}/{saglayici}` | "{Sağlayıcı} entegrasyonu" |
| `/tr/entegrasyonlar/{kategori}/{saglayici}` | kategori + `/tr/platform/siparis-stok` + `/tr/demo` | "diğer pazaryeri entegrasyonları", "siparişini takip et", "Demo talep et" |
| `/tr/entegrasyonlar/pazaryeri` | `/tr/platform/siparis-stok` | "pazaryeri siparişlerini takip et" |
| `/tr/temalar` | `/tr/temalar/ozel-tema` | "özel tema geliştir" |
| `/tr/temalar/ozel-tema` | `/tr/ajanslar`, `/tr/gelistiriciler` | "ajans partner programı", "MCP ve CLI ile tema geliştirme" |
| `/tr/ajanslar` | `/tr/temalar/ozel-tema`, `/tr/magaza-tasima` | "özel tema", "müşteri mağazasını taşı" |
| `/tr/magaza-tasima` | `/tr/platform/urun-aktarimi`, `/tr/magaza-tasima/{kaynak}` | "Excel ile ürün aktarımı", "Shopify'dan geçiş" vb. |
| `/tr/karsilastirma/*` | `/tr/magaza-tasima/{kaynak}`, `/tr/demo` | "{rakip}'tan geçiş adımları", "Demo talep et" |
| `/tr/kaynaklar/baslangic-rehberi` | adım başına ilgili platform/entegrasyon sayfası | adımın görev adı ("temanı seç", "ürünlerini aktar", "kargo şirketini bağla") |
| Rehber / sözlük sayfaları | ilgili platform sayfası (1–2) + `/tr/demo` | görev odaklı ifade |
| Tüm ticari sayfalar | `/tr/demo` | "Demo talep et" (CTA; metin içinde ayrıca "ShopiLens’i kendi ürünlerinle gör") |

**Mevcut veride düzeltilecekler (öneri — onay bekler):**
- `home.features[entegrasyon]` kartı `/tr/entegrasyonlar`'a gidiyor; kart metninde "pazaryerini, kargo şirketini veya fatura hizmetini" ifadeleri ilgili kategori sayfalarına metin bağlantısı olabilir.
- `/tr/platform/raporlar` CTA'sı doğrudan `/tr/demo`; ikinci bağlantı olarak `/tr/platform/siparis-stok` eklensin.
- Platform alt sayfaları arasında kardeş bağlantı yok (her sayfada tek CTA). **[geliştirme]** `PlatformPageView` altına "İlgili özellikler" bloğu (2–3 kardeş sayfa).
- Alt bilgi "Operasyon" grubunda entegrasyon kategorileri yok.

---

## 5. Ölçümleme

### 5.1 Search Console

- Alan adı mülkü (DNS doğrulama) + `https://…/tr/` URL öneki mülkü.
- `sitemap-index.xml` gönderimi (robots.txt zaten gösteriyor). Bekleyen sayfalar sitemap dışında — doğru.
- **Sayfa grupları için regex filtreleri:** `/tr/platform/`, `/tr/entegrasyonlar/`, `/tr/temalar/`, `/tr/kaynaklar/`, `/tr/karsilastirma/`, `/tr/magaza-tasima/`.
- **Sorgu segmentleri:** marka (`shopilens|shopi lens|shoplens`), entegrasyon (`entegrasyon`), kurulum (`kurma|kurulur|açmak`), karşılaştırma (`alternatif|vs|karşılaştırma`).
- Haftalık: indeks kapsamı (yanlışlıkla noindex kalan sayfa), Core Web Vitals, yapısal veri hataları.
- §1'deki tüm "doğrulanacak" hacimler ilk 8–12 haftada GSC gösterim verisi + Ahrefs/Semrush ile doldurulur; harita buna göre revize edilir.

### 5.2 GA4 + GTM olayları

Tüm olaylar GTM üzerinden `dataLayer.push` ile; ortak parametreler: `page_type` (home / platform / integration_category / integration_provider / theme / guide / comparison / migration), `page_path`, `cta_location` (hero / feature / closing / header / footer / inline).

| Olay | Tetikleyici | Ek parametreler | Anahtar etkinlik? |
| --- | --- | --- | --- |
| `demo_cta_click` | Herhangi bir "Demo talep et" tıklaması | `cta_label`, `cta_location` | Hayır (mikro) |
| `generate_lead` (demo talebi) | `/tr/demo` formunun başarılı gönderimi (sunucu onayı sonrası) | `lead_type=demo`, `store_status` (ilk mağaza / taşıma), `channels_selected` (kişisel veri değil, kategori) | **Evet — birincil** |
| `migration_cta_click` | "Geçişi görüş" ve mağaza taşıma CTA'ları | `source_platform` (sayfadan) | Hayır |
| `contact_submit` | `/tr/iletisim` form gönderimi | `topic` | Evet (ikincil) |
| `integration_search` | Entegrasyon dizininde arama | `search_term`, `results_count` | Hayır |
| `integration_search_empty` | Sonuçsuz arama | `search_term` | Hayır — **içerik boşluğu sinyali** (hangi sağlayıcı aranıyor) |
| `integration_filter` | Kategori filtresi seçimi | `category` | Hayır |
| `integration_provider_view` | Sağlayıcı sayfası görüntüleme / karta tıklama | `provider`, `category` | Hayır |
| `demo_store_click` | "Örnek mağazayı gez" | `cta_location` | Hayır |
| `theme_preview` | Tema galerisinde önizleme | `theme` | Hayır |
| `sample_file_download` | "Örnek dosyayı indir" (`links.sampleImportFile`) | `file_type` | Evet (ikincil) |
| `doc_outbound` | Yardım merkezi / geliştirici dokümanı / DOC-IMPORT / DOC-SEO tıklaması | `doc_id` | Hayır |
| `faq_expand` | SSS açılması | `question_id` | Hayır |
| `scroll_depth` | %50 / %90 (GA4 gelişmiş ölçüm) | — | Hayır |
| `signup_click` | **Yalnız** `launch.openSignup = true` olduğunda "Mağazanı oluştur" | `cta_location` | Lansmanda birincil olur |

**KVKK / çerez:** GTM, çerez onayı (Consent Mode v2) alınmadan analitik/reklam etiketlerini çalıştırmaz; `/tr/cerezler` metni hukuk onaylı olmalı. Form alanlarından (ad, e-posta, telefon) GA4'e veri gönderilmez.

### 5.3 KPI'lar

| Katman | KPI | Kaynak | Not |
| --- | --- | --- | --- |
| Görünürlük | Marka dışı organik gösterim ve tıklama (sayfa grubuna göre) | GSC | Hedef rakamı ilk 8 haftalık taban ölçümden sonra konur. |
| Görünürlük | §1 birincil kelimelerde ortalama konum ve ilk 10'daki kelime sayısı | GSC / Ahrefs | Raporlama metriği; müşteriye garanti olarak sunulmaz. |
| Görünürlük | İndekslenen sayfa / sitemap'teki sayfa oranı | GSC | Hedef: sitemap'teki tüm sayfalar indekste. |
| Etkileşim | Organik oturumda `demo_cta_click` oranı | GA4 | Sayfa grubu bazında. |
| Dönüşüm | Organik `generate_lead` (demo talebi) sayısı ve oranı | GA4 | **Kuzey yıldızı.** |
| Dönüşüm | Demo talebi → nitelikli fırsat oranı | CRM | GA4 `client_id`/UTM ile CRM eşleştirmesi. |
| İçerik | `integration_search_empty` en çok aranan terimler | GA4 | Ürün ekibine aylık rapor: talep edilen sağlayıcılar. |
| Teknik | CWV "İyi" URL oranı (mobil) | GSC | Rust tema motoru anlatısıyla tutarlı olmalı. |

**Raporlama ritmi:** haftalık teknik/indeks kontrolü; aylık SEO + dönüşüm raporu; çeyreklik anahtar kelime haritası revizyonu.

---

## Ek: Yayın öncesi kontrol listesi (her yeni sayfa)

- [ ] Başlık ≤ 60 karakter, birincil anahtar kelime başta, "\| ShopiLens" sonda (ana sayfa hariç).
- [ ] Meta açıklama 140–160 karakter, "sen" dili, görev + sonuç, gerekiyorsa "Demo talep et".
- [ ] Yasak ifade taraması: en hızlı / en iyi / sınırsız / tek tıkla / ücretsiz / garanti / ilk sayfa.
- [ ] Sağlayıcı adı geçiyorsa `providers[]` onayı var.
- [ ] Kil Atölye / Kobalt Sürahi görünüyorsa "Örnek" etiketi var.
- [ ] Hub + 2 kardeş + `/tr/demo` bağlantısı var; anchor'lar anlamlı.
- [ ] `pending.ts`'ten çıkarıldı (noindex kalktı), sitemap'te görünüyor.
- [ ] BreadcrumbList JSON-LD; SSS varsa FAQPage.

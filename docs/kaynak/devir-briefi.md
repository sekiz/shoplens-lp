# ShopiLens — Web Tasarım ve Frontend Devir Brief’i

> Kaynak belge. Müşteriden geldiği hâliyle saklanır; değiştirilmez.

## 1. Proje ve hedef

ShopiLens, markaların kendi e-ticaret sitelerini kurdukları ve pazaryeri, sipariş, stok, kargo ve fatura süreçlerini yönettikleri bir platformdur. Ajanslar ve geliştiriciler MCP ve CLI araçlarıyla özel mağaza temaları geliştirebilir.

Pazarlama sitesi üç ziyaretçinin yolunu açmalı:

- İlk mağazasını kuran kişi örnek paneli ve temaları inceleyebilmeli.
- Hâlihazırda satış yapan işletme kendi sağlayıcısını bulup hangi işlemleri desteklediğini öğrenebilmeli.
- Ajans veya geliştirici özel temayı nasıl hazırlayacağını, gerçek ürünlerle nasıl önizleyeceğini ve nasıl yayına alacağını bulabilmeli.

Ana sayfanın marka cümlesi: **Vitrin senin. Arkasında ShopiLens.**
Ana ürün deneyimi: **Örnek paneli keşfet.**
Ticari dönüşüm: **Demo talep et.**

## 2. Kesinleşen tasarım kararları

- Ana sayfanın örnek mağazası ATKI, örnek ürünü kahverengi yün palto. Hero, sipariş yönetimi, tema ve katalog bölümlerinde aynı mağaza kullanılır.
- Hero’nun ana görseli ShopiLens’in gerçek “Genel Bakış” ekranını temel alan satıcı panelidir. Ürün fotoğrafı yeni sipariş kartında yer alır.
- ShopiLens yazı logosu, seçilen 02 çizimi ve düz biten L ile kullanılır. Turuncu çift vitrin amblemi marka dosyasından alınır.
- Tüm web tipografisi sans serif. Başlıklarda, örnek vitrinde ve kampanya metinlerinde serif kullanılmaz.
- Arka plandaki iki turuncu akrilik çerçeve, marka ambleminin mekânsal karşılığıdır. Hareketin en belirgin olduğu alan hero’dur.
- Linnworks operasyonu ürün ekranıyla anlatma açısından, ikas ilk adımı anlaşılır kılma açısından referanstır. ShopiLens’in anlatımı kendi paneli ve ATKI örneği üzerine kurulur.

## 3. Görsel sistem

| Öğe | Uygulama |
|---|---|
| Ana zemin | Fildişi `#FAF5EC` |
| Ana metin ve koyu bölüm | Gece laciverti `#0B102B` |
| Marka vurgusu | Turuncu `#FF460C` |
| Açık zeminde küçük vurgu metni | Koyu turuncu `#A8340C` |
| Yazı ailesi | Open Sans, ardından sistem sans-serif. Türkçe karakterler dahil. |
| Masaüstü başlıkları | 1440 px’de hero ilk satır 72/76 px, ikinci satır 48/54 px. Bölüm başlıkları 44/50 px. |
| Masaüstü metni | Gövde 18/28 px, menü 15/22 px, ürün arayüzü 14/20 px. |
| Mobil tipografi | Hero ilk satır 44/48 px, ikinci satır 30/36 px. Bölüm başlığı 32/38 px, gövde 16/24 px. |
| Izgara | İçerik en fazla 1320 px. Masaüstünde 12 sütun ve 24 px sütun arası. Kenar boşluğu masaüstünde 60, tablette 32, telefonda 20 px. |
| Kontroller | Ana buton lacivert, beyaz etiketli, en az 44 px yüksekliğinde. Köşeler 6–8 px. İkincil eylemler metin bağlantısı. |
| Hareket | Okuma alanı sabit kalır. Hareket bir siparişin ilerlemesini, seçimi veya önizlemede gerçekleşen değişikliği anlatır. |

## 4. Site haritası

Türkçe rotaların ortak kökü `/tr/`.

| Grup | Sayfalar |
|---|---|
| Ana sayfa | `/tr/` |
| Platform | `platform`, `platform/e-ticaret-sitesi`, `platform/urun-katalog`, `platform/urun-aktarimi`, `platform/siparis-stok`, `platform/raporlar`, `platform/seo` |
| Entegrasyonlar | `entegrasyonlar`, `entegrasyonlar/pazaryeri`, `entegrasyonlar/kargo`, `entegrasyonlar/e-fatura`, `entegrasyonlar/odeme`, `entegrasyonlar/{kategori}/{saglayici}` |
| Temalar | `temalar`, `temalar/{tema}`, `temalar/ozel-tema` |
| Ajanslar | `ajanslar`, doğrulanmış partner başvuru adresi ve geliştirici dokümantasyonu |
| Ticari | `fiyatlar`, `magaza-tasima`, `demo` |
| Kaynak ve destek | `kaynaklar`, `kaynaklar/baslangic`, `yardim`, `iletisim` |
| Güven | `gizlilik`, `cerezler`, `kullanim-kosullari`. İzinli müşteri hikâyeleri için `kaynaklar/hikayeler/{marka}`. |

Üst menü: **Platform · Entegrasyonlar · Temalar · Ajanslar · Fiyatlar**
Sağ eylemler: **Giriş yap · Demo talep et**
Footer grupları: **Ürün · Operasyon · Kaynaklar · Şirket**

## 5. Ana sayfa — bölüm bölüm uygulama

### 01 — Hero ve örnek panel

**Kategori:** E-ticaret platformu
**H1:** Vitrin senin. Arkasında ShopiLens.
**Gövde:** E-ticaret siteni kur. Siparişlerini, stoklarını ve pazaryerlerini tek panelden yönet.
**Ana CTA:** Örnek paneli keşfet.
**Header CTA:** Demo talep et → `/tr/demo`.

Masaüstünde sol beş sütunda metin, sağ yedi sütunda Genel Bakış paneli yer alır. Metin alanında arka plan sakinleşir. Panelin üst kenarında “Stok güncellendi”, alt kenarında palto görselli “Yeni sipariş” kartı bulunur. Panel altında “Örnek mağaza verileri” görünür.

“Örnek paneli keşfet” masaüstünde erişilebilir bir diyalog, mobilde tam ekran bir görünüm açar. Kullanıcı Genel Bakış’tan #1048 siparişine gidebilir. Kapatınca önceki sayfa ve odak konumuna döner.

**Hareket:** Yedi saniyelik döngüde akrilik arka plan yavaşça yer değiştirir. Sipariş kartından stok kartına kısa turuncu bir iz ilerler. Panel, başlık ve CTA sabit kalır. Durdurma kontrolü bulunur.

### 02 — Satış kanalları

**Başlık:** Nerede satış yapıyorsun?
**Gövde:** Kullandığın kanalı seç, bağlantı kapsamını incele.
**Bağlantılar:** Tüm entegrasyonlar · Bağlantıyı incele.

Doğrulanmış sağlayıcılar sekme olarak sıralanır. Kullanıcı kanal seçince turuncu alt çizgi, açıklama ve detay sayfasının hedefi birlikte değişir.

Örnek seçili içerik: **Trendyol — Paket durumlarını ShopiLens panelinden takip et.**

Mobilde sekmeler yatay kaydırılır. Seçili sağlayıcının açıklaması hemen altında okunur. Mockup’taki sağlayıcı adları, ürün ekibinin doğruladığı kapsamla yayına alınır.

### 03 — Sipariş yönetimi

**Başlık:** Sipariş geldi. Sırada ne var?
**Gövde:** Hazırlıktan kargoya, siparişin hangi aşamada olduğunu gör.
**CTA:** Sipariş yönetimini incele → `/tr/platform/siparis-stok`.

Lacivert zemin üzerinde açık renk sipariş kartı. Hero’da görülen kayıt burada detaylanır:

- ATKI · Örnek sipariş #1048
- Kahverengi yün palto · M beden · ₺3.250
- 10.24 — Sipariş alındı
- 10.41 — Paket hazırlanıyor
- 11.12 — Kargoya teslim edildi

Bölüm görünür olduğunda durumlar bir kez sırayla belirir. Son durum ekranda kalır. İlerleme metin ve ikonla da anlaşılır.

### 04 — Temalar ve MCP

**Başlık:** Yeni koleksiyonun vitrinde.
**Gövde:** Temanı MCP ile geliştir. Değişiklikleri kendi ürünlerinle önizle, hazır olduğunda yayınla.
**CTA:** Tema geliştirmeyi incele → `/tr/temalar/ozel-tema`.

Solda ATKI vitrini, sağda anlatım. Vitrinde kahverengi paltonun model üstündeki görünümüyle kumaş dokusu birlikte gösterilir.

**Demo komutu:** Kış koleksiyonunu öne çıkar.
**Son durum:** Önizleme hazır.

Kullanıcı önizlemeyi çalıştırınca koleksiyon ilk sıraya taşınır. Gerçek yayınlama ayrı bir onay gerektirir. Komut şeridinde ShopiLens amblemi, mağaza başlığında ATKI adı kullanılır.

### 05 — Ürün aktarımı

**Başlık:** Kış koleksiyonun Excel’de mi?
**Gövde:** Ürünlerini eklemeden önce hangi kayıtların değişeceğini gör.
**CTA:** Ürün aktarımını incele → `/tr/platform/urun-aktarimi`.

Örnek dosya: `ATKI-kis-koleksiyonu.xlsx`

| SKU | Ürün | İşlem | Önizleme durumu |
|---|---|---|---|
| ATK-104 | Yün palto | Stok 18 → 23 | Güncellenecek |
| ATK-105 | Kaşmir atkı | Yeni ürün | Eklenecek |
| ATK-106 | Triko kazak | Fiyat eksik | Düzeltme gerekli |

“Satırı düzelt” son kaydın fiyat alanını açar. Geçerli bir fiyat onaylandığında “Önizleme güncellendi” geri bildirimi verilir. Demo yerel örnek veriyle çalışır. Telefonda tablo satırları okunabilir ürün kartlarına dönüşür.

### 06 — SEO ve ürün görünürlüğü

**Başlık:** Müşterin paltonu ararken.
**Gövde:** Ürün başlığını ve açıklamasını düzenle. Değişikliğin arama önizlemesine nasıl yansıdığını gör.
**CTA:** SEO araçlarını incele → `/tr/platform/seo`.

Bir tarafta düzenlenebilir ürün bilgisi, diğer tarafta “Örnek arama görünümü”. İlk başlık “Kahverengi yün palto | ATKI”. Metin değiştikçe önizleme güncellenir. Mobilde giriş alanı ve sonuç alt alta gelir.

### 07 — Planlar ve sık sorulanlar

**Başlık:** Mağazan için neler gerekiyor?
**CTA:** Planları incele → `/tr/fiyatlar`.

Sorular:

1. Excel dosyamı nasıl taşırım?
2. Kullandığım pazaryerinde hangi işlemler destekleniyor?
3. Kendi temamı geliştirebilir miyim?
4. Mevcut mağazamı taşımadan önce kapsamı öğrenebilir miyim?

Her yanıt ilgili detay sayfasına bağlanır. Paket bedelleri ve limitler ticari ekip tarafından onaylanınca eklenir.

### 08 — Kapanış

**Başlık:** Sıradaki vitrin senin.
**Gövde:** ShopiLens’i ürünlerin ve satış yaptığın kanallar üzerinden birlikte inceleyelim.
**Ana CTA:** Demo talep et → `/tr/demo`.
**İkinci yol:** Mağaza taşımayı görüş → `/tr/magaza-tasima`.

## 6. Alt sayfa şablonları

| Şablon | İçerik sırası |
|---|---|
| Platform özelliği | Satıcının tamamlayacağı iş → gerçek ürün örneği → işlem adımları → kapsam ve sınırlar → rehber veya demo |
| Entegrasyon dizini | Sağlayıcı arama → kategori filtreleri → sonuçlar → sağlayıcı detayı |
| Sağlayıcı detayı | Gerekli hesap → desteklenen işlemler → veri aktarım yönü ve sıklığı → kurulum → paket ve varsa ek ücret → destek |
| Tema detayı | Masaüstü ve mobil önizleme → ana sayfa, koleksiyon ve ürün sayfası → düzenlenebilir alanlar → çalışan demo |
| Ajans ve MCP | Partner kapsamı → geliştirme kopyası → doğrulama ve önizleme → yayın yetkisi → doküman veya başvuru |
| Fiyat ve geçiş | Dahil olan hizmetler → limit ve ek ücretler → taşınabilen veri türleri → görüşme |
| Demo ve destek | Kullanıcı ihtiyacı → kısa form veya rehber → hata, yükleniyor ve başarı durumları |

Geliştirici dokümantasyonu: https://dev.shopilens.com/tr/

## 7. Örnek veri tutarlılığı

Tüm bileşenler aynı örnek veri kaynağını kullanır.

- Mağaza: ATKI
- Sipariş: #1048
- Ürün: ATK-104, kahverengi yün palto, M beden
- Sipariş tutarı: ₺3.250
- Dönem: 7 gün
- Toplam sipariş: 128
- Brüt ciro: ₺192.000
- Ortalama sepet: ₺1.500
- İptal: 4, iade: 0
- İptal oranı: %3,1
- Gösterim biçimi: tr-TR

Sipariş kartı, stok bildirimi ve içe aktarma örneğinde aynı ürünün fotoğrafı, adı ve SKU’su tutarlı olmalı.

## 8. Frontend davranışları

- Header, CTA, kanal seçici, KPI, bildirim, zaman çizgisi, form, önizleme ve SSS tekrar kullanılabilir bileşenler olarak geliştirilir.
- Başlık, buton, tablo ve menüler HTML olarak kodlanır. Görseller içerik ve arka plan varlıkları olarak ayrı yüklenir.
- 1200 px ve üstünde iki sütunlu düzen kullanılır. Tablet genişliğinde içerik sıkıştığında tek sütuna geçilir. 768 px altında sıra: başlık, açıklama, CTA, panel.
- Mobil panel özeti ciroyu, sipariş sayısını ve #1048 kaydını gösterir. Tam panel ayrı görünümden açılır.
- Görünür alan dışındaki animasyonlar durur. `prefers-reduced-motion` etkinse son durum doğrudan gösterilir.
- Tek sayfa H1, görünür klavye odağı, anlamlı bağlantı adları ve görsel alternatif metinleri kullanılır.
- Dialog Escape ile kapanır. Form hatası ilgili alanın yanında görünür. Renkle verilen her durumun metinsel karşılığı bulunur.
- Ana dönüşüm tamamlanmış demo talebidir. Panel açılışı, kanal seçimi, entegrasyon detayına geçiş ve tema önizlemesi ayrı ölçülür. Form alanlarındaki kişisel bilgiler analitik olaylarına gönderilmez.

## 9. Yayın öncesi tamamlanacak girdiler

| Girdi | Sorumlu |
|---|---|
| Canlı sağlayıcılar ve her sağlayıcının işlem kapsamı | Ürün ve entegrasyon ekibi |
| Fiyatlar, paket sınırları ve ek maliyetler | Ticari ekip |
| Satıcı girişi, partner başvurusu ve form hedefleri | Ürün ve satış ekipleri |
| Gerçek tema demoları ve üretime uygun görseller | Tasarım ve ürün ekipleri |
| Gizlilik, çerez, form aydınlatması ve kullanım koşulları | Hukuk ekibi |

## 10. Ajans teslim ve kabul ölçütleri

İlk inceleme için hero ve kanal seçici masaüstünde ve mobilde çalışır halde sunulur. Ardından sipariş, tema ve aktarım demoları eklenir. Son teslim çalışan staging adresini, kaynak kodu, tasarım değişkenlerini, CMS alanlarını ve test edilen kullanıcı yollarını kapsar.

Kabul sırasında şu işlemleri deneyin:

1. 390 px telefonda “Örnek paneli keşfet” ile paneli aç, #1048’e gir, geri dön.
2. Bir kanal seç, kapsamını oku, doğru sağlayıcı detayına ulaş.
3. Tema önizlemesini çalıştır ve “Önizleme hazır” durumunu gör.
4. Örnek aktarımda triko kazağın eksik fiyatını düzelt.
5. Klavyeyle menüden demo formuna git, hatalı ve başarılı gönderimi kontrol et.
6. Hareket azaltma tercihiyle aynı içeriğin okunabildiğini doğrula.
7. 360, 390, 768, 1024 ve 1440 px’de taşma, kesilen başlık, okunmayan panel metni ve çalışmayan bağlantı kontrolü yap.

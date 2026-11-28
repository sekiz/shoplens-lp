# ShopiLens içerik editörü kılavuzu

Tüm sayfa metinleri bu kılavuza göre yazılır. Kaynaklar: onaylı içerik dosyası, "Web Tasarım ve Frontend Devir Brief'i",
`docs/seo/strateji.md` (anahtar kelime haritası, başlık/meta önerileri, iç bağlantı planı),
`docs/geo/strateji.md` (kanonik tanım, alıcı soruları) ve `docs/geo/icerik-taslaklari.md` (SSS taslakları, sözlük).

## 1. Marka sesi
- Satıcıya **"sen"** diye hitap et. Bir işin adını ve sonucunu söyle. Kısa, somut cümleler.
- Ürün adı her yerde **ShopiLens**. Ana dönüşüm **"Demo talep et"** (`/tr/demo/`).
- **Yasak:** "en hızlı", "sınırsız", "tek tıkla", "kolayca", "saniyeler içinde", "lider", "en iyi" ve kanıtlanamayan her üstünlük ifadesi. Arama sırası garantisi verilmez.
- Serif yok, emoji yok, ünlem yok. Başlıklar cümle düzeninde, sonunda nokta olabilir.
- Örnek mağaza **ATKI**, örnek ürün **kahverengi yün palto** (ATK-104, M beden, ₺3.250), sipariş **#1048**. Örnek kullanırsan yalnız bunlar ve "örnek" olduğu belli olacak şekilde.

## 2. Yazabileceğin (doğrulanmış) yetenekler
Yalnız bu listedekileri olgu olarak yaz. Listede olmayan hiçbir özelliği, sayıyı, süreyi, fiyatı, sağlayıcıyı yazma.

**Mağaza ve tema**
- Hazır temalarla kendi e-ticaret siteni kurarsın; bölüm ve bloklarla ana sayfa içeriğini düzenlersin.
- Yayından önce mağazanı gerçek ürünlerinle önizlersin (ana sayfa → koleksiyon → ürün sayfası).
- Özel tema: hazır projeden veya boş şablondan başlanır; **MCP ve CLI** araçlarıyla **geliştirme kopyası** üzerinde çalışılır; değişiklik **gerçek ürünlerle önizlenir**; doğrulama yapılır; **yayınlama ayrı bir onay/yetki** gerektirir.
- Mağaza sayfaları **Rust tabanlı tema motoruyla** oluşturulur. (Hız, maliyet, performans sayısı YAZMA.)
- Geliştirici dokümantasyonu: https://dev.shopilens.com/tr/

**Ürün ve katalog**
- Ürün, varyant ve kategoriler düzenlenir. Eksik açıklama, özellik, görsel, kategori ve SEO bilgisi olan ürünler görülür.
- Önerilen değişiklikler incelenir; yayına alınabilecek ürünler ile tamamlanması gereken alanlar ayrılır.

**Excel ve CSV ile aktarım**
- CSV veya XLSX dosyası önizlenir: eklenecek yeni ürünler, güncellenecek mevcut SKU'lar, düzeltilmesi gereken hatalı satırlar mağazaya yazılmadan önce görülür.
- Sütunlar ürün adı, SKU, fiyat, stok gibi alanlara eşleştirilir; yeni oluşacak kategori ve özellikler gözden geçirilir.
- Doğrulama hataları giderilir. **Yeni ürünler pasif eklenir**; yayına alma ayrı adımdır.

**Sipariş ve stok**
- Sipariş açılır, ürünleri ve stok durumu görülür, iç not eklenir. Siparişin geldiği kanal görülür.
- Fatura ve gönderi adımları siparişte takip edilir. Kanalda/pakette kullanılabilen işlemler **bağlantıya göre değişir**.
- Stok kaydı kontrol edilir; düzeltmede etkilenecek kayıt ve değişiklik gözden geçirilir.
- ("Otomatik fatura", "otomatik stok eşitleme", "anlık senkron" YAZMA — teyit edilmedi.)

**Raporlar**
- Satış ve finans özetleri incelenir. Sipariş kayıtları dışa aktarılır. (Dosya biçimi, rapor türü sayısı YAZMA.)

**SEO ve ölçümleme**
- Ürün başlık ve açıklamaları düzenlenir. Site haritası, canonical adresleri ve yapısal veri **platform tarafından yönetilir**.
- **Google Tag Manager** desteği vardır. Tema **SEO denetimi** başlık sırası, alternatif metin, bağlantı adları gibi eksikleri gösterir; düzeltme önizlemede kontrol edilir.

**Entegrasyonlar**
- Kategoriler: pazaryeri, kargo, e-fatura, ödeme. Entegrasyon dizininde sağlayıcı aranır; her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.
- Doğrulanmış pazaryerleri: **Trendyol** (paket durumlarını panelden takip), **Hepsiburada**, **Etsy** (ikisinin işlem kapsamı henüz gelmedi — genel konuş).
- **Güncelleme (28.11.2026):** Sağlayıcı listesi artık panelden doğrulandı ve tek kaynağı `src/data/pages/integrations.ts` dosyasıdır: banka sanal POS’ları ve ödeme hizmetleri, e-fatura ve muhasebe (Paraşüt, Trendyol E-Faturam, Hepsiburada e-Faturam), yapay zekâ görsel üretimi (Google Gemini, OpenAI, Wiro). Yalnız o dosyada `status: 'live'` olan adları yaz; `soon` olanlar için "hazırlanıyor" de. Kargo sağlayıcıları henüz yayında değil.
- Bağlantı dört adımda kurulur (panel akışı): sağlayıcıyı seç → kimlik bilgilerini gir → bağlantıyı test et → etkinleştir ve ilk senkronu başlat. Entegrasyonlar ekranında etkin bağlantılar, son senkron ve dikkat isteyen bağlantılar izlenir.
- Sağlayıcıya özel işlem (taksit, iade, stok eşitleme vb.) yazma; yalnız `operations` alanında olanlar doğrulanmıştır.

**Ticari**
- Fiyat, paket adı, limit, ücretsiz kullanım, deneme süresi, açık kayıt **teyit edilmedi**: yazma. "Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz" demek serbest.
- Mağaza taşıma: geçiş görüşmesinde ürün dosyası, kullanılan kanallar ve korunması gereken kayıtlar ele alınır.
- Ajanslar: partner programı vardır; ajans/geliştirici MCP ve CLI ile özel tema geliştirir. Başvuru adresi ve program koşulları henüz gelmedi.

## 3. Eksik veri kuralı
- Yayın metnine **köşeli parantezli yer tutucu yazma**. Bilgi yoksa o cümleyi kurma; bilgiyi `openItems` alanına "kimden ne bekleniyor" olarak yaz.
- Sayfa, eksik veri olmadan da ziyaretçiye faydalıysa `status: 'ready'`. Çekirdeği eksik veriye dayanıyorsa (ör. yasal metin) `status: 'needs-data'` (noindex kalır).

## 4. SEO
- `seo.title` ≤ 60 karakter, birincil anahtar kelime başta, sonunda "| ShopiLens". `seo.description` 140–160 karakter, sen hitabı, bir fayda + bir eylem.
- Tek H1 (`h1`), birincil anahtar kelimeyi doğal biçimde içerir. Anahtar kelime doldurma yok.
- `docs/seo/strateji.md` içindeki anahtar kelime haritasına ve yamyamlık (cannibalization) kurallarına uy.
- Her sayfa en az 3 ilgili iç bağlantı verir (bölüm bağlantıları + `related`). Bağlantı adı hedefi anlatır ("buraya tıkla" yok).

## 5. GEO (AI yanıt motorları)
- Her bölümün ilk cümlesi sorunun **doğrudan yanıtı** olsun; sonra ayrıntı.
- Sayfa başına 3–5 SSS: gerçek alıcı sorusu + 1–3 cümlelik net yanıt. `docs/geo/icerik-taslaklari.md` taslaklarını kullan, yer tutuculu olanları alma.
- ShopiLens'i tanımlarken kanonik cümleye sadık kal: "ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur."
- Adım, kapsam ve sınırları liste/tablo olarak ver; "kapsam ve sınırlar" bölümünde ne yapılmadığını da dürüstçe yaz.

## 6. Sayfa şablonları (brief §6)
| Şablon | İçerik sırası |
|---|---|
| Platform özelliği | Satıcının tamamlayacağı iş → gerçek ürün örneği → işlem adımları → kapsam ve sınırlar → rehber veya demo |
| Entegrasyon kategorisi | Kategori ne işe yarar → sağlayıcılar (varsa) → hangi bilgilere bakmalısın → SSS |
| Tema | Önizleme → ana sayfa, koleksiyon, ürün sayfası → düzenlenebilir alanlar → demo |
| Ajans ve MCP | Partner kapsamı → geliştirme kopyası → doğrulama ve önizleme → yayın yetkisi → doküman veya başvuru |
| Fiyat ve geçiş | Dahil olan hizmetler → limit ve ek ücretler → taşınabilen veri türleri → görüşme |
| Destek | Kullanıcı ihtiyacı → kısa rehber → nereye başvurulur |

## 7. Teknik biçim
- Her sayfa `src/data/content/schema.ts` içindeki `PageContent` tipine uyan bir nesnedir; yalnız kendi dosyana yaz.
- Bölüm türleri: `steps`, `cards`, `split`, `scope`, `table`, `links`, `demo`. Düz metin; HTML/Markdown yok. Tırnak işareti olarak ’ kullan.
- İç bağlantılar `/tr/.../` biçiminde ve **sonda eğik çizgiyle**. Var olan rotalar: `/tr/`, `/tr/platform/` (+ `e-ticaret-sitesi`, `urun-katalog`, `urun-aktarimi`, `siparis-stok`, `raporlar`, `seo`), `/tr/entegrasyonlar/` (+ `pazaryeri`, `kargo`, `e-fatura`, `odeme`, `pazaryeri/trendyol`, `pazaryeri/hepsiburada`, `pazaryeri/etsy`), `/tr/temalar/`, `/tr/temalar/ozel-tema/`, `/tr/ajanslar/`, `/tr/fiyatlar/`, `/tr/magaza-tasima/`, `/tr/demo/`, `/tr/kaynaklar/`, `/tr/kaynaklar/baslangic/`, `/tr/yardim/`, `/tr/iletisim/`, `/tr/hakkimizda/`.

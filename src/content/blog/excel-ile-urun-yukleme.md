---
title: "Excel ile ürün yükleme: toplu ürün dosyası hazırlama rehberi"
description: "Excel ile ürün yükleme için dosyanı hazırla: zorunlu sütunlar, varyant, kategori, CSV ve XLSX farkı. Yüklemeden önce kontrol listesini uygula."
pubDate: 2026-11-28
category: "Başlangıç"
tags: ["excel ile ürün yükleme", "toplu ürün yükleme", "csv", "xlsx", "sku"]
summary: "Excel ile ürün yükleme, ürünlerini tek tek girmek yerine bir tablo dosyasından toplu olarak mağazana aktarmaktır. Dosyanın işe yaraması için her satırda ürün adı, benzersiz bir SKU, fiyat ve stok bulunmalıdır. Yüklemeden önce boş fiyatları, yinelenen SKU’ları ve biçim sorunlarını temizle."
takeaways:
  - "Toplu ürün yüklemede dört sütun temeldir: ürün adı, SKU, fiyat ve stok."
  - "SKU her satırda benzersiz olmalıdır; mevcut ürünün güncelleneceğini ya da yeni ürün ekleneceğini SKU belirler."
  - "Her varyant ayrı bir satır ve ayrı bir SKU ister; beden ve renk kendi sütununda durur."
  - "En sık hatalar boş fiyat, yinelenen SKU ve sayı ile metin biçimi sorunlarıdır."
  - "ShopiLens’te CSV veya XLSX dosyan mağazaya yazılmadan önce önizlenir; yeni ürünler pasif eklenir."
faq:
  - q: "Excel ile ürün yükleme için hangi sütunlar gerekir?"
    a: "Temel sütunlar ürün adı, SKU, fiyat ve stoktur. Kategori, varyant seçenekleri, açıklama ve görsel bilgisi kataloğunu tamamlar; hangi alanların zorunlu olduğunu kullandığın platformun şablonundan kontrol et."
  - q: "CSV mi XLSX mi kullanmalıyım?"
    a: "İkisi de toplu ürün yüklemede kullanılır. XLSX, Excel’in kendi dosya biçimidir ve hücre biçimlerini korur; CSV düz metindir ve ayırıcı ile karakter kodlamasına dikkat ister. Dosyayı Excel’de hazırlıyorsan XLSX ile çalışmak çoğu zaman daha az sürpriz çıkarır."
  - q: "Toplu ürün yüklerken var olan ürünlerin üzerine yazılmasını nasıl önlerim?"
    a: "Dosyandaki SKU’ları mağazandaki SKU’larla karşılaştır. ShopiLens’te dosya önizlemesi, güncellenecek mevcut SKU’ları yeni ürünlerden ayrı gösterir; değişikliği mağazaya yazılmadan önce incelersin."
  - q: "Toplu yüklenen ürünler hemen yayına çıkar mı?"
    a: "ShopiLens’te hayır. Yeni ürünler pasif olarak eklenir; yayına alma ayrı bir adımdır. Böylece eksik bilgileri tamamlamadan ürün vitrine çıkmaz."
  - q: "Dosyamda hatalı satır varsa ne olur?"
    a: "ShopiLens’te düzeltilmesi gereken satırlar önizlemede ayrı gösterilir. Doğrulama hatalarını giderir, ardından aktarımı sürdürürsün."
cta:
  title: "Ürün dosyanı birlikte önizleyelim."
related:
  - label: "Excel ve CSV ile aktarım"
    href: "/tr/platform/urun-aktarimi/"
  - label: "Ürün ve katalog yönetimi"
    href: "/tr/platform/urun-katalog/"
  - label: "Mağaza taşıma"
    href: "/tr/magaza-tasima/"
---

Excel ile ürün yükleme, ürünlerini panelden tek tek girmek yerine bir tablo dosyasından toplu olarak mağazana aktarmaktır. Dosyanın sorunsuz çalışması için her satırda en az dört bilgi bulunmalıdır: ürün adı, benzersiz bir SKU, fiyat ve stok. Bu rehber, toplu ürün yükleme dosyanı sütun sütun hazırlamanı ve yüklemeden önce kontrol etmeni anlatır.

## Excel ile ürün yükleme nedir?

Excel ile ürün yükleme, her satırı bir ürün ya da varyant olan bir tabloyu e-ticaret mağazana içe aktarma işidir. Sütunlar ürünün alanlarını taşır: ad, SKU, fiyat, stok, kategori. Platform dosyayı okur, sütunları kendi alanlarıyla eşleştirir ve satırları ürün kaydına çevirir.

Bu yöntem üç durumda işe yarar. İlk mağazanı kurarken kataloğu bir kerede girersin. Yeni bir koleksiyon eklerken onlarca ürünü birlikte açarsın. Mevcut ürünlerde fiyat ya da stok güncellerken tek dosyayla çalışırsın.

Mağaza kurulumunun tamamını merak ediyorsan [2027’de e-ticaret sitesi kurma rehberine](/tr/blog/2027-e-ticaret-sitesi-nasil-kurulur/) göz at. Bu yazı o sürecin ürün dosyası adımına odaklanır.

## Ürün dosyasında hangi sütunlar olmalı?

Bir ürün dosyasında dört temel sütun olmalıdır: ürün adı, SKU, fiyat ve stok. Kategori ve varyant sütunları kataloğu düzenli tutar; açıklama ve görsel bilgisi ürün sayfasını tamamlar.

| Sütun | Ne yazılır? | Nasıl hazırlanır? | Sık görülen hata |
|---|---|---|---|
| Ürün adı | Müşterinin göreceği ad | Kısa ve ayırt edici yaz; baştaki ve sondaki boşlukları sil. | Aynı ürünün farklı yazımlarla yinelenmesi |
| SKU | Ürünün ya da varyantın stok kodu | Her satırda benzersiz olsun; hücreyi metin biçiminde tut. | Yinelenen kod, baştaki sıfırın düşmesi |
| Fiyat | Satış fiyatı | Yalnız sayı yaz; para birimi simgesi ekleme, ondalık ayırıcıyı tek biçimde kullan. | Boş hücre, “3.250 TL” gibi metin |
| Stok | Eldeki adet | Tam sayı yaz; bilinmiyorsa boş bırakmak yerine netleştir. | “Var”, “tükendi” gibi metin değerler |
| Kategori | Ürünün yer alacağı kategori | Her kategoriyi her satırda aynı biçimde yaz. | “Kazak” ve “Kazaklar” gibi çift yazım |
| Varyant seçenekleri | Beden, renk gibi seçenekler | Her seçenek için ayrı sütun aç; değerleri tutarlı yaz. | Bedeni ürün adına gömmek |

Başlık satırını tek satır tut ve birleştirilmiş hücre kullanma. Platformlar genellikle ilk satırı sütun adı olarak okur; üstte boş satır ya da not satırı varsa eşleştirme bozulur.

### SKU neden bu kadar önemli?

SKU, dosyadaki satırı mağazadaki ürünle eşleştiren anahtardır. Bir satırın yeni bir ürün mü açacağını yoksa mevcut bir ürünü mü güncelleyeceğini çoğu sistemde SKU belirler. Aynı kodu iki farklı ürüne verirsen biri ötekinin üzerine yazılabilir ya da satır hataya düşer.

Kendi kod düzenini kur ve ondan şaşma. Kurgusal örnek mağazamız ATKI’de kodlar “ATK” ön eki ve bir sıra numarasından oluşur: ATK-104, ATK-105, ATK-106.

## Varyantlar ve kategoriler dosyada nasıl hazırlanır?

Varyantlar, her biri kendi satırında ve kendi SKU’suyla hazırlanır. Bir paltonun S, M ve L bedenleri varsa dosyada üç satır olur. Üç satır da aynı ürün adını taşır; beden sütunu ve SKU ayrışır.

Dikkat edeceğin noktalar:

- **Seçenek değerlerini tutarlı yaz.** “M”, “m” ve “Medium” üç ayrı değer olarak okunabilir.
- **Bedeni ya da rengi ürün adına gömme.** “Yün palto M” yerine ad sütununa “Yün palto”, beden sütununa “M” yaz.
- **Her varyanta kendi stoğunu ver.** Toplam stoğu tek satıra yazıp diğerlerini boş bırakma.
- **Varyantları nasıl gruplayacağını şablondan öğren.** Platformlar varyantları ortak bir ürün kodu ya da ortak adla bir araya getirir; hangi sütunun beklendiği şablona göre değişir.

Kategorilerde asıl risk yazım farkıdır. Dosyada geçen her farklı yazım yeni bir kategori olarak açılabilir. Yüklemeden önce kategori sütununu süz, benzersiz değerlere bak ve çift yazımları birleştir. Alt kategori kullanıyorsan platformun bunu hangi biçimde beklediğini şablondan kontrol et.

## CSV mi XLSX mi kullanmalısın?

İkisi de toplu ürün yüklemede kullanılır; fark, dosyanın bilgiyi nasıl sakladığındadır. XLSX, Excel’in çalışma kitabı biçimidir: birden fazla sayfa ve hücre biçimi taşır. CSV ise düz metindir: tek bir tablo içerir ve değerleri bir ayırıcı karakterle ayırır.

| Özellik | CSV | XLSX |
|---|---|---|
| Yapı | Düz metin, tek tablo | Çalışma kitabı, birden fazla sayfa |
| Hücre biçimi | Saklanmaz | Saklanır (metin, sayı, tarih) |
| Ayırıcı | Virgül ya da noktalı virgül; bölge ayarına göre değişebilir | Ayırıcı sorunu yoktur |
| Türkçe karakter | Kodlamaya bağlıdır; UTF-8 olarak kaydet | Korunur |
| Nerede işe yarar? | Başka bir sistemden dışa aktarılan veride | Dosyayı Excel’de elle hazırlarken |

CSV ile çalışıyorsan iki şeyi kontrol et. Birincisi kodlamadır: dosya UTF-8 olarak kaydedilmediyse ş, ğ, ı gibi harfler bozuk görünebilir. İkincisi ayırıcıdır: Türkçe bölge ayarlı Excel, CSV kaydederken çoğu zaman noktalı virgül kullanır.

XLSX ile çalışıyorsan ürünlerini tek bir sayfada tut ve formül yerine değer bırak. Hangi biçimi seçersen seç, yüklemeden önce dosyanın bir kopyasını sakla.

## Toplu ürün yüklemede en sık hangi hatalar yapılır?

En sık üç hata yapılır: boş fiyat, yinelenen SKU ve biçim sorunları. Üçü de yüklemeden önce dosyada yakalanabilir.

- **Boş fiyat.** Fiyatı olmayan ürün satışa hazır değildir. Fiyat sütununu süz ve boş hücreleri doldur.
- **Yinelenen SKU.** Excel’in koşullu biçimlendirmesindeki yinelenen değer kuralıyla tekrar eden kodları işaretle.
- **Metin olarak yazılmış sayı.** “3.250 TL” bir sayı değil metindir. Simgeyi ve birimi sil.
- **Ondalık ve binlik ayırıcı karışıklığı.** “3.250” bir sistemde üç bin iki yüz elli, bir başkasında üç virgül yirmi beş olarak okunabilir. Tek biçim seç.
- **Düşen sıfırlar ve bilimsel gösterim.** Excel, sayı gibi görünen uzun kodları ve barkodları kısaltabilir, baştaki sıfırı silebilir. Bu sütunları veriyi girmeden önce metin biçimine al.
- **Gizli boşluklar.** Hücre sonundaki boşluk, iki aynı değeri farklı gösterir. KIRP işleviyle temizle.

### Yüklemeden önce kontrol listesi

1. Başlık satırının tek satır olduğunu ve birleştirilmiş hücre kalmadığını doğrula.
2. Her satırda ürün adı, SKU, fiyat ve stok bulunduğunu kontrol et.
3. SKU sütununda yinelenen değer kalmadığından emin ol.
4. Fiyat ve stok sütunlarında yalnız sayı bırak.
5. Kategori ve varyant değerlerindeki çift yazımları birleştir.
6. Boş satırları, ara toplamları ve not satırlarını sil.
7. CSV kullanıyorsan kodlamayı ve ayırıcıyı kontrol et.
8. Dosyanın bir kopyasını sakla; mümkünse önce birkaç satırlık bir deneme yap.

## ShopiLens Excel ile ürün yüklemeyi nasıl ele alıyor?

ShopiLens’te CSV veya XLSX dosyan mağazaya yazılmadan önce önizlenir. Önizleme satırları üç gruba ayırır: eklenecek yeni ürünler, güncellenecek mevcut SKU’lar ve düzeltilmesi gereken satırlar. Böylece mevcut bir ürünün değişeceğini aktarımdan önce görürsün.

Akış şu adımlardan oluşur:

1. Dosyanı seçersin; önizleme açılır.
2. Sütunlarını ürün adı, SKU, fiyat, stok gibi alanlarla eşleştirirsin.
3. Yeni oluşacak kategori ve özellikleri gözden geçirirsin.
4. Doğrulama hatalarını giderirsin.
5. Aktarımı tamamlarsın. Yeni ürünler pasif eklenir; yayına alma ayrı bir adımdır.

Örnek olarak ATKI’nin kış koleksiyonu dosyasına bakalım. ATKI kurgusal bir mağazadır ve bu satırlar örnektir.

| SKU | Ürün | Önizlemede görünen | Grup |
|---|---|---|---|
| ATK-104 | Yün palto | Stok: 18 → 23 | Güncellenecek mevcut SKU |
| ATK-105 | Kaşmir atkı | Yeni ürün | Eklenecek yeni ürün |
| ATK-106 | Triko kazak | Fiyat eksik | Düzeltilmesi gereken satır |

Bu önizlemeyi [Excel ve CSV ile aktarım sayfasındaki](/tr/platform/urun-aktarimi/) etkileşimli örnekte kendin deneyebilirsin. Aktarımdan sonra eksik açıklama, görsel ya da kategori bilgisi kalan ürünleri [ürün ve katalog yönetimi](/tr/platform/urun-katalog/) tarafında görür ve tamamlarsın.

Başka bir platformdan geçiyorsan ürün dosyan [mağaza taşıma görüşmesinin](/tr/magaza-tasima/) konularından biridir. Aynı kataloğu pazaryerinde de kullanacaksan [pazaryeri entegrasyonu rehberi](/tr/blog/pazaryeri-entegrasyonu-nedir/) sıradaki okuman olabilir.

## Sıradaki adımın

Dosyanı kontrol listesinden geçir, sonra küçük bir örnekle dene. Kendi ürün dosyanın önizlemede nasıl göründüğünü birlikte incelemek istersen [demo talep et](/tr/demo/); formda ürün sayını ve dosyanın nereden geldiğini yaz.

# İçerik taslakları (GEO)

> # TASLAK — onay bekler
> Bu dosyadaki hiçbir metin onaylı değildir. Marka/içerik ekibi onaylamadan `src/data/` altına taşınmaz.
> Hazırlanma: 2026-11-28 · Dayanak: `src/data/pages/*.ts` onaylı metni. Strateji: `docs/geo/strateji.md`.

**Kurallar (taslaklarda uygulandı):**
- Yalnızca onaylı metinde yer alan yetenekler yazıldı. Diğer her bilgi köşeli parantezli CMS yer tutucusudur: `[konu: kaynak ekip]`. Yer tutucu dolmadan ilgili soru-yanıt yayına alınmamalı.
- Satıcıya “sen” diye seslenilir; ürün adı her zaman **ShopiLens**; ana eylem **Demo talep et**.
- “En hızlı”, “sınırsız”, “tek tıkla” ve kanıtlanamayan üstünlük ifadeleri yok; sıralama garantisi yok.
- Kil Atölye / Kobalt Sürahi kurgusal demo örnekleridir; kullanıldıkları yerde etiketlenmiştir.
- Kesme işareti onaylı metindeki gibi tipografik `’` kullanıldı; TS tek tırnaklı dizgelere doğrudan yapıştırılabilir.

**Mühendis notu:** `home.faq` zaten `{ q, a }[]` biçiminde. Platform sayfalarında ve entegrasyon dizininde SSS alanı yok; aşağıdaki bloklar aynı biçimdedir (ör. `PlatformPage` arayüzüne `faq?: { q: string; a: string }[]` eklenerek). Yer tutucu içeren maddeler `// YER TUTUCU` yorumuyla işaretlendi. FAQPage JSON-LD yalnızca sayfada görünen maddelerden üretilmeli.

---

## A. Ana sayfa: “ShopiLens nedir?” tanım bloğu

**Rota:** `/tr/` · **Önerilen konum:** hero’dan sonra, özellikler listesinden önce (ya da SSS’nin ilk maddesi). Başlık H2.

```ts
// TASLAK — onay bekler
definition: {
  title: 'ShopiLens nedir?',
  // 1. cümle = kanonik tanım (strateji.md §2.1). Değiştirilecekse tüm kanallarda birlikte değişmeli.
  lead: 'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.',
  facts: [
    'Mağaza: Hazır bir temayla açılır, bölüm ve bloklarla düzenlenir, gerçek ürünlerle önizlenir.',
    'Ürün aktarımı: CSV ve XLSX dosyaları önizlenir, sütunlar alanlarla eşleştirilir; yeni ürünler pasif olarak eklenir.',
    'Entegrasyonlar: Pazaryeri, kargo, e-fatura ve ödeme. Her bağlantının desteklediği işlemler ve aktarım yönü entegrasyon dizininde listelenir.',
    'Operasyon: Siparişin geldiği kanal, stok kaydı ve iç notlar; satış ve finans özetleri, sipariş kayıtlarını dışa aktarma.',
    'SEO: Site haritası, canonical adresler ve yapısal veri platform tarafından yönetilir; Google Tag Manager desteklenir.',
    'Tema geliştirme: Ajanslar MCP ve CLI ile geliştirme kopyası üzerinde çalışır. Mağaza sayfaları Rust tabanlı tema motoruyla oluşturulur.',
    'Erişim: [kayıt durumu: ürün ekibinden, ör. “Şu anda demo talebiyle”]. Fiyat: [fiyatlandırma: ticari ekipten].', // YER TUTUCU
  ],
  cta: { label: 'Demo talep et', href: '/tr/demo' },
},
```

**Kısa sürüm (alan darsa, tek paragraf):**
> ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur. Ürünlerini CSV veya XLSX dosyasından önizleyerek aktarırsın; yeni ürünler pasif olarak eklenir, hazır olduğunda yayına alırsın.

**Ana sayfa SSS’sine eklenmesi önerilen madde (mevcut 4 maddenin önüne):**

```ts
// TASLAK — onay bekler
{ q: 'ShopiLens nedir?', a: 'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.' },
{ q: 'ShopiLens’i nasıl deneyebilirim?', a: 'Demo talep et; ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden birlikte değerlendirelim. [açık kayıt tarihi/durumu: ürün ekibinden]' }, // YER TUTUCU
```

---

## B. Sayfa bazlı SSS taslakları

### B1. Platform genel bakış — `/tr/platform`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens ile neler yapabilirim?',
    a: 'Kendi e-ticaret siteni bir temayla açar, ürünlerini CSV veya XLSX dosyasından aktarır, pazaryeri, kargo, e-fatura ve ödeme hizmetlerini bağlarsın. Siparişlerini, stoklarını, satış ve finans özetlerini ShopiLens üzerinden izlersin.',
  },
  {
    q: 'Zaten pazaryerinde satış yapıyorum. Nereden başlamalıyım?',
    a: 'Önce kullandığın pazaryeri, kargo ve fatura hizmetlerini entegrasyon dizininde kontrol et. Ardından ürün dosyanın aktarım kapsamına bak.',
  },
  {
    q: 'İlk kez mağaza açıyorum. Ne yapmam gerekiyor?',
    a: 'Hazır temaları gez ve birini seç. Ürünlerini ve koleksiyonlarını yerleştirerek vitrininin müşteriye nasıl görüneceğini önizle.',
  },
  {
    q: 'ShopiLens’in fiyatı nedir?',
    a: '[fiyatlandırma özeti: ticari ekipten]. Kapsamı kendi ürünlerin ve kanalların üzerinden konuşmak için demo talep et.', // YER TUTUCU
  },
],
```

### B2. E-ticaret sitesi kurma — `/tr/platform/e-ticaret-sitesi`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens ile kendi markamla e-ticaret sitesi kurabilir miyim?',
    a: 'Evet. Yerleşik bir temayla başlar, ürünlerini, fotoğraflarını ve koleksiyonlarını kendi vitrininde sunarsın. Ziyaretçin mağazana geldiğinde senin markanı görür.',
  },
  {
    q: 'Mağazamın ana sayfasını nasıl düzenlerim?',
    a: 'Ana sayfanın içeriğini bölüm ve bloklarla mağazana göre düzenlersin. Daha fazlası gerekirse ajansın temana özel bir bölüm hazırlayabilir.',
  },
  {
    q: 'Mağazamı yayına almadan önce görebilir miyim?',
    a: 'Evet. Ana sayfadan koleksiyona, oradan ürün sayfasına ilerleyerek mağazanı gerçek ürünlerinle önizlersin.',
  },
  {
    q: 'Kendi alan adımı kullanabilir miyim?',
    a: '[alan adı bağlama ve SSL: ürün ekibinden]', // YER TUTUCU — onay gelmeden yayınlama
  },
  {
    q: 'Çalışan bir örnek mağaza görebilir miyim?',
    a: 'Kil Atölye, ShopiLens temalarını göstermek için hazırlanmış kurgusal bir örnek mağazadır; gerçek bir müşteri değildir. [örnek mağaza bağlantısı: ürün ekibinden]', // YER TUTUCU (links.demoStore)
  },
],
```

### B3. Ürün ve katalog — `/tr/platform/urun-katalog`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens’te varyantlı ürünleri yönetebilir miyim?',
    a: 'Evet. Ürün, varyant ve kategorilerini düzenleyebilirsin. [varyant seçenek türleri ve sınırları: ürün ekibinden]', // YER TUTUCU (ikinci cümle)
  },
  {
    q: 'Açıklaması veya görseli eksik ürünleri nasıl bulurum?',
    a: 'İçe aktardığın grupta hangi ürünlerin kategori, açıklama veya SEO bilgisine ihtiyaç duyduğunu görürsün. Eksik açıklama, özellik ve görselleri belirleyerek kataloğunu tamamlarsın.',
  },
  {
    q: 'Hangi ürünlerin yayına hazır olduğunu nasıl anlarım?',
    a: 'Önerilen değişiklikleri incele. Yayına alınabilecek ürünleri ve tamamlanması gereken alanları ayrı ayrı görürsün.',
  },
  {
    q: 'Aktarım sırasında yeni kategori ve özellikler oluşur mu?',
    a: 'Oluşabilir. Aktarımı onaylamadan önce yeni oluşacak kategori ve özellikleri gözden geçirirsin.',
  },
],
```

### B4. Excel ve CSV ile aktarım — `/tr/platform/urun-aktarimi`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens’e ürünleri hangi dosya türleriyle aktarabilirim?',
    a: 'CSV veya XLSX dosyasıyla aktarabilirsin. Dosyanı önizler, onayından sonra aktarırsın. [dosya boyutu / satır sınırı: ürün ekibinden]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Dosyamdaki sütun adları farklıysa ne olur?',
    a: 'Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara kendin eşleştirirsin. Eşleştirmeyi aktarımı onaylamadan önce yaparsın.',
  },
  {
    q: 'Aktarım var olan ürünlerimin üzerine yazar mı?',
    a: 'Mağazana yazmadan önce yeni ürünleri, var olan SKU’ları ve hatalı satırları önizlemede görürsün. Hangi kayıtların güncelleneceğini inceleyip onaylarsın.',
  },
  {
    q: 'Aktardığım ürünler hemen satışa açılır mı?',
    a: 'Hayır. Yeni ürünler pasif olarak eklenir. Eksik alanları tamamladıktan sonra uygun ürünleri yayına alırsın.',
  },
  {
    q: 'Hatalı satırlar ne olur?',
    a: 'Doğrulama hataları önizlemede gösterilir. Hataları giderip aktarımı tamamlarsın.',
  },
],
```

> Not: Zorunlu sütun varsa ürün ekibi bildirmeli; ikinci SSS’ye eklenir: `[zorunlu alanlar: ürün ekibinden]`.

### B5. Sipariş ve stok — `/tr/platform/siparis-stok`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'Pazaryerinden gelen siparişleri ShopiLens’te görebilir miyim?',
    a: 'Siparişin geldiği satış kanalını sipariş ekranında görürsün. Kullanılabilen işlemler bağlantıya ve pakete göre değişir; kapsamı kanal detayından incele.',
  },
  {
    q: 'Bir siparişin fatura ve kargo adımlarını takip edebilir miyim?',
    a: 'Evet. Siparişi açıp ürünlerini, stok durumunu ve fatura ile gönderi adımlarını takip edersin.',
  },
  {
    q: 'Siparişe ekip içi not ekleyebilir miyim?',
    a: 'Evet. Ekibinin ihtiyaç duyduğu ayrıntıyı siparişe iç not olarak kaydedersin.',
  },
  {
    q: 'Stok düzeltmesi nasıl yapılır?',
    a: 'Ürünün stok kaydını kontrol edersin. Düzeltme gerektiğinde, kaydetmeden önce etkilenecek kaydı ve değişikliği gözden geçirirsin.',
  },
  {
    q: 'Stoklarım pazaryerleriyle eşitlenir mi?',
    a: 'Bağlantının stok işlemlerini destekleyip desteklemediğini entegrasyon dizininde, ilgili sağlayıcının işlem listesinde görürsün. [stok eşitleme kapsamı: ürün ekibinden]', // YER TUTUCU
  },
],
```

> Örnek kullanımı (isteğe bağlı): “Kil Atölye’de (kurgusal örnek mağaza) müşteri Kobalt Sürahi’yi seçti…” anlatısı kullanılırsa “Örnek sipariş” etiketi korunmalı.

### B6. Satış raporları — `/tr/platform/raporlar`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens’te hangi raporlar var?',
    a: 'Satış ve finans özetlerini incelersin. Ayrıntılı çalışma için sipariş kayıtlarını dışa aktarırsın. [rapor alanları: gerçek rapordan alınacak]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Siparişlerimi Excel’e aktarabilir miyim?',
    a: 'Sipariş kayıtlarını dışa aktarıp ekibinin kullandığı raporlama dosyasında çalışmaya devam edebilirsin. [dışa aktarma dosya türü: ürün ekibinden]', // YER TUTUCU
  },
  {
    q: 'Belirli bir dönemin satışlarını inceleyebilir miyim?',
    a: 'Satış özetine bakarak incelemek istediğin siparişleri belirlersin. [tarih aralığı seçenekleri: gerçek rapordan alınacak]', // YER TUTUCU
  },
  {
    q: 'Raporları satın almadan önce görebilir miyim?',
    a: 'Evet. Demo talep et; raporları demo görüşmesinde birlikte inceleyelim.',
  },
],
```

### B7. SEO ve ölçümleme — `/tr/platform/seo`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'Site haritası ve canonical adresleri kendim mi ayarlamalıyım?',
    a: 'Hayır. ShopiLens’te site haritası, canonical adresler ve yapısal veri platform tarafından yönetilir. Sen ürün başlıklarını ve açıklamalarını tamamlamaya odaklanırsın.',
  },
  {
    q: 'Tema SEO denetimi neyi kontrol eder?',
    a: 'Başlık sırası, görsel alternatif metinleri ve bağlantı adları gibi eksikleri gösterir. Düzeltmeyi önizlemede kontrol edersin.',
  },
  {
    q: 'Google Tag Manager kullanabilir miyim?',
    a: 'Evet. ShopiLens Google Tag Manager’ı destekler; bu, ölçüm kurulumuna temel sağlar. [hazır ölçüm entegrasyonları, ör. GA4: ürün ekibinden]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Hangi yapısal veri türleri ekleniyor?',
    a: 'Yapısal veri platform tarafından yönetilir. [desteklenen şema türleri, ör. ürün / koleksiyon: ürün ekibinden]', // YER TUTUCU
  },
  {
    q: 'ShopiLens Google’da üst sıralara çıkmamı garanti eder mi?',
    a: 'Hayır. Arama sırası pek çok etkene bağlıdır ve hiçbir platform garanti veremez. ShopiLens teknik alanları yönetir ve temandaki eksikleri gösterir; içeriği tamamlamak sana kalır.',
  },
],
```

### B8. Entegrasyon dizini — `/tr/entegrasyonlar`

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'ShopiLens hangi hizmetlerle entegre çalışır?',
    a: 'Pazaryeri, kargo, e-fatura ve ödeme kategorilerinde bağlantılar sunar. [desteklenen sağlayıcılar: ürün ekibinden]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Bir entegrasyonun hangi işlemleri desteklediğini nasıl öğrenirim?',
    a: 'Dizinde sağlayıcını ara veya kategori seç. Sağlayıcı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
  },
  {
    q: 'Her entegrasyon aynı işlemleri mi destekler?',
    a: 'Hayır. Kullanılabilen işlemler bağlantıya ve pakete göre değişir. Her sağlayıcının kapsamını kendi sayfasında incele.',
  },
  {
    q: 'Kullandığım hizmet listede yoksa ne yapmalıyım?',
    a: 'Demo talep et ve kullandığın hizmeti belirt; geçiş görüşmesinde kanallarını birlikte ele alalım. [entegrasyon talep süreci: ürün ekibinden]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Entegrasyonlar ek ücretli mi?',
    a: '[entegrasyon ücretlendirmesi: ticari ekipten]', // YER TUTUCU — onay gelmeden yayınlama
  },
],
```

### B9. (Ek) Özel tema ve MCP — `/tr/temalar/ozel-tema` (sayfa metni bekleniyor)

Sayfa `pending.ts` içinde; metni geldiğinde kullanılmak üzere. Yalnızca ana sayfa ve ana sayfa SSS’sindeki onaylı bilgilere dayanır.

```ts
// TASLAK — onay bekler
faq: [
  {
    q: 'Ajansım ShopiLens için özel tema geliştirebilir mi?',
    a: 'Evet. Hazır projeden veya boş şablondan başlayıp MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde çalışabilir.',
  },
  {
    q: 'MCP ile ne yapılır?',
    a: 'Ajansın geliştirme aracını MCP ile ShopiLens’e bağlar ve temana özel bölümler hazırlar. [MCP sunucusu kurulum adımları ve sürümü: geliştirici dokümanlarından]', // YER TUTUCU (son cümle)
  },
  {
    q: 'Tema değişikliğini canlı mağazayı etkilemeden görebilir miyim?',
    a: 'Değişiklik bir geliştirme kopyasında yapılır ve gerçek ürünlerinle önizlenir. Hazır olduğunda yayınlarsın.',
  },
  {
    q: 'ShopiLens temaları hangi teknolojiyle çalışır?',
    a: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. [tema şablon dili ve rehber bağlantısı: geliştirici dokümanlarından]', // YER TUTUCU (son cümle)
  },
],
```

---

## C. Sözlük

**Önerilen yer:** `/tr/kaynaklar/sozluk` (yeni sayfa önerisi) veya `/tr/kaynaklar` altında bölüm. Her terim ayrı bir alıntı adayıdır; tanımlar genel bilgidir, ShopiLens’e ilişkin cümleler yalnızca onaylı yeteneklerdir.

```ts
// TASLAK — onay bekler
glossary: [
  {
    term: 'Pazaryeri entegrasyonu',
    def: 'E-ticaret sitenle bir pazaryeri arasında ürün, stok veya sipariş bilgisini aktaran bağlantı. ShopiLens entegrasyon dizininde her pazaryeri bağlantısının desteklediği işlemler ve aktarım yönü listelenir.',
  },
  {
    term: 'SKU',
    def: 'Stok tutma birimi (Stock Keeping Unit). Bir ürünü veya varyantı ayırt eden, mağazana özgü koddur. ShopiLens ürün aktarımında var olan SKU’ları önizlemede gösterir.',
  },
  {
    term: 'Varyant',
    def: 'Aynı ürünün beden, renk gibi seçeneklere göre ayrılan sürümü. Her varyantın kendi SKU’su, fiyatı ve stoku olabilir.',
  },
  {
    term: 'Koleksiyon',
    def: 'Vitrininde birlikte sunduğun ürün grubu; ör. yeni sezon ürünleri. Ziyaretçi ana sayfadan koleksiyona, oradan ürün sayfasına ilerler.',
  },
  {
    term: 'Alan eşleştirme',
    def: 'Ürün dosyandaki sütun başlıklarını platformdaki ürün adı, SKU, fiyat, stok gibi alanlara bağlama adımı.',
  },
  {
    term: 'Pasif ürün',
    def: 'Mağazada kayıtlı olan ama müşteriye gösterilmeyen ürün. ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; eksikleri tamamlanınca yayına alınır.',
  },
  {
    term: 'CSV ve XLSX',
    def: 'Tablo verisi için dosya türleri. CSV virgül veya noktalı virgülle ayrılmış düz metindir; XLSX Microsoft Excel’in çalışma kitabı biçimidir.',
  },
  {
    term: 'E-fatura',
    def: 'Gelir İdaresi Başkanlığı (GİB) sistemine kayıtlı mükellefler arasında elektronik olarak düzenlenen fatura.',
  },
  {
    term: 'E-arşiv fatura',
    def: 'E-fatura sistemine kayıtlı olmayan alıcılara, örneğin son tüketicilere, elektronik ortamda düzenlenen fatura. [ShopiLens’in e-arşiv kapsamı: ürün ekibinden]', // YER TUTUCU (son cümle)
  },
  {
    term: 'Canonical adres',
    def: 'Aynı içeriğe birden fazla adresten ulaşılabildiğinde arama motorlarına asıl adresi bildiren etiket. ShopiLens’te canonical adresler platform tarafından yönetilir.',
  },
  {
    term: 'Site haritası',
    def: 'Sitedeki sayfaların listesini arama motorlarına sunan dosya (genellikle sitemap.xml). ShopiLens’te platform tarafından yönetilir.',
  },
  {
    term: 'Yapısal veri',
    def: 'Sayfadaki ürün, fiyat, işletme gibi bilgileri arama motorlarının anlayacağı standart biçimde (ör. schema.org) tanımlayan kod. ShopiLens’te platform tarafından yönetilir.',
  },
  {
    term: 'Alternatif metin',
    def: 'Bir görseli göremeyen kullanıcılar ve arama motorları için görseli anlatan kısa metin. ShopiLens tema denetimi eksik alternatif metinleri gösterir.',
  },
  {
    term: 'Google Tag Manager (GTM)',
    def: 'Ölçüm ve pazarlama etiketlerini sitenin koduna dokunmadan tek bir kapsayıcıdan yönetmeye yarayan Google aracı. ShopiLens GTM’yi destekler.',
  },
  {
    term: 'MCP',
    def: 'Model Context Protocol. Yapay zekâ destekli geliştirme araçlarının dış sistemlere standart bir yolla bağlanmasını sağlayan açık protokol. ShopiLens’te ajanslar geliştirme araçlarını MCP ile bağlayıp tema bölümleri hazırlar.',
  },
  {
    term: 'CLI ve geliştirme kopyası',
    def: 'CLI, komut satırından çalışan geliştirici aracıdır. Geliştirme kopyası, temanın canlı mağazayı etkilemeden üzerinde çalışılan ve gerçek ürünlerle önizlenen kopyasıdır.',
  },
],
```

---

## D. Onay için açık yer tutucular (özet)

| Yer tutucu | Kaynak ekip | Kullanıldığı yer |
| --- | --- | --- |
| Kayıt durumu / açık kayıt tarihi | Ürün | A, A-SSS |
| Fiyatlandırma, entegrasyon ücretleri | Ticari | A, B1, B8 |
| Desteklenen sağlayıcılar ve işlem listeleri | Ürün | B8, B5 |
| Stok eşitleme kapsamı | Ürün | B5 |
| Alan adı bağlama ve SSL | Ürün | B2 |
| Örnek mağaza bağlantısı (`links.demoStore`) | Ürün | B2 |
| Varyant seçenekleri ve sınırları | Ürün | B3 |
| Dosya boyutu / satır sınırı, zorunlu alanlar | Ürün | B4 |
| Rapor alanları, tarih aralığı, dışa aktarma dosya türü | Ürün (gerçek rapor) | B6 |
| Hazır ölçüm entegrasyonları, şema türleri | Ürün | B7 |
| Entegrasyon talep süreci | Ürün | B8 |
| MCP kurulum/sürüm, şablon dili, tema motoru rehberi | Geliştirici dokümanları | B9 |
| E-arşiv kapsamı | Ürün | C |

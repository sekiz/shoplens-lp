# İçerik denetim raporu

> Kapsam: `src/data/content/{platform,integrations,themes,commercial,resources}.ts` içindeki 19 sayfa · Tarih: 28.11.2026
> Ölçüt: `docs/icerik/editor-kilavuzu.md` (§2 doğrulanmış yetenekler, §3 yer tutucu yok, §4 SEO, §5 GEO), `docs/seo/strateji.md`, `docs/geo/strateji.md`.
> Denetim geçişleri: iddia uyumu, marka sesi, SEO, GEO, tutarlılık, şema.

## 1. Sonuç

- 19 sayfanın tamamı gözden geçirildi ve düzeltmeler doğrudan içerik dosyalarına işlendi.
- `npx astro check`: 0 hata, 0 uyarı.
- Otomatik kontrol (19 sayfa): başlık ≤ 60 karakter ve “| ShopiLens” eki, açıklama 140–160 karakter, benzersiz başlık / açıklama / H1 / kapanış başlığı (ana sayfa, sipariş-stok, hakkımızda, demo ve entegrasyon dizini başlık ve H1’leri dahil), sayfa başına 3–5 SSS, en az 3 iç bağlantı ve `related`, tüm `href` değerleri kılavuz §7 rotalarında ve sonda eğik çizgili, görünür metinde köşeli parantez, ünlem ve düz tırnak yok. Sonuç: 0 sorun.
- Yasak sözcük taraması: “garanti” yalnız “arama sırası garantisi verilmez” olumsuz kalıbında; “hemen” yalnız iki alıcı sorusunda (“Aktardığım ürünler hemen satışa açılır mı?”) geçiyor. “Siz” hitabı, -iniz/-ınız eki bulunmadı.
- Durum (`status`) değişikliği yok. `fiyatlar`, `iletisim`, `temalar` **needs-data** kalıyor (gerekçe §4).

## 2. Sayfa bazında özet

Uzunluklar denetim sonrası değerlerdir (başlık / açıklama, karakter).

| Sayfa | Durum | Başlık / açıklama | Ne değişti, neden |
| --- | --- | --- | --- |
| `/tr/platform/` | ready | 53 / 143 | İlk H2’ye birincil anahtar kelime (“e-ticaret yazılımı”) eklendi; onaylı H1 ve giriş aynen korundu. “ATKI bir günde…” başlığı süre çağrışımı nedeniyle değişti. SSS yanıtları ShopiLens adıyla kendi başına okunur hale getirildi. |
| `/tr/platform/e-ticaret-sitesi/` | ready | 54 / 152 | “Ürünleri elle eklersin” iddiası iki yerden çıkarıldı. “Kendi adınla açtığın vitrin” (alan adı çağrışımı) sadeleşti. “Beş adımda” hız çağrışımı kaldırıldı. SSS yanıtlarına marka adı eklendi. |
| `/tr/platform/urun-katalog/` | ready | 55 / 144 | “Yüzlerce satır” ifadesi ve “panelden ekle” iddiası çıkarıldı. “Eksik alanın içeriğini sen yazarsın” cümlesi, önerilen değişikliklerin kaynağı teyitsiz olduğu için nötrleştirildi; yinelenen sınır maddesi silindi. |
| `/tr/platform/urun-aktarimi/` | ready | 52 / 149 | “Onaylamadan hiçbir satır yazılmaz”, “SKU üzerinden tanınır”, “hata giderilmeden aktarılmaz” ifadeleri onaylı çerçeveye indirildi (önizlemede güncellenecek mevcut SKU; doğrulama hatalarını gider). Örnek tablonun üçüncü sütunu “Sonraki adım” oldu. |
| `/tr/platform/raporlar/` | ready | 53 / 149 | “Özetler ShopiLens’e ulaşan siparişlere dayanır” ve “finans özeti muhasebe kaydı değildir” özellik iddiası içerdiği için çıkarıldı; yerine sayfa düzeyinde nötr sınır yazıldı. “Haftanın özeti”, “kendi verine yakın örnekle gösteriyoruz” çıkarıldı. |
| `/tr/platform/seo/` | ready | 47 / 160 | “Kapsayıcını bağla”, “denetimi çalıştır”, “denetim bunu yayından önce gösterir”, “ayar gerekmez”, “hiçbir platform garanti veremez” çıkarıldı; metin “GTM desteği vardır / denetim eksikleri gösterir / düzeltmeyi önizlemede kontrol et” çizgisine indirildi. Açıklama yeniden yazıldı. |
| `/tr/entegrasyonlar/pazaryeri/` | ready | 52 / 150 | Başlıktaki “sipariş ve stok” teyitsiz kapsam çağrıştırdığı için “bağlantı kapsamı” oldu. SSS: “ShopiLens’in Trendyol entegrasyonu var mı?” ve stok sorusu (dürüst “bağlantıya göre değişir” yanıtıyla) eklendi. “Bağlantı sayfası” → “sağlayıcı sayfası”. |
| `/tr/entegrasyonlar/kargo/` | ready | 46 / 148 | “Güncel liste dizindedir” (dizinde doğrulanmış kargo sağlayıcısı yok) ve “genellikle kendi müşteri hesabınla çalışır” çıkarıldı. “Üç adım yeter”, “altı bilgi” dolguları silindi. |
| `/tr/entegrasyonlar/e-fatura/` | ready | 56 / 155 | GİB’e dayanan üç tanım kartı ve “e-fatura / e-arşiv farkı” SSS’si hukuk onayı gelene kadar çıkarıldı (kaynaklar sözlüğüyle tutarlılık). “Sipariş bilgisini yeniden yazman gerekmez” çıkarıldı. E-arşiv için dürüst “bu sayfada belirtmiyoruz” SSS’si eklendi. |
| `/tr/entegrasyonlar/odeme/` | ready | 55 / 150 | “Kart bilgisi ödeme hizmetinin tarafında işlenir; sipariş sonuca göre ilerler” çıkarıldı. “Sanal POS nedir?” SSS’si kapsam iddiası içermeyen “ShopiLens’te sanal POS kullanabilir miyim?” sorusuna çevrildi. |
| `/tr/temalar/` | needs-data | 47 / 159 | “Temaları demo görüşmesinde gösteriyoruz”, “önizleme yayındaki mağazanı değiştirmez”, “onay verilene kadar değişmez” çıkarıldı. Var olmayan tema sayfalarını anlatan “Bir tema sayfasında ne göreceksin” bölümü (mobil önizleme, çalışan demo) kaldırıldı. |
| `/tr/temalar/ozel-tema/` | ready | 45 / 148 | “Yayındaki mağazana dokunmadan”, “kendiliğinden geçmez”, “hiçbir değişiklik görünmez” ifadeleri doğrulanmış iki olguya indirildi (değişiklik geliştirme kopyasında yapılır; yayınlama ayrı onay ve yetki gerektirir). Tablo sütunu “Yayındaki mağazaya etkisi” → “Ne gerekir”. SSS “ShopiLens MCP destekliyor mu?” oldu. |
| `/tr/ajanslar/` | ready | 44 / 154 | “Müşterinin satışı sürerken çalışırsın”, “vitrin olduğu gibi kalır”, “bu ayrım seni ve müşterini korur” çıkarıldı. Başvuru yönlendirmesi demo formundaki gerçek seçenek adını kullanıyor: “Ajans veya geliştirici olarak tema geliştirmek”. |
| `/tr/fiyatlar/` | needs-data | 48 / 147 | H1’e birincil anahtar kelime eklendi (“ShopiLens fiyatları: …”). “Doğru paketi neler belirler?” bölümü paket yapısı teyitsiz olduğu için “Görüşmeden önce neleri hazırlamalısın?” oldu. |
| `/tr/magaza-tasima/` | ready | 54 / 153 | “Sağlayıcıları dizinden bağla” → “dizinde ara”; “müşterin henüz görmez” → “yayına alma ayrı adımdır”. SSS yanıtlarına marka adı eklendi. |
| `/tr/kaynaklar/` | ready | 45 / 148 | Sözlükte firma adı (Microsoft) ve CSV ayırıcı ayrıntısı çıkarıldı; “pasif ürün” tanımı “yayına alınmamış ürün” oldu. |
| `/tr/kaynaklar/baslangic/` | ready | 53 / 150 | “Kod yazmazsın” iddiası ve ona bağlı SSS sorusu değişti. “Beklemeden ilerlersin” dolgusu silindi. Giriş cümlesi genelleme yerine rehberin kapsamını söylüyor. |
| `/tr/yardim/` | ready | 26 / 148 | “Aktarım sorunlarının çoğu dört kontrolle çözülür” iddiası çıkarıldı. SSS yanıtları marka adıyla kendi başına okunur hale getirildi. |
| `/tr/iletisim/` | needs-data | 20 / 149 | Yalnız SSS yanıtlarına marka adı ve doküman adresi eklendi; dolgu kırpıldı. |

## 3. Kategoriye göre düzeltme sayısı (yaklaşık)

| Kategori | Sayı | Not |
| --- | --- | --- |
| İddia uyumu | 58 | Teyitsiz cümle silindi veya doğrulanmış kalıba indirildi (§5 listesi). |
| GEO | 52 | 47 SSS yanıtı marka adıyla kendi başına doğru hale getirildi; 5 SSS değişti veya eklendi. |
| Tutarlılık ve dil | 31 | “Bağlantı sayfası” → “sağlayıcı sayfası” (14), soru biçimli başlıklarda noktalama (9), “yayımlamak”, “canonical adresleri”, “doğrulama hatalarını gider”. |
| Marka sesi ve dolgu | 14 | Dolgu cümleler ve “gösteriyoruz / birlikte gösteriyoruz” vaatleri. Hitap hatası bulunmadı. |
| SEO | 7 | 1 başlık, 3 açıklama, 1 H1, 2 H2. |
| Yapısal | 2 | İki bölüm kaldırıldı (e-fatura tanım kartları, tema sayfası şablonu). |

## 4. Durum kararları

- **`/tr/fiyatlar/` — needs-data.** Sayfanın çekirdeği (paket, fiyat, limit) yok; noindex kalmalı.
- **`/tr/iletisim/` — needs-data.** Şirket unvanı, adres ve iletişim kanalı olmadan iletişim sayfası yayımlanamaz.
- **`/tr/temalar/` — needs-data.** Tema adı ve önizlemesi olmadan galeri işlevi görmüyor.
- **Kargo, e-fatura, ödeme — ready, ama dikkat.** Bu üç kategoride doğrulanmış sağlayıcı yok; sayfalar “bağlamadan önce neye bakmalısın” rehberi olarak dürüst biçimde yazıldı ve firma adı vermediğini açıkça söylüyor. Ürün ekibi dizinde bu kategorilerin boş görünmesini sakıncalı bulursa üçü de needs-data yapılmalı. Karar ürün ve SEO ekibinde.
- **`/tr/yardim/` — ready, ama dikkat.** Destek kanalı teyitsiz olduğu için sayfa yalnız yönlendirme yapıyor; mevcut müşteri için “nereye başvurulur” yanıtı eksik.

## 5. Teyit olmadığı için çıkarılan ifadeler

Ürün, satış veya hukuk ekibi teyit ederse geri eklenebilir. Her satır: ifade → sayfa → kimden teyit.

**Aktarım**
1. “Dosyandaki hiçbir satır, sen onaylamadan mağazana yazılmaz.” / “Bu adımda mağazana henüz bir şey yazılmaz.” → urun-aktarimi → ürün
2. “Mevcut kayıtlar SKU üzerinden tanınır.” → urun-aktarimi → ürün
3. “Hata giderilmeden aktarılmaz.” / “Doğrulama hatalarını aktarım tamamlanmadan giderme.” → urun-aktarimi → ürün
4. “Aktarım bir ürünü kendiliğinden satışa açmaz.” / “Müşterin henüz görmez.” (pasif ürünün vitrinde görünmediği) → urun-aktarimi, magaza-tasima, baslangic, kaynaklar → ürün

**Katalog ve mağaza**
5. “Ürünleri elle eklersin.” / “Panelden düzenle.” → e-ticaret-sitesi, urun-katalog → ürün
6. “Eksik alanın içeriğini sen yazarsın.” (önerilen değişikliklerin kaynağı belirsiz) → urun-katalog → ürün
7. “Hazır temayla başlarken kod yazmazsın.” / “Sıfırdan tasarım yaptırman gerekmez.” → baslangic, temalar → ürün

**Raporlar**
8. “Özetler ShopiLens’e ulaşan sipariş kayıtlarına dayanır.” → raporlar → ürün
9. “Finans özeti bir muhasebe kaydı veya resmî beyan değildir.” → raporlar → ürün ve hukuk
10. “Rapor alanlarını ve tarih kapsamını demo görüşmesinde kendi verine yakın bir örnekle gösteriyoruz.” → raporlar → satış
11. “Ekip haftanın satış özetine bakar … ürün ya da kanal bazında inceler.” (haftalık dönem ve kırılım) → raporlar → ürün

**SEO ve ölçümleme**
12. “Google Tag Manager kapsayıcını bağla.” / “Etiketlerini kendi kapsayıcından yönetirsin.” → seo → ürün
13. “Tema SEO denetimini çalıştır.” / “Denetim bunu yayından önce gösterir.” → seo → ürün
14. “Teknik SEO alanlarını elle kurman gerekmez.” / “Ayar gerekmez.” / yapısal veri için “Ürün bilgilerini eksiksiz gir.” → seo → ürün
15. “Hiçbir platform garanti veremez.” (genel iddia) → seo → geri eklenmesi önerilmez

**Tema, özel tema, ajans**
16. “Önizleme yayındaki mağazanı değiştirmez.” / “Yayındaki mağazan, onay verilene kadar değişmez.” → temalar → ürün
17. “Geliştirme kopyasındaki değişiklik yayındaki mağazaya kendiliğinden geçmez.” / “Onay verilmeden hiçbir değişiklik müşterilerine görünmez.” / “Yayındaki mağazana dokunmadan.” → ozel-tema, ajanslar → ürün
18. Tablo sütunu “Yayındaki mağazaya etkisi: Yok / Yok / Yeni tema müşterilere görünür.” → ozel-tema → ürün
19. “Müşterinin satışı sürerken sen çalışırsın.” / “Onay verilene kadar müşterinin vitrini olduğu gibi kalır.” / “Bu ayrım hem seni hem müşterini korur.” → ajanslar → ürün
20. “CLI aynı işleri komut satırından yürütür.” (MCP ile eşdeğerlik) / “Hazır proje mevcut yapıyı uyarlamak, boş şablon baştan kurmak içindir.” → ozel-tema, ajanslar → geliştirici dokümanları
21. “Temaları demo görüşmesinde gösteriyoruz.” → temalar → satış
22. “Bir tema sayfasında ne göreceksin” bölümü: masaüstü ve mobil önizleme, düzenlenebilir alan listesi, çalışan demo → temalar → ürün ve tasarım
23. “Program, ajansının müşteri mağazalarında yürüttüğü üç işi kapsar.” → ajanslar → ticari

**Entegrasyonlar**
24. Başlıkta “Pazaryeri entegrasyonu: sipariş ve stok” (işlem kapsamı çağrışımı) → pazaryeri → ürün ve entegrasyon
25. “Güncel kargo / e-fatura / ödeme bağlantıları entegrasyon dizininde listelenir.” (dizinde bu kategorilerde doğrulanmış sağlayıcı yok) → kargo, e-fatura, odeme → ürün ve entegrasyon
26. “Bağlantılar genellikle kendi müşteri / üye iş yeri hesabınla çalışır.” → kargo, odeme → ürün ve entegrasyon
27. “Sipariş bilgisini fatura ekranına yeniden yazman gerekmez ve faturanın durumunu siparişin üzerinde izlersin.” → e-fatura → ürün
28. E-fatura, e-arşiv fatura ve özel entegratör tanımları (GİB’e atıfla) ve “E-fatura ile e-arşiv fatura arasındaki fark nedir?” SSS’si → e-fatura → hukuk / mali müşavir
29. “E-arşiv kapsamı sağlayıcıya göre değişir.” (e-arşiv desteği teyitsiz) → e-fatura → ürün ve entegrasyon
30. “Kart bilgisi ödeme hizmetinin tarafında işlenir; mağazan ödemenin sonucunu alır ve sipariş bu sonuca göre ilerler.” → odeme → ürün ve hukuk
31. “Sanal POS … bankalar ve ödeme kuruluşları sunar; başvuruyu ve sözleşmeyi onlarla yaparsın.” → odeme → ürün ve entegrasyon

**Diğer**
32. “Kullandığın sağlayıcıları entegrasyon dizininden bağla.” (dizin arama içindir) → magaza-tasima → ürün
33. “Doğru paketi mağazanın bugünkü durumu belirler.” (paket yapısı teyitsiz) → fiyatlar → ticari
34. “Aktarım sorunlarının çoğu dört kontrolle çözülür.” → yardim → destek
35. Sözlükte “Microsoft” adı ve CSV için “virgül veya noktalı virgül” ayırıcı ayrıntısı → kaynaklar → ürün (ayırıcı gereksinimi)

## 6. Çözülemeyen veya başka ekibin işi olan konular

- **Ana sayfa başlığı** (“E-ticaret sitesi ve pazaryeri entegrasyonları”) `/tr/platform/e-ticaret-sitesi/` ve `/tr/entegrasyonlar/pazaryeri/` ile aynı kelimeleri hedefliyor. Dosya denetim kapsamı dışında; SEO stratejisindeki öneri (“E-ticaret altyapısı ve pazaryeri entegrasyonu”) onaylanmalı.
- **`/tr/platform/siparis-stok/`, hakkımızda, demo, entegrasyon dizini** özel sayfalar; metinleri bu denetimde değişmedi. Sipariş-stok ve dizin başlıkları anahtar kelime içermiyor (strateji §2.2 önerileri bekliyor).
- **Hakkımızda** metnindeki “tüm süreci tek yerden yönetmesi” ifadesi kılavuz §2 listesinde yok; ayrıca gözden geçirilmeli.
- **Örnek mağaza adı:** `docs/seo/strateji.md` hâlâ “Kil Atölye / Kobalt Sürahi” diyor; kılavuz ve içerik ATKI / kahverengi yün palto kullanıyor. Strateji belgesi eşitlenmeli.
- **Rota adı:** strateji belgesinde `/tr/kaynaklar/baslangic-rehberi`, sitede `/tr/kaynaklar/baslangic/`.
- **Adım sayıları** (“altı adım”, “dört aşama”) rehber yapısını anlatır, süre veya hız vaadi değildir; yerinde bırakıldı. Platform sayfalarındaki “beş adımda yayına hazırlarsın” türü cümleler hız çağrışımı nedeniyle sadeleştirildi.
- **Etkileşimli demolar** (`import`, `seo`, `theme`, `channels`) bileşen metinleri bu denetimin kapsamı dışında; aktarım demosu ATKI dışında iki örnek ürün adı gösteriyor.

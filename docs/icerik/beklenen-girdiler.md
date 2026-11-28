# Beklenen girdiler

> Kaynak: 19 içerik sayfasının `openItems` alanları, birleştirilmiş ve tekilleştirilmiş hali · Tarih: 28.11.2026
> Öncelik: **P0** bir sayfanın yayımlanmasını engelliyor (sayfa noindex) · **P1** yayındaki sayfayı iyileştirir veya denetimde çıkarılan bir ifadeyi geri getirir · **P2** olsa iyi olur.
> Sayfa adları kısaltıldı: `platform`, `e-ticaret-sitesi`, `urun-katalog`, `urun-aktarimi`, `raporlar`, `seo`, `pazaryeri`, `kargo`, `e-fatura`, `odeme`, `temalar`, `ozel-tema`, `ajanslar`, `fiyatlar`, `magaza-tasima`, `kaynaklar`, `baslangic`, `yardim`, `iletisim`.

## Ürün ve entegrasyon

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 1 | Yayımlanacak hazır temaların adları, sayısı, uygun olduğu satıcı türü; tema başına düzenlenebilir bölüm ve blok listesi; tema ayarlarının (renk, yazı tipi) kapsamı | temalar, e-ticaret-sitesi | P0 |
| 2 | Çalışan örnek mağaza bağlantısı (`links.demoStore`) ve hangi örnek mağazanın gösterileceği | temalar, e-ticaret-sitesi | P0 |
| 3 | Kargo, e-fatura ve ödeme için doğrulanmış sağlayıcı adları ve her birinin işlem kapsamı (gönderi kaydı, takip numarası, durum; fatura türleri; ödeme yöntemleri, taksit, iade), aktarım yönü ve sıklığı | kargo, e-fatura, odeme, platform, baslangic | P1 (kategori sayfaları sağlayıcısız yayında; ürün aksi karar verirse P0) |
| 4 | Hepsiburada ve Etsy için desteklenen işlem listesi ve aktarım yönü; Trendyol için paket durumu dışındaki işlemler (sipariş, ürün, stok) ve aktarım sıklığı | pazaryeri, platform | P1 |
| 5 | Sıradaki pazaryerleri (varsa) ve yayın sırası | pazaryeri | P2 |
| 6 | E-arşiv fatura kapsamı: destekleniyor mu, hangi sağlayıcıda | e-fatura, kaynaklar | P1 |
| 7 | Faturanın siparişin hangi adımında ve nasıl oluştuğu (elle / kendiliğinden); sipariş bilgisinin fatura hizmetine aktarılıp aktarılmadığı | e-fatura | P1 |
| 8 | “Sanal POS” kapsamı (banka sanal POS’u, ödeme kuruluşu); ödeme sonucunun siparişe nasıl yansıdığı; kart bilgisinin nerede işlendiği; test ödemesi imkânı | odeme | P1 |
| 9 | Aktarım teyitleri: onaydan önce mağazaya hiçbir şey yazılmadığı; mevcut kayıtların SKU üzerinden eşlendiği; hatalı satırların düzeltilmeden aktarılıp aktarılmadığı; hata düzeltmenin dosyada mı ekranda mı yapıldığı | urun-aktarimi, magaza-tasima, yardim | P1 |
| 10 | Aktarım dosyası sınırları (boyut, satır), zorunlu sütunlar, CSV ayırıcı ve karakter kodlaması; varyant, görsel adresi ve kategori hiyerarşisinin dosyada nasıl temsil edildiği | urun-aktarimi, magaza-tasima, kaynaklar | P1 |
| 11 | Aktarım rehberi (DOC-IMPORT) ve SEO rehberi (DOC-SEO) bağlantıları; anonim örnek ürün dosyası (`links.sampleImportFile`) | urun-aktarimi, seo, magaza-tasima, kaynaklar, baslangic, yardim | P1 |
| 12 | Pasif ürünün vitrinde görünmediğinin ve elle ürün eklemenin teyidi; yayına alma adımının paneldeki adı; mağaza düzeyinde ayrı bir yayın adımı olup olmadığı | e-ticaret-sitesi, urun-katalog, baslangic, kaynaklar | P1 |
| 13 | Varyant seçenek türleri ve sınırları; varyantın kendi SKU, fiyat ve stok bilgisini taşıyıp taşımadığı | urun-katalog | P1 |
| 14 | “Önerilen değişiklikler”in kaynağı (kural tabanlı mı, yapay zekâ destekli mi) ve kapsadığı alanlar; eksik alan görünümünün adı, filtreleri, toplu düzenleme | urun-katalog | P1 |
| 15 | Rapor alan adları (hangi metrikler), tarih aralığı seçenekleri, kırılım ve filtreler; finans özetinin içeriği; dışa aktarma dosya biçimi ve sütunları; pazaryeri siparişlerinin özetlere dahil olup olmadığı | raporlar | P1 |
| 16 | Google Tag Manager kapsayıcısının panelde nasıl bağlandığı (satıcı kendi kapsayıcısını bağlıyor mu); hazır ölçüm entegrasyonları | seo | P1 |
| 17 | Tema SEO denetiminin nerede ve nasıl çalıştırıldığı (panel, CLI, MCP), yayından önce çalışıp çalışmadığı, kural listesi, hazır temalarda kullanılabilirliği | seo, ozel-tema, temalar | P1 |
| 18 | Desteklenen yapısal veri türleri; ürün URL’si, yönlendirme ve robots ayarlarının satıcı tarafından düzenlenip düzenlenemediği | seo | P2 |
| 19 | Geliştirme kopyasındaki değişikliğin ve önizlemenin yayındaki mağazayı etkilemediğinin teyidi; yayın onayını kimin verdiği (rol adları) ve geri alma imkânı; “doğrulama” adımının SEO denetimi dışında neleri kontrol ettiği | ozel-tema, ajanslar, temalar, yardim | P1 |
| 20 | MCP ile çalıştığı doğrulanmış geliştirme araçlarının listesi | ozel-tema | P2 |
| 21 | Rust tema motoru için ölçülebilir performans verisi (gelmeden hız veya maliyet ifadesi yazılmaz) | ozel-tema | P2 |
| 22 | Mobil önizlemenin panelde nasıl sunulduğu | temalar | P1 |
| 23 | Alan adı bağlama ve SSL süreci | e-ticaret-sitesi, baslangic | P1 |
| 24 | Hesap açma / mağaza oluşturma adımı (açık kayıt mı, demo sonrası mı); satıcı paneli giriş adresi | platform, baslangic | P1 |
| 25 | Taşıma kapsamı: sipariş geçmişi, müşteri kayıtları ve adres yönlendirmeleri taşınıyor mu, nasıl; kaynak platform bazında kapsam | magaza-tasima | P1 |
| 26 | Ajansın birden çok müşteri mağazasını yönetmesi için panel, rol ve yetki yapısı; ajansın müşteri adına mağaza kurup kuramadığı | ajanslar | P1 |
| 27 | Yardım merkezi ayrı bir sistemde açılacaksa bağlantısı; hesap, giriş ve faturalandırma sorunları için yönlendirilecek kanal | yardim | P1 |
| 28 | İletişim sayfasında ayrı bir form olacak mı; olacaksa form hedefi ve konu seçenekleri | iletisim | P0 |

## Ticari

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 29 | Paket adları ve her paketin kapsamı; paket bedelleri, para birimi, KDV durumu, faturalama dönemi | fiyatlar, platform | P0 |
| 30 | Paket limitleri (ürün, sipariş, kanal, kullanıcı) ve ek ücretler (kurulum, entegrasyon, komisyon, özel tema, taşıma) | fiyatlar, pazaryeri, kargo, e-fatura, odeme | P0 |
| 31 | Deneme süresi, açık kayıt durumu ve tarihi, sözleşme ve iptal koşulları hakkında yayımlanabilir bilgi | fiyatlar, platform, e-ticaret-sitesi | P0 |
| 32 | Partner programı koşulları (gelir paylaşımı, kademeler, sözleşme) ve başvuru adresi veya formu | ajanslar, iletisim | P1 |
| 33 | Partner dizini, ortak pazarlama, eğitim veya sertifika gibi program faydaları | ajanslar | P2 |
| 34 | Taşıma hizmetinin bedeli, tahmini süresi ve taşımayı kimin yaptığı (satıcı, ShopiLens ekibi, partner ajans) | magaza-tasima | P1 |
| 35 | Hazır temaların ve raporların demo görüşmesinde gösterilip gösterilmediği (satış ekibi) | temalar, raporlar | P1 |

## Hukuk / mali

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 36 | Şirket unvanı, açık adres, MERSİS ve vergi bilgileri | iletisim | P0 |
| 37 | E-fatura, e-arşiv fatura ve özel entegratör tanımlarının onayı (denetimde sayfadan çıkarıldı) | e-fatura, kaynaklar | P1 |
| 38 | “Finans özeti muhasebe kaydı değildir” türü sınır cümlesinin onaylı hali | raporlar | P2 |
| 39 | ETBİS, mesafeli satış sözleşmesi gibi yasal konular için onaylı içerik | baslangic | P2 |
| 40 | Sağlayıcı adı ve logolarının kullanım koşulları (Trendyol, Hepsiburada, Etsy) | pazaryeri | P1 |

## Destek

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 41 | Mevcut müşteriler için destek kanalları (talep formu, e-posta, telefon, canlı destek) ve adresleri | yardim, iletisim | P0 (iletisim), P1 (yardim) |
| 42 | Çalışma saatleri ve yanıt süreleri (yayımlanacaksa) | yardim, iletisim | P1 |
| 43 | Genel iletişim e-postası ve telefon; basın ve iş birliği talepleri için adres | iletisim | P0 |
| 44 | Kargo, e-fatura ve ödeme bağlantı sorunlarında başvuru kanalı (ShopiLens mi, sağlayıcı mı) | kargo, e-fatura, odeme | P1 |

## Tasarım

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 45 | Her tema için masaüstü ve mobil önizleme görselleri | temalar | P0 |
| 46 | Eksik alanları olan örnek ürün ve düzeltilmiş kayıt ekran görüntüsü | urun-katalog | P2 |
| 47 | Gerçek rapor ekranından anonim görsel | raporlar | P2 |
| 48 | Örnek SEO denetimi çıktısı ve düzeltme ekran görüntüsü | seo | P2 |
| 49 | Tema önizlemesi ve örnek sipariş görselleri | platform | P2 |

## Geliştirici dokümanları

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 50 | MCP sunucusu ve CLI için kurulum adımları, sürüm numarası ve doğrudan rehber bağlantıları; MCP ile CLI’nin iş bölümü | ozel-tema, ajanslar | P1 |
| 51 | Tema şablon dili ve tema motoru rehberinin adresi (`links.themeEngineGuide`) | ozel-tema | P1 |
| 52 | Ajanslara özel başlangıç rehberi bağlantısı | ajanslar | P2 |

## SEO / İçerik

| # | Beklenen girdi | Açtığı sayfa(lar) | Öncelik |
| --- | --- | --- | --- |
| 53 | Birincil anahtar kelimeler için arama hacmi doğrulaması (özellikle “e-ticaret yazılımı”) | platform, tümü | P2 |
| 54 | Strateji belgesinin eşitlenmesi: rota `/tr/kaynaklar/baslangic/`, örnek mağaza ATKI, pazaryeri başlığı | baslangic, pazaryeri | P2 |
| 55 | Fiyat yayımlanınca başlık ve açıklama güncellemesi; örnek mağaza bağlantısı gelince tema açıklaması | fiyatlar, temalar | P1 |
| 56 | Konu rehberleri (Excel ürün yükleme şablonu, ürün sayfası SEO kontrol listesi) yazıldıkça kaynaklar sayfasına eklenmesi | kaynaklar | P2 |
| 57 | Sözlük tanımlarının marka onayı (kaynak: `docs/geo/icerik-taslaklari.md`) | kaynaklar | P1 |
| 58 | `/tr/gelistiriciler/` sayfası açılırsa özel tema sayfasından iç bağlantı | ozel-tema | P2 |
| 59 | Ana sayfa başlığının yamyamlık açısından gözden geçirilmesi (denetim raporu §6) | e-ticaret-sitesi, pazaryeri | P1 |

## Yayını engelleyenler (P0) özeti

| Sayfa | Eksik çekirdek | Maddeler |
| --- | --- | --- |
| `/tr/fiyatlar/` | Paket, fiyat, limit, kayıt durumu | 29, 30, 31 |
| `/tr/iletisim/` | Şirket bilgileri, iletişim ve destek kanalı, form kararı | 28, 36, 41, 43 |
| `/tr/temalar/` | Tema listesi, önizleme görselleri, örnek mağaza bağlantısı | 1, 2, 45 |

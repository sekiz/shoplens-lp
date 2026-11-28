---
title: "E-ticaret site hızı neden önemli? 2027 için hız rehberi"
description: "E-ticaret site hızı neden önemli, Core Web Vitals neyi ölçer, sen neyi düzeltebilirsin? Eşikleri öğren, mağazanı ölç ve işe en ağır sayfandan başla."
pubDate: 2026-11-28
category: "Altyapı"
tags: ["e-ticaret site hızı", "core web vitals", "rust", "tema motoru"]
summary: "E-ticaret site hızı, müşterinin ürünü görüp görmeden vazgeçmesini, mobilde alışverişin akışını ve arama motorlarının sayfa deneyimi değerlendirmesini etkiler. Hızın bir bölümü senin elindedir: görseller, üçüncü taraf betikler ve tema. Diğer bölümü, sayfanın sunucuda nasıl üretildiğine, yani altyapıya bağlıdır."
takeaways:
  - "Site hızı tek bir sayı değildir; Core Web Vitals yüklenmeyi, etkileşimi ve görsel kararlılığı ayrı ayrı ölçer."
  - "İyi eşikler LCP için 2,5 saniye ve altı, INP için 200 milisaniye ve altı, CLS için 0,1 ve altıdır."
  - "Görsel boyutu, üçüncü taraf betikler ve tema seçimi satıcının doğrudan etkileyebildiği alanlardır."
  - "Sayfanın sunucuda nasıl üretildiği altyapının işidir; platform seçerken bunu sorman gerekir."
  - "ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur."
faq:
  - q: "E-ticaret sitesinde hız neden önemli?"
    a: "Çünkü müşteri ürünü görmeden önce sayfanın açılmasını bekler. Geç açılan, dokununca geç yanıt veren ya da içeriği kayan bir sayfa ilk izlenimi zayıflatır; arama motorları da sayfa deneyimini değerlendirirken bu ölçütlere bakar."
  - q: "Core Web Vitals için iyi değerler nedir?"
    a: "İyi eşikler LCP için 2,5 saniye ve altı, INP için 200 milisaniye ve altı, CLS için 0,1 ve altıdır. Değerler gerçek ziyaretçi verisiyle değerlendirilir."
  - q: "Site hızımı nasıl ölçerim?"
    a: "PageSpeed Insights ile tek bir sayfayı, Search Console’daki Core Web Vitals raporuyla sitenin genelini incelersin. Ana sayfanla yetinme; bir koleksiyon ve bir ürün sayfasını da ölç."
  - q: "Rust nedir, mağaza sahibi olarak bilmem gerekir mi?"
    a: "Rust, bellek güvenliği ve verimli çalışmasıyla bilinen bir sistem programlama dilidir. Kod yazman gerekmez; bilmen gereken, sayfalarının sunucuda nasıl üretildiğinin altyapının sorumluluğunda olduğudur."
  - q: "ShopiLens mağazam ne kadar hızlı açılır?"
    a: "Bu yazıda ölçüm ya da karşılaştırma paylaşmıyoruz. Söyleyebildiğimiz olgu şudur: ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Kendi ürünlerinle görmek için demo talep edebilirsin."
cta:
  title: "Mağazanı kendi ürünlerinle birlikte inceleyelim."
related:
  - label: "E-ticaret sitesi kurma"
    href: "/tr/platform/e-ticaret-sitesi/"
  - label: "E-ticaret SEO araçları"
    href: "/tr/platform/seo/"
  - label: "Özel tema geliştirme"
    href: "/tr/temalar/ozel-tema/"
---

E-ticaret site hızı önemlidir, çünkü müşterin ürünü görmeden önce sayfanın açılmasını bekler ve bu bekleyiş mağazan hakkındaki ilk izlenimi belirler. Hız ayrıca mobil alışverişin akışını ve arama motorlarının sayfa deneyimi değerlendirmesini etkiler. 2027’ye girerken bilmen gereken üç ölçüt, senin düzeltebileceklerin ve altyapıdan beklemen gerekenler bu yazıda.

## E-ticaret sitesinde hız neden önemli?

Hız önemlidir, çünkü mağazanda yapılan her işin önünde durur: ürün fotoğrafın, fiyatın ve açıklaman ancak sayfa açıldıktan sonra görülür. Üç nedeni ayrı ayrı düşünmek işini netleştirir.

- **İlk izlenim.** Müşteri bir reklamdan, arama sonucundan ya da paylaşılan bir bağlantıdan gelir. Sayfa geç açılırsa ürünü görmeden geri dönebilir; emek verdiğin içerik hiç okunmamış olur.
- **Mobil alışveriş.** Telefonda bağlantı her zaman güçlü değildir ve cihazların işlem gücü birbirinden farklıdır. Masaüstünde sorunsuz görünen ağır bir sayfa, telefonda bambaşka bir deneyim sunabilir.
- **Arama deneyimi sinyalleri.** Google, sayfa deneyimini değerlendirirken Core Web Vitals ölçütlerini kullanır. Hız tek başına sıralama getirmez; içeriğin sorguyla ilgisi her zaman önce gelir. Yine de benzer içerikler arasında iyi bir sayfa deneyimi lehine çalışır.

Burada dikkat edilecek nokta, hızın tek bir sayı olmadığıdır. “Sitem kaç saniyede açılıyor?” sorusu yerine, müşterinin yaşadığı üç ayrı anı ölçmek gerekir.

## Core Web Vitals nedir?

Core Web Vitals, Google’ın bir sayfadaki kullanıcı deneyimini ölçmek için tanımladığı üç ölçüttür: yüklenme, etkileşim ve görsel kararlılık. Her birinin “iyi” sayıldığı bir eşik vardır.

| Metrik | Neyi ölçer | İyi eşik | Mağazada neyi etkiler |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | Ekrandaki en büyük içerik öğesinin görünmesine kadar geçen süre | 2,5 saniye ve altı | Ürün fotoğrafının ya da ana sayfa görselinin ne zaman göründüğü |
| INP (Interaction to Next Paint) | Dokunma, tıklama ve tuş basışlarına sayfanın ne kadar sürede görsel yanıt verdiği | 200 milisaniye ve altı | Beden seçimi, filtre, menü ve “Sepete ekle” düğmesinin tepkisi |
| CLS (Cumulative Layout Shift) | Sayfa yüklenirken içeriğin beklenmedik biçimde ne kadar kaydığı | 0,1 ve altı | Düğmenin tam basılırken yer değiştirmesi, metnin aşağı itilmesi |

INP, Mart 2024’te eski etkileşim ölçütü olan FID’in yerini aldı. Eski bir rehberde FID görürsen bilginin güncel olmadığını anlarsın.

Bu ölçütler laboratuvar testiyle değil, gerçek ziyaretçilerin deneyimiyle değerlendirilir. Bu yüzden kendi bilgisayarında sayfanın çabuk açılması, müşterilerinin de aynı deneyimi yaşadığı anlamına gelmez.

## Hızın hangi kısmı senin, hangisi altyapının elinde?

Hızın bir kısmı senin kararlarına, bir kısmı sayfanın sunucuda nasıl üretildiğine bağlıdır. İkisini ayırmak, yanlış yerde emek harcamanı önler.

| Alan | Kim etkiler | Sen ne yaparsın |
| --- | --- | --- |
| Görsel boyutu | Sen | Fotoğrafı sayfada görüneceği ölçüye yakın yükle, gereksiz büyük dosyalardan kaçın |
| Üçüncü taraf betikler | Sen | Sohbet, açılır pencere, izleme ve benzeri eklentilerden kullanmadıklarını kaldır |
| Tema | Sen ve temayı geliştiren ekip | Ağır kaydırıcılar, arka plan videoları ve çok sayıda yazı tipinden kaçın |
| Sayfanın sunucuda üretilmesi | Altyapı | Platform seçerken bu işin nasıl yapıldığını sor |
| Site haritası, canonical, yapısal veri | Çoğunlukla altyapı | Platformun hangisini yönettiğini öğren |

### Görseller

Görseller, bir mağaza sayfasında çoğu zaman en ağır öğedir ve LCP’yi doğrudan etkiler. Ekranda küçük görünen bir ürün fotoğrafını çok büyük bir dosya olarak yüklemek, müşterinin telefonuna gereksiz veri indirtir. Görsele genişlik ve yükseklik bilgisi verilmemişse, yüklenirken altındaki içeriği iter ve CLS’yi bozar.

### Üçüncü taraf betikler

Mağazana eklediğin her araç, müşterinin tarayıcısında çalışacak ek kod demektir. Bu kodlar tarayıcıyı meşgul ettiğinde düğmeler geç yanıt verir ve INP kötüleşir. Etiketlerini bir etiket yöneticisinde toplamak, neyin çalıştığını görmeni sağlar; ama orada biriken eski etiketleri de düzenli olarak temizlemen gerekir.

### Tema

Tema, sayfada hangi öğelerin hangi sırayla yükleneceğini belirler. Ana sayfanın en üstüne konan büyük bir kaydırıcı ya da video, müşterinin ilk gördüğü alanı ağırlaştırır. Özel bir tema yaptırıyorsan hız beklentini işin başında konuş; bu sürecin nasıl işlediğini [MCP nedir ve tema geliştirmede ne değiştirir](/tr/blog/mcp-nedir-e-ticaret-temasi/) yazısında anlattık.

### Sayfanın sunucuda üretilmesi

Müşteri bir adrese gittiğinde sunucu ürün bilgisini, fiyatı ve tema şablonunu birleştirip bir sayfa üretir. Bu adımın ne kadar sürdüğü senin panelden değiştirebileceğin bir ayar değildir; altyapının tasarımına bağlıdır. Görsellerini ne kadar küçültürsen küçült, sayfanın ilk yanıtı geç geliyorsa sonraki her şey de geç başlar.

## Site hızı nasıl ölçülür?

Site hızını, herkesin kullanabildiği iki bilinen araçla ölçersin: tek sayfa için PageSpeed Insights, sitenin geneli için Search Console’daki Core Web Vitals raporu. Aşağıdaki sırayı izle.

1. **Üç sayfa seç.** Ana sayfan, en çok ziyaret edilen koleksiyonun ve bir ürün sayfan. Mağazaların çoğunda trafik ana sayfaya değil, ürün ve koleksiyon sayfalarına gelir.
2. **PageSpeed Insights’ta mobil sonuca bak.** Araç, yeterli veri varsa gerçek kullanıcı verisini, ayrıca bir laboratuvar testinin sonucunu gösterir. Karar verirken gerçek kullanıcı verisini esas al.
3. **Search Console raporunu aç.** Core Web Vitals raporu adreslerini “iyi”, “iyileştirilmesi gerekiyor” ve “zayıf” olarak gruplar. Sorunun tek bir sayfada mı yoksa bir sayfa türünün tamamında mı olduğunu buradan görürsün.
4. **En zayıf ölçütten başla.** LCP kötüyse görsellere, INP kötüyse betiklere, CLS kötüyse ölçüsü verilmemiş görsellere ve sonradan eklenen bantlara bak.
5. **Değişiklikten sonra yeniden ölç.** Gerçek kullanıcı verisi haftalar içinde güncellenir; sonucu aynı gün görmeyi bekleme.

Yeni açılmış ya da az ziyaret alan bir mağazada gerçek kullanıcı verisi henüz oluşmamış olabilir. Bu durumda laboratuvar sonucunu yön gösterici olarak kullan, kesin hüküm olarak değil.

## Rust nedir?

Rust, bellek güvenliği ve verimli çalışmasıyla bilinen bir sistem programlama dilidir. İlk kararlı sürümü 2015’te yayımlandı. Kod, çalıştırılmadan önce makine diline derlenir ve dil, bellek hatalarının büyük bir bölümünü derleme aşamasında yakalayacak biçimde tasarlanmıştır.

Bu yüzden Rust, yoğun istek karşılayan sunucu yazılımlarında tercih edilen dillerden biridir. Yine de bir dil tek başına hız sağlamaz. Sonucu, yazılımın nasıl tasarlandığı, verinin nasıl saklandığı ve senin sayfaya ne yüklediğin birlikte belirler.

Mağaza sahibi olarak Rust öğrenmen gerekmez. Bilmen gereken, sayfanın sunucuda üretilmesinin bir mühendislik kararı olduğu ve bu kararı platformun senin yerine verdiğidir.

## ShopiLens bu işi nasıl ele alıyor?

ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Bu yönü seçmemizin nedeni bir niyet beyanıdır: sayfa üretimini altyapının işi sayıyoruz, satıcının uğraşması gereken bir ayar olarak görmüyoruz. Bu yazıda ölçüm, süre ya da başka platformlarla karşılaştırma paylaşmıyoruz; elimizde yayımlanmış bir veri olmadan sayı vermek doğru olmaz.

Hızla doğrudan ilgili olmasa da aynı anlayışla ele aldığımız iki konu daha var. ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Tema SEO denetimi başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri gösterir; düzeltmeyi önizlemede kontrol edersin. Ayrıntısı [e-ticaret SEO araçları](/tr/platform/seo/) sayfasında.

Sana kalan iş değişmez: görsellerini ölçülü yüklemek, kullanmadığın betikleri kaldırmak ve temanı sade tutmak. Mağazanı [hazır bir temayla kurarken](/tr/platform/e-ticaret-sitesi/) yayından önce ana sayfayı, koleksiyonu ve ürün sayfasını gerçek ürünlerinle önizlersin. Markana özel bir bölüm gerekiyorsa ajansın veya geliştiricin [özel tema](/tr/temalar/ozel-tema/) geliştirebilir.

## 2027’ye girerken nereden başlamalısın?

En çok ziyaret alan üç sayfanı ölçerek başla; hız çalışması tahminle değil ölçümle yapılır. Sonra en zayıf ölçütü seç ve yalnız onu düzelt. Bir ay sonra yeniden ölç.

Hız, arama görünürlüğünün yalnız bir parçasıdır. İçeriğinin yapay zekâ asistanlarının yanıtlarında nasıl yer bulabileceğini [GEO ve yapay zekâ aramaları](/tr/blog/e-ticarette-geo-yapay-zeka-aramalari/) yazısında ele aldık. Mağazanı baştan kuruyorsan [2027’de e-ticaret sitesi nasıl kurulur](/tr/blog/2027-e-ticaret-sitesi-nasil-kurulur/) rehberi de adımları sırasıyla verir.

ShopiLens’in vitrinini kendi ürünlerinle görmek istersen [demo talep et](/tr/demo/); sorularını görüşmeye getir, birlikte bakalım.

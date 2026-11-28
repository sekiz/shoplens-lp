---
title: "MCP nedir? E-ticaret temasını yapay zekâ ile geliştirmek"
description: "MCP nedir, e-ticaret teması geliştirmede ne değiştirir? Protokolü sade bir dille öğren, adım adım iş akışını incele ve yayın onayını baştan planla."
pubDate: 2026-11-28
category: "Tema ve MCP"
tags: ["mcp nedir", "model context protocol", "tema geliştirme", "yapay zekâ", "ajans"]
summary: "MCP (Model Context Protocol), yapay zekâ uygulamalarının dış araçlara ve verilere standart bir yolla bağlanmasını sağlayan açık bir protokoldür; Anthropic tarafından Kasım 2024’te duyuruldu. E-ticaret temasında bu, geliştiricinin kullandığı yapay zekâ destekli aracın tema projesine bağlanıp doğal dille verilen bir isteği önizlenebilir bir değişikliğe dönüştürebilmesi demektir. Yayınlama kararı yine insanda kalmalıdır."
takeaways:
  - "MCP, yapay zekâ uygulamaları ile dış araçlar arasındaki bağlantıyı standartlaştıran açık bir protokoldür."
  - "Protokol bir yapay zekâ modeli değildir; modelin hangi araçlara nasıl ulaşacağını tanımlar."
  - "Tema geliştirmede MCP, isteği yazmak ile sonucu önizlemek arasındaki elle yapılan adımları azaltır; incelemeyi ortadan kaldırmaz."
  - "Yapay zekâ destekli değişiklikler önce geliştirme kopyasında yapılmalı, yayın ayrı bir onaya bağlanmalıdır."
  - "ShopiLens’te özel tema MCP ve CLI araçlarıyla geliştirme kopyası üzerinde hazırlanır ve gerçek ürünlerle önizlenir."
faq:
  - q: "MCP nedir?"
    a: "MCP (Model Context Protocol), yapay zekâ uygulamalarının dış araçlara ve veri kaynaklarına standart bir yolla bağlanmasını sağlayan açık bir protokoldür. Anthropic tarafından Kasım 2024’te duyuruldu."
  - q: "MCP bir yapay zekâ modeli mi?"
    a: "Hayır. MCP bir model değil, bir bağlantı standardıdır. Modelin hangi araçları görebileceğini ve bu araçları nasıl çağıracağını tanımlar."
  - q: "MCP ile tema geliştirmek için kod bilmek gerekir mi?"
    a: "Mağaza sahibi olarak gerekmez; bu işi ajansın veya geliştiricin yapar. Senin payına düşen, değişikliği gerçek ürünlerinle önizlemek ve yayın onayını kimin vereceğini netleştirmektir."
  - q: "Yapay zekânın yaptığı değişiklik doğrudan yayına girer mi?"
    a: "ShopiLens’te değişiklik bir geliştirme kopyasında yapılır ve gerçek ürünlerle önizlenir. Yayınlama ayrı bir onay ve yetki gerektirir."
  - q: "ShopiLens’te MCP ile tema geliştirmeye nereden başlanır?"
    a: "Hazır projeden veya boş şablondan başlanır. Kurulum adımları ve komutlar geliştirici dokümanlarında yer alır: dev.shopilens.com/tr."
cta:
  title: "Özel temanı kendi ürünlerinle birlikte konuşalım."
related:
  - label: "Özel tema geliştirme"
    href: "/tr/temalar/ozel-tema/"
  - label: "Ajanslar ve partner programı"
    href: "/tr/ajanslar/"
  - label: "E-ticaret sitesi kurma"
    href: "/tr/platform/e-ticaret-sitesi/"
---

MCP (Model Context Protocol), yapay zekâ uygulamalarının dış araçlara ve verilere standart bir yolla bağlanmasını sağlayan açık bir protokoldür. Anthropic tarafından Kasım 2024’te duyuruldu. E-ticaret teması geliştirirken MCP, geliştiricinin kullandığı yapay zekâ destekli aracın tema projesiyle doğrudan konuşabilmesi anlamına gelir. Bu yazı protokolü, iş akışını ve alınması gereken önlemleri anlatır.

## MCP nedir?

MCP, bir yapay zekâ uygulamasının dış sistemlerdeki araçları ve verileri nasıl keşfedeceğini ve kullanacağını tanımlayan açık bir protokoldür. Bir yapay zekâ modeli değildir; modelin dünyayla bağlantı kurma biçimidir.

Protokolden önce her bağlantı ayrı ayrı yazılıyordu. Bir yapay zekâ aracını bir sisteme bağlamak isteyen ekip, o araca özel bir köprü geliştiriyor; başka bir araç için aynı işi yeniden yapıyordu. MCP bu köprüyü ortak bir biçime bağlar: sistem kendini bir kez tanıtır, protokolü konuşan uygulamalar ona aynı yolla ulaşır.

Yapı üç parçadan oluşur.

- **Uygulama (host).** Geliştiricinin kullandığı yapay zekâ destekli araç.
- **MCP sunucusu.** Dış sistemin yeteneklerini protokol üzerinden sunan bileşen. Örneğin bir e-ticaret platformunun tema araçları.
- **Yetenekler.** Sunucunun açtığı araçlar (yapılabilecek işlemler), kaynaklar (okunabilecek veriler) ve hazır istek kalıpları.

### Sade bir benzetme

Priz standardını düşün. Evindeki her cihaz için duvara ayrı bir bağlantı çektirmezsin; cihazın fişi standarda uyuyorsa prize takarsın. MCP, yapay zekâ uygulamaları ile dış sistemler arasında benzer bir ortak fiş görevi görür. Prizin kendisi iş yapmaz; işi yapan, ona bağlanan cihaz ve arkasındaki tesisattır.

Benzetmenin sınırı da burada: standart bağlantı, sonucun doğru olacağı anlamına gelmez. Modelin ürettiği değişikliği yine bir insanın incelemesi gerekir.

## MCP tema geliştirmede neyi değiştirir?

MCP, tema geliştirmede isteği yazmak ile sonucu görmek arasındaki elle yapılan adımları azaltır. Geliştirici yapay zekâ aracına ne istediğini anlatır; araç, platformun MCP üzerinden sunduğu işlemleri kullanarak değişikliği tema projesinde hazırlar.

Ajanslar ve geliştiriciler için bunun üç pratik sonucu vardır.

- **Bağlam.** Araç, temanın yapısını ve platformun kurallarını tahmin etmek yerine sunucunun sunduğu bilgiden öğrenir.
- **Tekrarlanabilirlik.** Aynı tür iş, farklı müşterilerin projelerinde aynı yoldan yürütülür.
- **İnceleme odaklı çalışma.** Geliştiricinin zamanı satır satır yazmaktan çok, üretilen değişikliği okumaya ve önizlemeye kayar.

| Konu | Geleneksel tema geliştirme | MCP ile |
| --- | --- | --- |
| İsteğin anlatılması | Tasarım dosyası ve iş listesiyle, geliştiriciye | Doğal dille, yapay zekâ destekli araca; geliştirici yönlendirir |
| Platform bilgisi | Geliştirici dokümandan okur | Araç, MCP sunucusunun sunduğu bilgiyi de kullanır |
| Değişikliğin yazılması | Geliştirici elle yazar | Araç önerir ve uygular, geliştirici inceler |
| Hata riski | İnsan hatası | Modelin isteği yanlış yorumlaması; inceleme şart |
| Sorumluluk | Geliştiricide | Yine geliştiricide ve yayın onayını verende |
| Gerekli beceri | Tema dili ve platform bilgisi | Aynı bilgi, artı isteği net tarif etme ve çıktıyı denetleme |

Tablodaki son satır önemlidir: MCP, tema bilgisine duyulan ihtiyacı kaldırmaz. Neyin doğru olduğunu bilmeyen biri, üretilen değişikliğin doğru olup olmadığını da değerlendiremez.

## MCP ile tema geliştirme adım adım nasıl ilerler?

MCP ile tema geliştirme, bir başlangıç projesinden yayın onayına uzanan beş adımda ilerler. Aşağıdaki sıra ShopiLens’teki özel tema akışıdır.

1. **Başlangıcı seç.** Hazır projeden veya boş şablondan başlanır.
2. **Geliştirme kopyasında çalış.** Ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışır. İstek doğal dille verilir.
3. **Gerçek ürünlerle önizle.** Değişiklik gerçek ürünlerle önizlenir: ana sayfa, koleksiyon ve ürün sayfası.
4. **Doğrula.** Tema doğrulamadan geçer. Tema SEO denetimi başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri gösterir; düzeltme yine önizlemede kontrol edilir.
5. **Yayın onayı.** Yayınlama ayrı bir onay ve yetki gerektirir.

### Örnek: ATKI’nin kış vitrini

Bu örnek kurgusaldır ve ShopiLens ana sayfasındaki tanıtım örneğiyle aynıdır. Örnek mağaza ATKI, kış sezonu için vitrinini güncellemek istiyor. Geliştirici, araca şu isteği yazıyor:

> Kış koleksiyonunu öne çıkar.

Araç değişikliği geliştirme kopyasında hazırlıyor ve ekranda şu durum görünüyor: “Önizleme hazır”. Tanıtım örneğindeki not da bunu söyler: bu bir önizlemedir, yayınlama ayrı bir onay gerektirir. ATKI ekibi ana sayfaya, koleksiyona ve kahverengi yün paltonun ürün sayfasına bakar, sonra yayın onayına karar verir.

Örnekteki istek bilerek kısadır. Gerçek işte geliştirici hangi bölümün, hangi koleksiyonun ve hangi sırayla gösterileceğini de tarif eder; istek ne kadar netse inceleme o kadar kısa sürer.

## Yapay zekâ destekli değişiklik neden doğrudan yayına girmemeli?

Yapay zekâ destekli bir değişiklik doğrudan yayına girmemelidir, çünkü model isteği senin kastettiğinden farklı yorumlayabilir ve bunu ancak sonucu gören biri fark eder. Vitrin, müşterinin gördüğü yerdir; oradaki bir hata doğrudan satışa dokunur.

İki önlem bu riski yönetilebilir kılar.

- **Geliştirme kopyası.** Değişiklik, üzerinde çalışmak için ayrılmış bir kopyada yapılır. Deneme, geri alma ve yeniden isteme bu kopyada olur.
- **Ayrı yayın onayı.** Geliştirmek ile yayınlamak ayrı işlerdir ve ayrı yetkiye bağlanır. Değişikliği hazırlayan kişi ya da araç, yayına alan kişi olmak zorunda değildir.

Önizlemede bakılacaklar için kısa bir liste işini görür.

1. Doğru koleksiyon ve doğru ürünler mi görünüyor?
2. Ürün adları, fiyatlar ve görseller yerinde mi?
3. Sayfa telefonda nasıl görünüyor?
4. Başlık sırası, alternatif metinler ve bağlantı adları eksiksiz mi?
5. İstenmeyen bir bölüm değişmiş mi?

Ajansla çalışıyorsan yayın onayını kimin vereceğini işin başında konuş. Bu, teknik bir ayrıntı değil, mağazanın sorumluluğunun kimde olduğu sorusudur.

## ShopiLens bu işi nasıl ele alıyor?

ShopiLens’te özel tema, MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde hazırlanır. Hazır projeden veya boş şablondan başlanır, değişiklik gerçek ürünlerle önizlenir, doğrulama yapılır ve yayınlama ayrı bir onay ve yetki gerektirir. Mağaza sayfaları Rust tabanlı tema motoruyla oluşturulur; bu tercihin arkasındaki düşünceyi [e-ticarette site hızı](/tr/blog/e-ticarette-site-hizi-rust/) yazısında anlattık.

Bu yazıda belirli bir yapay zekâ aracının ya da kod düzenleyicinin adını vermiyoruz. Kurulum adımları, komutlar ve güncel bilgiler [ShopiLens geliştirici dokümanlarında](https://dev.shopilens.com/tr/) yer alır.

Mağaza sahibiysen sürecin senin açından nasıl göründüğünü [özel tema geliştirme](/tr/temalar/ozel-tema/) sayfasında okuyabilirsin. Müşterilerin için tema geliştiren bir ekipsen [ajanslar ve partner programı](/tr/ajanslar/) sayfası kapsamı anlatır. Her mağazanın özel temaya ihtiyacı yoktur; [hazır bir temayla mağaza kurmak](/tr/platform/e-ticaret-sitesi/) çoğu başlangıç için yeterlidir.

## 2027’ye girerken MCP’yi nasıl değerlendirmelisin?

MCP’yi bir sihir olarak değil, bir bağlantı standardı olarak değerlendir. Protokol, yapay zekâ aracının platforma ulaşmasını düzenler; ne isteneceğine, sonucun doğru olup olmadığına ve yayına girip girmeyeceğine yine insanlar karar verir.

Bir ajans ya da platform seçerken şu üç soruyu sor: Değişiklik nerede yapılıyor, yayından önce gerçek ürünlerimle görebiliyor muyum, yayın onayını kim veriyor? Yanıtlar netse, aracın hangisi olduğu ikinci plandadır.

Temanın arama tarafındaki etkisini de unutma. Başlık düzeni ve görsel metinleri, içeriğinin arama motorları ve yapay zekâ asistanları tarafından nasıl okunduğunu etkiler; ayrıntısı [GEO ve yapay zekâ aramaları](/tr/blog/e-ticarette-geo-yapay-zeka-aramalari/) yazısında.

Özel tema ihtiyacını kendi ürünlerin üzerinden konuşmak istersen [demo talep et](/tr/demo/).

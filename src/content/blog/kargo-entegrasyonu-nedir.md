---
title: "Kargo entegrasyonu nedir? 2027 için e-ticaret satıcı rehberi"
description: "Kargo entegrasyonu nedir, siparişte nerede durur, hangi veriyi taşır? Elle ve bağlı akışı karşılaştır, sağlayıcı sayfasında neye bakacağını öğren."
pubDate: 2026-11-28
category: "Operasyon"
tags: ["kargo entegrasyonu", "e-ticaret kargo", "gönderi takibi", "sipariş yönetimi"]
summary: "Kargo entegrasyonu, mağazandaki sipariş kaydı ile kargo şirketinin sistemi arasındaki veri bağlantısıdır. Gönderi kaydı, takip numarası ve gönderi durumu elle yazılmak yerine bu bağlantıdan geçer. Hangi işlemin bağlantıdan yürüdüğü sağlayıcıya göre değişir; bağlamadan önce sağlayıcı sayfasını oku."
takeaways:
  - "Kargo entegrasyonu, siparişin paketleme ile teslimat arasındaki adımını kargo şirketinin sistemine bağlar."
  - "Bağlantıda genellikle üç bilgi dolaşır: gönderi kaydı, takip numarası ve gönderi durumu."
  - "Kargo ücretin ve teslimat koşulların kargo şirketiyle yaptığın anlaşmaya bağlıdır; entegrasyon bunları değiştirmez."
  - "Sağlayıcı sayfasında gerekli hesaba, desteklenen işlemlere, aktarım yönü ve sıklığına, kuruluma, ücrete ve desteğe bak."
  - "ShopiLens’te fatura ve gönderi adımlarını siparişte takip edersin; kullanılabilen işlemler bağlantıya göre değişir."
faq:
  - q: "Kargo entegrasyonu nedir?"
    a: "Kargo entegrasyonu, e-ticaret mağazandaki sipariş kaydı ile kargo şirketinin sistemi arasında kurulan veri bağlantısıdır. Gönderi kaydı, takip numarası ve gönderi durumu gibi bilgiler iki sistem arasında elle yazılmadan taşınır."
  - q: "Kargo entegrasyonu için kargo şirketiyle anlaşmam gerekir mi?"
    a: "Çoğu bağlantı, kargo şirketindeki müşteri hesabının bilgileriyle kurulur. Hangi hesabın ve hangi bilgilerin gerektiği sağlayıcıya göre değişir; sağlayıcı sayfasında kontrol et."
  - q: "Kargo entegrasyonu kargo ücretimi değiştirir mi?"
    a: "Hayır. Gönderi ücretin ve teslimat koşulların kargo şirketiyle yaptığın anlaşmaya bağlıdır. Entegrasyon yalnızca bilginin iki sistem arasında nasıl taşındığını belirler."
  - q: "Günde birkaç sipariş alıyorum, kargo entegrasyonuna ihtiyacım var mı?"
    a: "Az siparişte elle çalışmak yürür. Adres ve takip numarası yazarken hata yapmaya, müşteriden “kargom nerede” sorusu almaya başladıysan bağlantıyı değerlendirmenin zamanı gelmiştir."
  - q: "ShopiLens’te bir siparişin kargo adımını takip edebilir miyim?"
    a: "Evet. ShopiLens’te siparişi açar, ürünlerini ve stok durumunu görür, fatura ve gönderi adımlarını aynı kayıtta takip edersin. Kullanabileceğin işlemler bağlantıya göre değişir."
cta:
  title: "Gönderi akışını kendi siparişlerinle görelim."
related:
  - label: "Kargo entegrasyonları"
    href: "/tr/entegrasyonlar/kargo/"
  - label: "Sipariş ve stok yönetimi"
    href: "/tr/platform/siparis-stok/"
  - label: "Entegrasyon dizini"
    href: "/tr/entegrasyonlar/"
---

Kargo entegrasyonu, e-ticaret mağazandaki sipariş kaydı ile çalıştığın kargo şirketinin sistemi arasında kurulan veri bağlantısıdır. Gönderi kaydı, takip numarası ve gönderi durumu elle yazılmak yerine bu bağlantıdan geçer. 2027’ye girerken e-ticaret kargo entegrasyonu seçerken asıl soru şudur: hangi bilgi, hangi yönde ve ne sıklıkla aktarılıyor?

## Kargo entegrasyonu nedir?

Kargo entegrasyonu, iki ayrı sistemin aynı gönderi hakkında aynı bilgiyi tutmasını sağlayan bağlantıdır. Bir yanda mağazan vardır: sipariş, alıcı adresi, paketin içindeki ürünler. Öbür yanda kargo şirketinin sistemi vardır: gönderi kaydı, takip numarası, dağıtım durumu.

Bağlantı yoksa bu iki sistemi sen birleştirirsin. Adresi kargo şirketinin ekranına yeniden yazar, takip numarasını siparişe geri kopyalarsın. Bağlantı varsa bu bilgilerin bir bölümü ya da tamamı sistemler arasında taşınır.

Burada “bir bölümü” ifadesi önemlidir. Kargo entegrasyonu tek bir özellik değil, bir işlem listesidir. Bir bağlantı yalnızca gönderi kaydı açar, bir başkası durum bilgisini de geri getirir. Bu yüzden “kargo entegrasyonu var mı” sorusu yetmez; “hangi işlemler var” diye sorman gerekir.

## Bir sipariş kargoya teslim edilene kadar hangi adımlardan geçer?

Bir sipariş, alındığı andan kargoya verildiği ana kadar üç temel adımdan geçer: sipariş alınır, paket hazırlanır, paket kargoya teslim edilir. Kargo bağlantısı ikinci ile üçüncü adımın arasında devreye girer ve teslimata kadar sürer.

Aşağıdaki akış bir örnektir. ATKI kurgusal bir tekstil mağazasıdır; gerçek bir müşteri değildir. Örnek sipariş #1048, içinde bir kahverengi yün palto (ATK-104, M beden) bulunan bir web mağaza siparişidir.

| Saat | Adım | Bu adımda ne olur? |
|---|---|---|
| 10.24 | Sipariş alındı | Sipariş kaydı oluşur; ürün, alıcı ve adres bilgisi bellidir. |
| 10.41 | Paket hazırlanıyor | Ürün raftan alınır, paketlenir, fatura adımı tamamlanır. |
| 11.12 | Kargoya teslim edildi | Paket kargo şirketine verilir; gönderi artık takip numarasıyla izlenir. |

Kargo bağlantısının yeri 10.41 ile 11.12 arasıdır. Paket hazırlanırken kargo şirketinde bir gönderi kaydı açılması gerekir. Bu kayıt açıldığında bir takip numarası doğar. 11.12’den sonra ise paketin durumu kargo şirketinin sisteminde değişmeye başlar: yolda, dağıtımda, teslim edildi.

Fatura adımı da aynı aralıkta durur. Onu ayrı bir yazıda anlattık: [e-ticaret için e-fatura entegrasyonu rehberi](/tr/blog/e-fatura-entegrasyonu-e-ticaret/).

## Kargo bağlantısında hangi veriler taşınır?

Kargo bağlantısında genellikle üç tür bilgi dolaşır: gönderi kaydı, takip numarası ve gönderi durumu. Her biri farklı bir yönde hareket eder.

- **Gönderi kaydı.** Mağazadan kargo şirketine gider. Alıcı adı, adres, telefon ve paket bilgisi bu kayıtla iletilir.
- **Takip numarası.** Kargo şirketinden mağazaya döner. Siparişe işlenir ve müşteriyle paylaşılır.
- **Gönderi durumu.** Kargo şirketinden mağazaya döner. Paketin yolda, dağıtımda ya da teslim edilmiş olduğunu gösterir.

Aktarım yönü bu yüzden sağlayıcı sayfasında aranacak ilk bilgilerdendir. Yalnızca mağazadan kargoya çalışan bir bağlantıda takip numarasını yine sen girersin. Durum bilgisinin ne sıklıkla güncellendiği de bağlantıdan bağlantıya değişir.

## Elle çalışmak ile bağlı çalışmak arasında ne fark var?

Fark, aynı bilginin kaç kez yazıldığıdır. Elle çalışırken her gönderi için iki sistem arasında kopyalama yaparsın; bağlı çalışırken bilgi bir kez girilir ve taşınır.

| İş | Elle çalışırken | Bağlantı varken |
|---|---|---|
| Gönderi kaydı | Adresi kargo şirketinin ekranına yeniden yazarsın. | Sipariş bilgisi gönderi kaydına aktarılır. |
| Takip numarası | Numarayı kopyalayıp siparişe işlersin. | Numara siparişe geri döner. |
| Gönderi durumu | Kargo şirketinin sitesinden tek tek sorgularsın. | Durumu siparişin üzerinde görürsün. |
| Müşteri sorusu | Yanıt için iki ekran açarsın. | Yanıt için siparişi açman yeter. |
| Hata riski | Yazım hatası adrese ve numaraya yansır. | Yeniden yazma adımı azalır. |

Tablonun sağ sütunu, ilgili işlem bağlantıda destekleniyorsa geçerlidir. Bağlantı her işi kapsamayabilir; kapsamadığı satırda sol sütundaki gibi çalışmaya devam edersin.

Günde birkaç sipariş alan bir mağazada elle çalışmak yürür. Sipariş sayısı arttıkça ya da satış birden fazla kanala yayıldıkça kopyalama işi büyür. Pazaryerinde de satıyorsan gönderi süreci kanaldan kanala farklı işleyebilir; bunu [pazaryeri entegrasyonu rehberinde](/tr/blog/pazaryeri-entegrasyonu-nedir/) ele aldık.

## Sağlayıcı sayfasında neye bakmalısın?

Bir kargo bağlantısını kurmadan önce altı bilgiye bakmalısın: gerekli hesap, desteklenen işlemler, aktarım yönü ve sıklığı, kurulum, ücret ve destek. Sırayla ilerle.

1. **Gerekli hesap.** Bağlantı çoğu zaman kargo şirketindeki müşteri hesabının bilgileriyle kurulur. Hangi bilgilerin istendiğini önceden öğren.
2. **Desteklenen işlemler.** Gönderi kaydı, takip numarası, gönderi durumu: hangileri bağlantıdan yürüyor, hangileri sende kalıyor?
3. **Aktarım yönü ve sıklığı.** Bilgi tek yönlü mü, çift yönlü mü akıyor? Durum ne sıklıkla güncelleniyor?
4. **Kurulum.** Bağlantıyı sen mi kuruyorsun, destek ekibi mi? Kurulumdan önce senden ne bekleniyor?
5. **Ücret.** Bağlantı hangi pakete dahil, gönderi başına ek bir ücret var mı?
6. **Destek.** Gönderi bilgisi gelmediğinde platforma mı, kargo şirketine mi başvuracaksın?

Bu soruların kısa bir denetim tablosu [kargo entegrasyonları sayfasında](/tr/entegrasyonlar/kargo/) yer alıyor. Sorulara geçmeden önce kendi akışını yaz: günde kaç paket çıkıyor, iade gönderilerini nasıl karşılıyorsun, kapıda ödemeli gönderin var mı? Sağlayıcı sayfasını bu listeyle karşılaştırmak, genel bir özellik listesi okumaktan daha çok işine yarar.

## Kargo entegrasyonunda sık yapılan hatalar

En sık yapılan hata, entegrasyonu kargo anlaşmasının yerine koymaktır. Gönderi ücretin, teslimat süren ve iade koşulların kargo şirketiyle yaptığın anlaşmadan gelir. Bağlantı bu koşulları değiştirmez; yalnızca bilginin nasıl taşındığını belirler.

Dikkat etmen gereken diğer noktalar:

- **Adres verisini temiz tutmamak.** Bağlantı, siparişteki adresi olduğu gibi taşır. Eksik ilçe ya da hatalı telefon, gönderi kaydına da aynı biçimde geçer.
- **İade yönünü unutmak.** Çıkış gönderisi kadar iade gönderisinin de nasıl kaydedildiğini sor.
- **Tek kanala göre karar vermek.** Kendi siten ile pazaryeri siparişlerinde gönderi adımı aynı biçimde işlemeyebilir.
- **Dizinde görmediğin bir bağlantıyı var saymak.** Sağlayıcı sayfası yoksa destek olduğunu varsayma; sor.

## ShopiLens kargo adımını nasıl ele alıyor?

ShopiLens’te fatura ve gönderi adımlarını siparişin üzerinde takip edersin. Siparişi açtığında ürünlerini, stok durumunu ve siparişin geldiği kanalı aynı kayıtta görür, gerekiyorsa iç not eklersin. Ayrıntısı [sipariş ve stok yönetimi sayfasında](/tr/platform/siparis-stok/) anlatılıyor.

Gönderi adımında kullanabileceğin işlemler bağlantıya göre değişir. Bu yüzden ShopiLens’te kargo, [entegrasyon dizininde](/tr/entegrasyonlar/) ayrı bir kategoridir. Her sağlayıcı sayfası, desteklenen işlemleri ve aktarım yönünü gösterir.

Bu yazıda kargo şirketi adı vermiyoruz. Çalıştığın şirketi dizinde ara ve sayfasını yukarıdaki altı soruyla oku. Dizinde bulamadığın bir şirket için destek varsayma; demo görüşmesinde sor. Paket ve fiyat bilgisi için [fiyatlar sayfasına](/tr/fiyatlar/) bakabilirsin.

## Sıradaki adımın ne olmalı?

Sıradaki adımın, kendi gönderi akışını yazıya dökmek ve sağlayıcı sayfasıyla karşılaştırmaktır. Üç kısa işle başla:

1. Bir siparişin “alındı” ile “kargoya teslim edildi” arasında geçtiği adımları sırala. Hangi bilgiyi kaç kez yazdığını işaretle.
2. Çalıştığın kargo şirketini entegrasyon dizininde ara; desteklenen işlemleri ve aktarım yönünü oku.
3. Eksik kalan soruları not al ve [demo talep et](/tr/demo/). Formda kargo şirketini ve gönderi düzenini yazarsan görüşmeyi kendi siparişlerin üzerinden yaparız.

# Fiyat önerisi ve rakip referansı

> Durum: **ÖNERİ — ticari ekip onayı bekliyor.** Sayfa `src/data/pages/pricing.ts` içindeki `pricingPublished` değeri `true` yapılana kadar arama motorlarına kapalıdır.
> Bu belge iç kullanım içindir; sitede rakip adı geçmez.

## Talimat
Ürün sahibi: sayfa düzeni Linnworks fiyat sayfası gibi, fiyat gösterimi ikas gibi; paket adları önerilecek; fiyatlar ikas'tan en az %30 düşük olacak.

## Referans: ikas (ikas.com/tr/e-ticaret-paketleri, 28.11.2026 tarihinde okundu)
Sayfa, yıllık ödemedeki aylık karşılığı büyük gösteriyor; altında üstü çizili yıllık liste fiyatı ve indirimli yıllık toplam var. O gün "hafta sonuna özel" kampanya bandı da yayındaydı; aşağıdaki rakamlar sayfada görünen paket fiyatlarıdır.

| ikas paketi | Aylık karşılık | Yıllık toplam (indirimli) | Üstü çizili yıllık |
|---|---|---|---|
| Lift | ₺4.660 | ₺55.927 | ₺79.896 |
| Scale | ₺6.998 | ₺83.983 | ₺119.976 |
| Scale Plus | ₺11.618 | ₺139.423 | ₺199.176 |
| Premium | ₺40.000'den başlayan | — | — |

ikas'ta ayrıca ücretsiz bir "Start" paketi var. ShopiLens için ücretsiz paket önerilmedi (teyitsiz).

## Öneri: ShopiLens paketleri

| Paket | Aylık karşılık | Yıllık toplam | Karşılık geldiği ikas paketi | Fark |
|---|---|---|---|---|
| Vitrin | ₺3.190 | ₺38.280 | Lift ₺4.660 | %31,5 düşük |
| Çarşı | ₺4.790 | ₺57.480 | Scale ₺6.998 | %31,6 düşük |
| Pasaj | ₺7.890 | ₺94.680 | Scale Plus ₺11.618 | %32,1 düşük |
| Özel | ₺27.500'den başlayan | — | Premium ₺40.000 | %31,3 düşük |

Paket adları marka cümlesindeki "vitrin" temasından türetildi: tek mağaza (Vitrin), çok kanallı satış (Çarşı), özelleştirilmiş mağaza (Pasaj).

## Bilinçli olarak yapılmayanlar
- **Üstü çizili fiyat yok.** Gerçekte uygulanmamış bir "liste fiyatı" göstermek yanıltıcı indirim sayılır; Türkiye'de indirimli fiyat gösterimi önceki gerçek fiyata dayanmak zorundadır.
- **Geri sayım, "sınırlı sayıda", "en çok tercih edilen" yok.** Kanıtlanamayan ifadeler marka kuralına aykırı. Orta paket yalnız "Önerilen" olarak işaretli.
- **Sayısal limit yok** (ürün adedi, kullanıcı sayısı). Ürün ekibinden gelmedi.
- **Paket içerikleri yalnız doğrulanmış yeteneklerden** oluşuyor; hangi yeteneğin hangi pakette olduğu öneridir.

## Onaylanması gerekenler
1. Paket adları, içerik dağılımı ve dört bedel.
2. Fiyatların KDV hariç ve yıllık ödeme koşuluyla gösterilmesi.
3. "ShopiLens satışlarından yüzde almaz" ilkesi.
4. Aylık ödeme seçeneği, paket değiştirme ve iptal koşulları.
5. Rakip fiyatı değiştikçe %30 farkın korunup korunmayacağı (ikas kampanya dönemlerinde fiyat değiştiriyor).

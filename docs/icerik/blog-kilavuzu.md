# Blog yazım kılavuzu

Blog yazıları `src/content/blog/*.md` dosyalarıdır. Dosya adı adresi belirler: `pazaryeri-entegrasyonu-nedir.md` → `/tr/blog/pazaryeri-entegrasyonu-nedir/`.
Genel kurallar için önce `docs/icerik/editor-kilavuzu.md` okunur (marka sesi, doğrulanmış yetenekler, yasak ifadeler). Bu belge blog için ek kuralları verir.

## 1. Ön bilgi (frontmatter)

```yaml
---
title: "Pazaryeri entegrasyonu nedir? 2027 için satıcı rehberi"   # ≤ 65 karakter, birincil anahtar kelime başta
description: "…"            # 140–160 karakter, sen hitabı, bir fayda + bir eylem
pubDate: 2026-11-28
category: "Pazaryerleri"    # Başlangıç | Pazaryerleri | Operasyon | Altyapı | Tema ve MCP | SEO ve GEO
tags: ["pazaryeri entegrasyonu", "trendyol", "çok kanallı satış"]   # 3–5 etiket, küçük harf
summary: "…"                # "Kısaca" kutusu: 2–3 cümle, sorunun doğrudan yanıtı. Tek başına okunabilir olmalı.
takeaways:                  # 3–5 madde, her biri tek cümle
  - "…"
faq:                        # 3–5 gerçek okur sorusu, 1–3 cümlelik kendi başına doğru yanıt
  - q: "…"
    a: "…"
cta:
  title: "Kanallarını kendi verinle görelim."   # kapanış bandı başlığı, sen hitabı
related:                    # 2–3 site içi sayfa (blog dışı), sonda eğik çizgiyle
  - label: "Pazaryeri entegrasyonları"
    href: "/tr/entegrasyonlar/pazaryeri/"
---
```

## 2. Gövde
- Markdown. `#` (H1) kullanma; başlık ön bilgiden gelir. Bölümler `##`, alt bölümler `###`.
- 900–1.400 kelime. İlk paragraf (40–70 kelime) sorunun doğrudan yanıtıdır; anahtar kelimeyi doğal biçimde içerir.
- En az dört `##` bölümü; başlıkların yarısı soru biçiminde ("… nedir?", "… nasıl yapılır?"). Her bölümün ilk cümlesi o sorunun yanıtıdır.
- En az bir tablo veya numaralı adım listesi. Kısa paragraflar (en çok 4 cümle).
- Yazı içinde en az 3 site içi bağlantı: ilgili ürün sayfası, bir başka blog yazısı, `/tr/demo/`. Bağlantı adı hedefi anlatır.
- Son bölümden önce "ShopiLens bu işi nasıl ele alıyor?" benzeri bir bölümde ürünü anlat; yalnız doğrulanmış yeteneklerle.

## 3. Doğruluk
- **ShopiLens hakkında** yalnız `editor-kilavuzu.md` §2'deki doğrulanmış yetenekler yazılır. Fiyat ve paket adı yazma (öneri aşamasında); "paket ve fiyat bilgisi fiyatlar sayfasında" diyerek `/tr/fiyatlar/` bağlantısı verebilirsin.
- **Sektör hakkında** genel ve doğru bilgi yazılabilir; ama **istatistik, yüzde, pazar büyüklüğü, araştırma sonucu, tarihli yasal eşik uydurma**. Emin olmadığın sayıyı yazma. "Araştırmalara göre" deyip kaynak göstermemek yasak.
- Kesin bildiğin teknik olgular serbest: Core Web Vitals ölçütleri (LCP ≤ 2,5 sn, INP ≤ 200 ms, CLS ≤ 0,1 "iyi" eşikleri), MCP'nin açık bir protokol olduğu ve Anthropic tarafından Kasım 2024'te duyurulduğu, CSV ve XLSX'in ne olduğu, canonical ve site haritasının işlevi.
- Rakip platform adı yazma. Pazaryeri adları (Trendyol, Hepsiburada, Etsy, N11, Amazon) genel bağlamda geçebilir; ama ShopiLens'in bağlandığı pazaryerleri olarak yalnız **Trendyol, Hepsiburada, Etsy** sayılır ve işlem kapsamı için sağlayıcı sayfasına yönlendirilir.
- Kargo, e-fatura ve ödeme şirketi adı yazma. E-fatura yazısında yasal yükümlülük, ciro eşiği, tarih yazma; "kendi durumun için mali müşavirine danış" de.
- Hız yazısında ShopiLens için ölçüm, süre, yüzde veya karşılaştırma yazma. Yazılabilecek tek ürün olgusu: "ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur."
- "2027" başlıkta ve girişte güncellik için kullanılır; gelecek hakkında kesin kehanet değil, "2027'ye girerken dikkat edilecekler" çerçevesi.

## 4. Mevcut rotalar
`/tr/`, `/tr/platform/`, `/tr/platform/e-ticaret-sitesi/`, `/tr/platform/urun-katalog/`, `/tr/platform/urun-aktarimi/`, `/tr/platform/siparis-stok/`, `/tr/platform/raporlar/`, `/tr/platform/seo/`, `/tr/entegrasyonlar/`, `/tr/entegrasyonlar/pazaryeri/`, `/tr/entegrasyonlar/kargo/`, `/tr/entegrasyonlar/e-fatura/`, `/tr/entegrasyonlar/odeme/`, `/tr/temalar/ozel-tema/`, `/tr/ajanslar/`, `/tr/fiyatlar/`, `/tr/magaza-tasima/`, `/tr/demo/`, `/tr/kaynaklar/`, `/tr/kaynaklar/baslangic/`, `/tr/yardim/`, `/tr/blog/`.

Blog yazıları (dosya adları sabit; birbirine bağlantı verirken bu adresleri kullan):
`/tr/blog/2027-e-ticaret-sitesi-nasil-kurulur/`, `/tr/blog/pazaryeri-entegrasyonu-nedir/`, `/tr/blog/kendi-siten-mi-pazaryeri-mi/`, `/tr/blog/kargo-entegrasyonu-nedir/`, `/tr/blog/e-fatura-entegrasyonu-e-ticaret/`, `/tr/blog/e-ticarette-site-hizi-rust/`, `/tr/blog/mcp-nedir-e-ticaret-temasi/`, `/tr/blog/excel-ile-urun-yukleme/`, `/tr/blog/e-ticarette-geo-yapay-zeka-aramalari/`.

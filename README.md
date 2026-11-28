# ShopiLens — Türkçe pazarlama sitesi (Astro)

```bash
npm install
npm run dev      # http://localhost:4321/tr/
npm run build    # astro check + statik çıktı (dist/)
```

## Yapı

| Yol | İçerik |
| --- | --- |
| `src/data/pages/*.ts` | Yayın metinleri (ana sayfa, platform, entegrasyon dizini). Metin değişikliği yalnız burada yapılır. |
| `src/data/navigation.ts` | Site haritası, üst menü, mobil menü, alt menü. |
| `src/data/links.ts` | Ürün ekibinden beklenen adresler (`null` = henüz yok → bağlantı gizlenir ya da alternatif eyleme düşer) ve `launch.openSignup` anahtarı. |
| `src/data/pending.ts` | Metni henüz gelmemiş sayfalar: noindex yer tutucu olarak üretilir, sitemap'e girmez. |
| `src/styles/tokens.css` | Geçici tasarım belirteçleri. Tema tasarımı gelince yalnız burası ve bileşen stilleri değişir. |
| `src/components/` | Header, Footer, Hero, Faq, Button, CtaButton, EditorNote, SampleBadge… |

## Kurallar

- **Ajans notları** veride `editorNote` alanındadır. Yalnız `npm run dev` + `PUBLIC_SHOW_EDITOR_NOTES=true` iken görünür, canlı derlemeye girmez.
- **Lansman:** açık kayıt başladığında `links.signup` doldurulup `launch.openSignup = true` yapılır; tüm ana eylemler “Mağazanı oluştur” olur.
- **Yeni sayfa metni geldiğinde:** yolu `pending.ts`'ten çıkar, `src/data/pages/` altına verisini ekle, `src/pages/tr/...` altında sayfasını oluştur.
- **Alan adı:** `SITE_URL` ortam değişkeni (canonical, sitemap, robots.txt).

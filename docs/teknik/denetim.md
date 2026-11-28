# Teknik denetim: erişilebilirlik, performans ve HTML içi SEO

**Kapsam:** `src/` tamamı, `astro.config.mjs`, derlenmiş çıktı (`dist`).
**Ölçüt:** WCAG 2.2 AA, Core Web Vitals hazırlığı, HTML içi SEO.
**Tarih:** 28.11.2026

## Yöntem ve önemli not

- Denetim sırasında başka bir mühendis kodu değiştiriyordu (JSON-LD, llms.txt, robots, OG, sondaki eğik çizgi, yeni tasarım belirteçleri, Inter fontu). Kod iki kez okundu ve derlendi: önce ilk sürüm, sonra **21:38 UTC** sürümü. Aşağıdaki bulgular ikinci sürüme göredir. İlk sürümde görülüp sonra düzelen sorunlar "Düzeldi" bölümünde.
- Satır numaraları 21:38 UTC anındaki dosyalara aittir. Dosyalar değişmeye devam ettiği için her bulguda CSS seçicisi ya da fonksiyon adı da var.
- Paralel çalışmayı bozmamak için derleme proje `dist/` klasörüne değil, geçici bir klasöre `astro build --outDir …` ile yapıldı. `astro check` sonucu: 0 hata, 0 uyarı. Sunucu `astro preview --port 4400` ile başlatıldı, denetim bitince durduruldu.
- Playwright (Chromium) ile 1280 px ve 390 px genişlikte şu sayfalar tarandı: `/tr/`, `/tr/platform/`, `/tr/platform/urun-aktarimi/`, `/tr/entegrasyonlar/`, `/tr/fiyatlar/` (içeriği bekleyen sayfa) ve 404. Klavye senaryoları, `forced-colors` ve `prefers-reduced-motion` öykünmesi de denendi.
- Renk karşıtlıkları WCAG göreli parlaklık formülüyle hesaplandı.

## Özet tablo

| # | Önem | Başlık |
|---|---|---|
| K1 | Kritik | Ana eylem "Demo talep et" yer tutucu sayfaya gidiyor |
| Y1 | Yüksek | `--color-brand-strong` / `--color-accent` metinde AA karşıtlığını geçmiyor |
| Y2 | Yüksek | Açılır menüde Esc'e basınca odak gizli bağlantıda kalıyor |
| Y3 | Yüksek | Eğik çizgisiz adresler 404 veriyor, kök yönlendirme gerçek bir 301 değil |
| Y4 | Yüksek | İndekslenen entegrasyon dizininde yer tutucu metin görünüyor, arama işlevsiz |
| Y5 | Yüksek | Arama alanının kenarlık karşıtlığı 1.23:1 (1.4.11) |
| Y6 | Yüksek | Entegrasyon filtresinde aria-live yanlış yerde, "sonuç yok" duyurulmuyor |
| Y7 | Yüksek | Türkçe sayfa başına 133 KB font, ön yükleme ve ölçüsü eşlenmiş yedek font yok |
| Y8 | Yüksek | `og:image` ve Organization logosu 404 veriyor (doğrulanmalı) |
| O1 | Orta | Menüden Tab ile çıkınca menü açık kalıyor |
| O2 | Orta | Mobil menü Esc ya da dışarı tıklamayla kapanmıyor, etiketi sabit |
| O3 | Orta | Etkin menü öğesi yalnız renkle belirtiliyor, `aria-current` eksik |
| O4 | Orta | Yüksek karşıtlık modunda (forced colors) seçili çip görünmüyor |
| O5 | Orta | `img { max-width:100% }` var ama `height:auto` yok |
| O6 | Orta | Görsel altyapısı (astro:assets) hazır değil, gri yer tutucu kutular canlıda görünüyor |
| O7 | Orta | Bekleyen sayfalarda `noindex, nofollow` var ve bu sayfalara her sayfadan bağlantı veriliyor |
| O8 | Orta | 404 sayfasının canonical adresi var olmayan `/404/` |
| O9 | Orta | llms.txt'de çift eğik çizgili adres (`/tr/entegrasyonlar//`) |
| O10 | Orta | Site haritası filtresi eğik çizgi normalleştirmesine karşı kırılgan |
| O11 | Orta | JSON-LD çıktısında `<` kaçışı yapılmıyor |
| D1–D10 | Düşük | Ayrıntılar aşağıda |

---

## Kritik

### K1. Ana eylem "Demo talep et" yer tutucu sayfaya gidiyor
- **Dosya:** `src/lib/cta.ts:18`, `src/pages/tr/[...pending].astro:21-26`, `src/data/pending.ts:24`
- **Kanıt:** Header, hero, kapanış bölümü ve mobil menüdeki birincil düğme `/tr/demo/` adresine gidiyor. Bu sayfa `[Sayfa metni bekleniyor]` yazan bir yer tutucu. Formu yok ve `isDemo` koşulu yüzünden eylem düğmesi de yok. Kullanıcı yalnız "Ana sayfa" düğmesiyle karşılaşıyor, yani dönüşüm burada tıkanıyor. Üst menüdeki "Fiyatlar" ile alt menüdeki üç yasal sayfa da yer tutucu.
- **Düzeltme:**
  1. Yayından önce `/tr/demo/` için gerçek bir form koyun. Form hazır değilse geçici olarak e-posta ya da takvim bağlantısı kullanın.
  2. `Header`/`Footer` içindeki `isLive` filtresine bir "bekleyen sayfa mı" kontrolü ekleyin (`pendingPaths.includes(norm(href))`). Böylece yer tutucular menüde görünmez.
  3. CI'ya bir güvenlik ağı ekleyin. Canlı derlemede yer tutucu metin varsa derleme başarısız olsun: `grep -rlE '\[[^]]*bekleniyor\]' dist && exit 1`.

## Yüksek

### Y1. `--color-brand-strong` / `--color-accent` metinde AA karşıtlığını geçmiyor
- **Dosya:** `src/styles/tokens.css:17,20`. Kullanıldığı yerler:
  - `src/components/Header.astro:110-111` (`.nav-desktop a:hover`, `.active`)
  - `src/components/SampleBadge.astro:10`
  - `src/pages/tr/index.astro` → `.feature__quote`
- **Kanıt:** Belirteç yorumu "Metin üstünde AA kontrast için" diyor, ama `#d9480f` değerinin karşıtlıkları şöyle: `--color-bg` üstünde **4.06:1**, `--color-surface` üstünde **3.76:1**, `--color-card` üstünde **4.30:1**. Normal metin için eşik 4.5:1.
  - Menü metni 15 px / 500 ağırlıkta.
  - SampleBadge 14 px / 600 ağırlıkta ve `feature--alt` arka planında, yani 3.76:1.
  - Alıntı 20 px italik ve kalın değil. Bu yüzden "büyük metin" sayılmıyor.
- **Düzeltme:** `--color-brand-strong: #b93d0c` kullanın. Karşıtlıkları: bg 5.31, surface 4.92, card 5.62, brand-soft 4.60. Turuncuyu (`--color-brand`, 3.17:1) yalnız dekor ve ikonlarda kullanın. Aynı belirteç ailesindeki diğer sorunlu değerler:
  - `--color-subtle` (3.73 / 3.45)
  - `--color-success` (3.76)

  Bunlar metin için uygun değil. Şu an kullanılmıyorlar, ama `--color-subtle: #5f6576` (5.50) yapılmalı ya da yalnız 24 px üstü metne ayrılmalı.

### Y2. Açılır menüde Esc'e basınca odak gizli bağlantıda kalıyor
- **Dosya:** `src/components/Header.astro:81-83`
- **Kanıt:** Playwright'ta Platform menüsü açıldı, Tab ile ilk bağlantıya gelindi ve Esc'e basıldı. Menü kapandı ama `document.activeElement` hâlâ panel içindeki "Platform" bağlantısıydı (`checkVisibility() === false`). Ekran okuyucu kullanıcısı bağlamı kaybediyor, görünür bir odak da kalmıyor (2.4.3, 2.4.7).
- **Düzeltme:**
  ```js
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = dropdowns.find((d) => d.open);
    if (!open) return;
    const hadFocus = open.contains(document.activeElement);
    open.open = false;
    if (hadFocus) open.querySelector('summary')?.focus();
  });
  ```

### Y3. Eğik çizgisiz adresler 404 veriyor, kök yönlendirme gerçek bir 301 değil
- **Dosya:** `astro.config.mjs:11` (`trailingSlash: 'always'`), `src/pages/index.astro:3`
- **Kanıt:** Paralel çalışmayla iç bağlantıların hepsi `/` ile bitiyor. Derlenmiş HTML'de eğik çizgisiz iç bağlantı kalmadı. Canonical ve sitemap ile tutarlı. Ancak:
  - `astro preview` ortamında `/tr/platform` ve `/tr` adresleri **404** döndürüyor. Kullanıcının elle yazdığı ya da dış sitelerden gelen eğik çizgisiz bağlantılar, barındırma sunucusunun davranışına bağlı kalıyor.
  - `/` adresi `200` dönüyor ve `<meta http-equiv="refresh">` ile `noindex` içeriyor. Statik derlemede `Astro.redirect(…, 301)` bir HTTP 301 üretmiyor.
- **Düzeltme:** Yönlendirmeleri barındırma sunucusu katmanında tanımlayın:
  - Netlify: `public/_redirects` içine `/  /tr/  301!` ve "Pretty URLs" ayarı
  - Vercel: `vercel.json` içinde `"trailingSlash": true` ve `redirects`
  - nginx: `rewrite ^([^.]*[^/])$ $1/ permanent;`

  Yayından sonra `curl -I https://…/tr/platform` ile 301 alındığını doğrulayın.

### Y4. İndekslenen entegrasyon dizininde yer tutucu metin görünüyor, arama işlevsiz
- **Dosya:** `src/data/pages/integrations.ts:25,42`, `src/pages/tr/entegrasyonlar/index.astro:37`
- **Kanıt:** `providers = []`. Sayfa `index, follow` durumunda ve sitemap'te. İlk yüklemede `[Arama sonucu boş metni bekleniyor]` görünüyor. Arama kutusu ve çipler hiçbir sonuç üretmiyor. Ekran görüntüsü ve test bunu doğruladı.
- **Düzeltme:** Sağlayıcı listesi gelene kadar arama arayüzünü `providers.length > 0` koşuluyla render edin. Sayfada kategori bağlantıları ve tanıtım metni kalsın. Boş sonuç metnini içerik ekibinden alın. K1'deki CI kontrolü bu durumu da yakalar.

### Y5. Arama alanının kenarlık karşıtlığı 1.23:1 (WCAG 1.4.11)
- **Dosya:** `src/pages/tr/entegrasyonlar/index.astro:79` (`.search input`), `:84` (`.chip`)
- **Kanıt:** `--color-border` (`#e7e1da`) karşıtlığı `--color-bg` üstünde 1.23:1, beyaz üstünde 1.30:1. Bileşen sınırları için eşik 3:1. Görünür bir etiket de yok, yalnız placeholder var. Bu yüzden alanı tanımlayan tek görsel ipucu bu soluk kenarlık.
- **Düzeltme:** Yeni bir belirteç ekleyin: `--color-border-strong: #857b70` (bg üstünde 3.92). Bunu form alanlarında ve seçilmemiş çiplerde kullanın. Dekoratif ayırıcılarda `--color-border` kalabilir. Görünür bir etiket de eklenmeli: h2 "Bağlantını ara" `<label for="q">` olabilir, ya da `aria-labelledby="ara"` kullanılabilir.

### Y6. Entegrasyon filtresinde aria-live yanlış yerde, "sonuç yok" duyurulmuyor
- **Dosya:** `src/pages/tr/entegrasyonlar/index.astro:26` (`<ul aria-live="polite">`), `:37` (`.empty`), `:14` (`onsubmit="return false"`)
- **Kanıt:**
  - Boş sonuç metni `aria-live` alanının dışında. Testte arama sonrası canlı bölgenin metni `""` idi, yani "sonuç yok" hiç duyurulmuyor.
  - Liste dolduğunda canlı bölge tüm listede olacak. Her tuş vuruşunda değişen içerik yeniden okunur ve gürültü yaratır.
  - Çipler (`aria-pressed`, `role="group"`) doğru kurulmuş.
  - Satır içi `onsubmit` bir CSP politikası (`script-src` içinde `unsafe-inline` yoksa) tarafından engellenir.
- **Düzeltme:**
  ```html
  <ul class="providers">…</ul>
  <p class="visually-hidden" role="status" id="sonuc-durumu"></p>
  ```
  `apply()` içinde 300 ms debounce ile `status.textContent = visible ? \`${visible} sonuç\` : emptyText` yazın. `onsubmit` yerine şunu kullanın: `form.addEventListener('submit', e => e.preventDefault())`.

### Y7. Türkçe sayfa başına 133 KB font, ön yükleme ve ölçüsü eşlenmiş yedek font yok
- **Dosya:** `src/layouts/BaseLayout.astro:2` (`import '@fontsource-variable/inter'`), `src/styles/tokens.css:25`
- **Kanıt:**
  - Her sayfa `inter-latin-wght` (48 KB) ve `inter-latin-ext-wght` (85 KB) dosyalarını indiriyor. Türkçedeki ğ, ş, ı, İ karakterleri ve ₺ simgesi latin-ext aralığında.
  - Kıyas için: CSS yaklaşık 2.5 KB (gzip), JS 0.3 KB.
  - `font-display: swap` var ama `size-adjust`/`ascent-override` ayarlı bir yedek font yok. Yazı tipi değiştiğinde LCP metni (masaüstünde `h1`, mobilde `p.lead`) yeniden çiziliyor ve yeniden akış (reflow) riski var.
  - Yerel ölçümde CLS 0, ama yerel ağ hızlı. Yavaş 4G'de risk gerçek.
- **Düzeltme:**
  1. Latin ve Türkçe karakterleri içeren tek bir alt küme `woff2` dosyası üretin (`pyftsubset`, `U+0000-00FF,U+011E-011F,U+0130-0131,U+015E-015F,U+20BA,U+2018-201F,U+2026`). Hedef yaklaşık 35-45 KB.
  2. Bu dosyayı `<link rel="preload" as="font" type="font/woff2" crossorigin>` ile yükleyin.
  3. Ölçüsü eşlenmiş bir yedek font tanımlayın, örneğin `@font-face { font-family: 'Inter Fallback'; src: local('Arial'); size-adjust: 107%; ascent-override: 90%; }`. Bunu `--font-sans` içinde Inter'in hemen arkasına koyun. Astro'nun yerleşik Fonts API'si (`fonts` yapılandırması) bu üç adımı otomatik yapar.
  4. Yalnız değişken font kullanın, ağırlık başına ayrı dosya eklemeyin.

### Y8. `og:image` ve Organization logosu 404 veriyor (doğrulanmalı)
- **Dosya:** `src/layouts/BaseLayout.astro:63-68`, `src/data/seo.ts:12,19`
- **Kanıt:** `/og/varsayilan.png` ve `/brand/shopilens-logo.png` için önizleme sunucusu 404 döndü. `public/` klasöründe yalnız `favicon.svg` var. Bu dosyalar paralel çalışmada ekleniyor olabilir, yayından önce doğrulanmalı.
- **Düzeltme:** Dosyaları `public/og/` ve `public/brand/` altına koyun (1200×630 PNG ya da JPG, 300 KB altı). Bağlantı önizlemesini Facebook ve LinkedIn hata ayıklama araçlarıyla kontrol edin.

## Orta

### O1. Menüden Tab ile çıkınca menü açık kalıyor
- **Dosya:** `src/components/Header.astro:71-84`
- **Kanıt:** Platform menüsü açıkken 8 kez Tab'a basıldı. Odak "Entegrasyonlar" düğmesine geçti, Platform paneli açık kaldı (`open=[true,…]`). Panel `position:absolute` olduğu için hero içeriğinin üstüne biniyor. Odaklanan öğeyi örtme riski var (2.4.11, odak gizlenmemeli).
- **Düzeltme:** `d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) d.open = false; })`. Alternatif olarak tüm `.dropdown` öğelerine aynı `name="ana-menu"` niteliğini verin. Bu, yerleşik "aynı anda tek açık" davranışını sağlar ve `toggle` dinleyicisi kalkabilir.

### O2. Mobil menü Esc ya da dışarı tıklamayla kapanmıyor, etiketi sabit
- **Dosya:** `src/components/Header.astro:48-49`
- **Kanıt:** 390 px'te menü açıkken Esc'e basıldı, `open=true` kaldı. Dışarı tıklandı, yine `open=true`. `<summary aria-label="Menüyü aç">` menü açıkken de "Menüyü aç" diye okunuyor. Görünür etiket "Menü".
- **Düzeltme:** `aria-label`'ı kaldırın. Görünür "Menü" metni yeterli, açık/kapalı durumunu `<details>` zaten bildiriyor. Esc ile menüyü kapatın ve odağı `summary`'ye döndürün. Panel açıkken sayfanın kaydırılmasını kilitlemek isteğe bağlı.

### O3. Etkin menü öğesi yalnız renkle belirtiliyor, `aria-current` eksik
- **Dosya:** `src/components/Header.astro:26,36`
- **Kanıt:** Üst düzey "Fiyatlar" bağlantısı ve grup başlıkları yalnız `.active` rengiyle işaretleniyor (Y1'deki renk). Programatik bir bilgi yok. Yalnız açılır menüdeki alt bağlantılarda `aria-current` var. Mobil menü ve alt menüde hiç `aria-current` yok.
- **Düzeltme:** Üst düzey bağlantıya `aria-current="page"` ekleyin. Görsel olarak alt çizgi ya da 2 px gösterge kullanın. Mobil menü ve alt menüde de `aria-current` verin.

### O4. Yüksek karşıtlık modunda (forced colors) seçili çip görünmüyor
- **Dosya:** `src/pages/tr/entegrasyonlar/index.astro:86`
- **Kanıt:** `forcedColors: 'active'` öykünmesinde "Kargo" seçiliyken diğer çiplerden ayırt edilemiyordu. Seçim yalnız arka plan rengiyle gösteriliyor.
- **Düzeltme:** `@media (forced-colors: active) { .chip[aria-pressed='true'] { outline: 3px solid CanvasText; outline-offset: -3px; } }` ekleyin. Ya da tüm modlarda seçili çipe bir ✓ ikonu koyun (`aria-hidden`).

### O5. `img { max-width:100% }` var ama `height:auto` yok
- **Dosya:** `src/styles/global.css:13`
- **Kanıt:** `astro:assets` `width`/`height` nitelikleri üretir. Kap daralınca genişlik küçülür ama yükseklik nitelik değerinde kalır ve görsel dikeyde esner.
- **Düzeltme:** `img, svg, video { max-width: 100%; height: auto; display: block; }`

### O6. Görsel altyapısı (astro:assets) hazır değil, gri yer tutucu kutular canlıda görünüyor
- **Dosya:** `src/pages/tr/index.astro:32` (`.feature__visual`), stil tanımı aynı dosyada
- **Kanıt:** `src/assets/` klasörü yok. Hiçbir yerde `<Image>`/`<Picture>` kullanılmıyor. Ana sayfada 8 adet `opacity:.5` gri kutu canlı derlemede görünüyor. Bu kutular `aspect-ratio: 4/3` ile yer ayırıyor, bu da CLS açısından iyi.
- **Düzeltme:** Görselleri `src/assets/` altına koyup şu şekilde kullanın: `<Picture src={…} formats={['avif','webp']} widths={[480,720,960,1120]} sizes="(min-width: 56rem) 50vw, 100vw" alt="…" />`. `aspect-ratio` kapsayıcıları korunsun. Görsel gelene kadar yer tutucuları `import.meta.env.DEV` koşuluyla yalnız geliştirmede gösterin.

### O7. Bekleyen sayfalarda `noindex, nofollow` var ve bu sayfalara her sayfadan bağlantı veriliyor
- **Dosya:** `src/layouts/BaseLayout.astro:50-51`, `src/pages/tr/[...pending].astro:23`
- **Kanıt:** 16 yer tutucu sayfa `noindex, nofollow` durumunda ve `description` içermiyor. Bu sayfalara her sayfanın header'ından ve footer'ından bağlantı var. Sitemap bunları doğru biçimde dışarıda bırakıyor.
- **Düzeltme:** `nofollow` yerine `noindex, follow` kullanın. Asıl çözüm K1'deki gibi bu sayfaları menüden çıkarmak.

### O8. 404 sayfasının canonical adresi var olmayan `/404/`
- **Dosya:** `src/layouts/BaseLayout.astro:26,53,62`, `src/pages/404.astro:6`
- **Kanıt:** `<link rel="canonical" href="https://…/404/">` ve aynı değerde `og:url` üretiliyor.
- **Düzeltme:** BaseLayout'a bir `canonical?: string | false` özelliği ekleyin. 404 sayfasında canonical ve `og:url` hiç üretilmesin.

### O9. llms.txt'de çift eğik çizgili adres
- **Dosya:** `src/lib/llms.ts:24,53`
- **Kanıt:** Çıktıda `https://www.shopilens.example/tr/entegrasyonlar//` görünüyor. `integrationsDirectory.path` artık `/` ile bitiyor ama kod üstüne bir `'/'` daha ekliyor.
- **Düzeltme:** `+ '/'` ekini kaldırın ya da yolları bir `ensureSlash()` yardımcısıyla normalleştirin.

### O10. Site haritası filtresi eğik çizgi normalleştirmesine karşı kırılgan
- **Dosya:** `astro.config.mjs:16-18`, `src/pages/tr/[...pending].astro:21`
- **Kanıt:** Filtre, sayfa adresinin sonundaki `/` işaretini silip sonucu `pendingPaths` ile karşılaştırıyor. `pending.ts` yolları şu an eğik çizgisiz olduğu için çalışıyor. Kod tabanının geri kalanı gibi bu yollar da `/` ile biterse karşılaştırma tutmaz ve `noindex` sayfalar sessizce sitemap'e girer. `isDemo` karşılaştırması da aynı şekilde bozulur.
- **Düzeltme:** İki tarafı da aynı `norm()` fonksiyonundan geçirin. Derleme sonrası bir test ekleyin: sitemap'teki her URL'nin HTML'inde `noindex` olmamalı.

### O11. JSON-LD çıktısında `<` kaçışı yapılmıyor
- **Dosya:** `src/layouts/BaseLayout.astro:72`
- **Kanıt:** Kod `set:html={JSON.stringify(graph)}` şeklinde. İleride CMS'ten gelen bir SSS metninde `</script>` geçerse betik bloğu kırılır ve HTML enjeksiyonu riski doğar.
- **Düzeltme:** `JSON.stringify(graph).replace(/</g, '\\u003c')`

## Düşük

- **D1. Ekran okuyucunun okuduğu CSS içeriği:** `Faq.astro:27-28` (`'+'`, `'–'`) ve `Button.astro:38` (`.btn--link::after { content: '→' }`). Ekran okuyucu bunları "artı", "sağ ok" diye okur. **Düzeltme:** `content: '→' / '';`. Button bileşenindeki yeni `arrow` özelliği zaten `aria-hidden` kullanıyor, `.btn--link` de ona geçirilebilir.
- **D2. Dokunma hedefleri:** WCAG 2.2 AA 2.5.8 sağlanıyor. Alt menü bağlantıları 20 px yüksekliğinde ama 8 px boşlukla aralıkları 28 px, bu yüzden boşluk istisnası geçerli. Breadcrumb 22 px, `.btn--link` 28 px, mobilde kategori bağlantıları 26 px. Mobilde 44 px önerilir. **Düzeltme:** Mobilde bu bağlantılara `padding-block` verin, satır içi öğeleri `display:inline-block` yapın.
- **D3. Dış bağlantılar:** `Button.astro:18` dış adreslere `target="_blank" rel="noopener"` ekliyor ama kullanıcıyı yeni sekme konusunda uyarmıyor. `Header.astro:44` "Giriş yap" ise düz `<a>` ve aynı kuralı izlemiyor. Şu an tüm dış bağlantılar `null` olduğu için çıktıda dış bağlantı yok. **Düzeltme:** Görsel olarak gizli "(yeni sekmede açılır)" metni ve bir ikon ekleyin. Kayıt ve panel bağlantılarını aynı sekmede açın, yeni sekme dönüşüm takibini de bozar.
- **D4. Breadcrumb:** `PlatformPageView.astro:18-21` bir `<ol>` değil ve bulunulan sayfa `aria-current="page"` ile listede yer almıyor. JSON-LD breadcrumb ise geçerli sayfayı içeriyor, yani görünür olanla tutarsız. **Düzeltme:** `<ol>` kullanın, son öğe `<span aria-current="page">`.
- **D5. Sabit kimlik:** `Faq.astro:8,10` içinde `id="sss"` sabit. Bileşen aynı sayfada iki kez kullanılırsa kimlik çakışır. **Düzeltme:** Kimliği özellik olarak alın.
- **D6. Görsel başlık hiyerarşisi:** Ana sayfada `.closing h2`, h1 ile aynı boyutta (`--font-size-display`). Bu görsel hiyerarşiyi bozuyor. **Düzeltme:** `--font-size-display-2` kullanın.
- **D7. CSS ve JS yükü:** Engelleyici CSS tek dosya, 11 KB (yaklaşık 2.5 KB gzip). Sayfaya özel küçük stiller satır içine alınıyor. JS 320 B satır içi header betiği; entegrasyon sayfasında buna 526 B ekleniyor. Çatı (framework) yok. Bu tablo çok iyi, ek iş gerekmiyor. İlk ziyareti hızlandırmak istenirse `build.inlineStylesheets: 'always'` denenebilir, ama önbellek avantajı kaybolur.
- **D8. Hareket azaltma:** `tokens.css:67-69` `prefers-reduced-motion` tercihinde süreleri 0'a çekiyor. Öykünmede `transition-duration: 0s` doğrulandı. Kural: yeni animasyonlar yalnız bu belirteçleri kullanmalı. `scroll-behavior: smooth` ve otomatik oynayan her şey `@media (prefers-reduced-motion: no-preference)` içinde olmalı.
- **D9. Header performansı:** `Header.astro:89` yapışkan header'da `backdrop-filter: blur(12px)` kullanıyor. Düşük donanımlı Android cihazlarda kaydırma sırasında yeniden boyama maliyeti yaratır. Ayrıca header'ı `position:fixed` alt öğeler için kapsayıcı blok yapar: ileride tam ekran sabit bir mobil menü header'ın içine kırpılır. **Düzeltme:** Mobilde opak arka plan kullanın ya da blur'u `@media (min-width: 64rem)` ile sınırlayın.
- **D10. İçerik ve dönüşüm:** `/tr/platform/urun-aktarimi/` sayfasının h1'i ile ana sayfadaki bir h2 aynı ("Ürünlerin Excel'de mi? Oradan başla."), küçük bir yamyamlaşma riski. Mobil ve tablette (64rem altı) header'daki birincil eylem gizli ve yalnız menünün içinde. İkincil düğmenin kenarlığı 1.23:1. Düğmeyi metni tanımladığı için bu bir ihlal değil, ama tasarımda güçlendirilmesi önerilir.

## Doğrulananlar (sorun yok)

- **Dil ve başlıklar:** `lang="tr"` tanımlı. Her sayfada tek h1 var, düzey atlanmıyor. Alt menü grup başlıkları h2.
- **Landmark'lar:** `header`, `main#icerik` ve `footer` var. Tüm `nav` öğeleri etiketli. Aramada `role="search"` var.
- **İçeriğe geç bağlantısı:** İlk Tab'da görünüyor. Enter sonrası sıradaki odak `main` içinde.
- **Odak görünürlüğü:** `:focus-visible` 2 px dış çizgi (outline) test edilen tüm öğelerde görünüyor. Yapışkan header için `scroll-padding-top` tanımlı.
- **Taşma:** 390 px ve 1280 px'te yatay taşma yok (`scrollWidth - innerWidth = 0`).
- **Erişilebilir adlar:** Adsız bağlantı ya da düğme yok. Logo bağlantısında `aria-label` var, SVG `aria-hidden`.
- **Açılır menüler:** Enter ve Space ile açılıp kapanıyor. Aynı anda tek menü açık kalıyor.
- **Ajans notları:** `EditorNote` canlı derlemeye girmiyor.
- **Canonical ve sitemap:** Canonical adresleri mutlak, `/` ile bitiyor ve sitemap ile birebir aynı. Sitemap yalnız 9 indekslenebilir sayfayı içeriyor.
- **Meta açıklamalar:** 101–153 karakter, sınırların içinde.
- **Yerel CWV ölçümü:** CLS 0. LCP öğesi metin (görsel değil).

## Düzeldi (ilk sürümde vardı, paralel çalışmayla giderildi)

- İç bağlantılar eğik çizgisizdi (`/tr/platform`), canonical ise eğik çizgiliydi. `astro preview` ortamında tüm menü bağlantıları 404 veriyordu. Artık `trailingSlash: 'always'` ve tüm bağlantılar `/` ile bitiyor. Barındırma tarafındaki yönlendirme için Y3'e bakın.
- Hareket azaltma tercihine hiç yanıt yoktu. Artık süre belirteçleri sıfırlanıyor.
- Boş açıklamalı sayfalarda boş `<meta name="description" content>` üretiliyordu. Artık koşullu.
- Eski `--color-accent: #c8553d` beyaz üstünde 4.35:1 idi. Yeni değer de geçmiyor, Y1'e bakın.

---

## Tasarım geldiğinde

Ürün, pazarlama ve motion tasarımcıları için kısa rehber:

**Renk ve durumlar**
- Her metin ve arka plan çifti en az 4.5:1 olmalı. 24 px ve üstü ya da 18.66 px kalın metinde 3:1 yeterli.
- Form alanı kenarlığı, ikonlar ve odak halkası en az 3:1 olmalı.
- Turuncu `#f25a1d` beyaz metin taşımaz (3.36:1). Turuncu düğmede ya koyu metin kullanın, ya da `#b93d0c` gibi daha koyu bir ton seçin.
- Her etkileşimli bileşen için şu durumları çizin: varsayılan, hover, focus-visible, active/pressed, disabled ve forced-colors görünümü. Seçili ya da etkin durum yalnız renkle değil, şekil, ikon ya da alt çizgiyle de belli olmalı.

**Motion belirteçleri**
- Süre (`--duration-1/2/3`), eğri (`--ease-out`) ve mesafe (ör. `--motion-distance-sm: 4px`) belirteç olarak teslim edilsin. Kodda sabit değer olmasın.
- Animasyonlar yalnız `transform` ve `opacity` üzerinde olsun. `top`, `height`, `width` animasyonu hem CLS hem jank üretir.
- `prefers-reduced-motion: reduce` durumu için her animasyonun bir alternatifi tanımlansın. Kayma, paralaks ve ölçek yerine anlık geçiş ya da kısa bir opaklık geçişi kullanılsın.
- 5 saniyeden uzun ya da döngüdeki hareket için durdurma kontrolü gerekir (WCAG 2.2.2). Otomatik dönen slider kullanılmasın.

**LCP için güvenli hero**
- Hero'daki "panel" görselinin (`src/data/demo-panel.ts`) HTML ve CSS olarak kurulması önerilir. Metin LCP olur, görsel indirmesi gerekmez, dil ve erişilebilirlik korunur. Görsel olacaksa:
  - AVIF/WebP, mobilde 1x yaklaşık 100 KB altında olsun.
  - `fetchpriority="high"` ve `loading="eager"` kullanılsın. `<Picture>` ile `widths` ve `sizes` verilsin.
  - LCP öğesi `opacity:0` başlayıp giriş animasyonuyla görünmesin: LCP animasyon bitene kadar gecikir. Hero JS'e bağlı olmasın.
- Hero alanı sabit bir `aspect-ratio` ya da `min-height` ile yer ayırsın. Font değişimi başlık satır sayısını değiştirmesin; ölçüsü eşlenmiş yedek font kullanılsın (Y7).

**Görsel boyutları (teslim listesi)**

| Alan | Görüntülenme | Teslim genişlikleri | Oran |
|---|---|---|---|
| Hero görseli | Masaüstünde yaklaşık 600–720 px kolon, mobilde tam genişlik | 640, 960, 1280, 1600 | Sabit (ör. 4:3 ya da 16:10) |
| Özellik görselleri (8 adet) | Masaüstünde yarım kolon (yaklaşık 560 px), mobilde tam | 480, 720, 960, 1120 | 4:3 (mevcut yer tutucuyla aynı) |
| OG görseli | — | 1200×630 | Sabit, 300 KB altı |
| Logo | — | SVG (vektör), tek renkli sürüm de | — |

- Kaynak dosyalar en az 2x çözünürlükte (yaklaşık 2400 px) teslim edilsin. Format dönüşümünü `astro:assets` yapar.
- Ekran görüntüsündeki metin önemliyse `alt` metni ya da yanındaki metinle aynı bilgi verilsin. Kurgusal veri "Örnek mağaza verileri" etiketiyle gösterilsin.

**Tipografi**
- En fazla bir değişken font ailesi (gerekirse ikinci bir başlık fontu) kullanılsın.
- Türkçe karakter seti sınanmalı: İ ı Ğ ğ Ş ş Ç ç Ö ö Ü ü ve ₺. Büyük harf dönüşümünde `text-transform: uppercase` + `lang="tr"` doğru sonuç veriyor ("E-TİCARET"), fontun noktalı İ çizimi kontrol edilsin.
- Gövde metni en az 16 px, satır uzunluğu yaklaşık 45–75 karakter olsun.

**Dokunma hedefleri**
- Mobilde tüm dokunma hedefleri en az 44×44 px, aralarında en az 8 px boşluk olsun.

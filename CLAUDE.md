# ShopiLens pazarlama sitesi

Astro 7 ile Türkçe statik site. Komutlar: `npm run dev`, `npm run build` (astro check + derleme).

Çalışmaya başlamadan önce:
- Ekip rolleri, yetkinlikler ve skill'ler: `EKIP.md`
- Metin kuralları ve yazılabilecek doğrulanmış yetenekler: `docs/icerik/editor-kilavuzu.md`
- Yapı ve yayın öncesi liste: `README.md`

Bağlayıcı kurallar:
- Metin veri dosyasında durur (`src/data/pages`, `src/data/content`), bileşende değil.
- Renk, yazı ve ölçü yalnız `src/styles/tokens.css` değişkenleriyle. Serif yok.
- Örnek veri tek kaynaktan: `src/data/sample.ts` (ATKI, #1048, kahverengi yün palto).
- Satıcıya "sen" hitabı; teyitsiz iddia, fiyat, sağlayıcı adı yazılmaz.
- `ui-ux-pro-max` skill'i desen ve UX kuralı araştırması içindir; renk, yazı ve stil önerileri brief'in ve `tokens.css`'in önüne geçmez.
- İç bağlantılar `/tr/.../` biçiminde, sonda eğik çizgiyle.

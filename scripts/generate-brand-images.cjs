/**
 * Paylaşım görseli (OG, 1200x630) ve logo PNG'si (512x512) üretir.
 * Gerçek marka görselleri ajanstan gelince bu dosyalar onlarla değiştirilebilir.
 * Kullanım: node scripts/generate-brand-images.cjs  (Playwright gerekir)
 */
const { chromium } = require('playwright');
const path = require('path');

const mark = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#ff460c" stroke-width="3.2"><path d="M13.5 2.8h16.2l-2.6 12.4H10.9z"/><path d="M4.9 16.8h16.2l-2.6 12.4H2.3z"/></g></svg>`;
const font = `font-family: 'Open Sans', 'Helvetica Neue', Arial, sans-serif;`;

const og = `<html><body style="margin:0;width:1200px;height:630px;${font}
  background: radial-gradient(55% 90% at 92% 35%, rgba(242,90,29,.7), transparent 70%), linear-gradient(100deg,#faf5ec 0%,#faf5ec 45%,#f7c9a8 70%,#e8662a 100%);
  display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box;color:#0b102b">
  <div style="display:flex;align-items:center;gap:16px;font-weight:800;font-size:40px;letter-spacing:-1px"><div style="width:52px;height:52px">${mark}</div>ShopiLens</div>
  <div style="margin-top:56px;font-weight:800;font-size:104px;letter-spacing:-4px;line-height:1">Vitrin senin.</div>
  <div style="margin-top:14px;font-weight:800;font-size:60px;letter-spacing:-2px">Arkasında ShopiLens.</div>
  <div style="margin-top:36px;font-size:28px;color:#464b62;max-width:720px">E-ticaret siteni kur. Siparişlerini, stoklarını ve pazaryerlerini tek panelden yönet.</div>
</body></html>`;

const logo = `<html><body style="margin:0;width:512px;height:512px;background:#fff;display:grid;place-items:center"><div style="width:360px;height:360px">${mark}</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(og);
  await p.screenshot({ path: path.join(__dirname, '../public/og/varsayilan.jpg'), type: 'jpeg', quality: 88 });
  await p.setViewportSize({ width: 512, height: 512 });
  await p.setContent(logo);
  await p.screenshot({ path: path.join(__dirname, '../public/brand/shopilens-logo.png') });
  await b.close();
})();

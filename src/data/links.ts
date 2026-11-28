/**
 * Ürün ekibinden beklenen adresler. null olan bağlantı sitede gösterilmez
 * ya da tanımlı alternatif eyleme düşer.
 */
export const links = {
  /** Satıcı paneli (Giriş yap) */
  panel: null as string | null,
  /** Açık kayıt adresi (Mağazanı oluştur) */
  signup: null as string | null,
  /** Onaylı çalışan tema demosu: Kil Atölye */
  demoStore: null as string | null,
  /** Anonim örnek ürün dosyası (CSV/XLSX) */
  sampleImportFile: null as string | null,
  helpCenter: null as string | null,
  devDocs: 'https://dev.shopilens.com/tr/' as string | null,
  /** DOC-IMPORT: Aktarım rehberi */
  docImport: null as string | null,
  /** DOC-SEO: SEO rehberi */
  docSeo: null as string | null,
  /** Geliştirici rehberi: Tema motoru */
  themeEngineGuide: 'https://dev.shopilens.com/tr/' as string | null,
};

/**
 * Lansman anahtarı. Açık kayıt başladığında true yapılır;
 * ana eylem "Demo talep et" yerine "Mağazanı oluştur" olur.
 */
export const launch = {
  openSignup: false,
};

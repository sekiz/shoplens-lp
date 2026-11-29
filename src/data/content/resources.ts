import type { PageContent } from './schema';

/**
 * Kaynak ve destek sayfaları: Kaynaklar, Başlangıç rehberi, Yardım merkezi, İletişim.
 * Destek kanalı, çalışma saati, yanıt süresi, adres, telefon ve e-posta teyit edilmedi; bu dosyada yer almaz.
 * Kurallar: docs/icerik/editor-kilavuzu.md
 */
const DEV_DOCS = 'https://dev.shopilens.com/tr/';

export const pages: PageContent[] = [
  {
    path: '/tr/kaynaklar/',
    eyebrow: 'Kaynaklar',
    navLabel: 'Kaynaklar',
    seo: {
      title: 'E-ticaret rehberleri, yardım ve sözlük | ShopiLens',
      description:
        'İlk mağazanı kurmak için başlangıç rehberi, yardım merkezi, geliştirici dokümanları ve e-ticaret sözlüğü tek yerde. İhtiyacın olan kaynağı seç.',
    },
    h1: 'E-ticaret rehberleri, yardım ve sözlük.',
    intro:
      'ShopiLens’te mağazanı kurarken ve yönetirken başvuracağın tüm kaynaklar burada toplanır. Excel kataloğundan yayına altı adımlı başlangıç rehberi, yardım merkezi, geliştirici dokümantasyonu ve e-ticaret sözlüğüne buradan ulaş.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'cards',
        title: 'Nereden başlamalısın?',
        intro: 'Tamamlamak istediğin işe göre üç kaynaktan birini seç.',
        items: [
          {
            title: 'Başlangıç rehberi',
            body: 'İlk mağazanı kuruyorsan buradan başla. Excel’den ürün aktarımından gerçek ürünlerle tema önizlemesine, dört adımlı entegrasyonlardan SEO denetimine altı adımı sırayla izle.',
            link: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
          },
          {
            title: 'Yardım merkezi',
            body: 'Kurulum, ürün aktarımı, bağlantı durumu veya tema yayını sırasında takıldıysan ihtiyacını seç; ilgili çözüm adımlarına doğrudan geç.',
            link: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
          },
          {
            title: 'Geliştirici dokümantasyonu',
            body: 'Ajans veya geliştiriciysen MCP ve CLI araçları, geliştirme kopyası, doğrulama ve özel tema akışı için teknik dokümantasyonu aç.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
        ],
      },
      {
        type: 'links',
        title: 'Platform sayfaları',
        intro: 'Her platform sayfası bir operasyonun adımlarını, kapsamını ve sınırlarını açıkça anlatır.',
        items: [
          { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Hazır temayla vitrinini kur, yayından önce gerçek ürünlerinle önizle.' },
          { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Ürün, varyant ve kategorilerini düzenle; eksik alanları tek listede gör.' },
          { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Dosyanı mağazaya yazılmadan önce önizle, sütunları eşleştir, hataları gider.' },
          { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Sipariş kanalını, fatura ve gönderi adımlarını, stok kaydını takip et.' },
          { label: 'Satış raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktar.' },
          { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Platformun yönettiği teknik SEO alanları ve tema SEO denetimi.' },
          { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Pazaryeri, sanal POS, e-fatura ve yapay zekâ bağlantılarının canlı kapsamı.' },
        ],
      },
      {
        type: 'table',
        title: 'Sözlük',
        intro: 'E-ticarete başlarken ve mağazanı taşırken en sık karşılaşacağın terimlerin net tanımları.',
        columns: ['Terim', 'Açıklama'],
        rows: [
          [
            'Pazaryeri entegrasyonu',
            'E-ticaret sitenle bir pazaryeri arasında ürün, stok veya sipariş bilgisini aktaran bağlantı. ShopiLens entegrasyon dizininde her bağlantının desteklediği işlemler ve aktarım yönü açıkça gösterilir.',
          ],
          [
            'SKU',
            'Stok tutma birimi (Stock Keeping Unit). Bir ürünü veya varyantı ayırt eden, mağazana özgü kod. Örnek: ATK-104.',
          ],
          [
            'Varyant',
            'Aynı ürünün beden, renk gibi seçeneklere göre ayrılan sürümü. Örnek: kahverengi yün paltonun M bedeni.',
          ],
          [
            'CSV ve XLSX',
            'Tablo verisi için dosya türleri. CSV, değerleri bir ayırıcıyla ayrılmış düz metin dosyasıdır; XLSX, Excel’in çalışma kitabı biçimidir. ShopiLens’e ürünlerini bu iki dosya türüyle aktarırsın.',
          ],
          [
            'Alan eşleştirme',
            'Ürün dosyandaki sütun başlıklarını platformdaki ürün adı, SKU, fiyat, stok gibi alanlara bağlama adımı.',
          ],
          [
            'Pasif ürün',
            'Mağazada kayıtlı olan ama henüz vitrinde yayına alınmamış ürün. ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; yayına alma ayrı adımdır.',
          ],
          [
            'Canonical adres',
            'Aynı içeriğe birden fazla adresten ulaşılabildiğinde arama motorlarına asıl adresi bildiren etiket. ShopiLens’te platform tarafından yönetilir.',
          ],
          [
            'Site haritası',
            'Sitedeki sayfaların listesini arama motorlarına sunan dosya. ShopiLens’te platform tarafından yönetilir.',
          ],
          [
            'Yapısal veri',
            'Sayfadaki ürün, fiyat gibi bilgileri arama motorlarının anlayacağı standart biçimde tanımlayan kod. ShopiLens’te platform tarafından yönetilir.',
          ],
          [
            'MCP',
            'Model Context Protocol. Yapay zekâ destekli geliştirme araçlarının dış sistemlere standart bir yolla bağlanmasını sağlayan açık protokol. ShopiLens’te özel tema geliştirmede kullanılır.',
          ],
        ],
        note: 'Örnekler ATKI adlı kurgusal örnek mağazadan alınmıştır.',
      },
    ],
    faq: [
      {
        q: 'ShopiLens nedir?',
        a: 'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.',
      },
      {
        q: 'E-ticarete yeni başlıyorum, hangi kaynağı okumalıyım?',
        a: 'Başlangıç rehberinden başla. Tema seçimi, Excel’den ürün aktarımı, katalog kontrolü, dört adımlı kanal bağlantısı, sipariş takibi ve SEO denetimini altı net adımda anlatır.',
      },
      {
        q: 'Özel tema ve geliştirici dokümanları nerede?',
        a: 'ShopiLens geliştirici dokümantasyonu dev.shopilens.com/tr adresinde yer alır. MCP ve CLI ile özel tema geliştirme akışının özetini Özel tema sayfasında inceleyebilirsin.',
      },
    ],
    closingTitle: 'Okuduklarını kendi mağazanda görelim.',
    related: [
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'İlk mağazanı altı adımda kur.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'İhtiyacına göre doğru çözüm sayfasını bul.' },
      { label: 'Özel tema', href: '/tr/temalar/ozel-tema/', description: 'MCP ve CLI ile tema geliştirme akışını incele.' },
      { label: 'Platform', href: '/tr/platform/', description: 'Platformun tüm başlıklarını gör.' },
    ],
    status: 'ready',
    openItems: [
      'İçerik ekibi: SEO planındaki konu rehberleri (Excel ürün yükleme şablonu, ürün sayfası SEO kontrol listesi vb.) yazıldıkça bu sayfaya eklenir.',
      'Ürün ekibi: aktarım rehberi (DOC-IMPORT) ve SEO rehberi (DOC-SEO) bağlantıları.',
      'Ürün ekibi: e-fatura ve e-arşiv kapsamı onaylanınca sözlüğe bu iki terim eklenir.',
      'Marka / içerik ekibi: sözlük tanımlarının onayı (kaynak: docs/geo/icerik-taslaklari.md, C bölümü).',
    ],
    editorNote:
      'Sözlükte yalnız yer tutucusuz ve doğrulanmış tanımlar kullanıldı. E-fatura ve e-arşiv tanımları mali mevzuata dayandığı için onay gelene kadar dışarıda bırakıldı.',
  },
  {
    path: '/tr/kaynaklar/baslangic/',
    eyebrow: 'Başlangıç rehberi',
    navLabel: 'Başlangıç rehberi',
    parent: { label: 'Kaynaklar', href: '/tr/kaynaklar/' },
    seo: {
      title: 'E-ticaret sitesi nasıl kurulur? 6 adımda rehber | ShopiLens',
      description:
        'Excel kataloğundan tema önizlemesine, sanal POS ve pazaryeri bağlantısından yayına kadar altı adımı incele. İlk mağazanı ShopiLens ile planla.',
    },
    h1: 'E-ticaret sitesi nasıl kurulur? Altı adımda ilk mağazan.',
    intro:
      'ShopiLens’te ilk e-ticaret siteni belirsizlik yaşamadan altı adımda kurarsın: temanı seçer, Excel veya CSV dosyanı güvenle aktarır, eksik katalog alanlarını tamamlayıp gerçek ürünlerinle önizler, kanallarını dört adımda bağlar ve SEO denetimini tamamlayıp yayına çıkarsın.',
    secondaryCta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    sections: [
      {
        type: 'split',
        title: 'Başlamadan önce elinde olması gereken üç şey',
        body: 'Kuruluma başlamadan önce üç temel hazırlık yeterlidir: ürün dosyan, ürün görsellerin ve bağlayacağın hizmetlerin listesi. Bu üç hazırlık, kurulum adımlarını kesintisiz ilerletmeni sağlar.',
        bullets: [
          'Ürün dosyası: ürün adı, SKU, fiyat ve stok sütunlarını içeren bir CSV veya XLSX tablosu',
          'Ürün görselleri ve açıklamaları (eksik görseller için yapay zekâ görsel üretimi bağlantısı da kullanabilirsin)',
          'Kullandığın veya kullanmayı planladığın pazaryeri, banka sanal POS’u, ödeme hizmeti ve e-fatura hesabı',
        ],
      },
      {
        type: 'steps',
        title: 'Excel kataloğundan yayına altı adım',
        intro: 'Her adım bir öncekinin çıktısını kullanır; hiçbir aşamada kontrolü kaybetmeden yayına ilerlersin.',
        items: [
          {
            title: 'Temanı seç ve vitrinini kur',
            body: 'Hazır temalardan birini seç, ana sayfanı bölüm ve bloklarla markana göre düzenle. Markana özel tasarım istiyorsan ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışır.',
          },
          {
            title: 'Ürünlerini Excel veya CSV’den aktar',
            body: 'Dosyanı mağazaya yazılmadan önce önizle: eklenecek yeni ürünler, güncellenecek mevcut SKU’lar ve hatalı satırlar ayrı ayrı görünür. Sütunları eşleştir, doğrulama hatalarını gider. Yeni ürünler pasif eklenir; eksik ürün yanlışlıkla yayına çıkmaz.',
          },
          {
            title: 'Kataloğunu tamamla ve gerçek ürünlerinle önizle',
            body: 'Eksik açıklama, özellik, görsel, kategori veya SEO bilgisi olan ürünleri tek listede gör. Eksikleri tamamla; yayına almadan önce ana sayfa, koleksiyon ve ürün sayfasında mağazanı gerçek ürünlerinle önizle.',
          },
          {
            title: 'Kanallarını dört adımda bağla',
            body: 'Trendyol, Hepsiburada, Etsy, yerli banka sanal POS’ları, ödeme hizmetleri, Paraşüt veya pazaryeri e-fatura hesabını aynı dört adımla bağla: sağlayıcıyı seç, kimlik bilgilerini gir, bağlantıyı test et, etkinleştir ve ilk senkronu başlat.',
          },
          {
            title: 'Sipariş ve stok akışını kur',
            body: 'Gelen siparişi açtığında geldiği kanalı, ürünleri ve stok durumunu tek ekranda gör. Fatura ve gönderi adımlarını siparişte takip et, ekibin için iç not ekle; stok düzeltmelerinde etkilenecek kaydı onaylamadan önce kontrol et.',
          },
          {
            title: 'SEO denetimini çalıştır ve yayına çık',
            body: 'Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Ürün başlık ve açıklamalarını gözden geçir; tema SEO denetiminin gösterdiği başlık sırası, alternatif metin ve bağlantı adı eksiklerini düzeltip önizlemede doğrula.',
          },
        ],
      },
      {
        type: 'links',
        title: 'Her adımın ayrıntılı sayfası',
        intro: 'Her adımın işlem kapsamı ve sınırları ilgili platform sayfasında yer alır.',
        items: [
          { label: '1. Temanı seç: Temalar', href: '/tr/temalar/', description: 'Hazır temaları ana sayfa, koleksiyon ve ürün sayfasıyla önizle.' },
          { label: '2. Ürünlerini aktar: Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Önizleme, sütun eşleştirme ve doğrulama adımları.' },
          { label: '3. Kataloğunu tamamla: Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Eksik alanları bul, yayına alınacak ürünleri ayır.' },
          { label: '4. Kanallarını bağla: Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Pazaryeri, sanal POS, e-fatura ve yapay zekâ bağlantıları.' },
          { label: '5. Siparişini takip et: Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Sipariş aşamaları, iç not ve kontrollü stok düzeltme.' },
          { label: '6. SEO alanlarını kontrol et: SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Platformun yönettiği teknik SEO alanları ve tema denetimi.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bu rehber neyi kapsar',
        included: [
          'ShopiLens’te ilk mağazanı Excel kataloğundan yayına kurarken izleyeceğin altı adımı',
          'Her adımda senin yapacağın işi ve platformun üstlendiği teknik kısmı',
          'Ayrıntı ve canlı kapsam için gideceğin platform ve entegrasyon sayfalarını',
        ],
        limitsTitle: 'Bu rehberin dışında kalanlar',
        limits: [
          'Şirket kuruluşu, vergi ve yasal yükümlülükler bu rehberin konusu değildir; mali müşavirine danış.',
          'Bir kanalda kullanılabilen işlemler bağlantıya göre değişir; her sağlayıcının kendi sayfasından kontrol et.',
          'Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir; ayrı bir teknik kurulum gerektirmez.',
          'Arama sırası garantisi verilmez.',
        ],
      },
    ],
    faq: [
      {
        q: 'E-ticaret sitesi kurmaya nereden başlamalıyım?',
        a: 'Temadan ve ürün dosyanı hazırlamaktan başla. ShopiLens’te hazır bir tema seçip ana sayfanı bölüm ve bloklarla düzenlersin; özel tasarım gerekiyorsa ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışır.',
      },
      {
        q: 'Ürünlerimi tek tek mi girmeliyim?',
        a: 'Hayır, ürünlerini CSV veya XLSX dosyasından topluca aktarırsın. Dosyayı mağazaya yazılmadan önce önizler, sütunları eşleştirir ve hatalı satırları önceden görürsün.',
      },
      {
        q: 'Aktardığım ürünler hemen satışa çıkar mı?',
        a: 'Hayır, sen yayına aldığında satışa çıkar. ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; eksik açıklama, görsel veya kategori alanlarını tamamladıktan sonra hazır ürünleri ayrı bir adımda yayına alırsın.',
      },
      {
        q: 'Mağazamı yayına almadan önce gerçek ürünlerle görebilir miyim?',
        a: 'Evet. ShopiLens’te mağazanı yayından önce kendi ürünlerinle önizlersin: ana sayfadan koleksiyona, oradan ürün sayfasına kadar tüm vitrini kontrol edersin.',
      },
      {
        q: 'Zaten çalışan bir mağazam varsa bu rehber bana uygun mu?',
        a: 'Mevcut bir mağazan varsa önce taşıma kapsamını netleştir. Mağaza taşıma sayfasını incele ve geçiş görüşmesi için demo talep et; görüşmede ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları birlikte planlarız.',
      },
    ],
    closingTitle: 'İlk adımı kendi ürünlerinle atalım.',
    related: [
      { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Vitrinini oluşturma ve önizleme özelliklerini incele.' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Mevcut mağazan varsa önce geçiş kapsamını öğren.' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Pazaryeri, sanal POS ve e-fatura bağlantılarını gör.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'Bir adımda takılırsan doğru sayfayı bul.' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: hesap açma / mağaza oluşturma adımı (açık kayıt mı, demo sonrası mı). Onaylanınca rehbere "0. adım" olarak eklenir.',
      'Ürün ekibi: alan adı bağlama ve mağazayı yayına alma adımlarının akışı.',
      'Hukuk / mali müşavir: ETBİS, mesafeli satış sözleşmesi gibi yasal konular için onaylı içerik (SEO planındaki ikincil sorgular).',
      'Ürün ekibi: örnek aktarım dosyası ve DOC-IMPORT bağlantısı.',
      'SEO: strateji belgesinde yol /tr/kaynaklar/baslangic-rehberi olarak geçiyor; kılavuzdaki rota /tr/kaynaklar/baslangic/ kullanıldı, belge eşitlenmeli.',
    ],
    editorNote:
      'Yamyamlık kuralı: bu sayfa bilgi niyetli "nasıl kurulur" sorgularını hedefler; "e-ticaret sitesi kurma" ticari sorgusu /tr/platform/e-ticaret-sitesi/ sayfasına aittir ve o sayfaya ilgili bağlantı verildi.',
  },
  {
    path: '/tr/yardim/',
    eyebrow: 'Destek',
    navLabel: 'Yardım merkezi',
    seo: {
      title: 'Yardım merkezi: kurulum, aktarım ve destek | ShopiLens',
      description:
        'Kurulum, Excel ürün aktarımı, dört adımlı entegrasyon ve tema geliştirme konularında doğru rehbere ulaş. İhtiyacını seç, çözüm adımlarını incele.',
    },
    h1: 'Yardım merkezi: hangi adımda desteğe ihtiyacın var?',
    intro:
      'Takıldığın konuyu seç, ilgili rehbere veya dokümana doğrudan geç. Bu sayfa mağaza kurulumu, Excel aktarımı, entegrasyon bağlantıları, tema geliştirme ve satış sorularını doğru kaynağa yönlendirir.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'cards',
        title: 'İhtiyacını seç',
        intro: 'Her kart seni doğrudan o işin adımlarını anlatan sayfaya götürür.',
        items: [
          {
            title: 'Mağazamı kuruyorum',
            body: 'Tema seçiminden Excel aktarımına, kanal bağlantılarından SEO kontrolüne altı adımı sırayla izle.',
            link: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
          },
          {
            title: 'Excel veya CSV aktarıyorum',
            body: 'Dosya önizleme, sütun eşleştirme, doğrulama hataları ve pasif ürünleri yayına alma adımlarını incele.',
            link: { label: 'Excel ve CSV ile aktarımı incele', href: '/tr/platform/urun-aktarimi/' },
          },
          {
            title: 'Entegrasyon bağlıyorum',
            body: 'Pazaryeri, sanal POS, e-fatura veya yapay zekâ sağlayıcını dizinde ara; dört adımlı kurulumu ve kapsamı gör.',
            link: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Özel tema geliştiriyorum',
            body: 'MCP ve CLI araçları, geliştirme kopyası, gerçek ürünle önizleme ve doğrulama için teknik dokümantasyonu aç.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
          {
            title: 'Paket, fiyat veya taşıma sorum var',
            body: 'Paket kapsamı, fiyat bilgisi ve mağaza taşıma planını demo görüşmesinde birlikte netleştiriyoruz.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Excel ürün aktarımında takıldıysan dört kontrol',
        intro: 'Dosyandan ürün aktarırken beklediğin sonucu alamıyorsan şu dört adımı sırayla kontrol et.',
        items: [
          {
            title: 'Önizleme özetine bak',
            body: 'Önizleme ekranı eklenecek yeni ürünleri, güncellenecek mevcut SKU’ları ve hatalı satırları mağazaya yazılmadan önce ayrı ayrı gösterir.',
          },
          {
            title: 'Sütun eşleştirmesini doğrula',
            body: 'Dosyandaki başlıkların ürün adı, SKU, fiyat ve stok gibi doğru platform alanlarına bağlı olduğundan emin ol.',
          },
          {
            title: 'Doğrulama hatalarını gider',
            body: 'Önizlemede işaretlenen hatalı satırları düzelt. Yeni oluşacak kategori ve özellikleri onaylamadan önce gözden geçir.',
          },
          {
            title: 'Ürün vitrinde görünmüyorsa pasif durumuna bak',
            body: 'Dosyadan aktarılan yeni ürünler pasif eklenir. Eksik açıklama, görsel veya kategori alanlarını tamamlayıp ürünü yayına al.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Hangi soru için nereye bakmalısın?',
        intro: 'En sık karşılaşılan operasyon ve kurulum sorularının doğrudan yanıtlandığı sayfalar.',
        columns: ['Karşılaştığın durum', 'Bakacağın yer'],
        rows: [
          ['Siparişin hangi aşamada olduğunu göremiyorum', 'Sipariş ve stok sayfası: sipariş kanalı, fatura ve gönderi adımları'],
          ['Bir pazaryeri veya ödeme işlemi panelde görünmüyor', 'Entegrasyon dizinindeki sağlayıcı sayfası: işlemler bağlantıya göre değişir'],
          ['Bir bağlantıda “Dikkat” uyarısı görünüyor', 'Entegrasyon dizini: bağlantı testi, son senkron ve canlı durum izleme'],
          ['Stok kaydı uyuşmuyor', 'Sipariş ve stok sayfası: stok düzeltmede etkilenecek kaydı gözden geçir'],
          ['Sayfa başlığı veya görsel alternatif metni eksik', 'SEO ve ölçümleme sayfası: tema SEO denetimi'],
          ['Tema değişikliğim canlı mağazada görünmüyor', 'Özel tema sayfası: yayınlama ayrı bir onay ve yetki gerektirir'],
          ['Mevcut mağazamı ShopiLens’e taşımak istiyorum', 'Mağaza taşıma sayfası ve geçiş görüşmesi'],
        ],
      },
      {
        type: 'links',
        title: 'İlgili sayfalar',
        items: [
          { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Sipariş takibi, iç not ve kontrollü stok düzeltme.' },
          { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Tema SEO denetimi ve Google Tag Manager desteği.' },
          { label: 'Özel tema', href: '/tr/temalar/ozel-tema/', description: 'Geliştirme kopyası, önizleme ve yayın yetkisi.' },
          { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Taşınabilen veriler ve geçiş görüşmesi.' },
          { label: 'Geliştirici dokümantasyonu', href: DEV_DOCS, description: 'MCP, CLI ve özel tema geliştirme dokümanları.' },
        ],
      },
    ],
    faq: [
      {
        q: 'Aktardığım ürünler mağazada neden görünmüyor?',
        a: 'ShopiLens’te CSV veya XLSX dosyasından aktarılan yeni ürünler pasif olarak eklenir; yayına alma ayrı bir adımdır. Eksik alanları tamamlayıp hazır ürünleri yayına aldığında vitrinde görünürler.',
      },
      {
        q: 'Bir entegrasyonda hangi işlemleri yapabileceğimi nereden görürüm?',
        a: 'Entegrasyon dizininde sağlayıcını seç. Her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü bağlamadan önce açıkça gösterir.',
      },
      {
        q: 'Tema değişikliğim neden canlı mağazada görünmüyor?',
        a: 'ShopiLens’te tema değişikliği geliştirme kopyası üzerinde yapılır ve gerçek ürünlerle önizlenir. Canlı mağazaya yayınlama ayrı bir onay ve yetki gerektirir.',
      },
      {
        q: 'Paket, fiyat ve taşıma sorularımı kime sorarım?',
        a: 'Paket, fiyat ve mağaza taşıma kapsamını demo görüşmesinde paylaşıyoruz. Demo talep formunu doldurduğunda ekibimiz görüşmeyi planlamak için sana ulaşır.',
      },
    ],
    closingTitle: 'Yanıtını bulamadıysan mağazan üzerinden konuşalım.',
    related: [
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'Excel kataloğundan yayına altı adım.' },
      { label: 'Kaynaklar', href: '/tr/kaynaklar/', description: 'Rehberler, platform sayfaları ve sözlük.' },
      { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Sağlayıcı bazında canlı bağlantı kapsamı.' },
      { label: 'İletişim', href: '/tr/iletisim/', description: 'Talebini doğru ekibe yönlendir.' },
    ],
    status: 'ready',
    openItems: [
      'Destek ekibi: mevcut müşteriler için destek kanalları (talep formu, e-posta, telefon, canlı destek) ve bu kanalların adresleri.',
      'Destek ekibi: çalışma saatleri ve yanıt süreleri (yayımlanacaksa).',
      'Ürün ekibi: yardım merkezi ayrı bir sistemde (alt alan adı / dizin) açılacaksa bağlantısı; SEO önerisi aynı alan adında /tr/yardim altında kalması.',
      'Ürün ekibi: aktarım rehberi (DOC-IMPORT) ve SEO rehberi (DOC-SEO) bağlantıları.',
      'Ürün ekibi: hesap, giriş ve faturalandırma sorunları için yönlendirilecek sayfa veya kanal.',
    ],
    editorNote:
      'Destek kanalı teyit edilmediği için sayfa bir yönlendirme sayfası olarak yazıldı; "destek talebi aç" gibi bir eylem bilinçli olarak yok. Kanal bilgisi gelince "Nereye başvurulur" bölümüne eklenir.',
  },
  {
    path: '/tr/iletisim/',
    eyebrow: 'İletişim',
    navLabel: 'İletişim',
    seo: {
      title: 'İletişim: satış, ajans ve destek yönlendirme | ShopiLens',
      description:
        'ShopiLens ekibine talebine göre ulaş: demo ve satış formu, ajans iş birliği, yardım merkezi ve geliştirici dokümanları tek sayfada. Konunu seç.',
    },
    h1: 'ShopiLens ile iletişim: talebini doğru ekibe ulaştır.',
    intro:
      'Konuna göre dört yoldan birini seç. Satış, fiyat ve mağaza taşıma talepleri demo formundan ulaşır; geliştirici, yardım ve ajans başlıklarının kendi sayfaları vardır.',
    secondaryCta: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
    sections: [
      {
        type: 'cards',
        title: 'Hangi konuda ulaşmak istiyorsun?',
        items: [
          {
            title: 'Demo ve satış',
            body: 'Paket kapsamı, fiyat, mağaza taşıma ve entegrasyon sorularını kendi mağazan üzerinden demo görüşmesinde yanıtlıyoruz.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
          {
            title: 'Geliştirici soruları',
            body: 'Özel tema geliştirme, MCP ve CLI araçları için teknik geliştirici dokümantasyonunu incele.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
          {
            title: 'Yardım',
            body: 'Kurulum, Excel aktarımı veya entegrasyonlarda takıldıysan yardım merkezi seni doğru çözüm sayfasına yönlendirir.',
            link: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
          },
          {
            title: 'Ajanslar ve iş birlikleri',
            body: 'Ajans veya geliştirici olarak müşterilerin için özel tema geliştiriyorsan partner programını incele.',
            link: { label: 'Partner Programı’nı incele', href: '/tr/ajanslar/' },
          },
        ],
      },
      {
        type: 'split',
        title: 'Demo talebinde hangi bilgileri paylaşırsın?',
        body: 'Demo formu, görüşmeyi mağazana göre hazırlamamız için gereken temel bilgileri sorar. Ekibimiz, formda yazdığın e-posta adresinden sana ulaşır.',
        bullets: [
          'Adın, iş e-postan ve marka veya mağaza adın',
          'Şu an satış yaptığın kanallar',
          'Neyle ilgilendiğin: yeni mağaza, mağaza taşıma, pazaryeri entegrasyonları veya tema geliştirme',
          'İstersen görüşmede özellikle konuşmak istediğin konu',
        ],
        link: { label: 'Demo talep formuna git', href: '/tr/demo/' },
      },
      {
        type: 'links',
        title: 'Yazmadan önce göz at',
        intro: 'Sorunun yanıtı bu sayfalardan birinde hazır olabilir.',
        items: [
          { label: 'Fiyatlar', href: '/tr/fiyatlar/', description: 'Platformun kapsamı ve görüşmeye hazırlık soruları.' },
          { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Taşınabilen veriler, adımlar ve sınırlar.' },
          { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Sağlayıcı bazında canlı bağlantı kapsamı.' },
          { label: 'Hakkımızda', href: '/tr/hakkimizda/', description: 'ShopiLens’in ne olduğu ve kimin için olduğu.' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens satış ekibine nasıl ulaşırım?',
        a: 'Demo talep formunu doldurman yeterlidir. Ekibimiz paylaştığın bilgileri inceleyip görüşmeyi planlamak için yazdığın e-posta adresinden sana ulaşır.',
      },
      {
        q: 'Ajans olarak iş birliği için nereye başvururum?',
        a: 'Partner Programı sayfasını incele. Görüşme planlamak için demo formunda “Ajans veya geliştirici olarak tema geliştirmek” seçeneğini işaretle.',
      },
      {
        q: 'Teknik bir sorum var, nereye bakmalıyım?',
        a: 'Özel tema geliştirme soruları için geliştirici dokümantasyonuna (dev.shopilens.com/tr), kurulum ve ürün aktarımı soruları için yardım merkezine bak.',
      },
    ],
    closingTitle: 'Sorunu görüşmede birlikte yanıtlayalım.',
    related: [
      { label: 'Demo talep et', href: '/tr/demo/', description: 'Satış ve demo talepleri.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'İhtiyacına göre doğru sayfa.' },
      { label: 'Partner Programı', href: '/tr/ajanslar/', description: 'Partner programı ve özel tema geliştirme.' },
      { label: 'Hakkımızda', href: '/tr/hakkimizda/', description: 'ShopiLens’i tanı.' },
    ],
    status: 'needs-data',
    openItems: [
      'Şirket / hukuk: şirket unvanı, açık adres, MERSİS ve vergi bilgileri (yasal olarak gösterilmesi gerekenler).',
      'Şirket: genel iletişim e-postası ve telefon numarası (yayımlanacaksa).',
      'Destek ekibi: mevcut müşteriler için destek kanalı, çalışma saatleri ve yanıt süresi.',
      'Ürün ekibi: bu sayfada ayrı bir iletişim formu olacak mı (SEO planında contact_submit olayı tanımlı); olacaksa form hedefi ve konu seçenekleri.',
      'Ajans ekibi: partner programı başvuru adresi.',
      'Pazarlama: basın ve iş birliği talepleri için iletişim adresi.',
    ],
    editorNote:
      'Adres, telefon ve e-posta teyit edilmediği için sayfa yönlendirme sayfası olarak yazıldı ve noindex kalır. Demo formundaki seçenek adları src/data/pages/demo.ts ile aynıdır; orada değişirse burada da güncellenmeli.',
  },
];

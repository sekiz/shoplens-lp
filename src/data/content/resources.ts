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
      title: 'E-ticaret rehberleri ve kaynaklar | ShopiLens',
      description:
        'E-ticaret rehberi, yardım merkezi, geliştirici dokümanları ve sözlük tek sayfada. Mağazanı kurarken ihtiyaç duyduğun kaynağı seç ve adımları incele.',
    },
    h1: 'E-ticaret rehberleri ve kaynaklar.',
    intro:
      'Mağazanı kurarken ve yönetirken başvuracağın kaynaklar burada toplanır: adım adım başlangıç rehberi, yardım merkezi, geliştirici dokümantasyonu ve temel terimlerin sözlüğü.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'cards',
        title: 'Nereden başlamalısın?',
        intro: 'Yapmak istediğin işe göre üç kaynaktan birini seç.',
        items: [
          {
            title: 'Başlangıç rehberi',
            body: 'İlk mağazanı kuruyorsan buradan başla. Tema seçiminden ürün aktarımına, kanal bağlantısından SEO kontrolüne altı adımı sırayla anlatır.',
            link: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
          },
          {
            title: 'Yardım merkezi',
            body: 'Belirli bir işte takıldıysan ihtiyacını seç. Kurulum, aktarım, entegrasyon ve tema geliştirme konularında doğru sayfaya yönlendirir.',
            link: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
          },
          {
            title: 'Geliştirici dokümantasyonu',
            body: 'Ajans veya geliştiriciysen özel tema geliştirme, MCP ve CLI araçları için geliştirici dokümantasyonunu kullan.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
        ],
      },
      {
        type: 'links',
        title: 'Platform sayfaları',
        intro: 'Her platform sayfası bir işi, adımlarını ve kapsamını anlatır.',
        items: [
          { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Hazır temayla vitrinini oluştur, yayından önce önizle.' },
          { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Ürün, varyant ve kategorilerini düzenle; eksik alanları bul.' },
          { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Dosyanı önizle, sütunları eşleştir, hataları gider.' },
          { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Siparişin aşamasını ve stok kaydını takip et.' },
          { label: 'Satış raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktar.' },
          { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Başlık ve açıklamalarını düzenle, tema SEO denetimini kullan.' },
          { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Pazaryeri, kargo, e-fatura ve ödeme sağlayıcılarını ara.' },
        ],
      },
      {
        type: 'table',
        title: 'Sözlük',
        intro: 'E-ticarete başlarken en sık karşılaşacağın terimlerin kısa açıklamaları.',
        columns: ['Terim', 'Açıklama'],
        rows: [
          [
            'Pazaryeri entegrasyonu',
            'E-ticaret sitenle bir pazaryeri arasında ürün, stok veya sipariş bilgisini aktaran bağlantı. ShopiLens entegrasyon dizininde her bağlantının desteklediği işlemler ve aktarım yönü gösterilir.',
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
            'Mağazada kayıtlı olan ama yayına alınmamış ürün. ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; yayına alma ayrı adımdır.',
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
        a: 'ShopiLens başlangıç rehberinden başla. Tema seçimi, ürün aktarımı, katalog, kanal bağlantısı, sipariş takibi ve SEO kontrolünü altı adımda anlatır.',
      },
      {
        q: 'Tema geliştirme dokümanları nerede?',
        a: 'ShopiLens geliştirici dokümantasyonu dev.shopilens.com/tr adresinde yer alır. Özel tema geliştirmenin genel akışını Özel tema sayfasında bulursun.',
      },
    ],
    closingTitle: 'Okuduklarını kendi mağazanda görelim.',
    related: [
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'İlk mağazanı altı adımda kur.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'İhtiyacına göre doğru sayfayı bul.' },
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
      title: 'E-ticaret sitesi nasıl kurulur: adım adım | ShopiLens',
      description:
        'E-ticaret sitesi nasıl kurulur? Temanı seç, ürünlerini dosyadan aktar, kataloğunu tamamla, kanallarını bağla. ShopiLens ile altı adımı sırayla incele.',
    },
    h1: 'E-ticaret sitesi nasıl kurulur? Altı adımda ilk mağazan.',
    intro:
      'Bu rehber e-ticaret sitesinin nasıl kurulduğunu altı adımda anlatır: tema seçersin, ürünlerini aktarırsın, kataloğu tamamlarsın, kanallarını bağlarsın, siparişi takip edersin ve SEO alanlarını kontrol edersin. Her adım ShopiLens üzerinden anlatılır.',
    secondaryCta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    sections: [
      {
        type: 'split',
        title: 'Başlamadan önce neleri hazırlamalısın?',
        body: 'Başlamadan önce üç şeyi hazırla: ürün dosyan, ürün görsellerin ve çalıştığın hizmetlerin listesi.',
        bullets: [
          'Ürün dosyası: ürün adı, SKU, fiyat ve stok sütunları olan bir CSV veya XLSX',
          'Ürün görselleri ve açıklamaları',
          'Kullandığın veya kullanmayı düşündüğün pazaryeri, kargo, e-fatura ve ödeme hizmetleri',
        ],
      },
      {
        type: 'steps',
        title: 'İlk mağazanı kurmanın altı adımı',
        intro: 'Adımları sırayla izle; her biri bir öncekinin çıktısını kullanır.',
        items: [
          {
            title: 'Temanı seç',
            body: 'Hazır temalardan birini seç ve ana sayfanı bölüm ve bloklarla düzenle. Markana özel bir tasarım istiyorsan ajansın veya geliştiricin özel tema hazırlayabilir.',
          },
          {
            title: 'Ürünlerini aktar',
            body: 'CSV veya XLSX dosyanı önizle. Sütunları ürün adı, SKU, fiyat ve stok gibi alanlara eşleştir, doğrulama hatalarını gider ve aktarımı onayla. Yeni ürünler pasif eklenir; yayına alma ayrı adımdır.',
          },
          {
            title: 'Kataloğunu tamamla',
            body: 'Eksik açıklama, özellik, görsel, kategori ve SEO bilgisi olan ürünleri gör. Alanları tamamla, hazır olan ürünleri yayına al.',
          },
          {
            title: 'Kanallarını bağla',
            body: 'Entegrasyon dizininde pazaryeri, kargo, e-fatura ve ödeme sağlayıcını ara. Bağlamadan önce sağlayıcı sayfasında desteklenen işlemlere ve aktarım yönüne bak.',
          },
          {
            title: 'Siparişini takip et',
            body: 'Gelen siparişi aç; ürünlerini, stok durumunu ve geldiği kanalı gör. Fatura ve gönderi adımlarını siparişte takip et, ekibin için iç not ekle.',
          },
          {
            title: 'SEO alanlarını kontrol et',
            body: 'Ürün başlık ve açıklamalarını gözden geçir. Tema SEO denetiminin gösterdiği başlık sırası, alternatif metin ve bağlantı adı eksiklerini düzelt, sonucu önizlemede kontrol et.',
          },
        ],
      },
      {
        type: 'links',
        title: 'Her adımın ayrıntılı sayfası',
        intro: 'Her adımın işlem ayrıntısı ve kapsamı kendi sayfasında yer alır.',
        items: [
          { label: '1. Temanı seç: Temalar', href: '/tr/temalar/', description: 'Hazır temaları ana sayfa, koleksiyon ve ürün sayfasıyla önizle.' },
          { label: '2. Ürünlerini aktar: Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Önizleme, eşleştirme ve doğrulama adımları.' },
          { label: '3. Kataloğunu tamamla: Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Eksik alanları bul, yayına alınacak ürünleri ayır.' },
          { label: '4. Kanallarını bağla: Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Sağlayıcını ara, bağlantı kapsamını incele.' },
          { label: '5. Siparişini takip et: Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Sipariş aşamaları, iç not ve stok düzeltme.' },
          { label: '6. SEO alanlarını kontrol et: SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Platformun yönettiği alanlar ve tema SEO denetimi.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bu rehber neyi anlatır',
        included: [
          'ShopiLens’te ilk mağazanı kurarken izleyeceğin altı adımı',
          'Her adımda senin yapacağın işi ve platformun üstlendiği kısmı',
          'Ayrıntı için gideceğin platform sayfasını',
        ],
        limitsTitle: 'Bu rehber neyi anlatmaz',
        limits: [
          'Şirket kuruluşu, vergi ve yasal yükümlülükler bu rehberin konusu değildir; mali müşavirine danış.',
          'Bir kanalda kullanılabilen işlemler bağlantıya göre değişir; sağlayıcı sayfasından kontrol et.',
          'Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir; bu rehberde ayrı bir kurulum adımı yoktur.',
          'Arama sırası garantisi verilmez.',
        ],
      },
    ],
    faq: [
      {
        q: 'E-ticaret sitesi kurmaya nereden başlamalıyım?',
        a: 'Temadan başla. ShopiLens’te hazır bir tema seçer, ana sayfanı bölüm ve bloklarla düzenlersin. Özel tema gerekiyorsa ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirir.',
      },
      {
        q: 'Ürünlerimi tek tek mi girmeliyim?',
        a: 'Hayır. ShopiLens’te ürünlerini CSV veya XLSX dosyasından aktarırsın. Dosyayı önizler, sütunları eşleştirir ve hatalı satırları mağazana yazılmadan önce görürsün.',
      },
      {
        q: 'Aktardığım ürünler ne zaman satışa çıkar?',
        a: 'Sen yayına aldığında. ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; eksik alanları tamamladıktan sonra uygun ürünleri ayrı bir adımda yayına alırsın.',
      },
      {
        q: 'Mağazamı yayından önce görebilir miyim?',
        a: 'Evet. ShopiLens’te mağazanı yayından önce gerçek ürünlerinle önizlersin: ana sayfadan koleksiyona, oradan ürün sayfasına ilerlersin.',
      },
      {
        q: 'Zaten bir mağazam varsa bu rehber bana uygun mu?',
        a: 'Önce taşıma kapsamını netleştir. ShopiLens mağaza taşıma sayfasına bak ve geçiş görüşmesi için demo talep et; görüşmede ürün dosyanı, kanallarını ve korunması gereken kayıtları ele alırız.',
      },
    ],
    closingTitle: 'İlk adımı kendi ürünlerinle atalım.',
    related: [
      { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Vitrinini oluşturma ve önizleme özelliklerini incele.' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Mevcut mağazan varsa önce kapsamı öğren.' },
      { label: 'Özel tema', href: '/tr/temalar/ozel-tema/', description: 'Markana özel tema geliştirme akışını gör.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'Bir adımda takılırsan doğru sayfayı bul.' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: hesap açma / mağaza oluşturma adımı (açık kayıt mı, demo sonrası mı). Onaylanınca rehbere "0. adım" olarak eklenir.',
      'Ürün ekibi: alan adı bağlama ve mağazayı yayına alma adımlarının akışı.',
      'Ürün ekibi: kargo, e-fatura ve ödeme için doğrulanmış sağlayıcı adları; gelince 4. adım somutlaştırılır.',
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
      title: 'Yardım merkezi | ShopiLens',
      description:
        'ShopiLens yardım merkezinde ihtiyacını seç: kurulum, ürün aktarımı, entegrasyon, tema geliştirme veya satış. Doğru rehbere ve dokümana buradan ulaş.',
    },
    h1: 'Yardım merkezi: neye ihtiyacın var?',
    intro:
      'İhtiyacını seç, ilgili rehbere veya dokümana git. Bu sayfa kurulum, ürün aktarımı, entegrasyon, tema geliştirme ve satış sorularını doğru kaynağa yönlendirir.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'cards',
        title: 'İhtiyacını seç',
        intro: 'Her kart seni o işin anlatıldığı sayfaya götürür.',
        items: [
          {
            title: 'Mağazamı kuruyorum',
            body: 'Tema seçiminden SEO kontrolüne kurulumun altı adımını sırayla izle.',
            link: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
          },
          {
            title: 'Ürünlerimi aktarıyorum',
            body: 'Dosya önizlemesi, sütun eşleştirme ve doğrulama hatalarının nasıl giderildiğini incele.',
            link: { label: 'Excel ve CSV ile aktarımı incele', href: '/tr/platform/urun-aktarimi/' },
          },
          {
            title: 'Bir kanal bağlıyorum',
            body: 'Sağlayıcını dizinde ara. Sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.',
            link: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Tema geliştiriyorum',
            body: 'MCP ve CLI araçları, geliştirme kopyası ve doğrulama için geliştirici dokümantasyonunu kullan.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
          {
            title: 'Paket ve satış hakkında sorum var',
            body: 'Paket, fiyat ve mağaza taşıma sorularını demo görüşmesinde yanıtlıyoruz.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Ürün aktarımında takıldıysan',
        intro: 'Aktarımda takıldığında şu dört kontrolü sırayla yap.',
        items: [
          {
            title: 'Önizlemeye bak',
            body: 'Önizleme, eklenecek yeni ürünleri, güncellenecek SKU’ları ve hatalı satırları mağazana yazılmadan önce ayrı ayrı gösterir.',
          },
          {
            title: 'Eşleştirmeyi kontrol et',
            body: 'Dosyandaki sütunların ürün adı, SKU, fiyat ve stok alanlarına doğru bağlandığından emin ol.',
          },
          {
            title: 'Doğrulama hatalarını gider',
            body: 'Önizlemede gösterilen doğrulama hatalarını gider. Yeni oluşacak kategori ve özellikleri onaylamadan önce gözden geçir.',
          },
          {
            title: 'Ürün vitrinde görünmüyorsa durumuna bak',
            body: 'Yeni ürünler pasif eklenir. Eksik alanları tamamla ve ürünü yayına al.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Hangi soru için nereye başvurulur?',
        intro: 'Sık gelen soruların yanıtlandığı sayfalar.',
        columns: ['Sorun', 'Bakacağın yer'],
        rows: [
          ['Siparişin hangi aşamada olduğunu göremiyorum', 'Sipariş ve stok sayfası: sipariş, kanal, fatura ve gönderi adımları'],
          ['Bir pazaryeri işlemi panelde görünmüyor', 'Entegrasyon dizinindeki sağlayıcı sayfası: işlemler bağlantıya göre değişir'],
          ['Stok kaydı yanlış', 'Sipariş ve stok sayfası: stok düzeltmede etkilenecek kaydı gözden geçir'],
          ['Sayfa başlığı veya görsel metni eksik', 'SEO ve ölçümleme sayfası: tema SEO denetimi'],
          ['Tema değişikliğim canlıya çıkmadı', 'Özel tema sayfası: yayınlama ayrı bir onay ve yetki gerektirir'],
          ['Mevcut mağazamı taşımak istiyorum', 'Mağaza taşıma sayfası ve geçiş görüşmesi'],
        ],
      },
      {
        type: 'links',
        title: 'İlgili sayfalar',
        items: [
          { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Sipariş takibi ve stok düzeltme.' },
          { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Tema SEO denetimi ve Google Tag Manager desteği.' },
          { label: 'Özel tema', href: '/tr/temalar/ozel-tema/', description: 'Geliştirme kopyası, önizleme ve yayın yetkisi.' },
          { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Taşınabilen veriler ve geçiş adımları.' },
          { label: 'Geliştirici dokümantasyonu', href: DEV_DOCS, description: 'MCP, CLI ve tema geliştirme dokümanları.' },
        ],
      },
    ],
    faq: [
      {
        q: 'Aktardığım ürünler mağazada neden görünmüyor?',
        a: 'ShopiLens’te dosyadan aktarılan yeni ürünler pasif eklenir; yayına alma ayrı adımdır. Eksik alanları tamamla ve uygun ürünleri yayına al.',
      },
      {
        q: 'Pazaryerimde hangi işlemleri yapabileceğimi nereden görürüm?',
        a: 'ShopiLens entegrasyon dizininde sağlayıcını seç. Sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.',
      },
      {
        q: 'Tema değişikliğim neden canlı mağazada görünmüyor?',
        a: 'ShopiLens’te tema değişikliği geliştirme kopyası üzerinde yapılır ve gerçek ürünlerle önizlenir. Yayınlama ayrı bir onay ve yetki gerektirir.',
      },
      {
        q: 'Paket ve fiyat sorularımı kime sorarım?',
        a: 'ShopiLens paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz. Demo talep formunu doldurman yeterli.',
      },
    ],
    closingTitle: 'Yanıtını bulamadıysan mağazan üzerinden konuşalım.',
    related: [
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'Kurulumun altı adımı.' },
      { label: 'Kaynaklar', href: '/tr/kaynaklar/', description: 'Rehberler, dokümanlar ve sözlük.' },
      { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Sağlayıcı bazında bağlantı kapsamı.' },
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
      title: 'İletişim | ShopiLens',
      description:
        'ShopiLens ekibine doğru yerden ulaş: satış ve demo için formu doldur, ajans iş birliği, geliştirici dokümanları ve yardım merkezi bağlantılarını gör.',
    },
    h1: 'ShopiLens ile iletişim: talebini doğru ekibe ulaştır.',
    intro:
      'Talebine göre dört yoldan birini seç. Satış ve demo talepleri demo formundan ulaşır; geliştirici, yardım ve ajans konularının kendi sayfaları vardır.',
    secondaryCta: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
    sections: [
      {
        type: 'cards',
        title: 'Hangi konuda ulaşmak istiyorsun?',
        items: [
          {
            title: 'Demo ve satış',
            body: 'Paket, fiyat, mağaza taşıma ve platform kapsamı sorularını demo görüşmesinde yanıtlıyoruz.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
          {
            title: 'Geliştirici soruları',
            body: 'Tema geliştirme, MCP ve CLI araçları için geliştirici dokümantasyonuna bak.',
            link: { label: 'Geliştirici dokümantasyonunu aç', href: DEV_DOCS },
          },
          {
            title: 'Yardım',
            body: 'Kurulum, ürün aktarımı veya entegrasyonda takıldıysan yardım merkezi seni ilgili sayfaya yönlendirir.',
            link: { label: 'Yardım merkezine git', href: '/tr/yardim/' },
          },
          {
            title: 'Ajanslar ve iş birlikleri',
            body: 'Ajans veya geliştirici olarak müşterilerin için özel tema geliştiriyorsan partner programını incele.',
            link: { label: 'Ajanslar sayfasına git', href: '/tr/ajanslar/' },
          },
        ],
      },
      {
        type: 'split',
        title: 'Demo talebinde hangi bilgileri paylaşırsın?',
        body: 'Demo formu, görüşmeyi mağazana göre hazırlamamız için gereken bilgileri sorar. Ekibimiz, formda yazdığın e-posta adresinden sana ulaşır.',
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
        intro: 'Sorunun yanıtı bu sayfalardan birinde olabilir.',
        items: [
          { label: 'Fiyatlar', href: '/tr/fiyatlar/', description: 'Platformun kapsamı ve görüşmeye hazırlık soruları.' },
          { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Taşınabilen veriler, adımlar ve sınırlar.' },
          { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Sağlayıcı bazında desteklenen işlemler.' },
          { label: 'Hakkımızda', href: '/tr/hakkimizda/', description: 'ShopiLens’in ne olduğu ve kimin için olduğu.' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens satış ekibine nasıl ulaşırım?',
        a: 'ShopiLens demo talep formunu doldur. Ekibimiz bilgilerini inceleyip görüşmeyi planlamak için yazdığın e-posta adresinden sana ulaşır.',
      },
      {
        q: 'Ajans olarak iş birliği için nereye başvururum?',
        a: 'ShopiLens ajanslar sayfasında partner programını incele. Görüşmek için demo formunda “Ajans veya geliştirici olarak tema geliştirmek” seçeneğini işaretle.',
      },
      {
        q: 'Teknik bir sorum var, nereye bakmalıyım?',
        a: 'Tema geliştirme soruları için ShopiLens geliştirici dokümantasyonuna (dev.shopilens.com/tr), kurulum ve aktarım soruları için yardım merkezine bak.',
      },
    ],
    closingTitle: 'Sorunu görüşmede birlikte yanıtlayalım.',
    related: [
      { label: 'Demo talep et', href: '/tr/demo/', description: 'Satış ve demo talepleri.' },
      { label: 'Yardım merkezi', href: '/tr/yardim/', description: 'İhtiyacına göre doğru sayfa.' },
      { label: 'Ajanslar', href: '/tr/ajanslar/', description: 'Partner programı ve özel tema geliştirme.' },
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

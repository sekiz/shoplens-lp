import type { PageContent } from './schema';

const platformParent = { label: 'Platform', href: '/tr/platform/' };

export const pages: PageContent[] = [
  // ───────────────────────── /tr/platform/ ─────────────────────────
  {
    path: '/tr/platform/',
    eyebrow: 'Platform',
    navLabel: 'Platform',
    seo: {
      title: 'E-ticaret yazılımı: mağaza, katalog, sipariş | ShopiLens',
      description:
        'Kendi e-ticaret siteni kur, ürünlerini önizleyerek Excel’den aktar, satış kanallarını bağla. Sipariş, stok ve raporlarını ShopiLens’ten yönet.',
    },
    h1: 'Mağazanı kur, satış operasyonunu tek yerden yönet.',
    intro:
      'Rust tabanlı tema motoruyla kendi vitrinini aç, Excel dosyanı mağazaya yazmadan önce önizle, satış kanallarını bağla. Siparişini, stokunu ve satış raporlarını canlı mağazanı riske atmadan yönet.',
    secondaryCta: { label: 'Entegrasyonları incele', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'cards',
        title: 'ShopiLens e-ticaret yazılımıyla hangi işleri yaparsın?',
        intro:
          'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur.',
        items: [
          {
            title: 'E-ticaret sitesi kurma',
            body: 'Hazır bir temayla kendi vitrinini aç, ana sayfanı bölüm ve bloklarla düzenle. Yayına geçmeden önce mağazanı gerçek ürünlerinle gez ve kontrol et.',
            link: { label: 'E-ticaret sitesi kurmayı incele', href: '/tr/platform/e-ticaret-sitesi/' },
          },
          {
            title: 'Ürün ve katalog',
            body: 'Ürün, varyant ve kategorilerini düzenli tut. Açıklaması, özelliği, görseli veya SEO bilgisi eksik ürünleri tek bakışta yakala.',
            link: { label: 'Ürün ve katalog yönetimini incele', href: '/tr/platform/urun-katalog/' },
          },
          {
            title: 'Excel ve CSV ile aktarım',
            body: 'Dosyanı körlemesine yükleme. CSV veya XLSX dosyanı önizle; yeni ürünleri, mevcut SKU’ları ve hatalı satırları mağazana yazılmadan önce gör.',
            link: { label: 'Excel ile ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
          },
          {
            title: 'Sipariş ve stok',
            body: 'Siparişi aç; geldiği kanalı, ürünleri, stok durumunu ve ekip içi notları aynı ekranda gör. Fatura ve gönderi adımlarını tek yerden izle.',
            link: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
          },
          {
            title: 'Satış raporları',
            body: 'Dönemin satış ve finans özetini net biçimde incele. Kendi tablolarında çalışmak istediğinde sipariş kayıtlarını dışa aktar.',
            link: { label: 'Satış raporlarını incele', href: '/tr/platform/raporlar/' },
          },
          {
            title: 'SEO ve ölçümleme',
            body: 'Site haritası, canonical ve yapısal veriyi platform yönetir. Tema SEO denetimi başlık sırası ve eksik alternatif metinleri yayından önce gösterir.',
            link: { label: 'SEO ve ölçümleme araçlarını incele', href: '/tr/platform/seo/' },
          },
        ],
      },
      {
        type: 'split',
        title: 'İlk mağazanı kur',
        body: 'İlk kez e-ticaret sitesi açıyorsan hazır temalardan başla. Ürünlerini ve koleksiyonlarını yerleştirerek vitrininin müşteriye nasıl görüneceğini yayından önce gerçek ürünlerinle incele. Hazır düzen zamanla markana dar gelirse ajansın veya geliştiricin MCP ve CLI ile özel tema geliştirebilir.',
        link: { label: 'Hazır temaları gez', href: '/tr/temalar/' },
      },
      {
        type: 'split',
        title: 'Zaten satış yapıyorsan',
        body: 'Başka bir altyapıdan veya pazaryerlerinden geçiyorsan önce bağlantılarını ve ürün dosyanı netleştir. Kullandığın pazaryeri, kargo ve fatura hizmetlerinin işlem kapsamını incele, mevcut kataloğunu canlı mağazanı bozmadan önizleyerek aktar.',
        bullets: [
          'Entegrasyon dizininde sağlayıcını ara; desteklenen işlemleri ve aktarım yönünü sağlayıcı sayfasında gör.',
          'Ürün dosyanı mağazaya yazmadan önce önizle; yeni eklenenleri, güncellenecek SKU’ları ve hatalı satırları ayır.',
          'Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları birlikte planlayalım.',
        ],
        link: { label: 'Mağaza taşıma sürecini incele', href: '/tr/magaza-tasima/' },
        tone: 'dark',
      },
      {
        type: 'steps',
        title: 'Örnek: ATKI’de işler nasıl birbirine bağlanır?',
        intro:
          'ATKI, platformu anlatmak için kullandığımız kurgusal bir tekstil mağazasıdır; gerçek bir müşteri değildir. Örnek ürün kahverengi yün paltodur (ATK-104, M beden, ₺3.250).',
        items: [
          {
            title: 'Vitrin',
            body: 'ATKI hazır bir temayla açılır. Ana sayfa, koleksiyon ve yün paltonun ürün sayfası yayından önce gerçek ürünlerle önizlenir.',
          },
          {
            title: 'Katalog',
            body: 'Kış koleksiyonu bir XLSX dosyasından önizlenir. ATK-104 mevcut bir SKU olduğu için güncellenecek satırlar arasında net biçimde görünür.',
          },
          {
            title: 'Sipariş',
            body: '#1048 numaralı örnek sipariş açılır. Siparişin geldiği kanal, içindeki ürün, paltonun stok durumu ve ekip içi notlar aynı kayıtta izlenir.',
          },
          {
            title: 'Rapor',
            body: 'Dönemin satış ve finans özeti incelenir. Kendi çalışma dosyasında devam etmek isteyen ekip sipariş kayıtlarını dışa aktarır.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Platformda yaptıkların',
        included: [
          'Rust tabanlı tema motoruyla çalışan mağaza kurma ve gerçek ürünlerle önizleme',
          'Ürün, varyant ve kategori düzenleme; eksik bilgileri tek yerden görme',
          'CSV ve XLSX dosyasından önizlemeli ürün aktarımı (yeni ürünler pasif eklenir)',
          'Sipariş, stok kaydı, iç not, fatura ve gönderi adımlarını takip etme',
          'Satış ve finans özetleri, sipariş kayıtlarını dışa aktarma',
          'Pazaryeri, kargo, e-fatura ve ödeme kategorilerinde bağlantılar',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Bir kanalda veya pakette kullanılabilen işlemler bağlantıya göre değişir; kapsamı sağlayıcı sayfasından kontrol et.',
          'Dosyadan aktarılan yeni ürünler pasif eklenir; yayına almak ayrı bir adımdır.',
          'Hazır temanın ötesinde özel tasarım istiyorsan özel tema geliştirme MCP ve CLI araçlarıyla geliştirme kopyasında yapılır.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens ile neler yapabilirim?',
        a: 'ShopiLens ile kendi e-ticaret siteni kurar, ürünlerini CSV veya XLSX dosyasından önizleyerek aktarır, pazaryeri, kargo, e-fatura ve ödeme hizmetlerini bağlarsın. Siparişlerini, stoklarını, satış ve finans özetlerini aynı panelden izlersin.',
      },
      {
        q: 'Başka bir altyapıdan veya pazaryerinden geçerken ürünlerim ve düzenim bozulur mu?',
        a: 'Hayır, aktarım mağazana yazılmadan önce önizlenir. Önce entegrasyon dizininde kullandığın kanalların işlem kapsamını kontrol eder, ardından ürün dosyanı önizleyip yeni ürün, mevcut SKU ve hatalı satırları görerek içeri alırsın.',
      },
      {
        q: 'İlk kez mağaza açıyorum. Tasarım için yazılımcıya ihtiyacım var mı?',
        a: 'Hayır. ShopiLens’te hazır bir temayla başlar, ana sayfanı bölüm ve bloklarla kendin düzenlersin. İleride markana özel bölümler veya tamamen özgün bir vitrin istersen ajansın veya geliştiricin MCP ve CLI ile özel tema geliştirebilir.',
      },
      {
        q: 'ShopiLens’in fiyat ve paket bilgisi nedir?',
        a: 'ShopiLens paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz. Demo talep et; kapsamı kendi ürünlerin ve satış kanalların üzerinden birlikte konuşalım.',
      },
    ],
    closingTitle: 'Kendi ürünlerin ve kanallarınla görelim.',
    related: [
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Pazaryeri, kargo, e-fatura ve ödeme bağlantıları' },
      { label: 'E-ticaret temaları', href: '/tr/temalar/', description: 'Hazır temaları önizle' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Başka bir platformdan geçiş görüşmesi' },
      { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'İlk mağazan için adımlar' },
    ],
    status: 'ready',
    openItems: [
      'Ticari ekip: paket adları, fiyat ve limit bilgisi (fiyat SSS’si şimdilik demo görüşmesine yönlendiriyor).',
      'Ürün ekibi: açık kayıt durumu ve tarihi; satıcı paneli (giriş) adresi.',
      'Ürün ekibi: Hepsiburada ve Etsy bağlantılarının işlem kapsamı; kargo, e-fatura ve ödeme için doğrulanmış sağlayıcı adları.',
      'SEO: birincil anahtar kelime “e-ticaret yazılımı” için arama hacmi doğrulaması.',
    ],
    editorNote:
      'Onaylı iki bölüm (“İlk mağazanı kur”, “Zaten satış yapıyorsan”) özü korunarak güncellendi. Tema önizlemesi ve örnek sipariş görselleri tasarımdan beklenir.',
  },

  // ───────────────────── /tr/platform/e-ticaret-sitesi/ ─────────────────────
  {
    path: '/tr/platform/e-ticaret-sitesi/',
    eyebrow: 'Platform',
    navLabel: 'E-ticaret sitesi kurma',
    parent: platformParent,
    seo: {
      title: 'E-ticaret sitesi kurma: kendi markanla sat | ShopiLens',
      description:
        'Rust tabanlı tema motoruyla kendi e-ticaret siteni kur. Ana sayfanı bölüm ve bloklarla düzenle, mağazanı yayından önce gerçek ürünlerinle önizle.',
    },
    h1: 'Kendi markanla, kalıplara sıkışmadan satışa başla.',
    intro:
      'Ürününü, fotoğrafını ve koleksiyonunu kendi vitrininde sun. Hazır temayla başla, yayından önce gerçek ürünlerinle gez; markan büyüdüğünde özel temaya geç.',
    secondaryCta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    sections: [
      {
        type: 'split',
        title: 'Vitrinini oluştur',
        body: 'ShopiLens’te e-ticaret sitesi kurma süreci, Rust tabanlı tema motoruyla çalışan hazır bir tema seçmekle başlar. Ana sayfanın içeriğini bölüm ve bloklarla mağazana göre düzenlersin; ürünlerin, fotoğrafların ve koleksiyonların senin markanı yansıtan vitrinde yer alır.',
        bullets: [
          'Hazır tema: mağazana uygun temayla başlarsın.',
          'Ana sayfa düzeni: içeriği bölüm ve bloklarla kendin şekillendirirsin.',
          'Özel tasarım yolu: hazır şablon yetmediğinde ajansın MCP ve CLI ile özel bölümler geliştirir.',
        ],
        link: { label: 'E-ticaret temalarını keşfet', href: '/tr/temalar/' },
      },
      {
        type: 'split',
        title: 'Yayından önce gez',
        body: 'ShopiLens’te vitrinini örnek görsellerle değil, yayından önce gerçek ürünlerinle kontrol edersin. Ana sayfadan koleksiyona, oradan ürün sayfasına geçerek müşterinin göreceği akışı baştan sona incelersin. Kurgusal örnek mağazamız ATKI’de ana sayfadan kış koleksiyonuna geçilir, kahverengi yün paltonun (ATK-104, M beden, ₺3.250) ürün sayfası açılır; fotoğrafın, fiyatın ve beden bilgisinin eksiksiz olduğu yayından önce doğrulanır.',
        tone: 'dark',
      },
      {
        type: 'steps',
        title: 'E-ticaret sitesi kurma adımları',
        intro: 'E-ticaret siteni ShopiLens’te sürpriz yaşamadan şu sırayla yayına hazırlarsın.',
        items: [
          {
            title: 'Temanı seç',
            body: 'Hazır temaları incele ve mağazana uyan vitrinle başla.',
          },
          {
            title: 'Ana sayfanı düzenle',
            body: 'Bölüm ve blokları ekleyip sıralayarak ana sayfa içeriğini markana göre kur.',
          },
          {
            title: 'Ürünlerini ve koleksiyonlarını yerleştir',
            body: 'Ürünlerini CSV veya XLSX dosyasından önizleyerek aktar. Dosyadan gelen yeni ürünler pasif eklenir.',
          },
          {
            title: 'Mağazanı gerçek ürünlerinle önizle',
            body: 'Ana sayfa, koleksiyon ve ürün sayfası arasında gez; eksik veya uyumsuz gördüğün yeri yayından önce düzelt.',
          },
          {
            title: 'Ürünlerini yayına al',
            body: 'Bilgileri tamamlanan ürünleri yayına al; arama için başlık ve açıklamaları son kez gözden geçir.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bu sayfadaki işin kapsamı',
        included: [
          'Hazır temayla kendi e-ticaret siteni kurma',
          'Ana sayfa içeriğini bölüm ve bloklarla düzenleme',
          'Yayından önce gerçek ürünlerle önizleme: ana sayfa, koleksiyon, ürün sayfası',
          'Mağaza sayfalarının Rust tabanlı tema motoruyla oluşturulması',
          'Site haritası, canonical adresleri ve yapısal verinin platform tarafından yönetilmesi',
        ],
        limitsTitle: 'Sınırlar ve bağımlılıklar',
        limits: [
          'Hazır temanın sunduğu bölümlerin ötesinde bir tasarım istiyorsan özel tema gerekir; bu işi ajans veya geliştirici MCP ve CLI araçlarıyla yapar.',
          'Özel tema değişiklikleri geliştirme kopyasında hazırlanır; yayınlama ayrı bir onay ve yetki gerektirir.',
          'Ödeme ve kargo adımları bağladığın hizmete göre değişir; kapsamı entegrasyon dizininden kontrol et.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
      {
        type: 'links',
        title: 'Sonraki adımın',
        intro: 'Vitrinin hazır olduğunda sıradaki iş kataloğunu doldurmak ve mağazanı aramaya hazırlamaktır.',
        items: [
          { label: 'Ürünlerini Excel’den aktar', href: '/tr/platform/urun-aktarimi/', description: 'CSV veya XLSX dosyanı önizleyerek içe al' },
          { label: 'Özel tema geliştirme', href: '/tr/temalar/ozel-tema/', description: 'Geliştirme kopyası, önizleme ve yayın yetkisi' },
          { label: 'E-ticaret sitesi kurma rehberi', href: '/tr/kaynaklar/baslangic/', description: 'İlk mağazan için başlangıç adımları' },
          { label: 'Geliştirici dokümantasyonu', href: 'https://dev.shopilens.com/tr/', description: 'Tema motoru, MCP ve CLI' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens ile kendi markamla e-ticaret sitesi kurabilir miyim?',
        a: 'Evet. ShopiLens’te yerleşik bir temayla başlar, ürünlerini, fotoğraflarını ve koleksiyonlarını kendi vitrininde sunarsın. Ziyaretçin mağazana geldiğinde senin markanı görür.',
      },
      {
        q: 'Mağazamın ana sayfasını yazılımcı olmadan düzenleyebilir miyim?',
        a: 'Evet. Ana sayfanın içeriğini bölüm ve bloklarla kendin düzenlersin. Hazır bölümlerin ötesinde özel bir tasarım gerektiğinde ajansın veya geliştiricin temana özel bölüm geliştirebilir.',
      },
      {
        q: 'Mağazamı yayına almadan önce gerçek ürünlerimle görebilir miyim?',
        a: 'Evet. Ana sayfadan koleksiyona, oradan ürün sayfasına ilerleyerek mağazanı gerçek ürünlerinle önizlersin; eksik görsel, fiyat veya varyant bilgisini yayından önce fark edersin.',
      },
      {
        q: 'Hazır tema zamanla markama dar gelirse ne yaparım?',
        a: 'Kalıba sıkışmak zorunda değilsin. ShopiLens’te ajansın veya geliştiricin, MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde özel tema geliştirir; sen değişikliği gerçek ürünlerinle önizler, ayrı bir onayla yayına alırsın.',
      },
      {
        q: 'ShopiLens mağaza sayfaları hangi teknolojiyle çalışır?',
        a: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Teknik ayrıntılar ve tema yapısı geliştirici dokümantasyonunda yer alır.',
      },
    ],
    closingTitle: 'Kendi vitrininle görelim.',
    related: [
      { label: 'E-ticaret temaları', href: '/tr/temalar/', description: 'Hazır temaları önizle' },
      { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Ürünlerini dosyadan içe al' },
      { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Mağazanı arama için hazırla' },
      { label: 'Ödeme entegrasyonları', href: '/tr/entegrasyonlar/odeme/', description: 'Ödeme bağlantılarının kapsamı' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: alan adı bağlama ve SSL süreci (teyit gelene kadar “Kendi alan adımı kullanabilir miyim?” SSS’si yayınlanmadı).',
      'Ürün ekibi: çalışan örnek mağaza bağlantısı (links.demoStore) ve hangi örnek mağazanın gösterileceği.',
      'Ürün ekibi: hazır tema sayısı ve adları; tema başına düzenlenebilir bölüm ve blok listesi.',
      'Ürün ekibi: yayına alma adımının panelde tam adı ve mağaza düzeyinde ayrı bir yayın adımı olup olmadığı.',
      'Ticari ekip: paket, fiyat ve açık kayıt durumu.',
    ],
    editorNote: 'Çalışan örnek mağaza bağlantısı geldiğinde “Yayından önce gez” bölümüne tema demosu (demo: theme) eklenebilir.',
  },

  // ─────────────────────── /tr/platform/urun-katalog/ ───────────────────────
  {
    path: '/tr/platform/urun-katalog/',
    eyebrow: 'Platform',
    navLabel: 'Ürün ve katalog',
    parent: platformParent,
    seo: {
      title: 'Ürün ve katalog yönetimi: varyant, kategori | ShopiLens',
      description:
        'Ürün, varyant ve kategorilerini tek yerden düzenle. Açıklaması, görseli veya SEO bilgisi eksik ürünleri yakala; kataloğunu eksiksiz satışa hazırla.',
    },
    h1: 'Eksik ürün bilgisiyle yayına çıkma.',
    intro:
      'Ürün, varyant ve kategorilerini tek yerden düzenle. Açıklaması, özelliği, görseli veya SEO bilgisi eksik ürünleri gör; kataloğunu eksiksiz biçimde satışa hazırla.',
    secondaryCta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    sections: [
      {
        type: 'split',
        title: 'Eksik bilgileri bul',
        body: 'ShopiLens’te katalog yönetimi, yüzlerce ürün arasında hangisinin eksik kaldığını tek tek aramadan görmeni sağlar. İçe aktardığın grupta hangi ürünlerin açıklama, özellik, görsel, kategori veya SEO bilgisine ihtiyaç duyduğu açıkça görünür; böylece yalnızca tamamlanması gereken kayıtlara odaklanırsın.',
        bullets: [
          'Açıklaması eksik ürünler',
          'Özelliği eksik ürünler',
          'Görseli eksik ürünler',
          'Kategorisi atanmamış ürünler',
          'SEO bilgisi eksik ürünler',
        ],
      },
      {
        type: 'table',
        title: 'Örnek: yün paltonun eksikleri nasıl görünür?',
        intro:
          'Kurgusal örnek mağazamız ATKI’de kahverengi yün palto (ATK-104) dosyadan aktarıldıktan sonra dolu ve eksik alanlarıyla tek tabloda görülür.',
        columns: ['Alan', 'Örnek durum', 'Yapılacak iş'],
        rows: [
          ['Ürün adı ve SKU', 'Kahverengi yün palto, ATK-104', 'Hazır'],
          ['Varyant ve fiyat', 'M beden, ₺3.250', 'Hazır'],
          ['Kategori', 'Atanmamış', 'Kategoriyi seç'],
          ['Açıklama', 'Eksik', 'Ürün açıklamasını yaz'],
          ['SEO bilgisi', 'Eksik', 'Başlık ve açıklamayı tamamla'],
        ],
        note: 'Örnek kayıt. Alan adları anlatım içindir; panelde görünen adlar farklı olabilir.',
      },
      {
        type: 'steps',
        title: 'Kataloğunu tamamlama adımları',
        intro: 'Bir ürün grubunu eksik bilgi bırakmadan şu sırayla satışa hazırlarsın.',
        items: [
          {
            title: 'Ürünlerini aktar ve düzenle',
            body: 'Ürünlerini CSV veya XLSX dosyandan önizleyerek içe al. Ürün, varyant ve kategorilerini düzenle.',
          },
          {
            title: 'Eksikleri gör',
            body: 'Açıklama, özellik, görsel, kategori ve SEO bilgisi eksik ürünleri tek bakışta ayır.',
          },
          {
            title: 'Önerilen değişiklikleri kontrol et',
            body: 'Önerilen değişiklikleri uygulamadan önce incele. Yayına alınabilecek ürünler ile tamamlanması gereken alanları netleştir.',
          },
          {
            title: 'Hazır ürünleri yayına al',
            body: 'Bilgileri tamamlanan ürünleri yayına al; eksik kalan ürünler pasifte dururken üzerinde çalışmaya devam et.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Katalogda yaptıkların',
        included: [
          'Ürün, varyant ve kategori düzenleme',
          'Eksik açıklama, özellik, görsel, kategori ve SEO bilgisi olan ürünleri görme',
          'Önerilen değişiklikleri uygulamadan önce inceleme',
          'Yayına alınabilecek ürünler ile tamamlanması gereken alanları ayırma',
        ],
        limitsTitle: 'Sınırlar ve bağımlılıklar',
        limits: [
          'ShopiLens eksik alanı gösterir; ürün bilgisinin doğruluğunu sen kontrol edersin.',
          'Dosyadan aktarılan yeni ürünler pasif eklenir; yayına alma ayrı bir adımdır.',
          'Bir pazaryerine ürün gönderimi bağlantının desteklediği işlemlere bağlıdır; kapsamı sağlayıcı sayfasından kontrol et.',
        ],
      },
      {
        type: 'links',
        title: 'Kataloğunla ilgili diğer işler',
        intro: 'Kataloğunu satışa hazırlarken şu sayfalar da işine yarar.',
        items: [
          { label: 'Excel ile toplu ürün aktarımı', href: '/tr/platform/urun-aktarimi/', description: 'Dosyanı önizle, sütunları eşleştir' },
          { label: 'Ürün SEO alanlarını tamamla', href: '/tr/platform/seo/', description: 'Başlık, açıklama ve tema SEO denetimi' },
          { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Stok kaydını kontrol et' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’te varyantlı ürünleri yönetebilir miyim?',
        a: 'Evet. ShopiLens’te ürün, varyant ve kategorilerini düzenlersin. Örnek ürünümüz kahverengi yün paltonun M bedeni bir varyant olarak yönetilir.',
      },
      {
        q: 'Açıklaması veya görseli eksik ürünleri tek tek aramadan bulabilir miyim?',
        a: 'Evet. ShopiLens, açıklama, özellik, görsel, kategori ve SEO bilgisi eksik ürünleri ayrı gösterir. İçe aktardığın grupta hangi ürünlerin tamamlanması gerektiğini doğrudan görürsün.',
      },
      {
        q: 'Hangi ürünlerin yayına hazır olduğunu nasıl anlarım?',
        a: 'ShopiLens’te önerilen değişiklikleri incelediğinde yayına alınabilecek ürünler ile tamamlanması gereken alanlar ayrılır. Böylece eksik ürünlerle vitrine çıkmazsın.',
      },
      {
        q: 'Aktarım sırasında dosyamdaki yeni kategori ve özellikler kendiliğinden oluşur mu?',
        a: 'Yeni kategori ve özellikler oluşabilir, ancak kontrol sende kalır. Dosya aktarımını onaylamadan önce yeni oluşacak kategori ve özellikleri gözden geçirirsin.',
      },
    ],
    closingTitle: 'Kendi kataloğunla görelim.',
    related: [
      { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Ürünlerini dosyadan içe al' },
      { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Ürün başlık ve açıklamalarını düzenle' },
      { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Siparişi ve stok kaydını takip et' },
      { label: 'Pazaryeri entegrasyonları', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Kanal bağlantılarının kapsamı' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: varyant seçenek türleri ve sınırları (ürün başına varyant sayısı, seçenek türleri).',
      'Ürün ekibi: “önerilen değişiklikler”in kaynağı (kural tabanlı mı, yapay zekâ destekli mi) ve hangi alanları kapsadığı; teyit gelene kadar genel anlatıldı.',
      'Ürün ekibi: eksik alan görünümünün panelde tam adı, filtreleri ve toplu düzenleme olup olmadığı.',
      'Ürün ekibi: varyantın kendi SKU, fiyat ve stok bilgisini taşıyıp taşımadığı (teyit gelene kadar yazılmadı).',
      'Tasarım/ürün: eksik alanları olan örnek ürün ve düzeltilmiş kayıt ekran görüntüsü.',
    ],
    editorNote: 'Örnek tablo kurgusaldır; panel alan adları geldiğinde satırlar gerçek adlarla güncellenmeli.',
  },

  // ─────────────────────── /tr/platform/urun-aktarimi/ ───────────────────────
  {
    path: '/tr/platform/urun-aktarimi/',
    eyebrow: 'Platform',
    navLabel: 'Excel ve CSV ile aktarım',
    parent: platformParent,
    seo: {
      title: 'Excel ile toplu ürün yükleme (CSV, XLSX) | ShopiLens',
      description:
        'Excel ve CSV ürün dosyanı mağazana yazmadan önce önizle. Yeni ürünleri, güncellenecek SKU’ları ve hatalı satırları gör; yeni ürünler pasif eklenir.',
    },
    h1: 'Excel’den ürün aktarırken canlı mağazanı riske atma.',
    intro:
      'CSV veya XLSX dosyanı mağazana yazmadan önce önizle. Yeni ürünleri, güncellenecek mevcut SKU’ları ve hatalı satırları tek ekranda gör; kontrol sende kalsın.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'split',
        title: 'Dosyan mağazana yazılmadan önce ne görürsün?',
        body: 'ShopiLens’te Excel ile toplu ürün yükleme körlemesine yapılmaz; CSV veya XLSX dosyandaki satırlar mağazana yazılmadan önce önizlenir. Önizleme ekranı satırları üç net gruba ayırır.',
        bullets: [
          'Eklenecek yeni ürünler: pasif olarak içeri alınacak kayıtlar',
          'Güncellenecek mevcut SKU’lar: mevcut ürünlerde etkilenecek satırlar',
          'Düzeltilmesi gereken hatalı satırlar: doğrulama hatası veren kayıtlar',
        ],
      },
      {
        type: 'table',
        title: 'Örnek: ATKI kış koleksiyonu dosyası',
        intro:
          'Kurgusal örnek mağazamız ATKI, kış koleksiyonunu bir XLSX dosyasıyla yüklüyor. Önizlemede üç satır üç farklı durumda net biçimde ayrılır.',
        columns: ['Satır', 'Önizlemedeki durum', 'Sonraki adım'],
        rows: [
          ['Kahverengi yün palto (ATK-104)', 'Mevcut SKU: stok 18’den 23’e güncellenecek', 'Değişikliği incele ve onayla'],
          ['Mağazada olmayan bir SKU', 'Yeni ürün', 'Pasif olarak eklenir'],
          ['Fiyatı boş bir satır', 'Hatalı satır: fiyat eksik', 'Doğrulama hatasını gider'],
        ],
        note: 'Örnek veri. Aynı dosyayı aşağıdaki etkileşimli önizlemede deneyebilirsin.',
      },
      {
        type: 'steps',
        title: 'Excel’den ürün aktarma adımları',
        intro: 'Bir ürün dosyasını canlı vitrinini bozmadan şu sırayla içe alırsın.',
        items: [
          {
            title: 'Dosyanı yükle',
            body: 'CSV veya XLSX dosyanı seç. Mağazaya yazılmadan önce önizleme açılır.',
          },
          {
            title: 'Sütunları eşleştir',
            body: 'Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara bağla. Yeni oluşacak kategori ve özellikleri gözden geçir.',
          },
          {
            title: 'Önizlemeyi incele',
            body: 'Yeni ürünlere, güncellenecek mevcut SKU’lara ve hatalı satırlara ayrı ayrı bak.',
          },
          {
            title: 'Hataları gider ve aktar',
            body: 'Doğrulama hatalarını düzelt. Yeni ürünler mağazana pasif olarak eklenir.',
          },
          {
            title: 'Hazır ürünleri yayına al',
            body: 'Katalogda eksik alanları tamamladıktan sonra uygun ürünleri yayına al.',
          },
        ],
      },
      { type: 'demo', demo: 'import' },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Aktarımın kapsamı',
        included: [
          'Desteklenen dosya türleri: CSV ve XLSX',
          'Mağazaya yazmadan önce önizleme: yeni ürünler, mevcut SKU’lar, hatalı satırlar',
          'Sütunları ürün adı, SKU, fiyat ve stok gibi alanlara eşleştirme',
          'Yeni oluşacak kategori ve özellikleri gözden geçirme',
          'Doğrulama hatalarını giderme',
        ],
        limitsTitle: 'Sınırlar ve bağımlılıklar',
        limits: [
          'Yeni ürünler pasif eklenir; yayına alma ayrı bir adımdır.',
          'Mevcut SKU’lar önizlemede güncellenecek kayıt olarak gösterilir; onaylamadan önce bu satırları incele.',
          'Açıklama, görsel veya SEO bilgisi dosyanda yoksa bu alanları aktarımdan sonra katalogda tamamlarsın.',
          'Başka bir platformdan taşınıyorsan dosyanın kapsamını geçiş görüşmesinde birlikte ele alırız.',
        ],
      },
      {
        type: 'links',
        title: 'Aktarımdan sonra',
        intro: 'Aktarım bittiğinde yeni ürünlerin pasiftir; sıradaki iş eksikleri tamamlayıp uygun ürünleri yayına almaktır.',
        items: [
          { label: 'Eksik ürün bilgilerini tamamla', href: '/tr/platform/urun-katalog/', description: 'Açıklama, özellik, görsel ve kategori' },
          { label: 'Mağazanı başka platformdan taşı', href: '/tr/magaza-tasima/', description: 'Ürün dosyası, kanallar ve korunacak kayıtlar' },
          { label: 'Başlangıç rehberi', href: '/tr/kaynaklar/baslangic/', description: 'İlk mağazan için adımlar' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’e ürünleri hangi dosya türleriyle aktarabilirim?',
        a: 'ShopiLens’e ürünlerini CSV veya XLSX dosyasıyla aktarırsın. Dosyanı önizler, alanları eşleştirir ve onayından sonra içeri alırsın.',
      },
      {
        q: 'Excel dosyamın sütun adları ShopiLens ile birebir aynı değilse ne olur?',
        a: 'Sütun adlarının birebir aynı olması gerekmez. Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara aktarımı onaylamadan önce kendin eşleştirirsin.',
      },
      {
        q: 'Toplu yükleme mevcut ürünlerimin fiyatını veya stokunu yanlışlıkla ezer mi?',
        a: 'Dosyan mağazana yazılmadan önce önizleme açılır. Yeni ürünler, güncellenecek mevcut SKU’lar ve hatalı satırlar ayrı gösterilir; hangi kayıtların değişeceğini görüp onaylarsın.',
      },
      {
        q: 'Aktardığım yeni ürünler eksik haliyle hemen satışa açılır mı?',
        a: 'Hayır. Dosyadan aktarılan yeni ürünler pasif olarak eklenir. Eksik açıklama, görsel veya kategori bilgilerini katalogda tamamladıktan sonra yayına alırsın.',
      },
      {
        q: 'Dosyamdaki hatalı satırlar aktarımda nasıl yakalanır?',
        a: 'Doğrulama hatası veren satırlar önizlemede ayrı gösterilir. Hatalı satırları giderip aktarımı o şekilde tamamlarsın.',
      },
    ],
    closingTitle: 'Kendi ürün dosyanla görelim.',
    related: [
      { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Eksik alanları bul ve tamamla' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Başka bir platformdan geçiş' },
      { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Stok kaydını kontrol et' },
      { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Ürünlerini kendi vitrininde sun' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: DOC-IMPORT aktarım rehberi bağlantısı (gelene kadar ikinci eylem başlangıç rehberine gidiyor).',
      'Ürün ekibi: anonim örnek ürün dosyası (links.sampleImportFile); gelince “Örnek dosyayı indir” eylemi eklenecek.',
      'Ürün ekibi: dosya boyutu ve satır sınırı; zorunlu sütunlar; CSV ayırıcı ve karakter kodlaması gereksinimleri.',
      'Ürün ekibi: mevcut kayıtların SKU üzerinden eşlendiğinin, hatalı satırların düzeltilmeden aktarılıp aktarılmadığının, onaydan önce mağazaya hiçbir şey yazılmadığının ve hata düzeltmenin dosyada mı ekranda mı yapıldığının teyidi (teyit gelene kadar bu ifadeler metinden çıkarıldı).',
      'Ürün ekibi: varyantların, görsel adreslerinin ve kategori hiyerarşisinin dosyada nasıl temsil edildiği.',
    ],
    editorNote:
      'Örnek tabloda demo verisindeki diğer iki satır ürün adı verilmeden anlatıldı (kılavuz §1: örnek ürün yalnız ATK-104). Demo bileşeni src/data/sample.ts verisini okur.',
  },

  // ───────────────────────── /tr/platform/raporlar/ ─────────────────────────
  {
    path: '/tr/platform/raporlar/',
    eyebrow: 'Platform',
    navLabel: 'Satış raporları',
    parent: platformParent,
    seo: {
      title: 'E-ticaret satış raporları ve finans özeti | ShopiLens',
      description:
        'Dönemin satış ve finans özetlerini ShopiLens panelinden incele, yakından bakman gereken siparişleri seç. Kendi analizin için kayıtları dışa aktar.',
    },
    h1: 'Satış ve finans özetini net biçimde gör.',
    intro:
      'Karmaşık ekranlarda kaybolmadan dönemin satış ve finans özetini incele. Derinlemesine çalışmak istediğinde sipariş kayıtlarını dışa aktar.',
    secondaryCta: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
    sections: [
      {
        type: 'split',
        title: 'Dönemi incele',
        body: 'ShopiLens’te satış raporları, dönemin genel tablosunu görmeni ve yakından incelemek istediğin siparişleri net biçimde seçmeni sağlar. Satış ve finans özetlerine bakarak hangi kayıtlara odaklanman gerektiğine karar verirsin.',
        bullets: [
          'Satış özeti: dönemin satışlarına genel bakış',
          'Finans özeti: dönemin finans özeti',
          'Sipariş kayıtları: kendi çalışma dosyana aktarılabilen ayrıntı',
        ],
      },
      {
        type: 'split',
        title: 'Siparişlerle çalış',
        body: 'Özetin yetmediği yerde sipariş kayıtlarını dışa aktarırsın. Dışa aktardığın kayıtlarla ekibinin veya mali müşavirinin kullandığı raporlama dosyasında çalışmaya devam edersin. Kurgusal örnek mağazamız ATKI’de ekip dönemin satış özetine bakar, kahverengi yün paltonun (ATK-104) satıldığı #1048 numaralı ₺3.250’lik sipariş gibi kayıtları dışa aktarır ve kendi tablosunda inceler. Rakam ve sipariş numarası örnektir.',
        link: { label: 'Bir siparişin ayrıntısını gör', href: '/tr/platform/siparis-stok/' },
        tone: 'dark',
      },
      {
        type: 'steps',
        title: 'Satış raporuyla çalışma adımları',
        intro: 'Bir dönemin satış ve finans durumunu şu sırayla incelersin.',
        items: [
          {
            title: 'Satış özetini aç',
            body: 'Dönemin satış özetine bakarak genel gidişatı gör.',
          },
          {
            title: 'Finans özetiyle karşılaştır',
            body: 'Aynı dönemin finans özetini inceleyip fark yaratan kayıtları belirle.',
          },
          {
            title: 'İncelenecek siparişleri seç',
            body: 'Özetten yola çıkarak ayrıntısına bakmak istediğin siparişleri ayır.',
          },
          {
            title: 'Kayıtları dışa aktar',
            body: 'Sipariş kayıtlarını dışa aktar ve ekibinin raporlama dosyasında çalışmaya devam et.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Raporların kapsamı',
        included: [
          'Satış özetlerini inceleme',
          'Finans özetlerini inceleme',
          'Sipariş kayıtlarını dışa aktarma',
          'Siparişin geldiği kanalı sipariş kaydında görme',
        ],
        limitsTitle: 'Sınırlar ve bağımlılıklar',
        limits: [
          'Bir kanalda kullanılabilen işlemler bağlantıya göre değişir; kapsamı sağlayıcı sayfasından kontrol et.',
          'Bu sayfa muhasebe veya vergi danışmanlığı değildir; mali işlemlerin için mali müşavirine danış.',
          'Kendi hesaplamaların ve özel kırılımların için dışa aktardığın kayıtları kullanırsın.',
          'Rapor alanlarını, tarih kapsamını ve dışa aktarma dosyasının biçimini bu sayfada belirtmiyoruz; demo görüşmesinde sor.',
        ],
      },
      {
        type: 'links',
        title: 'Raporları kendi sorularınla gör',
        intro: 'Raporların ekibine yetip yetmeyeceğini anlamanın yolu, kendi sorularını demo görüşmesine getirmektir.',
        items: [
          { label: 'Raporları demoda gör', href: '/tr/demo/', description: 'Satış ve finans özetlerini birlikte inceleyelim' },
          { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Raporun dayandığı sipariş kayıtları' },
          { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Kanal bağlantılarının işlem kapsamı' },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’te hangi raporlar var?',
        a: 'ShopiLens’te satış ve finans özetlerini incelersin. Özetin ötesinde kendi kırılımlarınla çalışmak istediğinde sipariş kayıtlarını dışa aktarırsın.',
      },
      {
        q: 'Sipariş verilerimi kendi raporlama dosyama alabilir miyim?',
        a: 'Evet. Sipariş kayıtlarını dışa aktarıp ekibinin veya mali müşavirinin kullandığı raporlama dosyasında çalışmaya devam edersin.',
      },
      {
        q: 'Belirli bir dönemin satışlarını nasıl incelerim?',
        a: 'Satış ve finans özetlerine bakarak incelemek istediğin dönemin siparişlerini belirlersin. Tarih kapsamını ve rapor alanlarını demo görüşmesinde birlikte inceleyebiliriz.',
      },
      {
        q: 'Rapor ekranlarını karar vermeden önce görebilir miyim?',
        a: 'Evet. Demo talep et; ShopiLens satış ve finans özetlerini demo görüşmesinde kendi sorularınla birlikte inceleyelim.',
      },
    ],
    closingTitle: 'Raporları kendi satışlarınla görelim.',
    related: [
      { label: 'Sipariş ve stok', href: '/tr/platform/siparis-stok/', description: 'Siparişin hangi aşamada olduğunu gör' },
      { label: 'Pazaryeri entegrasyonları', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Kanal bağlantılarının kapsamı' },
      { label: 'E-fatura entegrasyonları', href: '/tr/entegrasyonlar/e-fatura/', description: 'Fatura bağlantılarında bakılacak bilgiler' },
      { label: 'Platform', href: '/tr/platform/', description: 'Tüm platform özellikleri' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: gerçek rapordan alan adları (ciro, sipariş adedi, iptal ve iade gibi hangi metrikler var) ve tarih aralığı seçenekleri.',
      'Ürün ekibi: dışa aktarma dosya biçimi (CSV, XLSX) ve dışa aktarılan sütunlar.',
      'Ürün ekibi: kanal, ürün veya kategori bazında kırılım ve filtre olup olmadığı; finans özetinin içeriği (komisyon, kargo, iade kalemleri).',
      'Ürün ekibi: pazaryeri siparişlerinin özetlere dahil olup olmadığının bağlantı bazında teyidi.',
      'Tasarım/ürün: gerçek rapor ekranından anonim görsel.',
    ],
    editorNote:
      'Rapor türü, metrik adı ve dosya biçimi bilinçli olarak yazılmadı (kılavuz §2). sample.ts içindeki dönem rakamları (128 sipariş vb.) rapor alanı vaadi sayılacağı için metne alınmadı.',
  },

  // ─────────────────────────── /tr/platform/seo/ ───────────────────────────
  {
    path: '/tr/platform/seo/',
    eyebrow: 'Platform',
    navLabel: 'SEO ve ölçümleme',
    parent: platformParent,
    seo: {
      title: 'E-ticaret SEO araçları ve tema denetimi | ShopiLens',
      description:
        'Site haritası, canonical ve yapısal veriyi ShopiLens yönetir. Tema SEO denetimi eksik alt metin ve başlık sırasını yakalar; düzeltmeyi önizle.',
    },
    h1: 'Eksik alt metinle, bozuk başlık yapısıyla yayına çıkma.',
    intro:
      'Teknik SEO temelini platform yönetir, içerik kontrolü sende kalır. Ürün başlık ve açıklamalarını tamamla, tema SEO denetimiyle sayfa eksiklerini yayından önce yakala.',
    secondaryCta: { label: 'Tema SEO denetimini incele', href: '/tr/temalar/ozel-tema/' },
    sections: [
      {
        type: 'table',
        title: 'E-ticaret SEO’sunda hangi iş kimde?',
        intro:
          'ShopiLens’te e-ticaret SEO sorumluluğu üçe ayrılır: teknik alanları platform yönetir, ürün içeriğini sen yazarsın, tema eksiklerini denetim yakalar.',
        columns: ['İş', 'Kim yönetir', 'Senin payın'],
        rows: [
          ['Site haritası', 'Platform', 'Yönetimi platformda'],
          ['Canonical adresleri', 'Platform', 'Yönetimi platformda'],
          ['Yapısal veri', 'Platform', 'Yönetimi platformda'],
          ['Ürün başlık ve açıklamaları', 'Sen', 'Her ürün için yaz ve gözden geçir'],
          ['Başlık sırası, alternatif metin, bağlantı adları', 'Tema SEO denetimi gösterir', 'Düzelt ve önizlemede kontrol et'],
          ['Ölçüm kurulumu', 'Google Tag Manager desteği', 'Ölçüm planını sen belirlersin'],
        ],
      },
      {
        type: 'split',
        title: 'Platformun hazırladığı alanlar',
        body: 'ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir; teknik temel için ekstra eklenti aramazsın. Google Tag Manager desteği ölçüm kurulumuna temel sağlar. Sana kalan iş içeriğe odaklanmaktır: her ürünün başlığını ve açıklamasını ürünü doğru anlatacak biçimde tamamlarsın.',
        link: { label: 'Ürün başlık ve açıklamalarını düzenle', href: '/tr/platform/urun-katalog/' },
      },
      {
        type: 'split',
        title: 'Temanın kontrolü',
        body: 'Tema SEO denetimi, sayfanı yayına almadan önce başlık sırası, görsel alternatif metni ve bağlantı adları gibi eksikleri gösterir. Düzeltmenin sonucunu önizlemede kontrol edersin. Örnek: kurgusal mağazamız ATKI’de kahverengi yün paltonun (ATK-104) fotoğrafında alternatif metin yoksa denetim bunu eksik olarak işaretler. Metin “Kahverengi kemerli yün palto” olarak eklenir ve sonuç önizlemede doğrulanır.',
        tone: 'dark',
      },
      { type: 'demo', demo: 'seo' },
      {
        type: 'steps',
        title: 'Mağazanı arama için hazırlama adımları',
        intro: 'Ürün ve tema sayfalarını aramaya şu sırayla hazırlarsın.',
        items: [
          {
            title: 'Ürün başlık ve açıklamalarını tamamla',
            body: 'SEO bilgisi eksik ürünleri katalogda tek bakışta gör ve alanları doldur.',
          },
          {
            title: 'Tema SEO denetiminin gösterdiği eksiklere bak',
            body: 'Denetim başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri çıkarır.',
          },
          {
            title: 'Düzelt ve önizlemede doğrula',
            body: 'Eksikleri gider; düzeltmenin sayfadaki sonucunu yayından önce önizlemede kontrol et.',
          },
          {
            title: 'Ölçüm planını kur',
            body: 'ShopiLens’te Google Tag Manager desteği vardır; ölçüm kurulumunu bunun üzerine planla.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'SEO ve ölçümlemenin kapsamı',
        included: [
          'Ürün başlık ve açıklamalarını düzenleme',
          'Platformun yönettiği alanlar: site haritası, canonical adresleri, yapısal veri',
          'Google Tag Manager desteği',
          'Tema SEO denetimi: başlık sırası, alternatif metin, bağlantı adları',
          'Düzeltmeyi önizlemede kontrol etme',
        ],
        limitsTitle: 'Sınırlar ve bağımlılıklar',
        limits: [
          'Arama sırası garantisi verilmez; sıralama içeriğine, rekabete ve arama motorunun kararına bağlıdır.',
          'Denetim eksikleri gösterir; metni yazmak ve düzeltmeyi yapmak sana veya temanı geliştiren ajansa kalır.',
          'Google Tag Manager’daki etiketleri ve ölçüm planını sen yönetirsin.',
          'Özel tema değişikliklerinde yayınlama ayrı bir onay ve yetki gerektirir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Site haritası, canonical ve yapısal veri için ayrı ayar yapmam gerekir mi?',
        a: 'Hayır. ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Sen ürün başlıklarını ve açıklamalarını tamamlamaya odaklanırsın.',
      },
      {
        q: 'ShopiLens tema SEO denetimi hangi eksikleri yakalar?',
        a: 'Tema SEO denetimi başlık sırası, görsel alternatif metinleri ve bağlantı adları gibi eksikleri gösterir. Düzeltmeyi yaptıktan sonra sonucu önizlemede kontrol edersin.',
      },
      {
        q: 'ShopiLens’te Google Tag Manager kullanabilir miyim?',
        a: 'Evet. ShopiLens’te Google Tag Manager desteği vardır; ölçüm planını ve etiketlerini bunun üzerine kurarsın.',
      },
      {
        q: 'ShopiLens Google’da üst sıralara çıkmayı garanti eder mi?',
        a: 'Hayır. Hiçbir altyapı arama sırası garantisi veremez. ShopiLens teknik temeli yönetir ve tema SEO denetimiyle eksikleri gösterir; sıralama içeriğine, rekabete ve arama motorunun kararına bağlıdır.',
      },
    ],
    closingTitle: 'Kendi ürün sayfalarınla görelim.',
    related: [
      { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'SEO bilgisi eksik ürünleri bul' },
      { label: 'Özel tema geliştirme', href: '/tr/temalar/ozel-tema/', description: 'Tema SEO denetimi ve önizleme' },
      { label: 'E-ticaret sitesi kurma', href: '/tr/platform/e-ticaret-sitesi/', description: 'Vitrinini temayla oluştur' },
      { label: 'Geliştirici dokümantasyonu', href: 'https://dev.shopilens.com/tr/', description: 'Tema motoru, MCP ve CLI' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: DOC-SEO rehber bağlantısı (gelene kadar ikinci eylem özel tema sayfasına gidiyor).',
      'Ürün ekibi: desteklenen yapısal veri (şema) türleri; teyit gelene kadar “Hangi yapısal veri türleri ekleniyor?” SSS’si yayınlanmadı.',
      'Ürün ekibi: hazır ölçüm entegrasyonları (ör. GA4) ve Google Tag Manager kapsayıcısının panelde nasıl bağlandığı; satıcının kendi kapsayıcısını bağlayıp bağlayamadığı (teyit gelene kadar “kapsayıcını bağla” ifadesi çıkarıldı).',
      'Ürün ekibi: tema SEO denetiminin nerede ve nasıl çalıştırıldığı (panel, CLI veya MCP), yayından önce çalışıp çalışmadığı ve kontrol ettiği kuralların tam listesi; hazır temalarda da kullanılabilir olup olmadığı.',
      'Ürün ekibi: ürün URL’si, yönlendirme ve robots ayarlarının satıcı tarafından düzenlenip düzenlenemediği.',
      'Tasarım/ürün: örnek denetim çıktısı ve düzeltme ekran görüntüsü.',
    ],
    editorNote: 'Arama sırası garantisi verilmez. Alternatif metin örneği sample.ts içindeki coat.imageAlt değeridir.',
  },
];

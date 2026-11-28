import type { PageContent } from './schema';

const platformParent = { label: 'Platform', href: '/tr/platform/' };

export const pages: PageContent[] = [
  // ───────────────────────── /tr/platform/ ─────────────────────────
  {
    path: '/tr/platform/',
    eyebrow: 'Platform',
    navLabel: 'Platform',
    seo: {
      title: 'E-ticaret yazılımı: mağaza, sipariş, stok | ShopiLens',
      description:
        'Mağazanı bir temayla aç, ürünlerini içe aktar, satış kanallarını bağla. Siparişini, stokunu ve satış raporlarını ShopiLens panelinden takip et.',
    },
    h1: 'Mağazanı kur, satışlarını yönet.',
    intro:
      'Mağazanı bir temayla aç. Ürünlerini içe aktar, satış kanallarını bağla ve gelen siparişleri takip et.',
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
            body: 'Hazır bir temayla vitrinini aç. Ana sayfanı bölüm ve bloklarla düzenle, yayından önce gerçek ürünlerinle önizle.',
            link: { label: 'E-ticaret sitesi kurmayı incele', href: '/tr/platform/e-ticaret-sitesi/' },
          },
          {
            title: 'Ürün ve katalog',
            body: 'Ürün, varyant ve kategorilerini düzenle. Açıklaması, özelliği, görseli veya SEO bilgisi eksik ürünleri gör.',
            link: { label: 'Ürün ve katalog yönetimini incele', href: '/tr/platform/urun-katalog/' },
          },
          {
            title: 'Excel ve CSV ile aktarım',
            body: 'CSV veya XLSX dosyanı önizle, sütunları eşleştir. Yeni ürünler pasif eklenir; yayına alma ayrı adımdır.',
            link: { label: 'Excel ile ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
          },
          {
            title: 'Sipariş ve stok',
            body: 'Siparişi aç, ürünlerini ve stok durumunu gör, iç not ekle. Fatura ve gönderi adımlarını siparişte takip et.',
            link: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
          },
          {
            title: 'Satış raporları',
            body: 'Satış ve finans özetlerini incele. Ayrıntılı çalışma için sipariş kayıtlarını dışa aktar.',
            link: { label: 'Satış raporlarını incele', href: '/tr/platform/raporlar/' },
          },
          {
            title: 'SEO ve ölçümleme',
            body: 'Ürün başlık ve açıklamalarını tamamla. Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
            link: { label: 'SEO ve ölçümleme araçlarını incele', href: '/tr/platform/seo/' },
          },
        ],
      },
      {
        type: 'split',
        title: 'İlk mağazanı kur',
        body: 'İlk kez mağaza açıyorsan temadan başla. Hazır temaları gez. Ürünlerini ve koleksiyonlarını yerleştirerek vitrininin müşteriye nasıl görüneceğini incele.',
        link: { label: 'Hazır temaları gez', href: '/tr/temalar/' },
      },
      {
        type: 'split',
        title: 'Zaten satış yapıyorsan',
        body: 'Hâlihazırda satış yapıyorsan bağlantılardan başla. Önce kullandığın pazaryeri, kargo ve fatura hizmetlerini kontrol et. Ardından ürün dosyanın aktarım kapsamına bak.',
        bullets: [
          'Entegrasyon dizininde sağlayıcını ara; desteklenen işlemleri ve aktarım yönünü sağlayıcı sayfasında gör.',
          'Ürün dosyanı önizleyerek hangi satırların ekleneceğini, güncelleneceğini veya düzeltilmesi gerektiğini incele.',
          'Geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları birlikte ele alalım.',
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
            body: 'Kış koleksiyonu bir XLSX dosyasından önizlenir. ATK-104 mevcut bir SKU olduğu için güncellenecek satırlar arasında görünür.',
          },
          {
            title: 'Sipariş',
            body: '#1048 numaralı örnek sipariş açılır. Siparişin geldiği kanal, içindeki ürün ve paltonun stok durumu aynı kayıtta görülür.',
          },
          {
            title: 'Rapor',
            body: 'Dönemin satış özeti incelenir. Ayrıntılı çalışma gerekiyorsa sipariş kayıtları dışa aktarılır.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Platformda yaptıkların',
        included: [
          'Hazır temayla mağaza kurma ve gerçek ürünlerle önizleme',
          'Ürün, varyant ve kategori düzenleme',
          'CSV ve XLSX dosyasından önizlemeli ürün aktarımı',
          'Sipariş, stok kaydı ve iç not takibi',
          'Satış ve finans özetleri, sipariş kayıtlarını dışa aktarma',
          'Pazaryeri, kargo, e-fatura ve ödeme kategorilerinde bağlantılar',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Bir kanalda veya pakette kullanılabilen işlemler bağlantıya göre değişir; kapsamı sağlayıcı sayfasından kontrol et.',
          'Dosyadan aktarılan yeni ürünler pasif eklenir; yayına almak ayrı bir adımdır.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens ile neler yapabilirim?',
        a: 'ShopiLens ile kendi e-ticaret siteni bir temayla açar, ürünlerini CSV veya XLSX dosyasından aktarır, pazaryeri, kargo, e-fatura ve ödeme hizmetlerini bağlarsın. Siparişlerini, stoklarını, satış ve finans özetlerini ShopiLens üzerinden izlersin.',
      },
      {
        q: 'Zaten pazaryerinde satış yapıyorum. Nereden başlamalıyım?',
        a: 'Önce kullandığın pazaryeri, kargo ve fatura hizmetlerini ShopiLens entegrasyon dizininde kontrol et. Ardından ürün dosyanı önizleyerek aktarım kapsamına bak.',
      },
      {
        q: 'İlk kez mağaza açıyorum. Ne yapmam gerekiyor?',
        a: 'ShopiLens’te hazır temaları gez ve birini seç. Ürünlerini ve koleksiyonlarını yerleştirerek vitrininin müşteriye nasıl görüneceğini önizle.',
      },
      {
        q: 'ShopiLens’in fiyatı nedir?',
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
      'Onaylı iki bölüm (“İlk mağazanı kur”, “Zaten satış yapıyorsan”) cümleleriyle korundu. Tema önizlemesi ve örnek sipariş görselleri tasarımdan beklenir.',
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
        'Kendi e-ticaret siteni kur: bir tema seç, koleksiyonlarını yerleştir, mağazanı gerçek ürünlerinle önizle. Ziyaretçin mağazana geldiğinde markanı görsün.',
    },
    h1: 'Kendi markanla satışa başla.',
    intro:
      'Ürününü, fotoğrafını ve koleksiyonunu kendi vitrinin içinde sun. Ziyaretçin mağazana geldiğinde markanı görsün.',
    secondaryCta: { label: 'Temaları keşfet', href: '/tr/temalar/' },
    sections: [
      {
        type: 'split',
        title: 'Vitrinini oluştur',
        body: 'ShopiLens’te e-ticaret sitesi kurma işi bir tema seçmekle başlar. Yerleşik bir temayla başla. Bölüm ve bloklarla ana sayfanın içeriğini mağazana göre düzenle. Ürünlerin, fotoğrafların ve koleksiyonların kendi vitrininde durur.',
        bullets: [
          'Tema: hazır temalardan birini seçersin.',
          'Ana sayfa: içeriği bölüm ve bloklarla düzenlersin.',
          'Ürünler: CSV veya XLSX dosyasından aktarırsın.',
        ],
        link: { label: 'E-ticaret temalarını keşfet', href: '/tr/temalar/' },
      },
      {
        type: 'split',
        title: 'Yayından önce gez',
        body: 'ShopiLens’te mağazanı yayından önce gerçek ürünlerinle gezersin. Ana sayfadan koleksiyona, oradan ürün sayfasına ilerle. Mağazanı gerçek ürünlerinle önizle. Kurgusal örnek mağazamız ATKI’de bu yol şöyle işler: ana sayfadan kış koleksiyonuna geçilir, oradan kahverengi yün paltonun (ATK-104, M beden, ₺3.250) ürün sayfası açılır. Fotoğrafın, fiyatın ve beden bilgisinin yerinde olup olmadığı yayından önce görülür.',
        tone: 'dark',
      },
      {
        type: 'steps',
        title: 'E-ticaret sitesi kurma adımları',
        intro: 'E-ticaret siteni ShopiLens’te şu sırayla yayına hazırlarsın.',
        items: [
          {
            title: 'Temanı seç',
            body: 'Hazır temaları gez ve mağazana uyanı seç.',
          },
          {
            title: 'Ana sayfanı düzenle',
            body: 'Bölüm ve blokları ekleyip sıralayarak ana sayfanın içeriğini belirle.',
          },
          {
            title: 'Ürünlerini ve koleksiyonlarını yerleştir',
            body: 'Ürünlerini Excel dosyandan aktar, koleksiyonlarını vitrine yerleştir. Dosyadan gelen yeni ürünler pasif eklenir.',
          },
          {
            title: 'Mağazanı önizle',
            body: 'Ana sayfa, koleksiyon ve ürün sayfası arasında gez; eksik gördüğün yeri düzelt.',
          },
          {
            title: 'Ürünlerini yayına al',
            body: 'Bilgileri tamamlanan ürünleri yayına al. Arama için başlık ve açıklamaları gözden geçir.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bu sayfadaki işin kapsamı',
        included: [
          'Hazır temayla mağaza kurma',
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
        q: 'Mağazamın ana sayfasını nasıl düzenlerim?',
        a: 'ShopiLens’te ana sayfanın içeriğini bölüm ve bloklarla mağazana göre düzenlersin. Daha fazlası gerekirse ajansın temana özel bir bölüm geliştirebilir.',
      },
      {
        q: 'Mağazamı yayına almadan önce görebilir miyim?',
        a: 'Evet. ShopiLens’te ana sayfadan koleksiyona, oradan ürün sayfasına ilerleyerek mağazanı gerçek ürünlerinle önizlersin.',
      },
      {
        q: 'Hazır tema bana yetmezse ne yaparım?',
        a: 'ShopiLens’te özel tema geliştirilebilir. Ajans veya geliştirici, MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde çalışır; değişiklik gerçek ürünlerle önizlenir ve yayınlama ayrı bir onay gerektirir.',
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
        'Ürün, varyant ve kategorilerini düzenle. Eksik açıklama, özellik, görsel ve SEO alanlarını bul; kataloğunu tamamlayıp ürünlerini satışa hazırla.',
    },
    h1: 'Kataloğunu satışa hazırla.',
    intro:
      'Ürün, varyant ve kategorilerini düzenle. Eksik açıklama, özellik ve görselleri belirleyerek kataloğunu tamamla.',
    secondaryCta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    sections: [
      {
        type: 'split',
        title: 'Eksik bilgileri bul',
        body: 'ShopiLens’te ürün katalog yönetimi, hangi ürünün neyinin eksik olduğunu görmekle başlar. İçe aktardığın grupta hangi ürünlerin kategori, açıklama veya SEO bilgisine ihtiyaç duyduğunu gör. Böylece tamamlanması gereken ürünlere odaklanırsın.',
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
          'Aşağıdaki kayıt, kurgusal örnek mağazamız ATKI’den alınmıştır. Kahverengi yün palto (ATK-104) dosyadan aktarıldıktan sonra bazı alanları dolu, bazıları eksik bir ürün olarak görünür.',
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
        intro: 'Bir ürün grubunu şu sırayla satışa hazırlarsın.',
        items: [
          {
            title: 'Ürünlerini aktar ve düzenle',
            body: 'Ürünlerini CSV veya XLSX dosyandan içe al. Ürün, varyant ve kategorilerini düzenle.',
          },
          {
            title: 'Eksikleri gör',
            body: 'Açıklama, özellik, görsel, kategori ve SEO bilgisi eksik ürünleri belirle.',
          },
          {
            title: 'Güncellemeyi kontrol et',
            body: 'Önerilen değişiklikleri incele. Yayına alınabilecek ürünleri ve tamamlanması gereken alanları ayır.',
          },
          {
            title: 'Hazır ürünleri yayına al',
            body: 'Bilgileri tamamlanan ürünleri yayına al; kalanlar üzerinde çalışmaya devam et.',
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
        intro: 'Katalog işi çoğu zaman bir dosya aktarımıyla başlar ve arama hazırlığıyla biter.',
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
        a: 'Evet. ShopiLens’te ürün, varyant ve kategorilerini düzenlersin. Örnek ürünümüz kahverengi yün paltonun M bedeni bir varyanttır.',
      },
      {
        q: 'Açıklaması veya görseli eksik ürünleri nasıl bulurum?',
        a: 'ShopiLens, eksik açıklama, özellik, görsel, kategori ve SEO bilgisi olan ürünleri gösterir. İçe aktardığın grupta hangi ürünlerin tamamlanması gerektiğini görür, kataloğunu buna göre tamamlarsın.',
      },
      {
        q: 'Hangi ürünlerin yayına hazır olduğunu nasıl anlarım?',
        a: 'ShopiLens’te önerilen değişiklikleri incelersin. Yayına alınabilecek ürünler ile tamamlanması gereken alanlar ayrılır.',
      },
      {
        q: 'Aktarım sırasında yeni kategori ve özellikler oluşur mu?',
        a: 'Oluşabilir. ShopiLens’te dosya aktarımını onaylamadan önce yeni oluşacak kategori ve özellikleri gözden geçirirsin.',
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
        'Ürünlerini Excel’den aktar: CSV veya XLSX dosyanı önizle, sütunları eşleştir. Yeni ürünleri, var olan SKU’ları ve hatalı satırları yazmadan önce gör.',
    },
    h1: 'Ürünlerin Excel’de mi? Oradan başla.',
    intro:
      'CSV veya XLSX dosyanı önizle. Yeni ürünleri, var olan SKU’ları ve hatalı satırları mağazana yazmadan önce incele.',
    secondaryCta: { label: 'Başlangıç rehberini oku', href: '/tr/kaynaklar/baslangic/' },
    sections: [
      {
        type: 'split',
        title: 'Dosyan mağazana yazılmadan önce ne görürsün?',
        body: 'ShopiLens’te Excel ile toplu ürün yükleme bir önizlemeyle başlar: CSV veya XLSX dosyandaki satırları mağazana yazılmadan önce görürsün. Önizleme, satırları üç gruba ayırır.',
        bullets: [
          'Eklenecek yeni ürünler',
          'Güncellenecek mevcut SKU’lar',
          'Düzeltilmesi gereken hatalı satırlar',
        ],
      },
      {
        type: 'table',
        title: 'Örnek: ATKI kış koleksiyonu dosyası',
        intro:
          'Kurgusal örnek mağazamız ATKI, kış koleksiyonunu bir XLSX dosyasıyla yüklüyor. Önizlemede üç satır üç farklı durumda görünür.',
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
        intro: 'Bir ürün dosyasını şu sırayla içe alırsın.',
        items: [
          {
            title: 'Dosyanı yükle',
            body: 'CSV veya XLSX dosyanı seç. Önce önizleme açılır.',
          },
          {
            title: 'Sütunları eşleştir',
            body: 'Dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara bağla. Yeni oluşacak kategori ve özellikleri gözden geçir.',
          },
          {
            title: 'Önizlemeyi incele',
            body: 'Yeni ürünlere, güncellenecek SKU’lara ve hatalı satırlara ayrı ayrı bak.',
          },
          {
            title: 'Onayla ve tamamla',
            body: 'Doğrulama hatalarını gider. Yeni ürünler pasif olarak eklenir.',
          },
          {
            title: 'Yayına al',
            body: 'Eksik alanları tamamladıktan sonra uygun ürünleri yayına al.',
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
        a: 'ShopiLens’e ürünlerini CSV veya XLSX dosyasıyla aktarırsın. Dosyanı önizler, alanları eşleştirir ve onayından sonra aktarırsın.',
      },
      {
        q: 'Dosyamdaki sütun adları farklıysa ne olur?',
        a: 'ShopiLens’te dosyandaki başlıkları ürün adı, SKU, fiyat ve stok gibi alanlara kendin eşleştirirsin. Eşleştirmeyi aktarımı onaylamadan önce yaparsın.',
      },
      {
        q: 'Aktarım var olan ürünlerimin üzerine yazar mı?',
        a: 'ShopiLens, dosyan mağazana yazılmadan önce yeni ürünleri, güncellenecek mevcut SKU’ları ve hatalı satırları önizlemede gösterir. Hangi kayıtların güncelleneceğini inceleyip onaylarsın.',
      },
      {
        q: 'Aktardığım ürünler hemen satışa açılır mı?',
        a: 'Hayır. ShopiLens’te dosyadan aktarılan yeni ürünler pasif olarak eklenir. Eksik alanları tamamladıktan sonra uygun ürünleri yayına alırsın.',
      },
      {
        q: 'Dosyamdaki hatalı satırlar ne olur?',
        a: 'ShopiLens, düzeltilmesi gereken hatalı satırları önizlemede gösterir. Doğrulama hatalarını giderip aktarımı tamamlarsın.',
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
        'Mağazanın satış ve finans özetlerini incele, incelemek istediğin dönemin siparişlerini belirle. Ayrıntılı analiz için sipariş kayıtlarını dışa aktar.',
    },
    h1: 'Satışlarının özetini gör.',
    intro: 'Satış ve finans özetlerini incele. Ayrıntılı çalışma için sipariş kayıtlarını dışa aktar.',
    secondaryCta: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
    sections: [
      {
        type: 'split',
        title: 'Dönemi incele',
        body: 'ShopiLens’te e-ticaret satış raporları iki işe yarar: dönemin özetini görmek ve ayrıntısına inmek istediğin siparişleri seçmek. Satış özetine bakarak incelemek istediğin siparişleri belirle. Finans özetini de inceleyerek hangi kayıtlara yakından bakman gerektiğine karar verirsin.',
        bullets: [
          'Satış özeti: dönemin satışlarına genel bakış',
          'Finans özeti: dönemin finans özeti',
          'Sipariş kayıtları: dışa aktarılabilen ayrıntı',
        ],
      },
      {
        type: 'split',
        title: 'Siparişlerle çalış',
        body: 'Özetin yetmediği yerde sipariş kayıtlarını dışa aktarırsın. Dışa aktardığın kayıtlarla ekibinin kullandığı raporlama dosyasında çalışmaya devam et. Kurgusal örnek mağazamız ATKI’de bu şöyle görünür: ekip dönemin satış özetine bakar, kahverengi yün paltonun (ATK-104) satıldığı #1048 numaralı ₺3.250’lik sipariş gibi kayıtları dışa aktarır ve kendi raporlama dosyasında inceler. Rakam ve sipariş numarası örnektir.',
        link: { label: 'Bir siparişin ayrıntısını gör', href: '/tr/platform/siparis-stok/' },
        tone: 'dark',
      },
      {
        type: 'steps',
        title: 'Satış raporuyla çalışma adımları',
        intro: 'Bir dönemi şu sırayla incelersin.',
        items: [
          {
            title: 'Satış özetini aç',
            body: 'Dönemin satış özetine bak.',
          },
          {
            title: 'Finans özetiyle karşılaştır',
            body: 'Aynı dönemin finans özetini incele.',
          },
          {
            title: 'İncelenecek siparişleri belirle',
            body: 'Özetten yola çıkarak yakından bakmak istediğin siparişleri seç.',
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
        intro: 'Raporların sana yetip yetmeyeceğini anlamanın yolu, kendi sorularını demo görüşmesine getirmektir.',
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
        a: 'ShopiLens’te satış ve finans özetlerini incelersin. Ayrıntılı çalışma için sipariş kayıtlarını dışa aktarırsın.',
      },
      {
        q: 'Siparişlerimi kendi raporlama dosyama alabilir miyim?',
        a: 'Evet. ShopiLens’te sipariş kayıtlarını dışa aktarıp ekibinin kullandığı raporlama dosyasında çalışmaya devam edersin.',
      },
      {
        q: 'Belirli bir dönemin satışlarını inceleyebilir miyim?',
        a: 'ShopiLens’te satış özetine bakarak incelemek istediğin siparişleri belirlersin. Tarih kapsamını demo görüşmesinde sorabilirsin.',
      },
      {
        q: 'Raporları satın almadan önce görebilir miyim?',
        a: 'Evet. Demo talep et; ShopiLens raporlarını demo görüşmesinde birlikte inceleyelim.',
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
      title: 'E-ticaret SEO araçları ve ölçümleme | ShopiLens',
      description:
        'Ürün başlık ve açıklamalarını tamamla. Site haritası, canonical ve yapısal veriyi platform yönetir; tema SEO denetiminin gösterdiği eksikleri önizlemede düzelt.',
    },
    h1: 'Mağazanı arama için hazırla.',
    intro:
      'Ürünlerinin başlık ve açıklamalarını tamamla. Tema değişikliklerinde sayfanın başlık düzenini ve görsel metinlerini kontrol et.',
    secondaryCta: { label: 'Tema SEO denetimini incele', href: '/tr/temalar/ozel-tema/' },
    sections: [
      {
        type: 'table',
        title: 'E-ticaret SEO’sunda hangi iş kimde?',
        intro:
          'ShopiLens’te e-ticaret SEO işi üçe bölünür: teknik alanları platform yönetir, içeriği sen yazarsın, tema eksiklerini denetim gösterir.',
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
        body: 'ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Google Tag Manager desteği ölçüm kurulumuna temel sağlar. Sana kalan iş içeriktir: her ürünün başlığını ve açıklamasını ürünü doğru anlatacak biçimde tamamlarsın.',
        link: { label: 'Ürün başlık ve açıklamalarını düzenle', href: '/tr/platform/urun-katalog/' },
      },
      {
        type: 'split',
        title: 'Temanın kontrolü',
        body: 'Tema SEO denetimi, başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri gösterir. Düzeltmeyi önizlemede kontrol et. Örnek: kurgusal mağazamız ATKI’de kahverengi yün paltonun (ATK-104) fotoğrafında alternatif metin yoksa denetim bunu eksik olarak gösterir. Metin “Kahverengi kemerli yün palto” olarak eklenir ve sonuç önizlemede kontrol edilir.',
        tone: 'dark',
      },
      { type: 'demo', demo: 'seo' },
      {
        type: 'steps',
        title: 'Mağazanı arama için hazırlama adımları',
        intro: 'Arama hazırlığını şu sırayla yaparsın.',
        items: [
          {
            title: 'Ürün başlık ve açıklamalarını tamamla',
            body: 'SEO bilgisi eksik ürünleri katalogda gör ve alanları doldur.',
          },
          {
            title: 'Tema SEO denetiminin gösterdiği eksiklere bak',
            body: 'Denetim başlık sırası, alternatif metin ve bağlantı adları gibi eksikleri gösterir.',
          },
          {
            title: 'Düzelt ve önizle',
            body: 'Eksikleri gider; düzeltmenin sayfadaki sonucunu önizlemede kontrol et.',
          },
          {
            title: 'Ölçümü planla',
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
        q: 'Site haritası ve canonical adresleri kendim mi ayarlamalıyım?',
        a: 'Hayır. ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir. Sen ürün başlıklarını ve açıklamalarını tamamlarsın.',
      },
      {
        q: 'ShopiLens tema SEO denetimi neyi gösterir?',
        a: 'ShopiLens tema SEO denetimi başlık sırası, görsel alternatif metinleri ve bağlantı adları gibi eksikleri gösterir. Düzeltmeyi önizlemede kontrol edersin.',
      },
      {
        q: 'ShopiLens’te Google Tag Manager kullanabilir miyim?',
        a: 'Evet. ShopiLens’te Google Tag Manager desteği vardır; bu, ölçüm kurulumuna temel sağlar.',
      },
      {
        q: 'ShopiLens Google’da üst sıralara çıkmamı garanti eder mi?',
        a: 'Hayır. ShopiLens arama sırası garantisi vermez. Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir, tema SEO denetimi eksikleri gösterir; içeriği tamamlamak sana kalır.',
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

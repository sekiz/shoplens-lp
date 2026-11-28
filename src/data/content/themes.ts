import type { PageContent } from './schema';

const DEV_DOCS = 'https://dev.shopilens.com/tr/';

export const pages: PageContent[] = [
  /* ------------------------------------------------------------------ */
  /* /tr/temalar/ — Tema galerisi                                        */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/temalar/',
    eyebrow: 'Temalar',
    navLabel: 'Tema galerisi',
    seo: {
      title: 'E-ticaret temaları ve tema galerisi | ShopiLens',
      description:
        'Mağazana uygun e-ticaret temasını seç, ana sayfanı bölüm ve bloklarla düzenle. Yayından önce vitrinini kendi ürünlerinle önizle; temaları demoda gör.',
    },
    h1: 'E-ticaret temaları: vitrinini kendi ürünlerinle gör.',
    intro:
      'ShopiLens’te mağazanı hazır bir e-ticaret temasıyla kurarsın. Ana sayfanı bölüm ve bloklarla düzenler, yayına almadan önce vitrini gerçek ürünlerinle önizlersin.',
    secondaryCta: { label: 'Özel tema geliştir', href: '/tr/temalar/ozel-tema/' },
    sections: [
      { type: 'demo', demo: 'theme' },
      {
        type: 'cards',
        title: 'Bir temayla neler yaparsın.',
        intro: 'Tema, mağazanın ana sayfasını, koleksiyonlarını ve ürün sayfalarını belirler. İçeriği sen yönetirsin.',
        items: [
          {
            title: 'Mağazanı hazır temayla kur',
            body: 'Hazır bir temayla başlarsın; sıfırdan tasarım yaptırman gerekmez. Ürünlerin ve koleksiyonların temanın sayfalarına yerleşir.',
            link: { label: 'E-ticaret sitesi kurmayı incele', href: '/tr/platform/e-ticaret-sitesi/' },
          },
          {
            title: 'Ana sayfayı bölüm ve bloklarla düzenle',
            body: 'Ana sayfanın içeriğini bölümler ve bloklarla sen düzenlersin. Yeni koleksiyon geldiğinde vitrini ona göre güncellersin.',
          },
          {
            title: 'Yayından önce önizle',
            body: 'Mağazanı gerçek ürünlerinle önizlersin: ana sayfadan koleksiyona, koleksiyondan ürün sayfasına geçip her adımı kontrol edersin.',
          },
          {
            title: 'SEO eksiklerini gör',
            body: 'Tema SEO denetimi başlık sırası, alternatif metin ve bağlantı adı gibi eksikleri gösterir. Düzeltmeyi önizlemede kontrol edersin.',
            link: { label: 'SEO araçlarını incele', href: '/tr/platform/seo/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Bir tema sayfasında ne göreceksin.',
        intro: 'Her tema sayfası aynı sırayı izler; böylece temaları aynı ölçütlerle karşılaştırırsın.',
        items: [
          {
            title: 'Masaüstü ve mobil önizleme',
            body: 'Temanın geniş ekranda ve telefonda nasıl göründüğünü yan yana görürsün.',
          },
          {
            title: 'Ana sayfa, koleksiyon ve ürün sayfası',
            body: 'Bir müşterinin izlediği yolu takip edersin: vitrin, ürün listesi ve tek ürünün sayfası.',
          },
          {
            title: 'Düzenlenebilir alanlar',
            body: 'Hangi bölüm ve blokları kendin düzenleyebileceğini, hangi alanların temaya ait olduğunu görürsün.',
          },
          {
            title: 'Çalışan demo',
            body: 'Temayı ekran görüntüsünden değil, gezebildiğin bir örnek üzerinden değerlendirirsin.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'Yayından önce kendi ürünlerinle önizle.',
        intro: 'Temayı örnek görsellerle değil, kendi kataloğunla değerlendirirsin. Önizleme yayındaki mağazanı değiştirmez.',
        items: [
          {
            title: 'Ana sayfayı aç',
            body: 'Bölüm ve blokların kendi görsellerin ve koleksiyon adlarınla nasıl durduğuna bak.',
          },
          {
            title: 'Koleksiyona geç',
            body: 'Ürün adlarının, fiyatların ve görsellerin listede nasıl göründüğünü kontrol et.',
          },
          {
            title: 'Ürün sayfasını incele',
            body: 'Varyant, açıklama ve görsellerin ürün sayfasına nasıl yerleştiğini gör. Eksik bilgi varsa önce kataloğunu tamamla.',
          },
          {
            title: 'Hazır olduğunda yayına al',
            body: 'Önizlemede gördüğünden emin olduğunda mağazanı yayına alırsın.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar.',
        includedTitle: 'Temayla yapabildiklerin',
        included: [
          'Hazır temayla kendi e-ticaret siteni kurmak',
          'Ana sayfa içeriğini bölüm ve bloklarla düzenlemek',
          'Yayından önce ana sayfa, koleksiyon ve ürün sayfasını gerçek ürünlerinle önizlemek',
          'Tema SEO denetimiyle başlık sırası, alternatif metin ve bağlantı adı eksiklerini görmek',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Tema adları ve tema sayfaları bu galeriye eklenecek; o zamana kadar temaları demo görüşmesinde gösteriyoruz.',
          'Hazır temanın sunmadığı bir bölüm gerekiyorsa bu iş özel tema geliştirme kapsamına girer.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
      {
        type: 'split',
        tone: 'dark',
        title: 'Hazır tema yetmiyorsa özel tema geliştir.',
        body: 'Markana özel bir bölüm ya da baştan tasarlanmış bir vitrin istiyorsan ajansın veya geliştiricin özel tema hazırlayabilir. Çalışma bir geliştirme kopyasında yapılır, gerçek ürünlerinle önizlenir ve yayınlama ayrı bir onay gerektirir.',
        bullets: [
          'Hazır projeden veya boş şablondan başlanır',
          'MCP ve CLI araçlarıyla geliştirilir',
          'Yayındaki mağazan, onay verilene kadar değişmez',
        ],
        link: { label: 'Özel tema ve MCP’yi incele', href: '/tr/temalar/ozel-tema/' },
      },
    ],
    faq: [
      {
        q: 'ShopiLens’te hazır e-ticaret teması var mı?',
        a: 'Evet. ShopiLens’te mağazanı hazır bir temayla kurar, ana sayfa içeriğini bölüm ve bloklarla düzenlersin.',
      },
      {
        q: 'Temayı yayınlamadan önce kendi ürünlerimle görebilir miyim?',
        a: 'Evet. Mağazanı yayına almadan önce gerçek ürünlerinle önizlersin; ana sayfadan koleksiyona, oradan ürün sayfasına geçerek kontrol edersin.',
      },
      {
        q: 'Temada neleri kendim değiştirebilirim?',
        a: 'Ana sayfanın içeriğini bölüm ve bloklarla kendin düzenlersin. Hazır temanın sunmadığı bir bölüm gerektiğinde ajansın veya geliştiricin özel tema geliştirebilir.',
      },
      {
        q: 'Kendi temamı geliştirebilir miyim?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayabilir, MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışabilirsin.',
      },
    ],
    closingTitle: 'Vitrinini kendi ürünlerinle görelim.',
    related: [
      {
        label: 'Özel tema ve MCP',
        href: '/tr/temalar/ozel-tema/',
        description: 'Ajansın veya geliştiricin temana özel bölümleri nasıl hazırlar.',
      },
      {
        label: 'E-ticaret sitesi kur',
        href: '/tr/platform/e-ticaret-sitesi/',
        description: 'Tema seçiminden yayına kadar mağaza kurulumu.',
      },
      {
        label: 'SEO araçları',
        href: '/tr/platform/seo/',
        description: 'Tema SEO denetimi, site haritası ve yapısal veri.',
      },
      {
        label: 'Başlangıç rehberi',
        href: '/tr/kaynaklar/baslangic/',
        description: 'E-ticaret siteni adım adım kurmak için sıra.',
      },
    ],
    status: 'needs-data',
    openItems: [
      'Ürün ekibi: yayınlanacak temaların adları, sayısı ve her temanın uygun olduğu satıcı türü. Gelmeden sayfa galeri işlevi görmüyor; bu yüzden needs-data (noindex).',
      'Ürün ekibi: her tema için masaüstü ve mobil önizleme görselleri ile çalışan demo bağlantısı (links.demoStore).',
      'Ürün ekibi: temalarda düzenlenebilen bölüm ve blokların listesi; tema ayarlarının (renk, yazı tipi vb.) kapsamı teyit edilmedi, metinde yer almıyor.',
      'Ürün ekibi: mobil önizlemenin panelde nasıl sunulduğu; "masaüstü ve mobil önizleme" yalnız tema sayfası şablonunun adımı olarak yazıldı.',
      'Ürün ekibi: "temaları demo görüşmesinde gösteriyoruz" cümlesinin satış ekibiyle teyidi.',
      'SEO: strateji belgesindeki açıklama önerisi "örnek mağazada gez" içeriyordu; örnek mağaza bağlantısı olmadığı için çıkarıldı. Bağlantı gelince açıklama güncellenebilir.',
    ],
    editorNote:
      'Metin, tema listesi olmadan da okunabilir biçimde yazıldı. Tema adları ve demo bağlantıları gelince "Bir tema sayfasında ne göreceksin" bölümünün üstüne tema kartları eklenip status ready yapılabilir. Demo bileşeni ATKI örnek mağazasını kullanır.',
  },

  /* ------------------------------------------------------------------ */
  /* /tr/temalar/ozel-tema/ — Özel tema ve MCP                           */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/temalar/ozel-tema/',
    eyebrow: 'Temalar',
    navLabel: 'Özel tema ve MCP',
    parent: { label: 'Temalar', href: '/tr/temalar/' },
    seo: {
      title: 'Özel e-ticaret teması: MCP ve CLI | ShopiLens',
      description:
        'Ajansın ya da geliştiricin MCP ve CLI ile temana özel bölüm hazırlasın. Değişikliği geliştirme kopyasında gerçek ürünlerinle gör, onayla ve yayınla.',
    },
    h1: 'Özel e-ticaret teması: MCP ve CLI ile geliştir, yayından önce gör.',
    intro:
      'ShopiLens’te özel tema, yayındaki mağazana dokunmadan bir geliştirme kopyasında hazırlanır. Ajansın veya geliştiricin MCP ve CLI araçlarıyla çalışır, sen değişikliği gerçek ürünlerinle önizlersin. Yayınlama ayrı bir onay gerektirir.',
    secondaryCta: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
    sections: [
      {
        type: 'scope',
        title: 'Özel tema neyi kapsar.',
        includedTitle: 'Kapsamda',
        included: [
          'Hazır projeden veya boş şablondan başlayan özel tema',
          'Temana özel bölümlerin geliştirilmesi',
          'MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışma',
          'Değişikliğin gerçek ürünlerle önizlenmesi ve doğrulanması',
          'Tema SEO denetimi: başlık sırası, alternatif metin, bağlantı adları',
        ],
        limitsTitle: 'Sınırlar',
        limits: [
          'Geliştirme kopyasındaki değişiklik yayındaki mağazaya kendiliğinden geçmez; yayınlama ayrı bir onay ve yetki gerektirir.',
          'Kurulum adımları, komutlar ve sürüm bilgisi bu sayfada değil, geliştirici dokümanlarında yer alır.',
          'Önizleme bir yayın değildir; müşterilerin yalnız yayınlanan temayı görür.',
        ],
      },
      {
        type: 'split',
        title: 'MCP ve CLI ne işe yarar.',
        body: 'MCP (Model Context Protocol), yapay zekâ destekli bir geliştirme aracının ShopiLens tema araçlarına bağlanmasını sağlayan açık bir protokoldür. CLI ise aynı işleri komut satırından yürüten geliştirici aracıdır. İkisi de geliştirme kopyası üzerinde çalışır; hangi aracın kullanılacağına ajansın veya geliştiricin karar verir.',
        bullets: [
          'MCP: geliştirme aracını ShopiLens’e bağlar, temaya özel bölümler hazırlanır',
          'CLI: tema projesi komut satırından yönetilir',
          'Geliştirme kopyası: temanın yayındaki mağazayı etkilemeden çalışılan kopyası',
        ],
        link: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
      },
      { type: 'demo', demo: 'theme' },
      {
        type: 'steps',
        title: 'Özel tema nasıl geliştirilir.',
        intro: 'Süreç beş adımdır. İlk dördü geliştirme kopyasında geçer; yayındaki mağazan yalnız son adımda değişir.',
        items: [
          {
            title: 'Başlangıcı seç',
            body: 'Hazır projeden veya boş şablondan başlanır. Hazır proje mevcut bir yapıyı uyarlamak, boş şablon baştan kurmak içindir.',
          },
          {
            title: 'Geliştirme kopyasında çalış',
            body: 'Ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyasına bağlanır. Örneğin “Kış koleksiyonunu öne çıkar.” gibi bir istek, ana sayfa için yeni bir bölüme dönüşür.',
          },
          {
            title: 'Gerçek ürünlerle önizle',
            body: 'Değişikliği kendi ürünlerinle görürsün: ana sayfa, koleksiyon ve ürün sayfası. Örnek veriye değil, kataloğuna göre karar verirsin.',
          },
          {
            title: 'Doğrula',
            body: 'Tema doğrulamadan geçer. SEO denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini gösterir; düzeltme yine önizlemede kontrol edilir.',
          },
          {
            title: 'Onayla ve yayınla',
            body: 'Yayınlama ayrı bir onay gerektirir. Onay verilmeden geliştirme kopyasındaki hiçbir değişiklik müşterilerine görünmez.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Yayın yetkisi: kim ne yapar.',
        intro: 'Geliştirmek ile yayınlamak ayrı işlerdir. Ajansla çalışıyorsan bu ayrımı işin başında konuş.',
        columns: ['Aşama', 'Nerede yapılır', 'Yayındaki mağazaya etkisi'],
        rows: [
          ['Geliştirme', 'Geliştirme kopyası', 'Yok'],
          ['Önizleme ve doğrulama', 'Geliştirme kopyası, gerçek ürünlerle', 'Yok'],
          ['Yayınlama', 'Ayrı onay ve yetkiyle', 'Yeni tema müşterilere görünür'],
        ],
        note: 'Yayın onayını kimin vereceğini ajansınla önceden netleştir.',
      },
      {
        type: 'split',
        tone: 'dark',
        title: 'Vitrinin arkasında Rust var.',
        body: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Tema yapısı, araçların kurulumu ve örnekler geliştirici dokümanlarında anlatılır.',
        link: { label: 'dev.shopilens.com/tr adresine git', href: DEV_DOCS },
      },
    ],
    faq: [
      {
        q: 'Ajansım ShopiLens için özel tema geliştirebilir mi?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayıp MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde çalışabilir.',
      },
      {
        q: 'MCP nedir, tema geliştirmede ne işe yarar?',
        a: 'MCP (Model Context Protocol), yapay zekâ destekli geliştirme araçlarının dış sistemlere standart bir yolla bağlanmasını sağlayan açık protokoldür. ShopiLens’te ajansın veya geliştiricin geliştirme aracını MCP ile bağlar ve temana özel bölümler hazırlar.',
      },
      {
        q: 'Tema değişikliğini canlı mağazayı etkilemeden görebilir miyim?',
        a: 'Evet. Değişiklik bir geliştirme kopyasında yapılır ve gerçek ürünlerinle önizlenir. Yayınlama ayrı bir onay gerektirir.',
      },
      {
        q: 'ShopiLens temaları hangi teknolojiyle çalışır?',
        a: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Tema geliştirme ayrıntıları geliştirici dokümanlarında yer alır.',
      },
      {
        q: 'Geliştirici değilim, bu sayfa beni ilgilendirir mi?',
        a: 'Evet, ajansla çalışacaksan süreci bilmen işini kolaylaştırır. Senin payına düşen, değişikliği kendi ürünlerinle önizlemek ve yayın onayının kimde olacağına karar vermektir.',
      },
    ],
    closingTitle: 'Temanı kendi ürünlerinle konuşalım.',
    related: [
      {
        label: 'Ajans partner programı',
        href: '/tr/ajanslar/',
        description: 'Müşterilerin için ShopiLens’te çalışan ajanslara yönelik program.',
      },
      {
        label: 'Tema galerisi',
        href: '/tr/temalar/',
        description: 'Hazır temayla başlamak ve mağazanı önizlemek.',
      },
      {
        label: 'Tema SEO denetimi',
        href: '/tr/platform/seo/',
        description: 'Başlık sırası, alternatif metin ve bağlantı adı kontrolleri.',
      },
      {
        label: 'E-ticaret sitesi kur',
        href: '/tr/platform/e-ticaret-sitesi/',
        description: 'Mağaza kurulumunun tema dışındaki adımları.',
      },
    ],
    status: 'ready',
    openItems: [
      'Geliştirici dokümanları ekibi: MCP sunucusu ve CLI için kurulum adımları, sürüm numarası ve doğrudan rehber bağlantıları (şu an yalnız dev.shopilens.com/tr ana adresi veriliyor).',
      'Geliştirici dokümanları ekibi: tema şablon dili ve tema motoru rehberinin adresi (links.themeEngineGuide).',
      'Ürün ekibi: MCP ile çalıştığı doğrulanmış geliştirme araçlarının listesi; teyit gelmeden araç adı yazılmadı.',
      'Ürün ekibi: yayın onayını panelde kimin verdiği (mağaza sahibi, yetkili kullanıcı, rol adları) ve geri alma imkânı; metin yalnız "ayrı onay ve yetki" diyor.',
      'Ürün ekibi: "doğrulama" adımının SEO denetimi dışında neleri kontrol ettiği.',
      'Ürün ekibi: Rust tema motoru için ölçülebilir performans verisi; gelmeden hız veya maliyet ifadesi eklenmeyecek.',
      'Geliştirme: strateji belgesindeki /tr/gelistiriciler/ sayfası açılırsa bu sayfadan iç bağlantı eklenecek.',
    ],
    editorNote:
      'Hitap mağaza sahibine ("ajansın veya geliştiricin"); adımlar geliştiricinin de izleyebileceği sırada. Demo bileşenindeki komut ana sayfadaki örnekle aynı. "Vitrinin arkasında Rust var." başlığı ve gövdenin ilk cümlesi Hakkımızda sayfasındaki onaylı ifadedir.',
  },

  /* ------------------------------------------------------------------ */
  /* /tr/ajanslar/ — Partner programı                                    */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/ajanslar/',
    eyebrow: 'Ajanslar',
    navLabel: 'Partner programı',
    seo: {
      title: 'E-ticaret ajans partner programı | ShopiLens',
      description:
        'Müşterilerin için ShopiLens’te özel tema geliştir, değişikliği gerçek ürünlerle önizle. Partner programının kapsamını incele ve ekibimizle görüşme planla.',
    },
    h1: 'E-ticaret ajansları için partner programı.',
    intro:
      'ShopiLens partner programı, müşterileri için e-ticaret mağazası üzerinde çalışan ajanslar ve geliştiriciler içindir. Özel temayı MCP ve CLI ile bir geliştirme kopyasında hazırlarsın; müşterin değişikliği kendi ürünleriyle görür ve yayın ayrı bir onayla yapılır.',
    secondaryCta: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
    sections: [
      {
        type: 'cards',
        title: 'Partner olarak neler yaparsın.',
        intro: 'Program, ajansının müşteri mağazalarında yürüttüğü üç işi kapsar.',
        items: [
          {
            title: 'Özel tema geliştir',
            body: 'Hazır projeden veya boş şablondan başlar, müşterinin markasına özel bölümleri MCP ve CLI araçlarıyla hazırlarsın.',
            link: { label: 'Özel tema ve MCP’yi incele', href: '/tr/temalar/ozel-tema/' },
          },
          {
            title: 'Müşterinin ürünleriyle göster',
            body: 'Çalışmanı örnek veriyle değil, müşterinin gerçek ürünleriyle önizletirsin. Karar, yayından önce verilir.',
          },
          {
            title: 'Mevcut mağazanın geçişini planla',
            body: 'Müşterin başka bir altyapıdan geliyorsa geçiş görüşmesinde ürün dosyasını, kullanılan kanalları ve korunması gereken kayıtları birlikte ele alırız.',
            link: { label: 'Mağaza taşımayı incele', href: '/tr/magaza-tasima/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Müşteri projesinde çalışma sırası.',
        intro: 'Bir tema işi dört aşamada ilerler. Yayındaki mağaza yalnız son aşamada değişir.',
        items: [
          {
            title: 'Geliştirme kopyasını kullan',
            body: 'Temayı yayındaki mağazada değil, geliştirme kopyasında geliştirirsin. Müşterinin satışı sürerken sen çalışırsın.',
          },
          {
            title: 'Araçlarını bağla',
            body: 'MCP, yapay zekâ destekli geliştirme aracını ShopiLens tema araçlarına bağlayan açık protokoldür; CLI aynı işi komut satırından yürütür. İkisi de geliştirme kopyasında çalışır.',
          },
          {
            title: 'Doğrula ve önizle',
            body: 'Temayı doğrulamadan geçirirsin. SEO denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini gösterir. Sonucu müşterinin gerçek ürünleriyle önizlersin.',
          },
          {
            title: 'Yayın için onay al',
            body: 'Yayınlama ayrı bir onay ve yetki gerektirir. Onay verilene kadar müşterinin vitrini olduğu gibi kalır.',
          },
        ],
      },
      {
        type: 'split',
        title: 'Yayın yetkisi geliştirmeden ayrıdır.',
        body: 'ShopiLens’te temayı geliştirmek ile yayınlamak iki ayrı adımdır. Bu ayrım hem seni hem müşterini korur: müşteri görmediği bir değişiklikle karşılaşmaz, sen de onaylanmış bir işi teslim edersin.',
        bullets: [
          'Geliştirme kopyasındaki değişiklik yayındaki mağazaya kendiliğinden geçmez',
          'Müşteri, yayından önce değişikliği kendi ürünleriyle görür',
          'Yayın onayının kimde olacağını proje başında müşterinle netleştir',
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar.',
        includedTitle: 'Bugün söyleyebildiklerimiz',
        included: [
          'Ajanslar ve geliştiriciler için bir partner programı vardır',
          'Özel tema MCP ve CLI araçlarıyla, geliştirme kopyası üzerinde geliştirilir',
          'Değişiklik gerçek ürünlerle önizlenir ve doğrulanır',
          'Mağaza sayfaları Rust tabanlı tema motoruyla oluşturulur',
          'Geliştirici dokümantasyonu dev.shopilens.com/tr adresindedir',
        ],
        limitsTitle: 'Görüşmede netleşenler',
        limits: [
          'Program koşullarını ve başvuru adımlarını bu sayfada yayınlamıyoruz; görüşmede paylaşıyoruz.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
          'Pazaryeri, kargo, e-fatura ve ödeme bağlantılarında kullanılabilen işlemler bağlantıya göre değişir.',
        ],
      },
      {
        type: 'links',
        title: 'Buradan nereye gidilir.',
        intro: 'Teknik tarafı dokümanlardan incele, program için ekibimizle görüş.',
        items: [
          {
            label: 'Görüşme planla',
            href: '/tr/demo/',
            description: 'Demo talebinde ajans olduğunu belirt; program kapsamını ve müşteri projeni birlikte konuşalım.',
          },
          {
            label: 'Geliştirici dokümanları',
            href: DEV_DOCS,
            description: 'Tema geliştirme, MCP ve CLI için teknik kaynak.',
          },
          {
            label: 'Özel tema ve MCP',
            href: '/tr/temalar/ozel-tema/',
            description: 'Geliştirme kopyasından yayına kadar sürecin ayrıntısı.',
          },
          {
            label: 'Entegrasyonlar',
            href: '/tr/entegrasyonlar/',
            description: 'Müşterinin kullandığı pazaryeri, kargo, e-fatura ve ödeme bağlantılarını ara.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’in ajanslar için partner programı var mı?',
        a: 'Evet. ShopiLens’in ajanslar ve geliştiriciler için bir partner programı vardır. Program koşullarını görüşmede paylaşıyoruz.',
      },
      {
        q: 'Partner programına nasıl başvururum?',
        a: 'Demo talep formundan görüşme iste ve ajans olduğunu belirt. Ekibimiz program kapsamını ve sonraki adımları seninle konuşur.',
      },
      {
        q: 'Ajans olarak müşterime özel tema geliştirebilir miyim?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayıp MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde çalışırsın.',
      },
      {
        q: 'Çalışmam müşterinin canlı mağazasını etkiler mi?',
        a: 'Hayır, yayınlanana kadar etkilemez. Değişiklik geliştirme kopyasında yapılır, gerçek ürünlerle önizlenir ve yayınlama ayrı bir onay gerektirir.',
      },
      {
        q: 'Teknik dokümanlara nereden ulaşırım?',
        a: 'Geliştirici dokümantasyonu dev.shopilens.com/tr adresindedir. Tema geliştirme, MCP ve CLI konuları orada anlatılır.',
      },
    ],
    closingTitle: 'Müşteri projeni birlikte konuşalım.',
    related: [
      {
        label: 'Özel tema ve MCP',
        href: '/tr/temalar/ozel-tema/',
        description: 'Geliştirme kopyası, önizleme ve yayın onayı.',
      },
      {
        label: 'Müşteri mağazasını taşı',
        href: '/tr/magaza-tasima/',
        description: 'Geçiş görüşmesinde ele alınan konular.',
      },
      {
        label: 'Tema galerisi',
        href: '/tr/temalar/',
        description: 'Hazır temayla başlayan müşteriler için.',
      },
      {
        label: 'Platforma genel bakış',
        href: '/tr/platform/',
        description: 'Katalog, sipariş, stok ve raporlar.',
      },
    ],
    status: 'ready',
    openItems: [
      'Ticari ekip: partner programı koşulları (komisyon veya gelir paylaşımı, kademeler, sözleşme şartları). Gelmeden metinde yer almıyor.',
      'Ticari ekip: partner başvuru adresi veya formu. Şimdilik /tr/demo/ üzerinden görüşmeye yönlendiriliyor; demo formunda "ajansım" seçeneği olup olmadığı teyit edilmeli.',
      'Ürün ekibi: ajansın birden çok müşteri mağazasını yönetmesi için panel, rol ve yetki yapısı (strateji belgesindeki "müşteri mağazası yönetimi" anahtar kelimesi bu yüzden kullanılmadı).',
      'Ürün ekibi: ajansın müşteri adına mağaza kurulumu yapıp yapamayacağı; SEO önerisindeki "müşterilerin için mağaza kur" ifadesi teyitsiz olduğu için açıklamadan çıkarıldı.',
      'Ticari ekip: partner dizini, ortak pazarlama, eğitim veya sertifika gibi program faydaları olup olmadığı.',
      'Geliştirici dokümanları ekibi: ajanslara özel başlangıç rehberi bağlantısı (şu an dokümanların ana adresi veriliyor).',
    ],
    editorNote:
      'Hitap ajansa ("sen"), müşteri üçüncü kişi. Program koşulları gelince "Kapsam ve sınırlar" bölümü tabloya (kademe, koşul) çevrilebilir.',
  },
];

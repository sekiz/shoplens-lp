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
        'Rust tabanlı tema motoruyla çalışan hazır temalarla mağazanı kur. Ana sayfanı bölüm ve bloklarla düzenle, yayından önce gerçek ürünlerinle önizle.',
    },
    h1: 'Hazır temayla başla, vitrinini gerçek ürünlerinle gör.',
    intro:
      'ShopiLens’te mağazanı Rust tabanlı tema motoruyla çalışan hazır bir temayla açarsın. Ana sayfanı bölüm ve bloklarla düzenler, yayından önce vitrini örnek görsellerle değil kendi ürünlerinle önizlersin.',
    secondaryCta: { label: 'Özel tema geliştir', href: '/tr/temalar/ozel-tema/' },
    sections: [
      { type: 'demo', demo: 'theme' },
      {
        type: 'cards',
        title: 'Bir temayla neler yaparsın?',
        intro: 'ShopiLens temaları hazır bir vitrinle başlamanı, yayından önce gerçek ürünlerinle kontrol etmeni ve büyüdüğünde özel temaya geçmeni sağlar.',
        items: [
          {
            title: 'Hazır temayla mağazanı aç',
            body: 'Rust tabanlı tema motoruyla çalışan hazır bir temayla başla. Ürünlerini ve koleksiyonlarını yerleştirerek kendi markanın vitrinini kur.',
            link: { label: 'E-ticaret sitesi kurmayı incele', href: '/tr/platform/e-ticaret-sitesi/' },
          },
          {
            title: 'Ana sayfayı bölüm ve bloklarla düzenle',
            body: 'Ana sayfa içeriğini yazılımcıya bağımlı kalmadan bölüm ve bloklarla düzenle. Yeni sezon veya kampanya geldiğinde vitrinini güncelle.',
          },
          {
            title: 'Yayından önce gerçek ürünlerinle önizle',
            body: 'Temayı katalog görselleriyle değil kendi ürünlerinle test et: ana sayfadan koleksiyona, oradan ürün sayfasına geçip her adımı gör.',
          },
          {
            title: 'Tema SEO denetimiyle eksikleri yakala',
            body: 'Başlık sırası, görsel alternatif metni ve bağlantı adı eksiklerini yayından önce gör. Düzeltmeyi yine önizlemede doğrula.',
            link: { label: 'SEO araçlarını incele', href: '/tr/platform/seo/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Yayından önce gerçek ürünlerinle önizle.',
        intro: 'Bir temanın markana uyup uymadığını örnek görsellerle değil, kendi ürünlerinle karar vererek görürsün.',
        items: [
          {
            title: 'Ana sayfayı aç',
            body: 'Bölüm ve blokların kendi ürün fotoğrafların ve koleksiyon başlıklarınla nasıl durduğuna bak.',
          },
          {
            title: 'Koleksiyona geç',
            body: 'Ürün adlarının, fiyatların ve görsellerin liste görünümünde nasıl yerleştiğini kontrol et.',
          },
          {
            title: 'Ürün sayfasını incele',
            body: 'Varyant, açıklama ve görsellerin ürün sayfasına nasıl oturduğunu gör. Eksik bilgi varsa önce kataloğunu tamamla.',
          },
          {
            title: 'Hazır olduğunda yayına al',
            body: 'Önizlemede her şeyin yerinde olduğundan emin olduğunda mağazanı yayına al.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Temayla yapabildiklerin',
        included: [
          'Rust tabanlı tema motoruyla çalışan hazır temayla e-ticaret sitesi kurmak',
          'Ana sayfa içeriğini bölüm ve bloklarla düzenlemek',
          'Yayından önce ana sayfa, koleksiyon ve ürün sayfasını gerçek ürünlerinle önizlemek',
          'Tema SEO denetimiyle başlık sırası, alternatif metin ve bağlantı adı eksiklerini görmek',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Tema adlarını ve tema sayfalarını bu galeride henüz yayımlamadık; hazır temaları demo görüşmesinde sor.',
          'Hazır temanın sunmadığı bir bölüm gerekiyorsa bu iş özel tema geliştirme kapsamına girer.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
      {
        type: 'split',
        tone: 'dark',
        title: 'Hazır tema yetmiyorsa kalıba sıkışma: özel tema geliştir.',
        body: 'Hazır şablonların sınırına geldiğinde altyapı değiştirmek zorunda değilsin. Markana özel bir bölüm ya da sıfırdan tasarlanmış bir vitrin gerektiğinde ajansın veya geliştiricin ShopiLens’te özel tema geliştirir.',
        bullets: [
          'Hazır projeden veya boş şablondan başlanır',
          'MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışılır',
          'Değişiklik gerçek ürünlerinle önizlenir; yayınlama ayrı bir onay gerektirir',
        ],
        link: { label: 'Özel tema ve MCP’yi incele', href: '/tr/temalar/ozel-tema/' },
      },
    ],
    faq: [
      {
        q: 'ShopiLens’te hazır e-ticaret teması var mı?',
        a: 'Evet. Mağazanı hazır bir temayla kurar, ana sayfa içeriğini bölüm ve bloklarla düzenlersin.',
      },
      {
        q: 'Temayı yayına almadan önce kendi ürünlerimle görebilir miyim?',
        a: 'Evet. Mağazanı yayına almadan önce gerçek ürünlerinle önizlersin; ana sayfadan koleksiyona, oradan ürün sayfasına geçip her detayı kontrol edersin.',
      },
      {
        q: 'Hazır temada neleri kendim değiştirebilirim?',
        a: 'Ana sayfanın içeriğini bölüm ve bloklarla kendin düzenlersin. Hazır temanın sunmadığı bir bölüm veya özgün sayfa yapısı gerektiğinde ajansın veya geliştiricin özel tema geliştirebilir.',
      },
      {
        q: 'Hazır şablon markama dar gelirse kendi temamı geliştirebilir miyim?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayabilir, MCP ve CLI araçlarıyla geliştirme kopyası üzerinde özel tema geliştirebilirsin. Yayınlama ayrı bir onay gerektirir.',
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
      'Ürün ekibi: mobil önizlemenin panelde nasıl sunulduğu; teyit gelene kadar "masaüstü ve mobil önizleme" metinde yer almıyor.',
      'Satış ekibi: hazır temaların demo görüşmesinde gösterilip gösterilmediği (teyit gelene kadar "temaları demoda gösteriyoruz" yerine "demo görüşmesinde sor" yazıldı).',
      'Ürün ekibi: önizlemenin yayındaki mağazayı değiştirmediğinin teyidi (cümle metinden çıkarıldı).',
      'SEO: strateji belgesindeki açıklama önerisi "örnek mağazada gez" içeriyordu; örnek mağaza bağlantısı olmadığı için çıkarıldı. Bağlantı gelince açıklama güncellenebilir.',
    ],
    editorNote:
      'Metin, tema listesi olmadan da okunabilir biçimde yazıldı. Tema adları ve demo bağlantıları gelince tema kartları ile "Bir tema sayfasında ne göreceksin" bölümü (masaüstü ve mobil önizleme, düzenlenebilir alanlar, çalışan demo; denetimde teyitsiz olduğu için çıkarıldı) eklenip status ready yapılabilir. Demo bileşeni ATKI örnek mağazasını kullanır.',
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
        'Ajansın veya geliştiricin MCP ve CLI ile geliştirme kopyasında özel tema hazırlasın. Gerçek ürünlerinle önizle, SEO denetiminden geçir ve onayla.',
    },
    h1: 'Kalıba sığmayan markalar için özel tema: MCP ve CLI.',
    intro:
      'ShopiLens’te özel tema geliştirme, canlı mağazanı riske atmadan bir geliştirme kopyasında yürür. Ajansın veya geliştiricin MCP ve CLI araçlarıyla çalışır, sen değişikliği gerçek ürünlerinle önizlersin; yayınlama ayrı bir onayla gerçekleşir.',
    secondaryCta: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
    sections: [
      {
        type: 'scope',
        title: 'Özel tema neyi kapsar?',
        includedTitle: 'Kapsamda',
        included: [
          'Hazır projeden veya boş şablondan başlayan özel tema geliştirme',
          'Markana özel bölümler ve vitrin yapıları oluşturma',
          'MCP ve CLI araçlarıyla geliştirme kopyası üzerinde çalışma',
          'Değişikliğin gerçek ürünlerinle önizlenmesi ve doğrulanması',
          'Tema SEO denetimi: başlık sırası, alternatif metin, bağlantı adları',
        ],
        limitsTitle: 'Sınırlar',
        limits: [
          'Değişiklik geliştirme kopyasında yapılır; yayınlama ayrı bir onay ve yetki gerektirir.',
          'Kurulum adımları, komutlar ve sürüm bilgisi bu sayfada değil, geliştirici dokümanlarında yer alır.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        ],
      },
      {
        type: 'split',
        title: 'MCP ve CLI ne işe yarar?',
        body: 'MCP (Model Context Protocol), yapay zekâ destekli bir geliştirme aracının ShopiLens tema araçlarına standart biçimde bağlanmasını sağlayan açık protokoldür; CLI ise tema projesini komut satırından yöneten geliştirici aracıdır. Ajansın veya geliştiricin bu iki araçla geliştirme kopyasında çalışır, sürükle-bırak kalıplarının ötesinde özgün vitrinler kurar.',
        bullets: [
          'MCP: yapay zekâ destekli geliştirme aracını ShopiLens’e bağlar, temaya özel bölümler hazırlanır',
          'CLI: tema projesi komut satırından geliştirilir ve doğrulanır',
          'Geliştirme kopyası: değişikliğin yapıldığı ve gerçek ürünlerle önizlendiği güvenli çalışma alanı',
        ],
        link: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
      },
      { type: 'demo', demo: 'theme' },
      {
        type: 'steps',
        title: 'Özel tema nasıl geliştirilir?',
        intro: 'İlk dört adım geliştirme kopyasında tamamlanır; yayınlama ayrı bir onay ve yetkiyle yapılır.',
        items: [
          {
            title: 'Başlangıcı seç',
            body: 'Mevcut bir hazır projeden ya da tamamen boş şablondan başlanır.',
          },
          {
            title: 'Geliştirme kopyasında çalış',
            body: 'Ajansın veya geliştiricin MCP ve CLI araçlarıyla geliştirme kopyasına bağlanır. Örnek istek: “Kış koleksiyonunu öne çıkar.”',
          },
          {
            title: 'Gerçek ürünlerinle önizle',
            body: 'Değişikliği örnek görsellerle değil, gerçek ürünlerinle incelersin: ana sayfa, koleksiyon ve ürün sayfası.',
          },
          {
            title: 'Doğrula ve SEO denetiminden geçir',
            body: 'Tema doğrulamadan geçer. SEO denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini gösterir; düzeltme önizlemede kontrol edilir.',
          },
          {
            title: 'Onayla ve yayınla',
            body: 'Her şey netleştiğinde yayınlama ayrı bir onay ve yetkiyle tamamlanır.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Geliştirme ile yayınlama nasıl ayrılır?',
        intro: 'Geliştirmek ile yayına almak ayrı yetkilerdir; ajansla çalışırken canlı mağazanın kontrolü sende kalır.',
        columns: ['Aşama', 'Nerede yapılır', 'Ne gerekir'],
        rows: [
          ['Geliştirme', 'Geliştirme kopyası', 'MCP ve CLI araçları'],
          ['Önizleme ve doğrulama', 'Geliştirme kopyası', 'Gerçek ürünlerin'],
          ['Yayınlama', 'Ayrı bir adım', 'Ayrı onay ve yetki'],
        ],
        note: 'Yayın onayını kimin vereceğini ajansınla işin başında netleştir.',
      },
      {
        type: 'split',
        tone: 'dark',
        title: 'Vitrinin arkasında Rust var.',
        body: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Tema yapısı, şablon mimarisi, MCP ve CLI kurulum örnekleri geliştirici dokümanlarında ayrıntılı olarak anlatılır.',
        link: { label: 'dev.shopilens.com/tr adresine git', href: DEV_DOCS },
      },
    ],
    faq: [
      {
        q: 'Ajansım ShopiLens için özel tema geliştirebilir mi?',
        a: 'Evet. Ajansın hazır projeden veya boş şablondan başlayarak MCP ve CLI araçlarıyla bir geliştirme kopyası üzerinde markana özel tema geliştirir.',
      },
      {
        q: 'ShopiLens MCP destekliyor mu?',
        a: 'Evet. ShopiLens’te özel tema MCP ve CLI araçlarıyla geliştirilir. MCP (Model Context Protocol), yapay zekâ destekli geliştirme araçlarının dış sistemlere standart bir yolla bağlanmasını sağlayan açık protokoldür; geliştiricin bu bağlantıyla temana özel bölümler hazırlar.',
      },
      {
        q: 'Ajansın yaptığı tema değişikliğini yayınlamadan önce gerçek ürünlerimle görebilir miyim?',
        a: 'Evet. Değişiklik geliştirme kopyasında hazırlanır ve gerçek ürünlerinle önizlenir. Yayınlama ayrı bir onay ve yetki gerektirdiği için görmediğin bir değişiklik canlıya geçmez.',
      },
      {
        q: 'ShopiLens temaları hangi teknolojiyle çalışır?',
        a: 'ShopiLens mağaza sayfalarını Rust tabanlı tema motoruyla oluşturur. Tema geliştirme ayrıntıları ve araç kurulumları geliştirici dokümanlarında yer alır.',
      },
      {
        q: 'Geliştirici değilim, bu sayfa beni neden ilgilendirir?',
        a: 'Bir ajansla çalışacaksan kontrolün nasıl sende kaldığını buradan görürsün. Senin payına düşen, geliştirme kopyasındaki değişikliği gerçek ürünlerinle önizlemek ve yayın onayını kimin vereceğini proje başında netleştirmektir.',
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
      'Ürün ekibi: yayın onayını panelde kimin verdiği (mağaza sahibi, yetkili kullanıcı, rol adları) ve geri alma imkânı; metin yalnız "ayrı onay ve yetki" diyor. Geliştirme kopyasındaki değişikliğin ve önizlemenin yayındaki mağazayı etkilemediğinin teyidi (bu ifadeler denetimde çıkarıldı).',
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
        'Müşterilerin için MCP ve CLI ile geliştirme kopyasında özel tema geliştir, gerçek ürünlerle önizle ve onay sonrası yayınla. Partner programını incele.',
    },
    h1: 'Müşterilerine kalıpları aşan vitrinler kur: ajans partner programı.',
    intro:
      'ShopiLens partner programı, müşterileri için özgün e-ticaret vitrinleri geliştiren ajanslar ve geliştiriciler içindir. MCP ve CLI ile geliştirme kopyasında çalışırsın, müşterin sonucu kendi ürünleriyle önizler; yayınlama ayrı bir onayla yapılır.',
    secondaryCta: { label: 'Geliştirici dokümanlarını aç', href: DEV_DOCS },
    sections: [
      {
        type: 'cards',
        title: 'Partner olarak neler yaparsın?',
        intro: 'Ajans veya geliştirici olarak ShopiLens’te müşteri projelerini dar şablon kalıplarına sıkışmadan uçtan uca teslim edersin.',
        items: [
          {
            title: 'MCP ve CLI ile özel tema geliştir',
            body: 'Hazır projeden veya boş şablondan başla. Müşterinin markasına özel bölümleri ve özgün sayfa yapılarını geliştirme kopyasında hazırla.',
            link: { label: 'Özel tema ve MCP’yi incele', href: '/tr/temalar/ozel-tema/' },
          },
          {
            title: 'Müşterinin gerçek kataloğuyla onay al',
            body: 'Tasarımı sahte verilerle değil, müşterinin gerçek ürünleriyle önizle. Yayınlama ayrı bir onay ve yetkiyle tamamlanır.',
          },
          {
            title: 'Mevcut mağazanın geçişini planla',
            body: 'Müşterin başka bir altyapıdan geliyorsa geçiş görüşmesinde ürün dosyasını, kullanılan kanalları ve korunması gereken kayıtları birlikte planlayalım.',
            link: { label: 'Mağaza taşımayı incele', href: '/tr/magaza-tasima/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Müşteri projesinde çalışma sırası.',
        intro: 'Bir tema projesi geliştirme kopyasında dört net aşamada ilerler; yayınlama ayrı onayla son adımdır.',
        items: [
          {
            title: 'Geliştirme kopyasını aç',
            body: 'Temayı geliştirme kopyasında kur; tasarım ve kod değişikliklerini burada üret ve önizle.',
          },
          {
            title: 'MCP ve CLI araçlarını bağla',
            body: 'MCP, yapay zekâ destekli geliştirme aracını ShopiLens tema araçlarına bağlayan açık protokoldür; CLI komut satırından çalışılan geliştirici aracıdır. İkisiyle geliştirme kopyasında çalışırsın.',
          },
          {
            title: 'Doğrula ve gerçek ürünlerle önizle',
            body: 'Temayı doğrulamadan geçir. SEO denetimi başlık sırası, alternatif metin ve bağlantı adı eksiklerini gösterir; sonucu müşterinin gerçek ürünleriyle sun.',
          },
          {
            title: 'Yayın için onay al',
            body: 'Yayınlama ayrı bir onay ve yetki gerektirir. Onay sorumluluğunu proje başında müşterinle netleştir.',
          },
        ],
      },
      {
        type: 'split',
        title: 'Yayın yetkisi geliştirmeden ayrıdır.',
        body: 'ShopiLens’te geliştirmek ile yayınlamak iki ayrı yetki adımıdır: geliştirme bir geliştirme kopyasında tamamlanır, yayınlama ayrı bir onay ve yetki gerektirir. Bu ayrım hem ajans ekibini hem de marka sahibini korur.',
        bullets: [
          'Değişiklik geliştirme kopyasında yapılır, doğrulanır ve SEO denetiminden geçer',
          'Müşteri, yayından önce vitrini kendi gerçek ürünleriyle inceler',
          'Yayın onayının kimde olacağını proje başında müşterinle netleştir',
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün söyleyebildiklerimiz',
        included: [
          'Ajanslar ve geliştiriciler için partner programı vardır',
          'Özel tema MCP ve CLI araçlarıyla, geliştirme kopyası üzerinde geliştirilir',
          'Değişiklik gerçek ürünlerle önizlenir ve doğrulanır',
          'Mağaza sayfaları Rust tabanlı tema motoruyla oluşturulur',
          'Geliştirici dokümantasyonu dev.shopilens.com/tr adresindedir',
        ],
        limitsTitle: 'Görüşmede netleşenler',
        limits: [
          'Program koşullarını ve başvuru adımlarını bu sayfada yayımlamıyoruz; görüşmede sor.',
          'Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
          'Pazaryeri, kargo, e-fatura ve ödeme bağlantılarında kullanılabilen işlemler bağlantıya göre değişir.',
        ],
      },
      {
        type: 'links',
        title: 'Sonraki adımın',
        intro: 'Teknik mimariyi dokümanlardan incele, partner programı için ekibimizle görüşme planla.',
        items: [
          {
            label: 'Görüşme planla',
            href: '/tr/demo/',
            description: 'Demo formunda “Ajans veya geliştirici olarak tema geliştirmek” seçeneğini işaretle; program kapsamını ve müşteri projeni birlikte konuşalım.',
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
        a: 'Evet. ShopiLens’in ajanslar ve geliştiriciler için partner programı vardır. Program koşullarını bu sayfada yayımlamıyoruz; ayrıntılar için demo talep et.',
      },
      {
        q: 'Partner programına nasıl başvururum?',
        a: 'Demo talep formunda “Ajans veya geliştirici olarak tema geliştirmek” seçeneğini işaretle. Program kapsamını ve müşteri projelerin için sonraki adımları görüşmede konuşuruz.',
      },
      {
        q: 'Ajans olarak müşterime sıfırdan özel tema geliştirebilir miyim?',
        a: 'Evet. Hazır projeden veya boş şablondan başlayarak MCP ve CLI araçlarıyla geliştirme kopyası üzerinde özel tema geliştirebilirsin.',
      },
      {
        q: 'Müşterim tema değişikliğini yayından önce kendi ürünleriyle görebilir mi?',
        a: 'Evet. Değişiklik geliştirme kopyasında hazırlanır ve müşterinin gerçek ürünleriyle önizlenir. Yayınlama ayrı bir onay ve yetki gerektirir.',
      },
      {
        q: 'Teknik dokümanlara nereden ulaşırım?',
        a: 'ShopiLens geliştirici dokümantasyonu dev.shopilens.com/tr adresindedir. Rust tabanlı tema motoru, MCP ve CLI konuları orada anlatılır.',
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
      'Ticari ekip: partner başvuru adresi veya formu. Şimdilik /tr/demo/ üzerinden görüşmeye yönlendiriliyor; metin demo formundaki "Ajans veya geliştirici olarak tema geliştirmek" seçeneğinin adını kullanıyor (src/data/pages/demo.ts ile eşit tutulmalı).',
      'Ürün ekibi: ajansın birden çok müşteri mağazasını yönetmesi için panel, rol ve yetki yapısı (strateji belgesindeki "müşteri mağazası yönetimi" anahtar kelimesi bu yüzden kullanılmadı).',
      'Ürün ekibi: ajansın müşteri adına mağaza kurulumu yapıp yapamayacağı; SEO önerisindeki "müşterilerin için mağaza kur" ifadesi teyitsiz olduğu için açıklamadan çıkarıldı.',
      'Ticari ekip: partner dizini, ortak pazarlama, eğitim veya sertifika gibi program faydaları olup olmadığı.',
      'Geliştirici dokümanları ekibi: ajanslara özel başlangıç rehberi bağlantısı (şu an dokümanların ana adresi veriliyor).',
    ],
    editorNote:
      'Hitap ajansa ("sen"), müşteri üçüncü kişi. Program koşulları gelince "Kapsam ve sınırlar" bölümü tabloya (kademe, koşul) çevrilebilir.',
  },
];

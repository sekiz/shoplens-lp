import type { PageContent } from './schema';

/**
 * Ticari sayfalar: Fiyatlar ve Mağaza taşıma.
 * Fiyat, paket adı, limit, deneme ve açık kayıt teyit edilmedi; bu dosyada yer almaz.
 * Kurallar: docs/icerik/editor-kilavuzu.md
 */
export const pages: PageContent[] = [
  {
    path: '/tr/fiyatlar/',
    eyebrow: 'Fiyatlar',
    navLabel: 'Fiyatlar',
    seo: {
      title: 'ShopiLens fiyatları ve paket kapsamı | ShopiLens',
      description:
        'ShopiLens’in vitrin, katalog, entegrasyon ve özel tema kapsamını incele. Paket ve fiyat bilgisini mağazana göre değerlendirmek için demo talep et.',
    },
    h1: 'ShopiLens fiyatları: mağazan için neler gerekiyor?',
    intro:
      'ShopiLens paket ve fiyat bilgisini mağazan üzerinden yaptığımız demo görüşmesinde paylaşıyoruz. Bu sayfada platformun beş ana kapsamını ve görüşmeye gelirken hazırlayacağın dört soruyu bulursun.',
    secondaryCta: { label: 'Platformu incele', href: '/tr/platform/' },
    sections: [
      {
        type: 'cards',
        title: 'ShopiLens neleri kapsar?',
        intro:
          'ShopiLens, satıcıların kendi e-ticaret sitesini kurup pazaryeri, kargo, e-fatura ve ödeme bağlantılarıyla siparişlerini, stoklarını ve satış raporlarını yönettiği Türkçe e-ticaret platformudur. Kapsam beş başlıkta toplanır.',
        items: [
          {
            title: 'Mağaza ve tema',
            body: 'Rust tabanlı tema motoruyla çalışan hazır temalarla vitrinini kurar veya MCP ve CLI ile markana özel tema geliştirirsin. Yayından önce gerçek ürünlerinle önizlersin.',
            link: { label: 'Temaları keşfet', href: '/tr/temalar/' },
          },
          {
            title: 'Katalog ve aktarım',
            body: 'Ürün, varyant ve kategorilerini düzenlersin. CSV veya XLSX dosyanı canlı mağazaya yazmadan önce önizler, sütunları eşleştirir ve hatalı satırları önceden görürsün.',
            link: { label: 'Excel ve CSV ile aktarımı incele', href: '/tr/platform/urun-aktarimi/' },
          },
          {
            title: 'Sipariş ve stok',
            body: 'Siparişi açar, ürünlerini, stok durumunu ve geldiği kanalı aynı kayıtta görürsün. Fatura ve gönderi adımlarını takip eder, ekibin için iç not eklersin.',
            link: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
          },
          {
            title: 'Entegrasyonlar',
            body: 'Banka sanal POS’ları, ödeme hizmetleri, e-fatura, yapay zekâ görsel üretimi ve pazaryeri sağlayıcılarını tek dizinde ararsın. Her sayfada desteklenen işlemler ve aktarım yönü açıkça yazar.',
            link: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Raporlar ve SEO',
            body: 'Satış ve finans özetlerini inceler, sipariş kayıtlarını dışa aktarırsın. Site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
            link: { label: 'SEO ve ölçümlemeyi incele', href: '/tr/platform/seo/' },
          },
        ],
      },
      {
        type: 'cards',
        title: 'Görüşmeden önce neleri hazırlamalısın?',
        intro:
          'Görüşmeyi mağazana göre hazırlamamız için şu dört sorunun yanıtını getir. Bunlar bir fiyat kuralı değildir.',
        items: [
          {
            title: 'Hangi kanallarda satıyorsun?',
            body: 'Kendi siten, kullandığın pazaryerleri ve açmayı düşündüğün kanalları listele. Kanalda kullanılabilen işlemler bağlantıya göre değişir.',
          },
          {
            title: 'Kataloğun ne büyüklükte?',
            body: 'Ürün ve varyant sayını, ürünlerinin bugün hangi dosyada veya sistemde durduğunu not et. Varsa ürün dosyanı görüşmeye getir.',
          },
          {
            title: 'Hangi entegrasyonlara ihtiyacın var?',
            body: 'Çalıştığın pazaryeri, kargo, e-fatura ve ödeme hizmetlerini yaz. Görüşmede her birinin bağlantı kapsamına birlikte bakarız.',
          },
          {
            title: 'Özel tema gerekiyor mu?',
            body: 'Hazır bir temayla mı başlayacaksın, yoksa ajansın veya geliştiricin markana özel bir tema mı hazırlayacak? Yanıtın kurulum planını değiştirir.',
            link: { label: 'Özel tema geliştirmeyi incele', href: '/tr/temalar/ozel-tema/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Paket ve fiyat bilgisini nasıl alırsın?',
        intro: 'ShopiLens paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
        items: [
          {
            title: 'Demo talep et',
            body: 'Formda marka adını, satış yaptığın kanalları ve neyle ilgilendiğini belirt.',
          },
          {
            title: 'Mağazanı birlikte inceleyelim',
            body: 'ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden değerlendiririz. Mevcut bir mağazan varsa ürün dosyanı ve korunması gereken kayıtları da ele alırız.',
          },
          {
            title: 'Paket ve fiyat bilgisini al',
            body: 'İhtiyacın netleşince paket ve fiyat bilgisini görüşmede paylaşırız.',
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bu sayfada bulacakların',
        included: [
          'Platformun kapsadığı beş başlık ve ilgili sayfaların bağlantıları',
          'Görüşmeden önce hazırlaman gereken dört soru',
          'Paket ve fiyat bilgisine ulaşmanın yolu',
        ],
        limitsTitle: 'Bu sayfada olmayanlar',
        limits: [
          'Fiyat ve paket ayrıntısı bu sayfada yayımlanmıyor; demo görüşmesinde paylaşılıyor.',
          'Bir kanalda kullanılabilen işlemler bağlantıya göre değişir; kapsamı ilgili sağlayıcı sayfasından kontrol et.',
          'Mağaza taşıma kapsamı mağazadan mağazaya değişir ve geçiş görüşmesinde belirlenir.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens fiyatları ne kadar?',
        a: 'ShopiLens fiyatları bu sayfada yayımlanmıyor. Paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz; görüşmek için demo talep et.',
      },
      {
        q: 'Görüşmeye hangi bilgilerle gelmeliyim?',
        a: 'ShopiLens demo görüşmesi için satış yaptığın kanalları, ürün ve varyant sayını, kullandığın pazaryeri, kargo, e-fatura ve ödeme hizmetlerini ve tema ihtiyacını hazırla. Varsa ürün dosyanı da getir.',
      },
      {
        q: 'Kullandığım pazaryeri destekleniyor mu?',
        a: 'ShopiLens’in doğrulanmış pazaryeri bağlantıları Trendyol, Hepsiburada ve Etsy’dir. Entegrasyon dizininde sağlayıcını ara; sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.',
      },
      {
        q: 'Mevcut mağazamı taşımak görüşmenin parçası mı?',
        a: 'Evet. ShopiLens geçiş görüşmesinde ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları ele alırız.',
      },
    ],
    closingTitle: 'Paketini mağazan üzerinden konuşalım.',
    related: [
      { label: 'Platform', href: '/tr/platform/', description: 'Mağaza, katalog, sipariş ve raporların nasıl çalıştığını incele.' },
      { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/', description: 'Kullandığın sağlayıcının bağlantı kapsamına bak.' },
      { label: 'Mağaza taşıma', href: '/tr/magaza-tasima/', description: 'Mevcut mağazanı taşımadan önce kapsamı öğren.' },
      { label: 'Demo talep et', href: '/tr/demo/', description: 'Paket ve fiyat bilgisini görüşmede al.' },
    ],
    status: 'needs-data',
    openItems: [
      'Ticari ekip: paket adları ve her paketin kapsamı.',
      'Ticari ekip: paket bedelleri, para birimi, KDV durumu ve faturalama dönemi (aylık / yıllık).',
      'Ticari ekip: paket limitleri (ürün, sipariş, kanal, kullanıcı gibi sınırlar varsa).',
      'Ticari ekip: ek ücretler (kurulum, entegrasyon, komisyon, özel tema, taşıma hizmeti varsa).',
      'Ticari ekip: deneme süresi, açık kayıt ve sözleşme / iptal koşulları hakkında yayımlanabilir bilgi.',
      'SEO: fiyat yayımlanınca başlık ve açıklama güncellenir; o zamana kadar sayfa noindex kalır.',
    ],
    editorNote:
      'Fiyat verisi gelene kadar sayfa "kapsam + görüşmeye hazırlık" sayfası olarak yazıldı. Paket tablosu geldiğinde ikinci bölümün yerine "Paketler" tablosu ve "limit ve ek ücretler" kapsam bölümü eklenir. Ana sayfadaki "Planları incele" bağlantısı bu sayfaya gelir; H1, ana sayfa bölüm başlığını birincil anahtar kelimeyle (ShopiLens fiyatları) birlikte kullanır.',
  },
  {
    path: '/tr/magaza-tasima/',
    eyebrow: 'Mağaza taşıma',
    navLabel: 'Mağaza taşıma',
    seo: {
      title: 'E-ticaret mağaza taşıma ve platform geçişi | ShopiLens',
      description:
        'E-ticaret platformunu değiştirirken SKU ve adreslerini riske atma. Ürünlerini önizleyerek aktar, kanallarını geçiş görüşmesinde planla. Demo talep et.',
    },
    h1: 'Mağazanı sürpriz yaşamadan ShopiLens’e taşı.',
    intro:
      'Yavaşlayan veya şablon sınırına dayanan bir altyapıdan çıkarken en büyük kaygı, ürün verilerinin bozulması ve oturmuş adreslerin kaybolmasıdır. ShopiLens’te ürünlerini CSV veya XLSX dosyasından canlı mağazaya yazmadan önce önizleyerek aktarırsın; kullandığın kanalları ve korunması gereken kayıtları geçiş görüşmesinde tek tek planlarız.',
    secondaryCta: { label: 'Ürün aktarımını incele', href: '/tr/platform/urun-aktarimi/' },
    sections: [
      {
        type: 'table',
        title: 'Hangi veriler taşınır?',
        intro:
          'Ürünlerin, varyantların ve kategorilerin önizlemeli dosya aktarımıyla taşınır. Sipariş geçmişi, müşteri kayıtları ve adresler için genel söz vermiyoruz; her birini geçiş görüşmesinde mağazana göre değerlendiririz.',
        columns: ['Veri türü', 'Durum', 'Nasıl ele alınır'],
        rows: [
          [
            'Ürünler, varyantlar ve kategoriler',
            'Dosya aktarımıyla taşınır',
            'CSV veya XLSX dosyanı canlı mağazaya yazmadan önce önizler, sütunları eşleştirir ve hatalı satırları düzeltirsin. Yeni ürünler pasif eklenir.',
          ],
          [
            'Satış kanalları',
            'Görüşmede ele alınır',
            'Kullandığın pazaryeri, ödeme, e-fatura ve kargo hizmetlerinin desteklenen işlemlerine ve aktarım yönüne entegrasyon dizininden birlikte bakarız.',
          ],
          [
            'Sipariş geçmişi ve müşteri kayıtları',
            'Görüşmede değerlendirilir',
            'Hangi kayıtların korunması gerektiğini sen belirtirsin; taşıma kapsamını geçiş görüşmesinde netleştiririz.',
          ],
          [
            'Sayfa adresleri ve yönlendirmeler',
            'Görüşmede değerlendirilir',
            'Kaybolmaması gereken ürün ve kategori adreslerini birlikte listeleriz. Arama sırası garantisi verilmez.',
          ],
        ],
        note: 'Tablo yalnız doğrulanmış kapsamı gösterir. Görüşmede değerlendirilir yazan satırlar bir taahhüt değildir.',
      },
      {
        type: 'steps',
        title: 'Taşıma hangi adımlarla ilerler?',
        intro: 'Platform geçişi, kapsamı netleştirdiğimiz görüşmeyle başlar ve kontrol ettiğin ürünleri yayına almanla tamamlanır.',
        items: [
          {
            title: 'Geçiş görüşmesini planla',
            body: 'Demo talep formunda “Mevcut mağazamı taşımak” seçeneğini işaretle. Görüşmede ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları tek tek ele alırız.',
          },
          {
            title: 'Ürün dosyanı hazırla',
            body: 'Ürünlerini mevcut sisteminden CSV veya XLSX olarak dışa aktar. Ürün adı, SKU, fiyat ve stok sütunlarının eksiksiz olduğunu kontrol et.',
          },
          {
            title: 'Dosyayı canlıya yazmadan önce önizle',
            body: 'Eklenecek yeni SKU’ları, güncellenecek mevcut kayıtları ve hatalı satırları mağazana yazılmadan önce gör. Sütunları alanlara eşleştir, yeni oluşacak kategori ve özellikleri gözden geçir.',
          },
          {
            title: 'Hataları gider ve pasif olarak aktar',
            body: 'Doğrulama hatalarını giderip aktarımı onayla. Yeni ürünler pasif eklenir; eksik alanları tamamlamadan vitrine çıkmaz.',
          },
          {
            title: 'Kataloğu tamamla, kanallarını bağla',
            body: 'Eksik açıklama, görsel, kategori ve SEO bilgisi olan ürünleri tek ekranda görüp tamamla. Entegrasyon dizininden sağlayıcılarını seçip dört adımda bağla.',
          },
          {
            title: 'Gerçek ürünlerinle önizle ve yayına al',
            body: 'Mağazanı gerçek ürünlerinle gez: ana sayfa, koleksiyon, ürün sayfası. Hazır olan ürünleri ayrı bir adımda yayına al.',
          },
        ],
      },
      { type: 'demo', demo: 'import' },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Yapabildiklerin',
        included: [
          'Ürünlerini CSV veya XLSX dosyasından canlı mağazaya yazmadan önce önizleyerek aktarırsın.',
          'Sütunları ürün adı, SKU, fiyat ve stok gibi alanlara eşleştirirsin.',
          'Hatalı satırları mağazana yazılmadan önce görür, doğrulama hatalarını giderirsin.',
          'Yeni ürünler pasif eklenir; uygun olanları ayrı bir adımda yayına alırsın.',
          'Geçiş görüşmesinde kanallarını ve korunması gereken kayıtları ele alırız.',
        ],
        limitsTitle: 'Sınırlar',
        limits: [
          'Sipariş geçmişi, müşteri kayıtları ve adres yönlendirmeleri için bu sayfada taahhüt verilmez; kapsam görüşmede belirlenir.',
          'Belirli bir platformdan hazır geçiş aracı bu sayfada duyurulmuyor; ürün aktarımı dosya üzerinden yapılır.',
          'Bir kanalda kullanılabilen işlemler bağlantıya göre değişir.',
          'Taşıma süresi ve bedeli burada yer almaz; mağazana göre görüşmede konuşulur.',
          'Platform değişikliğinden sonra arama sırasının korunacağı garanti edilmez.',
        ],
      },
      {
        type: 'split',
        tone: 'dark',
        title: 'Geçiş görüşmesine nasıl hazırlanırsın?',
        body: 'Geçiş görüşmesi, taşıma kapsamını kendi verilerin üzerinden netleştirdiğimiz çalışma toplantısıdır. Üç bilgiyi yanında getirmen yeterli.',
        bullets: [
          'Ürün dosyan: ürünlerin, varyantların ve görsellerin bugünkü hali',
          'Kanal listen: kendi siten, pazaryerleri, kargo, e-fatura ve ödeme hizmetlerin',
          'Korunması gereken kayıtlar: kaybolmaması gereken kayıt ve adresler',
        ],
        link: { label: 'Demo talep et', href: '/tr/demo/' },
      },
    ],
    faq: [
      {
        q: 'Mevcut mağazamı taşımadan önce kapsamı öğrenebilir miyim?',
        a: 'Evet, taşımaya başlamadan önce tüm kapsamı geçiş görüşmesinde birlikte netleştiririz. Ürün dosyanı, kullandığın kanalları ve korunması gereken kayıtları önceden inceleriz.',
      },
      {
        q: 'Ürünlerimi başka platformdan ShopiLens’e taşırken veri kaybı yaşar mıyım?',
        a: 'Ürünlerini mevcut sisteminden CSV veya XLSX olarak dışa aktarırsın; ShopiLens dosyayı mağazana yazmadan önce önizler. Yeni SKU’ları, güncellenecek kayıtları ve hatalı satırları görüp eşleştirmeyi onaylamadan aktarım yapılmaz.',
      },
      {
        q: 'Aktardığım ürünler hemen canlı mağazada görünür mü?',
        a: 'Hayır, dosyadan aktarılan yeni ürünler pasif olarak eklenir. Eksik açıklama, görsel veya SEO alanlarını tamamladıktan sonra hazır ürünleri ayrı bir adımda yayına alırsın.',
      },
      {
        q: 'Sipariş geçmişim ve müşteri kayıtlarım taşınır mı?',
        a: 'Sipariş geçmişi ve müşteri kayıtları için bu sayfada genel bir taahhüt vermiyoruz. Hangi kayıtların korunması gerektiğini geçiş görüşmesinde mağazanın yapısına göre birlikte değerlendiririz.',
      },
      {
        q: 'Platform değiştirince URL adreslerim ve arama sıralamam etkilenir mi?',
        a: 'Arama sırası garantisi verilmez, ancak korunması gereken sayfa adreslerini geçiş görüşmesinde önceden birlikte belirleriz. ShopiLens’te site haritası, canonical adresleri ve yapısal veri platform tarafından yönetilir.',
      },
    ],
    closingTitle: 'Platform geçişini kendi ürün dosyanla birlikte planlayalım.',
    related: [
      { label: 'Excel ve CSV ile aktarım', href: '/tr/platform/urun-aktarimi/', description: 'Önizleme, eşleştirme ve doğrulama adımlarını incele.' },
      { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Aktarımdan sonra eksik alanları tamamla.' },
      { label: 'Pazaryeri entegrasyonları', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Kullandığın pazaryerinin bağlantı kapsamına bak.' },
      { label: 'SEO ve ölçümleme', href: '/tr/platform/seo/', description: 'Platformun yönettiği SEO alanlarını gör.' },
    ],
    status: 'ready',
    openItems: [
      'Ürün ekibi: sipariş geçmişi, müşteri kayıtları ve adres yönlendirmelerinin taşınıp taşınmadığı; taşınıyorsa yöntemi. Onaylanınca tablo ve SSS güncellenir.',
      'Ürün ekibi: aktarım dosyası sınırları (boyut, satır sayısı) ve görsellerin dosyayla nasıl taşındığı.',
      'Ürün ekibi: kaynak platform bazında geçiş kapsamı (SEO planındaki /tr/magaza-tasima/{kaynak} sayfaları için ön koşul).',
      'Ticari ekip: taşıma hizmetinin bedeli ve tahmini süresi; taşımayı kimin yaptığı (satıcı, ShopiLens ekibi veya partner ajans).',
      'Ürün ekibi: örnek aktarım dosyası ve aktarım rehberi bağlantısı (DOC-IMPORT).',
    ],
    editorNote:
      'SEO taslağındaki "URL yönlendirmelerini planlayalım" ifadesi kapsam doğrulanmadığı için açıklamadan çıkarıldı. Kaynak platform adı (ikas, Shopify vb.) bilinçli olarak yazılmadı.',
  },
];

import type { PageContent } from './schema';

const parent = { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' };

export const pages: PageContent[] = [
  /* ------------------------------------------------------------------ */
  /* Pazaryeri                                                           */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/pazaryeri/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'Pazaryeri',
    parent,
    seo: {
      title: 'Pazaryeri entegrasyonu: Trendyol ve Hepsiburada | ShopiLens',
      description:
        'Trendyol, Hepsiburada ve Etsy mağazanı ShopiLens’e dört adımda bağla. Sipariş kanalını tek panelde gör, bağlantı kapsamını bağlamadan önce incele.',
    },
    h1: 'Pazaryeri entegrasyonu: satış kanallarını tek panelde gör.',
    intro:
      'Pazaryeri entegrasyonu, e-ticaret sitenle satış yaptığın pazaryeri arasında veri aktaran bağlantıdır. ShopiLens’te Trendyol, Hepsiburada ve Etsy bağlantıları yayındadır; hangi işlemin desteklendiğini bağlamadan önce sağlayıcı sayfasında açıkça görürsün.',
    secondaryCta: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
    sections: [
      { type: 'demo', demo: 'channels' },
      {
        type: 'split',
        title: 'Pazaryeri bağlantısı sana ne kazandırır?',
        body: 'Pazaryeri bağlantısı, pazaryerindeki satışlarını kendi e-ticaret sitenle aynı panelden izlemeni sağlar. ShopiLens’te bir siparişi açtığında hangi kanaldan geldiğini, ürünleri ve stok durumunu tek ekranda görürsün; fatura ve gönderi adımlarını aynı kayıt üzerinden takip edersin.',
        bullets: [
          'Siparişin geldiği kanalı sipariş ekranında tek bakışta görürsün.',
          'Fatura ve gönderi adımlarını sipariş kaydında takip edersin.',
          'Siparişe ekibin için iç not ekler, stok kaydını kontrol edersin.',
          'Etkin bağlantıları, son senkronu ve dikkat isteyen kayıtları Entegrasyonlar ekranından izlersin.',
        ],
        link: { label: 'Sipariş ve stok yönetimini incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'links',
        title: 'Yayındaki pazaryeri bağlantıları',
        intro: 'Trendyol, Hepsiburada ve Etsy bağlantıları ShopiLens’te yayındadır; n11, Amazon, Çiçeksepeti ve Pazarama hazırlanıyor. Her sağlayıcı sayfasında desteklenen işlemleri ve aktarım yönünü incelersin.',
        items: [
          {
            label: 'Trendyol entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/trendyol/',
            description: 'Trendyol mağazanı dört adımda bağla, paket durumlarını ShopiLens panelinden takip et.',
          },
          {
            label: 'Hepsiburada entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/hepsiburada/',
            description: 'Hepsiburada satıcı hesabını dört adımda bağla; desteklenen işlemleri ve aktarım yönünü sağlayıcı sayfasında incele.',
          },
          {
            label: 'Etsy entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/etsy/',
            description: 'Etsy mağazanı ShopiLens’e bağla; sipariş kanalını ve bağlantı kapsamını sağlayıcı sayfasında gör.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'Pazaryeri bağlantısı dört adımda kurulur',
        intro: 'Karmaşık kurulum beklemek yerine paneldeki aynı dört adımlı akışı izlersin.',
        items: [
          { title: 'Sağlayıcını seç', body: 'Panelde Entegrasyonlar bölümünden yeni bağlantı başlat ve Trendyol, Hepsiburada veya Etsy’yi seç.' },
          { title: 'Kimlik bilgilerini gir', body: 'Pazaryeri satıcı hesabından aldığın API veya mağaza bilgilerini bağlantı ekranına gir.' },
          { title: 'Bağlantıyı test et', body: 'Canlıya almadan önce bağlantının sorunsuz yanıt verdiğini test adımıyla doğrula.' },
          { title: 'Etkinleştir ve senkronu başlat', body: 'Bağlantıyı etkinleştir, ilk senkronu çalıştır ve durumunu Entegrasyonlar ekranından izle.' },
        ],
      },
      {
        type: 'table',
        title: 'Bağlamadan önce sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Sürpriz yaşamamak için pazaryerini bağlamadan önce şu altı noktayı kontrol et.',
        columns: ['Bilgi', 'Kontrol et'],
        rows: [
          ['Gerekli hesap', 'Pazaryerinde hangi satıcı hesabı ve hangi API yetkileri gerekiyor?'],
          ['Desteklenen işlemler', 'Sipariş, ürün, stok ve paket tarafında hangi işlemler bu bağlantıda yer alıyor?'],
          ['Aktarım yönü ve sıklığı', 'Veri pazaryerinden ShopiLens’e mi, ShopiLens’ten pazaryerine mi akıyor?'],
          ['Kurulum akışı', 'Hangi kimlik bilgileri isteniyor, test adımında ne doğrulanıyor?'],
          ['Canlı durum takibi', 'Son senkron zamanı ve dikkat isteyen bağlantılar panelde nasıl izleniyor?'],
          ['Paket kapsamı', 'Bağlantı hangi pakette yer alıyor? Paket bilgisini demo görüşmesinde netleştir.'],
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün yapabildiklerin',
        included: [
          'Trendyol paket durumlarını ShopiLens panelinden takip edersin.',
          'Trendyol, Hepsiburada ve Etsy bağlantılarını dört adımda kurar, bağlantı durumunu tek ekrandan izlersin.',
          'Siparişi açtığında geldiği kanalı, ürünleri ve stok durumunu görürsün.',
        ],
        limitsTitle: 'Bağlantıya göre değişenler ve sınırlar',
        limits: [
          'Kanalda veya pakette kullanılabilen işlemler bağlantıya göre değişir; kapsam her sağlayıcının kendi sayfasında yazar.',
          'Hepsiburada ve Etsy için ayrıntılı işlem kapsamını sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
          'n11, Amazon, Çiçeksepeti ve Pazarama bağlantıları hazırlanıyor ve dizinde “Yakında” etiketiyle listelenir.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi pazaryerleriyle bağlantı kurar?',
        a: 'ShopiLens’te Trendyol, Hepsiburada ve Etsy bağlantıları yayındadır; n11, Amazon, Çiçeksepeti ve Pazarama hazırlanıyor. Her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü açıkça gösterir.',
      },
      {
        q: 'Pazaryerinden gelen siparişleri ShopiLens’te görebilir miyim?',
        a: 'Evet, siparişi açtığında hangi kanaldan geldiğini, ürünleri ve stok durumunu aynı ekranda görürsün. Kanalda kullanılabilen işlemler bağlantıya göre değişir; pazaryerinin sağlayıcı sayfasını incele.',
      },
      {
        q: 'ShopiLens’in Trendyol entegrasyonu neleri kapsar?',
        a: 'ShopiLens’in Trendyol bağlantısı yayındadır ve paket durumlarını doğrudan ShopiLens panelinden takip etmeni sağlar. Diğer işlemlerin güncel kapsamı için Trendyol sağlayıcı sayfasına bak veya demo görüşmesinde sor.',
      },
      {
        q: 'Pazaryeri bağlantısını kurmak için teknik destek gerekir mi?',
        a: 'Hayır, bağlantıyı paneldeki dört adımlı akışla kendin kurarsın: sağlayıcıyı seç, kimlik bilgilerini gir, bağlantıyı test et, etkinleştir ve ilk senkronu başlat.',
      },
      {
        q: 'Pazaryerindeki stokum kendi sitemdeki stokla birlikte güncellenir mi?',
        a: 'Stok aktarımı ve aktarım yönü, seçtiğin pazaryeri bağlantısının desteklediği işlemlere göre değişir. Her pazaryerinin sağlayıcı sayfası kapsamı açıkça yazar; emin olmak için demo görüşmesinde sorabilirsin.',
      },
    ],
    closingTitle: 'Kendi pazaryeri hesabınla görelim.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Siparişi aç, kanalını ve stok durumunu gör.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam bağlantıları.' },
      { label: 'Kargo entegrasyonu', href: '/tr/entegrasyonlar/kargo/', description: 'Hazırlanan kargo bağlantıları ve siparişte gönderi takibi.' },
      { label: 'Excel ve CSV ile ürün aktarımı', href: '/tr/platform/urun-aktarimi/', description: 'Ürün dosyanı mağazaya yazılmadan önce önizle.' },
    ],
    status: 'ready',
    openItems: [
      'Hepsiburada ve Etsy için desteklenen işlem listesi ve aktarım yönü — ürün ve entegrasyon ekibi',
      'Trendyol için paket durumu dışındaki işlemler (sipariş, ürün, stok) ve aktarım sıklığı — ürün ve entegrasyon ekibi',
      'Pazaryeri bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
      'Sıradaki pazaryerleri (n11, Amazon, Çiçeksepeti, Pazarama) yayın sırası — ürün ekibi',
    ],
    editorNote:
      'Stok eşitleme ve anlık senkron iddiası bilerek yazılmadı; işlem kapsamı gelince "Kapsam ve sınırlar" güncellenir.',
  },

  /* ------------------------------------------------------------------ */
  /* Kargo                                                               */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/kargo/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'Kargo',
    parent,
    seo: {
      title: 'Kargo entegrasyonu: gönderi takibi ve kapsam | ShopiLens',
      description:
        'ShopiLens kargo entegrasyonlarının güncel durumunu gör. Sağlayıcılar hazırlanırken sipariş kaydında gönderi takibini nasıl yöneteceğini incele.',
    },
    h1: 'Kargo entegrasyonu: gönderi adımını şeffaf biçimde planla.',
    intro:
      'Kargo entegrasyonu, mağazandaki siparişin gönderi adımını çalıştığın kargo şirketine bağlar. ShopiLens’te kargo sağlayıcı bağlantıları hazırlanıyor; bugün gönderi adımlarını sipariş kaydı içinde takip eder, sağlayıcı açıldığında dört adımda bağlarsın.',
    secondaryCta: { label: 'Hazırlanan kargo sağlayıcılarını gör', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Bugün gönderi adımını ShopiLens’te nasıl takip edersin?',
        body: 'Kargo sağlayıcı bağlantıları henüz yayında olmasa da ShopiLens’te her siparişin gönderi adımını sipariş kaydı içinde takip edersin. Siparişi açtığında ürünlerini, stok durumunu, geldiği kanalı ve gönderi aşamasını tek ekranda görürsün.',
        bullets: [
          'Siparişin hazırlıktan kargoya hangi aşamada olduğunu sipariş ekranında görürsün.',
          'Gönderi notlarını ve ekip içi hatırlatmaları siparişe iç not olarak eklersin.',
          'Trendyol bağlantısı kuruluysa paket durumlarını panelden takip edersin.',
        ],
        link: { label: 'Sipariş ve gönderi adımlarını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'cards',
        title: 'Hazırlanan kargo bağlantıları ve yol haritası',
        intro: 'Entegrasyon dizininde yayındaki bağlantılarla hazırlananları açıkça ayırırız.',
        items: [
          {
            title: 'Dizinde “Yakında” olarak listelenenler',
            body: 'Yurtiçi Kargo, Aras Kargo, MNG Kargo, PTT Kargo, Sürat Kargo ve HepsiJET bağlantıları hazırlanıyor ve entegrasyon dizininde şeffaf biçimde işaretleniyor.',
            link: { label: 'Entegrasyon dizinini incele', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Yayına girdiğinde dört adımlı kurulum',
            body: 'Kargo bağlantıları açıldığında diğer tüm entegrasyonlarla aynı akışla kurulur: sağlayıcıyı seç, anlaşma bilgilerini gir, bağlantıyı test et ve etkinleştir.',
          },
          {
            title: 'Çalıştığın kargo şirketini paylaş',
            body: 'Hangi kargo şirketiyle çalıştığını ve gönderi düzenini demo görüşmesinde bize söyle; mağazanın geçiş planını birlikte netleştirelim.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
        ],
      },
      {
        type: 'table',
        title: 'Kargo bağlantısı değerlendirirken neye bakmalısın?',
        intro: 'Bir kargo bağlantısı yayına girdiğinde sağlayıcı sayfasında şu altı bilgiyi kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Kargo şirketiyle kurumsal anlaşman ve müşteri numaran hazır mı?'],
          ['Desteklenen işlemler', 'Gönderi kaydı, takip numarası ve teslimat durumu: hangileri bu bağlantıda var?'],
          ['Aktarım yönü ve sıklığı', 'Gönderi bilgisi hangi yönde aktarılıyor, durum ne sıklıkla güncelleniyor?'],
          ['Kurulum', 'Bağlantıyı paneldeki dört adımlı akışla test edip etkinleştirebiliyor musun?'],
          ['Paket ve ücret', 'Bağlantı hangi pakette yer alıyor? Kargo ücretin kendi anlaşmana bağlı kalır.'],
          ['Destek', 'Gönderi bilgisi ulaşmadığında hangi kanala başvuruyorsun?'],
        ],
        note: 'Kargo ücretin ve teslimat koşulların kargo şirketiyle yaptığın anlaşmaya bağlıdır; entegrasyon bu koşulları değiştirmez.',
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün ShopiLens’te yapabildiklerin',
        included: [
          'Gönderi adımını ve sipariş aşamalarını sipariş kaydında takip edersin.',
          'Trendyol bağlantısı üzerinden paket durumlarını panelden izlersin.',
          'Hazırlanan kargo sağlayıcılarını entegrasyon dizininde görürsün.',
        ],
        limitsTitle: 'Henüz yayında olmayanlar',
        limits: [
          'Kargo sağlayıcı bağlantıları henüz yayında değildir; Yurtiçi Kargo, Aras Kargo, MNG Kargo, PTT Kargo, Sürat Kargo ve HepsiJET hazırlanıyor.',
          'Her sağlayıcının destekleyeceği işlemler (gönderi kaydı, takip numarası vb.) bağlantı yayına girdiğinde kendi sayfasında açıklanır.',
          'Listede olmayan bir kargo şirketi için destek varsayma; demo görüşmesinde sor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens kargo entegrasyonları şu an yayında mı?',
        a: 'Hayır, kargo sağlayıcı bağlantıları henüz yayında değildir ve hazırlanıyor. Yurtiçi Kargo, Aras Kargo, MNG Kargo, PTT Kargo, Sürat Kargo ve HepsiJET entegrasyon dizininde “Yakında” etiketiyle yer alır.',
      },
      {
        q: 'Kargo bağlantısı açılana kadar gönderilerimi nasıl takip ederim?',
        a: 'ShopiLens’te siparişi açıp ürünlerini, stok durumunu, fatura ve gönderi adımlarını aynı kayıtta takip edersin. Trendyol mağazan bağlıysa paket durumlarını panelden izlemeye devam edersin.',
      },
      {
        q: 'Kargo entegrasyonu için kargo şirketiyle anlaşmam gerekir mi?',
        a: 'Evet, kargo ücretin ve teslimat koşulların kargo şirketiyle yaptığın anlaşmaya bağlıdır. Bağlantı için gereken hesap bilgileri, ilgili sağlayıcı yayına girdiğinde kendi sayfasında yer alır.',
      },
      {
        q: 'Çalıştığım kargo şirketi listede yoksa ne yapmalıyım?',
        a: 'Demo görüşmesinde çalıştığın kargo şirketini paylaş. Mevcut gönderi akışını ve ShopiLens’teki planlanan bağlantıları görüşmede netleştiririz.',
      },
    ],
    closingTitle: 'Gönderi akışını kendi siparişlerinle konuşalım.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Siparişin hangi aşamada olduğunu gör.' },
      { label: 'Pazaryeri entegrasyonu', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Trendyol, Hepsiburada ve Etsy bağlantılarını incele.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Paraşüt ve pazaryeri e-fatura bağlantılarını gör.' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Yayındaki ve hazırlanan tüm bağlantıları ara.' },
    ],
    status: 'ready',
    openItems: [
      'Kargo sağlayıcılarının yayın takvimi ve işlem kapsamı (gönderi kaydı, takip numarası, durum güncellemesi) — ürün ve entegrasyon ekibi',
      'Kargo bağlantılarında aktarım yönü ve güncelleme sıklığı — ürün ve entegrasyon ekibi',
      'Kargo bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      'Kargo sağlayıcılarının henüz yayında olmadığı (soon) 28.11.2026 panel doğrulamasına göre açıkça belirtildi.',
  },

  /* ------------------------------------------------------------------ */
  /* E-fatura                                                            */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/e-fatura/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'E-fatura',
    parent,
    seo: {
      title: 'E-fatura entegrasyonu: Paraşüt ve pazaryeri | ShopiLens',
      description:
        'Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam hesaplarını ShopiLens’e dört adımda bağla. Fatura adımını siparişte takip et, kapsamı incele.',
    },
    h1: 'E-fatura entegrasyonu: fatura adımını siparişte takip et.',
    intro:
      'E-fatura entegrasyonu, mağazandaki siparişin fatura adımını kullandığın fatura veya ön muhasebe hizmetine bağlar. ShopiLens’te Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam bağlantıları yayındadır.',
    secondaryCta: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'E-fatura ve ön muhasebe bağlantısı ne işe yarar?',
        body: 'E-fatura ve ön muhasebe bağlantısı, siparişlerinin fatura adımını ayrı ekranlara dağılmadan sipariş kaydında izlemeni sağlar. ShopiLens’te siparişi açtığında ürün, stok ve gönderi bilgisiyle birlikte fatura adımını da görürsün; kullanılabilen işlemler bağladığın hizmete göre değişir.',
        bullets: [
          'Fatura adımını doğrudan sipariş kaydında takip edersin.',
          'Bağlantı durumunu ve son senkron zamanını Entegrasyonlar ekranından izlersin.',
          'Satış ve finans özetlerini raporlar ekranında inceleyip sipariş kayıtlarını dışa aktarırsın.',
        ],
        link: { label: 'Siparişte fatura adımını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'links',
        title: 'Yayındaki e-fatura ve ön muhasebe bağlantıları',
        intro: 'ShopiLens entegrasyon dizininde dört fatura ve ön muhasebe bağlantısı yayındadır. Desteklenen kapsamı her sağlayıcının kendi sayfasında incele.',
        items: [
          {
            label: 'Paraşüt',
            href: '/tr/entegrasyonlar/e-fatura/parasut/',
            description: 'Paraşüt hesabını ShopiLens’e dört adımda bağla, ön muhasebe akışını tek yerden izle.',
          },
          {
            label: 'Paraşüt (muhasebe ve stok)',
            href: '/tr/entegrasyonlar/e-fatura/parasut-muhasebe-stok/',
            description: 'Paraşüt muhasebe ve stok bağlantısının kapsamını sağlayıcı sayfasında incele.',
          },
          {
            label: 'Trendyol E-Faturam',
            href: '/tr/entegrasyonlar/e-fatura/trendyol-e-faturam/',
            description: 'Trendyol E-Faturam hesabını bağla, fatura adımını siparişte takip et.',
          },
          {
            label: 'Hepsiburada e-Faturam',
            href: '/tr/entegrasyonlar/e-fatura/hepsiburada-e-faturam/',
            description: 'Hepsiburada e-Faturam hesabını bağla, fatura adımını siparişte takip et.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'E-fatura bağlantısı dört adımda kurulur',
        intro: 'Kullandığın fatura veya ön muhasebe hesabını paneldeki aynı dört adımlı akışla bağlarsın.',
        items: [
          { title: 'Sağlayıcını seç', body: 'Entegrasyonlar ekranında yeni bağlantı başlat ve Paraşüt, Trendyol E-Faturam veya Hepsiburada e-Faturam’ı seç.' },
          { title: 'Kimlik bilgilerini gir', body: 'Fatura veya ön muhasebe hesabından aldığın bağlantı bilgilerini gir.' },
          { title: 'Bağlantıyı test et', body: 'Etkinleştirmeden önce bağlantının çalıştığını test adımıyla doğrula.' },
          { title: 'Etkinleştir ve senkronu başlat', body: 'Bağlantıyı etkinleştir, ilk senkronu başlat ve dikkat isteyen durumları tek ekrandan izle.' },
        ],
      },
      {
        type: 'table',
        title: 'Bağlamadan önce sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Fatura bağlantısını kurmadan önce şu altı bilgiyi kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Paraşüt veya pazaryeri e-fatura hizmetinde etkin hesabın ve bağlantı bilgilerin hazır mı?'],
          ['Belge ve işlem kapsamı', 'E-fatura, e-arşiv, iptal veya iade adımlarından hangileri bu bağlantıda destekleniyor?'],
          ['Aktarım yönü', 'Sipariş bilgisi fatura hizmetine nasıl aktarılıyor, fatura durumu siparişe nasıl yansıyor?'],
          ['Mali müşavir hazırlığı', 'Mükellefiyet durumuna göre hangi belge türünü kesmen gerektiğini netleştirdin mi?'],
          ['Paket ve ücret', 'Bağlantı hangi ShopiLens paketinde yer alıyor? Kontör veya hizmet ücreti sağlayıcıya aittir.'],
          ['Destek', 'Fatura oluşmadığında ShopiLens’e mi, fatura hizmetine mi başvuruyorsun?'],
        ],
        note: 'Hangi belgeyi düzenlemen gerektiği vergi mevzuatına ve mükellefiyet durumuna bağlıdır; bunu mali müşavirinle netleştir.',
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün ShopiLens’te yapabildiklerin',
        included: [
          'Paraşüt, Paraşüt (muhasebe ve stok), Trendyol E-Faturam ve Hepsiburada e-Faturam bağlantılarını dört adımda kurarsın.',
          'Fatura adımını doğrudan sipariş kaydında takip edersin.',
          'Bağlantı durumunu ve son senkronu Entegrasyonlar ekranında izlersin.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Faturanın hangi adımda ve nasıl oluştuğu seçtiğin hizmete göre değişir; kapsamı sağlayıcı sayfasında kontrol et.',
          'E-arşiv fatura kapsamını bu sayfada genel olarak belirtmiyoruz; sağlayıcı sayfasına bak veya demo görüşmesinde sor.',
          'Bu sayfa vergi danışmanlığı değildir; DİA, Logo, Mikro ve Netsis gibi ERP bağlantıları henüz hazırlanıyor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi e-fatura ve ön muhasebe hizmetleriyle çalışır?',
        a: 'ShopiLens’te Paraşüt, Paraşüt (muhasebe ve stok), Trendyol E-Faturam ve Hepsiburada e-Faturam bağlantıları yayındadır. Her bağlantının desteklediği işlemler kendi sağlayıcı sayfasında yazar.',
      },
      {
        q: 'ShopiLens ile e-arşiv fatura düzenleyebilir miyim?',
        a: 'E-arşiv fatura kapsamı bağladığın fatura hizmetine göre değişir. Kullandığın sağlayıcının sayfasındaki kapsamı incele veya demo görüşmesinde sor.',
      },
      {
        q: 'Sipariş geldiğinde fatura kendiliğinden kesilir mi?',
        a: 'Faturanın hangi adımda ve nasıl oluştuğu seçtiğin bağlantıya göre değişir. ShopiLens’te fatura adımını sipariş kaydında takip edersin; ayrıntıları sağlayıcı sayfasında veya demo görüşmesinde netleştirebilirsin.',
      },
      {
        q: 'Kullandığım e-fatura entegratörü listede yoksa ne yapmalıyım?',
        a: 'Demo görüşmesinde kullandığın entegratörü veya muhasebe yazılımını paylaş. Bugün sipariş kayıtlarını dışa aktarıp kendi yazılımında kullanabilir, yeni bağlantılar hakkında güncel bilgi alabilirsin.',
      },
    ],
    closingTitle: 'Fatura akışını kendi siparişlerinle konuşalım.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Fatura ve gönderi adımlarını siparişte takip et.' },
      { label: 'ERP entegrasyonları', href: '/tr/entegrasyonlar/erp/', description: 'Hazırlanan DİA, Logo, Mikro ve Netsis bağlantıları.' },
      { label: 'Satış ve finans raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktar.' },
      { label: 'Sanal POS ve ödeme', href: '/tr/entegrasyonlar/odeme/', description: 'Banka sanal POS’ları ve ödeme hizmetleri.' },
    ],
    status: 'ready',
    openItems: [
      'Paraşüt, Trendyol E-Faturam ve Hepsiburada e-Faturam için ayrıntılı işlem kapsamı — ürün ve entegrasyon ekibi',
      'E-arşiv fatura kapsamı: destekleniyor mu, hangi sağlayıcıda — ürün ve entegrasyon ekibi',
      'Faturanın siparişin hangi adımında ve nasıl oluştuğu — ürün ekibi',
      'Fatura bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      '28.11.2026 panel doğrulamasıyla canlı sağlayıcılar (Paraşüt, Trendyol E-Faturam, Hepsiburada e-Faturam) eklendi. Yasal eşik ve "otomatik fatura" ifadesi bilerek yazılmadı.',
  },

  /* ------------------------------------------------------------------ */
  /* Ödeme                                                               */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/odeme/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'Ödeme',
    parent,
    seo: {
      title: 'Sanal POS ve e-ticaret ödeme entegrasyonu | ShopiLens',
      description:
        'Yerli banka sanal POS’ları ve iyzico, PayTR, PayU gibi ödeme hizmetlerini ShopiLens’e dört adımda bağla. Canlı sağlayıcı listesini dizinde incele.',
    },
    h1: 'Sanal POS ve ödeme entegrasyonu: mağazanın ödeme adımını bağla.',
    intro:
      'Ödeme entegrasyonu, e-ticaret sitenin ödeme adımını çalıştığın bankanın sanal POS’una veya bir ödeme kuruluşuna bağlar. ShopiLens’te yerli banka sanal POS’ları ve Türkiye’deki ödeme hizmetleri yayındadır; bağlantını dört adımda kurup test edersin.',
    secondaryCta: { label: 'Ödeme sağlayıcını dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Sanal POS ve ödeme bağlantısı ne işe yarar?',
        body: 'Ödeme bağlantısı, müşterinin e-ticaret sitende kartla ödeme yapmasını seçtiğin banka sanal POS’u veya ödeme hizmeti üzerinden yürütür. Komisyon oranı ve hesaba geçiş koşullarını doğrudan banka veya ödeme kuruluşuyla yaptığın sözleşme belirler; ShopiLens bu oranlara müdahale etmez.',
        bullets: [
          'Çalıştığın bankanın sanal POS’unu veya tercih ettiğin ödeme kuruluşunu doğrudan bağlarsın.',
          'Komisyon ve valör koşulları kendi üye iş yeri sözleşmene göre işler.',
          'Etkin ödeme bağlantılarını ve durumlarını Entegrasyonlar ekranından izlersin.',
        ],
        link: { label: 'E-ticaret sitesi kurulumunu incele', href: '/tr/platform/e-ticaret-sitesi/' },
      },
      {
        type: 'cards',
        title: 'Yayındaki ödeme bağlantı türleri',
        intro: 'Güncel listenin tamamını entegrasyon dizininde adıyla arayabilirsin.',
        items: [
          {
            title: 'Banka sanal POS’ları',
            body: 'Akbank, Garanti BBVA, İş Bankası, Yapı Kredi, Ziraat Bankası, QNB Finansbank, Halkbank, Vakıfbank, Denizbank, ING Bank, TEB, Kuveyt Türk, Albaraka Türk, Türkiye Finans, Şekerbank, Anadolubank ve Alternatif Bank (Akbank ve QNB Finansbank için NestPay dahil).',
            link: { label: 'Banka POS listesini dizinde gör', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Ödeme hizmetleri',
            body: 'iyzico, PayTR, PayU, ParamPos, Moka, Hepsipay, iPara, Lidio, Paratika, Payten MSU, QNBpay, ZiraatPay, VakıfPayS, Tami, Tosla, Ahlpay, Cardplus, IQmoney, Parolapara, PayBull ve Vepara.',
            link: { label: 'Ödeme hizmetlerini dizinde gör', href: '/tr/entegrasyonlar/' },
          },
          {
            title: 'Satış ve finans özetleri',
            body: 'Mağazandaki satış ve finans özetlerini raporlar ekranında inceler, muhasebe ve kontrol için sipariş kayıtlarını dışa aktarırsın.',
            link: { label: 'Satış raporlarını incele', href: '/tr/platform/raporlar/' },
          },
        ],
      },
      {
        type: 'steps',
        title: 'Ödeme bağlantısı dört adımda kurulur',
        intro: 'Banka sanal POS’un veya ödeme kuruluşun için aynı dört adımlı kurulum akışını kullanırsın.',
        items: [
          { title: 'Sağlayıcını seç', body: 'Panelde Entegrasyonlar bölümünden yeni bağlantı başlat ve bankanı veya ödeme kuruluşunu seç.' },
          { title: 'Kimlik bilgilerini gir', body: 'Onaylı üye iş yeri hesabından aldığın API veya POS bilgilerini gir.' },
          { title: 'Bağlantıyı test et', body: 'Canlıya almadan önce bağlantının çalıştığını test adımıyla doğrula.' },
          { title: 'Etkinleştir ve izle', body: 'Bağlantıyı etkinleştir ve durumunu Entegrasyonlar ekranından takip et.' },
        ],
      },
      {
        type: 'table',
        title: 'Bağlamadan önce sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Ödeme altyapını seçerken ve bağlarken şu altı noktayı kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Bankada veya ödeme hizmetinde onaylı üye iş yeri hesabın ve API bilgilerin hazır mı?'],
          ['Desteklenen işlemler', 'Ödeme yöntemleri, taksit ve iade tarafında hangi işlemler bu sağlayıcıda destekleniyor?'],
          ['Aktarım yönü', 'Ödeme sonucu sipariş kaydına nasıl yansıyor, iade süreci nereden yürütülüyor?'],
          ['Kurulum ve test', 'Bağlantıyı canlıya almadan önce test adımıyla doğrulayabiliyor musun?'],
          ['Paket ve komisyon', 'Ödeme kuruluşunun komisyon oranı nedir; bağlantı hangi ShopiLens paketinde yer alıyor?'],
          ['Destek', 'Ödeme alınamadığında banka/ödeme kuruluşuna mı, ShopiLens’e mi başvuruyorsun?'],
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün ShopiLens’te yapabildiklerin',
        included: [
          'Yerli banka sanal POS’larını ve Türkiye’deki ödeme hizmetlerini dört adımda bağlarsın.',
          'Entegrasyon dizininde çalıştığın bankayı veya ödeme kuruluşunu adıyla ararsın.',
          'Bağlantı durumunu Entegrasyonlar ekranından, satış özetlerini raporlar ekranından izlersin.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Ödeme yöntemleri, taksit ve iade kapsamı seçtiğin banka veya ödeme hizmetine göre değişir.',
          'Komisyon oranı ve hesaba geçiş süresi ödeme kuruluşuyla yaptığın sözleşmeye bağlıdır; ShopiLens belirlemez.',
          'Üye iş yeri onayı ve başvuru süreci doğrudan seçtiğin banka veya ödeme hizmeti üzerinden yürür.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi banka sanal POS’ları ve ödeme hizmetleriyle çalışır?',
        a: 'ShopiLens’te Akbank, Garanti BBVA, İş Bankası, Yapı Kredi, Ziraat Bankası ve QNB Finansbank dahil yerli banka sanal POS’ları ile iyzico, PayTR, PayU, ParamPos ve Moka gibi ödeme hizmetleri yayındadır. Güncel listenin tamamı entegrasyon dizinindedir.',
      },
      {
        q: 'Kendi bankamın sanal POS’unu ShopiLens’e bağlayabilir miyim?',
        a: 'Evet. Çalıştığın bankanın onaylı sanal POS hesabıyla paneldeki dört adımlı akışı izleyip bağlantıyı kurabilirsin. Bankanın listede yer alıp almadığını entegrasyon dizininde adıyla kontrol et.',
      },
      {
        q: 'Ödeme entegrasyonu için ayrı bir üye iş yeri hesabı gerekir mi?',
        a: 'Evet, ödeme alabilmek için seçtiğin bankada veya ödeme kuruluşunda onaylı bir üye iş yeri hesabın olmalıdır. Gerekli kimlik bilgilerini bu hesaptan alıp ShopiLens’e girersin.',
      },
      {
        q: 'Komisyon oranlarını ShopiLens mi belirler?',
        a: 'Hayır. Komisyon oranı ve hesaba geçiş koşulları, banka veya ödeme hizmetiyle yaptığın sözleşmeye bağlıdır. ShopiLens paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
      },
    ],
    closingTitle: 'Ödeme adımını kendi mağazanla konuşalım.',
    related: [
      { label: 'E-ticaret sitesi', href: '/tr/platform/e-ticaret-sitesi/', description: 'Hazır temalarla kendi mağazanı kur.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Paraşüt ve pazaryeri e-fatura bağlantıları.' },
      { label: 'Satış ve finans raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele.' },
      { label: 'Fiyatlar', href: '/tr/fiyatlar/', description: 'Paket ve fiyat bilgisini nasıl alacağını gör.' },
    ],
    status: 'ready',
    openItems: [
      'Her ödeme sağlayıcısı için desteklenen işlem listesi (taksit, iade, saklı kart vb.) — ürün ve entegrasyon ekibi',
      'Ödeme sonucunun siparişe yansıma ve test ödemesi akışı ayrıntıları — ürün ekibi',
      'Ödeme bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      '28.11.2026 panel doğrulamasıyla banka sanal POS’ları ve ödeme hizmetleri eklendi. Sağlayıcıya özel taksit/iade iddiası yazılmadı.',
  },

  /* ------------------------------------------------------------------ */
  /* Yapay zekâ                                                          */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/yapay-zeka/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'Yapay zekâ',
    parent: { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' },
    seo: {
      title: 'Yapay zekâ ürün görseli entegrasyonları | ShopiLens',
      description:
        'Google Gemini, OpenAI veya Wiro hesabını ShopiLens’e dört adımda bağla. Ürün görsellerini kataloğunla aynı panelde üret, yayından önce kontrol et.',
    },
    h1: 'Yapay zekâ entegrasyonu: ürün görsellerini panelden üret.',
    intro:
      'Yapay zekâ görsel üretim bağlantısı, kendi Google Gemini, OpenAI veya Wiro hesabını ShopiLens paneline bağlamanı sağlar. Ürün görsellerini kataloğunla aynı yerde üretir, yayına almadan önce ürünle uyumunu kendin onaylarsın.',
    secondaryCta: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Yapay zekâ görsel bağlantısı ne işe yarar?',
        body: 'Yapay zekâ bağlantısı, harici araçlar arasında dosya taşımadan ürün kataloğunla aynı panelde görsel üretmeni sağlar. Hangi görsel üretim sağlayıcısını kullanacağını sen seçer, kendi API anahtarınla bağlanırsın.',
        bullets: [
          'Bağlantı kendi sağlayıcı hesabınla kurulur; kullanım ücreti doğrudan o hesaba yansır.',
          'Üretilen hiçbir görsel senin onayın olmadan yayına girmez.',
          'Bağlantı durumunu Entegrasyonlar ekranından tek bakışta izlersin.',
        ],
        link: { label: 'Ürün ve katalog yönetimini incele', href: '/tr/platform/urun-katalog/' },
      },
      {
        type: 'links',
        title: 'Yayındaki yapay zekâ görsel bağlantıları',
        intro: 'ShopiLens’te üç görsel üretim sağlayıcısı yayındadır. Kullandığın hizmeti seçip kapsamını incele.',
        items: [
          {
            label: 'Google Gemini Görsel',
            href: '/tr/entegrasyonlar/yapay-zeka/google-gemini/',
            description: 'Google Gemini hesabını bağla, ürün görsellerin için yapay zekâ ile görsel üret.',
          },
          {
            label: 'OpenAI Görsel Üretimi',
            href: '/tr/entegrasyonlar/yapay-zeka/openai/',
            description: 'OpenAI hesabını bağla, ürün kataloğunla aynı panelde görsel üret.',
          },
          {
            label: 'Wiro',
            href: '/tr/entegrasyonlar/yapay-zeka/wiro/',
            description: 'Wiro hesabını ShopiLens’e bağla, görsel üretimini panelden yönet.',
          },
        ],
      },
      {
        type: 'steps',
        title: 'Yapay zekâ bağlantısı dört adımda kurulur',
        items: [
          { title: 'Sağlayıcını seç', body: 'Panelde Entegrasyonlar bölümünden yeni bağlantı başlat ve Google Gemini, OpenAI veya Wiro’yu seç.' },
          { title: 'Kimlik bilgilerini gir', body: 'Sağlayıcı hesabından aldığın API anahtarını bağlantı ekranına gir.' },
          { title: 'Bağlantıyı test et', body: 'Etkinleştirmeden önce bağlantının çalıştığını test adımıyla doğrula.' },
          { title: 'Etkinleştir', body: 'Bağlantıyı etkinleştir ve ürün görsellerin için kullanmaya başla.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün yapabildiklerin',
        included: [
          'Google Gemini, OpenAI ve Wiro hesaplarını dört adımda panele bağlarsın.',
          'Ürün görsellerin için yapay zekâ ile görsel üretir, yayından önce kontrol edersin.',
          'Bağlantı durumunu Entegrasyonlar ekranından izlersin.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Görsel üretim ücretleri ShopiLens paket fiyatına dahil değildir; sağlayıcındaki kendi hesabına yansır.',
          'Üretilen görselin ürünü doğru yansıttığını yayından önce kontrol etmek senin sorumluluğundadır.',
          'Üretilen görsellerin kullanım koşulları için seçtiğin sağlayıcının hizmet şartlarına bak.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’te yapay zekâ ile ürün görseli üretebilir miyim?',
        a: 'Evet. ShopiLens’e kendi Google Gemini, OpenAI veya Wiro hesabını dört adımda bağlayıp ürün görsellerin için yapay zekâ ile görsel üretebilirsin.',
      },
      {
        q: 'Yapay zekâ görsel üretimi ShopiLens paketine dahil mi?',
        a: 'Bağlantıyı ShopiLens panelinden kurarsın; görsel üretiminin kullanım ücreti doğrudan seçtiğin sağlayıcıdaki kendi hesabına yansır.',
      },
      {
        q: 'Üretilen görseller doğrudan mağazada yayına mı girer?',
        a: 'Hayır. Üretilen görseli ürünle uyumu açısından kontrol edip yayına almak tamamen senin onayına bağlıdır.',
      },
    ],
    closingTitle: 'Görsel üretimini kendi kataloğunla deneyelim.',
    related: [
      { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/', description: 'Eksik görseli olan ürünleri bul ve tamamla.' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Yayındaki tüm bağlantıları ara.' },
      { label: 'Özel tema ve MCP', href: '/tr/temalar/ozel-tema/', description: 'MCP ve CLI ile geliştirme akışını incele.' },
    ],
    status: 'ready',
    openItems: [
      'Görsel üretiminin panelde hangi ekrandan kullanıldığı ve üretilen görselin kataloğa nasıl eklendiği — ürün ekibi',
      'Desteklenen görsel türleri ve sınırlar — ürün ekibi',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* ERP                                                                 */
  /* ------------------------------------------------------------------ */
  {
    path: '/tr/entegrasyonlar/erp/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'ERP',
    parent: { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' },
    seo: {
      title: 'ERP entegrasyonları: DİA, Logo, Mikro, Netsis | ShopiLens',
      description:
        'ShopiLens ERP entegrasyonları (DİA, Logo, Mikro, Netsis) hazırlanıyor. Bugün Paraşüt’ü bağla veya sipariş kayıtlarını dışa aktar; kapsamı incele.',
    },
    h1: 'ERP entegrasyonu: muhasebe ve stok yazılımını planla.',
    intro:
      'ERP entegrasyonu, mağazandaki satış ve stok kayıtlarını kullandığın muhasebe veya ERP yazılımına bağlar. ShopiLens’te DİA, Logo, Mikro ve Netsis bağlantıları hazırlanıyor; bugün ön muhasebe için Paraşüt’ü bağlayabilir veya sipariş kayıtlarını dışa aktarabilirsin.',
    secondaryCta: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'ERP bağlantısı ne işe yarar?',
        body: 'ERP bağlantısı, e-ticaret mağazandaki satış kayıtları ile muhasebe ve stok tarafında kullandığın kurumsal yazılımı ortak veride buluşturur. Hangi bilginin hangi yönde aktarılacağı sağlayıcıya göre değişir; her bağlantı yayına girdiğinde kapsamı kendi sayfasında açıkça yazar.',
        link: { label: 'Yayındaki e-fatura ve muhasebe bağlantılarını incele', href: '/tr/entegrasyonlar/e-fatura/' },
      },
      {
        type: 'cards',
        title: 'ERP bağlantıları yayına girene kadar ne yapabilirsin?',
        intro: 'DİA, Logo, Mikro ve Netsis hazırlanırken operasyonunu aksatmadan sürdürebileceğin üç yol vardır.',
        items: [
          {
            title: 'Paraşüt’ü bugün bağla',
            body: 'Ön muhasebe tarafında Paraşüt ve Paraşüt (muhasebe ve stok) bağlantıları bugün yayındadır; dört adımda kurup izleyebilirsin.',
            link: { label: 'Paraşüt bağlantısını incele', href: '/tr/entegrasyonlar/e-fatura/parasut/' },
          },
          {
            title: 'Sipariş kayıtlarını dışa aktar',
            body: 'Raporlar ekranında satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktarıp kendi muhasebe yazılımında kullan.',
            link: { label: 'Satış raporlarını incele', href: '/tr/platform/raporlar/' },
          },
          {
            title: 'ERP ihtiyacını demo görüşmesinde paylaş',
            body: 'Kullandığın ERP yazılımını ve hangi verinin hangi yönde taşınmasını istediğini söyle; geçiş planını birlikte netleştirelim.',
            link: { label: 'Demo talep et', href: '/tr/demo/' },
          },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün yapabildiklerin',
        included: [
          'Ön muhasebe için Paraşüt hesabını dört adımda bağlarsın.',
          'Sipariş kayıtlarını dışa aktarıp mevcut muhasebe veya ERP akışında kullanırsın.',
          'Hazırlanan ERP sağlayıcılarını entegrasyon dizininde görürsün.',
        ],
        limitsTitle: 'Henüz yayında olmayanlar',
        limits: [
          'DİA, Logo, Mikro ve Netsis bağlantıları henüz yayında değildir ve dizinde “Yakında” etiketiyle yer alır.',
          'Her ERP bağlantısının destekleyeceği işlemler ve aktarım yönü, bağlantı yayına girdiğinde kendi sayfasında açıklanır.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens’in Logo, DİA, Mikro veya Netsis entegrasyonu var mı?',
        a: 'DİA, Logo, Mikro ve Netsis bağlantıları hazırlanıyor ve entegrasyon dizininde “Yakında” etiketiyle görünüyor. Bugün yayında olan ön muhasebe bağlantısı Paraşüt’tür.',
      },
      {
        q: 'ERP bağlantısı yayına girene kadar verimi nasıl aktarırım?',
        a: 'ShopiLens’te satış ve finans özetlerini inceleyip sipariş kayıtlarını dışa aktarabilir, mevcut muhasebe yazılımında çalışmaya devam edebilirsin.',
      },
      {
        q: 'Kullandığım ERP yazılımı listede yoksa ne yapmalıyım?',
        a: 'Demo görüşmesinde kullandığın yazılımı ve aktarmak istediğin kayıtları paylaş. ShopiLens’e yeni bağlantılar ekleniyor; mevcut seçenekleri birlikte değerlendiririz.',
      },
    ],
    closingTitle: 'ERP ihtiyacını birlikte konuşalım.',
    related: [
      { label: 'E-fatura ve muhasebe', href: '/tr/entegrasyonlar/e-fatura/', description: 'Yayındaki Paraşüt ve pazaryeri e-fatura bağlantıları.' },
      { label: 'Satış raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetleri, sipariş dışa aktarma.' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Yayındaki ve hazırlanan tüm bağlantılar.' },
    ],
    status: 'ready',
    openItems: [
      'ERP bağlantılarının (DİA, Logo, Mikro, Netsis) yayın sırası ve kapsamı — ürün ekibi',
      'Dışa aktarılan sipariş dosyasının biçimi — ürün ekibi',
    ],
  },
];

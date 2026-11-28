import type { PageContent } from './schema';

const parent = { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' };

const genericProviderNote = 'Desteklenen işlemleri ve aktarım yönünü bağlantı sayfasında incele.';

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
      title: 'Pazaryeri entegrasyonu: sipariş ve stok | ShopiLens',
      description:
        'Satış yaptığın pazaryerini mağazana bağla. Trendyol, Hepsiburada ve Etsy bağlantılarının desteklediği işlemleri ve aktarım yönünü ShopiLens’te incele.',
    },
    h1: 'Pazaryeri entegrasyonu: satış yaptığın kanalı mağazana bağla.',
    intro:
      'Pazaryeri entegrasyonu, e-ticaret sitenle bir pazaryeri arasında ürün, stok veya sipariş bilgisini aktaran bağlantıdır. Kullandığın pazaryerini seç, bağlantının kapsamını incele.',
    secondaryCta: { label: 'Entegrasyon dizinine git', href: '/tr/entegrasyonlar/' },
    sections: [
      { type: 'demo', demo: 'channels' },
      {
        type: 'split',
        title: 'Pazaryeri bağlantısı ne işe yarar?',
        body: 'Pazaryeri bağlantısı, pazaryerindeki satışını kendi mağazanla aynı panelden izlemeni sağlar. ShopiLens’te bir siparişi açtığında hangi kanaldan geldiğini, ürünlerini ve stok durumunu görürsün. Kanalda veya pakette kullanabileceğin işlemler bağlantıya göre değişir; bu yüzden her pazaryerinin kendi sayfası vardır.',
        bullets: [
          'Siparişin geldiği kanalı sipariş ekranında görürsün.',
          'Fatura ve gönderi adımlarını siparişte takip edersin.',
          'Siparişe iç not ekler, stok kaydını kontrol edersin.',
        ],
        link: { label: 'Pazaryeri siparişlerini takip et', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'links',
        title: 'Bağlanabildiğin pazaryerleri',
        intro: 'Aşağıdaki pazaryerleri için bağlantı sayfası hazır. Her sayfa desteklenen işlemleri ve aktarım yönünü gösterir.',
        items: [
          {
            label: 'Trendyol entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/trendyol/',
            description: 'Paket durumlarını ShopiLens panelinden takip et.',
          },
          {
            label: 'Hepsiburada entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/hepsiburada/',
            description: genericProviderNote,
          },
          {
            label: 'Etsy entegrasyonu',
            href: '/tr/entegrasyonlar/pazaryeri/etsy/',
            description: genericProviderNote,
          },
        ],
      },
      {
        type: 'table',
        title: 'Pazaryeri sayfasında neye bakmalısın?',
        intro: 'Bağlamadan önce şu altı bilgiyi kontrol et. Sayfada bulamadığın bilgiyi demo görüşmesinde sor.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Pazaryerinde hangi satıcı hesabı ve hangi yetki gerekiyor?'],
          ['Desteklenen işlemler', 'Sipariş, ürün, stok ve paket tarafında hangi işlemler var?'],
          ['Aktarım yönü ve sıklığı', 'Bilgi pazaryerinden ShopiLens’e mi, ShopiLens’ten pazaryerine mi gidiyor, ne sıklıkla?'],
          ['Kurulum', 'Bağlantıyı kim kuruyor, hangi bilgiler isteniyor?'],
          ['Paket ve ek ücret', 'Bağlantı hangi pakette yer alıyor, ek ücret var mı?'],
          ['Destek', 'Sorun çıktığında nereye başvuruyorsun?'],
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Bugün yapabildiklerin',
        included: [
          'Trendyol paket durumlarını ShopiLens panelinden takip edersin.',
          'Trendyol, Hepsiburada ve Etsy için bağlantı sayfalarını incelersin.',
          'Siparişin hangi kanaldan geldiğini sipariş ekranında görürsün.',
        ],
        limitsTitle: 'Bağlantıya göre değişenler',
        limits: [
          'Her pazaryerinde aynı işlemler yoktur; kapsam bağlantı sayfasında yazar.',
          'Hepsiburada ve Etsy işlem listesini bağlantı sayfasından veya demo görüşmesinden öğrenirsin.',
          'Burada adı geçmeyen bir pazaryeri için destek varsayma; demo görüşmesinde sor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi pazaryerleriyle bağlantı kurar?',
        a: 'Trendyol, Hepsiburada ve Etsy için bağlantı sayfaları vardır. Her sayfa desteklenen işlemleri ve aktarım yönünü gösterir.',
      },
      {
        q: 'Pazaryerinden gelen siparişleri ShopiLens’te görebilir miyim?',
        a: 'Sipariş ekranında siparişin geldiği kanalı görürsün. Hangi pazaryerinde hangi işlemlerin kullanılabildiği bağlantıya göre değişir; pazaryerinin sayfasına bak.',
      },
      {
        q: 'Trendyol bağlantısıyla ne yapabilirim?',
        a: 'Trendyol paket durumlarını ShopiLens panelinden takip edersin. Diğer işlemler için Trendyol bağlantı sayfasındaki listeye bak.',
      },
      {
        q: 'Kullandığım pazaryeri listede yoksa ne yapmalıyım?',
        a: 'Önce entegrasyon dizininde adıyla ara. Bulamazsan demo talep et ve hangi pazaryerinde sattığını yaz; kapsamı görüşmede netleştiririz.',
      },
    ],
    closingTitle: 'Kendi pazaryeri hesabınla görelim.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Siparişi aç, kanalını ve stok durumunu gör.' },
      { label: 'Kargo entegrasyonu', href: '/tr/entegrasyonlar/kargo/', description: 'Gönderi adımını bağlamadan önce neye bakacağını öğren.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Fatura adımını entegratörünle bağlamadan önce kontrol et.' },
      { label: 'Excel ve CSV ile ürün aktarımı', href: '/tr/platform/urun-aktarimi/', description: 'Ürün dosyanı mağazaya yazılmadan önce önizle.' },
    ],
    status: 'ready',
    openItems: [
      'Hepsiburada ve Etsy için desteklenen işlem listesi ve aktarım yönü — ürün ve entegrasyon ekibi',
      'Trendyol için paket durumu dışındaki işlemler (sipariş, ürün, stok) ve aktarım sıklığı — ürün ve entegrasyon ekibi',
      'Pazaryeri bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
      'Sıradaki pazaryerleri (varsa) ve yayın sırası — ürün ekibi',
    ],
    editorNote:
      'Stok eşitleme ve sipariş aktarımı iddiası bilerek yazılmadı; işlem kapsamı gelince "Kapsam ve sınırlar" güncellenir.',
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
      title: 'Kargo entegrasyonu: gönderi takibi | ShopiLens',
      description:
        'Kargo şirketini mağazana bağlamadan önce neye bakacağını öğren. Kargo bağlantılarının desteklediği işlemleri ShopiLens entegrasyon dizininde incele.',
    },
    h1: 'Kargo entegrasyonu: siparişten gönderiye giden adımı bağla.',
    intro:
      'Kargo entegrasyonu, mağazanla kargo şirketin arasında gönderi bilgisini aktaran bağlantıdır. Bu sayfa, bağlamadan önce hangi bilgilere bakman gerektiğini anlatır.',
    secondaryCta: { label: 'Kargo şirketini dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Kargo bağlantısı ne işe yarar?',
        body: 'Kargo bağlantısı, siparişin gönderi adımını kargo şirketinin sistemiyle ilişkilendirir. Amaç, gönderi bilgisini iki ayrı ekranda elle tutmak yerine siparişin üzerinde görmektir. ShopiLens’te fatura ve gönderi adımlarını siparişte takip edersin; hangi işlemlerin bağlantı üzerinden yürüdüğü kargo şirketine göre değişir.',
        bullets: [
          'Siparişin hazırlıktan kargoya hangi aşamada olduğunu görürsün.',
          'Gönderi adımını siparişin içinden takip edersin.',
          'Desteklenen işlemleri kargo şirketinin bağlantı sayfasından okursun.',
        ],
        link: { label: 'Sipariş ve gönderi adımlarını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'steps',
        title: 'Kargo şirketini nasıl bulursun?',
        intro: 'Kargo bağlantılarını entegrasyon dizininde ararsın. Üç adım yeter.',
        items: [
          { title: 'Dizini aç', body: 'Entegrasyon dizininde Kargo kategorisini seç veya kargo şirketinin adını yaz.' },
          { title: 'Bağlantı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Kendi gönderi akışınla karşılaştır.' },
          { title: 'Eksik kalanı sor', body: 'Şirketin listede yoksa veya bir bilgi eksikse demo talep et; kargo şirketini ve aylık gönderi düzenini yaz.' },
        ],
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Kargo bağlantısını kurmadan önce şu altı bilgiyi kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Kargo şirketiyle anlaşman ve müşteri hesabın var mı, hangi bilgiler isteniyor?'],
          ['Desteklenen işlemler', 'Gönderi kaydı, takip numarası, teslimat durumu: hangisi bağlantıdan yürüyor?'],
          ['Aktarım yönü ve sıklığı', 'Bilgi hangi yönde aktarılıyor, durum ne sıklıkla güncelleniyor?'],
          ['Kurulum', 'Bağlantıyı sen mi kuruyorsun, destek ekibi mi? Ne kadar hazırlık gerekiyor?'],
          ['Paket ve ek ücret', 'Bağlantı hangi pakette yer alıyor, gönderi başına ek ücret var mı?'],
          ['Destek', 'Gönderi bilgisi gelmediğinde ShopiLens’e mi, kargo şirketine mi başvuruyorsun?'],
        ],
        note: 'Kargo ücretin ve teslimat koşulların kargo şirketiyle yaptığın anlaşmaya bağlıdır; bağlantı bunları değiştirmez.',
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'ShopiLens’te yapabildiklerin',
        included: [
          'Gönderi adımını siparişte takip edersin.',
          'Entegrasyon dizininde kargo kategorisine göre arama yaparsın.',
          'Her bağlantı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
        ],
        limitsTitle: 'Bağlantıya göre değişenler',
        limits: [
          'Kullanabileceğin işlemler kargo şirketine ve paketine göre değişir.',
          'Bu sayfada kargo şirketi adı vermiyoruz; güncel liste dizindedir.',
          'Dizinde görmediğin bir şirket için destek varsayma; demo görüşmesinde sor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi kargo şirketleriyle çalışır?',
        a: 'Güncel kargo bağlantıları entegrasyon dizininde listelenir. Kargo kategorisini seç veya şirketinin adını yaz; listede yoksa demo görüşmesinde sor.',
      },
      {
        q: 'Kargo entegrasyonu için kargo şirketiyle anlaşmam gerekir mi?',
        a: 'Kargo bağlantıları genellikle kargo şirketindeki kendi müşteri hesabınla çalışır. Hangi hesap ve bilgilerin gerektiğini bağlantı sayfasında kontrol et.',
      },
      {
        q: 'Bir siparişin kargo adımını ShopiLens’te takip edebilir miyim?',
        a: 'Evet. Siparişi açıp ürünlerini, stok durumunu ve fatura ile gönderi adımlarını takip edersin. Kullanabileceğin işlemler bağlantıya göre değişir.',
      },
      {
        q: 'Kargo şirketim listede yoksa ne yapmalıyım?',
        a: 'Demo talep et ve çalıştığın kargo şirketini yaz. Bağlantı durumunu ve seçeneklerini görüşmede konuşuruz.',
      },
    ],
    closingTitle: 'Gönderi akışını kendi siparişlerinle konuşalım.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Siparişin hangi aşamada olduğunu gör.' },
      { label: 'Pazaryeri entegrasyonu', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Trendyol, Hepsiburada ve Etsy bağlantılarını incele.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Fatura adımı için neye bakacağını öğren.' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/', description: 'Kullandığın hizmeti adıyla ara.' },
    ],
    status: 'ready',
    openItems: [
      'Kargo sağlayıcı listesi ve işlem kapsamı (gönderi kaydı, takip numarası, durum güncellemesi) — ürün ve entegrasyon ekibi',
      'Kargo bağlantılarında aktarım yönü ve güncelleme sıklığı — ürün ve entegrasyon ekibi',
      'Kargo bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
      'Kargo bağlantı sorunlarında başvuru kanalı — destek ekibi',
    ],
    editorNote:
      'Sağlayıcı adı ve işlem iddiası yok; liste gelince "links" bölümü eklenir ve SSS ilk yanıtı güncellenir.',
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
      title: 'E-fatura entegrasyonu: e-ticaret için rehber | ShopiLens',
      description:
        'Siparişlerinin fatura adımını entegratörünle bağlamadan önce neye bakacağını öğren. E-fatura bağlantılarının kapsamını ShopiLens entegrasyon dizininde gör.',
    },
    h1: 'E-fatura entegrasyonu: siparişin fatura adımını bağla.',
    intro:
      'E-fatura entegrasyonu, mağazandaki sipariş bilgisini fatura düzenlediğin hizmete aktaran bağlantıdır. Bu sayfa, entegratörünü bağlamadan önce hangi bilgilere bakman gerektiğini anlatır.',
    secondaryCta: { label: 'Entegratörünü dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'E-fatura bağlantısı ne işe yarar?',
        body: 'E-fatura bağlantısı, siparişin fatura adımını kullandığın fatura hizmetiyle ilişkilendirir. Böylece sipariş bilgisini fatura ekranına yeniden yazman gerekmez ve faturanın durumunu siparişin üzerinde izlersin. ShopiLens’te fatura ve gönderi adımlarını siparişte takip edersin; hangi işlemlerin bağlantıdan yürüdüğü sağlayıcıya göre değişir.',
        link: { label: 'Siparişte fatura adımını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'cards',
        title: 'E-fatura, e-arşiv ve entegratör: kısa tanımlar',
        intro: 'Sağlayıcı sayfalarını okurken bu üç terimle karşılaşırsın.',
        items: [
          {
            title: 'E-fatura',
            body: 'Gelir İdaresi Başkanlığı (GİB) sistemine kayıtlı mükellefler arasında elektronik olarak düzenlenen faturadır.',
          },
          {
            title: 'E-arşiv fatura',
            body: 'E-fatura sistemine kayıtlı olmayan alıcılara, örneğin son tüketicilere, elektronik ortamda düzenlenen faturadır.',
          },
          {
            title: 'Özel entegratör',
            body: 'GİB’den izin alarak elektronik fatura düzenleme ve iletme hizmeti veren kuruluştur. Bağlantıyı bu hizmetteki hesabınla kurarsın.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Fatura bağlantısını kurmadan önce şu altı bilgiyi kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Entegratörde hesabın var mı, bağlantı için hangi bilgiler isteniyor?'],
          ['Desteklenen işlemler', 'E-fatura mı, e-arşiv mi, ikisi de mi? İptal ve iade tarafında ne var?'],
          ['Aktarım yönü ve sıklığı', 'Sipariş bilgisi ne zaman gönderiliyor, fatura durumu geri geliyor mu?'],
          ['Kurulum', 'Bağlantıyı kim kuruyor, mali müşavirinden hangi bilgileri alman gerekiyor?'],
          ['Paket ve ek ücret', 'Bağlantı hangi pakette yer alıyor, fatura başına ek ücret var mı?'],
          ['Destek', 'Fatura oluşmadığında ShopiLens’e mi, entegratöre mi başvuruyorsun?'],
        ],
        note: 'Hangi belgeyi düzenlemen gerektiği vergi mevzuatına ve mükellefiyet durumuna bağlıdır; bunu mali müşavirinle netleştir.',
      },
      {
        type: 'steps',
        title: 'Entegratörünü nasıl bulursun?',
        items: [
          { title: 'Dizini aç', body: 'Entegrasyon dizininde E-fatura kategorisini seç veya kullandığın hizmetin adını yaz.' },
          { title: 'Bağlantı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Kestiğin fatura türleriyle karşılaştır.' },
          { title: 'Eksik kalanı sor', body: 'Hizmetin listede yoksa demo talep et; kullandığın entegratörü ve satış kanallarını yaz.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'ShopiLens’te yapabildiklerin',
        included: [
          'Fatura adımını siparişte takip edersin.',
          'Entegrasyon dizininde e-fatura kategorisine göre arama yaparsın.',
          'Her bağlantı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Faturanın nasıl ve ne zaman oluştuğu bağlantıya göre değişir.',
          'E-arşiv kapsamı sağlayıcıya göre değişir; bağlantı sayfasında kontrol et.',
          'Bu sayfa vergi danışmanlığı değildir ve entegratör adı vermez; güncel liste dizindedir.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi e-fatura entegratörleriyle çalışır?',
        a: 'Güncel e-fatura bağlantıları entegrasyon dizininde listelenir. E-fatura kategorisini seç veya hizmetinin adını yaz; listede yoksa demo görüşmesinde sor.',
      },
      {
        q: 'E-fatura ile e-arşiv fatura arasındaki fark nedir?',
        a: 'E-fatura, sisteme kayıtlı mükellefler arasında düzenlenir. E-arşiv fatura ise sisteme kayıtlı olmayan alıcılara, örneğin son tüketicilere düzenlenir.',
      },
      {
        q: 'Sipariş geldiğinde fatura kendiliğinden kesilir mi?',
        a: 'Bu, kullandığın bağlantıya göre değişir. Faturanın hangi adımda ve nasıl oluştuğunu sağlayıcının bağlantı sayfasında kontrol et veya demo görüşmesinde sor.',
      },
      {
        q: 'Bir siparişin fatura adımını ShopiLens’te takip edebilir miyim?',
        a: 'Evet. Siparişi açıp ürünlerini, stok durumunu ve fatura ile gönderi adımlarını takip edersin.',
      },
      {
        q: 'Pazaryeri siparişlerim için de fatura bağlantısı kullanabilir miyim?',
        a: 'Kanalda kullanabileceğin işlemler bağlantıya göre değişir. Pazaryeri ve fatura bağlantı sayfalarına birlikte bak, emin değilsen demo görüşmesinde sor.',
      },
    ],
    closingTitle: 'Fatura akışını kendi siparişlerinle konuşalım.',
    related: [
      { label: 'Sipariş ve stok yönetimi', href: '/tr/platform/siparis-stok/', description: 'Fatura ve gönderi adımlarını siparişte takip et.' },
      { label: 'Ödeme entegrasyonu', href: '/tr/entegrasyonlar/odeme/', description: 'Ödeme bağlantısında neye bakacağını öğren.' },
      { label: 'Satış ve finans raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktar.' },
      { label: 'Pazaryeri entegrasyonu', href: '/tr/entegrasyonlar/pazaryeri/', description: 'Trendyol, Hepsiburada ve Etsy bağlantılarını incele.' },
    ],
    status: 'ready',
    openItems: [
      'E-fatura sağlayıcı (entegratör) listesi ve işlem kapsamı — ürün ve entegrasyon ekibi',
      'E-arşiv fatura kapsamı: destekleniyor mu, hangi sağlayıcıda — ürün ve entegrasyon ekibi',
      'Faturanın siparişin hangi adımında ve nasıl oluştuğu (elle / kendiliğinden) — ürün ekibi',
      'E-fatura, e-arşiv ve özel entegratör tanımlarının onayı — mali müşavir veya hukuk',
      'Fatura bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      'Yasal eşik, tarih ve zorunluluk bilerek yazılmadı. SEO başlığında "e-arşiv" kapsam doğrulanana kadar kullanılmadı.',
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
      title: 'Ödeme entegrasyonu: e-ticaret ödeme sistemi | ShopiLens',
      description:
        'Mağazanda kullanacağın ödeme altyapısını seçmeden önce neye bakacağını öğren. Ödeme bağlantılarının desteklediği işlemleri ShopiLens dizininde incele.',
    },
    h1: 'Ödeme entegrasyonu: mağazanın ödeme adımını bağla.',
    intro:
      'Ödeme entegrasyonu, e-ticaret sitenin ödeme adımını bir ödeme hizmetine bağlar. Bu sayfa, ödeme sağlayıcını seçmeden ve bağlamadan önce hangi bilgilere bakman gerektiğini anlatır.',
    secondaryCta: { label: 'Ödeme sağlayıcını dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Ödeme bağlantısı ne işe yarar?',
        body: 'Ödeme bağlantısı, müşterinin sepetten siparişe geçtiği adımda ödemeyi almanı sağlar. Kart bilgisi ödeme hizmetinin tarafında işlenir; mağazan ödemenin sonucunu alır ve sipariş bu sonuca göre ilerler. Hangi ödeme yöntemlerini sunabileceğin ve iade gibi işlemleri nereden yürüteceğin, seçtiğin sağlayıcıya ve bağlantının kapsamına göre değişir.',
        bullets: [
          'Ödeme, kendi e-ticaret sitende siparişin ilk adımıdır.',
          'Komisyon ve hesaba geçiş koşullarını ödeme hizmetiyle yaptığın sözleşme belirler.',
          'Desteklenen işlemleri sağlayıcının bağlantı sayfasından okursun.',
        ],
        link: { label: 'E-ticaret sitesi kurulumunu incele', href: '/tr/platform/e-ticaret-sitesi/' },
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Ödeme bağlantısını kurmadan önce şu altı bilgiyi kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Ödeme hizmetinde onaylı üye iş yeri hesabın var mı, hangi bilgiler isteniyor?'],
          ['Desteklenen işlemler', 'Hangi ödeme yöntemleri, taksit ve iade işlemleri bağlantıdan yürüyor?'],
          ['Aktarım yönü ve sıklığı', 'Ödeme sonucu siparişe nasıl yansıyor, iade bilgisi geri geliyor mu?'],
          ['Kurulum', 'Bağlantıyı kim kuruyor, yayından önce deneme ödemesi yapabiliyor musun?'],
          ['Paket ve ek ücret', 'Bağlantı hangi pakette yer alıyor, ödeme hizmetinin komisyonu dışında ek ücret var mı?'],
          ['Destek', 'Ödeme alınamadığında ShopiLens’e mi, ödeme hizmetine mi başvuruyorsun?'],
        ],
      },
      {
        type: 'steps',
        title: 'Ödeme sağlayıcını nasıl bulursun?',
        items: [
          { title: 'Dizini aç', body: 'Entegrasyon dizininde Ödeme kategorisini seç veya kullandığın hizmetin adını yaz.' },
          { title: 'Bağlantı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Sunmak istediğin ödeme yöntemleriyle karşılaştır.' },
          { title: 'Eksik kalanı sor', body: 'Hizmetin listede yoksa demo talep et; çalıştığın bankayı veya ödeme hizmetini yaz.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'ShopiLens’te yapabildiklerin',
        included: [
          'Entegrasyon dizininde ödeme kategorisine göre arama yaparsın.',
          'Her bağlantı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
          'Satış ve finans özetlerini raporlarda incelersin.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Ödeme yöntemleri, taksit ve iade kapsamı sağlayıcıya göre değişir.',
          'Komisyon oranı ve hesaba geçiş süresi ödeme hizmetinin koşullarıdır; ShopiLens belirlemez.',
          'Bu sayfada ödeme hizmeti adı vermiyoruz; güncel liste dizindedir.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi ödeme sağlayıcılarıyla çalışır?',
        a: 'Güncel ödeme bağlantıları entegrasyon dizininde listelenir. Ödeme kategorisini seç veya hizmetinin adını yaz; listede yoksa demo görüşmesinde sor.',
      },
      {
        q: 'Sanal POS nedir?',
        a: 'Sanal POS, internet üzerinden kartla ödeme almanı sağlayan hizmettir. Bankalar ve ödeme kuruluşları sunar; başvuruyu ve sözleşmeyi onlarla yaparsın.',
      },
      {
        q: 'Ödeme entegrasyonu için ayrı bir hesap açmam gerekir mi?',
        a: 'Ödeme bağlantıları genellikle ödeme hizmetindeki kendi üye iş yeri hesabınla çalışır. Hangi hesap ve bilgilerin gerektiğini bağlantı sayfasında kontrol et.',
      },
      {
        q: 'Komisyon oranlarını ShopiLens mi belirler?',
        a: 'Hayır. Komisyon ve hesaba geçiş koşulları, ödeme hizmetiyle yaptığın sözleşmeye bağlıdır. ShopiLens paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
      },
    ],
    closingTitle: 'Ödeme adımını kendi mağazanla konuşalım.',
    related: [
      { label: 'E-ticaret sitesi', href: '/tr/platform/e-ticaret-sitesi/', description: 'Hazır temalarla kendi mağazanı kur.' },
      { label: 'E-fatura entegrasyonu', href: '/tr/entegrasyonlar/e-fatura/', description: 'Fatura adımı için neye bakacağını öğren.' },
      { label: 'Satış ve finans raporları', href: '/tr/platform/raporlar/', description: 'Satış ve finans özetlerini incele.' },
      { label: 'Fiyatlar', href: '/tr/fiyatlar/', description: 'Paket ve fiyat bilgisini nasıl alacağını gör.' },
    ],
    status: 'ready',
    openItems: [
      'Ödeme sağlayıcı listesi ve işlem kapsamı (ödeme yöntemleri, taksit, iade) — ürün ve entegrasyon ekibi',
      '"Sanal POS" kapsamı: banka sanal POS’u ve ödeme kuruluşu bağlantıları destekleniyor mu — ürün ve entegrasyon ekibi',
      'Ödeme sonucunun siparişe nasıl yansıdığı ve deneme (test) ödemesi imkânı — ürün ekibi',
      'Ödeme bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      'SEO başlığında "sanal POS" kapsam doğrulanana kadar kullanılmadı; terim yalnız SSS’te genel tanım olarak geçiyor.',
  },
];

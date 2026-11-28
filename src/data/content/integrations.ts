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
      title: 'Pazaryeri entegrasyonu: bağlantı kapsamı | ShopiLens',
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
        body: 'Pazaryeri bağlantısı, pazaryerindeki satışını kendi mağazanla aynı panelden takip etmeni sağlar. ShopiLens’te bir siparişi açtığında hangi kanaldan geldiğini, ürünlerini ve stok durumunu görürsün. Kanalda veya pakette kullanabileceğin işlemler bağlantıya göre değişir; bu yüzden her pazaryerinin kendi sayfası vardır.',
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
        intro: 'ShopiLens’in doğrulanmış pazaryeri bağlantıları Trendyol, Hepsiburada ve Etsy’dir. Her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.',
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
        title: 'Pazaryerinin sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Bağlamadan önce şu bilgileri kontrol et. Sayfada bulamadığın bilgiyi demo görüşmesinde sor.',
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
          'Trendyol, Hepsiburada ve Etsy sağlayıcı sayfalarında desteklenen işlemleri ve aktarım yönünü incelersin.',
          'Siparişi açtığında geldiği kanalı, ürünlerini ve stok durumunu görürsün.',
        ],
        limitsTitle: 'Bağlantıya göre değişenler',
        limits: [
          'Kanalda veya pakette kullanılabilen işlemler bağlantıya göre değişir; kapsam sağlayıcı sayfasında yazar.',
          'Hepsiburada ve Etsy için işlem kapsamını bu sayfada belirtmiyoruz; sağlayıcı sayfasına bak veya demo görüşmesinde sor.',
          'Burada adı geçmeyen bir pazaryeri için destek varsayma; demo görüşmesinde sor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi pazaryerleriyle bağlantı kurar?',
        a: 'ShopiLens’in doğrulanmış pazaryeri bağlantıları Trendyol, Hepsiburada ve Etsy’dir. Her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir.',
      },
      {
        q: 'Pazaryerinden gelen siparişleri ShopiLens’te görebilir miyim?',
        a: 'ShopiLens’te bir siparişi açtığında geldiği kanalı görürsün. Hangi pazaryerinde hangi işlemlerin kullanılabildiği bağlantıya göre değişir; pazaryerinin sağlayıcı sayfasına bak.',
      },
      {
        q: 'ShopiLens’in Trendyol entegrasyonu var mı?',
        a: 'Evet. ShopiLens’in Trendyol bağlantısıyla paket durumlarını ShopiLens panelinden takip edersin. Diğer işlemler için Trendyol sağlayıcı sayfasına bak.',
      },
      {
        q: 'Kullandığım pazaryeri listede yoksa ne yapmalıyım?',
        a: 'Önce ShopiLens entegrasyon dizininde adıyla ara. Bulamazsan demo talep et ve hangi pazaryerinde sattığını yaz; kapsamı görüşmede netleştiririz.',
      },
      {
        q: 'Pazaryerindeki stokum kendi sitemdeki stokla birlikte güncellenir mi?',
        a: 'Bu, bağlantının desteklediği işlemlere göre değişir. ShopiLens’te her pazaryerinin sağlayıcı sayfası stok tarafında desteklenen işlemleri ve aktarım yönünü gösterir; sayfada bulamazsan demo görüşmesinde sor.',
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
      'Kargo entegrasyonu, mağazandaki siparişin gönderi adımını çalıştığın kargo şirketine bağlar. Bu sayfa, bağlamadan önce hangi bilgilere bakman gerektiğini anlatır.',
    secondaryCta: { label: 'Kargo şirketini dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'Kargo bağlantısı ne işe yarar?',
        body: 'Kargo bağlantısı, gönderi adımını siparişin üzerinde takip etmeni sağlar. ShopiLens’te fatura ve gönderi adımlarını siparişte takip edersin; hangi işlemlerin bağlantı üzerinden yürüdüğü kargo şirketine göre değişir.',
        bullets: [
          'Siparişin hazırlıktan kargoya hangi aşamada olduğunu görürsün.',
          'Gönderi adımını siparişin içinden takip edersin.',
          'Desteklenen işlemleri kargo şirketinin sağlayıcı sayfasından kontrol edersin.',
        ],
        link: { label: 'Sipariş ve gönderi adımlarını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'steps',
        title: 'Kargo şirketini nasıl bulursun?',
        intro: 'Kargo bağlantılarını entegrasyon dizininde ararsın.',
        items: [
          { title: 'Dizini aç', body: 'Entegrasyon dizininde Kargo kategorisini seç veya kargo şirketinin adını yaz.' },
          { title: 'Sağlayıcı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Kendi gönderi akışınla karşılaştır.' },
          { title: 'Eksik kalanı sor', body: 'Şirketin listede yoksa veya bir bilgi eksikse demo talep et; kargo şirketini ve aylık gönderi düzenini yaz.' },
        ],
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Kargo bağlantısını kurmadan önce şu bilgileri kontrol et.',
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
          'Her sağlayıcı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
        ],
        limitsTitle: 'Bağlantıya göre değişenler',
        limits: [
          'Kullanabileceğin işlemler kargo şirketine ve paketine göre değişir.',
          'Bu sayfada kargo şirketi adı vermiyoruz; çalıştığın şirketi entegrasyon dizininde ara.',
          'Dizinde görmediğin bir şirket için destek varsayma; demo görüşmesinde sor.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi kargo şirketleriyle çalışır?',
        a: 'ShopiLens entegrasyon dizininde kargo ayrı bir kategoridir ve her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir. Bu sayfada firma adı vermiyoruz; çalıştığın kargo şirketini dizinde ara, bulamazsan demo görüşmesinde sor.',
      },
      {
        q: 'Kargo entegrasyonu için kargo şirketiyle anlaşmam gerekir mi?',
        a: 'Hangi hesabın ve hangi bilgilerin gerektiği kargo şirketine göre değişir. ShopiLens entegrasyon dizinindeki sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
      },
      {
        q: 'Bir siparişin kargo adımını ShopiLens’te takip edebilir miyim?',
        a: 'Evet. ShopiLens’te siparişi açıp ürünlerini, stok durumunu ve fatura ile gönderi adımlarını takip edersin. Kullanabileceğin işlemler bağlantıya göre değişir.',
      },
      {
        q: 'Kargo şirketim listede yoksa ne yapmalıyım?',
        a: 'Demo talep et ve çalıştığın kargo şirketini yaz. ShopiLens’teki bağlantı durumunu görüşmede konuşuruz.',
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
      'E-fatura entegrasyonu, mağazandaki siparişin fatura adımını fatura düzenlediğin hizmete bağlar. Bu sayfa, entegratörünü bağlamadan önce hangi bilgilere bakman gerektiğini anlatır.',
    secondaryCta: { label: 'Entegratörünü dizinde ara', href: '/tr/entegrasyonlar/' },
    sections: [
      {
        type: 'split',
        title: 'E-fatura bağlantısı ne işe yarar?',
        body: 'E-fatura bağlantısı, fatura adımını siparişin kaydında takip etmeni sağlar. ShopiLens’te siparişin fatura adımını aynı kayıtta izlersin; kullanılabilen işlemler bağladığın fatura hizmetine göre değişir.',
        link: { label: 'Siparişte fatura adımını incele', href: '/tr/platform/siparis-stok/' },
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Fatura bağlantısını kurmadan önce şu bilgileri kontrol et.',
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
          { title: 'Sağlayıcı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Kestiğin fatura türleriyle karşılaştır.' },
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
          'Her sağlayıcı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Faturanın nasıl ve ne zaman oluştuğu bağlantıya göre değişir.',
          'E-arşiv fatura kapsamını bu sayfada belirtmiyoruz; sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
          'Bu sayfa vergi danışmanlığı değildir ve entegratör adı vermez; kullandığın hizmeti entegrasyon dizininde ara.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi e-fatura entegratörleriyle çalışır?',
        a: 'ShopiLens entegrasyon dizininde e-fatura ayrı bir kategoridir ve her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir. Bu sayfada firma adı vermiyoruz; kullandığın entegratörü dizinde ara, bulamazsan demo görüşmesinde sor.',
      },
      {
        q: 'ShopiLens ile e-arşiv fatura düzenleyebilir miyim?',
        a: 'E-arşiv fatura kapsamını bu sayfada belirtmiyoruz; kapsam, bağladığın fatura hizmetine göre değişir. ShopiLens entegrasyon dizinindeki sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
      },
      {
        q: 'Sipariş geldiğinde fatura kendiliğinden kesilir mi?',
        a: 'Bu, kullandığın bağlantıya göre değişir. ShopiLens’te fatura adımını siparişte takip edersin; faturanın hangi adımda ve nasıl oluştuğunu sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
      },
      {
        q: 'Bir siparişin fatura adımını ShopiLens’te takip edebilir miyim?',
        a: 'Evet. ShopiLens’te siparişin fatura adımını siparişin kaydında takip edersin. Kullanılabilen işlemler bağladığın fatura hizmetine göre değişir.',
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
      'E-fatura, e-arşiv fatura ve özel entegratör tanımları (GİB’e dayanan üç kısa tanım kartı ve “E-fatura ile e-arşiv fatura arasındaki fark nedir?” SSS’si onay gelene kadar sayfadan çıkarıldı) — mali müşavir veya hukuk',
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
        body: 'Ödeme bağlantısı, e-ticaret sitenin ödeme adımını seçtiğin ödeme hizmetine bağlar. Hangi ödeme yöntemlerini sunabileceğin ve iade gibi işlemleri nereden yürüteceğin, seçtiğin sağlayıcıya ve bağlantının kapsamına göre değişir.',
        bullets: [
          'Komisyon ve hesaba geçiş koşullarını ödeme hizmetiyle yaptığın sözleşme belirler.',
          'Desteklenen işlemleri sağlayıcı sayfasından okursun.',
        ],
        link: { label: 'E-ticaret sitesi kurulumunu incele', href: '/tr/platform/e-ticaret-sitesi/' },
      },
      {
        type: 'table',
        title: 'Sağlayıcı sayfasında neye bakmalısın?',
        intro: 'Ödeme bağlantısını kurmadan önce şu bilgileri kontrol et.',
        columns: ['Bilgi', 'Kendine sor'],
        rows: [
          ['Gerekli hesap', 'Ödeme hizmetinde onaylı üye iş yeri hesabın var mı, hangi bilgiler isteniyor?'],
          ['Desteklenen işlemler', 'Hangi ödeme yöntemleri, taksit ve iade işlemleri bağlantıdan yürüyor?'],
          ['Aktarım yönü ve sıklığı', 'Ödeme sonucu siparişe nasıl yansıyor, iade bilgisi geri geliyor mu?'],
          ['Kurulum', 'Bağlantıyı kim kuruyor, yayından önce test ödemesi yapabiliyor musun?'],
          ['Paket ve ek ücret', 'Bağlantı hangi pakette yer alıyor, ödeme hizmetinin komisyonu dışında ek ücret var mı?'],
          ['Destek', 'Ödeme alınamadığında ShopiLens’e mi, ödeme hizmetine mi başvuruyorsun?'],
        ],
      },
      {
        type: 'steps',
        title: 'Ödeme sağlayıcını nasıl bulursun?',
        items: [
          { title: 'Dizini aç', body: 'Entegrasyon dizininde Ödeme kategorisini seç veya kullandığın hizmetin adını yaz.' },
          { title: 'Sağlayıcı sayfasını oku', body: 'Desteklenen işlemlere ve aktarım yönüne bak. Sunmak istediğin ödeme yöntemleriyle karşılaştır.' },
          { title: 'Eksik kalanı sor', body: 'Hizmetin listede yoksa demo talep et; çalıştığın bankayı veya ödeme hizmetini yaz.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'ShopiLens’te yapabildiklerin',
        included: [
          'Entegrasyon dizininde ödeme kategorisine göre arama yaparsın.',
          'Her sağlayıcı sayfasında desteklenen işlemleri ve aktarım yönünü görürsün.',
          'Satış ve finans özetlerini raporlarda incelersin.',
        ],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Ödeme yöntemleri, taksit ve iade kapsamı sağlayıcıya göre değişir.',
          'Komisyon oranı ve hesaba geçiş süresi ödeme hizmetinin koşullarıdır; ShopiLens belirlemez.',
          'Bu sayfada ödeme hizmeti adı vermiyoruz; kullandığın hizmeti entegrasyon dizininde ara.',
        ],
      },
    ],
    faq: [
      {
        q: 'ShopiLens hangi ödeme sağlayıcılarıyla çalışır?',
        a: 'ShopiLens entegrasyon dizininde ödeme ayrı bir kategoridir ve her sağlayıcı sayfası desteklenen işlemleri ve aktarım yönünü gösterir. Bu sayfada firma adı vermiyoruz; kullandığın ödeme hizmetini dizinde ara, bulamazsan demo görüşmesinde sor.',
      },
      {
        q: 'ShopiLens’te sanal POS kullanabilir miyim?',
        a: 'Sanal POS, internet üzerinden kartla ödeme almanı sağlayan hizmettir. ShopiLens’te hangi sanal POS veya ödeme hizmeti bağlantılarının kullanılabildiğini bu sayfada belirtmiyoruz; kullandığın hizmeti entegrasyon dizininde ara veya demo görüşmesinde sor.',
      },
      {
        q: 'Ödeme entegrasyonu için ayrı bir hesap açmam gerekir mi?',
        a: 'Hangi hesabın ve hangi bilgilerin gerektiği ödeme hizmetine göre değişir. ShopiLens entegrasyon dizinindeki sağlayıcı sayfasında kontrol et veya demo görüşmesinde sor.',
      },
      {
        q: 'Komisyon oranlarını ShopiLens mi belirler?',
        a: 'Hayır. Komisyon ve hesaba geçiş koşulları, ödeme hizmetiyle yaptığın sözleşmeye bağlıdır. ShopiLens’in paket ve fiyat bilgisini demo görüşmesinde paylaşıyoruz.',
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
      'Ödeme sonucunun siparişe nasıl yansıdığı, kart bilgisinin nerede işlendiği ve test ödemesi imkânı (teyit gelene kadar bu ifadeler metinden çıkarıldı) — ürün ekibi',
      'Ödeme bağlantılarının paket ve ek ücret bilgisi — ticari ekip',
    ],
    editorNote:
      'SEO başlığında "sanal POS" kapsam doğrulanana kadar kullanılmadı; terim yalnız SSS’te genel tanım olarak geçiyor.',
  },
  {
    path: '/tr/entegrasyonlar/yapay-zeka/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'Yapay zekâ',
    parent: { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' },
    seo: {
      title: 'Yapay zekâ ile ürün görseli üretimi entegrasyonları | ShopiLens',
      description:
        'ShopiLens’e yapay zekâ görsel üretim hizmetini bağla: Google Gemini, OpenAI ve Wiro bağlantılarını, kurulum adımlarını ve bilmen gerekenleri incele.',
    },
    h1: 'Ürün görsellerin için yapay zekâyı bağla.',
    intro:
      'ShopiLens’te yapay zekâ bağlantıları, kendi görsel üretim hesabını panele bağlamanı sağlar. Ürün görsellerin için görsel üretir, yayına almadan önce kendin kontrol edersin.',
    sections: [
      {
        type: 'split',
        title: 'Yapay zekâ bağlantısı ne işe yarar?',
        body: 'Yapay zekâ bağlantısı, görsel üretim hizmetindeki hesabını ShopiLens’e bağlar. Görseli ürün kataloğunla aynı yerde üretirsin; hangi hizmeti kullanacağını sen seçersin.',
        bullets: [
          'Bağlantı kendi sağlayıcı hesabınla kurulur.',
          'Üretilen görseli yayına almadan önce ürünle uyumunu sen kontrol edersin.',
          'Kullanım ücreti sağlayıcındaki hesabına yansır.',
        ],
      },
      {
        type: 'steps',
        title: 'Yapay zekâ bağlantısı nasıl kurulur?',
        items: [
          { title: 'Sağlayıcını seç', body: 'Panelde Entegrasyonlar bölümünden yeni bağlantı başlat ve görsel üretim hizmetini seç.' },
          { title: 'Kimlik bilgilerini gir', body: 'Sağlayıcındaki hesabından aldığın API anahtarını gir.' },
          { title: 'Bağlantıyı test et', body: 'Etkinleştirmeden önce bağlantının çalıştığını test et.' },
          { title: 'Etkinleştir', body: 'Bağlantıyı etkinleştir ve kullanmaya başla.' },
        ],
      },
      {
        type: 'scope',
        title: 'Kapsam ve sınırlar',
        includedTitle: 'Kapsamda',
        included: ['Görsel üretim hizmetini panele bağlama', 'Ürün görsellerin için yapay zekâ ile görsel üretme', 'Bağlantı durumunu Entegrasyonlar ekranından izleme'],
        limitsTitle: 'Bilmen gerekenler',
        limits: [
          'Üretim ücretleri ShopiLens paket fiyatına dahil değildir; sağlayıcındaki hesabına yansır.',
          'Üretilen görselin ürünü doğru yansıttığını yayından önce kontrol etmek senin sorumluluğundadır.',
          'Görsellerin kullanım koşulları için sağlayıcının hizmet şartlarına bak.',
        ],
      },
    ],
    faq: [
      { q: 'ShopiLens’te yapay zekâ ile ürün görseli üretebilir miyim?', a: 'Evet. ShopiLens’e Google Gemini, OpenAI veya Wiro görsel üretim hesabını bağlayıp ürün görsellerin için yapay zekâ ile görsel üretebilirsin.' },
      { q: 'Yapay zekâ görsel üretimi ShopiLens paketine dahil mi?', a: 'Bağlantıyı ShopiLens panelinden kurarsın; üretimin kullanım ücreti sağlayıcındaki kendi hesabına yansır.' },
      { q: 'Üretilen görseller doğrudan yayına mı girer?', a: 'Hayır. Üretilen görseli ürünle uyumu açısından kontrol edip yayına almak sana kalır.' },
    ],
    closingTitle: 'Görsel üretimini kendi kataloğunla deneyelim.',
    related: [
      { label: 'Ürün ve katalog', href: '/tr/platform/urun-katalog/' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/' },
      { label: 'Özel tema ve MCP', href: '/tr/temalar/ozel-tema/' },
    ],
    status: 'ready',
    openItems: ['Görsel üretiminin panelde hangi ekrandan kullanıldığı ve üretilen görselin kataloğa nasıl eklendiği — ürün ekibi', 'Desteklenen görsel türleri ve sınırlar — ürün ekibi'],
  },
  {
    path: '/tr/entegrasyonlar/erp/',
    eyebrow: 'Entegrasyonlar',
    navLabel: 'ERP',
    parent: { label: 'Entegrasyonlar', href: '/tr/entegrasyonlar/' },
    seo: {
      title: 'ERP ve muhasebe yazılımı entegrasyonları | ShopiLens',
      description:
        'ShopiLens ERP entegrasyonları hazırlanıyor: DİA, Logo, Mikro ve Netsis. Yayındaki muhasebe bağlantılarını incele, kullandığın yazılımı demo görüşmesinde söyle.',
    },
    h1: 'ERP yazılımını mağazanla birlikte kullan.',
    intro:
      'ShopiLens’in ERP bağlantıları hazırlanıyor. Bugün ön muhasebe için Paraşüt bağlantısını kullanabilir, kullandığın ERP yazılımını demo görüşmesinde bize söyleyebilirsin.',
    sections: [
      {
        type: 'split',
        title: 'ERP bağlantısı ne işe yarar?',
        body: 'ERP bağlantısı, mağazandaki satış kayıtları ile muhasebe ve stok tarafında kullandığın yazılımı aynı veriye bağlar. Hangi bilginin hangi yönde taşındığı sağlayıcıya göre değişir; kapsam her bağlantının kendi sayfasında yazar.',
        link: { label: 'E-fatura ve muhasebe bağlantılarını incele', href: '/tr/entegrasyonlar/e-fatura/' },
      },
      {
        type: 'cards',
        title: 'Bağlantı yayına girene kadar ne yapabilirsin?',
        items: [
          { title: 'Sipariş kayıtlarını dışa aktar', body: 'Satış ve finans özetlerini incele, sipariş kayıtlarını dışa aktarıp kendi yazılımında kullan.', link: { label: 'Satış raporlarını incele', href: '/tr/platform/raporlar/' } },
          { title: 'Ön muhasebeni bağla', body: 'Paraşüt hesabını ShopiLens’e bağlayabilirsin.', link: { label: 'Paraşüt bağlantısını incele', href: '/tr/entegrasyonlar/e-fatura/parasut/' } },
          { title: 'İhtiyacını söyle', body: 'Kullandığın ERP yazılımını ve hangi verinin taşınmasını istediğini demo görüşmesinde anlat.', link: { label: 'Demo talep et', href: '/tr/demo/' } },
        ],
      },
    ],
    faq: [
      { q: 'ShopiLens’in Logo veya DİA entegrasyonu var mı?', a: 'ShopiLens’in DİA, Logo, Mikro ve Netsis bağlantıları hazırlanıyor ve entegrasyon dizininde “Yakında” etiketiyle görünüyor. Yayındaki muhasebe bağlantısı Paraşüt’tür.' },
      { q: 'ERP bağlantısı gelene kadar verimi nasıl aktarırım?', a: 'ShopiLens’te sipariş kayıtlarını dışa aktarabilir ve kullandığın yazılımda çalışmaya devam edebilirsin.' },
      { q: 'Kullandığım ERP listede yoksa ne yapmalıyım?', a: 'Demo görüşmesinde kullandığın yazılımı söyle; ShopiLens’e yeni bağlantılar ekleniyor.' },
    ],
    closingTitle: 'ERP ihtiyacını birlikte konuşalım.',
    related: [
      { label: 'E-fatura ve muhasebe', href: '/tr/entegrasyonlar/e-fatura/' },
      { label: 'Satış raporları', href: '/tr/platform/raporlar/' },
      { label: 'Entegrasyon dizini', href: '/tr/entegrasyonlar/' },
    ],
    status: 'ready',
    openItems: ['ERP bağlantılarının (DİA, Logo, Mikro, Netsis) yayın sırası ve kapsamı — ürün ekibi', 'Dışa aktarılan sipariş dosyasının biçimi — ürün ekibi'],
  },
];

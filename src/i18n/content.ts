// Site metinleri. Uydurma rakam/iddia yok: sadece firmadan teyitli bilgiler.
export type Lang = 'tr' | 'en' | 'de';
export const langs: Lang[] = ['tr', 'en', 'de'];
export const paths: Record<Lang, string> = { tr: '/', en: '/en/', de: '/de/' };
export const locales: Record<Lang, string> = { tr: 'tr_TR', en: 'en_US', de: 'de_DE' };

type QA = { q: string; a: string };
type Service = { id: string; code: string; title: string; answer: string; points: string[] };
type Step = { title: string; text: string };

export interface Content {
  meta: { title: string; description: string; ogAlt: string };
  nav: { services: string; route: string; fleet: string; process: string; faq: string; contact: string; menu: string; close: string };
  cta: { quote: string; call: string; whatsapp: string; quoteShort: string };
  hero: { eyebrow: string; h1a: string; h1Pre: string; h1Suf: string; dests: [string, string][]; h1b: string; lead: string; facts: { k: string; v: string }[]; waText: string; pause: string };
  route: { kicker: string; title: string; lead: string; stops: { code: string; title: string; text: string }[] };
  services: { kicker: string; title: string; lead: string; items: Service[]; more: string };
  fleet: { kicker: string; title: string; unit: string; lead: string; points: Step[]; imgAlt: string; note: string };
  process: { kicker: string; title: string; steps: Step[] };
  band: { title: string; text: string };
  faq: { kicker: string; title: string; items: QA[] };
  contact: {
    kicker: string; title: string; lead: string;
    labels: { phone: string; whatsapp: string; email: string; address: string; hours: string };
    form: { title: string; name: string; phone: string; from: string; to: string; cargo: string; date: string; submit: string; mail: string; note: string; msgIntro: string; service: string; chips: string[]; ph: { name: string; phone: string; from: string; to: string; cargo: string }; preview: string; required: string; slip: string };
    map: { title: string; load: string; open: string };
  };
  footer: { tagline: string; rights: string; imgNote: string; top: string };
  bar: { call: string; whatsapp: string };
}

const tr: Content = {
  meta: {
    title: 'Alrason Lojistik | Türkiye – Avrupa Kara Taşımacılığı · Fethiye',
    description:
      'Fethiye merkezli Alrason; yurt içi nakliye, Türkiye–Avrupa uluslararası kara taşımacılığı ve ithalat-ihracat lojistiği sunar. Özmal araç filosu, tek muhatap, hızlı teklif.',
    ogAlt: 'Alrason Import Export Lojistik logosu',
  },
  nav: { services: 'Hizmetler', route: 'Hat', fleet: 'Filo', process: 'Süreç', faq: 'SSS', contact: 'İletişim', menu: 'Menü', close: 'Kapat' },
  cta: { quote: 'WhatsApp’tan teklif al', call: 'Hemen ara', whatsapp: 'WhatsApp', quoteShort: 'Teklif al' },
  hero: {
    eyebrow: 'Fethiye · Türkiye ⇄ Avrupa',
    h1a: 'Türkiye’den Avrupa’ya',
    h1Pre: 'Türkiye’den ',
    h1Suf: '',
    dests: [['eu', 'Avrupa’ya'], ['de', 'Almanya’ya'], ['fr', 'Fransa’ya'], ['nl', 'Hollanda’ya'], ['be', 'Belçika’ya'], ['it', 'İtalya’ya'], ['pl', 'Polonya’ya'], ['ro', 'Romanya’ya']],
    h1b: 'yükünüz tek muhatapla yolda.',
    lead:
      'Alrason, Fethiye merkezli bir lojistik firmasıdır. Yurt içi nakliye, Türkiye–Avrupa kara taşımacılığı ve ithalat-ihracat lojistiğini özmal araçlarımızla planlar; yükleme gününden teslimata kadar sizi bilgilendiririz.',
    facts: [
      { k: 'Merkez', v: 'Fethiye / Muğla' },
      { k: 'Hat', v: 'Türkiye ⇄ Avrupa' },
      { k: 'Filo', v: 'Özmal araçlar' },
    ],
    waText: 'Merhaba Alrason, taşıma için teklif almak istiyorum.',
    pause: 'Arka plan videosunu durdur / oynat',
  },
  route: {
    kicker: 'Hat',
    title: 'Yüklemeden teslime, tek plan.',
    lead: 'Her sevkiyat aynı dört durakta ilerler. Hangi duraktayız, ne zaman varırız: soru sormanıza gerek kalmadan bilirsiniz.',
    stops: [
      { code: 'KM 0', title: 'Yükleme', text: 'Türkiye’nin her yerinden yükünüzü, uygun araçla ve planlanan saatte alırız.' },
      { code: 'YOL', title: 'Planlı rota', text: 'Rota, mola ve varış saatini önceden belirler, yol boyunca sizi bilgilendiririz.' },
      { code: 'SINIR', title: 'Avrupa geçişi', text: 'Sınır kapısı geçişini evrak akışınızla eş zamanlı planlarız; bekleme sürprizi azalır.' },
      { code: 'VARIŞ', title: 'Teslim', text: 'Yükünüzü Avrupa’daki adrese teslim eder, teslimi size anında bildiririz.' },
    ],
  },
  services: {
    kicker: 'Hizmetler',
    title: 'Üç iş, tek sorumlu.',
    lead: 'Yükünüzün türüne, rotasına ve tarihine göre doğru çözümü birlikte seçeriz. Aracı firma yok: aracı da planı da biz yönetiriz.',
    more: 'Bu hizmet için teklif al',
    items: [
      {
        id: 'yurt-ici-nakliye',
        code: '01',
        title: 'Yurt içi nakliye',
        answer:
          'Alrason, Türkiye genelinde iller arası kara nakliyesi yapar. Yükünüzü kendi araçlarımızla, belirlenen tarihte yükler ve adrese teslim ederiz; süreç boyunca tek bir operasyon sorumlusu sizinle iletişimde kalır.',
        points: ['İller arası kara taşımacılığı', 'Yüke ve hacme uygun araç planı', 'Tarihli yükleme, adrese teslim'],
      },
      {
        id: 'turkiye-avrupa-tasimaciligi',
        code: '02',
        title: 'Türkiye – Avrupa taşımacılığı',
        answer:
          'Alrason, Türkiye ile Avrupa ülkeleri arasında uluslararası kara taşımacılığı yapar. Rota, sınır geçişi ve teslim saatini baştan planlar; yükünüzün nerede olduğunu yol boyunca size bildiririz.',
        points: ['Türkiye çıkışlı ve Türkiye varışlı seferler', 'Sınır geçişi planlaması', 'Yol boyunca düzenli bilgilendirme'],
      },
      {
        id: 'ithalat-ihracat-lojistigi',
        code: '03',
        title: 'İthalat & ihracat lojistiği',
        answer:
          'Alrason, dış ticaret yapan firmaların taşıma ayağını üstlenir. Yükleme planı, araç tahsisi ve teslim takibini yürütür; gümrük evrakı sürecinde sizin gümrük müşavirinizle koordineli çalışırız.',
        points: ['İhracat yüklemelerinin planlanması', 'İthalat taşımalarında teslim takibi', 'Gümrük müşavirinizle koordinasyon'],
      },
    ],
  },
  fleet: {
    kicker: 'Filo',
    title: 'Araç bizim. Plan da.',
    unit: 'özmal araç',
    lead: 'Araçlarımız şirketimize aittir. Araç bulma beklemesi, üçüncü taraf belirsizliği ve “şoföre ulaşamıyoruz” telefonu yok: bakım, planlama ve sürücü koordinasyonu doğrudan bizde.',
    points: [
      { title: 'Doğrudan kontrol', text: 'Aracın nerede olduğunu aracı firmaya sormadan biliriz.' },
      { title: 'Planlı bakım', text: 'Araçlar sefer öncesi kontrol edilir; yolda risk azalır.' },
      { title: 'Uyumlu ekipman', text: 'Yükün türüne ve hacmine göre araç seçilir.' },
    ],
    imgAlt: 'Gece otoyolda ilerleyen Alrason tırı (temsili görsel)',
    note: 'Temsili görsel',
  },
  process: {
    kicker: 'Süreç',
    title: 'Dört adımda net iş.',
    steps: [
      { title: 'Talep', text: 'Yükleme ve teslim yeri, yük cinsi, ağırlık ve tarihi WhatsApp ya da telefonla iletirsiniz.' },
      { title: 'Teklif', text: 'Rota ve araç planına göre net bir fiyat ve tarih veririz.' },
      { title: 'Sefer', text: 'Yükleme yapılır, yol boyunca durumu size biz bildiririz.' },
      { title: 'Teslim', text: 'Yük adrese teslim edilir, teslim bilgisi anında size gelir.' },
    ],
  },
  band: { title: 'Bir sonraki yükünüz nereden nereye?', text: 'İki satırla yazın, planı biz çıkaralım.' },
  faq: {
    kicker: 'SSS',
    title: 'Sık sorulan sorular',
    items: [
      { q: 'Alrason hangi hizmetleri veriyor?', a: 'Alrason üç ana hizmet sunar: Türkiye içi iller arası nakliye, Türkiye ile Avrupa arasında uluslararası kara taşımacılığı ve dış ticaret yapan firmalar için ithalat-ihracat lojistiği.' },
      { q: 'Alrason nerede, hangi bölgelerden yük alıyor?', a: 'Merkezimiz Fethiye, Muğla’dadır (Taşyaka Mah. 256 Sk. No: 11). Yükü yalnızca Fethiye’den değil, Türkiye’nin her yerinden alırız.' },
      { q: 'Kendi araçlarınız var mı?', a: 'Evet. Alrason özmal araçlarla çalışır; araçlar şirketimize aittir. Bu sayede planlama, bakım ve sürücü iletişimi doğrudan bizim kontrolümüzdedir.' },
      { q: 'Avrupa’nın hangi ülkelerine taşıma yapıyorsunuz?', a: 'Türkiye ile Avrupa ülkeleri arasında kara yoluyla taşıma yapıyoruz. Rota, varış ülkesine ve yükün türüne göre planlanır; güncel hatlar için bize WhatsApp’tan ya da telefonla ulaşın.' },
      { q: 'Nakliye teklifi almak için hangi bilgiler gerekli?', a: 'Yükleme yeri, teslim yeri, yükün cinsi, yaklaşık ağırlık veya hacim ve tercih ettiğiniz tarih yeterlidir. Bu bilgileri WhatsApp’tan yazmanız en hızlı yoldur.' },
      { q: 'Gümrük işlemlerini siz mi yapıyorsunuz?', a: 'Gümrük beyannamesi gümrük müşavirlerinin yetkisindedir. Alrason taşımanın kendisini yürütür ve evrak sürecinde sizin gümrük müşavirinizle koordineli çalışır.' },
      { q: 'Sevkiyat sırasında yükümün nerede olduğunu öğrenebilir miyim?', a: 'Evet. Sefer boyunca durum bilgisini telefon ve WhatsApp üzerinden size biz iletiriz; tek bir operasyon sorumlusu sizinle iletişimde kalır.' },
    ],
  },
  contact: {
    kicker: 'İletişim',
    title: 'Yükünüzü anlatın, planı çıkaralım.',
    lead: 'Formu doldurun, mesajınız WhatsApp’ta hazır açılsın. İsterseniz doğrudan arayın.',
    labels: { phone: 'Telefon', whatsapp: 'WhatsApp', email: 'E-posta', address: 'Adres', hours: 'Çalışma saatleri' },
    form: {
      title: 'Hızlı teklif',
      name: 'Ad / Firma',
      phone: 'Telefon',
      from: 'Yükleme yeri',
      to: 'Teslim yeri',
      cargo: 'Yük cinsi, ağırlık / hacim',
      date: 'Tercih edilen tarih',
      submit: 'WhatsApp’ta gönder',
      mail: 'E-posta ile gönder',
      note: 'Bilgileriniz sunucumuzda saklanmaz; mesaj doğrudan WhatsApp ya da e-posta uygulamanızda açılır.',
      msgIntro: 'Merhaba Alrason, taşıma teklifi almak istiyorum.',
      service: 'Hizmet',
      chips: ['Yurt içi', 'Türkiye ⇄ Avrupa', 'İthalat / İhracat'],
      ph: { name: 'Ad Soyad veya firma', phone: '05xx xxx xx xx', from: 'Örn. Fethiye / Muğla', to: 'Örn. Münih / Almanya', cargo: 'Örn. 12 palet, 8 ton' },
      preview: 'WhatsApp mesaj önizlemesi',
      required: 'Bu alanı doldurun',
      slip: 'SEVK TALEBİ',
    },
    map: { title: 'Ofis konumu', load: 'Haritayı yükle', open: 'Google Haritalar’da aç' },
  },
  footer: { tagline: 'Türkiye ⇄ Avrupa kara taşımacılığı', rights: 'Tüm hakları saklıdır.', imgNote: 'Sitedeki araç görselleri temsilidir.', top: 'Başa dön' },
  bar: { call: 'Hemen ara', whatsapp: 'WhatsApp' },
};

const en: Content = {
  meta: {
    title: 'Alrason Logistics | Turkey – Europe Road Freight · Fethiye',
    description:
      'Fethiye-based Alrason provides domestic freight in Turkey, international road transport between Turkey and Europe, and import-export logistics. Own fleet, one point of contact, fast quotes.',
    ogAlt: 'Alrason Import Export Logistics logo',
  },
  nav: { services: 'Services', route: 'Route', fleet: 'Fleet', process: 'Process', faq: 'FAQ', contact: 'Contact', menu: 'Menu', close: 'Close' },
  cta: { quote: 'Get a quote on WhatsApp', call: 'Call now', whatsapp: 'WhatsApp', quoteShort: 'Get a quote' },
  hero: {
    eyebrow: 'Fethiye · Turkey ⇄ Europe',
    h1a: 'From Turkey to Europe,',
    h1Pre: 'From Turkey to ',
    h1Suf: ',',
    dests: [['eu', 'Europe'], ['de', 'Germany'], ['fr', 'France'], ['be', 'Belgium'], ['it', 'Italy'], ['pl', 'Poland'], ['ro', 'Romania'], ['hu', 'Hungary']],
    h1b: 'your freight with one point of contact.',
    lead:
      'Alrason is a logistics company based in Fethiye, Turkey. We plan domestic freight, Turkey–Europe road transport and import-export logistics with our own vehicles, and keep you informed from loading day to delivery.',
    facts: [
      { k: 'Base', v: 'Fethiye / Muğla' },
      { k: 'Route', v: 'Turkey ⇄ Europe' },
      { k: 'Fleet', v: 'Own vehicles' },
    ],
    waText: 'Hello Alrason, I would like a transport quote.',
    pause: 'Pause / play background video',
  },
  route: {
    kicker: 'Route',
    title: 'One plan, from loading to delivery.',
    lead: 'Every shipment moves through the same four stops. You know where your freight is and when it arrives, without having to ask.',
    stops: [
      { code: 'KM 0', title: 'Loading', text: 'We collect your freight anywhere in Turkey, with the right vehicle, at the planned time.' },
      { code: 'ROAD', title: 'Planned route', text: 'Route, rest stops and arrival time are set in advance, and we update you on the way.' },
      { code: 'BORDER', title: 'Into Europe', text: 'The border crossing is planned together with your paperwork, so there are fewer surprise delays.' },
      { code: 'ARRIVAL', title: 'Delivery', text: 'We deliver to the address in Europe and confirm the delivery right away.' },
    ],
  },
  services: {
    kicker: 'Services',
    title: 'Three services, one responsible team.',
    lead: 'We choose the right solution together, based on your cargo, route and date. No middlemen: we manage both the vehicle and the plan.',
    more: 'Get a quote for this service',
    items: [
      {
        id: 'domestic-freight',
        code: '01',
        title: 'Domestic freight in Turkey',
        answer:
          'Alrason provides intercity road freight across Turkey. We load your cargo with our own vehicles on the agreed date and deliver it to the address, with a single operations contact staying in touch throughout.',
        points: ['Intercity road transport', 'Vehicle planned for your load and volume', 'Scheduled loading, door delivery'],
      },
      {
        id: 'turkey-europe-transport',
        code: '02',
        title: 'Turkey – Europe road transport',
        answer:
          'Alrason carries freight by road between Turkey and European countries. We plan the route, border crossing and delivery time up front, and tell you where your cargo is along the way.',
        points: ['Exports from and imports to Turkey', 'Border crossing planning', 'Regular updates on the road'],
      },
      {
        id: 'import-export-logistics',
        code: '03',
        title: 'Import & export logistics',
        answer:
          'Alrason handles the transport side of foreign trade. We run loading plans, vehicle allocation and delivery follow-up, and work in step with your customs broker on the paperwork.',
        points: ['Export loading plans', 'Delivery follow-up for imports', 'Coordination with your customs broker'],
      },
    ],
  },
  fleet: {
    kicker: 'Fleet',
    title: 'Our trucks. Our plan.',
    unit: 'company-owned vehicles',
    lead: 'Our vehicles belong to the company. No waiting for a truck, no third-party uncertainty, no “we can’t reach the driver” calls: maintenance, planning and driver coordination are in our hands.',
    points: [
      { title: 'Direct control', text: 'We know where the truck is without asking a broker.' },
      { title: 'Planned maintenance', text: 'Vehicles are checked before each trip to reduce risk on the road.' },
      { title: 'Matched equipment', text: 'The vehicle is chosen for the type and volume of your load.' },
    ],
    imgAlt: 'Alrason truck on a highway at night (illustrative image)',
    note: 'Illustrative image',
  },
  process: {
    kicker: 'Process',
    title: 'Four clear steps.',
    steps: [
      { title: 'Request', text: 'Send pickup and delivery points, cargo type, weight and date by WhatsApp or phone.' },
      { title: 'Quote', text: 'We give you a clear price and date based on the route and vehicle plan.' },
      { title: 'Trip', text: 'Your cargo is loaded and we keep you updated on the road.' },
      { title: 'Delivery', text: 'Cargo is delivered to the address and you are notified at once.' },
    ],
  },
  band: { title: 'Where is your next load going?', text: 'Write two lines and we will draw up the plan.' },
  faq: {
    kicker: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      { q: 'What services does Alrason offer?', a: 'Alrason offers three core services: intercity freight within Turkey, international road transport between Turkey and Europe, and import-export logistics for trading companies.' },
      { q: 'Where is Alrason based and where do you collect freight?', a: 'Our office is in Fethiye, Muğla, Turkey. We collect freight not only in Fethiye but anywhere in Turkey.' },
      { q: 'Do you have your own vehicles?', a: 'Yes. Alrason works with company-owned vehicles, so planning, maintenance and driver communication are under our direct control.' },
      { q: 'Which European countries do you serve?', a: 'We transport freight by road between Turkey and European countries. The route is planned by destination and cargo type; contact us on WhatsApp or by phone for current routes.' },
      { q: 'What information do you need for a quote?', a: 'Pickup location, delivery location, cargo type, approximate weight or volume and your preferred date. Sending these on WhatsApp is the fastest way.' },
      { q: 'Do you handle customs clearance?', a: 'Customs declarations are filed by licensed customs brokers. Alrason runs the transport itself and coordinates with your customs broker on the paperwork.' },
      { q: 'Can I find out where my shipment is during transit?', a: 'Yes. We send you status updates by phone and WhatsApp throughout the trip, with one operations contact staying in touch.' },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: 'Tell us about your load. We will plan it.',
    lead: 'Fill in the form and your message opens ready in WhatsApp. Or just call us.',
    labels: { phone: 'Phone', whatsapp: 'WhatsApp', email: 'Email', address: 'Address', hours: 'Office hours' },
    form: {
      title: 'Quick quote',
      name: 'Name / Company',
      phone: 'Phone',
      from: 'Pickup location',
      to: 'Delivery location',
      cargo: 'Cargo type, weight / volume',
      date: 'Preferred date',
      submit: 'Send on WhatsApp',
      mail: 'Send by email',
      note: 'Your details are not stored on our server; the message opens directly in WhatsApp or your email app.',
      msgIntro: 'Hello Alrason, I would like a transport quote.',
      service: 'Service',
      chips: ['Domestic', 'Turkey ⇄ Europe', 'Import / Export'],
      ph: { name: 'Full name or company', phone: '+44 ...', from: 'e.g. Fethiye, Turkey', to: 'e.g. Munich, Germany', cargo: 'e.g. 12 pallets, 8 t' },
      preview: 'WhatsApp message preview',
      required: 'Please fill in this field',
      slip: 'SHIPMENT REQUEST',
    },
    map: { title: 'Office location', load: 'Load map', open: 'Open in Google Maps' },
  },
  footer: { tagline: 'Turkey ⇄ Europe road freight', rights: 'All rights reserved.', imgNote: 'Vehicle images on this site are illustrative.', top: 'Back to top' },
  bar: { call: 'Call now', whatsapp: 'WhatsApp' },
};

const de: Content = {
  meta: {
    title: 'Alrason Logistik | Straßentransport Türkei – Europa · Fethiye',
    description:
      'Alrason mit Sitz in Fethiye bietet Inlandstransporte in der Türkei, internationalen Straßengüterverkehr zwischen der Türkei und Europa sowie Import-Export-Logistik. Eigener Fuhrpark, ein Ansprechpartner, schnelle Angebote.',
    ogAlt: 'Logo von Alrason Import Export Logistik',
  },
  nav: { services: 'Leistungen', route: 'Route', fleet: 'Fuhrpark', process: 'Ablauf', faq: 'FAQ', contact: 'Kontakt', menu: 'Menü', close: 'Schließen' },
  cta: { quote: 'Angebot per WhatsApp', call: 'Jetzt anrufen', whatsapp: 'WhatsApp', quoteShort: 'Angebot' },
  hero: {
    eyebrow: 'Fethiye · Türkei ⇄ Europa',
    h1a: 'Von der Türkei nach Europa,',
    h1Pre: 'Von der Türkei nach ',
    h1Suf: ',',
    dests: [['eu', 'Europa'], ['de', 'Deutschland'], ['fr', 'Frankreich'], ['be', 'Belgien'], ['it', 'Italien'], ['pl', 'Polen'], ['ro', 'Rumänien'], ['hu', 'Ungarn']],
    h1b: 'Ihre Fracht mit einem Ansprechpartner.',
    lead:
      'Alrason ist ein Logistikunternehmen mit Sitz in Fethiye, Türkei. Wir planen Inlandstransporte, Straßentransporte Türkei–Europa und Import-Export-Logistik mit eigenen Fahrzeugen und halten Sie vom Ladetag bis zur Zustellung auf dem Laufenden.',
    facts: [
      { k: 'Sitz', v: 'Fethiye / Muğla' },
      { k: 'Route', v: 'Türkei ⇄ Europa' },
      { k: 'Fuhrpark', v: 'Eigene Fahrzeuge' },
    ],
    waText: 'Hallo Alrason, ich möchte ein Transportangebot anfragen.',
    pause: 'Hintergrundvideo pausieren / abspielen',
  },
  route: {
    kicker: 'Route',
    title: 'Ein Plan, von der Beladung bis zur Zustellung.',
    lead: 'Jede Sendung durchläuft dieselben vier Stationen. Sie wissen, wo Ihre Fracht ist und wann sie ankommt, ohne nachfragen zu müssen.',
    stops: [
      { code: 'KM 0', title: 'Beladung', text: 'Wir holen Ihre Fracht überall in der Türkei ab, mit dem passenden Fahrzeug, zur geplanten Zeit.' },
      { code: 'STRASSE', title: 'Geplante Route', text: 'Route, Pausen und Ankunftszeit stehen vorab fest; unterwegs informieren wir Sie.' },
      { code: 'GRENZE', title: 'Nach Europa', text: 'Der Grenzübertritt wird zusammen mit Ihren Papieren geplant, für weniger Wartezeit.' },
      { code: 'ANKUNFT', title: 'Zustellung', text: 'Wir liefern an die Adresse in Europa und bestätigen die Zustellung sofort.' },
    ],
  },
  services: {
    kicker: 'Leistungen',
    title: 'Drei Leistungen, ein verantwortliches Team.',
    lead: 'Wir wählen gemeinsam die passende Lösung, abgestimmt auf Ladung, Route und Termin. Keine Zwischenhändler: Fahrzeug und Planung liegen bei uns.',
    more: 'Angebot für diese Leistung',
    items: [
      {
        id: 'inlandstransport-tuerkei',
        code: '01',
        title: 'Inlandstransport Türkei',
        answer:
          'Alrason führt Straßentransporte zwischen Städten in der ganzen Türkei durch. Wir laden Ihre Fracht mit eigenen Fahrzeugen zum vereinbarten Termin und liefern an die Adresse; ein fester Ansprechpartner bleibt die ganze Zeit mit Ihnen in Kontakt.',
        points: ['Straßentransport zwischen Städten', 'Fahrzeug passend zu Ladung und Volumen', 'Terminierte Beladung, Lieferung an die Adresse'],
      },
      {
        id: 'transport-tuerkei-europa',
        code: '02',
        title: 'Transport Türkei – Europa',
        answer:
          'Alrason transportiert Fracht auf der Straße zwischen der Türkei und europäischen Ländern. Route, Grenzübertritt und Lieferzeit planen wir im Voraus und informieren Sie unterwegs, wo Ihre Ladung ist.',
        points: ['Exporte aus und Importe in die Türkei', 'Planung des Grenzübertritts', 'Regelmäßige Updates unterwegs'],
      },
      {
        id: 'import-export-logistik',
        code: '03',
        title: 'Import- & Exportlogistik',
        answer:
          'Alrason übernimmt die Transportseite im Außenhandel. Wir steuern Ladeplanung, Fahrzeugeinsatz und Zustellungsverfolgung und arbeiten bei den Papieren mit Ihrem Zollagenten zusammen.',
        points: ['Ladeplanung für Exporte', 'Zustellungsverfolgung bei Importen', 'Abstimmung mit Ihrem Zollagenten'],
      },
    ],
  },
  fleet: {
    kicker: 'Fuhrpark',
    title: 'Unsere Lkw. Unser Plan.',
    unit: 'eigene Fahrzeuge',
    lead: 'Unsere Fahrzeuge gehören dem Unternehmen. Kein Warten auf einen Lkw, keine Unsicherheit durch Dritte, keine Anrufe à la „Fahrer nicht erreichbar“: Wartung, Planung und Fahrerkoordination liegen bei uns.',
    points: [
      { title: 'Direkte Kontrolle', text: 'Wir wissen, wo der Lkw ist, ohne einen Vermittler zu fragen.' },
      { title: 'Geplante Wartung', text: 'Fahrzeuge werden vor jeder Fahrt geprüft, um Risiken zu senken.' },
      { title: 'Passende Ausrüstung', text: 'Das Fahrzeug wird nach Art und Volumen Ihrer Ladung gewählt.' },
    ],
    imgAlt: 'Alrason-Lkw nachts auf der Autobahn (Symbolbild)',
    note: 'Symbolbild',
  },
  process: {
    kicker: 'Ablauf',
    title: 'Vier klare Schritte.',
    steps: [
      { title: 'Anfrage', text: 'Senden Sie Lade- und Lieferort, Warenart, Gewicht und Termin per WhatsApp oder Telefon.' },
      { title: 'Angebot', text: 'Sie erhalten einen klaren Preis und Termin auf Basis von Route und Fahrzeugplan.' },
      { title: 'Fahrt', text: 'Ihre Fracht wird geladen, und wir informieren Sie unterwegs.' },
      { title: 'Zustellung', text: 'Die Ladung wird an die Adresse geliefert, und Sie werden sofort benachrichtigt.' },
    ],
  },
  band: { title: 'Wohin geht Ihre nächste Ladung?', text: 'Zwei Zeilen genügen, den Plan machen wir.' },
  faq: {
    kicker: 'FAQ',
    title: 'Häufige Fragen',
    items: [
      { q: 'Welche Leistungen bietet Alrason an?', a: 'Alrason bietet drei Kernleistungen: Inlandstransporte innerhalb der Türkei, internationalen Straßentransport zwischen der Türkei und Europa sowie Import-Export-Logistik für Handelsunternehmen.' },
      { q: 'Wo hat Alrason seinen Sitz, und wo wird Fracht abgeholt?', a: 'Unser Büro befindet sich in Fethiye, Muğla, Türkei. Wir holen Fracht nicht nur in Fethiye, sondern überall in der Türkei ab.' },
      { q: 'Haben Sie eigene Fahrzeuge?', a: 'Ja. Alrason arbeitet mit firmeneigenen Fahrzeugen; Planung, Wartung und Fahrerkommunikation liegen direkt bei uns.' },
      { q: 'Welche europäischen Länder bedienen Sie?', a: 'Wir transportieren Fracht auf der Straße zwischen der Türkei und europäischen Ländern. Die Route richtet sich nach Zielland und Warenart; aktuelle Verbindungen erfahren Sie per WhatsApp oder Telefon.' },
      { q: 'Welche Angaben brauchen Sie für ein Angebot?', a: 'Ladeort, Lieferort, Warenart, ungefähres Gewicht oder Volumen und Ihren Wunschtermin. Am schnellsten geht es per WhatsApp.' },
      { q: 'Übernehmen Sie die Zollabfertigung?', a: 'Zollanmeldungen erstellen zugelassene Zollagenten. Alrason führt den Transport selbst durch und stimmt sich bei den Papieren mit Ihrem Zollagenten ab.' },
      { q: 'Kann ich erfahren, wo meine Sendung unterwegs ist?', a: 'Ja. Wir informieren Sie während der Fahrt per Telefon und WhatsApp; ein fester Ansprechpartner bleibt mit Ihnen in Kontakt.' },
    ],
  },
  contact: {
    kicker: 'Kontakt',
    title: 'Beschreiben Sie Ihre Ladung. Wir planen.',
    lead: 'Füllen Sie das Formular aus, und Ihre Nachricht öffnet sich fertig in WhatsApp. Oder rufen Sie uns direkt an.',
    labels: { phone: 'Telefon', whatsapp: 'WhatsApp', email: 'E-Mail', address: 'Adresse', hours: 'Bürozeiten' },
    form: {
      title: 'Schnellangebot',
      name: 'Name / Firma',
      phone: 'Telefon',
      from: 'Ladeort',
      to: 'Lieferort',
      cargo: 'Warenart, Gewicht / Volumen',
      date: 'Wunschtermin',
      submit: 'Per WhatsApp senden',
      mail: 'Per E-Mail senden',
      note: 'Ihre Angaben werden nicht auf unserem Server gespeichert; die Nachricht öffnet sich direkt in WhatsApp oder Ihrem E-Mail-Programm.',
      msgIntro: 'Hallo Alrason, ich möchte ein Transportangebot anfragen.',
      service: 'Leistung',
      chips: ['Inland', 'Türkei ⇄ Europa', 'Import / Export'],
      ph: { name: 'Name oder Firma', phone: '+49 ...', from: 'z. B. Fethiye, Türkei', to: 'z. B. München', cargo: 'z. B. 12 Paletten, 8 t' },
      preview: 'Vorschau der WhatsApp-Nachricht',
      required: 'Bitte ausfüllen',
      slip: 'TRANSPORTANFRAGE',
    },
    map: { title: 'Bürostandort', load: 'Karte laden', open: 'In Google Maps öffnen' },
  },
  footer: { tagline: 'Straßentransport Türkei ⇄ Europa', rights: 'Alle Rechte vorbehalten.', imgNote: 'Fahrzeugbilder auf dieser Website sind Symbolbilder.', top: 'Nach oben' },
  bar: { call: 'Anrufen', whatsapp: 'WhatsApp' },
};

export const content: Record<Lang, Content> = { tr, en, de };

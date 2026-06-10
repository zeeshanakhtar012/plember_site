import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'kanalexpress',
  name: 'KanalExpress',
  domain: 'kanalexpress.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
    800: '#9f1239',
    900: '#4c0519',
  },
  accent: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
  },

  header: {
    logo: 'KanalExpress',
    subtitle: 'Express-Kanalreinigung – 24/7 in Hamburg',
  },

  hero: {
    badge: 'Express-Service 24/7',
    h1: 'Kanal verstopft?',
    h1Span: 'KanalExpress – schnell & günstig',
    subtitle: 'Express-Kanalreinigung zu günstigen Festpreisen. Wir sind in ganz Hamburg im Einsatz und befreien Ihre Kanäle schnell und gründlich.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: 'Express-Service', sub: 'Schnellster Einsatz in Hamburg' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Günstige Preise', sub: 'Bester Preis-Leistungs-Service' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Express-Technik', sub: 'Hightech für schnelle Resultate' },
    ],
  },

  services: [
    { slug: 'rohrreinigung', title: 'Rohrreinigung', shortTitle: 'Rohrreinigung', description: 'Professionelle Rohrreinigung mit modernster Hochdrucktechnik. Wir befreien Ihre Abflüsse und Rohre zuverlässig von hartnäckigen Verstopfungen.', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', featured: true, image: '/images/service-rohrreinigung.jpg' },
    { slug: 'abflussreinigung', title: 'Abflussreinigung', shortTitle: 'Abflussreinigung', description: 'Schnelle und gründliche Abflussreinigung in Hamburg. Wir beseitigen Verstopfungen in Waschbecken, Duschen und Toiletten im Handumdrehen.', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', featured: true, image: '/images/service-abfluss.jpg' },
    { slug: 'kanalreinigung', title: 'Kanalreinigung', shortTitle: 'Kanalreinigung', description: 'Komplette Kanalreinigung für Haus und Grundstück. Unser Team spült und reinigt Ihre Abwasserleitungen professionell und nachhaltig.', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', featured: true, image: '/images/service-kanal.jpg' },
    { slug: 'geruchsbeseitigung', title: 'Geruchsbeseitigung', shortTitle: 'Geruchsbeseitigung', description: 'Ursachenforschung und effektive Beseitigung unangenehmer Gerüche aus Abflüssen und Leitungen. Wir sorgen wieder für frische Luft in Ihren Räumen.', icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z', featured: true, image: '/images/service-geruchsbeseitigung.jpg' },
    { slug: 'kamerainspektion', title: 'Kamerainspektion', shortTitle: 'Kamerainspektion', description: 'Präzise Rohrzustandsanalyse per Kamera. Wir finden versteckte Schäden und Verstopfungen ohne Aufgraben – schnell und zuverlässig.', icon: 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z', featured: false, image: '/images/service-kamerainspektion.jpg' },
    { slug: 'rohr-und-kanalspuelung', title: 'Rohr- und Kanalspülung', shortTitle: 'Rohrspülung', description: 'Gründliche Spülung von Rohren und Kanälen mit Hochdruck. Zur Vorbeugung und Beseitigung von Ablagerungen und Verstopfungen.', icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z', featured: false, image: '/images/service-rohrspuelung.jpg' },
  ],

  reviews: [
    { name: 'Olaf W.', date: '2025-11-30', rating: 5, text: 'KanalExpress war sehr schnell und günstiger als erwartet. Die Kanalreinigung hat super geklappt und der Mitarbeiter war sehr nett.', verified: true, reply: 'Danke Olaf! Express ist unser Motto – freut uns, dass alles gepasst hat.' },
    { name: 'Ingrid K.', date: '2025-10-22', rating: 5, text: 'Top Service zum kleinen Preis. Der Abfluss in der Dusche lief gar nicht mehr – KanalExpress hat alles in 20 Minuten gerichtet.', verified: true },
    { name: 'Tom S.', date: '2025-09-15', rating: 4, text: 'Gute Arbeit und freundlicher Service. Der Preis war sehr fair. Einziger Minuspunkt: Die Anfahrt hat etwas länger gedauert als versprochen.', verified: true },
    { name: 'Svenja P.', date: '2025-08-09', rating: 5, text: 'KanalExpress hat meinen verstopften Küchenabfluss gerettet. Günstig, schnell und unkompliziert. Immer wieder gerne!', verified: true },
    { name: 'Jörg M.', date: '2025-07-05', rating: 5, text: 'Habe KanalExpress für eine Vorsorge-Spülung beauftragt. Super Beratung, faire Preise und saubere Arbeit. Kann ich nur empfehlen!', verified: false },
  ],

  faqs: [
    { question: 'Wie günstig ist KanalExpress wirklich?', answer: 'Wir bieten den besten Preis-Leistungs-Service in Hamburg. Dank unserer effizienten Arbeitsweise können wir Ihnen Festpreise anbieten, die deutlich unter dem Marktdurchschnitt liegen.' },
    { question: 'Wie schnell kommt der Express-Service?', answer: 'In Hamburg sind wir meist innerhalb von 30 Minuten bei Ihnen. Unser 24/7 Express-Notdienst ist rund um die Uhr einsatzbereit.' },
    { question: 'Bietet KanalExpress auch Hausbesuche zur Beratung an?', answer: 'Ja, wir kommen gerne zu Ihnen vorbei, beraten Sie unverbindlich und erstellen ein individuelles Angebot – natürlich kostenfrei.' },
    { question: 'Arbeiten Sie auch mit Versicherungen zusammen?', answer: 'Ja, wir arbeiten mit allen gängigen Versicherungen zusammen und helfen Ihnen bei der Abwicklung. Sie erhalten von uns eine detaillierte Rechnung.' },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv.svg' },
    { name: 'IHK Mitglied', src: '/images/ihk.svg' },
    { name: 'Proven Expert', src: '/images/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/images/handwerkskammer.svg' },
  ],

  whyChooseUs: {
    title: 'Warum KanalExpress?',
    subtitle: 'Schnell, günstig, zuverlässig – das ist unser Express-Versprechen.',
    reasons: [
      { number: '01', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', title: 'Express-Speed', text: 'In nur 30 Minuten sind wir bei Ihnen – schneller geht es nicht in Hamburg.' },
      { number: '02', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', title: 'Günstig & Fair', text: 'Bester Preis bei bester Qualität. Wir machen Rohrreinigung für jeden bezahlbar.' },
      { number: '03', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', title: 'Express-Technik', text: 'Mit modernster Ausrüstung lösen wir jedes Problem im Express-Tempo.' },
    ],
    stats: [
      { stat: '10+', label: 'Jahre Erfahrung' },
      { stat: '3.000+', label: 'Zufriedene Kunden' },
      { stat: '30 min', label: 'Express-Einsatz' },
      { stat: '24/7', label: 'Erreichbarkeit' },
    ],
    rating: { score: '4.7', count: '490+', label: 'Bewertungen auf ProvenExpert' },
  },

  about: {
    title: 'Über KanalExpress',
    subtitle: 'Express-Kanalreinigung zu günstigen Preisen',
    paragraphs: [
      'KanalExpress ist Ihr Express-Dienstleister für Kanal- und Rohrreinigung in Hamburg. Wir verbinden schnelle Einsätze mit günstigen Preisen – ohne Kompromisse bei der Qualität. Mit über 10 Jahren Erfahrung und tausenden zufriedenen Kunden sind wir die erste Adresse, wenn es schnell gehen muss.',
      'Unser Team besteht aus erfahrenen Fachkräften, die für jede Herausforderung gerüstet sind. Dank modernster Technik und cleverer Arbeitsabläufe können wir Verstopfungen und Kanalprobleme im Express-Tempo beheben – zu Preisen, die überzeugen.',
      'Als zertifizierter Fachbetrieb mit allen wichtigen Prüfsiegeln arbeiten wir nach höchsten Standards bei gleichzeitig maximaler Effizienz. Unser 24/7 Express-Notdienst ist immer für Sie da – KanalExpress, wenns schnell gehen muss!',
    ],
  },

  footer: {
    description: 'KanalExpress – Günstige Kanalreinigung in Hamburg. 24/7 Notdienst, faire Preise, Express-Service.',
    copyright: '© 2026 KanalExpress. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'KanalExpress – Kanalreinigung Hamburg 24/7',
    defaultDescription: 'KanalExpress: Günstige Kanalreinigung in Hamburg ✓ 24/7 Notdienst ✓ Faire Festpreise ✓ In 30 Minuten vor Ort ✓ Jetzt anrufen!',
    titleTemplate: '%s | KanalExpress Hamburg',
  },

  cityDetailList: ['Rohrreinigung', 'Verstopfungsbeseitigung', 'Abflussreinigung', '24/7 Notdienst', 'Transparente Festpreise'],
};

export default config;

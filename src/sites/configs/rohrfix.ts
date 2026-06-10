import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'rohrfix',
  name: 'RohrFIX',
  domain: 'rohrfix.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#450a0a',
  },
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },

  header: {
    logo: 'RohrFIX',
    subtitle: 'Schnelle Rohrreinigung – 24/7 für Hamburg',
  },

  hero: {
    badge: 'FIX 24/7',
    h1: 'Rohr kaputt?',
    h1Span: 'RohrFIX repariert sofort',
    subtitle: 'Blitzschneller Einsatz bei Verstopfungen und Rohrbrüchen. Wir sind in unter 45 Minuten bei Ihnen – rund um die Uhr, auch an Feiertagen.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: 'Sofort-Einsatz', sub: 'In unter 45 Minuten vor Ort' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Festpreis-Garantie', sub: 'Keine versteckten Kosten' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Moderne Technik', sub: 'Hochdruck-Spülung & Kamera' },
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
    { name: 'Markus B.', date: '2025-11-15', rating: 5, text: 'Super Service! RohrFIX kam innerhalb von 30 Minuten und hat die Verstopfung im Bad professionell beseitigt. Festpreis wurde eingehalten – top!', verified: true, reply: 'Vielen Dank Markus! Wir freuen uns, dass wir Ihnen so schnell helfen konnten.' },
    { name: 'Sabine W.', date: '2025-10-28', rating: 5, text: 'Nach einem Rohrbruch im Keller war RohrFIX zur Stelle. Schnell, sauber und kompetent. Absolut empfehlenswert!', verified: true },
    { name: 'Thomas K.', date: '2025-09-12', rating: 4, text: 'Guter Service, pünktlich und freundlich. Die Abflussreinigung hat super funktioniert. Ein Stern Abzug wegen der etwas langen Wartezeit am Telefon.', verified: true },
    { name: 'Julia M.', date: '2025-08-05', rating: 5, text: 'Ich hatte eine furchtbare Verstopfung in der Küche. RohrFIX hat alles wieder flott gemacht. Sehr netter Mitarbeiter. Gerne wieder!', verified: true },
    { name: 'Andreas S.', date: '2025-07-19', rating: 5, text: 'Preis-Leistung stimmt! Transparente Kommunikation und saubere Arbeit. Die Kamerainspektion war sehr aufschlussreich.', verified: false },
  ],

  faqs: [
    { question: 'Wie schnell kann RohrFIX bei mir sein?', answer: 'In Hamburg sind wir in der Regel innerhalb von 30-45 Minuten vor Ort. Unser Notdienst ist 24/7 erreichbar, auch an Sonn- und Feiertagen.' },
    { question: 'Was kostet eine Rohrreinigung bei RohrFIX?', answer: 'Wir arbeiten mit transparenten Festpreisen. Nach der ersten Diagnose nennen wir Ihnen den genauen Preis – ohne versteckte Kosten. Ein Anruf lohnt sich!' },
    { question: 'Welche Zahlungsmethoden akzeptieren Sie?', answer: 'Sie können bar, mit EC-Karte oder per Überweisung zahlen. Auf Wunsch stellen wir Ihnen auch eine Rechnung zur Vorlage bei der Versicherung.' },
    { question: 'Arbeiten Sie auch an Wochenenden und Feiertagen?', answer: 'Ja, unser 24/7 Notdienst ist jeden Tag im Jahr für Sie da – auch an Wochenenden und gesetzlichen Feiertagen. Der Service kostet keinen Aufpreis.' },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv.svg' },
    { name: 'IHK Mitglied', src: '/images/ihk.svg' },
    { name: 'Proven Expert', src: '/images/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/images/handwerkskammer.svg' },
  ],

  whyChooseUs: {
    title: 'Warum RohrFIX?',
    subtitle: 'Wir sind der zuverlässige Partner für Rohrreinigung in Hamburg – schnell, fair und kompetent.',
    reasons: [
      { number: '01', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', title: 'Schnell vor Ort', text: 'Unser FIX-Versprechen: In unter 45 Minuten sind wir bei Ihnen – mit vollem Einsatz.' },
      { number: '02', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', title: 'Faire Festpreise', text: 'Keine überraschenden Kosten. Sie erfahren den Preis vorab und zahlen genau das, was vereinbart wurde.' },
      { number: '03', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', title: 'Modernste Technik', text: 'Hochdruck-Spülung, Kamerainspektion & Co. – wir nutzen die beste Technik für Ihr Zuhause.' },
    ],
    stats: [
      { stat: '15+', label: 'Jahre Erfahrung' },
      { stat: '5.000+', label: 'Zufriedene Kunden' },
      { stat: '45 min', label: 'Durchschnittliche Ankunft' },
      { stat: '24/7', label: 'Erreichbarkeit' },
    ],
    rating: { score: '4.9', count: '850+', label: 'Bewertungen auf ProvenExpert' },
  },

  about: {
    title: 'Über RohrFIX',
    subtitle: 'Ihr Spezialist für Rohrreinigung in Hamburg',
    paragraphs: [
      'RohrFIX ist Ihr zuverlässiger Partner für Rohrreinigung und Kanalservice in Hamburg und Umgebung. Mit über 15 Jahren Erfahrung und tausenden zufriedenen Kunden stehen wir für schnelle Hilfe, wenn das Rohr verstopft ist oder der Abfluss nicht mehr abläuft.',
      'Unser Team besteht aus erfahrenen Fachkräften, die mit modernster Technik arbeiten. Von der Kamerainspektion bis zur Hochdruckspülung – wir haben das richtige Werkzeug für jedes Problem. Dabei legen wir großen Wert auf Sauberkeit, Zuverlässigkeit und transparente Preise.',
      'Als zertifizierter Fachbetrieb mit TÜV-Prüfung und IHK-Mitgliedschaft arbeiten wir nach höchsten Qualitätsstandards. Unren 24/7 Notdienst erreichen Sie jederzeit – wir sind für Sie da, wenn es brennt!',
    ],
  },

  footer: {
    description: 'RohrFIX – Ihr schneller Rohrreinigungsdienst in Hamburg. 24/7 Notdienst, faire Preise, top Service.',
    copyright: '© 2026 RohrFIX. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'RohrFIX – Rohrreinigung Hamburg 24/7',
    defaultDescription: 'RohrFIX: Schnelle Rohrreinigung in Hamburg ✓ 24/7 Notdienst ✓ Faire Festpreise ✓ In 45 Minuten vor Ort ✓ Jetzt anrufen!',
    titleTemplate: '%s | RohrFIX Hamburg',
  },

  cityDetailList: ['Rohrreinigung', 'Verstopfungsbeseitigung', 'Abflussreinigung', '24/7 Notdienst', 'Transparente Festpreise'],
};

export default config;

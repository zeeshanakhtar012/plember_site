import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'rohrmeister',
  name: 'RohrMeister',
  domain: 'rohrmeister.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  accent: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },

  header: {
    logo: 'RohrMeister',
    subtitle: 'Meisterhafte Rohrreinigung – 24/7 in Hamburg',
  },

  hero: {
    badge: 'Meister-Notdienst',
    h1: 'Meisterhaft gelöst',
    h1Span: 'RohrMeister – Ihr Fachbetrieb',
    subtitle: 'Meisterhafte Rohrreinigung von erfahrenen Handwerkern. Wir lösen jedes Problem fachgerecht, sauber und garantiert zu einem Festpreis.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: 'Meisterhaft', sub: 'Handwerk vom Fachmann' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Qualität', sub: 'Geprüfte Meisterbetriebe' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Zuverlässig', sub: '24/7 für Sie da' },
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
    { name: 'Hans-Peter L.', date: '2025-11-18', rating: 5, text: 'RohrMeister hat bei uns im Altbau die gesamte Kanalreinigung gemacht. Sehr gründlich, sehr sauber. Der Meister wusste genau, was zu tun war.', verified: true, reply: 'Danke Hans-Peter! Altbau ist unsere Spezialität – schön, dass alles geklappt hat.' },
    { name: 'Anja T.', date: '2025-10-08', rating: 5, text: 'Hervorragender Service! Die Verstopfung im Bad war nach 20 Minuten behoben. Der Mitarbeiter war sehr freundlich und hat alles gut erklärt.', verified: true },
    { name: 'Bernd W.', date: '2025-09-25', rating: 4, text: 'Gute Arbeit, pünktlich und sauber. Die Kamerainspektion war sehr interessant. Etwas teurer als gedacht, aber die Qualität stimmt.', verified: true },
    { name: 'Karin S.', date: '2025-08-14', rating: 5, text: 'Nachdem ich stundenlang versucht habe, den Abfluss freizubekommen, kam RohrMeister und hatte es in 10 Minuten erledigt. Einfach klasse!', verified: true },
    { name: 'Martin D.', date: '2025-07-22', rating: 5, text: 'Absolute Profis! Von der telefonischen Beratung bis zur Ausführung alles top. Gerne wieder!', verified: false },
  ],

  faqs: [
    { question: 'Was macht RohrMeister anders als andere?', answer: 'Wir setzen auf echte Handwerkskunst und Meisterqualifikation. Jeder unserer Techniker ist bestens ausgebildet und verfügt über langjährige Erfahrung.' },
    { question: 'Bekomme ich eine Rechnung für die Versicherung?', answer: 'Ja, selbstverständlich. Sie erhalten von uns eine detaillierte Rechnung, die Sie bei Ihrer Versicherung einreichen können.' },
    { question: 'Wie lange dauert eine Rohrreinigung?', answer: 'Das hängt vom Problem ab. Einfache Verstopfungen sind oft in 15-30 Minuten erledigt. Bei komplexeren Fällen kann es länger dauern – wir informieren Sie vorab.' },
    { question: 'Muss ich vorbereitungen treffen?', answer: 'Nein, wir bringen alles Nötige mit. Stellen Sie nur sicher, dass der betroffene Bereich zugänglich ist. Der Rest ist unsere Sache.' },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv.svg' },
    { name: 'IHK Mitglied', src: '/images/ihk.svg' },
    { name: 'Proven Expert', src: '/images/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/images/handwerkskammer.svg' },
  ],

  whyChooseUs: {
    title: 'Warum RohrMeister?',
    subtitle: 'Meisterhaftes Handwerk trifft auf modernste Technik – dafür stehen wir.',
    reasons: [
      { number: '01', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', title: 'Meisterqualität', text: 'Unsere Mitarbeiter sind Handwerksmeister mit Prüfung und langjähriger Praxiserfahrung.' },
      { number: '02', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', title: 'Faire Meisterpreise', text: 'Sie zahlen einen fairen Preis für echte Meisterarbeit. Transparent und ohne böse Überraschungen.' },
      { number: '03', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', title: 'Modernste Technik', text: 'Hochdruckreiniger, Kameratechnik und mehr – wir arbeiten mit dem besten Equipment.' },
    ],
    stats: [
      { stat: '20+', label: 'Jahre Erfahrung' },
      { stat: '4.000+', label: 'Zufriedene Kunden' },
      { stat: '30 min', label: 'Schnellster Einsatz' },
      { stat: '24/7', label: 'Erreichbarkeit' },
    ],
    rating: { score: '4.9', count: '720+', label: 'Bewertungen auf ProvenExpert' },
  },

  about: {
    title: 'Über RohrMeister',
    subtitle: 'Ihr Meisterbetrieb für Rohrreinigung in Hamburg',
    paragraphs: [
      'RohrMeister ist ein traditionsreicher Meisterbetrieb für Rohr- und Kanalreinigung in Hamburg. Mit über 20 Jahren Erfahrung und einem Team aus geprüften Handwerksmeistern bieten wir erstklassige Qualität und zuverlässigen Service.',
      'Wir verstehen unser Handwerk als Berufung. Jeder Auftrag wird mit der gleichen Sorgfalt und Präzision ausgeführt – egal ob es sich um eine einfache Verstopfung oder eine komplexe Kanalsanierung handelt. Unsere Kunden schätzen die persönliche Beratung und die transparente Kommunikation.',
      'Als zertifizierter Meisterbetrieb mit TÜV-Prüfung und Handwerkskammer-Mitgliedschaft arbeiten wir nach strengen Qualitätsstandards. Unser 24/7 Notdienst ist jederzeit für Sie erreichbar – meisterhaft, schnell und fair.', 
    ],
  },

  footer: {
    description: 'RohrMeister – Ihr Meisterbetrieb für Rohrreinigung in Hamburg. 24/7 Notdienst, faire Preise, meisterhafte Qualität.',
    copyright: '© 2026 RohrMeister. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'RohrMeister – Rohrreinigung Hamburg 24/7',
    defaultDescription: 'RohrMeister: Meisterhafte Rohrreinigung in Hamburg ✓ 24/7 Notdienst ✓ Geprüfter Meisterbetrieb ✓ Faire Preise ✓ Jetzt anrufen!',
    titleTemplate: '%s | RohrMeister Hamburg',
  },

  cityDetailList: ['Rohrreinigung', 'Verstopfungsbeseitigung', 'Abflussreinigung', '24/7 Notdienst', 'Transparente Festpreise'],
};

export default config;

import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'abflusskoenig',
  name: 'AbflussKönig',
  domain: 'abflusskoenig.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#f7fee7',
    100: '#ecfccb',
    200: '#d9f99d',
    300: '#bef264',
    400: '#a3e635',
    500: '#84cc16',
    600: '#65a30d',
    700: '#4d7c0f',
    800: '#3f6212',
    900: '#1a2e05',
  },
  accent: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },

  header: {
    logo: 'AbflussKönig',
    subtitle: 'Königliche Abflussreinigung – 24/7 in Hamburg',
  },

  hero: {
    badge: 'Königliche Hilfe',
    h1: 'Abfluss zu?',
    h1Span: 'Der König macht den Abfluss frei',
    subtitle: 'Königliche Abflussreinigung für Hamburg und Umgebung. Wir befreien Ihre Leitungen zuverlässig – schnell, sauber und zu königlich fairen Preisen.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: 'Königlich schnell', sub: 'In 30-45 Minuten vor Ort' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Königlich fair', sub: 'Festpreise ohne Extrakosten' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Königliche Technik', sub: 'Hightech-Geräte im Einsatz' },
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
    { name: 'Königliche Kundin Ute M.', date: '2025-11-25', rating: 5, text: 'Der Name ist Programm! AbflussKönig hat unseren total verstopften Abfluss im Bad königlich freigemacht. Sehr freundlich und schnell!', verified: true, reply: 'Vielen Dank Ute! Königliche Kunden verdienen königlichen Service!' },
    { name: 'Ralf N.', date: '2025-10-19', rating: 5, text: 'Hatte eine fiese Verstopfung in der Küche. AbflussKönig kam pünktlich, hat alles erklärt und das Problem gelöst. Preis war vorher klar.', verified: true },
    { name: 'Bianca Z.', date: '2025-09-08', rating: 4, text: 'Guter Service! Die Kommunikation war etwas chaotisch, aber die Arbeit war top und der Preis fair. Würde ich wieder buchen.', verified: true },
    { name: 'Stefan L.', date: '2025-08-17', rating: 5, text: 'Samstagabend verstopfter Abfluss – wer hilft? AbflussKönig! Innerhalb von 40 Minuten war alles erledigt. Ein Hoch auf den König!', verified: true },
    { name: 'Monika B.', date: '2025-07-30', rating: 5, text: 'Sehr freundliches Team und saubere Arbeit. Der König hat uns auch gleich Tipps gegeben, wie wir Verstopfungen vorbeugen können.', verified: false },
  ],

  faqs: [
    { question: 'Wie schnell ist der AbflussKönig zur Stelle?', answer: 'In Hamburg sind wir meist innerhalb von 30-45 Minuten vor Ort. Unser königlicher Notdienst arbeitet 24/7 – auch an Sonn- und Feiertagen.' },
    { question: 'Was kostet der königliche Service?', answer: 'Wir arbeiten mit fairen Festpreisen. Nach der ersten Begutachtung nennen wir Ihnen den genauen Preis – transparent und ohne versteckte Kosten.' },
    { question: 'Bietet der König auch einen Vor-Ort-Termin am Wochenende?', answer: 'Ja, unser 24/7 Notdienst ist auch samstags, sonntags und an Feiertagen für Sie da – zum gleichen fairen Preis.' },
    { question: 'Kann der König auch bei Kanalproblemen helfen?', answer: 'Aber natürlich! Von der einfachen Abflussreinigung bis zur kompletten Kanalspülung – der König hat für jedes Problem die passende Lösung.' },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv.svg' },
    { name: 'IHK Mitglied', src: '/images/ihk.svg' },
    { name: 'Proven Expert', src: '/images/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/images/handwerkskammer.svg' },
  ],

  whyChooseUs: {
    title: 'Warum AbflussKönig?',
    subtitle: 'Königliche Qualität für Ihre Abflüsse – das ist unser Versprechen.',
    reasons: [
      { number: '01', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', title: 'Königlich schnell', text: 'Unser königliches Tempo: In unter 45 Minuten sind wir bei Ihnen – versprochen!' },
      { number: '02', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', title: 'Königlich fair', text: 'Festpreise für alle Leistungen. Was wir besprechen, wird eingehalten – ohne Wenn und Aber.' },
      { number: '03', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', title: 'Königliche Technik', text: 'Modernste Reinigungs- und Diagnosetechnik für perfekte Ergebnisse – wie es sich für einen König gehört.' },
    ],
    stats: [
      { stat: '15+', label: 'Jahre Erfahrung' },
      { stat: '4.500+', label: 'Zufriedene Kunden' },
      { stat: '40 min', label: 'Schnellster Einsatz' },
      { stat: '24/7', label: 'Erreichbarkeit' },
    ],
    rating: { score: '4.8', count: '580+', label: 'Bewertungen auf ProvenExpert' },
  },

  about: {
    title: 'Über AbflussKönig',
    subtitle: 'Königliche Abflussreinigung in Hamburg',
    paragraphs: [
      'AbflussKönig ist Ihr königlicher Dienstleister für Abfluss- und Rohrreinigung in Hamburg. Mit über 15 Jahren Erfahrung und tausenden zufriedenen Kunden haben wir uns einen Namen gemacht – als zuverlässiger Partner, der hält, was er verspricht.',
      'Unser Motto: Königlich fair, königlich schnell, königlich gut. Jeder unserer Techniker ist ein erfahrener Profi, der mit modernster Technik arbeitet und größten Wert auf Sauberkeit und Kundenzufriedenheit legt.',
      'Als TÜV-geprüfter und IHK-zertifizierter Betrieb bieten wir höchste Qualität und Transparenz. Unser 24/7 Notdienst ist rund um die Uhr für Sie da – denn echte Könige haben immer Zeit für ihre Kunden.',
    ],
  },

  footer: {
    description: 'AbflussKönig – Königliche Abflussreinigung in Hamburg. 24/7 Notdienst, faire Preise, top Service.',
    copyright: '© 2026 AbflussKönig. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'AbflussKönig – Abflussreinigung Hamburg 24/7',
    defaultDescription: 'AbflussKönig: Königliche Abflussreinigung in Hamburg ✓ 24/7 Notdienst ✓ Faire Festpreise ✓ 45 Minuten vor Ort ✓ Jetzt anrufen!',
    titleTemplate: '%s | AbflussKönig Hamburg',
  },

  cityDetailList: ['Rohrreinigung', 'Verstopfungsbeseitigung', 'Abflussreinigung', '24/7 Notdienst', 'Transparente Festpreise'],
};

export default config;

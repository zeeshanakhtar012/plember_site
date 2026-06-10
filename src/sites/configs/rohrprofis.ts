import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'rohrprofis',
  name: 'RohrProfis',
  domain: 'rohrprofis.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: '24/7',
  theme: 'premium',

  brand: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  accent: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#dc2626',
    600: '#b91c1c',
    700: '#991b1b',
    800: '#7f1d1d',
    900: '#661616',
  },

  header: {
    logo: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    subtitle: 'Ihr Profi für Rohrreinigung und Notdienst',
  },

  hero: {
    badge: 'Notruf 24/7',
    h1: 'Abfluss zu?',
    h1Span: 'RohrProfis sind sofort da',
    subtitle:
      'Professionelle Rohrreinigung bei Verstopfungen aller Art. Wir kommen schnell, arbeiten gründlich und berechnen fairste Preise.',
    features: [
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: '30-60 Min Reaktionszeit',
        sub: 'Schnell vor Ort',
      },
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: 'Garantie 100% Zufrieden',
        sub: 'Qualität garantiert',
      },
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: 'Festpreise Transparent',
        sub: 'Keine versteckten Kosten',
      },
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: '24/7 Hotline Immer da',
        sub: 'Rund um die Uhr erreichbar',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung',
      shortTitle: 'Rohrreinigung',
      description:
        'Professionelle Rohrreinigung von Profis für Profis. Wir beseitigen Verstopfungen in allen Rohrleitungen – schnell und nachhaltig.',
      icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
      featured: true,
      image: '/images/service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung',
      shortTitle: 'Abflussreinigung',
      description:
        'Schnelle Abflussreinigung für Küche, Bad und WC. Die RohrProfis befreien Ihre Leitungen zuverlässig von Verstopfungen.',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      featured: true,
      image: '/images/service-abflussreinigung.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung',
      shortTitle: 'Kanalreinigung',
      description:
        'Gründliche Kanalreinigung mit Fräskopf und Hochdruckspülung. Wir entfernen Wurzeln, Fett und Ablagerungen.',
      icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
      featured: true,
      image: '/images/service-kanalreinigung.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Wir finden und beseitigen die Ursache unangenehmer Gerüche aus Abflüssen und Kanälen. Für ein angenehmes Raumklima.',
      icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
      featured: false,
      image: '/images/service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion',
      shortTitle: 'Kamerainspektion',
      description:
        'Professionelle Kamerainspektion zur genauen Diagnose. Wir sehen jedes Rohr von innen – ohne Bohren oder Aufgraben.',
      icon: 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z',
      featured: false,
      image: '/images/service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- und Kanalspülung',
      shortTitle: 'Rohrspülung',
      description:
        'Hochdruck-Rohrspülung zur gründlichen Reinigung. Entfernt zuverlässig Ablagerungen und sorgt für freien Durchfluss.',
      icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z',
      featured: false,
      image: '/images/service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Stefan Krause',
      date: '2025-02-03',
      rating: 5,
      text: 'Absolute Profis! Die Rohrreinigung war schnell und gründlich. Der Techniker hat alles erklärt und der Preis war vorher klar.',
      verified: true,
      reply: 'Vielen Dank Stefan! Das ist genau das, wofür wir stehen.',
    },
    {
      name: 'Nicole Baumann',
      date: '2024-12-20',
      rating: 5,
      text: 'Sehr kompetenter Service. Die Kamerainspektion hat gezeigt, dass alles in Ordnung ist – keine unnötigen Kosten. Ehrlich!',
      verified: true,
    },
    {
      name: 'Robin Schäfer',
      date: '2024-11-12',
      rating: 5,
      text: 'Sonntag Abend verstopfte Toilette – die RohrProfis waren innerhalb von 40 Minuten da. Top Service, nettes Team.',
      verified: true,
      reply: 'Danke Robin! Wir lassen unsere Kunden nicht im Stich.',
    },
    {
      name: 'Diana Wolff',
      date: '2024-10-08',
      rating: 4,
      text: 'Gute Arbeit, freundlicher Mitarbeiter. Die Geruchsbeseitigung hat super geklappt. Preis war angemessen.',
      verified: true,
    },
    {
      name: 'Frank Lehmann',
      date: '2024-09-01',
      rating: 5,
      text: 'Ich bin Handwerker und kenne mich aus. Die RohrProfis arbeiten sauber und professionell. Klare Empfehlung!',
      verified: true,
      reply: 'Vielen Dank Frank! Ein Kompliment von einem Fachmann bedeutet uns viel.',
    },
    {
      name: 'Sandra König',
      date: '2024-07-20',
      rating: 5,
      text: 'Die Kanalreinigung bei unserem Mehrfamilienhaus war perfekt. Alles sauber, nette Kommunikation, fairer Preis.',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell seid ihr vor Ort?',
      answer: 'Als Profis wissen wir, dass Zeit Geld ist. Wir sind in der Regel innerhalb von 30 bis 60 Minuten bei Ihnen.',
    },
    {
      question: 'Arbeitet ihr an Feiertagen?',
      answer: 'Ja, unser 24/7 Notdienst ist auch an Sonn- und Feiertagen aktiv. Keine Aufpreise für Wochenendarbeit.',
    },
    {
      question: 'Wie werden die Kosten berechnet?',
      answer: 'Wir arbeiten mit Festpreisen. Sie bekommen vor Arbeitsbeginn einen genauen Kostenvoranschlag.',
    },
    {
      question: 'Welche Zahlungsarten gibt es?',
      answer: 'Bar, EC-Karte oder Überweisung. Wir stellen auf Wunsch auch eine ausführliche Rechnung aus.',
    },
    {
      question: 'Habt ihr eine Versicherung?',
      answer: 'Ja, wir sind umfassend haftpflichtversichert. Sie haben immer die Sicherheit einer professionellen Ausführung.',
    },
    {
      question: 'Was kostet eine Rohrreinigung im Durchschnitt?',
      answer: 'Die Kosten variieren je nach Aufwand. Die Erstinspektion ist bei uns kostenlos und unverbindlich.',
    },
    {
      question: 'Wie kann ich Verstopfungen vermeiden?',
      answer: 'Regelmäßige Spülungen und Inspektionen helfen. Wir beraten Sie gerne zu vorbeugenden Maßnahmen.',
    },
    {
      question: 'Bietet ihr auch Wartungsverträge für Firmen an?',
      answer: 'Ja, wir betreuen gewerbliche Kunden mit maßgeschneiderten Wartungsplänen und regelmäßigen Inspektionen.',
    },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv-badge.png' },
    { name: 'IHK Mitglied', src: '/images/ihk-badge.png' },
    { name: 'Proven Expert', src: '/images/proven-expert-badge.png' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz-badge.png' },
    { name: 'Handwerkskammer', src: '/images/hwk-badge.png' },
  ],

  whyChooseUs: {
    title: 'Warum wir?',
    subtitle: 'Warum die RohrProfis?',
    reasons: [
      {
        number: '01',
        icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
        title: 'Fachkompetenz Pur',
        text: 'Unsere Techniker sind geprüfte Rohrreiniger mit langjähriger Berufserfahrung und regelmäßigen Schulungen.',
      },
      {
        number: '02',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Transparente Preise',
        text: 'Keine unnötigen Kosten, keine versteckten Gebühren. Sie zahlen genau den vereinbarten Festpreis.',
      },
      {
        number: '03',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Lokale Präsenz',
        text: 'Wir sind in ganz Deutschland unterwegs und dank lokaler Stützpunkte immer schnell bei Ihnen.',
      },
      {
        number: '04',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Rundum-Sorglos-Service',
        text: 'Von der Diagnose bis zur Reinigung und Nachkontrolle – wir lassen Sie nicht allein.',
      },
    ],
    stats: [
      { stat: '800+', label: 'Einsätze pro Jahr' },
      { stat: '24/7', label: 'Erreichbarkeit' },
      { stat: '30-60', label: 'Minuten Reaktionszeit' },
      { stat: '100%', label: 'Kundenzufriedenheit' },
    ],
    rating: {
      score: '4.9',
      count: '600+',
      label: 'Google Bewertungen',
    },
  },

  about: {
    title: 'Über RohrProfis',
    subtitle: 'Professionelle Rohrreinigung mit Leidenschaft',
    paragraphs: [
      'Die RohrProfis sind Ihr erfahrener Partner für Rohrreinigung, Abflussreinigung und Kanalservice. Mit einem Team aus zertifizierten Fachkräften bieten wir höchste Qualität zu fairen Preisen.',
      'Unsere Mission: Jede Verstopfung schnell, sauber und nachhaltig zu beseitigen. Dafür setzen wir modernste Technik ein – von der Kameradiagnose bis zur Hochdruckspülung.',
      'Vertrauen Sie auf die RohrProfis. Wir sind 24/7 für Sie da – mit Professionalität, Zuverlässigkeit und einem Lächeln.',
    ],
  },

  footer: {
    description:
      'RohrProfis – Ihr Profi für Rohrreinigung, Abflussreinigung und Kanalservice. 24/7 Notdienst, transparente Preise, schnelle Hilfe.',
    copyright: 'RohrProfis – Rohrreinigung in ganz Deutschland',
  },

  meta: {
    defaultTitle: 'RohrProfis – Rohrreinigung & Notdienst 24/7',
    defaultDescription:
      'RohrProfis: Professionelle Rohrreinigung ✓ 24/7 Notruf ✓ Festpreise ✓ Schnell & zuverlässig ✓ Jetzt anrufen!',
    titleTemplate: '%s – RohrProfis',
  },

  cityDetailList: [
    'Rohrreinigung',
    'Verstopfungsbeseitigung',
    'Abflussreinigung',
    '24/7 Notdienst',
    'Transparente Festpreise',
  ],
};

export default config;

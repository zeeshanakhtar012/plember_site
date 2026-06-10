import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'abflussaktiv',
  name: 'AbflussAktiv',
  domain: 'abflussaktiv.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: '24/7',
  theme: 'premium',

  brand: {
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
  accent: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#0d9488',
    600: '#0f766e',
    700: '#115e59',
    800: '#134e4a',
    900: '#134e4a',
  },

  header: {
    logo: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    subtitle: 'Aktiv für freie Abflüsse – 24/7',
  },

  hero: {
    badge: 'Aktiv vor Ort 24/7',
    h1: 'Abfluss verstopft?',
    h1Span: 'AbflussAktiv hilft schnell',
    subtitle:
      'Wir sind aktiv, wenn andere schlafen. Schnelle und professionelle Abfluss- und Rohrreinigung – zu jeder Tages- und Nachtzeit.',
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
        'Aktive Rohrreinigung mit modernster Hochdrucktechnik. Wir lösen jede Verstopfung – schnell, sauber, effektiv.',
      icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
      featured: true,
      image: '/images/service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung',
      shortTitle: 'Abflussreinigung',
      description:
        'Aktive Abflussreinigung bei verstopften Waschbecken, Duschen oder Toiletten. Wir handeln sofort.',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      featured: true,
      image: '/images/service-abflussreinigung.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung',
      shortTitle: 'Kanalreinigung',
      description:
        'Aktive Kanalreinigung für Privat- und Gewerbeimmobilien. Wir befreien Ihr Abwassersystem von Ablagerungen.',
      icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
      featured: true,
      image: '/images/service-kanalreinigung.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Aktive Geruchsbeseitigung für Abflüsse und Kanäle. Wir finden die Quelle und beseitigen Gerüche nachhaltig.',
      icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
      featured: false,
      image: '/images/service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion',
      shortTitle: 'Kamerainspektion',
      description:
        'Aktive Schadensdiagnose per Kamera. Wir prüfen Ihre Leitungen gründlich und zeigen Ihnen das Ergebnis.',
      icon: 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z',
      featured: false,
      image: '/images/service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- und Kanalspülung',
      shortTitle: 'Rohrspülung',
      description:
        'Aktive Hochdruckspülung für Rohre und Kanäle. Entfernt Fett, Kalk und Ablagerungen zuverlässig.',
      icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z',
      featured: false,
      image: '/images/service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Lukas Wagner',
      date: '2025-01-25',
      rating: 5,
      text: 'AbflussAktiv war super! Mein Waschbecken war komplett zu und in unter einer Stunde war alles wieder frei. Freundlich und kompetent.',
      verified: true,
      reply: 'Vielen Dank Lukas! Aktiv und schnell – genau unser Motto.',
    },
    {
      name: 'Anna Vogt',
      date: '2024-12-12',
      rating: 5,
      text: 'Hatte eine Verstopfung im Hauptkanal. AbflussAktiv hat alles gefilmt und dann mit Hochdruck gespült. Perfekte Arbeit!',
      verified: true,
    },
    {
      name: 'Maximilian Hahn',
      date: '2024-11-05',
      rating: 5,
      text: '24/7 Notdienst und das an einem Feiertag! Kein Aufpreis, schnelle Hilfe, top Qualität. Mehr kann man nicht verlangen.',
      verified: true,
      reply: 'Danke Max! Wir sind immer aktiv für unsere Kunden.',
    },
    {
      name: 'Laura Engel',
      date: '2024-10-15',
      rating: 4,
      text: 'Guter Service, alles sauber gemacht. Die Geruchsbeseitigung hat sehr gut geholfen. Ein kleiner Abzug weil die Anfahrt etwas länger dauerte.',
      verified: true,
    },
    {
      name: 'Oliver Graf',
      date: '2024-09-10',
      rating: 5,
      text: 'Schon zum zweiten Mal bei uns im Einsatz. Immer zuverlässig, immer freundlich, immer faire Preise. Absolute Empfehlung!',
      verified: true,
      reply: 'Vielen Dank Oliver! Wir freuen uns auf viele weitere Einsätze für Sie.',
    },
    {
      name: 'Katharina Blum',
      date: '2024-08-05',
      rating: 5,
      text: 'Die Rohrspülung hat bei uns im Altbau Wunder gewirkt. Endlich läuft das Wasser wieder richtig ab!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell seid ihr vor Ort?',
      answer: 'Unser Ziel ist es, innerhalb von 30 bis 60 Minuten bei Ihnen zu sein. Aktiv und schnell – so arbeiten wir.',
    },
    {
      question: 'Seid ihr auch an Feiertagen aktiv?',
      answer: 'Ja, wir sind 24/7 aktiv – auch an Sonn- und Feiertagen. Keine zusätzlichen Gebühren für den Notdienst.',
    },
    {
      question: 'Wie sind eure Preise?',
      answer: 'Wir arbeiten mit Festpreisen. Vorab erhalten Sie einen transparenten Kostenvoranschlag – keine Überraschungen.',
    },
    {
      question: 'Welche Zahlungsmittel akzeptiert ihr?',
      answer: 'Bar, EC-Karte und Überweisung. Die Rechnung erhalten Sie per E-Mail oder auf Wunsch ausgedruckt.',
    },
    {
      question: 'Seid ihr versichert?',
      answer: 'Ja, wir sind vollständig versichert. Alle Arbeiten werden fachgerecht und nach den geltenden Vorschriften durchgeführt.',
    },
    {
      question: 'Was kostet eine Abflussreinigung?',
      answer: 'Die Kosten richten sich nach dem Aufwand. Die erste Besichtigung und Diagnose ist kostenlos.',
    },
    {
      question: 'Wie beuge ich Verstopfungen vor?',
      answer: 'Regelmäßige Rohrspülungen und Kamerainspektionen helfen, Probleme frühzeitig zu erkennen. Wir beraten Sie gerne.',
    },
    {
      question: 'Betreut ihr auch Firmenkunden?',
      answer: 'Ja, wir bieten maßgeschneiderte Wartungsverträge für Unternehmen, Hausverwaltungen und die Industrie an.',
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
    subtitle: 'Warum AbflussAktiv?',
    reasons: [
      {
        number: '01',
        icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
        title: 'Aktive Erfahrung',
        text: 'Seit über 12 Jahren sind wir aktiv in der Rohrreinigung unterwegs. Tausende zufriedene Kunden sprechen für uns.',
      },
      {
        number: '02',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Klare Festpreise',
        text: 'Transparente Preise von Anfang an. Sie wissen vorher genau, was auf Sie zukommt.',
      },
      {
        number: '03',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Schnell aktiv',
        text: 'Durch unsere lokale Präsenz sind wir immer schnell vor Ort. Kurze Wege bedeuten schnelle Hilfe.',
      },
      {
        number: '04',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Kundennähe',
        text: 'Wir hören zu, beraten und handeln. Ihre Zufriedenheit ist unser aktives Ziel.',
      },
    ],
    stats: [
      { stat: '700+', label: 'Einsätze pro Jahr' },
      { stat: '24/7', label: 'Erreichbarkeit' },
      { stat: '30-60', label: 'Minuten Reaktionszeit' },
      { stat: '100%', label: 'Kundenzufriedenheit' },
    ],
    rating: {
      score: '4.8',
      count: '450+',
      label: 'Google Bewertungen',
    },
  },

  about: {
    title: 'Über AbflussAktiv',
    subtitle: 'Aktiv für saubere Leitungen',
    paragraphs: [
      'AbflussAktiv ist Ihr aktiver Partner für Rohrreinigung, Abflussreinigung und Kanalservice. Mit langjähriger Erfahrung und hochmoderner Technik sorgen wir für freie Leitungen.',
      'Unser Team arbeitet lösungsorientiert und kundenfreundlich. Wir nehmen uns Zeit für eine gründliche Diagnose und führen die Reinigung professionell und sauber durch.',
      'Wenn der Abfluss zu ist, sind wir aktiv. Rufen Sie uns an – wir sind 24/7 für Sie da!',
    ],
  },

  footer: {
    description:
      'AbflussAktiv – Ihr Partner für Rohrreinigung, Abflussreinigung und Kanalservice. 24/7 Notdienst, transparente Preise.',
    copyright: 'AbflussAktiv – Rohrreinigung in ganz Deutschland',
  },

  meta: {
    defaultTitle: 'AbflussAktiv – Rohrreinigung & Notdienst 24/7',
    defaultDescription:
      'AbflussAktiv: Aktiv bei Verstopfungen ✓ Rohrreinigung & Abflussreinigung ✓ 24/7 Notdienst ✓ Festpreise ✓ Jetzt anrufen!',
    titleTemplate: '%s – AbflussAktiv',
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

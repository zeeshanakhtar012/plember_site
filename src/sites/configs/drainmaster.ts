import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'drainmaster',
  name: 'DrainMaster',
  domain: 'drainmaster.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: '24/7',
  theme: 'premium',

  brand: {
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
  accent: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#db2777',
    600: '#be185d',
    700: '#9d174d',
    800: '#831843',
    900: '#650d37',
  },

  header: {
    logo: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    subtitle: 'Master of Drains – 24/7 Notdienst',
  },

  hero: {
    badge: 'Master Notdienst',
    h1: 'Pipe blocked?',
    h1Span: 'DrainMaster löst jedes Problem',
    subtitle:
      'Master of Drains: Egal ob Abfluss, Rohr oder Kanal – wir meistern jede Verstopfung. Schnell, professionell und sauber.',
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
        'Masterhafte Rohrreinigung mit modernster Technik. Wir meistern jede Verstopfung – ob im Haus oder im Hauptkanal.',
      icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
      featured: true,
      image: '/images/service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung',
      shortTitle: 'Abflussreinigung',
      description:
        'Masterhafte Abflussreinigung für alle Leitungen. Wir befreien Ihre Abflüsse schnell und nachhaltig von Verstopfungen.',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      featured: true,
      image: '/images/service-abflussreinigung.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung',
      shortTitle: 'Kanalreinigung',
      description:
        'Masterhafte Kanalreinigung mit Fräs- und Spültechnik. Wir befreien Kanäle von Wurzeln, Fett und Ablagerungen.',
      icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
      featured: true,
      image: '/images/service-kanalreinigung.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Masterhafte Geruchsbeseitigung. Wir identifizieren und beseitigen Geruchsquellen in Abflüssen und Kanälen.',
      icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
      featured: false,
      image: '/images/service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion',
      shortTitle: 'Kamerainspektion',
      description:
        'Masterhafte Diagnose per Kamerainspektion. Wir prüfen jedes Rohr millimetergenau – für eine präzise Analyse.',
      icon: 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z',
      featured: false,
      image: '/images/service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- und Kanalspülung',
      shortTitle: 'Rohrspülung',
      description:
        'Masterhafte Hochdruck-Rohrspülung. Entfernt zuverlässig Ablagerungen, Fett und Verschmutzungen aus Ihren Leitungen.',
      icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z',
      featured: false,
      image: '/images/service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Jan Peters',
      date: '2025-02-18',
      rating: 5,
      text: 'DrainMaster hat meinen verstopften Abfluss im Bad gemeistert. Super Service, freundlicher Mitarbeiter, top Preis!',
      verified: true,
      reply: 'Vielen Dank Jan! Wir meistern jede Herausforderung!',
    },
    {
      name: 'Miriam Schulz',
      date: '2025-01-08',
      rating: 5,
      text: 'Die Kamerainspektion war sehr aufschlussreich. Der Techniker hat alles genau erklärt und die Reparatur war schnell erledigt.',
      verified: true,
    },
    {
      name: 'Christian Vogel',
      date: '2024-11-30',
      rating: 5,
      text: 'Master of Drains hält was der Name verspricht. Mein Kanal war komplett zu, jetzt läuft alles wieder perfekt.',
      verified: true,
      reply: 'Danke Christian! Ein Meister gibt sich immer die Ehre.',
    },
    {
      name: 'Sophie Kruse',
      date: '2024-10-25',
      rating: 4,
      text: 'Guter Service und faire Preise. Die Rohrspülung hat gut funktioniert. Sehr netter Kontakt an der Hotline.',
      verified: true,
    },
    {
      name: 'Niklas Werner',
      date: '2024-09-18',
      rating: 5,
      text: 'Warum habe ich nicht früher DrainMaster gerufen?! Nach 20 Jahren Probleme endlich gelöst. Absolute Meisterleistung!',
      verified: true,
      reply: 'Vielen Dank Niklas! Besser spät als nie – wir freuen uns, dass wir helfen konnten!',
    },
    {
      name: 'Tina Schwarz',
      date: '2024-08-12',
      rating: 5,
      text: 'Sehr professionell, pünktlich und sauber. Die Geruchsbeseitigung war ein Meisterwerk. Klare Empfehlung!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell seid ihr vor Ort?',
      answer: 'In 30 bis 60 Minuten sind wir bei Ihnen. DrainMaster kommt schnell – das versprechen wir.',
    },
    {
      question: 'Arbeitet ihr an Sonn- und Feiertagen?',
      answer: 'Ja, wir sind 24/7 im Einsatz. Auch an Feiertagen – ohne Aufpreis.',
    },
    {
      question: 'Wie sind eure Preise?',
      answer: 'Wir arbeiten mit Festpreisen. Vor dem Einsatz erhalten Sie einen genauen Kostenvoranschlag.',
    },
    {
      question: 'Welche Zahlungsarten akzeptiert ihr?',
      answer: 'Bar, EC-Karte oder Überweisung. Auf Wunsch gibt es die Rechnung digital.',
    },
    {
      question: 'Seid ihr versichert?',
      answer: 'Ja, wir sind umfassend haftpflichtversichert. Bei uns sind Sie auf der sicheren Seite.',
    },
    {
      question: 'Was kostet ein Rohrreinigungseinsatz?',
      answer: 'Die Kosten sind abhängig vom Aufwand. Die Erstbesichtigung und Diagnose ist bei uns kostenlos.',
    },
    {
      question: 'Wie kann ich Verstopfungen vorbeugen?',
      answer: 'Mit regelmäßiger Rohrspülung und jährlicher Kamerainspektion. Wir beraten Sie gerne.',
    },
    {
      question: 'Arbeitet ihr mit Hausverwaltungen zusammen?',
      answer: 'Ja, wir betreuen zahlreiche Hausverwaltungen und Wohnungsbaugesellschaften mit maßgeschneiderten Verträgen.',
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
    subtitle: 'Warum DrainMaster?',
    reasons: [
      {
        number: '01',
        icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
        title: 'Meisterhafte Erfahrung',
        text: 'Über 18 Jahre Erfahrung in der Rohrreinigung. Wir sind die Meister unseres Fachs.',
      },
      {
        number: '02',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Faire Preise',
        text: 'Transparente Festpreise – kein Risiko, keine versteckten Gebühren. Sie zahlen nur das Besprochene.',
      },
      {
        number: '03',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Überall vor Ort',
        text: 'Dank vieler lokaler Stützpunkte sind wir schnell bei Ihnen – in ganz Deutschland.',
      },
      {
        number: '04',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Rundum-Service',
        text: 'Diagnose, Reinigung, Nachkontrolle – wir bieten alles aus einer Hand.',
      },
    ],
    stats: [
      { stat: '900+', label: 'Einsätze pro Jahr' },
      { stat: '24/7', label: 'Erreichbarkeit' },
      { stat: '30-60', label: 'Minuten Reaktionszeit' },
      { stat: '100%', label: 'Kundenzufriedenheit' },
    ],
    rating: {
      score: '4.9',
      count: '850+',
      label: 'Google Bewertungen',
    },
  },

  about: {
    title: 'Über DrainMaster',
    subtitle: 'Der Meister für Ihre Leitungen',
    paragraphs: [
      'DrainMaster ist Ihr erfahrener Meisterbetrieb für Rohrreinigung, Abflussreinigung und Kanalservice. Mit modernster Technik und jahrelanger Expertise meistern wir jede Herausforderung.',
      'Unser Team besteht aus geprüften Fachkräften, die mit Leidenschaft bei der Sache sind. Wir arbeiten sauber, schnell und kundenorientiert – vom ersten Anruf bis zur Nachkontrolle.',
      'Vertrauen Sie dem Meister. DrainMaster ist 24/7 für Sie da – mit Meisterqualität zu fairen Preisen.',
    ],
  },

  footer: {
    description:
      'DrainMaster – Ihr Meister für Rohrreinigung, Abflussreinigung und Kanalservice. 24/7 Notdienst in ganz Deutschland.',
    copyright: 'DrainMaster – Rohrreinigung in ganz Deutschland',
  },

  meta: {
    defaultTitle: 'DrainMaster – Rohrreinigung Meisterbetrieb 24/7',
    defaultDescription:
      'DrainMaster: Meisterhafte Rohrreinigung ✓ 24/7 Notdienst ✓ Festpreise ✓ Schnell & professionell ✓ Jetzt anrufen!',
    titleTemplate: '%s – DrainMaster',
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

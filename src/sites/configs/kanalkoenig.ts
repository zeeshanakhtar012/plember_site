import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'kanalkoenig',
  name: 'KanalKönig',
  domain: 'kanalkoenig.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: '24/7',
  theme: 'premium',

  brand: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#052e16',
  },
  accent: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#d97706',
    600: '#b45309',
    700: '#92400e',
    800: '#78350f',
    900: '#5c2d0a',
  },

  header: {
    logo: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    subtitle: 'Ihr Kanal-Experte rund um die Uhr',
  },

  hero: {
    badge: 'Kanal-Experte 24/7',
    h1: 'Rohr verstopft?',
    h1Span: 'KanalKönig macht alles frei',
    subtitle:
      'Ob Abfluss, Toilette oder Hauptkanal – wir befreien Ihre Leitungen zuverlässig. Modernste Technik für schnelle Ergebnisse.',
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
        'Komplette Rohrreinigung mit Hochdrucktechnik. Wir lösen selbst hartnäckigste Verstopfungen in Wohn- und Gewerbegebäuden.',
      icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
      featured: true,
      image: '/images/service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung',
      shortTitle: 'Abflussreinigung',
      description:
        'Schnelle Hilfe bei verstopften Abflüssen. Ob Spüle, Dusche oder WC – KanalKönig sorgt für freie Leitungen.',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      featured: true,
      image: '/images/service-abflussreinigung.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung',
      shortTitle: 'Kanalreinigung',
      description:
        'Professionelle Kanalreinigung mit Fräs- und Spültechnik. Wir befreien Ihr Abwassersystem von Ablagerungen und Wurzeln.',
      icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
      featured: true,
      image: '/images/service-kanalreinigung.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Unangenehme Gerüche aus Abflüssen und Kanälen? Wir identifizieren die Quelle und beseitigen sie nachhaltig.',
      icon: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
      featured: false,
      image: '/images/service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion',
      shortTitle: 'Kamerainspektion',
      description:
        'Modernste Kameratechnik zur Schadensanalyse. Wir prüfen Ihre Rohre und Kanäle schonend und präzise.',
      icon: 'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z',
      featured: false,
      image: '/images/service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- und Kanalspülung',
      shortTitle: 'Rohrspülung',
      description:
        'Hochdruck-Helix-Spülung für Rohre und Kanäle. Entfernt Fett, Kalk und Ablagerungen gründlich und zuverlässig.',
      icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z',
      featured: false,
      image: '/images/service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Klaus Meier',
      date: '2025-01-10',
      rating: 5,
      text: 'KanalKönig hat unseren komplett verstopften Hauptkanal freibekommen. War innerhalb einer Stunde da. Absolut professionell!',
      verified: true,
      reply: 'Vielen Dank Klaus! Königliche Zufriedenheit ist unser Ziel.',
    },
    {
      name: 'Maria Schneider',
      date: '2024-12-05',
      rating: 5,
      text: 'Sehr freundlicher Service, gute Beratung und faire Preise. Die Kamerainspektion war sehr aufschlussreich.',
      verified: true,
    },
    {
      name: 'Bernd Wagner',
      date: '2024-11-18',
      rating: 5,
      text: 'Notdienst mitten in der Nacht – kein Problem für KanalKönig. Die Verstopfung wurde schnell behoben.',
      verified: true,
      reply: 'Danke Bernd! Wir sind immer für Sie da.',
    },
    {
      name: 'Christina Fuchs',
      date: '2024-10-22',
      rating: 4,
      text: 'Gute Arbeit, alles sauber hinterlassen. Ein Stern Abzug weil der Termin etwas später war als angekündigt.',
      verified: true,
    },
    {
      name: 'Dieter Zimmermann',
      date: '2024-09-15',
      rating: 5,
      text: 'Habe schon öfter die Rohrreinigung gebraucht. KanalKönig ist bisher der beste Dienstleister. Immer wieder gern!',
      verified: true,
      reply: 'Das freut uns sehr, Dieter! Danke für Ihre Treue.',
    },
    {
      name: 'Heike Richter',
      date: '2024-08-30',
      rating: 5,
      text: 'Die Hochdruckspülung hat Wunder gewirkt. Unser Kanal läuft wieder wie neu. Sehr zu empfehlen!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell seid ihr vor Ort?',
      answer: 'Wir sind in der Regel innerhalb von 30 bis 60 Minuten bei Ihnen. Als König der Kanäle lassen wir Sie nicht warten.',
    },
    {
      question: 'Arbeitet ihr am Wochenende?',
      answer: 'Ja, unser 24/7 Notdienst ist auch samstags, sonntags und an Feiertagen für Sie da. Keine Zuschläge.',
    },
    {
      question: 'Wie werden die Preise berechnet?',
      answer: 'Wir arbeiten mit Festpreisen. Nach einer kurzen Diagnose erhalten Sie einen verbindlichen Kostenvoranschlag – transparent und fair.',
    },
    {
      question: 'Welche Zahlungsarten sind möglich?',
      answer: 'Sie können bar, mit EC-Karte oder per Überweisung zahlen. Auf Wunsch senden wir die Rechnung per E-Mail.',
    },
    {
      question: 'Seid ihr versichert?',
      answer: 'Ja, wir sind vollumfänglich haftpflichtversichert. Alle Arbeiten werden fachgerecht nach DIN-Norm ausgeführt.',
    },
    {
      question: 'Was kostet ein Einsatz?',
      answer: 'Die Kosten richten sich nach dem Aufwand. Die Erstbesichtigung und Diagnose ist bei uns kostenlos.',
    },
    {
      question: 'Kann man Verstopfungen vorbeugen?',
      answer: 'Ja mit regelmäßiger Rohrspülung und Kamerainspektion. Wir beraten Sie gerne zu einem individuellen Wartungsplan.',
    },
    {
      question: 'Arbeitet ihr auch gewerblich?',
      answer: 'Ja, wir betreuen Wohnungsbaugesellschaften, Hausverwaltungen und Gewerbebetriebe mit maßgeschneiderten Serviceverträgen.',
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
    subtitle: 'Warum KanalKönig?',
    reasons: [
      {
        number: '01',
        icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
        title: 'Königliche Expertise',
        text: 'Über 20 Jahre Erfahrung in der Kanalreinigung. Wir sind die Könige der Rohre – mit Leidenschaft und Know-how.',
      },
      {
        number: '02',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Faire Festpreise',
        text: 'Königliche Behandlung zu fairen Preisen. Sie erhalten vorab einen Festpreis – ohne versteckte Kosten.',
      },
      {
        number: '03',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Schnell vor Ort',
        text: 'Kurze Anfahrtswege dank lokaler Präsenz. In 30 bis 60 Minuten sind wir bei Ihnen.',
      },
      {
        number: '04',
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        title: 'Rundum-Service',
        text: 'Von der Diagnose bis zur Reinigung – wir bieten alles aus einer Hand. Sauber, schnell, zuverlässig.',
      },
    ],
    stats: [
      { stat: '1000+', label: 'Einsätze pro Jahr' },
      { stat: '24/7', label: 'Erreichbarkeit' },
      { stat: '30-60', label: 'Minuten Reaktionszeit' },
      { stat: '100%', label: 'Kundenzufriedenheit' },
    ],
    rating: {
      score: '4.8',
      count: '750+',
      label: 'Google Bewertungen',
    },
  },

  about: {
    title: 'Über KanalKönig',
    subtitle: 'Ihr König im Kanalservice',
    paragraphs: [
      'KanalKönig steht für professionelle Rohr- und Kanalreinigung auf höchstem Niveau. Mit jahrelanger Erfahrung und modernster Technik sind wir der zuverlässige Partner für Privat- und Gewerbekunden.',
      'Unser Name ist Programm: Wir behandeln jedes Projekt mit königlicher Sorgfalt. Von der präzisen Kameradiagnose bis zur gründlichen Hochdruckspülung – bei uns ist Ihr Abwassersystem in besten Händen.',
      'Vertrauen Sie auf KanalKönig, wenn es um saubere Leitungen und freie Abflüsse geht. Unser 24/7 Notdienst ist immer für Sie da – rufen Sie uns an!',
    ],
  },

  footer: {
    description:
      'KanalKönig – Ihr Spezialist für Rohrreinigung, Kanalreinigung und Abflussreinigung. 24/7 Notdienst in ganz Deutschland.',
    copyright: 'KanalKönig – Rohrreinigung in ganz Deutschland',
  },

  meta: {
    defaultTitle: 'KanalKönig – Rohrreinigung & Kanalservice 24/7',
    defaultDescription:
      'KanalKönig: Professionelle Rohr- und Kanalreinigung ✓ 24/7 Notdienst ✓ Festpreise ✓ Jetzt Königliche Hilfe holen!',
    titleTemplate: '%s – KanalKönig',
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

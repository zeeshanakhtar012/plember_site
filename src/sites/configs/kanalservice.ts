import type { SiteConfig } from '../types';

const iconRohrreinigung =
  'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z';
const iconAbflussreinigung =
  'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z';
const iconKanalreinigung =
  'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z';
const iconGeruchsbeseitigung =
  'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z';
const iconKamerainspektion =
  'M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z';
const iconRohrspuelung =
  'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z';

const config: SiteConfig = {
  id: 'kanalservice',
  name: 'KanalService',
  domain: 'kanalservice.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  accent: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#6b21a8',
    600: '#581c87',
    700: '#4a0e78',
    800: '#3b0764',
    900: '#240e3b',
  },

  header: {
    logo: 'KanalService',
    subtitle: 'Kanal-Service 24/7 – Wir spülen frei',
  },

  hero: {
    badge: 'Kanal-Service 24/7',
    h1: 'Kanal verstopft?',
    h1Span: 'KanalService spült frei',
    subtitle:
      'Ihr Kanal ist zu? Wir kommen mit voller Power und spülen Ihr Kanalsystem frei – schnell, sauber und garantiert.',
    features: [
      {
        icon: iconKanalreinigung,
        label: 'Kanal-Soforthilfe',
        sub: '30–60 Minuten vor Ort in Hamburg',
      },
      {
        icon: iconKamerainspektion,
        label: 'Kanal-Kamera-Check',
        sub: 'Gründliche Untersuchung vor der Spülung',
      },
      {
        icon: iconRohrspuelung,
        label: '500 bar Hochdruck',
        sub: 'Volle Power für dicke Ablagerungen',
      },
      {
        icon: iconGeruchsbeseitigung,
        label: 'Geruchsneutral',
        sub: 'Inklusive professioneller Desodorierung',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung – KanalService macht Ihre Rohre frei',
      shortTitle: 'Rohrreinigung',
      description:
        'Ob Hausanschluss oder Fallrohr – wir reinigen alle Rohrleitungen gründlich und mit modernster Hochdrucktechnik.',
      icon: iconRohrreinigung,
      featured: true,
      image: 'service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung – Freie Fahrt für Ihr Wasser',
      shortTitle: 'Abflussreinigung',
      description:
        'Wir befreien Ihre Abflüsse in Küche, Bad und WC von Fett, Seife und Ablagerungen. Inklusive Desodorierung.',
      icon: iconAbflussreinigung,
      featured: true,
      image: 'service-abfluss.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung – Die Kanal-Spezialisten',
      shortTitle: 'Kanalreinigung',
      description:
        'Als KanalService ist die Kanalreinigung unsere Kernkompetenz. Von der Hauseinführung bis zum Hauptkanal spülen wir alles frei.',
      icon: iconKanalreinigung,
      featured: true,
      image: 'service-kanal.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung – Frische für Ihr Kanalsystem',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Unangenehme Gerüche aus Kanälen und Abflüssen werden von uns professionell lokalisiert und dauerhaft beseitigt.',
      icon: iconGeruchsbeseitigung,
      featured: true,
      image: 'service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion – Kanal-Durchleuchtung',
      shortTitle: 'Kamerainspektion',
      description:
        'Unsere Spezialkameras untersuchen jeden Zentimeter Ihres Kanalsystems und zeigen versteckte Schäden auf.',
      icon: iconKamerainspektion,
      featured: false,
      image: 'service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- & Kanalspülung – Power-Spülung für freie Kanäle',
      shortTitle: 'Rohr- & Kanalspülung',
      description:
        'Mit Hochdruck und speziellen Düsen spülen wir Ablagerungen, Wurzeln und Fett aus Ihren Kanälen und Rohren.',
      icon: iconRohrspuelung,
      featured: false,
      image: 'service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Holger T.',
      date: '2025-12-08',
      rating: 5,
      text: 'Der Kanal war komplett zu – Wurzeln und Ablagerungen. KanalService hat alles gefräst und gespült. Läuft wieder einwandfrei!',
      verified: true,
    },
    {
      name: 'Martina F.',
      date: '2025-11-22',
      rating: 5,
      text: 'Sehr kompetenter und freundlicher Service. Die Kamera-Untersuchung war sehr aufschlussreich und die Reinigung top.',
      verified: true,
    },
    {
      name: 'Sebastian K.',
      date: '2025-11-05',
      rating: 5,
      text: 'KanalService hat bei uns die komplette Kanalreinigung im Mehrfamilienhaus durchgeführt. Sehr professionell und sauber.',
      verified: true,
    },
    {
      name: 'Angelika R.',
      date: '2025-10-19',
      rating: 4,
      text: 'Gute Arbeit, der Geruch im Keller ist weg. Der Mitarbeiter war pünktlich und hat alles ordentlich gemacht. Kleine Abstriche bei der Nachbereitung.',
      verified: true,
      reply:
        'Vielen Dank, Angelika! Wir nehmen Ihr Feedback ernst und arbeiten an unserer Nachbereitung.',
    },
    {
      name: 'Wolfgang M.',
      date: '2025-10-03',
      rating: 5,
      text: 'Ich bin begeistert! Nach der Spülung fließt der Abfluss besser als vorher. KanalService hat wirklich Ahnung.',
      verified: true,
    },
    {
      name: 'Silke D.',
      date: '2025-09-20',
      rating: 5,
      text: 'Schnelle Terminvergabe, faire Kosten und top Ergebnis. Der Kanal im Garten läuft wieder – vielen Dank!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell ist KanalService im Notfall?',
      answer:
        'Wir sind in der Regel innerhalb von 30 bis 60 Minuten in Hamburg bei Ihnen. Unser Kanal-Notdienst ist 24/7 erreichbar.',
    },
    {
      question: 'Wird der Kanal vor der Reinigung untersucht?',
      answer:
        'Ja, wir führen vor jeder Reinigung eine Kamerabefahrung durch, um den genauen Zustand Ihres Kanals zu beurteilen.',
    },
    {
      question: 'Was kostet eine Kanalreinigung?',
      answer:
        'Wir erstellen vor Arbeitsbeginn einen Festpreis. Die Kosten richten sich nach Länge und Verschmutzungsgrad des Kanals.',
    },
    {
      question: 'Kann KanalService auch Wurzeln entfernen?',
      answer:
        'Ja, wir sind auf die Fräsung von Wurzeleinwüchsen spezialisiert. Mit unserer leistungsstarken Frästechnik entfernen wir auch tief sitzende Wurzeln.',
    },
    {
      question: 'Bietet KanalService auch Wartungsverträge an?',
      answer:
        'Ja, wir bieten regelmäßige Wartungsreinigungen für Privat- und Gewerbekunden an. Das beugt teuren Notfällen vor.',
    },
    {
      question: 'Gibt es eine Garantie auf die Reinigung?',
      answer:
        'Ja, wir gewähren 12 Monate Garantie auf alle Kanalreinigungen. Bei erneuten Problemen reinigen wir kostenfrei nach.',
    },
    {
      question: 'Werden auch Dachrinnen und Fallrohre gereinigt?',
      answer:
        'Ja, auch Regenwasserleitungen, Dachrinnen und Fallrohre gehören zu unserem Leistungsspektrum.',
    },
    {
      question: 'Sind die Mitarbeiter von KanalService qualifiziert?',
      answer:
        'Ja, alle Mitarbeiter sind geprüfte Rohr-, Kanal- und Industrieservice-Fachkräfte mit regelmäßigen Schulungen.',
    },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/badges/tuv.svg' },
    { name: 'IHK Mitglied', src: '/badges/ihk.svg' },
    { name: 'Proven Expert', src: '/badges/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/badges/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/badges/hwk.svg' },
  ],

  whyChooseUs: {
    title: 'Warum KanalService?',
    subtitle: 'Kanalreinigung auf Meister-Niveau.',
    reasons: [
      {
        number: '01',
        icon: iconKanalreinigung,
        title: 'Kanal-Spezialisten',
        text: 'Wir leben Kanalreinigung. Unser Fokus liegt auf Kanalsystemen – das macht uns zu den Experten in Hamburg.',
      },
      {
        number: '02',
        icon: iconKamerainspektion,
        title: 'Alles im Blick',
        text: 'Mit unserer Kamerabefahrung sehen wir jeden Winkel Ihres Kanals. Nichts bleibt verborgen.',
      },
      {
        number: '03',
        icon: iconRohrspuelung,
        title: 'Power-Spülung',
        text: 'Unsere Hochdruckspüler arbeiten mit bis zu 500 bar und entfernen selbst hartnäckigste Ablagerungen.',
      },
      {
        number: '04',
        icon: iconGeruchsbeseitigung,
        title: 'Komplett-Service',
        text: 'Reinigung, Desodorierung und Nachkontrolle mit der Kamera – alles aus einer Hand.',
      },
    ],
    stats: [
      { stat: '14+', label: 'Jahre Kanal-Erfahrung' },
      { stat: '11.000+', label: 'Kanäle gereinigt' },
      { stat: '4.9', label: 'Ø Bewertung' },
    ],
    rating: {
      score: '4.9',
      count: '980',
      label: 'Bewertungen auf ProvenExpert',
    },
  },

  about: {
    title: 'Über KanalService',
    subtitle: 'Kanalreinigung mit System',
    paragraphs: [
      'KanalService ist der Spezialist für Kanalreinigung in Hamburg. Mit über 14 Jahren Erfahrung und mehr als 11.000 gereinigten Kanälen kennen wir jedes Problem – und jede Lösung. Unsere Kernkompetenz ist die professionelle Kanalreinigung mit modernster Technik.',
      'Wir arbeiten ausschließlich mit geprüften Fachkräften und dem besten Equipment der Branche. Von der HD-Kamerabefahrung über die Hochdruckspülung bis zur Frästechnik – bei KanalService bekommen Sie alles aus einer Hand.',
      'Transparenz und Fairness stehen bei uns an erster Stelle. Vor jedem Einsatz zeigen wir Ihnen mit der Kamera, wo das Problem liegt, und nennen Ihnen den Festpreis. KanalService – frei gespült, fair berechnet.',
    ],
  },

  footer: {
    description:
      'KanalService – Der Kanal-Spezialist in Hamburg. Kanalreinigung, Rohrreinigung & Notdienst 24/7 zum Festpreis.',
    copyright: '© 2026 KanalService. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'KanalService | Kanalreinigung Hamburg – 24/7 Notdienst',
    defaultDescription:
      'KanalService – Kanalreinigung, Rohrreinigung & Abflussreinigung in Hamburg. 24h Notdienst, Festpreis, Kamera-Diagnose.',
    titleTemplate: '%s | KanalService Hamburg',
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

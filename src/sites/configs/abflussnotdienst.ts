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
  id: 'abflussnotdienst',
  name: 'AbflussNotdienst',
  domain: 'abflussnotdienst.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#06b6d4',
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
  },
  accent: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#be123c',
    600: '#9f1239',
    700: '#881337',
    800: '#6b0f1a',
    900: '#4c0519',
  },

  header: {
    logo: 'AbflussNotdienst',
    subtitle: 'Sofort-Notdienst für Ihren Abfluss',
  },

  hero: {
    badge: 'Sofort-Notdienst',
    h1: 'Abfluss dicht?',
    h1Span: 'AbflussNotdienst hilft sofort',
    subtitle:
      'Ihr Abfluss läuft nicht mehr? Wir sind in kürzester Zeit bei Ihnen, um das Problem zu lösen. Festpreis inklusive.',
    features: [
      {
        icon: iconAbflussreinigung,
        label: 'Sofort-Einsatz',
        sub: '30–60 Minuten – auch sonntags',
      },
      {
        icon: iconRohrreinigung,
        label: 'Festpreis-Zusage',
        sub: 'Vorab genannt, garantiert eingehalten',
      },
      {
        icon: iconKamerainspektion,
        label: 'Kamera-Diagnose',
        sub: 'Live-Blick ins Rohrsystem',
      },
      {
        icon: iconGeruchsbeseitigung,
        label: 'Geruchsfrei',
        sub: 'Inklusive Desodorierung',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung – AbflussNotdienst macht Ihre Rohre frei',
      shortTitle: 'Rohrreinigung',
      description:
        'Von der leichten Verstopfung bis zum massiven Ablagerungsproblem – wir spülen Ihre Rohre im Soforteinsatz frei.',
      icon: iconRohrreinigung,
      featured: true,
      image: 'service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung – Der Name ist Programm',
      shortTitle: 'Abflussreinigung',
      description:
        'Wir sind die Spezialisten für verstopfte Abflüsse in Küche, Bad und WC. Schnell, gründlich, fair.',
      icon: iconAbflussreinigung,
      featured: true,
      image: 'service-abfluss.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung – Damit der Kanal wieder läuft',
      shortTitle: 'Kanalreinigung',
      description:
        'Wir reinigen Ihr Kanalsystem von der Hausleitung bis zum Hauptstrang. Mit Hochdruck und Kamera-Kontrolle.',
      icon: iconKanalreinigung,
      featured: true,
      image: 'service-kanal.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung – Weg mit dem Gestank',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Wir finden die Ursache für üble Gerüche in Ihren Abwasserleitungen und beseitigen sie professionell.',
      icon: iconGeruchsbeseitigung,
      featured: true,
      image: 'service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion – Sichtprüfung für Ihre Rohre',
      shortTitle: 'Kamerainspektion',
      description:
        'Mit unserer hochauflösenden Kamera inspizieren wir jedes Rohr zentimetergenau und dokumentieren den Zustand.',
      icon: iconKamerainspektion,
      featured: false,
      image: 'service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- & Kanalspülung – Durchspülen mit System',
      shortTitle: 'Rohr- & Kanalspülung',
      description:
        'Mit moderner Hochdrucktechnik spülen wir Ablagerungen, Fett- und Seifenreste schonend aber effektiv aus Ihren Leitungen.',
      icon: iconRohrspuelung,
      featured: false,
      image: 'service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Nina B.',
      date: '2025-12-10',
      rating: 5,
      text: 'Am Sonntagmorgen ging nichts mehr. AbflussNotdienst war in 40 Minuten da und hat alles gereinigt. Festpreis wurde eingehalten – super!',
      verified: true,
    },
    {
      name: 'Ralf K.',
      date: '2025-11-25',
      rating: 5,
      text: 'Seit Jahren der beste Abflussdienst in Hamburg. Immer pünktlich, immer sauber und die Preise sind absolut fair.',
      verified: true,
    },
    {
      name: 'Julia M.',
      date: '2025-11-12',
      rating: 5,
      text: 'Unser Küchenabfluss hat gestunken und war zu. Der Mitarbeiter hat die Kamera reingeschoben, das Problem gezeigt und sofort gelöst.',
      verified: true,
    },
    {
      name: 'Oliver S.',
      date: '2025-10-30',
      rating: 4,
      text: 'Gute Arbeit, der Abfluss läuft wieder einwandfrei. Die Anfahrt hat etwas länger gedauert, aber der Service war top.',
      verified: true,
      reply:
        'Vielen Dank, Oliver! Wir optimieren unsere Routenplanung, um künftig noch schneller zu sein.',
    },
    {
      name: 'Barbara L.',
      date: '2025-10-14',
      rating: 5,
      text: 'Ich war verzweifelt, aber der AbflussNotdienst hat alles geregelt. Freundlich, kompetent und schnell. Danke!',
      verified: true,
    },
    {
      name: 'Torsten W.',
      date: '2025-09-22',
      rating: 5,
      text: 'Die Kamerainspektion war sehr aufschlussreich. Man hat mir genau gezeigt, wo das Problem liegt und es behoben. Sehr empfehlenswert.',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell kann der AbflussNotdienst kommen?',
      answer:
        'In Hamburg sind wir in der Regel innerhalb von 30 bis 60 Minuten vor Ort, auch an Sonn- und Feiertagen. Rufen Sie uns einfach an.',
    },
    {
      question: 'Kostet der Notdienst extra?',
      answer:
        'Nein! Wir berechnen keine Notdienst-Zuschläge. Unser Festpreis gilt rund um die Uhr – ob Werktag oder Sonntag.',
    },
    {
      question: 'Wird auch mit Kamera gearbeitet?',
      answer:
        'Ja, wir setzen bei jedem Einsatz eine hochauflösende Kamera ein, um die Ursache der Verstopfung exakt zu lokalisieren.',
    },
    {
      question: 'Was kostet eine Abflussreinigung?',
      answer:
        'Das hängt vom Aufwand ab. Wir nennen Ihnen vor Arbeitsbeginn einen verbindlichen Festpreis. Ein Anruf genügt für ein unverbindliches Angebot.',
    },
    {
      question: 'Kann ich den AbflussNotdienst auch für meine Firma buchen?',
      answer:
        'Ja, wir betreuen gewerbliche Kunden und Hausverwaltungen mit maßgeschneiderten Wartungsverträgen und kurzen Reaktionszeiten.',
    },
    {
      question: 'Was passiert bei wiederkehrenden Verstopfungen?',
      answer:
        'Wir untersuchen die Ursache mit der Kamera und bieten dauerhafte Lösungen wie Rohrsanierung oder regelmäßige Wartung an.',
    },
    {
      question: 'Bietet der AbflussNotdienst eine Garantie?',
      answer:
        'Ja, wir geben 12 Monate Garantie auf unsere Reinigungsarbeiten. Bei erneuten Problemen reinigen wir kostenfrei nach.',
    },
    {
      question: 'Sind auch Reinigungen von Regenwasserleitungen möglich?',
      answer:
        'Ja, wir reinigen sowohl Schmutz- als auch Regenwasserleitungen. Auch Dachfallrohre und Gullys gehören zu unserem Leistungsspektrum.',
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
    title: 'Warum AbflussNotdienst?',
    subtitle: 'Wir kommen sofort – und machen sauber.',
    reasons: [
      {
        number: '01',
        icon: iconAbflussreinigung,
        title: 'Sofort vor Ort',
        text: 'Unser Notdienst ist 24/7 für Sie da. In Hamburg sind wir in 30–60 Minuten bei Ihnen.',
      },
      {
        number: '02',
        icon: iconKamerainspektion,
        title: 'Präzise Diagnose',
        text: 'Mit unserer Kamera sehen wir genau, was in Ihren Rohren los ist. Kein Rätselraten.',
      },
      {
        number: '03',
        icon: iconRohrreinigung,
        title: 'Faire Festpreise',
        text: 'Sie erfahren vor dem Einsatz, was die Reinigung kostet. Punkt. Keine Zuschläge nachts oder sonntags.',
      },
      {
        number: '04',
        icon: iconGeruchsbeseitigung,
        title: 'Rundum-Service',
        text: 'Reinigung, Desodorierung und Nachkontrolle mit der Kamera – alles in einem Einsatz.',
      },
    ],
    stats: [
      { stat: '15+', label: 'Jahre Erfahrung' },
      { stat: '9.500+', label: 'Einsätze pro Jahr' },
      { stat: '4.8', label: 'Ø Bewertung' },
    ],
    rating: {
      score: '4.8',
      count: '1.200',
      label: 'Bewertungen auf ProvenExpert',
    },
  },

  about: {
    title: 'Über AbflussNotdienst',
    subtitle: 'Schnelle Hilfe, wenn der Abfluss dicht ist',
    paragraphs: [
      'AbflussNotdienst ist der Spezialist für verstopfte Abflüsse in ganz Hamburg. Unerwartete Verstopfungen sind ärgerlich – wir machen Schluss damit. Mit jahrelanger Erfahrung und modernster Technik lösen wir jedes Abflussproblem.',
      'Unser Team besteht aus geprüften Rohrreinigern, die ihr Handwerk verstehen. Wir bilden uns regelmäßig weiter und investieren in die beste Technik, damit jeder Einsatz sauber und effizient über die Bühne geht.',
      'Transparenz ist uns wichtig: Sie sehen vorher, was wir machen, und wissen vorher, was es kostet. Das ist unser Versprechen – und daran halten wir uns. AbflussNotdienst – sofort, fair, sauber.',
    ],
  },

  footer: {
    description:
      'AbflussNotdienst – Ihr Sofort-Notdienst für verstopfte Abflüsse in Hamburg. 24/7, Festpreis, Meisterqualität.',
    copyright: '© 2026 AbflussNotdienst. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'AbflussNotdienst | Abflussreinigung Hamburg – 24/7',
    defaultDescription:
      'AbflussNotdienst – Ihr Sofort-Notdienst in Hamburg. Abflussreinigung, Rohrreinigung & Kanalservice zum Festpreis.',
    titleTemplate: '%s | AbflussNotdienst Hamburg',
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

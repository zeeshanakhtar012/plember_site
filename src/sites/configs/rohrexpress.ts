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
  id: 'rohrexpress',
  name: 'RohrExpress',
  domain: 'rohrexpress.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
  },
  accent: {
    50: '#fdf4ff',
    100: '#fae8ff',
    200: '#f5d0fe',
    300: '#f0abfc',
    400: '#e879f9',
    500: '#a21caf',
    600: '#86198f',
    700: '#701a75',
    800: '#581c87',
    900: '#3b0764',
  },

  header: {
    logo: 'RohrExpress',
    subtitle: 'Express 24/7 – Schneller geht\'s nicht',
  },

  hero: {
    badge: 'Express 24/7',
    h1: 'Kein Durchfluss?',
    h1Span: 'RohrExpress im Schnelleinsatz',
    subtitle:
      'Wir sind der Expressdienst für Ihre Rohre – blitzschnell vor Ort, professionell im Einsatz und fair im Preis.',
    features: [
      {
        icon: iconRohrspuelung,
        label: 'Express-Einsatz',
        sub: 'In 20–50 Minuten bei Ihnen',
      },
      {
        icon: iconKamerainspektion,
        label: 'Sofort-Diagnose',
        sub: 'Kamera-Check in Echtzeit',
      },
      {
        icon: iconRohrreinigung,
        label: 'Express-Festpreis',
        sub: 'Schnell genannt, garantiert stabil',
      },
      {
        icon: iconKanalreinigung,
        label: 'Rundum-Service',
        sub: 'Reinigung + Desodorierung + Check',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung – Express frei gemacht',
      shortTitle: 'Rohrreinigung',
      description:
        'Express-schnell und gründlich: Wir befreien Ihre Rohre von Verstopfungen aller Art – mit Hochdruck und Erfahrung.',
      icon: iconRohrreinigung,
      featured: true,
      image: 'service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung – Express-Durchfluss garantiert',
      shortTitle: 'Abflussreinigung',
      description:
        'Ihr Abfluss ist dicht? RohrExpress im Express-Tempo – wir machen ihn wieder frei und desodorieren gleich mit.',
      icon: iconAbflussreinigung,
      featured: true,
      image: 'service-abfluss.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung – Express für Ihre Kanäle',
      shortTitle: 'Kanalreinigung',
      description:
        'Express-Hochdruckspülung für Ihr komplettes Kanalsystem. Inklusive Kamera-Nachkontrolle zur Sicherheit.',
      icon: iconKanalreinigung,
      featured: true,
      image: 'service-kanal.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung – Express-frisch',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Unerwünschte Gerüche aus Abflüssen und Kanälen werden von uns schnell und zuverlässig beseitigt.',
      icon: iconGeruchsbeseitigung,
      featured: true,
      image: 'service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion – Express-Durchblick',
      shortTitle: 'Kamerainspektion',
      description:
        'Unsere Kamera zeigt Ihnen live, was in Ihren Rohren los ist. Schnelle Diagnose für schnelle Lösungen.',
      icon: iconKamerainspektion,
      featured: false,
      image: 'service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- & Kanalspülung – Express-Power-Spülung',
      shortTitle: 'Rohr- & Kanalspülung',
      description:
        'Mit bis zu 500 bar Hochdruck spülen wir im Express-Verfahren Ablagerungen, Wurzeln und Fett aus Ihren Leitungen.',
      icon: iconRohrspuelung,
      featured: false,
      image: 'service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Dirk S.',
      date: '2025-12-05',
      rating: 5,
      text: 'RohrExpress war rasant! 25 Minuten nach meinem Anruf war der Techniker da. Die Verstopfung wurde sofort gefunden und beseitigt.',
      verified: true,
    },
    {
      name: 'Heike N.',
      date: '2025-11-18',
      rating: 5,
      text: 'Mein Badabfluss lief nicht mehr. RohrExpress hat mit der Kamera geschaut, die Ursache gefunden und gereinigt. Alles perfekt!',
      verified: true,
    },
    {
      name: 'Gunter P.',
      date: '2025-11-02',
      rating: 5,
      text: 'Exzellenter Service! Der Mitarbeiter war sehr freundlich und hat sogar noch den Siphon mitgereinigt. Das nenne ich Service.',
      verified: true,
    },
    {
      name: 'Renate D.',
      date: '2025-10-20',
      rating: 4,
      text: 'Schnelle und saubere Arbeit. Einzig die Terminabstimmung war etwas chaotisch. Aber die Reinigung war top.',
      verified: true,
      reply:
        'Vielen Dank, Renate! Wir haben unsere Terminvergabe optimiert – das passiert nicht wieder.',
    },
    {
      name: 'Marco L.',
      date: '2025-10-07',
      rating: 5,
      text: 'RohrExpress hat meine Küchenleitung gereinigt. Seit Wochenende läuft alles wieder wie geschmiert. Danke!',
      verified: true,
    },
    {
      name: 'Ingrid Z.',
      date: '2025-09-15',
      rating: 5,
      text: 'Ich hatte Wurzeln im Kanal. RohrExpress hat gefräst und gespült. Jetzt fließt alles wieder. Absolute Profis!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie lange dauert ein Express-Einsatz?',
      answer:
        'Von der Terminvereinbarung bis zur Ankunft vergehen in der Regel 20 bis 50 Minuten. Der Einsatz selbst dauert je nach Aufwand zwischen 20 und 60 Minuten.',
    },
    {
      question: 'Gibt es einen Aufschlag für den Express-Service?',
      answer:
        'Nein! RohrExpress berechnet keine Express-Zuschläge. Sie zahlen den gleichen Festpreis – egal zu welcher Uhrzeit.',
    },
    {
      question: 'Kann der Expressdienst auch Wurzeln entfernen?',
      answer:
        'Ja, wir sind mit Spezialfräsen ausgestattet, die Wurzeleinwüchse schnell und zuverlässig aus Kanälen entfernen.',
    },
    {
      question: 'Arbeitet RohrExpress mit moderner Technik?',
      answer:
        'Ja, wir nutzen HD-Kameratechnik, Hochdruckspüler mit bis zu 500 bar und elektrische Fräsköpfe für hartnäckige Verstopfungen.',
    },
    {
      question: 'Kann ich den Einsatz auch online buchen?',
      answer:
        'Ja, auf unserer Website können Sie einen Express-Termin anfordern. Für akute Notfälle rufen Sie uns bitte direkt an.',
    },
    {
      question: 'Werden auch Hausverwaltungen betreut?',
      answer:
        'Ja, wir sind Partner vieler Wohnungsbaugenossenschaften und Hausverwaltungen in Hamburg und bieten Rahmenverträge an.',
    },
    {
      question: 'Gibt es eine Garantie auf die Reinigung?',
      answer:
        'Ja, wir geben 12 Monate Garantie auf alle Arbeiten. Sollte erneut eine Verstopfung auftreten, reinigen wir kostenfrei.',
    },
    {
      question: 'Kann ich RohrExpress auch für die Vorsorge buchen?',
      answer:
        'Ja, wir bieten regelmäßige Wartungsreinigungen an, damit es gar nicht erst zur Verstopfung kommt. Fragen Sie nach unserem Vorsorge-Angebot.',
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
    title: 'Warum RohrExpress?',
    subtitle: 'Express-schnell. Gründlich. Fair.',
    reasons: [
      {
        number: '01',
        icon: iconRohrspuelung,
        title: 'Express-Geschwindigkeit',
        text: 'Wir sind in Rekordzeit bei Ihnen. Unser Notdienst erreicht Sie in 20–50 Minuten in ganz Hamburg.',
      },
      {
        number: '02',
        icon: iconKamerainspektion,
        title: 'Live-Diagnose',
        text: 'Wir zeigen Ihnen auf dem Bildschirm, was in Ihren Rohren steckt. Absolut transparent.',
      },
      {
        number: '03',
        icon: iconRohrreinigung,
        title: 'Express-Festpreis',
        text: 'Keine versteckten Kosten. Keine Aufschläge. Der Preis steht vor dem Einsatz fest – garantiert.',
      },
      {
        number: '04',
        icon: iconKanalreinigung,
        title: 'Express-Qualität',
        text: '12 Monate Garantie auf alle Einsätze. Wir machen keinen Schnellschuss, sondern saubere Arbeit.',
      },
    ],
    stats: [
      { stat: '8+', label: 'Jahre Express-Service' },
      { stat: '5.500+', label: 'Express-Einsätze' },
      { stat: '4.9', label: 'Ø Bewertung' },
    ],
    rating: {
      score: '4.9',
      count: '630',
      label: 'Bewertungen auf ProvenExpert',
    },
  },

  about: {
    title: 'Über RohrExpress',
    subtitle: 'Express-Service für Ihre Rohre',
    paragraphs: [
      'RohrExpress wurde gegründet, um Rohrreinigung anders zu machen: schneller, transparenter und trotzdem gründlich. Unser Motto: Schnell muss nicht schlampig sein. Im Gegenteil – wir setzen auf höchste Qualität im Express-Tempo.',
      'Unser Team besteht aus erfahrenen Rohrreinigern, die jeden Handgriff sitzen haben. Mit modernster Technik – von HD-Kameras bis zu Hochdruckspülern – lösen wir jedes Problem effizient und nachhaltig.',
      'Fairness ist uns wichtig. Deshalb nennen wir vor jedem Einsatz einen Festpreis, der auch gilt. Ob um 3 Uhr nachts oder am Sonntagmittag – RohrExpress ist da, wenn Sie uns brauchen.',
    ],
  },

  footer: {
    description:
      'RohrExpress – Express-Rohrreinigung in Hamburg. 24/7 Notdienst, Festpreise, Meisterqualität.',
    copyright: '© 2026 RohrExpress. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'RohrExpress | Rohrreinigung Hamburg – Express 24/7',
    defaultDescription:
      'RohrExpress – Rohrreinigung im Express-Tempo in Hamburg. 24h Notdienst, Festpreis, Kamera-Diagnose.',
    titleTemplate: '%s | RohrExpress Hamburg',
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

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
  id: 'rohrclean',
  name: 'RohrClean',
  domain: 'rohrclean.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#022c22',
  },
  accent: {
    50: '#f7fee7',
    100: '#ecfccb',
    200: '#d9f99d',
    300: '#bef264',
    400: '#a3e635',
    500: '#4d7c0f',
    600: '#3f6212',
    700: '#365314',
    800: '#2d4a0e',
    900: '#1a2e05',
  },

  header: {
    logo: 'RohrClean',
    subtitle: 'Clean 24/7 – Ihr Rohrreiniger mit System',
  },

  hero: {
    badge: 'Clean 24/7',
    h1: 'Dreckiger Abfluss?',
    h1Span: 'RohrClean macht sauber',
    subtitle:
      'Ob festsitzender Schmutz oder hartnäckige Verstopfung – wir spülen Ihr Rohrsystem professionell frei.',
    features: [
      {
        icon: iconRohrreinigung,
        label: 'Schnell vor Ort',
        sub: 'In 30–60 Minuten bei Ihnen in Hamburg',
      },
      {
        icon: iconAbflussreinigung,
        label: 'Clean & Garantie',
        sub: 'Gründliche Reinigung mit 1 Jahr Garantie',
      },
      {
        icon: iconKanalreinigung,
        label: 'Moderne Technik',
        sub: 'Hochdruckspülung und Fräskopf-Einsatz',
      },
      {
        icon: iconGeruchsbeseitigung,
        label: 'Festpreis',
        sub: 'Keine versteckten Kosten – vorher transparent',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung – Saubere Rohre, saubere Sache',
      shortTitle: 'Rohrreinigung',
      description:
        'Mit Hochdruck und Spezialwerkzeug befreien wir Ihre Abwasserleitungen von Ablagerungen, Fett und Fremdkörpern. Sauber und zuverlässig.',
      icon: iconRohrreinigung,
      featured: true,
      image: 'service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung – Freiheit für Ihren Abfluss',
      shortTitle: 'Abflussreinigung',
      description:
        'Von Küche bis Bad: Wir reinigen jeden Abfluss gründlich und nachhaltig, damit das Wasser wieder ungehindert fließt.',
      icon: iconAbflussreinigung,
      featured: true,
      image: 'service-abfluss.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung – Rundum sauber im Kanalsystem',
      shortTitle: 'Kanalreinigung',
      description:
        'Wir spülen Ihr gesamtes Kanalsystem frei – von der Hausleitung bis zum Hauptkanal. Für dauerhaften Durchfluss.',
      icon: iconKanalreinigung,
      featured: true,
      image: 'service-kanal.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung – Schluss mit schlechter Luft',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Ursachenforschung und professionelle Desodorierung beseitigen unangenehme Gerüche aus Abflüssen und Kanälen.',
      icon: iconGeruchsbeseitigung,
      featured: true,
      image: 'service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion – Dem Problem auf den Grund gehen',
      shortTitle: 'Kamerainspektion',
      description:
        'Unsere Schwenkkopfkameras untersuchen jedes Rohr millimetergenau. So finden wir die Ursache Ihrer Verstopfung.',
      icon: iconKamerainspektion,
      featured: false,
      image: 'service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- & Kanalspülung – Volle Power für freie Leitungen',
      shortTitle: 'Rohr- & Kanalspülung',
      description:
        'Mit bis zu 500 bar Hochdruck spülen wir Ablagerungen, Wurzeln und Fett aus Ihren Rohren und Kanälen.',
      icon: iconRohrspuelung,
      featured: false,
      image: 'service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Markus F.',
      date: '2025-11-12',
      rating: 5,
      text: 'Super Service! Mein Abfluss war komplett dicht und innerhalb einer Stunde war ein Mitarbeiter da. Alles sauber gemacht und sogar Tipps zur Vorbeugung bekommen.',
      verified: true,
    },
    {
      name: 'Sabine K.',
      date: '2025-10-28',
      rating: 5,
      text: 'Sehr freundliches Team. Die Rohrreinigung hat einwandfrei funktioniert und der Festpreis wurde eingehalten. Gerne wieder!',
      verified: true,
    },
    {
      name: 'Thomas M.',
      date: '2025-10-15',
      rating: 5,
      text: 'Nachbar hat RohrClean empfohlen. Der Meister kam pünktlich, hat die Verstopfung schnell gefunden und behoben. Top!',
      verified: true,
    },
    {
      name: 'Petra S.',
      date: '2025-09-30',
      rating: 4,
      text: 'Guter Service, die Geruchsbelästigung im Bad ist komplett weg. Etwas länger gedauert als angekündigt, aber das Ergebnis stimmt.',
      verified: true,
      reply:
        'Vielen Dank, Petra! Wir arbeiten daran, unsere Termintreue weiter zu verbessern.',
    },
    {
      name: 'Jan W.',
      date: '2025-09-18',
      rating: 5,
      text: 'RohrClean hat mein verstopftes Fallrohr in der Küche gereinigt. Seitdem läuft alles einwandfrei. Klare Empfehlung!',
      verified: true,
    },
    {
      name: 'Claudia B.',
      date: '2025-09-05',
      rating: 5,
      text: 'Schnelle Terminvergabe, faire Preise und ordentliche Arbeit. Was will man mehr? Danke an das ganze Team!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell kommt RohrClean bei einem Notfall?',
      answer:
        'Bei akuten Verstopfungen sind wir in der Regel innerhalb von 30 bis 60 Minuten in Hamburg und Umgebung vor Ort. Unser Notdienst ist rund um die Uhr erreichbar.',
    },
    {
      question: 'Welche Zahlungsarten werden akzeptiert?',
      answer:
        'Sie können bar, mit EC-Karte oder per Überweisung zahlen. Auf Wunsch stellen wir Ihnen eine Rechnung aus, die auch von Ihrer Versicherung übernommen werden kann.',
    },
    {
      question: 'Wird vor der Reinigung ein Kostenvoranschlag erstellt?',
      answer:
        'Ja, wir nennen Ihnen vor Arbeitsbeginn einen transparenten Festpreis. Es gibt keine versteckten Kosten oder Nachtzuschläge – auch am Wochenende nicht.',
    },
    {
      question: 'Wie lange hält eine professionelle Rohrreinigung?',
      answer:
        'Bei regelmäßiger Wartung und je nach Nutzung hält eine professionelle Reinigung mehrere Monate bis Jahre. Wir beraten Sie gern zur Vorbeugung.',
    },
    {
      question: 'Können auch Wurzeln aus den Rohren entfernt werden?',
      answer:
        'Ja, mit unserer Hochdruckspülung und speziellen Fräsköpfen entfernen wir selbst hartnäckige Wurzeleinwüchse aus Ihren Abwasserleitungen.',
    },
    {
      question: 'Arbeitet RohrClean auch mit der Kamera?',
      answer:
        'Ja, wir setzen modernste Schwenkkopfkameras ein, um die genaue Position und Art der Verstopfung zu identifizieren – ganz ohne Raten.',
    },
    {
      question: 'Übernehmen Sie auch die Reinigung von Regenfallrohren?',
      answer:
        'Selbstverständlich. Wir reinigen sowohl Schmutzwasser- als auch Regenwasserleitungen. Sprechen Sie uns einfach an.',
    },
    {
      question: 'Sind Ihre Mitarbeiter qualifiziert?',
      answer:
        'Alle unsere Techniker sind geprüfte Fachkräfte mit langjähriger Erfahrung. Wir bilden uns regelmäßig weiter und arbeiten nach den neuesten Standards.',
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
    title: 'Warum RohrClean?',
    subtitle: 'Wir bringen Sauberkeit in Ihr Rohrsystem – sauber, schnell, fair.',
    reasons: [
      {
        number: '01',
        icon: iconRohrreinigung,
        title: 'Clean-Garantie',
        text: 'Wir reinigen so gründlich, dass wir 1 Jahr Garantie auf unsere Arbeit geben. Das ist Clean-Standard.',
      },
      {
        number: '02',
        icon: iconAbflussreinigung,
        title: '24/7 Notdienst',
        text: 'Tag und Nacht für Sie da. Auch an Feiertagen und am Wochenende – ohne Aufpreis.',
      },
      {
        number: '03',
        icon: iconKamerainspektion,
        title: 'Modernste Technik',
        text: 'Vom Fräskopf bis zur Kamerainspektion – wir arbeiten mit dem neuesten Equipment der Branche.',
      },
      {
        number: '04',
        icon: iconGeruchsbeseitigung,
        title: 'Transparente Preise',
        text: 'Festpreis vorab genannt – was vereinbart ist, wird gezahlt. Keine Überraschungen.',
      },
    ],
    stats: [
      { stat: '12+', label: 'Jahre Erfahrung' },
      { stat: '8.000+', label: 'Zufriedene Kunden' },
      { stat: '4.9', label: 'Ø Bewertung' },
    ],
    rating: {
      score: '4.9',
      count: '850',
      label: 'Bewertungen auf ProvenExpert',
    },
  },

  about: {
    title: 'Über RohrClean',
    subtitle: 'Sauberkeit ist unser Antrieb',
    paragraphs: [
      'RohrClean wurde mit einer klaren Mission gegründet: Rohrreinigung auf höchstem Niveau – sauber, transparent und zuverlässig. Unser Team aus geprüften Fachkräften bringt jahrelange Erfahrung aus den Bereichen Sanitär, Kanaltechnik und Hochdruckspülung mit.',
      'Wir setzen auf modernste Geräte und regelmäßige Schulungen, damit jeder Einsatz nach dem neuesten Stand der Technik durchgeführt wird. Von der Kamerainspektion über die Frästechnik bis zur geruchsneutralen Desodorierung – bei uns bekommen Sie alles aus einer Hand.',
      'RohrClean steht für faire Preise, pünktliche Termine und eine saubere Arbeit. Wir sind stolz auf unsere vielen positiven Bewertungen und arbeiten jeden Tag daran, diesen Standard zu halten und zu verbessern.',
    ],
  },

  footer: {
    description:
      'RohrClean – Ihr zuverlässiger Partner für Rohrreinigung, Abflussreinigung und Kanalservice in Hamburg. Rund um die Uhr für Sie da.',
    copyright:
      '© 2026 RohrClean. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'RohrClean | Rohrreinigung in Hamburg 24/7',
    defaultDescription:
      'RohrClean reinigt Ihre Rohre, Abflüsse und Kanäle – sauber, schnell und zum Festpreis. 24h Notdienst in Hamburg.',
    titleTemplate: '%s | RohrClean Hamburg',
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

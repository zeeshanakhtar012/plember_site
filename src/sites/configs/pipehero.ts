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
  id: 'pipehero',
  name: 'PipeHero',
  domain: 'pipehero.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#3b0764',
  },
  accent: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#c2410c',
    600: '#9a3412',
    700: '#7c2d12',
    800: '#5c1a0a',
    900: '#431407',
  },

  header: {
    logo: 'PipeHero',
    subtitle: 'Hero-Notdienst 24/7 – Wir retten Ihren Tag',
  },

  hero: {
    badge: 'Hero-Notdienst 24/7',
    h1: 'Rohr verstopft?',
    h1Span: 'PipeHero rettet Ihren Tag',
    subtitle:
      'Wenn das Wasser nicht mehr abfließt, ist schnelles Handeln gefragt. PipeHero kommt sofort – mit Herz und Hochdruck.',
    features: [
      {
        icon: iconRohrreinigung,
        label: 'Hero-Schnelligkeit',
        sub: 'In 20–45 Minuten bei Ihnen',
      },
      {
        icon: iconAbflussreinigung,
        label: 'Rettung garantiert',
        sub: 'Oder die Reinigung ist kostenfrei',
      },
      {
        icon: iconKanalreinigung,
        label: 'Kampf dem Wurzelwerk',
        sub: 'Spezialfräse für eingewachsene Wurzeln',
      },
      {
        icon: iconKamerainspektion,
        label: 'Hero-Kamera-Check',
        sub: 'Live-Überprüfung auf dem Tablet',
      },
    ],
  },

  services: [
    {
      slug: 'rohrreinigung',
      title: 'Rohrreinigung – PipeHero befreit Ihre Leitungen',
      shortTitle: 'Rohrreinigung',
      description:
        'Ob Fettablagerung oder Fremdkörper – unsere Helden spülen jedes Rohr im Hero-Einsatz frei.',
      icon: iconRohrreinigung,
      featured: true,
      image: 'service-rohrreinigung.jpg',
    },
    {
      slug: 'abflussreinigung',
      title: 'Abflussreinigung – Nie wieder Stau im Abfluss',
      shortTitle: 'Abflussreinigung',
      description:
        'Hero-schnell und hero-gründlich: Wir befreien Ihre Abflüsse von hartnäckigen Verstopfungen.',
      icon: iconAbflussreinigung,
      featured: true,
      image: 'service-abfluss.jpg',
    },
    {
      slug: 'kanalreinigung',
      title: 'Kanalreinigung – Heldentat für Ihr Kanalsystem',
      shortTitle: 'Kanalreinigung',
      description:
        'Von der Hauseinführung bis zum öffentlichen Kanal – PipeHero bringt Ihr Kanalsystem wieder in Form.',
      icon: iconKanalreinigung,
      featured: true,
      image: 'service-kanal.jpg',
    },
    {
      slug: 'geruchsbeseitigung',
      title: 'Geruchsbeseitigung – Den Gestank bekämpft der Held',
      shortTitle: 'Geruchsbeseitigung',
      description:
        'Wir lokalisieren Geruchsquellen in Ihren Abwasserleitungen und beseitigen sie mit heroischer Gründlichkeit.',
      icon: iconGeruchsbeseitigung,
      featured: true,
      image: 'service-geruchsbeseitigung.jpg',
    },
    {
      slug: 'kamerainspektion',
      title: 'Kamerainspektion – Heldenblick in Ihre Rohre',
      shortTitle: 'Kamerainspektion',
      description:
        'Mit unserer HD-Kameratechnik sehen wir genau, wo der Feind lauert – millimetergenaue Diagnose.',
      icon: iconKamerainspektion,
      featured: false,
      image: 'service-kamerainspektion.jpg',
    },
    {
      slug: 'rohr-und-kanalspuelung',
      title: 'Rohr- & Kanalspülung – Volle Heldenkraft',
      shortTitle: 'Rohr- & Kanalspülung',
      description:
        'Mit Hochdruck und heroischem Einsatz spülen wir Ablagerungen, Fett und Wurzeln aus Ihren Leitungen.',
      icon: iconRohrspuelung,
      featured: false,
      image: 'service-rohrspuelung.jpg',
    },
  ],

  reviews: [
    {
      name: 'Lena T.',
      date: '2025-12-02',
      rating: 5,
      text: 'PipeHero war innerhalb von 30 Minuten da! Die Verstopfung im Bad war nach 20 Minuten Geschichte. Absolut heldenhaft!',
      verified: true,
    },
    {
      name: 'Daniel H.',
      date: '2025-11-20',
      rating: 5,
      text: 'Super sympathisches Team. Der Meister hat alles erklärt und die Kamera-Aufnahmen gezeigt. Sehr professionell.',
      verified: true,
    },
    {
      name: 'Mona R.',
      date: '2025-11-08',
      rating: 5,
      text: 'Unser Abfluss in der Küche hat gestunken und lief nicht ab. PipeHero hat gereinigt und desodoriert. Jetzt ist alles perfekt.',
      verified: true,
    },
    {
      name: 'Sven P.',
      date: '2025-10-25',
      rating: 4,
      text: 'Guter Service, fairer Preis. Die Kommunikation könnte etwas schneller sein, aber die Arbeit war erstklassig.',
      verified: true,
      reply:
        'Danke Sven! Wir arbeiten an unserer Reaktionszeit im Büro.',
    },
    {
      name: 'Ulrike J.',
      date: '2025-10-12',
      rating: 5,
      text: 'PipeHero hat unsere Regenfallrohre gereinigt. Nach dem ersten Starkregen war alles frei. Top Arbeit!',
      verified: true,
    },
    {
      name: 'Felix G.',
      date: '2025-09-28',
      rating: 5,
      text: 'Ich bin begeistert! Sonntagmorgen verstopft, PipeHero war in 40 Minuten da. Das nenne ich Service!',
      verified: true,
    },
  ],

  faqs: [
    {
      question: 'Wie schnell ist PipeHero im Notfall?',
      answer:
        'In akuten Fällen sind wir innerhalb von 20 bis 45 Minuten in Hamburg und Umgebung bei Ihnen. Unser Hero-Notdienst ist 24/7 besetzt.',
    },
    {
      question: 'Bietet PipeHero auch eine Garantie?',
      answer:
        'Ja, wir garantieren unsere Arbeit für 12 Monate. Sollte innerhalb dieser Zeit erneut eine Verstopfung auftreten, reinigen wir kostenfrei nach.',
    },
    {
      question: 'Welche Technik setzt PipeHero ein?',
      answer:
        'Wir arbeiten mit moderner HD-Kameratechnik, Hochdruckspülgeräten bis 500 bar und Spezialfräsen für Wurzeleinwüchse.',
    },
    {
      question: 'Kann ich PipeHero auch für die regelmäßige Wartung buchen?',
      answer:
        'Gerne! Wir bieten Wartungsverträge für Mehrfamilienhäuser, Gewerbe und Industrie an. Sprechen Sie uns einfach an.',
    },
    {
      question: 'Sind die Preise wirklich fest und transparent?',
      answer:
        'Absolut. Wir nennen Ihnen vor jedem Einsatz einen verbindlichen Festpreis. Nacht-, Wochenend- oder Feiertagszuschläge gibt es nicht.',
    },
    {
      question: 'Werden auch Hausverwaltungen betreut?',
      answer:
        'Ja, wir sind Partner vieler Hausverwaltungen in Hamburg und übernehmen regelmäßige Reinigungen und Notfalleinsätze für deren Objekte.',
    },
    {
      question: 'Kann ich den Termin online buchen?',
      answer:
        'Ja, über unsere Website können Sie direkt einen Termin anfragen. In dringenden Fällen rufen Sie uns am besten direkt an.',
    },
    {
      question: 'Entfernt PipeHero auch Wurzeln aus Kanälen?',
      answer:
        'Ja, mit unserer leistungsstarken Frästechnik entfernen wir selbst dicke Wurzeleinwüchse zuverlässig und nachhaltig.',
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
    title: 'Warum PipeHero?',
    subtitle: 'Wir sind der Held, wenn Ihre Rohre streiken.',
    reasons: [
      {
        number: '01',
        icon: iconRohrreinigung,
        title: 'Held im Einsatz',
        text: 'Wir kommen sofort und lösen Ihr Problem schnell und zuverlässig. Unser Team ist rund um die Uhr einsatzbereit.',
      },
      {
        number: '02',
        icon: iconKamerainspektion,
        title: 'Kamera-Diagnose',
        text: 'Kein Raten, kein Blindflug. Mit unserer HD-Kameratechnik sehen wir genau, was los ist.',
      },
      {
        number: '03',
        icon: iconAbflussreinigung,
        title: 'Hero-Garantie',
        text: 'Wir stehen zu unserer Arbeit: 12 Monate Garantie auf jeden Einsatz. Das ist unser Heldenversprechen.',
      },
      {
        number: '04',
        icon: iconRohrspuelung,
        title: 'Fair & Transparent',
        text: 'Festpreise ohne Überraschungen. Was wir besprechen, wird eingehalten – Punkt.',
      },
    ],
    stats: [
      { stat: '10+', label: 'Jahre Heldentaten' },
      { stat: '6.500+', label: 'Gerettete Haushalte' },
      { stat: '4.9', label: 'Ø Bewertung' },
    ],
    rating: {
      score: '4.9',
      count: '720',
      label: 'Bewertungen auf ProvenExpert',
    },
  },

  about: {
    title: 'Über PipeHero',
    subtitle: 'Heldenhaft. Schnell. Zuverlässig.',
    paragraphs: [
      'PipeHero ist der Notdienst für alle Rohrprobleme in Hamburg. Unsere Mission: Jede Verstopfung zu besiegen, bevor sie zum Super-GAU wird. Mit modernster Technik und einem Team aus erfahrenen Helden retten wir Ihren Tag.',
      'Wir sind stolz darauf, dass wir nicht nur sauber arbeiten, sondern auch für absolute Transparenz stehen. Vor jedem Einsatz zeigen wir mit der Kamera, wo das Problem liegt, und nennen den genauen Preis – ohne Wenn und Aber.',
      'Unsere Helden werden regelmäßig geschult und arbeiten mit dem besten Equipment der Branche. Vom Hochdruckspüler bis zur Fräse – wir haben alles dabei, was es braucht, um Ihr Rohrsystem zu retten.',
    ],
  },

  footer: {
    description:
      'PipeHero – Der Held für Rohrreinigung, Abflussreinigung und Kanalservice in Hamburg. 24/7 für Sie im Einsatz.',
    copyright: '© 2026 PipeHero. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'PipeHero | Rohrreinigung Hamburg – 24/7 Notdienst',
    defaultDescription:
      'PipeHero rettet Ihren Tag! Rohrreinigung, Abflussreinigung & Kanalservice in Hamburg. 24h Helden-Notdienst zum Festpreis.',
    titleTemplate: '%s | PipeHero Hamburg',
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

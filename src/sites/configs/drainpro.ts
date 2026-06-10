import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'drainpro',
  name: 'DrainPro',
  domain: 'drainpro.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: 'Mo-Su 00:00-24:00',
  theme: 'premium',

  brand: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
  },
  accent: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },

  header: {
    logo: 'DrainPro',
    subtitle: 'Professionelle Abflussreinigung – 24/7 in Hamburg',
  },

  hero: {
    badge: 'Pro Notdienst 24/7',
    h1: 'Drain blocked?',
    h1Span: 'DrainPro – professionelle Lösung',
    subtitle: 'Professionelle Abfluss- und Rohrreinigung in Hamburg. Wir lösen jedes Problem schnell, sauber und zu einem festen Preis.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: 'Professionell', sub: 'Geprüfte Fachkräfte am Werk' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Transparent', sub: 'Festpreise ohne Risiko' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Rundum-Service', sub: 'Von Diagnose bis Lösung' },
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
    { name: 'Laura H.', date: '2025-11-20', rating: 5, text: 'DrainPro war super! Mein Abfluss in der Küche war komplett zu. Nach 40 Minuten war der nette Herr da und alles war erledigt. Festpreis eingehalten.', verified: true, reply: 'Vielen Dank Laura! Es freut uns, dass alles reibungslos geklappt hat.' },
    { name: 'Michael F.', date: '2025-10-14', rating: 5, text: 'Sehr professioneller Service. Die Kamerainspektion hat gezeigt, wo das Problem lag – und dann wurde es sofort behoben. Top!', verified: true },
    { name: 'Claudia R.', date: '2025-09-22', rating: 4, text: 'Schnelle Hilfe bei verstopfter Toilette. Der Mitarbeiter war freundlich und kompetent. Preis war vorher klar kommuniziert.', verified: true },
    { name: 'Daniel P.', date: '2025-08-30', rating: 5, text: 'Absolute Empfehlung! DrainPro hat unseren Kanal gespült und alles lief einwandfrei. Nette Jungs, faire Preise.', verified: true },
    { name: 'Petra G.', date: '2025-07-11', rating: 5, text: 'Sonntag angerufen, innerhalb einer Stunde war jemand da. Die Rohrreinigung hat super funktioniert. Danke!', verified: false },
  ],

  faqs: [
    { question: 'Wie schnell ist DrainPro vor Ort?', answer: 'In Hamburg erreichen wir Sie meist innerhalb von 30-60 Minuten. Unser Notdienst ist 24/7 einsatzbereit – auch nachts und an Feiertagen.' },
    { question: 'Sind die Preise wirklich fest?', answer: 'Ja, wir garantieren Ihnen einen Festpreis. Sie erfahren die Kosten vor Arbeitsbeginn und es kommen keine versteckten Gebühren dazu.' },
    { question: 'Können Sie auch bei akuten Rohrbrüchen helfen?', answer: 'Absolut! Wir sind auf Notfälle spezialisiert. Ob Rohrbruch, Verstopfung oder übelriechende Abflüsse – wir helfen sofort.' },
    { question: 'Welche Gebiete decken Sie ab?', answer: 'Wir sind in ganz Hamburg und den angrenzenden Gemeinden unterwegs. Einfach anrufen und wir klären, ob wir für Sie da sein können.' },
  ],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv.svg' },
    { name: 'IHK Mitglied', src: '/images/ihk.svg' },
    { name: 'Proven Expert', src: '/images/proven-expert.svg' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz.svg' },
    { name: 'Handwerkskammer', src: '/images/handwerkskammer.svg' },
  ],

  whyChooseUs: {
    title: 'Warum DrainPro?',
    subtitle: 'Professionelle Abflussreinigung mit Handschlagqualität – darauf können Sie bauen.',
    reasons: [
      { number: '01', icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', title: 'Geprüfte Profis', text: 'Unsere Mitarbeiter sind zertifizierte Fachkräfte mit langjähriger Erfahrung in der Rohrreinigung.' },
      { number: '02', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', title: 'Faire Abwicklung', text: 'Transparente Kommunikation und Festpreise – bei uns wissen Sie vorab, worauf Sie sich einlassen.' },
      { number: '03', icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', title: 'Rundum-Service', text: 'Von der Diagnose über die Reinigung bis zur Nachkontrolle – wir kümmern uns um alles.' },
    ],
    stats: [
      { stat: '12+', label: 'Jahre Erfahrung' },
      { stat: '3.500+', label: 'Zufriedene Kunden' },
      { stat: '40 min', label: 'Schnellster Einsatz' },
      { stat: '24/7', label: 'Erreichbarkeit' },
    ],
    rating: { score: '4.8', count: '620+', label: 'Bewertungen auf ProvenExpert' },
  },

  about: {
    title: 'Über DrainPro',
    subtitle: 'Ihr Profi für Abflussreinigung in Hamburg',
    paragraphs: [
      'DrainPro ist der professionelle Dienstleister für Abfluss- und Rohrreinigung in Hamburg. Mit über 12 Jahren Branchenerfahrung haben wir uns einen Namen gemacht – als zuverlässiger Partner, der auch in akuten Notfällen sofort zur Stelle ist.',
      'Unser Team arbeitet mit modernster Technik und legt größten Wert auf Sauberkeit und Kundenzufriedenheit. Jeder Einsatz beginnt mit einer gründlichen Diagnose, damit wir genau wissen, woran wir sind – und Sie wissen, was auf Sie zukommt.',
      'Als TÜV-geprüfter Betrieb mit IHK-Zertifizierung stehen wir für Qualität und Verlässlichkeit. Unser 24/7 Notdienst ist jederzeit für Sie erreichbar – vertrauen Sie auf DrainPro!',
    ],
  },

  footer: {
    description: 'DrainPro – Ihr professioneller Abfluss- und Rohrreinigungsdienst in Hamburg. 24/7 Notdienst, faire Preise, top Service.',
    copyright: '© 2026 DrainPro. Alle Rechte vorbehalten.',
  },

  meta: {
    defaultTitle: 'DrainPro – Abflussreinigung Hamburg 24/7',
    defaultDescription: 'DrainPro: Professionelle Abflussreinigung in Hamburg ✓ 24/7 Notdienst ✓ Faire Festpreise ✓ Geprüfte Profis ✓ Jetzt anrufen!',
    titleTemplate: '%s | DrainPro Hamburg',
  },

  cityDetailList: ['Rohrreinigung', 'Verstopfungsbeseitigung', 'Abflussreinigung', '24/7 Notdienst', 'Transparente Festpreise'],
};

export default config;

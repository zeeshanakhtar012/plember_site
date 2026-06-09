export const SITE_NAME = 'RuhrPottFix';
export const SITE_URL = 'https://ruhrpottfix.de';
export const PRICE_RANGE = '€€';
export const OPENING_HOURS = 'Mo-Su 00:00-24:00';
export const BUSINESS_LEGAL = 'Haustechnik Zitek';

export const SERVICES = [
  {
    slug: 'rohrreinigung',
    title: 'Rohrreinigung',
    shortTitle: 'Rohrreinigung',
    description: 'Professionelle und materialschonende Reinigung verstopfter Rohre in Küche, Bad und Hauptleitungen zur nachhaltigen Beseitigung von Ablagerungen.',
    icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z',
    featured: true,
    image: '/images/service-rohrreinigung.jpg',
  },
  {
    slug: 'wc-notdienst',
    title: 'WC-Notdienst',
    shortTitle: 'WC-Notdienst',
    description: 'Schnelle 24/7 Hilfe bei verstopften Toiletten. Fachmännische Beseitigung von Blockaden ohne Beschädigung der Keramik.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    featured: true,
    image: '/images/service-toilette.jpg',
  },
  {
    slug: 'rohrbruch-notdienst',
    title: 'Rohrbruch-Notdienst',
    shortTitle: 'Rohrbruch',
    description: 'Umgehende Schadenseindämmung und professionelle Notreparatur bei geplatzten Wasserleitungen, Leckagen und feuchten Wänden.',
    icon: 'M17.66 17.66l-1.06 1.06-.71-.71 1.06-1.06-1.06-1.06-1.06 1.06-.71-.71 1.06-1.06-1.06-1.06-1.06 1.06-.71-.71 1.06-1.06-1.06-1.06-1.42 1.42 1.06 1.06-1.06 1.06 1.06 1.06-1.06 1.06 1.06 1.06-1.06 1.06 1.06 1.06 1.42-1.42 1.06 1.06 1.06-1.06 1.06 1.06 1.06-1.06 1.06 1.06.71-.71-1.06-1.06 1.06-1.06-1.06-1.06zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    featured: true,
    image: '/images/service-rohrbruch.jpg',
  },
  {
    slug: 'abflussreinigung',
    title: 'Abflussreinigung',
    shortTitle: 'Abflussreinigung',
    description: 'Gründliche Befreiung von Abflüssen an Waschbecken, Dusche und Badewanne von Haaren, Seifenresten und Kalkablagerungen.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    featured: true,
    image: '/images/service-abfluss.jpg',
  },
  {
    slug: 'kanalreinigung',
    title: 'Kanalreinigung',
    shortTitle: 'Kanalreinigung',
    description: 'Säuberung von Abwasserkanälen und Grundleitungen mit modernster Hochdrucktechnik zur effektiven Vermeidung von Rückstau.',
    icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    featured: false,
    image: '/images/service-kanal.jpg',
  },
  {
    slug: 'wasserhahn-wechseln',
    title: 'Wasserhahn wechseln',
    shortTitle: 'Wasserhahn',
    description: 'Fachgerechter Austausch und Montage von Küchen- und Badarmaturen sowie professioneller Dichtungswechsel bei tropfenden Hähnen.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    featured: false,
    image: '/images/service-wasserhahn.jpg',
  },
  {
    slug: 'spuelmaschine-anschliessen',
    title: 'Spülmaschine anschließen',
    shortTitle: 'Spülmaschine',
    description: 'Sicherer Anschluss von Geschirrspülern und Waschmaschinen inklusive fachmännischer Dichtheitsprüfung aller Zuleitungen.',
    icon: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
    featured: false,
    image: '/images/service-spuelmaschine.jpg',
  },
  {
    slug: 'verstopfte-toilette',
    title: 'Verstopfte Toilette öffnen',
    shortTitle: 'Toilette',
    description: 'Schnelle, hygienische und geruchsneutrale Beseitigung hartnäckiger WC-Verstopfungen durch erfahrene Fachkräfte.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z',
    featured: false,
    image: '/images/service-toilette.jpg',
  },
  {
    slug: 'kellerablauf-reinigen',
    title: 'Kellerablauf reinigen',
    shortTitle: 'Kellerablauf',
    description: 'Reinigung von Bodenabläufen im Keller zum Schutz vor Überschwemmungen und Rückstauschäden bei Starkregen.',
    icon: 'M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0013 3.06V1h-2v2.06A8.994 8.994 0 003.06 11H1v2h2.06A8.994 8.994 0 0011 20.94V23h2v-2.06A8.994 8.994 0 0020.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z',
    featured: false,
    image: '/images/service-kanal.jpg',
  },
];

export const REVIEWS = [
  {
    name: 'Markus S.',
    date: 'vor 2 Wochen',
    rating: 5,
    text: 'Hervorragender Service! Der Abfluss war komplett zu und innerhalb von 45 Minuten war der Klempner da. Preis war fair und die Arbeit top. Sehr zu empfehlen!',
    verified: true,
    reply: 'Vielen Dank, Markus! Wir freuen uns, dass wir Ihnen schnell helfen konnten.',
  },
  {
    name: 'Sabine W.',
    date: 'vor 1 Monat',
    rating: 5,
    text: 'Super schnelle Hilfe! Unser WC war verstopft und wir wussten nicht weiter. Der Monteur kam sofort und hatte alles in 20 Minuten erledigt. Festpreis vorher genannt – alles top!',
    verified: true,
    reply: 'Danke Sabine! Immer gerne wieder.',
  },
  {
    name: 'Thomas K.',
    date: 'vor 3 Wochen',
    rating: 5,
    text: 'Professionell und freundlich. Termin wurde pünktlich eingehalten und die Arbeit war sauber. Endlich ein Handwerker, der sein Handwerk versteht!',
    verified: true,
    reply: 'Vielen Dank Thomas! Das freut uns sehr.',
  },
  {
    name: 'Matthias Schröder',
    date: '25.10.2024',
    rating: 5,
    text: 'Rohrverstopfung im Bad – für unsere Familie mit kleinen Kindern eine echte Katastrophe. Ein Anruf bei der Rohrreinigung und innerhalb von nur kurzer Zeit war der Klempner vor Ort.',
    verified: true,
  },
  {
    name: 'Franziska Bergmann',
    date: '09.10.2024',
    rating: 5,
    text: 'Nach unserem Urlaub haben wir einen Wasserschaden entdeckt – ich war komplett verzweifelt. Das Team kam noch am selben Tag vorbei, hat die Situation gründlich geprüft und sofort einen klaren Plan zur Reparatur erstellt.',
    verified: true,
  },
  {
    name: 'Florian Köhler',
    date: '18.10.2024',
    rating: 5,
    text: 'Sonntag Abend, 22 Uhr – Rohrbruch in unserem Restaurant entdeckt. Totale Panik. Der 24/7-Notdienst hat tatsächlich funktioniert! Das Problem wurde noch in der Nacht behoben.',
    verified: true,
  },
];

export const FAQS = [
  {
    question: 'Wie schnell können Sie bei einem Notfall vor Ort sein?',
    answer: 'In der Regel sind wir innerhalb von 30–60 Minuten bei Ihnen. Unser Notdienst ist 24/7 erreichbar.',
  },
  {
    question: 'Was kostet eine Rohrreinigung?',
    answer: 'Wir arbeiten mit transparenten Festpreisen. Nach einer kurzen Analyse nennen wir Ihnen den genauen Preis – ohne versteckte Kosten.',
  },
  {
    question: 'Sind Sie auch an Wochenenden und Feiertagen erreichbar?',
    answer: 'Ja, unser Notdienst ist 365 Tage im Jahr, rund um die Uhr für Sie da – auch an Sonn- und Feiertagen.',
  },
  {
    question: 'Welche Zahlungsmethoden akzeptieren Sie?',
    answer: 'Sie können bequem mit Barzahlung, Überweisung oder EC-Karte bezahlen. Auf Wunsch erhalten Sie eine Rechnung.',
  },
  {
    question: 'Arbeiten Sie auch mit Versicherungen zusammen?',
    answer: 'Ja, wir arbeiten mit allen gängigen Versicherungen zusammen und übernehmen auf Wunsch die Abrechnung direkt mit Ihrer Versicherung.',
  },
  {
    question: 'Wie schnell ist der Klempner Notdienst bei mir vor Ort?',
    answer: 'Als lokaler Klempnerbetrieb sind wir in der Regel innerhalb von 30-60 Minuten bei Ihnen. Nach Ihrem Anruf stimmen wir die Anfahrt direkt mit Ihnen ab.',
  },
  {
    question: 'Ist eine Rohrreinigung auch ohne Notfall möglich?',
    answer: 'Ja. Neben dem Notdienst bieten wir auch geplante Rohrreinigungen an, zum Beispiel bei regelmäßig wiederkehrenden Abflussproblemen oder zur vorbeugenden Wartung.',
  },
  {
    question: 'Arbeiten Sie auch für Vermieter oder Gewerbekunden?',
    answer: 'Ja. Wir arbeiten sowohl für Privathaushalte als auch für Vermieter, Hausverwaltungen und Gewerbebetriebe.',
  },
];

export const TRUST_BADGES = [
  { name: 'TÜV Geprüft', src: '/images/tuev-logo.png' },
  { name: 'IHK Mitglied', src: '/images/ihk-logo.png' },
  { name: 'Proven Expert', src: '/images/proven-logo.png' },
  { name: 'Verbraucherschutz', src: '/images/vebraucherschutz-logo.png' },
  { name: 'Handwerkskammer', src: '/images/kammerjaeger-logo.png' },
];

import type { SiteConfig } from '../types';

const config: SiteConfig = {
  id: 'rohrwaerter',
  name: 'Rohrwärter',
  domain: 'rohrwaerter.ruhrpottfix.de',
  phone: '0152 12411558',
  email: 'office.zitek@gmx.de',
  businessLegal: 'Haustechnik Zitek',
  priceRange: '€€',
  openingHours: '24/7',
  theme: 'modern',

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
    900: '#14532d',
  },
  accent: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },

  header: {
    logo: 'Rr',
    subtitle: 'Ihr Notdienst in ganz Deutschland',
  },

  hero: {
    badge: 'Notdienst 24/7',
    h1: 'Verstopfter Abfluss?',
    h1Span: 'Rohrwärter hilft sofort',
    subtitle: 'Wir sind spezialisiert auf Rohrreinigung und Verstopfungsbeseitigung. Ob Abfluss, Kanal oder Toilette – unser Team kommt sofort.',
    features: [
      { icon: 'M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z', label: '30-60 Min Reaktionszeit', sub: 'Schnell vor Ort' },
      { icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', label: 'Garantie 100% Zufrieden', sub: 'Qualität garantiert' },
      { icon: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z', label: 'Festpreise Transparent', sub: 'Keine versteckten Kosten' },
      { icon: 'M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z', label: '24/7 Hotline Immer da', sub: 'Rund um die Uhr erreichbar' },
    ],
  },

  services: [
  {
    "slug": "rohrreinigung",
    "title": "Rohrreinigung & Entstopfung",
    "shortTitle": "Rohrreinigung",
    "description": "Professionelle Rohrreinigung mit modernster Hochdrucktechnik. Wir beseitigen selbst hartnäckigste Verstopfungen in Ihren Abwasserleitungen – schnell, gründlich und nachhaltig.",
    "icon": "M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z",
    "featured": true,
    "image": "/images/service-rohrreinigung.jpg"
  },
  {
    "slug": "abflussreinigung",
    "title": "Abfluss-Entstopfung",
    "shortTitle": "Abflussreinigung",
    "description": "Schnelle und gründliche Abflussreinigung bei verstopften Waschbecken, Duschen oder Spülen. Wir bringen Ihren Abfluss im Handumdrehen wieder zum Laufen.",
    "icon": "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    "featured": true,
    "image": "/images/service-abflussreinigung.jpg"
  },
  {
    "slug": "kanalreinigung",
    "title": "Kanalreinigung",
    "shortTitle": "Kanalreinigung",
    "description": "Gründliche Kanalreinigung für Wohn- und Gewerbegebäude. Wir entfernen Ablagerungen und sorgen für freien Durchfluss in Ihrem gesamten Kanalsystem.",
    "icon": "M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
    "featured": true,
    "image": "/images/service-kanalreinigung.jpg"
  },
  {
    "slug": "geruchsbeseitigung",
    "title": "Geruchsbeseitigung",
    "shortTitle": "Geruchsbeseitigung",
    "description": "Unangenehme Gerüche aus Abflüssen und Kanälen werden von uns professionell beseitigt. Wir finden die Ursache und sorgen für frische Luft in Ihren Räumen.",
    "icon": "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    "featured": false,
    "image": "/images/service-geruchsbeseitigung.jpg"
  },
  {
    "slug": "kamerainspektion",
    "title": "Kamerainspektion",
    "shortTitle": "Kamerainspektion",
    "description": "Präzise Diagnose per Kamerainspektion. Wir finden die genaue Ursache Ihrer Verstopfung oder Schadens – ohne Aufgraben und ohne Rätselraten.",
    "icon": "M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z",
    "featured": false,
    "image": "/images/service-kamerainspektion.jpg"
  },
  {
    "slug": "rohrspuelung",
    "title": "Rohrspülung",
    "shortTitle": "Rohr- & Kanalspülung",
    "description": "Hochdruckspülung für Rohre und Kanäle. Mit bis zu 500 bar spülen wir Ablagerungen, Fett und Verschmutzungen zuverlässig aus Ihren Leitungen.",
    "icon": "M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z",
    "featured": false,
    "image": "/images/service-rohrspuelung.jpg"
  }
],

  reviews: [
  {
    "name": "Walter Engel",
    "date": "2025-01-29",
    "rating": 5,
    "text": "Top Dienstleistung. Die Kamerainspektion hat genau gezeigt wo das Problem lag. Sehr professionell und freundlich.",
    "verified": true,
    "reply": "Vielen Dank für Ihre positive Bewertung!"
  },
  {
    "name": "Ingrid Schulz",
    "date": "2025-11-30",
    "rating": 5,
    "text": "Nachdem ich stundenlang versucht habe, die Verstopfung selbst zu lösen, kam der Profi und hatte es in 15 Minuten erledigt.",
    "verified": true,
    "reply": "Vielen Dank für Ihre positive Bewertung!"
  },
  {
    "name": "Monika Koch",
    "date": "2025-04-26",
    "rating": 5,
    "text": "Sehr gründlich gearbeitet, alles sauber hinterlassen. Der Monteur war freundlich und hat alles erklärt.",
    "verified": true,
    "reply": "Vielen Dank für Ihre positive Bewertung!"
  },
  {
    "name": "Clara Schmidt",
    "date": "2025-09-27",
    "rating": 5,
    "text": "Hervorragender Kundenservice! Bereits am Telefon wurde mir genau gesagt, was mich erwartet. Preis war fair.",
    "verified": false,
    "reply": "Vielen Dank für Ihre positive Bewertung!"
  },
  {
    "name": "Lars Peters",
    "date": "2025-12-09",
    "rating": 5,
    "text": "War sehr zufrieden mit der Leistung. Der Monteur hat sogar noch Tipps gegeben, wie ich Verstopfungen vorbeugen kann.",
    "verified": false,
    "reply": "Vielen Dank für Ihre positive Bewertung!"
  },
  {
    "name": "Volker Hahn",
    "date": "2025-11-03",
    "rating": 5,
    "text": "Freundliches Team, moderne Ausrüstung und saubere Arbeit. Die Rohre wurden mit der Kamera inspiziert – sehr beruhigend!",
    "verified": true
  }
],

  faqs: [
  {
    "question": "Wie schnell seid ihr vor Ort?",
    "answer": "In der Regel sind wir innerhalb von 30 bis 60 Minuten bei Ihnen. Bei Notfällen priorisieren wir Ihren Einsatz und kommen so schnell wie möglich."
  },
  {
    "question": "Arbeitet ihr auch am Wochenende?",
    "answer": "Ja, unser Notdienst ist 24/7 erreichbar, auch an Wochenenden und Feiertagen. Es fallen keine Aufschläge für Wochenenddienste an."
  },
  {
    "question": "Bekomme ich einen Festpreis?",
    "answer": "Ja, wir arbeiten mit transparenten Festpreisen. Vor Beginn der Arbeiten erhalten Sie einen genauen Kostenvoranschlag – keine versteckten Kosten."
  },
  {
    "question": "Welche Zahlungsmethoden akzeptiert ihr?",
    "answer": "Wir akzeptieren Barzahlung, Überweisung und Kartenzahlung vor Ort. Auf Wunsch stellen wir auch eine Rechnung per E-Mail aus."
  },
  {
    "question": "Seid ihr versichert?",
    "answer": "Ja, wir sind vollständig haftpflichtversichert. Alle Arbeiten werden fachgerecht und nach den geltenden Normen ausgeführt."
  },
  {
    "question": "Was kostet eine Rohrreinigung?",
    "answer": "Die Kosten hängen vom Aufwand ab. Wir erstellen Ihnen gerne ein unverbindliches Angebot. Die Besichtigung und Diagnose ist bei uns kostenlos."
  },
  {
    "question": "Könnt ihr auch vorbeugende Maßnahmen empfehlen?",
    "answer": "Ja, wir beraten Sie gerne zu vorbeugenden Maßnahmen wie regelmäßiger Rohrspülung und Inspektion, um Verstopfungen vorzubeugen."
  },
  {
    "question": "Arbeitet ihr auch für Unternehmen?",
    "answer": "Selbstverständlich! Wir betreuen sowohl Privathaushalte als auch Gewerbe- und Industriekunden. Sprechen Sie uns an für individuelle Wartungsverträge."
  }
],

  trustBadges: [
    { name: 'TÜV Geprüft', src: '/images/tuv-badge.png' },
    { name: 'IHK Mitglied', src: '/images/ihk-badge.png' },
    { name: 'Proven Expert', src: '/images/proven-expert-badge.png' },
    { name: 'Verbraucherschutz', src: '/images/verbraucherschutz-badge.png' },
    { name: 'Handwerkskammer', src: '/images/hwk-badge.png' },
  ],

  whyChooseUs: {
  "title": "Warum Rohrwaerter?",
  "subtitle": "Wir sind für Sie da, wenn's brennt.",
  "reasons": [
    {
      "number": "01",
      "icon": "M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z",
      "title": "Langjährige Erfahrung",
      "text": "Über 15 Jahre Erfahrung in der Rohrreinigung und Kanalwartung – mit tausenden zufriedenen Kunden im gesamten Bundesgebiet."
    },
    {
      "number": "02",
      "icon": "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
      "title": "Transparente Preise",
      "text": "Sie zahlen genau das, was wir vorher besprechen – keine versteckten Kosten, keine Überraschungen. Festpreise garantiert."
    },
    {
      "number": "03",
      "icon": "M17 4h3v16h-3V4zM5 14l3.5-4.5 2.5 3.01L14.5 8l4.5 6H5z",
      "title": "Lokal vor Ort",
      "text": "Wir sind in Ihrer Nähe und schnell bei Ihnen. Kurze Anfahrtswege bedeuten schnelle Hilfe im Notfall."
    },
    {
      "number": "04",
      "icon": "M19 8l-4 4h3c0 3.31-2.69 6-6 6-1.01 0-1.97-.25-2.8-.7l-1.46 1.46C8.97 19.54 10.43 20 12 20c4.42 0 8-3.58 8-8h3l-4-4zM6 12c0-3.31 2.69-6 6-6 1.01 0 1.97.25 2.8.7l1.46-1.46C15.03 4.46 13.57 4 12 4c-4.42 0-8 3.58-8 8H1l4 4 4-4H6z",
      "title": "Kundenorientiert",
      "text": "Ihre Zufriedenheit steht für uns an erster Stelle. Wir arbeiten sauber, schnell und zuverlässig."
    }
  ],
  "stats": [
    {
      "stat": "500+",
      "label": "Einsätze pro Jahr"
    },
    {
      "stat": "24/7",
      "label": "Erreichbarkeit"
    },
    {
      "stat": "30-60",
      "label": "Minuten Reaktionszeit"
    },
    {
      "stat": "100%",
      "label": "Kundenzufriedenheit"
    }
  ],
  "rating": {
    "score": "4.9",
    "count": "500+",
    "label": "Google Bewertungen"
  }
},

  about: {
  "title": "Über Rohrwärter",
  "subtitle": "Spezialisten für Rohrreinigung und Kanalservice",
  "paragraphs": [
    "Rohrwärter ist Ihr zuverlässiger Partner für Rohrreinigung, Abflussreinigung und Kanalservice. Mit über 15 Jahren Erfahrung im Handwerk bieten wir professionelle Lösungen für private und gewerbliche Kunden in ganz Deutschland.",
    "Unser Team besteht aus erfahrenen Facharbeitern, die mit modernster Technik arbeiten – von der Kamerainspektion bis zur Hochdruckspülung. Wir legen größten Wert auf saubere Arbeit, transparente Preise und pünktliche Termine.",
    "Ob verstopfter Abfluss, defekte Leitung oder regelmäßige Kanalwartung – Rohrwärter ist für Sie da. Rufen Sie uns an – wir sind 24/7 für Sie erreichbar!"
  ]
},

  footer: {
    description: 'Rohrwärter – Ihr Spezialist für Rohrreinigung, Abflussreinigung und Kanalservice. 24/7 Notdienst in ganz Deutschland. Transparente Festpreise und schnelle Hilfe.',
    copyright: '© 2026 Rohrwärter. Alle Rechte vorbehalten.',
  },

  meta: {
  "defaultTitle": "Rohrwärter – Klempner Notdienst & Rohrreinigung 24/7",
  "defaultDescription": "Rohrwärter: Professionelle Rohrreinigung, Abflussreinigung & Kanalservice ✓ 24/7 Notdienst ✓ Festpreise ✓ Jetzt anrufen!",
  "titleTemplate": "%s – Rohrwärter"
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

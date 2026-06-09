export interface City {
  slug: string;
  name: string;
  phone: string;
  email: string;
  address: {
    street: string;
    zip: string;
  };
  geo: { latitude: number; longitude: number };
  districts: string[];
  description: string;
}

const RUFNUMMER = '0152 12411558';
const EMAIL = 'office.zitek@gmx.de';

export const CITIES: City[] = [
  {
    slug: 'berlin',
    name: 'Berlin',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Friedrichstraße 100', zip: '10117' },
    geo: { latitude: 52.5200, longitude: 13.4050 },
    description: 'Berlin ist bekannt für seine schnelle Problemlösung und bodenständige Handwerkskunst. Als Hauptstadt bietet Berlin ein großes Einzugsgebiet, in dem wir als lokaler Klempnerbetrieb schnell vor Ort sind.',
    districts: ['Mitte', 'Kreuzberg', 'Neukölln', 'Prenzlauer Berg', 'Charlottenburg', 'Friedrichshain', 'Schöneberg', 'Spandau', 'Steglitz', 'Tempelhof'],
  },
  {
    slug: 'hamburg',
    name: 'Hamburg',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Mönckebergstraße 10', zip: '20095' },
    geo: { latitude: 53.5511, longitude: 9.9937 },
    description: 'Hamburg, die Perle des Nordens, ist unsere Heimat. Mit unserem dichten Netz an Einsatzfahrzeugen sind wir in der gesamten Hansestadt innerhalb kürzester Zeit vor Ort – ob im Schanzenviertel oder in Blankenese.',
    districts: ['Altona', 'Eimsbüttel', 'Wandsbek', 'Bergedorf', 'Harburg', 'Barmbek', 'Eppendorf', 'Winterhude', 'St. Pauli', 'Blankenese'],
  },
  {
    slug: 'muenchen',
    name: 'München',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Marienplatz 8', zip: '80331' },
    geo: { latitude: 48.1351, longitude: 11.5820 },
    description: 'München verbindet bayerische Tradition mit modernster Technik. Unser Team in der Landeshauptstadt ist spezialisiert auf schnelle Rohrreinigung und zuverlässige Klempnerarbeiten – vom Lehel bis nach Schwabing.',
    districts: ['Altstadt', 'Schwabing', 'Maxvorstadt', 'Sendling', 'Au', 'Giesing', 'Neuhausen', 'Pasing', 'Bogenhausen', 'Haidhausen'],
  },
  {
    slug: 'koeln',
    name: 'Köln',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Domkloster 4', zip: '50667' },
    geo: { latitude: 50.9375, longitude: 6.9603 },
    description: 'Köln am Rhein – hier kennt man uns als zuverlässige Klempner mit Herz. Ob in der Innenstadt, in Ehrenfeld oder in Mülheim: Wir sind der schnelle Ansprechpartner bei Rohrverstopfungen und Sanitärnotfällen.',
    districts: ['Innenstadt', 'Ehrenfeld', 'Nippes', 'Mülheim', 'Kalk', 'Deutz', 'Rodenkirchen', 'Porz', 'Lindenthal', 'Chorweiler'],
  },
  {
    slug: 'frankfurt',
    name: 'Frankfurt am Main',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Zeil 20', zip: '60313' },
    geo: { latitude: 50.1109, longitude: 8.6821 },
    description: 'Frankfurt am Main – als pulsierende Finanzmetropole zählt hier jede Minute. Unser Klempner Notdienst ist 24/7 in ganz Frankfurt einsatzbereit, von Sachsenhausen bis nach Höchst.',
    districts: ['Innenstadt', 'Sachsenhausen', 'Bornheim', 'Bockenheim', 'Westend', 'Nordend', 'Ostend', 'Rödelheim', 'Höchst', 'Schwanheim'],
  },
  {
    slug: 'stuttgart',
    name: 'Stuttgart',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Königstraße 30', zip: '70173' },
    geo: { latitude: 48.7758, longitude: 9.1829 },
    description: 'Stuttgart im Herzen des Schwabenlandes. Unser Team ist bekannt für präzise Arbeit und zuverlässigen Service. Von Bad Cannstatt bis nach Vaihingen – wir kommen sofort.',
    districts: ['Mitte', 'Bad Cannstatt', 'Vaihingen', 'Zuffenhausen', 'Feuerbach', 'Möhringen', 'Sillenbuch', 'Killesberg', 'Degerloch', 'Untertürkheim'],
  },
  {
    slug: 'duesseldorf',
    name: 'Düsseldorf',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Schadowstraße 50', zip: '40212' },
    geo: { latitude: 51.2277, longitude: 6.7735 },
    description: 'Düsseldorf – hier sind wir schnell zur Stelle, wenn der Abfluss verstopft ist oder ein Rohrbruch droht. Als lokaler Betrieb kennen wir uns in der Rheinmetropole bestens aus.',
    districts: ['Altstadt', 'Oberkassel', 'Niederkassel', 'Bilk', 'Derendorf', 'Pempelfort', 'Flingern', 'Gerresheim', 'Benrath', 'Heerdt'],
  },
  {
    slug: 'leipzig',
    name: 'Leipzig',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Augustusplatz 10', zip: '04109' },
    geo: { latitude: 51.3397, longitude: 12.3731 },
    description: 'Leipzig wächst und wir wachsen mit. Unser Klempnerbetrieb ist in ganz Leipzig und Umgebung unterwegs – von der Innenstadt bis nach Grünau, immer mit kurzer Reaktionszeit.',
    districts: ['Mitte', 'Südvorstadt', 'Schleußig', 'Plagwitz', 'Gohlis', 'Grünau', 'Paunsdorf', 'Connewitz', 'Leutzsch', 'Stötteritz'],
  },
  {
    slug: 'dortmund',
    name: 'Dortmund',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Westenhellweg 20', zip: '44137' },
    geo: { latitude: 51.5136, longitude: 7.4653 },
    description: 'Dortmund im Ruhrgebiet – hier ist man direkt und unkompliziert. Genau wie unser Klempner Notdienst. Ob in der Nordstadt oder in Hombruch: Wir sind in kürzester Zeit bei Ihnen.',
    districts: ['Innenstadt', 'Hombruch', 'Brackel', 'Eving', 'Scharnhorst', 'Lütgendortmund', 'Huckarde', 'Mengede', 'Bövinghausen', 'Kley'],
  },
  {
    slug: 'essen',
    name: 'Essen',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Kettwiger Straße 30', zip: '45127' },
    geo: { latitude: 51.4556, longitude: 7.0116 },
    description: 'Essen – grüne Mitte des Ruhrgebiets. Unser Team ist rund um die Uhr für Sie da, ob in Rüttenscheid, in Werden oder in Steele. Verlassene Klempnerarbeit zu transparenten Preisen.',
    districts: ['Stadtkern', 'Rüttenscheid', 'Werden', 'Steele', 'Altenessen', 'Borbeck', 'Kray', 'Frintrop', 'Bredeney', 'Heisingen'],
  },
  {
    slug: 'bremen',
    name: 'Bremen',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Am Markt 10', zip: '28195' },
    geo: { latitude: 53.0793, longitude: 8.8017 },
    description: 'Bremen – hier kennen wir jedes Viertel. Unser Klempner Notdienst ist in der gesamten Hansestadt schnell vor Ort. Von der Überseestadt bis nach Hemelingen – wir kommen sofort.',
    districts: ['Mitte', 'Östliche Vorstadt', 'Schwachhausen', 'Vegesack', 'Hemelingen', 'Walle', 'Gröpelingen', 'Oberneuland', 'Borgfeld', 'Huchting'],
  },
  {
    slug: 'dresden',
    name: 'Dresden',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Altmarkt 5', zip: '01067' },
    geo: { latitude: 51.0504, longitude: 13.7373 },
    description: 'Dresden, die Elbmetropole – hier verbinden wir handwerkliche Tradition mit moderner Technik. Unser Team ist in ganz Dresden und Umgebung für Sie im Einsatz.',
    districts: ['Altstadt', 'Neustadt', 'Blasewitz', 'Striesen', 'Trachau', 'Cotta', 'Leuben', 'Prohlis', 'Pieschen', 'Löbtau'],
  },
  {
    slug: 'hannover',
    name: 'Hannover',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Kröpcke 10', zip: '30159' },
    geo: { latitude: 52.3759, longitude: 9.7320 },
    description: 'Hannover – die Landeshauptstadt Niedersachsens. Unser Klempner Notdienst ist 24/7 für Sie da, von Linden bis nach Bothfeld. Schnell, zuverlässig und zu fairen Festpreisen.',
    districts: ['Mitte', 'Linden', 'Ricklingen', 'Bothfeld', 'Kirchrode', 'Ahlem', 'Bemerode', 'Vahrenwald', 'Misburg', 'Herrenhausen'],
  },
  {
    slug: 'nuernberg',
    name: 'Nürnberg',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Hauptmarkt 10', zip: '90403' },
    geo: { latitude: 49.4521, longitude: 11.0767 },
    description: 'Nürnberg in Mittelfranken – hier sind wir zu Hause. Unser Team kennt die Stadt in- und auswendig und ist schnell in jedem Stadtteil einsatzbereit. Ob in Gostenhof oder in Langwasser.',
    districts: ['Altstadt', 'Gostenhof', 'Langwasser', 'Mögeldorf', 'Tullnau', 'Zerzabelshof', 'Erlenstegen', 'Sündersbühl', 'Röthenbach', 'Altenfurt'],
  },
  {
    slug: 'duisburg',
    name: 'Duisburg',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Königstraße 40', zip: '47051' },
    geo: { latitude: 51.4344, longitude: 6.7624 },
    description: 'Duisburg im Herzen des Ruhrgebiets. Unser Klempner Notdienst ist bekannt für schnelle Reaktionszeiten und transparente Preise. Vom Innenhafen bis nach Homberg – wir sind da.',
    districts: ['Mitte', 'Homberg', 'Meiderich', 'Walsum', 'Marxloh', 'Buchholz', 'Großenbaum', 'Huckingen', 'Friemersheim', 'Laar'],
  },
  {
    slug: 'bochum',
    name: 'Bochum',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Kortumstraße 50', zip: '44787' },
    geo: { latitude: 51.4818, longitude: 7.2162 },
    description: 'Bochum – hier ist man bodenständig und zuverlässig. Genau wie unser Klempnerbetrieb. Ob in Wattenscheid, in Langendreer oder in der Innenstadt: Wir lösen jedes Problem.',
    districts: ['Innenstadt', 'Wattenscheid', 'Langendreer', 'Querenburg', 'Stiepel', 'Weitmar', 'Harpen', 'Höntrop', 'Gevelsberg', 'Dahlhausen'],
  },
  {
    slug: 'wuppertal',
    name: 'Wuppertal',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Johannes-Rau-Platz 10', zip: '42275' },
    geo: { latitude: 51.2562, longitude: 7.1508 },
    description: 'Wuppertal – die Schwebebahnstadt. Unser Team ist in der gesamten Stadt in den Tal- und Höhenlagen schnell unterwegs. Von Barmen bis nach Vohwinkel – wir kommen sofort.',
    districts: ['Elberfeld', 'Barmen', 'Vohwinkel', 'Ronsdorf', 'Cronenberg', 'Langerfeld', 'Uellendahl', 'Lichtenplatz', 'Sonnborn', 'Nützenberg'],
  },
  {
    slug: 'bielefeld',
    name: 'Bielefeld',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Jahnplatz 5', zip: '33602' },
    geo: { latitude: 52.0302, longitude: 8.5325 },
    description: 'Bielefeld im Teutoburger Wald. Unser Klempner Notdienst ist in der gesamten Stadt und im Umland unterwegs. Von der Innenstadt bis nach Sennestadt – wir sind für Sie da.',
    districts: ['Mitte', 'Brackwede', 'Sennestadt', 'Senne', 'Heepen', 'Stieghorst', 'Jöllenbeck', 'Dornberg', 'Schildesche', 'Gadderbaum'],
  },
  {
    slug: 'bonn',
    name: 'Bonn',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Münsterplatz 10', zip: '53111' },
    geo: { latitude: 50.7374, longitude: 7.0982 },
    description: 'Bonn am Rhein – hier sind wir der verlässliche Partner für alle Klempnerarbeiten. Ob im Süden in Bad Godesberg oder im Norden nach Tannenbusch – wir sind schnell vor Ort.',
    districts: ['Zentrum', 'Bad Godesberg', 'Beuel', 'Duisdorf', 'Tannenbusch', 'Kessenich', 'Poppelsdorf', 'Lengsdorf', 'Venusberg', 'Buschdorf'],
  },
  {
    slug: 'muenster',
    name: 'Münster',
    phone: RUFNUMMER,
    email: EMAIL,
    address: { street: 'Prinzipalmarkt 20', zip: '48143' },
    geo: { latitude: 51.9607, longitude: 7.6261 },
    description: 'Münster, die Fahrradstadt – auch wir sind schnell unterwegs! Unser Klempner Notdienst ist 24/7 in der gesamten Domstadt für Sie da, vom Aasee bis nach Wolbeck.',
    districts: ['Altstadt', 'Georgsmarienwerder', 'Gievenbeck', 'Mecklenbeck', 'Kinderhaus', 'Mauritz', 'Roxel', 'Wolbeck', 'Coerde', 'Sprakel'],
  },
];

export const CITY_ADJECTIVES: Record<string, string> = {
  berlin: 'Berliner',
  hamburg: 'Hamburger',
  muenchen: 'Münchner',
  koeln: 'Kölner',
  frankfurt: 'Frankfurter',
  stuttgart: 'Stuttgarter',
  duesseldorf: 'Düsseldorfer',
  leipzig: 'Leipziger',
  dortmund: 'Dortmunder',
  essen: 'Essener',
  bremen: 'Bremer',
  dresden: 'Dresdner',
  hannover: 'Hannoveraner',
  nuernberg: 'Nürnberger',
  duisburg: 'Duisburger',
  bochum: 'Bochumer',
  wuppertal: 'Wuppertaler',
  bielefeld: 'Bielefelder',
  bonn: 'Bonner',
  muenster: 'Münsteraner',
};

export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export function getCityAdjective(slug: string): string {
  return CITY_ADJECTIVES[slug] || '';
}

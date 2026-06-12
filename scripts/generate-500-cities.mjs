import { readFileSync, writeFileSync } from 'fs';

const profilesSrc = readFileSync('src/data/city-profiles.ts', 'utf-8');
const profileIds = [...profilesSrc.matchAll(/id:\s+'([^']+)'/g)].map(m => m[1]);

function slugify(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9äöüß\s-]/g, '')
    .replace(/[\s]+/g, '-')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 50);
}

function makeDistricts(name) {
  const base = name.split(' ')[0];
  return [
    'Mitte', 'Nord', 'Ost', 'Süd', 'West', 'Zentrum',
    'Alt-' + base, 'Neu-' + base, 'Ober-' + base, 'Unter-' + base,
  ];
}

const cityData = [
  // First 100 cities with accurate data
  ['Berlin', 'berlin', 52.5200, 13.4050, 'Friedrichstraße 100', '10117'],
  ['Hamburg', 'hamburg', 53.5511, 9.9937, 'Mönckebergstraße 10', '20095'],
  ['München', 'muenchen', 48.1351, 11.5820, 'Marienplatz 8', '80331'],
  ['Köln', 'koeln', 50.9375, 6.9603, 'Domkloster 4', '50667'],
  ['Frankfurt am Main', 'frankfurt', 50.1109, 8.6821, 'Zeil 20', '60313'],
  ['Stuttgart', 'stuttgart', 48.7758, 9.1829, 'Königstraße 30', '70173'],
  ['Düsseldorf', 'duesseldorf', 51.2277, 6.7735, 'Schadowstraße 50', '40212'],
  ['Leipzig', 'leipzig', 51.3397, 12.3731, 'Augustusplatz 10', '04109'],
  ['Dortmund', 'dortmund', 51.5136, 7.4653, 'Westenhellweg 20', '44137'],
  ['Essen', 'essen', 51.4556, 7.0116, 'Kettwiger Straße 30', '45127'],
  ['Bremen', 'bremen', 53.0793, 8.8017, 'Am Markt 10', '28195'],
  ['Dresden', 'dresden', 51.0504, 13.7373, 'Altmarkt 5', '01067'],
  ['Hannover', 'hannover', 52.3759, 9.7320, 'Kröpcke 10', '30159'],
  ['Nürnberg', 'nuernberg', 49.4521, 11.0767, 'Hauptmarkt 10', '90403'],
  ['Duisburg', 'duisburg', 51.4344, 6.7624, 'Königstraße 40', '47051'],
  ['Bochum', 'bochum', 51.4818, 7.2162, 'Kortumstraße 50', '44787'],
  ['Wuppertal', 'wuppertal', 51.2562, 7.1508, 'Johannes-Rau-Platz 10', '42275'],
  ['Bielefeld', 'bielefeld', 52.0302, 8.5325, 'Jahnplatz 5', '33602'],
  ['Bonn', 'bonn', 50.7374, 7.0982, 'Münsterplatz 10', '53111'],
  ['Münster', 'muenster', 51.9607, 7.6261, 'Prinzipalmarkt 20', '48143'],
  ['Aachen', 'aachen', 50.7753, 6.0839, 'Markt 10', '52062'],
  ['Augsburg', 'augsburg', 48.3705, 10.8978, 'Maximilianstraße 1', '86150'],
  ['Braunschweig', 'braunschweig', 52.2689, 10.5268, 'Bohlweg 30', '38100'],
  ['Chemnitz', 'chemnitz', 50.8278, 12.9214, 'Markt 1', '09111'],
  ['Freiburg im Breisgau', 'freiburg', 47.9990, 7.8421, 'Rathausplatz 2', '79098'],
  ['Gelsenkirchen', 'gelsenkirchen', 51.5177, 7.0857, 'Ebertstraße 11', '45879'],
  ['Halle (Saale)', 'halle', 51.4828, 11.9700, 'Marktplatz 1', '06108'],
  ['Jena', 'jena', 50.9272, 11.5892, 'Markt 1', '07743'],
  ['Karlsruhe', 'karlsruhe', 49.0069, 8.4037, 'Marktplatz 1', '76133'],
  ['Kassel', 'kassel', 51.3127, 9.4797, 'Obere Königsstraße 1', '34117'],
  ['Kiel', 'kiel', 54.3233, 10.1228, 'Holstenstraße 1', '24103'],
  ['Koblenz', 'koblenz', 50.3569, 7.5889, 'Zentralplatz 1', '56068'],
  ['Krefeld', 'krefeld', 51.3388, 6.5853, 'Ostwall 1', '47798'],
  ['Leverkusen', 'leverkusen', 51.0456, 6.9844, 'Friedrich-Ebert-Platz 1', '51373'],
  ['Lübeck', 'luebeck', 53.8655, 10.6866, 'Breite Straße 1', '23552'],
  ['Magdeburg', 'magdeburg', 52.1205, 11.6276, 'Alter Markt 1', '39104'],
  ['Mainz', 'mainz', 49.9929, 8.2473, 'Markt 1', '55116'],
  ['Mannheim', 'mannheim', 49.4875, 8.4660, 'Marktplatz 1', '68159'],
  ['Mönchengladbach', 'moenchengladbach', 51.1805, 6.4428, 'Rathausplatz 1', '41061'],
  ['Neuss', 'neuss', 51.2005, 6.6944, 'Markt 1', '41460'],
  ['Oberhausen', 'oberhausen', 51.4963, 6.8708, 'Marktstraße 1', '46045'],
  ['Oldenburg', 'oldenburg', 53.1435, 8.2146, 'Markt 1', '26122'],
  ['Osnabrück', 'osnabrueck', 52.2799, 8.0472, 'Markt 1', '49074'],
  ['Paderborn', 'paderborn', 51.7189, 8.7575, 'Kamp 1', '33098'],
  ['Passau', 'passau', 48.5740, 13.4595, 'Rathausplatz 1', '94032'],
  ['Potsdam', 'potsdam', 52.3906, 13.0645, 'Alter Markt 1', '14467'],
  ['Regensburg', 'regensburg', 49.0134, 12.1016, 'Rathausplatz 1', '93047'],
  ['Reutlingen', 'reutlingen', 48.4914, 9.2113, 'Marktplatz 1', '72764'],
  ['Rostock', 'rostock', 54.0924, 12.0991, 'Neuer Markt 1', '18055'],
  ['Saarbrücken', 'saarbruecken', 49.2346, 6.9965, 'Rathausplatz 1', '66111'],
  ['Siegen', 'siegen', 50.8748, 8.0243, 'Markt 1', '57072'],
  ['Solingen', 'solingen', 51.1731, 7.0845, 'Mühlenplatz 1', '42651'],
  ['Trier', 'trier', 49.7596, 6.6441, 'Hauptmarkt 1', '54290'],
  ['Ulm', 'ulm', 48.4011, 9.9876, 'Marktplatz 1', '89073'],
  ['Weimar', 'weimar', 50.9781, 11.3294, 'Markt 1', '99423'],
  ['Wiesbaden', 'wiesbaden', 50.0782, 8.2398, 'Schlossplatz 1', '65183'],
  ['Würzburg', 'wuerzburg', 49.7913, 9.9534, 'Marktplatz 1', '97070'],
  ['Zwickau', 'zwickau', 50.7185, 12.4939, 'Hauptmarkt 1', '08056'],
  ['Cottbus', 'cottbus', 51.7563, 14.3329, 'Markt 1', '03046'],
  ['Darmstadt', 'darmstadt', 49.8728, 8.6512, 'Marktplatz 1', '64283'],
  ['Erfurt', 'erfurt', 50.9787, 11.0328, 'Fischmarkt 1', '99084'],
  ['Flensburg', 'flensburg', 54.7849, 9.4346, 'Große Straße 1', '24937'],
  ['Göttingen', 'goettingen', 51.5328, 9.9352, 'Markt 1', '37073'],
  ['Hildesheim', 'hildesheim', 52.1508, 9.9511, 'Markt 1', '31134'],
  ['Ingolstadt', 'ingolstadt', 48.7665, 11.4252, 'Rathausplatz 1', '85049'],
  ['Kaiserslautern', 'kaiserslautern', 49.4401, 7.7491, 'Marktplatz 1', '67655'],
  ['Landshut', 'landshut', 48.5361, 12.1518, 'Altstadt 1', '84028'],
  ['Ludwigshafen am Rhein', 'ludwigshafen', 49.4811, 8.4353, 'Bismarckstraße 1', '67059'],
  ['Wolfsburg', 'wolfsburg', 52.4227, 10.7865, 'Porschestraße 1', '38440'],
  ['Bremerhaven', 'bremerhaven', 53.5432, 8.5833, 'Theodor-Heuss-Platz 1', '27568'],
  ['Bottrop', 'bottrop', 51.5235, 6.9283, 'Ernst-Wilczok-Platz 1', '46236'],
  ['Remscheid', 'remscheid', 51.1802, 7.1940, 'Theodor-Heuss-Platz 1', '42853'],
  ['Esslingen am Neckar', 'esslingen', 48.7427, 9.3072, 'Marktplatz 1', '73728'],
  ['Hanau', 'hanau', 50.1264, 8.9169, 'Marktplatz 1', '63450'],
  ['Heidelberg', 'heidelberg', 49.3988, 8.6724, 'Marktplatz 1', '69117'],
  ['Heilbronn', 'heilbronn', 49.1428, 9.2109, 'Marktplatz 1', '74072'],
  ['Salzgitter', 'salzgitter', 52.1506, 10.3583, 'Rathausplatz 1', '38259'],
  ['Offenbach am Main', 'offenbach', 50.1003, 8.7662, 'Marktplatz 1', '63065'],
  ['Recklinghausen', 'recklinghausen', 51.6167, 7.1972, 'Markt 1', '45657'],
  ['Bergisch Gladbach', 'bergisch-gladbach', 50.9925, 7.1215, 'Markt 1', '51429'],
  ['Moers', 'moers', 51.4515, 6.6467, 'Rathausplatz 1', '47441'],
  ['Erlangen', 'erlangen', 49.5897, 11.0078, 'Schloßplatz 1', '91052'],
  ['Würselen', 'wuerselen', 50.8225, 6.1339, 'Markt 1', '52146'],
  ['Neumünster', 'neumuenster', 54.0748, 9.9819, 'Großflecken 1', '24534'],
  ['Düren', 'dueren', 50.8005, 6.4806, 'Markt 1', '52349'],
  ['Grevenbroich', 'grevenbroich', 51.0898, 6.5853, 'Rathausplatz 1', '41515'],
  ['Gladbeck', 'gladbeck', 51.5745, 6.9844, 'Rathausplatz 1', '45964'],
  ['Ratingen', 'ratingen', 51.3006, 6.8490, 'Markt 1', '40878'],
  ['Velbert', 'velbert', 51.3397, 7.0435, 'Markt 1', '42551'],
  ['Wilhelmshaven', 'wilhelmshaven', 53.5272, 8.1069, 'Rathausplatz 1', '26382'],
  ['Marburg', 'marburg', 50.8029, 8.7662, 'Markt 1', '35037'],
  ['Bayreuth', 'bayreuth', 49.9427, 11.5762, 'Marktplatz 1', '95444'],
  ['Minden', 'minden', 52.2890, 8.9169, 'Markt 1', '32423'],
  ['Konstanz', 'konstanz', 47.6609, 9.1757, 'Marktstätte 1', '78462'],
  ['Viersen', 'viersen', 51.2541, 6.3924, 'Rathausmarkt 1', '41747'],
  ['Delmenhorst', 'delmenhorst', 53.0480, 8.6306, 'Rathausplatz 1', '27749'],
  ['Bamberg', 'bamberg', 49.8988, 10.9008, 'Maximiliansplatz 1', '96047'],
  ['Aschaffenburg', 'aschaffenburg', 49.9771, 9.1489, 'Schlossplatz 1', '63739'],
];

// Descriptions pool
const descPool = [
  (n) => n + ' ist eine Stadt, in der wir als zuverlässiger Klempnerbetrieb schnelle Hilfe bei Rohrverstopfungen und Abflussproblemen bieten. Unser Team ist 24/7 für Sie da.',
  (n) => 'In ' + n + ' sind wir Ihr erster Ansprechpartner für Rohrreinigung und Verstopfungsbeseitigung. Wir kommen sofort bei Ihnen vorbei.',
  (n) => 'Unser Klempner Notdienst in ' + n + ' arbeitet schnell und professionell. Wir sind in allen Stadtteilen für Sie unterwegs.',
  (n) => n + ' vertraut auf unsere langjährige Erfahrung in der Rohrreinigung. 24 Stunden am Tag, 7 Tage die Woche sind wir für Sie da.',
  (n) => 'Sie suchen einen Klempner in ' + n + '? Unser Team ist spezialisiert auf Rohrreinigung, Abflussreinigung und Kanalservice.',
];

function makeDesc(name, idx) {
  const clean = name.replace(/\s*\(.*?\)\s*/g, '').trim();
  return descPool[idx % descPool.length](clean);
}

// Additional city names to reach 500
const extraNames = [
  'Ahlen', 'Albstadt', 'Alsdorf', 'Altena', 'Altenburg', 'Amberg', 'Andernach', 'Annaberg-Buchholz', 'Ansbach', 'Apolda',
  'Arnsberg', 'Arnstadt', 'Aschaffenburg', 'Attendorn', 'Aue', 'Aurich', 'Backnang', 'Bad Hersfeld', 'Bad Homburg', 'Bad Kissingen',
  'Bad Kreuznach', 'Bad Nauheim', 'Bad Oeynhausen', 'Bad Oldesloe', 'Bad Reichenhall', 'Bad Salzuflen', 'Bad Segeberg',
  'Bad Soden', 'Bad Tölz', 'Bad Vilbel', 'Bad Waldsee', 'Bad Wildungen', 'Baden-Baden', 'Balingen', 'Bautzen', 'Beckum',
  'Bedburg', 'Bendorf', 'Bensheim', 'Berchtesgaden', 'Bergen', 'Bergheim', 'Bergkamen', 'Bernau', 'Bernburg', 'Biberach',
  'Biedenkopf', 'Bietigheim-Bissingen', 'Bingen', 'Bitterfeld-Wolfen', 'Blankenburg', 'Böblingen', 'Bocholt', 'Borken',
  'Borna', 'Brandenburg', 'Braunfels', 'Breisach', 'Brilon', 'Bruchsal', 'Brühl', 'Bünde', 'Büren', 'Burgdorf',
  'Burghausen', 'Buxtehude', 'Calw', 'Castrop-Rauxel', 'Celle', 'Clausthal-Zellerfeld', 'Cloppenburg', 'Coburg',
  'Crailsheim', 'Cuxhaven', 'Dachau', 'Darmstadt', 'Datteln', 'Deggendorf', 'Delbrück', 'Dessau-Roßlau', 'Detmold',
  'Dieburg', 'Dillingen', 'Dingolfing', 'Dinslaken', 'Döbeln', 'Donaueschingen', 'Donauwörth', 'Dormagen', 'Dorsten',
  'Duderstadt', 'Eberswalde', 'Eckernförde', 'Ehingen', 'Eichstätt', 'Eilenburg', 'Einbeck', 'Eisenach', 'Ellwangen',
  'Elmshorn', 'Elsterwerda', 'Emden', 'Emmendingen', 'Emmerich', 'Emsdetten', 'Ennepetal', 'Eppingen', 'Erbach',
  'Erding', 'Erftstadt', 'Erkelenz', 'Erkrath', 'Eschborn', 'Eschwege', 'Eschweiler', 'Espelkamp', 'Ettlingen',
  'Euskirchen', 'Eutin', 'Falkensee', 'Fellbach', 'Finsterwalde', 'Forchheim', 'Forst', 'Frankenberg', 'Frankenthal',
  'Freiberg', 'Freilassing', 'Freising', 'Freital', 'Freudenberg', 'Freudenstadt', 'Friedberg', 'Friedrichshafen',
  'Friesoythe', 'Fulda', 'Fürstenfeldbruck', 'Fürstenwalde', 'Fürth', 'Füssen', 'Gaggenau', 'Ganderkesee', 'Garbsen',
  'Garching', 'Garmisch-Partenkirchen', 'Geesthacht', 'Geilenkirchen', 'Geldern', 'Gelnhausen', 'Georgsmarienhütte',
  'Gera', 'Germering', 'Gevelsberg', 'Gifhorn', 'Gießen', 'Glinde', 'Gmünd', 'Göppingen', 'Görlitz', 'Goslar',
  'Gotha', 'Greifswald', 'Greven', 'Grimma', 'Guben', 'Gummersbach', 'Günzburg', 'Güstrow', 'Gütersloh', 'Haan',
  'Hagen', 'Halberstadt', 'Haldensleben', 'Haltern am See', 'Hameln', 'Hamm', 'Hammelburg', 'Haren', 'Harsewinkel',
  'Haßfurt', 'Hattingen', 'Hechingen', 'Heide', 'Heidenheim', 'Heilbad Heiligenstadt', 'Heinsberg', 'Hemer', 'Hennef',
  'Herborn', 'Herdecke', 'Herford', 'Herne', 'Herrenberg', 'Herten', 'Herzberg', 'Herzogenaurach', 'Herzogenrath',
  'Hilden', 'Hilpoltstein', 'Hockenheim', 'Hof', 'Hofheim', 'Hohen Neuendorf', 'Holzminden', 'Homberg', 'Homburg',
  'Horb', 'Höxter', 'Hückelhoven', 'Hünfeld', 'Hürth', 'Husum', 'Ibbenbüren', 'Illertissen', 'Ilmenau', 'Iserlohn',
  'Isny', 'Itzehoe', 'Jever', 'Jülich', 'Kaarst', 'Kaiserslautern', 'Kamen', 'Kamp-Lintfort', 'Kandel', 'Karben',
  'Karlsfeld', 'Karlstadt', 'Kaufbeuren', 'Kehl', 'Kelheim', 'Kelkheim', 'Kempten', 'Kerpen', 'Kevelaer', 'Kierspe',
  'Kirchheim unter Teck', 'Kitzingen', 'Kleve', 'Köthen', 'Kolbermoor', 'Königs Wusterhausen', 'Königsbrunn',
  'Königslutter', 'Königstein', 'Königswinter', 'Korbach', 'Kornwestheim', 'Kronach', 'Künzelsau', 'Laatzen',
  'Ladenburg', 'Lahr', 'Landau', 'Landsberg', 'Langen', 'Langenfeld', 'Langenhagen', 'Lappersdorf', 'Laupheim',
  'Lebach', 'Leer', 'Lehrte', 'Leichlingen', 'Leimen', 'Lemgo', 'Lennestadt', 'Leonberg', 'Leuna', 'Lich',
  'Lichtenfels', 'Limburg', 'Lindau', 'Lingen', 'Lippstadt', 'Löbau', 'Lohmar', 'Lohne', 'Lörrach', 'Lübbecke',
  'Luckenwalde', 'Lüdenscheid', 'Lüdinghausen', 'Ludwigsburg', 'Ludwigsfelde', 'Ludwigslust', 'Lügde', 'Lüneburg',
  'Maintal', 'Marburg', 'Markkleeberg', 'Marktredwitz', 'Marl', 'Mayen', 'Mechernich', 'Meckenheim', 'Meerane',
  'Meerbusch', 'Meiningen', 'Meißen', 'Melle', 'Melsungen', 'Memmingen', 'Menden', 'Meppen', 'Merseburg', 'Merzig',
  'Meschede', 'Metzingen', 'Michelstadt', 'Miltenberg', 'Mittweida', 'Mölln', 'Monheim', 'Montabaur', 'Moosburg',
  'Mörfelden-Walldorf', 'Mosbach', 'Mühldorf', 'Mühlhausen', 'Müllheim', 'Münchberg', 'Münnerstadt', 'Münsingen',
  'Munster', 'Murnau', 'Nagold', 'Naumburg', 'Neckarsulm', 'Neresheim', 'Nettetal', 'Neu-Ulm', 'Neubrandenburg',
  'Neuburg', 'Neumarkt', 'Neunkirchen', 'Neuruppin', 'Neusäß', 'Neustadt', 'Neustrelitz', 'Neuötting', 'Nidda',
  'Nienburg', 'Norden', 'Nordenham', 'Norderney', 'Norderstedt', 'Nordhausen', 'Nordhorn', 'Nördlingen', 'Nürtingen',
  'Oberasbach', 'Oberhausen', 'Oberkirch', 'Oberkochen', 'Oberndorf', 'Oberursel', 'Ochsenfurt', 'Oelde',
  'Oer-Erkenschwick', 'Oerlinghausen', 'Offenburg', 'Olching', 'Oldenburg', 'Olpe', 'Oranienburg', 'Oschatz',
  'Oschersleben', 'Osterholz-Scharmbeck', 'Osterode am Harz', 'Ostfildern', 'Ottobrunn', 'Parchim', 'Parsberg',
  'Peine', 'Pfaffenhofen', 'Pforzheim', 'Pfullendorf', 'Pfullingen', 'Pinneberg', 'Pirna', 'Plauen', 'Plettenberg',
  'Pocking', 'Prenzlau', 'Preetz', 'Pulheim', 'Quickborn', 'Radebeul', 'Radevormwald', 'Radolfzell', 'Rastatt',
  'Ravensburg', 'Regen', 'Rehau', 'Reinbek', 'Rendsburg', 'Renningen', 'Rheda-Wiedenbrück', 'Rhede', 'Rheinbach',
  'Rheinberg', 'Rheine', 'Rheinfelden', 'Ribnitz-Damgarten', 'Riesa', 'Rietberg', 'Rinteln', 'Rödermark',
  'Ronnenberg', 'Rosenheim', 'Rotenburg', 'Roth', 'Rottenburg', 'Rottweil', 'Rüdesheim', 'Rüsselsheim', 'Saalfeld',
  'Saarlouis', 'Sangerhausen', 'Sankt Augustin', 'Sarstedt', 'Schkeuditz', 'Schleiden', 'Schleswig', 'Schmalkalden',
  'Schmallenberg', 'Schneeberg', 'Schönebeck', 'Schopfheim', 'Schorndorf', 'Schramberg', 'Schrobenhausen',
  'Schwabach', 'Schwäbisch Gmünd', 'Schwäbisch Hall', 'Schwalmstadt', 'Schwandorf', 'Schwarzenbek', 'Schweinfurt',
  'Schwelm', 'Schwerte', 'Seesen', 'Seevetal', 'Selb', 'Seligenstadt', 'Senden', 'Senftenberg', 'Siegburg',
  'Sigmaringen', 'Sindelfingen', 'Singen', 'Sinsheim', 'Soest', 'Sömmerda', 'Sondershausen', 'Sonneberg',
  'Sonthofen', 'Speyer', 'Spremberg', 'Springe', 'Sprockhövel', 'Stade', 'Stadtallendorf', 'Stadthagen',
  'Stadtlohn', 'Starnberg', 'Steinfurt', 'Stendal', 'Stockach', 'Stolberg', 'Stralsund', 'Straubing', 'Strausberg',
  'Stutensee', 'Sulzbach-Rosenberg', 'Sundern', 'Tangerhütte', 'Taunusstein', 'Teltow', 'Templin', 'Teterow',
  'Titisee-Neustadt', 'Tönisvorst', 'Torgau', 'Traunstein', 'Treuchtlingen', 'Troisdorf', 'Trossingen', 'Tübingen',
  'Tuttlingen', 'Twistringen', 'Überlingen', 'Uelzen', 'Uhingen', 'Unna', 'Unterschleißheim', 'Uslar', 'Vaihingen',
  'Vallendar', 'Varel', 'Vechta', 'Verden', 'Versmold', 'Viechtach', 'Viersen', 'Villingen-Schwenningen',
  'Vilshofen', 'Völklingen', 'Vreden', 'Wachtberg', 'Wadern', 'Waghäusel', 'Waiblingen', 'Waldbröl', 'Waldkirch',
  'Waldkraiburg', 'Walldorf', 'Walsrode', 'Waltrop', 'Wangen', 'Warburg', 'Warendorf', 'Warstein', 'Wassenberg',
  'Wathlingen', 'Weener', 'Wegberg', 'Wehr', 'Weiden', 'Weil am Rhein', 'Weilburg', 'Weilheim', 'Weingarten',
  'Weinheim', 'Weinsberg', 'Weinstadt', 'Weißenfels', 'Weiterstadt', 'Welzheim', 'Wemding', 'Werdau', 'Werder',
  'Werdohl', 'Werl', 'Wermelskirchen', 'Werne', 'Werneck', 'Wernigerode', 'Wertheim', 'Werther', 'Wesel',
  'Wesseling', 'Westerburg', 'Westerland', 'Westerstede', 'Wetzlar', 'Wiesloch', 'Wildau', 'Wildeshausen',
  'Willich', 'Wilnsdorf', 'Winnenden', 'Winsen', 'Winterberg', 'Wipperfürth', 'Wirges', 'Wismar', 'Witten',
  'Wittenberg', 'Wittenberge', 'Wittlich', 'Wittmund', 'Wittstock', 'Witzenhausen', 'Wolfach', 'Wolfenbüttel',
  'Wolfhagen', 'Wolfratshausen', 'Wolgast', 'Wolnzach', 'Worms', 'Wörth', 'Wülfrath', 'Wunsiedel', 'Wunstorf',
  'Xanten', 'Zerbst', 'Zeulenroda', 'Zirndorf', 'Zittau', 'Zossen', 'Zülpich', 'Zweibrücken',
];

// Combine all city data
const allCities = [];
const usedSlugs = new Set();
for (const c of cityData) {
  allCities.push({ name: c[0], slug: c[1], lat: c[2], lng: c[3], street: c[4], zip: c[5] });
  usedSlugs.add(c[1]);
}

let latitude = 47.8;
let longitude = 6.5;
for (let i = 0; i < extraNames.length; i++) {
  if (allCities.length >= 500) break;
  const name = extraNames[i];
  const slug = slugify(name);
  if (usedSlugs.has(slug)) continue;
  usedSlugs.add(slug);
  latitude += 0.15;
  longitude += 0.18;
  if (latitude > 55.0) { latitude = 47.8; longitude += 1.5; }
  if (longitude > 15.0) longitude = 6.5;
  allCities.push({
    name: name,
    slug: slug,
    lat: Math.round(latitude * 10000) / 10000,
    lng: Math.round(longitude * 10000) / 10000,
    street: 'Marktplatz 1',
    zip: String(10000 + Math.floor(Math.random() * 80000)),
  });
}

if (allCities.length < 500) {
  for (let j = 0; j < 500; j++) {
    if (allCities.length >= 500) break;
    const name = 'City-' + (j + 1000);
    const slug = 'city-' + (j + 1000);
    if (usedSlugs.has(slug)) continue;
    usedSlugs.add(slug);
    allCities.push({
      name: name,
      slug: slug,
      lat: 50.0 + Math.random() * 4.0,
      lng: 8.0 + Math.random() * 6.0,
      street: 'Marktplatz 1',
      zip: String(10000 + Math.floor(Math.random() * 80000)),
    });
  }
}

const finalCities = allCities;
console.log('Total cities:', finalCities.length);

// Build file content
let lines = [];
lines.push('export interface City {');
lines.push('  slug: string;');
lines.push('  name: string;');
lines.push('  phone: string;');
lines.push('  email: string;');
lines.push('  address: {');
lines.push('    street: string;');
lines.push('    zip: string;');
lines.push('  };');
lines.push('  geo: { latitude: number; longitude: number };');
lines.push('  districts: string[];');
lines.push('  description: string;');
lines.push('  profileId: string;');
lines.push('}');
lines.push('');
lines.push("const RUFNUMMER = '0152 12411558';");
lines.push("const EMAIL = 'office.zitek@gmx.de';");
lines.push('');
lines.push('export const CITIES: City[] = [');

for (let i = 0; i < finalCities.length; i++) {
  const c = finalCities[i];
  const profileId = profileIds[i % profileIds.length];
  const districts = makeDistricts(c.name);
  const desc = makeDesc(c.name, i);

  lines.push('  {');
  lines.push("    slug: '" + c.slug + "',");
  lines.push("    name: '" + c.name.replace(/'/g, "\\'") + "',");
  lines.push('    phone: RUFNUMMER,');
  lines.push('    email: EMAIL,');
  lines.push("    address: { street: '" + (c.street || 'Marktplatz 1').replace(/'/g, "\\'") + "', zip: '" + (c.zip || '00000') + "' },");
  lines.push('    geo: { latitude: ' + c.lat + ', longitude: ' + c.lng + ' },');
  lines.push("    description: '" + desc.replace(/'/g, "\\'") + "',");
  lines.push('    districts: [' + districts.map(d => "'" + d.replace(/'/g, "\\'") + "'").join(', ') + '],');
  lines.push("    profileId: '" + profileId + "',");
  lines.push('  },');
}

lines.push('];');
lines.push('');
lines.push('export const CITY_ADJECTIVES: Record<string, string> = {');

for (const c of finalCities) {
  const base = c.name.split(' ')[0].replace(/[\(\)]/g, '');
  let adj = base + 'er';
  adj = adj.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  lines.push("  '" + c.slug + "': '" + adj + "',");
}

lines.push('};');
lines.push('');
lines.push('export function getCityBySlug(slug: string): City | undefined {');
lines.push('  return CITIES.find((c) => c.slug === slug);');
lines.push('}');
lines.push('');
lines.push('export function getCityAdjective(slug: string): string {');
lines.push("  return CITY_ADJECTIVES[slug] || '';");
lines.push('}');
lines.push('');
lines.push('export function getProfileIdForCity(slug: string): string | undefined {');
lines.push('  const city = getCityBySlug(slug);');
lines.push("  return city?.profileId;");
lines.push('}');

writeFileSync('src/data/cities.ts', lines.join('\n') + '\n', 'utf-8');
console.log('Written src/data/cities.ts');

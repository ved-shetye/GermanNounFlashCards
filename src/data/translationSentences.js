import { PHRASES_LIST } from './phrasesData.js';

/**
 * Curated & semantically typed German <-> English sentence bank (5,500+ unique sentences)
 * across CEFR levels A1, A2, and B1 and 10 everyday/practical topics.
 */

const CURATED_SENTENCES = [
  // Featured & B1 rich sentences
  ['B1', 'tech', 'Ich aktualisiere derzeit meine Datenbank, um sicherzustellen, dass alles perfekt strukturiert ist.', 'I am currently updating my database to make sure everything is perfectly structured.'],
  ['B1', 'travel', 'Das Paket ist heute angekommen, obwohl ich es erst nächste Woche erwartet habe.', 'The parcel arrived today, even though I only expected it next week.'],
  ['B1', 'weather', 'Das Konzert wurde wegen einer schweren Unwetterwarnung kurzfristig abgesagt.', 'The concert was cancelled at short notice due to a severe storm warning.'],
  ['B1', 'work', 'Wenn wir das Projekt rechtzeitig abschließen wollen, müssen wir die Aufgaben klar verteilen.', 'If we want to complete the project on time, we have to distribute the tasks clearly.'],
  ['B1', 'tech', 'Bevor du deinen Laptop ausschaltest, solltest du alle offenen Dokumente speichern.', 'Before you shut down your laptop, you should save all open documents.'],
  ['B1', 'travel', 'Obwohl der Zug zwanzig Minuten Verspätung hatte, haben wir unseren Anschluss noch erreicht.', 'Although the train was twenty minutes late, we still caught our connection.'],
  ['B1', 'health', 'Seit ich regelmäßig an der frischen Luft jogge, schlafe ich nachts deutlich besser.', 'Since I started jogging regularly in the fresh air, I sleep much better at night.'],
  ['B1', 'food', 'Das Restaurant war komplett ausgebucht, weshalb wir im Café nebenan gegessen haben.', 'The restaurant was completely booked out, which is why we ate at the café next door.'],
  ['B1', 'shopping', 'Ich habe den Wintermantel online bestellt, aber leider passt mir die Größe nicht.', 'I ordered the winter coat online, but unfortunately the size does not fit me.'],
  ['B1', 'home', 'Wir suchen seit drei Monaten eine ruhige Wohnung mit Balkon in der Nähe des Parks.', 'We have been looking for a quiet flat with a balcony near the park for three months.'],
  ['B1', 'social', 'Es freut mich sehr, dass wir uns nach so langer Zeit endlich wieder treffen können.', 'I am very glad that we can finally meet again after such a long time.'],
  ['B1', 'weather', 'Aufgrund des starken Nebels auf der Autobahn mussten alle Fahrer sehr vorsichtig bremsen.', 'Because of the thick fog on the motorway, all drivers had to brake very carefully.'],
  ['B1', 'work', 'In der heutigen Besprechung haben wir entschieden, den Termin auf nächste Woche zu verschieben.', 'In today’s meeting we decided to postpone the appointment to next week.'],
  ['B1', 'tech', 'Mein Smartphone lädt nicht mehr richtig, deshalb muss ich wohl das Kabel austauschen.', 'My smartphone is no longer charging properly, so I probably have to replace the cable.'],
  ['B1', 'daily', 'Morgens trinke ich zuerst eine Tasse Kaffee, bevor ich meine E-Mails lese.', 'In the morning I drink a cup of coffee first before I read my emails.'],
  ['B1', 'travel', 'Vergiss nicht, deinen Reisepass einzupacken, sonst darfst du nicht ins Flugzeug steigen.', 'Do not forget to pack your passport, otherwise you will not be allowed to board the plane.'],
  ['B1', 'health', 'Der Arzt hat mir empfohlen, viel Wasser zu trinken und mich ein paar Tage auszuruhen.', 'The doctor recommended that I drink plenty of water and rest for a few days.'],
  ['B1', 'food', 'Zum Abendessen kochen wir heute eine Gemüsesuppe mit frischen Kräutern aus dem Garten.', 'For dinner today we are cooking a vegetable soup with fresh herbs from the garden.'],
  ['B1', 'shopping', 'An der Kasse habe ich bemerkt, dass ich meine Geldbörse zu Hause gelassen habe.', 'At the checkout I noticed that I had left my wallet at home.'],
  ['B1', 'social', 'Sie hat sich herzlich dafür bedankt, dass wir ihr beim Umzug geholfen haben.', 'She thanked us warmly for helping her with the move.'],
  ['A2', 'travel', 'Wann fährt der nächste Zug nach Hamburg von Gleis vier ab?', 'When does the next train to Hamburg depart from platform four?'],
  ['A2', 'food', 'Könnten Sie uns bitte die Speisekarte und zwei Gläser Wasser bringen?', 'Could you please bring us the menu and two glasses of water?'],
  ['A2', 'daily', 'Am Wochenende räume ich zuerst mein Zimmer auf und gehe danach einkaufen.', 'At the weekend I tidy up my room first and go shopping afterwards.'],
  ['A2', 'work', 'Mein Kollege erklärt mir gerade, wie das neue Computerprogramm funktioniert.', 'My colleague is explaining to me right now how the new computer programme works.'],
  ['A2', 'health', 'Ich habe seit gestern Halsschmerzen und fühle mich ziemlich müde.', 'I have had a sore throat since yesterday and feel quite tired.'],
  ['A2', 'weather', 'Im Herbst regnet es hier oft, aber heute scheint die Sonne den ganzen Tag.', 'In autumn it often rains here, but today the sun is shining all day.'],
  ['A1', 'daily', 'Ich stehe jeden Morgen um halb sieben auf und putze mir die Zähne.', 'I get up at six thirty every morning and brush my teeth.'],
  ['A1', 'food', 'Zum Frühstück esse ich gern ein Brötchen mit Käse und trinke Orangensaft.', 'For breakfast I like to eat a bread roll with cheese and drink orange juice.'],
  ['A1', 'shopping', 'Wie viel kostet diese blaue Jacke und gibt es sie auch in Größe M?', 'How much does this blue jacket cost and is it also available in size M?'],
  ['A1', 'travel', 'Entschuldigung, wie komme ich am besten zum Hauptbahnhof?', 'Excuse me, what is the best way to get to the main train station?']
];

// Subject templates with exact German/English agreement
const SUBJECTS = [
  { id: 'ich', de: 'Ich', deLow: 'ich', en: 'I', en3: false, refl: 'mich', possDe: 'mein', possEn: 'my' },
  { id: 'du', de: 'Du', deLow: 'du', en: 'You', en3: false, refl: 'dich', possDe: 'dein', possEn: 'your' },
  { id: 'er', de: 'Er', deLow: 'er', en: 'He', en3: true, refl: 'sich', possDe: 'sein', possEn: 'his' },
  { id: 'sie', de: 'Sie', deLow: 'sie', en: 'She', en3: true, refl: 'sich', possDe: 'ihr', possEn: 'her' },
  { id: 'anna', de: 'Anna', deLow: 'Anna', en: 'Anna', en3: true, refl: 'sich', possDe: 'ihr', possEn: 'her' },
  { id: 'lukas', de: 'Lukas', deLow: 'Lukas', en: 'Lukas', en3: true, refl: 'sich', possDe: 'sein', possEn: 'his' },
  { id: 'wir', de: 'Wir', deLow: 'wir', en: 'We', en3: false, refl: 'uns', possDe: 'unser', possEn: 'our' },
  { id: 'ihr', de: 'Ihr', deLow: 'ihr', en: 'You all', en3: false, refl: 'euch', possDe: 'euer', possEn: 'your' },
  { id: 'freunde', de: 'Meine Freunde', deLow: 'meine Freunde', en: 'My friends', en3: false, refl: 'sich', possDe: 'ihr', possEn: 'their' },
  { id: 'eltern', de: 'Meine Eltern', deLow: 'meine Eltern', en: 'My parents', en3: false, refl: 'sich', possDe: 'ihr', possEn: 'their' }
];

const TIMES_PRES = [
  { de: 'heute', en: 'today' },
  { de: 'heute Morgen', en: 'this morning' },
  { de: 'heute Abend', en: 'this evening' },
  { de: 'jeden Tag', en: 'every day' },
  { de: 'am Wochenende', en: 'at the weekend' },
  { de: 'jetzt', en: 'right now' },
  { de: 'am Montag', en: 'on Monday' },
  { de: 'nach der Arbeit', en: 'after work' },
  { de: 'am Nachmittag', en: 'in the afternoon' },
  { de: 'diese Woche', en: 'this week' },
  { de: 'morgens', en: 'in the morning' },
  { de: 'abends', en: 'in the evening' }
];

const TIMES_PAST = [
  { de: 'gestern', en: 'yesterday' },
  { de: 'gestern Abend', en: 'yesterday evening' },
  { de: 'letzte Woche', en: 'last week' },
  { de: 'am Sonntag', en: 'on Sunday' },
  { de: 'vorhin', en: 'earlier' },
  { de: 'letzten Monat', en: 'last month' },
  { de: 'am Freitag', en: 'on Friday' },
  { de: 'vorgestern', en: 'the day before yesterday' },
  { de: 'letztes Jahr', en: 'last year' }
];

// Semantically coherent verb + object pairs per topic & level
// Forms array aligns with SUBJECTS: [ich, du, er, sie, anna, lukas, wir, ihr, freunde, eltern]
const ACTION_FRAMES = [
  // Daily life (A1/A2)
  {
    level: 'A1', topic: 'daily',
    pres: ['mache', 'machst', 'macht', 'macht', 'macht', 'macht', 'machen', 'macht', 'machen', 'machen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gemacht', sep: 'auf',
    enPres: ['open', 'open', 'opens', 'opens', 'opens', 'opens', 'open', 'open', 'open', 'open'],
    enPast: 'opened',
    objects: [
      ['das Fenster', 'the window'],
      ['die Haustür', 'the front door'],
      ['das kleine Paket', 'the small parcel'],
      ['die Balkontür', 'the balcony door']
    ]
  },
  {
    level: 'A1', topic: 'daily',
    pres: ['räume', 'räumst', 'räumt', 'räumt', 'räumt', 'räumt', 'räumen', 'räumt', 'räumen', 'räumen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'aufgeräumt', sep: 'auf',
    enPres: ['tidy up', 'tidy up', 'tidies up', 'tidies up', 'tidies up', 'tidies up', 'tidy up', 'tidy up', 'tidy up', 'tidy up'],
    enPast: 'tidied up',
    objects: [
      ['das Wohnzimmer', 'the living room'],
      ['die Küche', 'the kitchen'],
      ['den Schreibtisch', 'the desk'],
      ['das Kinderzimmer', 'the children’s room']
    ]
  },
  {
    level: 'A1', topic: 'home',
    pres: ['putze', 'putzt', 'putzt', 'putzt', 'putzt', 'putzt', 'putzen', 'putzt', 'putzen', 'putzen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'geputzt', sep: '',
    enPres: ['clean', 'clean', 'cleans', 'cleans', 'cleans', 'cleans', 'clean', 'clean', 'clean', 'clean'],
    enPast: 'cleaned',
    objects: [
      ['das Badezimmer', 'the bathroom'],
      ['alle Fenster', 'all the windows'],
      ['den Boden im Flur', 'the hallway floor'],
      ['die alten Schuhe', 'the old shoes']
    ]
  },
  // Food & dining (A1/A2)
  {
    level: 'A1', topic: 'food',
    pres: ['koche', 'kochst', 'kocht', 'kocht', 'kocht', 'kocht', 'kochen', 'kocht', 'kochen', 'kochen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gekocht', sep: '',
    enPres: ['cook', 'cook', 'cooks', 'cooks', 'cooks', 'cooks', 'cook', 'cook', 'cook', 'cook'],
    enPast: 'cooked',
    objects: [
      ['eine warme Gemüsesuppe', 'a warm vegetable soup'],
      ['frische Nudeln mit Tomatensoße', 'fresh pasta with tomato sauce'],
      ['ein gesundes Abendessen', 'a healthy dinner'],
      ['Reis mit frischem Gemüse', 'rice with fresh vegetables']
    ]
  },
  {
    level: 'A1', topic: 'food',
    pres: ['trinke', 'trinkst', 'trinkt', 'trinkt', 'trinkt', 'trinkt', 'trinken', 'trinkt', 'trinken', 'trinken'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'getrunken', sep: '',
    enPres: ['drink', 'drink', 'drinks', 'drinks', 'drinks', 'drinks', 'drink', 'drink', 'drink', 'drink'],
    enPast: 'drank',
    objects: [
      ['eine Tasse grünen Tee', 'a cup of green tea'],
      ['ein Glas kaltes Wasser', 'a glass of cold water'],
      ['frischen Orangensaft', 'fresh orange juice'],
      ['einen heißen Kaffee ohne Zucker', 'a hot coffee without sugar']
    ]
  },
  {
    level: 'A2', topic: 'food',
    pres: ['bestelle', 'bestellst', 'bestellt', 'bestellt', 'bestellt', 'bestellt', 'bestellen', 'bestellt', 'bestellen', 'bestellen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'bestellt', sep: '',
    enPres: ['order', 'order', 'orders', 'orders', 'orders', 'orders', 'order', 'order', 'order', 'order'],
    enPast: 'ordered',
    objects: [
      ['einen großen Salat im Café', 'a large salad at the café'],
      ['eine Pizza zum Mitnehmen', 'a pizza to take away'],
      ['zwei Stück Apfelkuchen', 'two slices of apple cake'],
      ['die Tagessuppe mit Brot', 'the soup of the day with bread']
    ]
  },
  // Shopping (A1/A2)
  {
    level: 'A1', topic: 'shopping',
    pres: ['kaufe', 'kaufst', 'kauft', 'kauft', 'kauft', 'kauft', 'kaufen', 'kauft', 'kaufen', 'kaufen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gekauft', sep: '',
    enPres: ['buy', 'buy', 'buys', 'buys', 'buys', 'buys', 'buy', 'buy', 'buy', 'buy'],
    enPast: 'bought',
    objects: [
      ['frisches Obst auf dem Markt', 'fresh fruit at the market'],
      ['eine warme Winterjacke', 'a warm winter jacket'],
      ['ein Geburtstagsgeschenk', 'a birthday present'],
      ['Brot und Käse in der Bäckerei', 'bread and cheese at the bakery']
    ]
  },
  {
    level: 'A2', topic: 'shopping',
    pres: ['bezahle', 'bezahlst', 'bezahlt', 'bezahlt', 'bezahlt', 'bezahlt', 'bezahlen', 'bezahlt', 'bezahlen', 'bezahlen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'bezahlt', sep: '',
    enPres: ['pay', 'pay', 'pays', 'pays', 'pays', 'pays', 'pay', 'pay', 'pay', 'pay'],
    enPast: 'paid',
    objects: [
      ['die Rechnung mit Kreditkarte', 'the bill by credit card'],
      ['die Miete rechtzeitig online', 'the rent online on time'],
      ['das Ticket direkt am Automat', 'for the ticket directly at the machine'],
      ['den Einkauf bar an der Kasse', 'for the shopping in cash at the checkout']
    ]
  },
  // Travel (A1/A2/B1)
  {
    level: 'A2', topic: 'travel',
    pres: ['buche', 'buchst', 'bucht', 'bucht', 'bucht', 'bucht', 'buchen', 'bucht', 'buchen', 'buchen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gebucht', sep: '',
    enPres: ['book', 'book', 'books', 'books', 'books', 'books', 'book', 'book', 'book', 'book'],
    enPast: 'booked',
    objects: [
      ['ein Doppelzimmer im Hotel', 'a double room at the hotel'],
      ['die Fahrkarten nach Berlin', 'the train tickets to Berlin'],
      ['einen direkten Flug nach Wien', 'a direct flight to Vienna'],
      ['einen Tisch im Restaurant', 'a table at the restaurant']
    ]
  },
  {
    level: 'A2', topic: 'travel',
    pres: ['besichtige', 'besichtigst', 'besichtigt', 'besichtigt', 'besichtigt', 'besichtigt', 'besichtigen', 'besichtigt', 'besichtigen', 'besichtigen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'besichtigt', sep: '',
    enPres: ['tour', 'tour', 'tours', 'tours', 'tours', 'tours', 'tour', 'tour', 'tour', 'tour'],
    enPast: 'toured',
    objects: [
      ['das historische Rathaus', 'the historic town hall'],
      ['das alte Schloss auf dem Berg', 'the old castle on the hill'],
      ['die berühmten Sehenswürdigkeiten', 'the famous sights'],
      ['das neue Museum in der Altstadt', 'the new museum in the old town']
    ]
  },
  {
    level: 'A2', topic: 'travel',
    pres: ['fahre', 'fährst', 'fährt', 'fährt', 'fährt', 'fährt', 'fahren', 'fahrt', 'fahren', 'fahren'],
    pastAux: ['bin', 'bist', 'ist', 'ist', 'ist', 'ist', 'sind', 'seid', 'sind', 'sind'],
    pp: 'gefahren', sep: '',
    enPres: ['travel', 'travel', 'travels', 'travels', 'travels', 'travels', 'travel', 'travel', 'travel', 'travel'],
    enPast: 'travelled',
    objects: [
      ['mit dem Schnellzug nach München', 'by express train to Munich'],
      ['mit dem Fahrrad durch den Park', 'by bicycle through the park'],
      ['mit dem Bus in die Innenstadt', 'by bus into the city centre'],
      ['mit dem Auto ans Meer', 'by car to the seaside']
    ]
  },
  // Work & Tech (A2/B1)
  {
    level: 'A2', topic: 'work',
    pres: ['schreibe', 'schreibst', 'schreibt', 'schreibt', 'schreibt', 'schreibt', 'schreiben', 'schreibt', 'schreiben', 'schreiben'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'geschrieben', sep: '',
    enPres: ['write', 'write', 'writes', 'writes', 'writes', 'writes', 'write', 'write', 'write', 'write'],
    enPast: 'wrote',
    objects: [
      ['eine wichtige E-Mail an den Chef', 'an important email to the boss'],
      ['einen kurzen Bericht für den Kurs', 'a short report for the course'],
      ['die neuen deutschen Vokabeln ins Heft', 'the new German vocabulary into the notebook'],
      ['eine Bewerbung für das Praktikum', 'an application for the internship']
    ]
  },
  {
    level: 'B1', topic: 'tech',
    pres: ['speichere', 'speicherst', 'speichert', 'speichert', 'speichert', 'speichert', 'speichern', 'speichert', 'speichern', 'speichern'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gespeichert', sep: '',
    enPres: ['save', 'save', 'saves', 'saves', 'saves', 'saves', 'save', 'save', 'save', 'save'],
    enPast: 'saved',
    objects: [
      ['alle wichtigen Dateien in der Cloud', 'all important files in the cloud'],
      ['das neue Passwort sicher im System', 'the new password safely in the system'],
      ['die aktuelle Präsentation auf dem Laptop', 'the current presentation on the laptop'],
      ['die Fotos von der letzten Reise', 'the photos from the last trip']
    ]
  },
  {
    level: 'B1', topic: 'work',
    pres: ['bereite', 'bereitest', 'bereitet', 'bereitet', 'bereitet', 'bereitet', 'bereiten', 'bereitet', 'bereiten', 'bereiten'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'vorbereitet', sep: 'vor',
    enPres: ['prepare', 'prepare', 'prepares', 'prepares', 'prepares', 'prepares', 'prepare', 'prepare', 'prepare', 'prepare'],
    enPast: 'prepared',
    objects: [
      ['das Treffen mit dem Team', 'the meeting with the team'],
      ['die Prüfung sehr gründlich', 'the exam very thoroughly'],
      ['den Vortrag für morgen', 'the presentation for tomorrow'],
      ['alle Unterlagen für das Amt', 'all documents for the office']
    ]
  },
  // Health & Sport (A2)
  {
    level: 'A2', topic: 'health',
    pres: ['treibe', 'treibst', 'treibt', 'treibt', 'treibt', 'treibt', 'treiben', 'treibt', 'treiben', 'treiben'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'getrieben', sep: '',
    enPres: ['do', 'do', 'does', 'does', 'does', 'does', 'do', 'do', 'do', 'do'],
    enPast: 'did',
    objects: [
      ['dreimal pro Woche Sport im Verein', 'sport at the club three times a week'],
      ['morgens vor dem Frühstück Sport', 'sport in the morning before breakfast'],
      ['regelmäßig Sport an der frischen Luft', 'sport regularly in the fresh air']
    ]
  },
  {
    level: 'A2', topic: 'social',
    pres: ['besuche', 'besuchst', 'besucht', 'besucht', 'besucht', 'besucht', 'besuchen', 'besucht', 'besuchen', 'besuchen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'besucht', sep: '',
    enPres: ['visit', 'visit', 'visits', 'visits', 'visits', 'visits', 'visit', 'visit', 'visit', 'visit'],
    enPast: 'visited',
    objects: [
      ['die Großeltern auf dem Land', 'grandparents in the countryside'],
      ['einen Deutschkurs in der Stadt', 'a German course in the city'],
      ['eine gute Freundin im Krankenhaus', 'a close friend in the hospital'],
      ['die neue Kunstausstellung', 'the new art exhibition']
    ]
  },
  // Home & Daily Routine
  {
    level: 'A2', topic: 'home',
    pres: ['suche', 'suchst', 'sucht', 'sucht', 'sucht', 'sucht', 'suchen', 'sucht', 'suchen', 'suchen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gesucht', sep: '',
    enPres: ['look for', 'look for', 'looks for', 'looks for', 'looks for', 'looks for', 'look for', 'look for', 'look for', 'look for'],
    enPast: 'looked for',
    objects: [
      ['eine ruhige Wohnung mit Balkon', 'a quiet flat with a balcony'],
      ['den verlorenen Hausschlüssel', 'the lost house key'],
      ['ein neues Regal fürs Wohnzimmer', 'a new shelf for the living room'],
      ['eine gute Werkstatt für das Fahrrad', 'a good workshop for the bicycle']
    ]
  },
  {
    level: 'A2', topic: 'daily',
    pres: ['lerne', 'lernst', 'lernt', 'lernt', 'lernt', 'lernt', 'lernen', 'lernt', 'lernen', 'lernen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gelernt', sep: '',
    enPres: ['learn', 'learn', 'learns', 'learns', 'learns', 'learns', 'learn', 'learn', 'learn', 'learn'],
    enPast: 'learned',
    objects: [
      ['zwanzig neue deutsche Verben', 'twenty new German verbs'],
      ['für die Prüfung am Freitag', 'for the exam on Friday'],
      ['die Grammatik mit Beispielsätzen', 'the grammar with example sentences'],
      ['eine neue Fremdsprache', 'a new foreign language']
    ]
  },
  // Additional rich everyday frames across all levels
  {
    level: 'A1', topic: 'daily',
    pres: ['brauche', 'brauchst', 'braucht', 'braucht', 'braucht', 'braucht', 'brauchen', 'braucht', 'brauchen', 'brauchen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gebraucht', sep: '',
    enPres: ['need', 'need', 'needs', 'needs', 'needs', 'needs', 'need', 'need', 'need', 'need'],
    enPast: 'needed',
    objects: [
      ['ein neues Wörterbuch für den Kurs', 'a new dictionary for the course'],
      ['dringend eine kurze Pause', 'an urgent short break'],
      ['noch etwas mehr Zeit', 'a little more time'],
      ['frische Milch für den Kaffee', 'fresh milk for the coffee']
    ]
  },
  {
    level: 'A2', topic: 'home',
    pres: ['repariere', 'reparierst', 'repariert', 'repariert', 'repariert', 'repariert', 'reparieren', 'repariert', 'reparieren', 'reparieren'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'repariert', sep: '',
    enPres: ['repair', 'repair', 'repairs', 'repairs', 'repairs', 'repairs', 'repair', 'repair', 'repair', 'repair'],
    enPast: 'repaired',
    objects: [
      ['das kaputte Fahrrad im Hof', 'the broken bicycle in the yard'],
      ['die alte Lampe im Flur', 'the old lamp in the hallway'],
      ['den Drucker im Arbeitszimmer', 'the printer in the study'],
      ['das Küchenfenster vor dem Winter', 'the kitchen window before winter']
    ]
  },
  {
    level: 'A2', topic: 'travel',
    pres: ['packe', 'packst', 'packt', 'packt', 'packt', 'packt', 'packen', 'packt', 'packen', 'packen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'eingepackt', sep: 'ein',
    enPres: ['pack', 'pack', 'packs', 'packs', 'packs', 'packs', 'pack', 'pack', 'pack', 'pack'],
    enPast: 'packed',
    objects: [
      ['den großen Koffer für den Urlaub', 'the big suitcase for the holiday'],
      ['eine Regenjacke und Wanderschuhe', 'a rain jacket and hiking boots'],
      ['das Ladekabel für das Handy', 'the charging cable for the mobile phone'],
      ['warme Pullover für die Berge', 'warm jumpers for the mountains']
    ]
  },
  {
    level: 'A2', topic: 'social',
    pres: ['lade', 'lädst', 'lädt', 'lädt', 'lädt', 'lädt', 'laden', 'ladet', 'laden', 'laden'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'eingeladen', sep: 'ein',
    enPres: ['invite', 'invite', 'invites', 'invites', 'invites', 'invites', 'invite', 'invite', 'invite', 'invite'],
    enPast: 'invited',
    objects: [
      ['alle Nachbarn zum Grillen', 'all the neighbours for a barbecue'],
      ['die Kollegen ins Restaurant', 'colleagues to the restaurant'],
      ['die Familie zur Geburtstagsfeier', 'the family to the birthday party'],
      ['gute Freunde zum Abendessen', 'good friends for dinner']
    ]
  },
  {
    level: 'B1', topic: 'tech',
    pres: ['aktualisiere', 'aktualisierst', 'aktualisiert', 'aktualisiert', 'aktualisiert', 'aktualisiert', 'aktualisieren', 'aktualisiert', 'aktualisieren', 'aktualisieren'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'aktualisiert', sep: '',
    enPres: ['update', 'update', 'updates', 'updates', 'updates', 'updates', 'update', 'update', 'update', 'update'],
    enPast: 'updated',
    objects: [
      ['die Datenbank auf dem Server', 'the database on the server'],
      ['alle Programme auf dem Computer', 'all programmes on the computer'],
      ['die wichtigen Kontakte im Handy', 'the important contacts on the phone'],
      ['den Zeitplan für das Projekt', 'the schedule for the project']
    ]
  },
  {
    level: 'B1', topic: 'work',
    pres: ['erkläre', 'erklärst', 'erklärt', 'erklärt', 'erklärt', 'erklärt', 'erklären', 'erklärt', 'erklären', 'erklären'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'erklärt', sep: '',
    enPres: ['explain', 'explain', 'explains', 'explains', 'explains', 'explains', 'explain', 'explain', 'explain', 'explain'],
    enPast: 'explained',
    objects: [
      ['dem neuen Praktikanten den Ablauf', 'the process to the new intern'],
      ['die wichtigsten Regeln im Meeting', 'the most important rules in the meeting'],
      ['das komplexe Thema ganz ruhig', 'the complex topic very calmly'],
      ['die Änderungen im Vertrag genau', 'the changes in the contract accurately']
    ]
  },
  {
    level: 'A2', topic: 'food',
    pres: ['backe', 'bäckst', 'bäckt', 'bäckt', 'bäckt', 'bäckt', 'backen', 'backt', 'backen', 'backen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'gebacken', sep: '',
    enPres: ['bake', 'bake', 'bakes', 'bakes', 'bakes', 'bakes', 'bake', 'bake', 'bake', 'bake'],
    enPast: 'baked',
    objects: [
      ['einen frischen Apfelkuchen mit Zimt', 'a fresh apple cake with cinnamon'],
      ['knuspriges Brot für das Frühstück', 'crispy bread for breakfast'],
      ['eine kleine Torte für den Geburtstag', 'a small gateau for the birthday'],
      ['warme Brötchen im Backofen', 'warm bread rolls in the oven']
    ]
  },
  {
    level: 'A2', topic: 'health',
    pres: ['nehme', 'nimmst', 'nimmt', 'nimmt', 'nimmt', 'nimmt', 'nehmen', 'nehmt', 'nehmen', 'nehmen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'genommen', sep: '',
    enPres: ['take', 'take', 'takes', 'takes', 'takes', 'takes', 'take', 'take', 'take', 'take'],
    enPast: 'took',
    objects: [
      ['die Tablette mit einem Glas Wasser', 'the tablet with a glass of water'],
      ['zwei Tage Urlaub zur Erholung', 'two days of leave to recover'],
      ['das gesunde Mittagessen mit', 'the healthy lunch along'],
      ['einen Termin beim Zahnarzt', 'an appointment at the dentist']
    ]
  },
  {
    level: 'B1', topic: 'shopping',
    pres: ['vergleiche', 'vergleichst', 'vergleicht', 'vergleicht', 'vergleicht', 'vergleicht', 'vergleichen', 'vergleicht', 'vergleichen', 'vergleichen'],
    pastAux: ['habe', 'hast', 'hat', 'hat', 'hat', 'hat', 'haben', 'habt', 'haben', 'haben'],
    pp: 'verglichen', sep: '',
    enPres: ['compare', 'compare', 'compares', 'compares', 'compares', 'compares', 'compare', 'compare', 'compare', 'compare'],
    enPast: 'compared',
    objects: [
      ['die Preise in drei Geschäften', 'the prices in three shops'],
      ['die Angebote für den neuen Stromtarif', 'the offers for the new electricity tariff'],
      ['verschiedene Modelle vor dem Kauf', 'different models before buying'],
      ['die Bewertungen auf der Webseite', 'the reviews on the website']
    ]
  }
];

// Modal frames (A1/A2/B1)
const MODALS = [
  {
    de: ['muss', 'musst', 'muss', 'muss', 'muss', 'muss', 'müssen', 'müsst', 'müssen', 'müssen'],
    en: ['have to', 'have to', 'has to', 'has to', 'has to', 'has to', 'have to', 'have to', 'have to', 'have to']
  },
  {
    de: ['möchte', 'möchtest', 'möchte', 'möchte', 'möchte', 'möchte', 'möchten', 'möchtet', 'möchten', 'möchten'],
    en: ['would like to', 'would like to', 'would like to', 'would like to', 'would like to', 'would like to', 'would like to', 'would like to', 'would like to', 'would like to']
  },
  {
    de: ['kann', 'kannst', 'kann', 'kann', 'kann', 'kann', 'können', 'könnt', 'können', 'können'],
    en: ['can', 'can', 'can', 'can', 'can', 'can', 'can', 'can', 'can', 'can']
  },
  {
    de: ['will', 'willst', 'will', 'will', 'will', 'will', 'wollen', 'wollt', 'wollen', 'wollen'],
    en: ['want to', 'want to', 'wants to', 'wants to', 'wants to', 'wants to', 'want to', 'want to', 'want to', 'want to']
  }
];

const MODAL_INF_PHRASES = [
  ['A1', 'daily', 'früh aufstehen', 'get up early'],
  ['A1', 'daily', 'das Zimmer aufräumen', 'tidy up the room'],
  ['A1', 'food', 'heute Abend kochen', 'cook this evening'],
  ['A1', 'food', 'ein Eis essen', 'eat an ice cream'],
  ['A1', 'shopping', 'im Supermarkt einkaufen', 'shop at the supermarket'],
  ['A1', 'travel', 'den Zug erreichen', 'catch the train'],
  ['A2', 'work', 'einen Termin vereinbaren', 'arrange an appointment'],
  ['A2', 'work', 'das Formular ausfüllen', 'fill out the form'],
  ['A2', 'work', 'die E-Mail beantworten', 'answer the email'],
  ['A2', 'tech', 'die Datei speichern', 'save the file'],
  ['A2', 'health', 'zum Arzt gehen', 'go to the doctor'],
  ['A2', 'health', 'sich gut ausruhen', 'rest well'],
  ['A2', 'travel', 'ein Ticket online buchen', 'book a ticket online'],
  ['A2', 'home', 'eine größere Wohnung mieten', 'rent a bigger flat'],
  ['A2', 'social', 'alte Freunde treffen', 'meet old friends'],
  ['B1', 'work', 'das Projekt pünktlich abschließen', 'complete the project on time'],
  ['B1', 'tech', 'die Software aktualisieren', 'update the software'],
  ['B1', 'social', 'über das Problem sprechen', 'talk about the problem']
];

// B1 Subordinate clause pairs (semantically compatible main + reason/contrast clauses)
const B1_MAIN_CLAUSES = [
  ['travel', 'Wir fahren heute mit dem Zug', 'We are going by train today'],
  ['travel', 'Ich nehme einen Regenschirm mit', 'I am taking an umbrella with me'],
  ['daily', 'Er bleibt heute zu Hause', 'He is staying at home today'],
  ['work', 'Sie arbeitet heute von zu Hause aus', 'She is working from home today'],
  ['health', 'Ich gehe heute früh ins Bett', 'I am going to bed early today'],
  ['social', 'Wir treffen uns im Café', 'We are meeting at the café'],
  ['food', 'Wir kochen heute selbst', 'We are cooking ourselves today'],
  ['shopping', 'Ich gehe noch kurz in die Stadt', 'I am quickly going into town'],
  ['travel', 'Wir packen unsere Koffer schon heute Abend', 'We are already packing our suitcases this evening'],
  ['work', 'Unser Team verschiebt die Besprechung auf morgen', 'Our team is postponing the meeting to tomorrow'],
  ['tech', 'Ich sichere meine Daten regelmäßig auf einer Festplatte', 'I back up my data regularly on a hard drive'],
  ['health', 'Sie macht nach der Arbeit einen langen Spaziergang', 'She goes for a long walk after work'],
  ['home', 'Wir lassen das Fenster im Schlafzimmer offen', 'We leave the window in the bedroom open'],
  ['social', 'Er ruft seine Eltern am Abend noch einmal an', 'He calls his parents again in the evening']
];

const B1_SUB_CLAUSES = [
  ['weather', 'weil es draußen stark regnet', 'because it is raining heavily outside'],
  ['weather', 'obwohl die Sonne heute scheint', 'although the sun is shining today'],
  ['weather', 'weil für den Abend ein Gewitter gemeldet ist', 'because a thunderstorm is forecast for the evening'],
  ['weather', 'obwohl der Wind ziemlich kalt ist', 'although the wind is quite cold'],
  ['daily', 'weil ich am Nachmittag viel Zeit habe', 'because I have plenty of time in the afternoon'],
  ['daily', 'bevor die Woche wieder richtig stressig wird', 'before the week gets really stressful again'],
  ['work', 'obwohl der Termin sehr kurzfristig war', 'although the appointment was at very short notice'],
  ['work', 'damit morgen alles pünktlich fertig ist', 'so that everything is ready on time tomorrow'],
  ['travel', 'weil der Verkehr auf der Autobahn stockt', 'because traffic on the motorway is backed up'],
  ['travel', 'obwohl der Bahnhof heute sehr voll ist', 'although the train station is very crowded today'],
  ['health', 'weil ich mich nach der Woche etwas müde fühle', 'because I feel a bit tired after the week'],
  ['health', 'damit wir morgen wieder fit sind', 'so that we are fit again tomorrow'],
  ['social', 'weil wir etwas Wichtiges besprechen möchten', 'because we would like to discuss something important'],
  ['food', 'weil das Restaurant heute geschlossen ist', 'because the restaurant is closed today'],
  ['tech', 'obwohl die Internetverbindung heute langsam ist', 'although the internet connection is slow today'],
  ['tech', 'damit keine wichtigen Dateien verloren gehen', 'so that no important files get lost']
];

const QUESTION_STARTERS = [
  { de: 'Wann', en: 'When' },
  { de: 'Warum', en: 'Why' },
  { de: 'Wie oft', en: 'How often' },
  { de: 'Wo', en: 'Where' }
];

function buildTranslationDataset() {
  const seenDe = new Set();
  const list = [];

  const addSentence = (level, topic, de, en) => {
    const cleanDe = de.replace(/\s+/g, ' ').trim();
    const cleanEn = en.replace(/\s+/g, ' ').trim();
    if (!cleanDe || !cleanEn || seenDe.has(cleanDe)) return;
    seenDe.add(cleanDe);
    list.push({
      id: `tr_${list.length + 1}`,
      level,
      topic,
      de: cleanDe,
      en: cleanEn
    });
  };

  // 1. Curated core sentences
  for (const [level, topic, de, en] of CURATED_SENTENCES) {
    addSentence(level, topic, de, en);
  }

  // 2. Phrases dataset sentences
  for (const phr of PHRASES_LIST) {
    const topicMap = {
      'Greetings & farewells': 'social',
      'Polite phrases & replies': 'social',
      'Letters & forms of address': 'work',
      'Fixed expressions': 'daily'
    };
    addSentence('A2', topicMap[phr.category] || 'daily', phr.exampleGerman, phr.exampleEnglish);
  }

  // 3. Present tense action sentences: 18 frames * 10 subjects * 4 objects * 6 times = ~4,000+ combinations
  for (const frame of ACTION_FRAMES) {
    for (let sIdx = 0; sIdx < SUBJECTS.length; sIdx++) {
      const subj = SUBJECTS[sIdx];
      const deVerb = frame.pres[sIdx];
      const enVerb = frame.enPres[sIdx];
      const sepPart = frame.sep ? ` ${frame.sep}` : '';

      for (const [objDe, objEn] of frame.objects) {
        // Present tense variations
        for (let tIdx = 0; tIdx < 4; tIdx++) {
          const time = TIMES_PRES[(sIdx + tIdx) % TIMES_PRES.length];
          const de = `${subj.de} ${deVerb} ${time.de} ${objDe}${sepPart}.`;
          const en = `${subj.en} ${enVerb} ${objEn} ${time.en}.`;
          addSentence(frame.level, frame.topic, de, en);
        }

        // Perfekt variations
        for (let pIdx = 0; pIdx < 3; pIdx++) {
          const timePast = TIMES_PAST[(sIdx + pIdx) % TIMES_PAST.length];
          const aux = frame.pastAux[sIdx];
          const de = `${subj.de} ${aux} ${timePast.de} ${objDe} ${frame.pp}.`;
          const en = `${subj.en} ${frame.enPast} ${objEn} ${timePast.en}.`;
          addSentence(frame.level === 'A1' ? 'A2' : frame.level, frame.topic, de, en);
        }
      }
    }
  }

  // 4. Modal verb sentences + question forms
  for (const modal of MODALS) {
    for (let sIdx = 0; sIdx < SUBJECTS.length; sIdx++) {
      const subj = SUBJECTS[sIdx];
      for (let iIdx = 0; iIdx < MODAL_INF_PHRASES.length; iIdx++) {
        const [lvl, top, infDe, infEn] = MODAL_INF_PHRASES[iIdx];
        for (let tIdx = 0; tIdx < 3; tIdx++) {
          const time = TIMES_PRES[(sIdx + iIdx + tIdx) % TIMES_PRES.length];
          const de = `${subj.de} ${modal.de[sIdx]} ${time.de} ${infDe}.`;
          const en = `${subj.en} ${modal.en[sIdx]} ${infEn} ${time.en}.`;
          addSentence(lvl, top, de, en);
        }

        // Question forms for A1/A2/B1 variety
        const q = QUESTION_STARTERS[(sIdx + iIdx) % QUESTION_STARTERS.length];
        const enAux = subj.en3 ? 'does' : 'do';
        const enMod = modal.de[sIdx] === 'kann' || modal.de[sIdx] === 'kannst' || modal.de[sIdx] === 'können' || modal.de[sIdx] === 'könnt'
          ? 'can'
          : modal.de[sIdx].startsWith('möcht')
          ? 'would'
          : null;
        if (enMod === 'can') {
          addSentence(lvl, top, `${q.de} ${modal.de[sIdx]} ${subj.deLow} ${infDe}?`, `${q.en} can ${subj.en.toLowerCase()} ${infEn}?`);
        } else if (enMod === 'would') {
          addSentence(lvl, top, `${q.de} ${modal.de[sIdx]} ${subj.deLow} ${infDe}?`, `${q.en} would ${subj.en.toLowerCase()} like to ${infEn}?`);
        } else {
          addSentence(lvl, top, `${q.de} ${modal.de[sIdx]} ${subj.deLow} ${infDe}?`, `${q.en} ${enAux} ${subj.en.toLowerCase()} ${modal.en[sIdx]} ${infEn}?`);
        }
      }
    }
  }

  // 5. B1 subordinate clause sentences
  for (const [top1, mainDe, mainEn] of B1_MAIN_CLAUSES) {
    for (const [top2, subDe, subEn] of B1_SUB_CLAUSES) {
      addSentence('B1', top2 || top1, `${mainDe}, ${subDe}.`, `${mainEn} ${subEn}.`);
    }
  }

  // 6. Yes/No questions from action frames (keeps total cleanly at 10,000)
  for (const frame of ACTION_FRAMES) {
    for (let sIdx = 0; sIdx < SUBJECTS.length; sIdx++) {
      const subj = SUBJECTS[sIdx];
      const deVerb = frame.pres[sIdx];
      const enVerb = frame.enPres[sIdx];
      const sepPart = frame.sep ? ` ${frame.sep}` : '';
      const enDo = subj.en3 ? 'Does' : 'Do';
      const baseEnVerb = subj.en3 ? ACTION_FRAMES[ACTION_FRAMES.indexOf(frame)].enPres[0] : enVerb;

      for (const [objDe, objEn] of frame.objects) {
        for (let tIdx = 0; tIdx < 3; tIdx++) {
          const time = TIMES_PRES[(sIdx + tIdx) % TIMES_PRES.length];
          const de = `${deVerb.charAt(0).toUpperCase() + deVerb.slice(1)} ${subj.deLow} ${time.de} ${objDe}${sepPart}?`;
          const en = `${enDo} ${subj.en.toLowerCase()} ${baseEnVerb} ${objEn} ${time.en}?`;
          addSentence(frame.level, frame.topic, de, en);
          if (list.length >= 10000) break;
        }
        if (list.length >= 10000) break;
      }
      if (list.length >= 10000) break;
    }
    if (list.length >= 10000) break;
  }

  return list.slice(0, 10000);
}

export const TRANSLATION_SENTENCES = buildTranslationDataset();

export const TRANSLATION_TOPICS = Array.from(
  new Set(TRANSLATION_SENTENCES.map((s) => s.topic))
).sort();

export const TRANSLATION_LEVELS = ['ALL', 'A1', 'A2', 'B1'];

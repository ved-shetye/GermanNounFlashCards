import { ALL_VERBS, REFLEXIVE_PRONOUNS, HABEN_PRAESENS, SEIN_PRAESENS } from './verbsData.js';

/**
 * Curated sentence contexts for every verb in ALL_VERBS.
 * Tuple: [subject, pronounKey, praesensAdv, praeteritumAdv, perfektAdv, rest, englishMeaningHint, optionalExtra]
 * optionalExtra: { punctuation?: string, reflPronounInText?: boolean, altAux?: string[] }
 */
const VERB_SENTENCE_CONTEXTS = {
  // Daily routine & household
  'abtrocknen': ['Ich', 'ich', 'jeden Abend', 'gestern Abend', 'gerade', 'die Teller', 'dry the plates'],
  'anbauen': ['Mein Opa', 'er/sie/es', 'im Garten', 'letztes Jahr', 'im Sommer', 'frische Tomaten', 'grow fresh tomatoes'],
  'anmachen': ['Du', 'du', 'am Abend', 'vorhin', 'schon', 'das Licht', 'switch on the light'],
  'anschalten': ['Er', 'er/sie/es', 'morgens', 'gestern', 'sofort', 'den Computer', 'switch on the computer'],
  'aufmachen': ['Wir', 'wir', 'im Sommer oft', 'gestern Morgen', 'gerade', 'das Fenster', 'open the window'],
  'aufräumen': ['Ihr', 'ihr', 'am Samstag', 'gestern', 'heute Morgen', 'euer Zimmer', 'tidy up your room'],
  'aufwachen': ['Ich', 'ich', 'werktags', 'gestern', 'heute', 'um sieben Uhr', 'wake up at seven'],
  'ausmachen': ['Sie', 'er/sie/es', 'vor dem Schlafen', 'gestern Nacht', 'schon', 'die Lampe', 'switch off the lamp'],
  'auspacken': ['Die Kinder', 'sie/Sie', 'gleich', 'gestern', 'am Abend', 'ihre Koffer', 'unpack their suitcases'],
  'sich ausruhen': ['Ich', 'ich', 'nach der Arbeit', 'gestern Nachmittag', 'am Sonntag', 'auf dem Sofa', 'rest on the sofa'],
  'ausschalten': ['Bitte', 'sie/Sie', 'jetzt', 'gestern', 'rechtzeitig', 'das Handy', 'switch off the phone'],
  'baden': ['Das Kind', 'er/sie/es', 'am Abend', 'gestern', 'vor dem Schlafen', 'im warmen Wasser', 'bathe in warm water'],
  'bauen': ['Die Arbeiter', 'sie/Sie', 'hier', 'damals', 'letztes Jahr', 'ein neues Haus', 'build a new house'],
  'sich beeilen': ['Wir', 'wir', 'morgens immer', 'gestern', 'heute', 'auf dem Weg zur Arbeit', 'hurry on the way to work'],
  'benutzen': ['Ich', 'ich', 'im Unterricht', 'gestern', 'bei der Arbeit', 'ein Wörterbuch', 'use a dictionary'],
  'bügeln': ['Meine Mutter', 'er/sie/es', 'am Sonntag', 'gestern', 'heute Morgen', 'die Hemden', 'iron the shirts'],
  'bürsten': ['Anna', 'er/sie/es', 'jeden Morgen', 'vorhin', 'gerade', 'ihre langen Haare', 'brush her hair'],
  'decken': ['Wir', 'wir', 'vor dem Essen', 'gestern Abend', 'schon', 'den Tisch', 'lay the table'],
  'sich duschen': ['Ich', 'ich', 'jeden Morgen', 'gestern Abend', 'nach dem Sport', 'kalt', 'take a cold shower'],
  'duschen': ['Er', 'er/sie/es', 'nach dem Training', 'gestern', 'heute Morgen', 'fünf Minuten', 'have a shower'],
  'einpacken': ['Du', 'du', 'jetzt', 'gestern', 'für die Reise', 'deine Kleidung', 'pack your clothes'],
  'füttern': ['Die Kinder', 'sie/Sie', 'am Morgen', 'gestern', 'gerade', 'den Hund', 'feed the dog'],
  'gebrauchen': ['Man', 'er/sie/es', 'in der Küche', 'früher', 'heute', 'dieses Messer oft', 'use this knife'],
  'sich hinlegen': ['Ich', 'ich', 'mittags kurz', 'gestern', 'nach dem Essen', 'aufs Bett', 'lie down on the bed'],
  'sich hinsetzen': ['Ihr', 'ihr', 'jetzt', 'vorhin', 'endlich', 'auf die Stühle', 'sit down on the chairs'],
  'holen': ['Lukas', 'er/sie/es', 'morgens', 'gestern', 'gerade', 'frische Brötchen', 'fetch fresh bread rolls'],
  'hängen (transitiv)': ['Ich', 'ich', 'jetzt', 'gestern', 'ins Wohnzimmer', 'das Bild an die Wand', 'hang the picture on the wall'],
  'kleben': ['Wir', 'wir', 'jetzt', 'gestern', 'in das Heft', 'das Foto', 'glue the photo'],
  'klingeln': ['Der Postbote', 'er/sie/es', 'jeden Tag', 'vorhin', 'zweimal', 'an der Tür', 'ring at the door'],
  'klopfen': ['Jemand', 'er/sie/es', 'gerade', 'gestern', 'dreimal', 'an die Tür', 'knock on the door'],
  'sich kämmen': ['Du', 'du', 'vor dem Spiegel', 'gestern Morgen', 'gerade', 'ordentlich', 'comb your hair'],
  'leben': ['Meine Großeltern', 'sie/Sie', 'seit Jahren', 'früher', 'lange', 'auf dem Land', 'live in the countryside'],
  'leeren': ['Er', 'er/sie/es', 'jeden Abend', 'gestern', 'gerade', 'den Mülleimer', 'empty the bin'],
  'legen': ['Ich', 'ich', 'jetzt', 'gestern', 'auf den Tisch', 'die Zeitung', 'lay the newspaper on the table'],
  'mieten': ['Wir', 'wir', 'ab Mai', 'letztes Jahr', 'in Berlin', 'eine kleine Wohnung', 'rent a small flat'],
  'mähen': ['Mein Vater', 'er/sie/es', 'am Samstag', 'gestern', 'gerade', 'den Rasen', 'mow the lawn'],
  'packen': ['Ihr', 'ihr', 'heute Abend', 'gestern', 'schon', 'eure Taschen', 'pack your bags'],
  'putzen': ['Wir', 'wir', 'am Wochenende', 'gestern', 'heute', 'das ganze Badezimmer', 'clean the bathroom'],
  'sich rasieren': ['Mein Bruder', 'er/sie/es', 'jeden Morgen', 'gestern', 'vor dem Treffen', 'gründlich', 'shave thoroughly'],
  'recyceln': ['Viele Familien', 'sie/Sie', 'regelmäßig', 'letztes Jahr', 'immer', 'Papier und Glas', 'recycle paper and glass'],
  'renovieren': ['Sie', 'sie/Sie', 'diesen Monat', 'im Herbst', 'letztes Jahr', 'das alte Haus', 'renovate the old house'],
  'reparieren': ['Der Mechaniker', 'er/sie/es', 'sofort', 'gestern', 'endlich', 'mein Fahrrad', 'repair my bicycle'],
  'sich schminken': ['Laura', 'er/sie/es', 'vor der Party', 'gestern Abend', 'im Bad', 'schnell', 'put on make-up'],
  'sich setzen': ['Wir', 'wir', 'jetzt', 'vorhin', 'in den Garten', 'an den Tisch', 'sit down at the table'],
  'spülen': ['Ich', 'ich', 'nach dem Kochen', 'gestern Abend', 'schon', 'die Töpfe', 'wash up the pots'],
  'Staub saugen': ['Du', 'du', 'am Samstag', 'gestern', 'heute Morgen', 'im Wohnzimmer', 'vacuum in the living room'],
  'stecken': ['Er', 'er/sie/es', 'schnell', 'gestern', 'in die Tasche', 'den Schlüssel', 'put the key in the pocket'],
  'stellen': ['Ich', 'ich', 'jetzt', 'gestern', 'auf den Tisch', 'die Vase', 'place the vase on the table'],
  'suchen': ['Wir', 'wir', 'überall', 'gestern lange', 'den ganzen Tag', 'nach dem Schlüssel', 'look for the key'],
  'trocknen': ['Die Wäsche', 'er/sie/es', 'in der Sonne', 'gestern schnell', 'draußen', 'sehr gut', 'dry in the sun', { altAux: ['ist', 'hat'] }],
  'verbrauchen': ['Dieses Auto', 'er/sie/es', 'im Winter', 'früher', 'auf der Reise', 'wenig Benzin', 'consume little petrol'],
  'vermieten': ['Herr Becker', 'er/sie/es', 'ab sofort', 'früher', 'an Studenten', 'ein Zimmer', 'rent out a room'],
  'verstecken': ['Der Hund', 'er/sie/es', 'oft', 'gestern', 'im Garten', 'seinen Knochen', 'hide his bone'],
  'wecken': ['Der Wecker', 'er/sie/es', 'mich jeden Tag', 'gestern', 'heute früh', 'um sechs Uhr', 'wake me up at six'],
  'wiederverwerten': ['Die Firma', 'er/sie/es', 'heute', 'letztes Jahr', 'erfolgreich', 'altes Plastik', 'recycle old plastic'],
  'wohnen': ['Ich', 'ich', 'seit zwei Jahren', 'früher', 'lange', 'in München', 'live in Munich'],
  'zumachen': ['Machst du / Du', 'du', 'bitte', 'gestern', 'leise', 'die Tür', 'close the door', { subjectOverride: 'Du' }],
  'öffnen': ['Der Laden', 'er/sie/es', 'um acht Uhr', 'gestern pünktlich', 'schon', 'seine Türen', 'open its doors'],

  // Food & cooking
  'frühstücken': ['Wir', 'wir', 'am Sonntag', 'gestern', 'heute zusammen', 'auf dem Balkon', 'have breakfast on the balcony'],
  'grillen': ['Ihr', 'ihr', 'im Sommer gern', 'letztes Wochenende', 'im Park', 'Würstchen und Gemüse', 'barbecue sausages and vegetables'],
  'kochen': ['Ich', 'ich', 'heute Abend', 'gestern', 'für meine Freunde', 'eine Suppe', 'cook a soup'],
  'probieren': ['Du', 'du', 'jetzt', 'gestern', 'im Restaurant', 'den Kuchen', 'try the cake'],
  'schmecken': ['Die Pizza', 'er/sie/es', 'heute', 'gestern', 'mir', 'wirklich fantastisch', 'taste fantastic'],
  'schälen': ['Er', 'er/sie/es', 'in der Küche', 'vorhin', 'für den Salat', 'die Kartoffeln', 'peel the potatoes'],

  // Communication & language
  'antworten': ['Der Schüler', 'er/sie/es', 'sofort', 'gestern', 'höflich', 'auf die Frage', 'answer the question'],
  'beantworten': ['Ich', 'ich', 'jetzt', 'gestern Abend', 'alle', 'deine Nachrichten', 'answer your messages'],
  'sich bedanken': ['Wir', 'wir', 'herzlich', 'gestern', 'bei den Gastgebern', 'für das Geschenk', 'thank for the gift'],
  'bedeuten': ['Dieses Wort', 'er/sie/es', 'im Deutschen', 'damals', 'für mich', 'etwas Besonderes', 'mean something special'],
  'begründen': ['Du', 'du', 'im Aufsatz', 'gestern', 'klar', 'deine Meinung', 'justify your opinion'],
  'berichten': ['Die Zeitung', 'er/sie/es', 'heute', 'gestern', 'ausführlich', 'über das Spiel', 'report about the match'],
  'bestätigen': ['Das Hotel', 'er/sie/es', 'sofort', 'gestern', 'per E-Mail', 'unsere Buchung', 'confirm our booking'],
  'buchstabieren': ['Ich', 'ich', 'am Telefon', 'vorhin', 'langsam', 'meinen Nachnamen', 'spell my surname'],
  'chatten': ['Die Jugendlichen', 'sie/Sie', 'abends oft', 'gestern lange', 'mit Freunden', 'im Internet', 'chat online'],
  'danken': ['Wir', 'wir', 'Ihnen', 'gestern', 'von Herzen', 'für die schnelle Hilfe', 'thank you for the help'],
  'diskutieren': ['Ihr', 'ihr', 'im Kurs', 'gestern', 'eine Stunde lang', 'über das Thema', 'discuss the topic'],
  'duzen': ['Die Kollegen', 'sie/Sie', 'sich im Büro', 'früher nicht', 'von Anfang an', 'alle', 'address each other as "du"'],
  'sich entschuldigen': ['Er', 'er/sie/es', 'sofort', 'gestern', 'bei seiner Schwester', 'für den Fehler', 'apologise for the mistake'],
  'erklären': ['Die Lehrerin', 'er/sie/es', 'uns heute', 'gestern', 'noch einmal', 'die Grammatik', 'explain the grammar'],
  'erzählen': ['Oma', 'er/sie/es', 'den Kindern', 'gestern Abend', 'oft', 'eine Geschichte', 'tell a story'],
  'flüstern': ['Du', 'du', 'im Kino', 'vorhin', 'leise', 'mir etwas ins Ohr', 'whisper in my ear'],
  'fragen': ['Ich', 'ich', 'jetzt', 'gestern', 'im Büro', 'nach dem Weg', 'ask for directions'],
  'gratulieren': ['Wir', 'wir', 'heute', 'gestern', 'herzlich', 'unserem Freund zum Examen', 'congratulate our friend'],
  'liefern': ['Der Fahrer', 'er/sie/es', 'morgen', 'gestern pünktlich', 'schon', 'das Paket', 'deliver the parcel'],
  'meinen': ['Was', 'er/sie/es', 'er eigentlich', 'er damals', 'er damit', 'mit diesem Satz', 'mean by this sentence', { customQuestion: true }],
  'plaudern': ['Die Nachbarn', 'sie/Sie', 'im Garten', 'gestern Abend', 'eine Stunde', 'miteinander', 'chat with each other'],
  'reden': ['Ihr', 'ihr', 'zu laut', 'gestern', 'lange', 'über den Film', 'talk about the film'],
  'sagen': ['Ich', 'ich', 'dir jetzt', 'gestern', 'schon oft', 'die Wahrheit', 'tell the truth'],
  'schicken': ['Du', 'du', 'mir heute', 'gestern', 'am Montag', 'eine Postkarte', 'send a postcard'],
  'schimpfen': ['Der Trainer', 'er/sie/es', 'oft', 'nach dem Spiel', 'laut', 'über die Fehler', 'grumble about mistakes'],
  'telefonieren': ['Meine Schwester', 'er/sie/es', 'jeden Abend', 'gestern', 'lange', 'mit ihrer Freundin', 'phone her friend'],
  'tippen': ['Ich', 'ich', 'am Laptop', 'gestern', 'schnell', 'einen kurzen Text', 'type a short text'],
  'vereinbaren': ['Wir', 'wir', 'heute', 'gestern', 'telefonisch', 'einen Termin', 'arrange an appointment'],
  'zeigen': ['Der Reiseführer', 'er/sie/es', 'den Gästen', 'gestern', 'in der Altstadt', 'das Rathaus', 'show the town hall'],
  'zustimmen': ['Ich', 'ich', 'dir', 'gestern', 'voll und ganz', 'bei diesem Plan', 'agree with this plan'],
  'übersetzen': ['Du', 'du', 'im Kurs', 'gestern', 'ohne Fehler', 'den Text ins Deutsche', 'translate the text'],

  // School, learning & work
  'ankreuzen': ['Ihr', 'ihr', 'auf dem Blatt', 'in der Prüfung', 'auf dem Formular', 'die richtige Antwort', 'tick the right answer'],
  'sich anmelden': ['Ich', 'ich', 'heute', 'gestern', 'online', 'für den Sprachkurs', 'register for the course'],
  'arbeiten': ['Mein Vater', 'er/sie/es', 'von Montag bis Freitag', 'gestern bis spät', 'acht Stunden', 'im Krankenhaus', 'work at the hospital'],
  'aufhören': ['Der Regen', 'er/sie/es', 'langsam', 'um fünf Uhr', 'endlich', 'zu fallen', 'stop raining'],
  'aufpassen': ['Wir', 'wir', 'im Straßenverkehr', 'gestern', 'im Unterricht', 'sehr gut', 'pay close attention'],
  'ausfüllen': ['Die Gäste', 'sie/Sie', 'am Empfang', 'gestern', 'vollständig', 'das Formular', 'fill in the form'],
  'babysitten': ['Lisa', 'er/sie/es', 'am Freitagabend', 'letzte Woche', 'schon oft', 'bei ihren Nachbarn', 'babysit'],
  'beenden': ['Der Chef', 'er/sie/es', 'um siebzehn Uhr', 'gestern früh', 'pünktlich', 'die Besprechung', 'end the meeting'],
  'beilegen': ['Ich', 'ich', 'dem Brief', 'gestern', 'meiner Bewerbung', 'ein Foto', 'enclose a photo'],
  'beobachten': ['Wir', 'wir', 'im Wald', 'gestern', 'am See', 'die Vögel', 'observe the birds'],
  'einkaufen': ['Du', 'du', 'samstags', 'gestern', 'im Supermarkt', 'Obst und Brot', 'shop for fruit and bread'],
  'einreichen': ['Die Studenten', 'sie/Sie', 'heute', 'gestern', 'pünktlich', 'ihre Hausarbeit', 'submit their paper'],
  'enden': ['Der Kurs', 'er/sie/es', 'um zwölf Uhr', 'gestern spät', 'am Freitag', 'mit einem Test', 'end with a test'],
  'funktionieren': ['Die App', 'er/sie/es', 'heute', 'gestern leider nicht', 'wieder', 'einwandfrei', 'work properly'],
  'herstellen': ['Diese Fabrik', 'er/sie/es', 'in Deutschland', 'früher', 'viele Jahre lang', 'moderne Autos', 'manufacture modern cars'],
  'sich informieren': ['Ihr', 'ihr', 'vor der Reise', 'gestern', 'im Internet', 'über das Wetter', 'get information about the weather'],
  'klappen': ['Alles', 'er/sie/es', 'heute', 'gestern', 'zum Glück', 'ganz wunderbar', 'work out wonderfully'],
  'kontrollieren': ['Der Schaffner', 'er/sie/es', 'im Zug', 'vorhin', 'gerade', 'die Fahrkarten', 'check the tickets'],
  'korrigieren': ['Die Lehrerin', 'er/sie/es', 'am Abend', 'gestern', 'sorgfältig', 'unsere Hefte', 'correct our notebooks'],
  'kündigen': ['Er', 'er/sie/es', 'diesen Monat', 'letztes Jahr', 'rechtzeitig', 'seinen Handyvertrag', 'cancel his contract'],
  'lehren': ['Professor Klein', 'er/sie/es', 'an der Universität', 'damals', 'dreißig Jahre', 'Geschichte', 'teach history'],
  'lernen': ['Ich', 'ich', 'jeden Tag', 'gestern abends', 'dieses Jahr', 'neue Vokabeln', 'learn new vocabulary'],
  'markieren': ['Du', 'du', 'im Buch', 'gestern', 'mit Gelb', 'die wichtigen Wörter', 'highlight important words'],
  'notieren': ['Wir', 'wir', 'sofort', 'vorhin', 'im Heft', 'die Telefonnummer', 'note down the phone number'],
  'organisieren': ['Ihr', 'ihr', 'dieses Jahr', 'letzten Sommer', 'super', 'das Schulfest', 'organise the school party'],
  'planen': ['Ich', 'ich', 'gerade', 'gestern', 'für August', 'eine Reise nach Wien', 'plan a trip to Vienna'],
  'prüfen': ['Der Techniker', 'er/sie/es', 'heute', 'gestern', 'genau', 'die Heizung', 'examine the heating'],
  'rechnen': ['Die Kinder', 'sie/Sie', 'in der Schule', 'gestern', 'ohne Taschenrechner', 'schwere Aufgaben', 'calculate difficult tasks'],
  'schaffen': ['Du', 'du', 'das', 'es gestern', 'mit viel Übung', 'ganz bestimmt', 'manage it'],
  'studieren': ['Meine Schwester', 'er/sie/es', 'seit Herbst', 'damals', 'in Hamburg', 'Medizin', 'study medicine'],
  'unterrichten': ['Herr Weber', 'er/sie/es', 'dienstags', 'früher', 'viele Jahre', 'Mathematik', 'teach mathematics'],
  'verbessern': ['Ich', 'ich', 'täglich', 'gestern', 'durch Übung', 'meine Aussprache', 'improve my pronunciation'],
  'verdienen': ['Sie', 'er/sie/es', 'als Ärztin', 'früher', 'dieses Jahr', 'gut Geld', 'earn good money'],
  'versuchen': ['Wir', 'wir', 'es heute', 'es gestern', 'noch einmal', 'gemeinsam', 'try it again'],
  'vorbereiten': ['Ich', 'ich', 'am Vormittag', 'gestern', 'sorgfältig', 'das Mittagessen', 'prepare lunch'],
  'weitermachen': ['Ihr', 'ihr', 'nach der Pause', 'gestern', 'ohne Probleme', 'mit der Übung', 'continue with the exercise'],
  'wiederholen': ['Wir', 'wir', 'vor dem Test', 'gestern', 'alle', 'die regelmäßigen Verben', 'revise the regular verbs'],
  'üben': ['Du', 'du', 'am Klavier', 'gestern eine Stunde', 'heute fleißig', 'für das Konzert', 'practise for the concert'],

  // Shopping, money & services
  'abbestellen': ['Ich', 'ich', 'heute', 'gestern', 'leider', 'das Abonnement', 'cancel the subscription'],
  'anklicken': ['Du', 'du', 'auf der Webseite', 'vorhin', 'aus Versehen', 'den blauen Link', 'click on the link'],
  'anprobieren': ['Anna', 'er/sie/es', 'im Geschäft', 'gestern', 'drei Kleider', 'den roten Mantel', 'try on the coat'],
  'austauschen': ['Wir', 'wir', 'beim Treffen', 'gestern', 'am Schalter', 'unsere Ideen', 'exchange our ideas'],
  'ausverkaufen': ['Der Laden', 'er/sie/es', 'im Januar', 'letzte Woche', 'fast alles', 'die Winterjacken', 'sell out the winter jackets'],
  'bestellen': ['Ich', 'ich', 'im Café', 'gestern', 'online', 'einen Kaffee und Kuchen', 'order coffee and cake'],
  'bezahlen': ['Er', 'er/sie/es', 'an der Kasse', 'vorhin', 'mit Karte', 'die Rechnung', 'pay the bill'],
  'brauchen': ['Wir', 'wir', 'für das Rezept', 'gestern', 'unbedingt', 'frische Eier', 'need fresh eggs'],
  'buchen': ['Ihr', 'ihr', 'im Reisebüro', 'letzte Woche', 'im Internet', 'einen Flug nach Rom', 'book a flight to Rome'],
  'drucken': ['Der Kollege', 'er/sie/es', 'im Büro', 'vorhin', 'zweimal', 'das Dokument', 'print the document'],
  'entwerten': ['Du', 'du', 'am Automat', 'vorhin', 'vor der Fahrt', 'dein Ticket', 'validate your ticket'],
  'kaufen': ['Meine Eltern', 'sie/Sie', 'auf dem Markt', 'gestern', 'am Morgen', 'frisches Gemüse', 'buy fresh vegetables'],
  'kosten': ['Das Buch', 'er/sie/es', 'im Laden', 'früher', 'nur', 'zwölf Euro', 'cost twelve euros'],
  'kriegen': ['Ich', 'ich', 'zum Geburtstag', 'gestern', 'von Oma', 'ein tolles Geschenk', 'get a great present'],
  'reservieren': ['Wir', 'wir', 'für Samstag', 'gestern', 'am Telefon', 'einen Tisch für vier', 'reserve a table'],
  'schenken': ['Du', 'du', 'deiner Mutter', 'gestern', 'zum Geburtstag', 'rote Blumen', 'give red flowers as a gift'],
  'sparen': ['Ich', 'ich', 'jeden Monat', 'letztes Jahr', 'lange', 'für einen Urlaub', 'save for a holiday'],
  'speichern': ['Er', 'er/sie/es', 'rechtzeitig', 'vorhin', 'auf dem Stick', 'die Datei', 'save the file'],
  'surfen': ['Die Schüler', 'sie/Sie', 'in der Pause', 'gestern', 'zu lange', 'im Internet', 'surf the internet'],
  'tauschen': ['Die Kinder', 'sie/Sie', 'auf dem Schulhof', 'gestern', 'oft', 'ihre Karten', 'swap their cards'],
  'verkaufen': ['Mein Onkel', 'er/sie/es', 'jetzt', 'letzten Monat', 'an einen Freund', 'sein altes Auto', 'sell his old car'],
  'versichern': ['Wir', 'wir', 'noch diese Woche', 'gestern', 'bei der Allianz', 'unser neues Haus', 'insure our house'],
  'wechseln': ['Ich', 'ich', 'am Flughafen', 'gestern', 'bei der Bank', 'Euro in Franken', 'exchange euros'],
  'wählen': ['Ihr', 'ihr', 'am Sonntag', 'letztes Jahr', 'mit Bedacht', 'euren Favoriten', 'choose your favourite'],
  'zahlen': ['Herr Schmidt', 'er/sie/es', 'im Restaurant', 'gestern', 'bar', 'zusammen mit Trinkgeld', 'pay in cash'],

  // Travel & transport
  'abholen': ['Ich', 'ich', 'dich um acht', 'gestern', 'pünktlich', 'vom Bahnhof', 'pick you up from the station'],
  'sich anschnallen': ['Wir', 'wir', 'im Auto', 'vor der Abfahrt', 'sofort', 'immer', 'fasten our seat belts'],
  'besichtigen': ['Die Touristen', 'sie/Sie', 'heute', 'gestern', 'am Nachmittag', 'das alte Schloss', 'visit the old castle'],
  'bremsen': ['Der Busfahrer', 'er/sie/es', 'vor der Ampel', 'plötzlich', 'rechtzeitig', 'stark', 'brake hard'],
  'erreichen': ['Du', 'du', 'mit Glück', 'gestern knapp', 'noch', 'den letzten Zug', 'catch the last train'],
  'hupen': ['Ein Auto', 'er/sie/es', 'auf der Straße', 'vorhin', 'zweimal', 'sehr laut', 'honk loudly'],
  'parken': ['Mein Bruder', 'er/sie/es', 'heute', 'gestern', 'direkt', 'vor dem Haus', 'park in front of the house'],
  'reisen': ['Wir', 'wir', 'im Sommer', 'letztes Jahr', 'mit dem Zug', 'durch Italien', 'travel through Italy'],
  'starten': ['Das Flugzeug', 'er/sie/es', 'um neun Uhr', 'gestern pünktlich', 'vor zehn Minuten', 'nach London', 'take off to London'],
  'tanken': ['Ich', 'ich', 'vor der Fahrt', 'gestern', 'an der Autobahn', 'voll', 'fill up with petrol'],
  'trampen': ['Zwei Studenten', 'sie/Sie', 'im Urlaub', 'früher oft', 'im Sommer', 'durch Frankreich', 'hitchhike through France'],
  'sich verirren': ['Ihr', 'ihr', 'ohne Karte', 'gestern fast', 'im dunklen Wald', 'leicht', 'get lost in the forest'],
  'verpassen': ['Er', 'er/sie/es', 'heute Morgen', 'gestern', 'leider', 'seinen Bus', 'miss his bus'],
  'verreisen': ['Meine Tante', 'er/sie/es', 'im Herbst', 'letztes Jahr', 'für zwei Wochen', 'ans Meer', 'go away on a trip'],
  'zelten': ['Wir', 'wir', 'im Juli', 'letzten Sommer', 'am Bodensee', 'auf dem Campingplatz', 'camp at the lake'],
  'übernachten': ['Sie', 'sie/Sie', 'heute', 'gestern', 'auf der Reise', 'in einem kleinen Hotel', 'stay overnight in a hotel'],
  'überqueren': ['Die Kinder', 'sie/Sie', 'vorsichtig', 'vorhin', 'bei Grün', 'die breite Straße', 'cross the street'],

  // Health & body
  'behandeln': ['Die Ärztin', 'er/sie/es', 'heute', 'gestern', 'sehr freundlich', 'den Patienten', 'treat the patient'],
  'sich bessern': ['Mein Zustand', 'er/sie/es', 'langsam', 'gestern', 'seit Montag', 'deutlich', 'improve noticeably'],
  'bestrafen': ['Der Lehrer', 'er/sie/es', 'selten', 'damals', 'streng', 'den Fehler', 'punish the mistake'],
  'bewegen': ['Ich', 'ich', 'vorsichtig', 'gestern', 'langsam', 'meinen rechten Arm', 'move my right arm'],
  'sich bewegen': ['Wir', 'wir', 'jeden Tag', 'gestern zu wenig', 'draußen', 'viel an der Luft', 'exercise in fresh air'],
  'bluten': ['Mein Finger', 'er/sie/es', 'jetzt', 'vorhin', 'stark', 'nach dem Schnitt', 'bleed after the cut'],
  'sich erholen': ['Du', 'du', 'im Urlaub', 'letzte Woche', 'am Meer', 'wirklich gut', 'recover well'],
  'sich fühlen': ['Ich', 'ich', 'heute', 'gestern', 'nach dem Schlaf', 'viel besser', 'feel much better'],
  'husten': ['Der Junge', 'er/sie/es', 'seit gestern', 'die ganze Nacht', 'morgens', 'ziemlich stark', 'cough quite badly'],
  'löschen': ['Die Feuerwehr', 'er/sie/es', 'sofort', 'gestern Abend', 'schnell', 'das Feuer', 'extinguish the fire'],
  'pflegen': ['Sie', 'er/sie/es', 'liebevoll', 'damals', 'monatelang', 'ihre kranke Oma', 'look after her grandma'],
  'rauchen': ['Er', 'er/sie/es', 'zum Glück nicht', 'früher viel', 'nie', 'in der Wohnung', 'smoke in the flat'],
  'retten': ['Der Retter', 'er/sie/es', 'heute', 'gestern', 'mutig', 'den kleinen Hund', 'rescue the little dog'],
  'schlucken': ['Ich', 'ich', 'jetzt', 'vorhin', 'mit Wasser', 'die Tablette', 'swallow the tablet'],
  'untersuchen': ['Der Arzt', 'er/sie/es', 'gerade', 'gestern', 'gründlich', 'mein Knie', 'examine my knee'],
  'verhaften': ['Die Polizei', 'er/sie/es', 'sofort', 'gestern Nacht', 'am Bahnhof', 'den Dieb', 'arrest the thief'],
  'sich verletzen': ['Der Spieler', 'er/sie/es', 'leider', 'gestern', 'beim Fußball', 'am Fuß', 'injure himself playing football'],
  'sich verstauchen': ['Ich', 'ich', 'manchmal', 'gestern', 'beim Laufen', 'das linke Handgelenk', 'sprain my wrist'],

  // Leisure, sport & culture
  'sich amüsieren': ['Wir', 'wir', 'auf dem Fest', 'gestern Abend', 'im Kino', 'großartig', 'enjoy ourselves'],
  'angeln': ['Mein Opa', 'er/sie/es', 'am Morgen', 'gestern', 'am Fluss', 'drei Fische', 'fish three fish'],
  'anschauen': ['Ihr', 'ihr', 'heute Abend', 'gestern', 'im Museum', 'einen Film', 'watch a film'],
  'aufführen': ['Die Theatergruppe', 'er/sie/es', 'im Mai', 'letztes Jahr', 'erfolgreich', 'ein neues Stück', 'perform a new play'],
  'basteln': ['Die Kinder', 'sie/Sie', 'heute', 'gestern', 'mit Papier', 'bunte Sterne', 'do crafts'],
  'begleiten': ['Ich', 'ich', 'dich gern', 'gestern', 'bis nach Hause', 'zum Bahnhof', 'accompany you to the station'],
  'drücken': ['Du', 'du', 'jetzt', 'vorhin', 'stark', 'auf den roten Knopf', 'press the red button'],
  'faulenzen': ['Am Sonntag', 'er/sie/es', 'er gern', 'er den ganzen Tag', 'er einfach', 'auf dem Sofa', 'laze about', { subjectOverride: 'Er', praesensAdv: 'am Sonntag gern', praeteritumAdv: 'gestern den ganzen Tag', perfektAdv: 'am Wochenende einfach' }],
  'feiern': ['Wir', 'wir', 'heute', 'gestern', 'mit Freunden', 'unseren Erfolg', 'celebrate our success'],
  'fotografieren': ['Lena', 'er/sie/es', 'im Urlaub', 'gestern', 'am Strand', 'den Sonnenuntergang', 'photograph the sunset'],
  'jagen': ['Die Katze', 'er/sie/es', 'im Garten', 'gestern', 'lange', 'eine kleine Maus', 'hunt a mouse'],
  'joggen': ['Ich', 'ich', 'morgens', 'gestern', 'im Park', 'fünf Kilometer', 'jog five kilometres', { altAux: ['bin', 'habe'] }],
  'kegeln': ['Ihr', 'ihr', 'jeden Freitag', 'gestern Abend', 'zusammen', 'im Sportclub', 'bowl at the club'],
  'sich langweilen': ['Du', 'du', 'im Wartezimmer', 'gestern', 'ohne Buch', 'schnell', 'get bored quickly'],
  'malen': ['Die Schülerin', 'er/sie/es', 'heute', 'gestern', 'mit Wasserfarben', 'ein schönes Bild', 'paint a picture'],
  'rudern': ['Wir', 'wir', 'im Sommer', 'gestern', 'auf dem See', 'zur kleinen Insel', 'row to the island', { altAux: ['sind', 'haben'] }],
  'sammeln': ['Mein Bruder', 'er/sie/es', 'seit Jahren', 'als Kind', 'schon viele', 'alte Briefmarken', 'collect old stamps'],
  'sich sonnen': ['Sie', 'sie/Sie', 'im Juli', 'gestern Nachmittag', 'am Meer', 'am Strand', 'sunbathe on the beach'],
  'spielen': ['Die Kinder', 'sie/Sie', 'nachmittags', 'gestern', 'im Garten', 'Fußball', 'play football'],
  'tanzen': ['Wir', 'wir', 'auf der Hochzeit', 'gestern Nacht', 'bis zwei Uhr', 'sehr viel', 'dance at the wedding'],
  'trainieren': ['Die Mannschaft', 'er/sie/es', 'dienstags', 'gestern hart', 'drei Stunden', 'für das Turnier', 'train for the tournament'],
  'wandern': ['Ich', 'ich', 'im Herbst', 'letztes Jahr', 'am Sonntag', 'durch die Berge', 'hike through the mountains'],
  'zeichnen': ['Der Künstler', 'er/sie/es', 'jeden Tag', 'gestern', 'mit Bleistift', 'ein Porträt', 'draw a portrait'],

  // Feelings, thoughts & social life
  'bedecken': ['Schnee', 'er/sie/es', 'im Winter', 'gestern', 'über Nacht', 'die ganzen Felder', 'cover the fields'],
  'sich beschweren': ['Der Kunde', 'er/sie/es', 'jetzt', 'gestern', 'an der Rezeption', 'über den Lärm', 'complain about the noise'],
  'besuchen': ['Wir', 'wir', 'am Sonntag', 'letzte Woche', 'im Urlaub', 'unsere Großeltern', 'visit our grandparents'],
  'dienen': ['Dieses Zimmer', 'er/sie/es', 'uns', 'damals', 'viele Jahre', 'als Arbeitszimmer', 'serve as a study'],
  'drohen': ['Ein Gewitter', 'er/sie/es', 'uns heute', 'gestern Abend', 'schon mittags', 'am Himmel', 'threaten in the sky'],
  'sich entspannen': ['Ich', 'ich', 'am Abend', 'gestern', 'im Urlaub', 'bei ruhiger Musik', 'relax with calm music'],
  'enttäuschen': ['Das Ergebnis', 'er/sie/es', 'uns nicht', 'gestern leider', 'manchmal', 'ein wenig', 'disappoint a little'],
  'sich erinnern': ['Erinnert ihr / Ihr', 'ihr', 'euch heute', 'euch gestern', 'euch sofort', 'an den Namen', 'remember the name', { subjectOverride: 'Ihr', praesensAdv: 'heute noch', praeteritumAdv: 'gestern', perfektAdv: 'sofort' }],
  'erlauben': ['Meine Eltern', 'sie/Sie', 'mir heute', 'mir gestern', 'endlich', 'den Ausflug', 'allow the trip'],
  'sich freuen': ['Ich', 'ich', 'sehr', 'gestern', 'heute', 'auf den Sommer', 'look forward to summer'],
  'gehören': ['Dieser Schlüssel', 'er/sie/es', 'heute', 'damals', 'schon immer', 'meinem Vater', 'belong to my father'],
  'glauben': ['Du', 'du', 'mir heute', 'mir gestern', 'zum Glück', 'jedes Wort', 'believe every word'],
  'hassen': ['Viele Menschen', 'sie/Sie', 'morgens', 'früher', 'schon immer', 'das frühe Aufstehen', 'hate waking up early'],
  'heiraten': ['Paul und Mia', 'sie/Sie', 'im Juni', 'vor fünf Jahren', 'letzten Sommer', 'in Wien', 'marry in Vienna'],
  'hoffen': ['Wir', 'wir', 'heute', 'gestern', 'auf gutes Wetter', 'auf eine gute Note', 'hope for a good grade'],
  'sich interessieren': ['Ich', 'ich', 'sehr', 'früher schon', 'immer', 'für deutsche Musik', 'be interested in German music'],
  'sich irren': ['Du', 'du', 'manchmal', 'gestern', 'bei der Zahl', 'leider', 'be mistaken'],
  'kennenlernen': ['Wir', 'wir', 'heute', 'letztes Jahr', 'auf der Party', 'neue Nachbarn', 'get to know new neighbours'],
  'sich kümmern': ['Meine Schwester', 'er/sie/es', 'gern', 'gestern', 'am Wochenende', 'um die Katze', 'take care of the cat'],
  'lachen': ['Alle', 'sie/Sie', 'über den Witz', 'gestern viel', 'so herzlich', 'im Kino', 'laugh at the joke'],
  'lieben': ['Ich', 'ich', 'über alles', 'damals schon', 'schon immer', 'meine Familie', 'love my family'],
  'sich lohnen': ['Der weite Weg', 'er/sie/es', 'wirklich', 'gestern', 'am Ende', 'für uns alle', 'be worthwhile'],
  'merken': ['Er', 'er/sie/es', 'sofort', 'gestern erst', 'gar nicht', 'den kleinen Fehler', 'notice the mistake'],
  'schaden': ['Zu viel Zucker', 'er/sie/es', 'leider', 'früher auch', 'auf Dauer', 'den Zähnen', 'harm the teeth'],
  'sich schämen': ['Der Junge', 'er/sie/es', 'manchmal', 'gestern', 'nach dem Streit', 'für sein Verhalten', 'be ashamed'],
  'stören': ['Der laute Bau', 'er/sie/es', 'mich heute', 'uns gestern', 'den ganzen Tag', 'beim Lernen', 'disturb while studying'],
  'teilen': ['Wir', 'wir', 'gern', 'gestern', 'gerecht', 'den letzten Kuchen', 'share the last cake'],
  'träumen': ['Ich', 'ich', 'nachts oft', 'gestern Nacht', 'schon oft', 'von einer Weltreise', 'dream of a world trip'],
  'sich verlieben': ['Lukas', 'er/sie/es', 'schnell', 'im Urlaub', 'sofort', 'in seine Kollegin', 'fall in love'],
  'sich vorstellen': ['Ich', 'ich', 'jetzt kurz', 'gestern', 'am Anfang', 'der neuen Gruppe', 'introduce myself to the group'],
  'weinen': ['Das Baby', 'er/sie/es', 'manchmal', 'gestern Nacht', 'eine halbe Stunde', 'vor Hunger', 'cry from hunger'],
  'sich ärgern': ['Du', 'du', 'heute', 'gestern', 'sehr', 'über den Stau', 'be annoyed about the traffic jam'],

  // Basic & auxiliary verbs, general actions
  'ahnen': ['Ich', 'ich', 'schon', 'damals schon', 'so etwas', 'die Überraschung', 'suspect the surprise'],
  'anzünden': ['Wir', 'wir', 'am Abend', 'gestern', 'zum Essen', 'die Kerzen', 'light the candles'],
  'sich beklagen': ['Niemand', 'er/sie/es', 'heute', 'gestern', 'bisher', 'über das Essen', 'complain about the food'],
  'beleuchten': ['Die Lampen', 'sie/Sie', 'abends', 'gestern', 'hell', 'den ganzen Platz', 'illuminate the square'],
  'dauern': ['Die Fahrt', 'er/sie/es', 'heute', 'gestern', 'leider', 'fast zwei Stunden', 'take nearly two hours'],
  'fehlen': ['Mir', 'er/sie/es', 'heute leider', 'gestern auch', 'bisher', 'noch ein Buch', 'be missing a book'],
  'hageln': ['Es', 'er/sie/es', 'im April oft', 'gestern kurz', 'am Nachmittag', 'ziemlich stark', 'hail heavily'],
  'hören': ['Ich', 'ich', 'morgens gern', 'gestern', 'im Auto', 'klassische Musik', 'listen to classical music'],
  'machen': ['Ihr', 'ihr', 'heute', 'gestern', 'zusammen', 'eure Hausaufgaben', 'do your homework'],
  'passen': ['Die Schuhe', 'sie/Sie', 'mir heute', 'mir gestern', 'zum Glück', 'perfekt', 'fit perfectly'],
  'passieren': ['Was', 'er/sie/es', 'hier gerade', 'gestern Abend', 'auf der Straße', 'denn eigentlich', 'happen', { customQuestion: true }],
  'regnen': ['Es', 'er/sie/es', 'im Herbst viel', 'gestern', 'den ganzen Morgen', 'ohne Pause', 'rain without pause'],
  'reichen': ['Das Geld', 'er/sie/es', 'diesen Monat', 'damals leider nicht', 'für das Ticket', 'knapp', 'be enough'],
  'schneien': ['Es', 'er/sie/es', 'im Januar oft', 'gestern Nacht', 'in den Bergen', 'sehr stark', 'snow heavily'],
  'sorgen': ['Die Eltern', 'sie/Sie', 'immer gut', 'früher', 'liebevoll', 'für ihre Kinder', 'take care of their children'],
  'verschmutzen': ['Alte Fabriken', 'sie/Sie', 'oft', 'früher', 'stark', 'die Flüsse', 'pollute the rivers'],
  'verschwenden': ['Du', 'du', 'leider oft', 'gestern', 'unnötig', 'deine Zeit', 'waste your time'],
  'verändern': ['Das neue Gesetz', 'er/sie/es', 'viel', 'damals', 'sehr schnell', 'unseren Alltag', 'change our daily life'],
  'sich verändern': ['Die Stadt', 'er/sie/es', 'schnell', 'damals stark', 'in zehn Jahren', 'komplett', 'change completely'],
  'warten': ['Wir', 'wir', 'am Gleis', 'gestern zwanzig Minuten', 'eine Stunde', 'auf den Zug', 'wait for the train'],
  'zuhören': ['Die Schüler', 'sie/Sie', 'heute', 'gestern', 'aufmerksam', 'dem Lehrer', 'listen to the teacher'],
  'ändern': ['Ich', 'ich', 'jetzt', 'gestern', 'sofort', 'meinen Plan', 'change my plan'],

  // Irregular & modal verbs — Daily routine & household
  'abschließen': ['Ich', 'ich', 'abends', 'gestern', 'schon', 'die Haustür', 'lock the front door'],
  'abwaschen': ['Du', 'du', 'nach dem Essen', 'gestern', 'gerade', 'das Geschirr', 'wash up the dishes'],
  'sich anziehen': ['Das Kind', 'er/sie/es', 'morgens schnell', 'gestern allein', 'im Zimmer', 'warm', 'get dressed warmly'],
  'aufschließen': ['Der Hausmeister', 'er/sie/es', 'um sieben Uhr', 'gestern pünktlich', 'schon', 'das Schultor', 'unlock the school gate'],
  'aufstehen': ['Wir', 'wir', 'werktags', 'gestern früh', 'heute um sechs', 'sehr zeitig', 'get up early'],
  'ausschlafen': ['Ihr', 'ihr', 'am Sonntag', 'letztes Wochenende', 'endlich einmal', 'richtig lange', 'sleep in'],
  'sich ausziehen': ['Nach dem Sport', 'er/sie/es', 'er', 'er schnell', 'er', 'in der Kabine', 'get undressed', { subjectOverride: 'Er', praesensAdv: 'nach dem Sport', praeteritumAdv: 'gestern', perfektAdv: 'in der Kabine' }],
  'ausziehen': ['Wir', 'wir', 'nächsten Monat', 'letztes Jahr', 'im Mai', 'aus der alten Wohnung', 'move out of the old flat', { altAux: ['sind'] }],
  'begießen': ['Oma', 'er/sie/es', 'jeden Abend', 'gestern', 'im Garten', 'die Blumen', 'water the flowers'],
  'einschlafen': ['Das Baby', 'er/sie/es', 'sofort', 'gestern spät', 'auf dem Sofa', 'ganz ruhig', 'fall asleep'],
  'einziehen': ['Unsere neuen Nachbarn', 'sie/Sie', 'heute', 'letzten Monat', 'gerade', 'in das Haus', 'move into the house'],
  'gießen': ['Ich', 'ich', 'dir jetzt', 'gestern', 'in das Glas', 'frisches Wasser', 'pour fresh water'],
  'heben': ['Der Sportler', 'er/sie/es', 'mühelos', 'gestern', 'im Training', 'das schwere Gewicht', 'lift the heavy weight'],
  'hängen (intransitiv)': ['Das Bild', 'er/sie/es', 'im Flur', 'früher im Büro', 'jahrelang', 'an der weißen Wand', 'hang on the wall'],
  'reißen': ['Der Hund', 'er/sie/es', 'manchmal', 'gestern', 'aus Versehen', 'an der Leine', 'pull/tear on the leash'],
  'schlafen': ['Du', 'du', 'im Urlaub', 'gestern gut', 'acht Stunden', 'wie ein Stein', 'sleep deeply'],
  'schließen': ['Die Bank', 'er/sie/es', 'freitags', 'gestern', 'schon um vier', 'ihre Türen', 'close its doors'],
  'schneiden': ['Ich', 'ich', 'in der Küche', 'vorhin', 'in kleine Stücke', 'das frische Brot', 'cut the fresh bread'],
  'sich schneiden': ['Pass auf, sonst', 'du', 'du', 'du gestern', 'du dich wohl', 'am Messer', 'cut yourself', { subjectOverride: 'Du', praesensAdv: 'manchmal leicht', praeteritumAdv: 'gestern leider', perfektAdv: 'beim Kochen' }],
  'sich umziehen': ['Wir', 'wir', 'vor dem Theater', 'gestern schnell', 'im Hotel', 'festlich', 'change clothes'],
  'umziehen': ['Meine Schwester', 'er/sie/es', 'im August', 'letztes Jahr', 'schon zweimal', 'nach Köln', 'move to Cologne'],
  'sich waschen': ['Ihr', 'ihr', 'jeden Morgen', 'vorhin', 'nach der Gartenarbeit', 'mit Seife', 'wash yourselves'],
  'waschen': ['Ich', 'ich', 'am Samstag', 'gestern', 'heute Morgen', 'meine Pullover', 'wash my jumpers'],
  'wegwerfen': ['Du', 'du', 'das alte Papier', 'gestern alles', 'leider', 'einfach', 'throw away'],
  'werfen': ['Der Junge', 'er/sie/es', 'im Park', 'gestern weit', 'über den Zaun', 'den gelben Ball', 'throw the ball'],

  // Irregular & modal verbs — Food & cooking
  'backen': ['Meine Oma', 'er/sie/es', 'am Wochenende', 'gestern', 'für uns', 'einen Apfelkuchen', 'bake an apple cake'],
  'braten': ['Der Koch', 'er/sie/es', 'in der Pfanne', 'gestern Abend', 'langsam', 'das Gemüse', 'fry the vegetables'],
  'essen': ['Du', 'du', 'mittags gern', 'gestern', 'im Restaurant', 'eine warme Suppe', 'eat a warm soup'],
  'fressen': ['Der Hund', 'er/sie/es', 'morgens', 'vorhin schnell', 'schon alles', 'sein Futter', 'eat his food'],
  'trinken': ['Wir', 'wir', 'zum Frühstück', 'gestern', 'im Café', 'frischen Orangensaft', 'drink orange juice'],

  // Irregular & modal verbs — Communication & language
  'anrufen': ['Ich', 'ich', 'dich heute Abend', 'dich gestern', 'dich zweimal', 'von zu Hause', 'call you'],
  'aussprechen': ['Du', 'du', 'dieses Wort', 'es gestern', 'den Satz', 'sehr deutlich', 'pronounce clearly'],
  'austragen': ['Der Bote', 'er/sie/es', 'morgens früh', 'gestern', 'bei Regen', 'die Zeitungen', 'deliver the newspapers'],
  'beschreiben': ['Die Zeugin', 'er/sie/es', 'genau', 'gestern', 'der Polizei', 'den Vorfall', 'describe the incident'],
  'bitten': ['Wir', 'wir', 'Sie höflich', 'gestern', 'um Geduld', 'um eine Antwort', 'ask for an answer'],
  'sich eintragen': ['Du', 'du', 'jetzt', 'gestern', 'am Eingang', 'in die Liste', 'register on the list'],
  'einwerfen': ['Ich', 'ich', 'gleich', 'gestern', 'am Bahnhof', 'den Brief', 'post the letter'],
  'heißen': ['Unser neuer Lehrer', 'er/sie/es', 'Herr Braun', 'früher anders', 'immer so', '', 'be called Mr Braun'],
  'lesen': ['Er', 'er/sie/es', 'im Zug', 'gestern Abend', 'schon zweimal', 'einen Krimi', 'read a thriller'],
  'lügen': ['Ein guter Freund', 'er/sie/es', 'nie', 'damals leider', 'zum Glück nie', '', 'tell a lie'],
  'nennen': ['Man', 'er/sie/es', 'diese Stadt', 'damals den Ort', 'ihren Sohn', 'ein Kulturzentrum', 'name/call'],
  'rufen': ['Die Mutter', 'er/sie/es', 'laut', 'vorhin', 'zweimal', 'nach den Kindern', 'call for the children'],
  'schreiben': ['Wir', 'wir', 'jede Woche', 'gestern', 'aus dem Urlaub', 'eine lange E-Mail', 'write an email'],
  'schreien': ['Das Kind', 'er/sie/es', 'im Garten', 'vorhin laut', 'vor Schreck', 'ganz plötzlich', 'scream suddenly'],
  'schweigen': ['Alle', 'sie/Sie', 'im Konzert', 'während der Rede', 'eine Minute lang', 'still', 'be silent'],
  'sprechen': ['Du', 'du', 'im Kurs', 'gestern viel', 'mit dem Chef', 'fließend Deutsch', 'speak German fluently'],
  'sich unterhalten': ['Wir', 'wir', 'im Café', 'gestern lange', 'über Musik', 'sehr gut', 'converse well'],
  'unterschreiben': ['Der Kunde', 'er/sie/es', 'jetzt', 'gestern', 'sofort', 'den Vertrag', 'sign the contract'],
  'vorschlagen': ['Ich', 'ich', 'euch heute', 'gestern', 'im Meeting', 'eine Pause', 'suggest a break'],

  // Irregular & modal verbs — School, learning & work
  'abgeben': ['Ihr', 'ihr', 'heute', 'gestern pünktlich', 'beim Lehrer', 'eure Aufgaben', 'hand in your homework'],
  'anfangen': ['Der Unterricht', 'er/sie/es', 'um acht Uhr', 'gestern später', 'pünktlich', 'mit einer Wiederholung', 'begin with a revision'],
  'aufgeben': ['Du', 'du', 'zum Glück nicht', 'damals nie', 'trotz Problemen nicht', 'so schnell', 'give up'],
  'beginnen': ['Das Konzert', 'er/sie/es', 'gleich', 'gestern um sieben', 'vor einer Stunde', 'mit Mozart', 'begin with Mozart'],
  'bestehen': ['Meine Freundin', 'er/sie/es', 'heute', 'letzte Woche', 'mit guter Note', 'die Prüfung', 'pass the exam'],
  'sich bewerben': ['Er', 'er/sie/es', 'diesen Monat', 'im Frühling', 'bei drei Firmen', 'um eine Stelle', 'apply for a job'],
  'denken': ['Ich', 'ich', 'oft', 'damals anders', 'lange', 'an unsere Schulzeit', 'think of school days'],
  'durchfallen': ['Leider', 'er/sie/es', 'niemand', 'er gestern', 'ein Student', 'durch die Prüfung', 'fail the exam', { subjectOverride: 'Der Student', praesensAdv: 'selten', praeteritumAdv: 'gestern leider', perfektAdv: 'trotz Lernens' }],
  'herausfinden': ['Die Forscher', 'sie/Sie', 'bestimmt', 'gestern schnell', 'endlich', 'die Lösung', 'find out the solution'],
  'nachdenken': ['Wir', 'wir', 'gerade', 'gestern lange', 'gründlich', 'über deinen Vorschlag', 'think about your suggestion'],
  'nachsitzen': ['Der Schüler', 'er/sie/es', 'heute', 'gestern', 'wegen des Streichs', 'eine Stunde', 'be kept in detention'],
  'sitzen bleiben': ['Mein Cousin', 'er/sie/es', 'dieses Jahr nicht', 'damals fast', 'zum Glück nicht', 'in der Schule', 'repeat a school year'],
  'stattfinden': ['Die Konferenz', 'er/sie/es', 'morgen', 'letzten Freitag', 'in München', 'im Rathaus', 'take place'],
  'teilnehmen': ['Du', 'du', 'gern', 'gestern', 'letztes Jahr', 'am Wettbewerb', 'participate in the competition'],
  'unternehmen': ['Wir', 'wir', 'am Wochenende', 'im Urlaub', 'zusammen', 'einen schönen Ausflug', 'do an excursion'],
  'vergleichen': ['Die Käufer', 'sie/Sie', 'immer', 'gestern', 'vor dem Kauf', 'die Preise', 'compare the prices'],
  'vorhaben': ['Ich', 'ich', 'heute Abend', 'gestern viel', 'für das Wochenende', 'etwas Besonderes', 'plan to do something'],

  // Irregular & modal verbs — Shopping, money & services
  'anbieten': ['Der Bäcker', 'er/sie/es', 'morgens', 'gestern', 'frisch', 'warme Brezeln', 'offer warm pretzels'],
  'ausgeben': ['Du', 'du', 'im Urlaub', 'gestern', 'für Geschenke', 'zu viel Geld', 'spend too much money'],
  'bekommen': ['Ich', 'ich', 'heute', 'gestern', 'per Post', 'einen Brief', 'receive a letter'],
  'bieten': ['Dieses Hotel', 'er/sie/es', 'den Gästen', 'früher', 'schon immer', 'großen Komfort', 'offer great comfort'],
  'herunterladen': ['Er', 'er/sie/es', 'jetzt', 'vorhin', 'auf sein Handy', 'die neue App', 'download the app'],
  'überweisen': ['Wir', 'wir', 'heute', 'gestern', 'sofort', 'die Miete', 'transfer the rent'],

  // Irregular & modal verbs — Travel & transport
  'abfahren': ['Der Zug', 'er/sie/es', 'um zehn Uhr', 'gestern pünktlich', 'vor fünf Minuten', 'von Gleis drei', 'depart from platform 3'],
  'abfliegen': ['Unser Flugzeug', 'er/sie/es', 'gleich', 'gestern spät', 'gerade', 'nach Madrid', 'depart for Madrid'],
  'anhalten': ['Der Bus', 'er/sie/es', 'vor der Schule', 'vorhin kurz', 'an der Haltestelle', 'für uns', 'stop for us'],
  'ankommen': ['Wir', 'wir', 'um Mittag', 'gestern müde', 'pünktlich', 'am Flughafen', 'arrive at the airport'],
  'ausgehen': ['Ihr', 'ihr', 'samstags gern', 'gestern Abend', 'zusammen', 'mit Freunden', 'go out with friends'],
  'aussteigen': ['Ich', 'ich', 'am Hauptbahnhof', 'vorhin schnell', 'an der nächsten Station', 'aus der U-Bahn', 'get off the underground'],
  'sich befinden': ['Das Museum', 'er/sie/es', 'heute', 'damals', 'schon immer', 'im Stadtzentrum', 'be located in the centre'],
  'bringen': ['Du', 'du', 'mir heute', 'gestern', 'aus der Küche', 'eine Tasse Tee', 'bring a cup of tea'],
  'einsteigen': ['Die Fahrgäste', 'sie/Sie', 'jetzt', 'vorhin schnell', 'alle', 'in den Bus', 'get on the bus'],
  'fahren': ['Mein Vater', 'er/sie/es', 'jeden Tag', 'gestern', 'mit dem Auto', 'zur Arbeit', 'drive to work'],
  'fliegen': ['Sie', 'sie/Sie', 'im Juli', 'letzten Sommer', 'zum ersten Mal', 'nach Japan', 'fly to Japan'],
  'gehen': ['Ich', 'ich', 'nach der Arbeit', 'gestern', 'mit dem Hund', 'in den Park', 'walk to the park'],
  'halten': ['Die Straßenbahn', 'er/sie/es', 'hier', 'vorhin', 'direkt', 'vor dem Kino', 'stop in front of the cinema'],
  'kommen': ['Du', 'du', 'heute', 'gestern spät', 'mit dem Zug', 'aus Hamburg', 'come from Hamburg'],
  'laufen': ['Lukas', 'er/sie/es', 'jeden Morgen', 'gestern schnell', 'eine halbe Stunde', 'durch den Wald', 'run through the forest'],
  'mitbringen': ['Ich', 'ich', 'zur Party', 'gestern', 'einen Kuchen', 'etwas zu trinken', 'bring along something'],
  'mitkommen': ['Kommst du / Du', 'du', 'gern', 'gestern leider nicht', 'zum Glück', 'ins Kino', 'come along to the cinema', { subjectOverride: 'Du' }],
  'mitnehmen': ['Er', 'er/sie/es', 'immer', 'gestern', 'auf die Reise', 'seinen Regenschirm', 'take along his umbrella'],
  'rennen': ['Die Kinder', 'sie/Sie', 'fröhlich', 'vorhin schnell', 'über die Wiese', 'zum Spielplatz', 'run to the playground'],
  'steigen': ['Die Preise', 'sie/Sie', 'leider', 'letztes Jahr', 'im Winter', 'sehr schnell', 'rise rapidly'],
  'umsteigen': ['Wir', 'wir', 'in Frankfurt', 'gestern zweimal', 'auf der Fahrt', 'in den ICE', 'change trains in Frankfurt'],
  'verlassen': ['Der Zug', 'er/sie/es', 'jetzt', 'vorhin', 'soeben', 'den Bahnhof', 'leave the station'],
  'sich verlaufen': ['Ich', 'ich', 'ohne Stadtplan', 'gestern leider', 'in der Altstadt', 'leicht', 'get lost on foot'],
  'vorbeifahren': ['Die Straßenbahn', 'er/sie/es', 'hier oft', 'vorhin schnell', 'an uns', 'direkt', 'drive past'],
  'vorbeigehen': ['Du', 'du', 'morgens', 'gestern', 'auf dem Heimweg', 'an der Bäckerei', 'go past the bakery'],
  'weggehen': ['Mein Bruder', 'er/sie/es', 'heute Abend', 'gestern früh', 'mit Freunden', 'aus dem Haus', 'go away'],
  'zurückkommen': ['Ihr', 'ihr', 'am Sonntag', 'gestern spät', 'am Abend', 'aus dem Urlaub', 'come back from holiday'],
  'zusammenstoßen': ['Zwei Fahrräder', 'sie/Sie', 'zum Glück selten', 'gestern', 'an der Ecke', 'leicht', 'collide at the corner'],
  'überfahren': ['Der Fahrer', 'er/sie/es', 'fast', 'gestern', 'beinahe', 'eine rote Ampel', 'run a red light'],

  // Irregular & modal verbs — Health & body
  'abnehmen': ['Ich', 'ich', 'langsam', 'letztes Jahr', 'durch Sport', 'fünf Kilo', 'lose weight'],
  'beißen': ['Dieser kleine Hund', 'er/sie/es', 'zum Glück nicht', 'gestern einmal', 'noch nie', '', 'bite'],
  'brennen': ['Die Kerze', 'er/sie/es', 'auf dem Tisch', 'gestern Abend', 'drei Stunden', 'hell', 'burn brightly'],
  'sich erbrechen': ['Der Patient', 'er/sie/es', 'manchmal', 'gestern Nacht', 'nach dem Essen', 'zweimal', 'vomit'],
  'leiden': ['Viele Menschen', 'sie/Sie', 'im Frühling', 'damals stark', 'lange', 'unter Allergien', 'suffer from allergies'],
  'messen': ['Die Krankenschwester', 'er/sie/es', 'jeden Morgen', 'vorhin', 'gerade', 'das Fieber', 'measure the fever'],
  'stechen': ['Eine Biene', 'er/sie/es', 'manchmal', 'gestern', 'im Garten', 'mich in die Hand', 'sting my hand'],
  'sterben': ['Die alte Pflanze', 'er/sie/es', 'ohne Wasser', 'im Winter', 'leider', 'sehr schnell', 'die'],
  'umkommen': ['Bei dem Sturm', 'er/sie/es', 'zum Glück niemand', 'damals niemand', 'fast ein Wanderer', '', 'perish', { subjectOverride: 'Ein Wanderer', praesensAdv: 'im Gebirge selten', praeteritumAdv: 'damals beinahe', perfektAdv: 'bei dem Sturm fast' }],
  'wachsen': ['Die Bäume', 'sie/Sie', 'im Frühling', 'letztes Jahr', 'sehr schnell', 'hoch in den Himmel', 'grow tall'],
  'zunehmen': ['Die Hitze', 'er/sie/es', 'im Juli', 'gestern mittags', 'am Nachmittag', 'deutlich', 'increase'],
  'sich übergeben': ['Das kranke Kind', 'er/sie/es', 'leider', 'gestern Abend', 'im Auto', 'einmal', 'be sick'],

  // Irregular & modal verbs — Leisure, sport & culture
  'ansehen': ['Wir', 'wir', 'uns heute', 'gestern Abend', 'zusammen', 'einen neuen Film', 'watch a new film'],
  'blasen': ['Der Wind', 'er/sie/es', 'heute', 'gestern Nacht', 'am Meer', 'ziemlich stark', 'blow strongly'],
  'fangen': ['Der Torwart', 'er/sie/es', 'heute', 'gestern', 'mit einer Hand', 'den Ball', 'catch the ball'],
  'fernsehen': ['Mein Opa', 'er/sie/es', 'abends gern', 'gestern lange', 'nach den Nachrichten', 'im Wohnzimmer', 'watch TV'],
  'genießen': ['Wir', 'wir', 'heute', 'gestern', 'auf der Terrasse', 'die warme Sonne', 'enjoy the warm sun'],
  'gewinnen': ['Unser Team', 'er/sie/es', 'fast immer', 'letzten Samstag', 'mit drei Toren', 'das Spiel', 'win the match'],
  'Rad fahren': ['Ich', 'ich', 'im Sommer oft', 'gestern', 'am Sonntag', 'durch den Park', 'cycle through the park'],
  'reiten': ['Lisa', 'er/sie/es', 'jeden Samstag', 'als Kind oft', 'durch den Wald', 'auf ihrem Pferd', 'ride her horse'],
  'Rollschuh laufen': ['Die Kinder', 'sie/Sie', 'im Hof', 'gestern Nachmittag', 'den ganzen Tag', 'sehr gern', 'roller-skate'],
  'schieben': ['Er', 'er/sie/es', 'jetzt', 'vorhin', 'in die Garage', 'sein Fahrrad', 'push his bicycle'],
  'schießen': ['Der Stürmer', 'er/sie/es', 'sofort', 'gestern knapp', 'zwei Minuten vor Schluss', 'aufs Tor', 'shoot at goal'],
  'Schlittschuh laufen': ['Wir', 'wir', 'im Winter', 'letzten Januar', 'auf dem See', 'zusammen', 'ice-skate'],
  'schwimmen': ['Du', 'du', 'jeden Morgen', 'gestern', 'im Schwimmbad', 'tausend Meter', 'swim a thousand metres'],
  'singen': ['Der Chor', 'er/sie/es', 'heute Abend', 'gestern wunderbar', 'auf der Bühne', 'ein deutsches Lied', 'sing a German song'],
  'Ski fahren': ['Ihr', 'ihr', 'im Februar', 'letzten Winter', 'in Österreich', 'jeden Tag', 'ski in Austria'],
  'spazieren gehen': ['Meine Großeltern', 'sie/Sie', 'nach dem Essen', 'gestern', 'im Stadtpark', 'gemütlich', 'go for a walk'],
  'Sport treiben': ['Ich', 'ich', 'dreimal pro Woche', 'früher täglich', 'heute Morgen', 'im Fitnessstudio', 'do sport'],
  'springen': ['Die Katze', 'er/sie/es', 'elegant', 'vorhin', 'auf den Tisch', 'aus dem Stand', 'jump onto the table'],
  'verlieren': ['Ich', 'ich', 'hoffentlich nicht', 'gestern leider', 'im Zug', 'meinen Schirm', 'lose my umbrella'],
  'ziehen': ['Die Pferde', 'sie/Sie', 'langsam', 'früher', 'durch das Dorf', 'den schweren Wagen', 'pull the wagon'],

  // Irregular & modal verbs — Feelings, thoughts & social life
  'Angst haben': ['Das Kind', 'er/sie/es', 'im Dunkeln', 'gestern Nacht', 'als Kleinkind', 'vor dem Gewitter', 'be afraid of the storm'],
  'anziehen': ['Diese Stadt', 'er/sie/es', 'jedes Jahr', 'früher schon', 'immer', 'viele Besucher', 'attract many visitors'],
  'auskommen': ['Wir', 'wir', 'im Büro', 'damals', 'von Anfang an', 'sehr gut miteinander', 'get along well'],
  'sich benehmen': ['Die Gäste', 'sie/Sie', 'heute', 'gestern', 'auf der Feier', 'wirklich höflich', 'behave politely'],
  'beraten': ['Der Verkäufer', 'er/sie/es', 'uns heute', 'gestern', 'sehr kompetent', 'beim Kauf', 'advise us'],
  'betrügen': ['Niemand', 'er/sie/es', 'seine Freunde', 'früher', 'je', 'im Geschäft', 'deceive'],
  'dürfen': ['Kinder', 'sie/Sie', 'das heute', 'das früher', 'das nie', 'allein', 'be allowed to'],
  'einladen': ['Wir', 'wir', 'dich heute', 'dich gestern', 'alle Nachbarn', 'zum Abendessen', 'invite for dinner'],
  'empfehlen': ['Der Kellner', 'er/sie/es', 'uns heute', 'gestern', 'sehr herzlich', 'die Tagessuppe', 'recommend the soup'],
  'erkennen': ['Ich', 'ich', 'dich sofort', 'ihn gestern', 'auf dem Foto', 'an seiner Stimme', 'recognise by his voice'],
  'gefallen': ['Der neue Film', 'er/sie/es', 'mir heute', 'uns gestern', 'allen Gästen', 'wirklich sehr', 'please / be liked'],
  'helfen': ['Du', 'du', 'mir heute', 'mir gestern', 'deinem Bruder', 'bei den Hausaufgaben', 'help with homework'],
  'kennen': ['Wir', 'wir', 'dieses Restaurant', 'den Besitzer damals', 'schon lange', 'seit Jahren', 'know the restaurant'],
  'können': ['Du', 'du', 'heute', 'damals schon', 'schon immer', 'sehr gut Deutsch', 'can speak German'],
  'leidtun': ['Es', 'er/sie/es', 'mir heute', 'mir gestern', 'mir damals', 'wirklich', 'be sorry'],
  'leihen': ['Ich', 'ich', 'dir gern', 'ihm gestern', 'meiner Freundin', 'mein Fahrrad', 'lend my bicycle'],
  'Lust haben': ['Wir', 'wir', 'heute Abend', 'gestern', 'auf ein Eis', 'auf einen Film', 'feel like having ice cream'],
  'möchten': ['Ich', 'ich', 'jetzt gern', 'jetzt gern', 'jetzt gern', 'eine Tasse Kaffee', 'would like a cup of coffee'],
  'mögen': ['Ich', 'ich', 'heute', 'als Kind', 'schon immer', 'diese Musik sehr', 'like this music'],
  'müssen': ['Er', 'er/sie/es', 'heute', 'gestern', 'leider', 'früh nach Hause', 'have to go home early'],
  'raten': ['Der Arzt', 'er/sie/es', 'mir heute', 'mir gestern', 'dringend', 'zu mehr Ruhe', 'advise more rest'],
  'Recht haben': ['Du', 'du', 'mit dieser Idee', 'gestern', 'am Ende', 'vollkommen', 'be completely right'],
  'riechen': ['Die Rosen', 'sie/Sie', 'im Garten', 'gestern', 'nach dem Regen', 'wunderbar', 'smell wonderful'],
  'sollen': ['Er', 'er/sie/es', 'das heute', 'das gestern', 'das eigentlich', '', 'be supposed to'],
  'sich streiten': ['Die Geschwister', 'sie/Sie', 'manchmal', 'gestern', 'am Morgen', 'über das Spielzeug', 'argue about the toy'],
  'sich treffen': ['Wir', 'wir', 'am Freitag', 'letzte Woche', 'um vier Uhr', 'im Stadtzentrum', 'meet in the city centre'],
  'treffen': ['Ich', 'ich', 'heute', 'gestern zufällig', 'im Supermarkt', 'meinen alten Lehrer', 'meet my old teacher'],
  'Unrecht haben': ['Der Kritiker', 'er/sie/es', 'diesmal', 'gestern', 'leider völlig', 'in diesem Punkt', 'be wrong'],
  'verbieten': ['Die Eltern', 'sie/Sie', 'ihm heute', 'es damals', 'den Kindern', 'das späte Fernsehen', 'forbid watching TV late'],
  'verbringen': ['Wir', 'wir', 'diesen Sommer', 'letztes Jahr', 'zwei Wochen', 'an der Ostsee', 'spend two weeks at the coast'],
  'vergessen': ['Du', 'du', 'manchmal', 'gestern leider', 'zu Hause', 'deinen Schlüssel', 'forget your key'],
  'vermeiden': ['Ich', 'ich', 'im Zentrum', 'gestern', 'zum Glück', 'den langen Stau', 'avoid the traffic jam'],
  'verstehen': ['Ihr', 'ihr', 'heute', 'gestern', 'ohne Probleme', 'jedes einzelne Wort', 'understand every word'],
  'sich verstehen': ['Die Kollegen', 'sie/Sie', 'im Team', 'damals schon', 'von Beginn an', 'ausgezeichnet', 'get on very well'],
  'vorziehen': ['Ich', 'ich', 'persönlich', 'früher', 'schon immer', 'den grünen Tee', 'prefer green tea'],
  'wehtun': ['Mein Knie', 'er/sie/es', 'mir heute', 'mir gestern', 'mir beim Laufen', 'ziemlich', 'hurt quite a bit'],
  'wissen': ['Du', 'du', 'heute', 'es gestern schon', 'es längst', 'die genaue Antwort', 'know the exact answer'],
  'wollen': ['Wir', 'wir', 'heute', 'gestern', 'immer', 'nur eine Pause', 'want a break'],

  // Irregular & modal verbs — Basic & auxiliary verbs, general actions
  'annehmen': ['Er', 'er/sie/es', 'dankend', 'gestern', 'sofort', 'das gute Angebot', 'accept the offer'],
  'anspringen': ['Der Motor', 'er/sie/es', 'sofort', 'gestern nicht', 'zum Glück', 'bei der Kälte', 'start (engine)'],
  'aussehen': ['Du', 'du', 'heute', 'gestern', 'auf dem Foto', 'sehr glücklich', 'look very happy'],
  'bleiben': ['Wir', 'wir', 'heute Abend', 'gestern', 'wegen des Regens', 'zu Hause', 'stay at home'],
  'fallen': ['Im Herbst', 'sie/Sie', 'die Blätter', 'gestern', 'über Nacht', 'von den Bäumen', 'fall from the trees', { subjectOverride: 'Die Blätter', praesensAdv: 'im Herbst', praeteritumAdv: 'gestern', perfektAdv: 'über Nacht' }],
  'finden': ['Ich', 'ich', 'hoffentlich', 'gestern endlich', 'im Flur', 'meine Brille', 'find my glasses'],
  'geben': ['Die Oma', 'er/sie/es', 'dem Kind', 'gestern', 'zum Abschied', 'einen Kuss', 'give a kiss'],
  'haben': ['Ihr', 'ihr', 'heute', 'gestern', 'viel', 'Glück beim Spiel', 'have good luck'],
  'lassen': ['Ich', 'ich', 'meinen Mantel', 'gestern', 'im Büro', 'einfach hier', 'leave my coat here'],
  'liegen': ['Das Buch', 'er/sie/es', 'heute', 'gestern', 'die ganze Zeit', 'auf dem Tisch', 'lie on the table'],
  'nehmen': ['Du', 'du', 'morgens', 'gestern', 'für den Weg', 'den schnellen Bus', 'take the fast bus'],
  'scheinen': ['Die Sonne', 'er/sie/es', 'heute', 'gestern', 'den ganzen Tag', 'sehr warm', 'shine warmly'],
  'sehen': ['Wir', 'wir', 'vom Fenster', 'gestern', 'am Abend', 'die hohen Berge', 'see the high mountains'],
  'sein': ['Ich', 'ich', 'heute', 'gestern', 'lange', 'sehr zufrieden', 'be very satisfied'],
  'sitzen': ['Die Katze', 'er/sie/es', 'gerne', 'gestern', 'stundenlang', 'auf dem Fensterbrett', 'sit on the windowsill'],
  'stehen': ['Vor dem Haus', 'er/sie/es', 'heute', 'gestern', 'schon lange', 'ein blaues Auto', 'stand in front of the house', { subjectOverride: 'Ein blaues Auto', praesensAdv: 'heute', praeteritumAdv: 'gestern', perfektAdv: 'schon lange' }],
  'tragen': ['Er', 'er/sie/es', 'im Winter', 'gestern', 'zur Arbeit', 'einen dunklen Mantel', 'wear a dark coat'],
  'tun': ['Ihr', 'ihr', 'heute', 'gestern', 'mit Freude', 'eure Arbeit', 'do your work'],
  'verderben': ['Die Milch', 'er/sie/es', 'ohne Kühlschrank', 'gestern', 'in der Wärme', 'leider schnell', 'spoil quickly'],
  'verschieben': ['Der Chef', 'er/sie/es', 'oft', 'gestern', 'auf nächste Woche', 'den Termin', 'postpone the appointment'],
  'verschwinden': ['Der Schlüssel', 'er/sie/es', 'manchmal', 'gestern plötzlich', 'spurlos', 'in der Tasche', 'disappear'],
  'werden': ['Das Wetter', 'er/sie/es', 'morgen', 'gestern Abend', 'über Nacht', 'viel kälter', 'become much colder']
};

/**
 * Generates a clean sentence question for a given verb and tense ('praesens' | 'praeteritum' | 'perfekt').
 * Works both for curated verbs AND automatically for any future irregular verbs!
 */
export function buildWorksheetItem(verb, tense) {
  const ctx = VERB_SENTENCE_CONTEXTS[verb.infinitive];
  const fallbackPronouns = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const pronounIdx = Math.abs(verb.infinitive.length + tense.length) % fallbackPronouns.length;

  const subjectMap = {
    'ich': 'Ich',
    'du': 'Du',
    'er/sie/es': 'Er',
    'wir': 'Wir',
    'ihr': 'Ihr',
    'sie/Sie': 'Meine Freunde'
  };

  const pronounKey = ctx ? ctx[1] : fallbackPronouns[pronounIdx];
  const rawSubject = ctx ? (ctx[7]?.subjectOverride || ctx[0]) : subjectMap[pronounKey];
  const adv = ctx
    ? (tense === 'praesens' ? ctx[2] : tense === 'praeteritum' ? ctx[3] : ctx[4])
    : (tense === 'praesens' ? 'heute' : tense === 'praeteritum' ? 'gestern' : 'gerade');
  const rest = ctx ? ctx[5] : 'alles gut';
  const englishHint = ctx ? ctx[6] : verb.english;
  const extra = ctx?.[7] || {};

  const isQuestion = Boolean(extra.customQuestion);
  const endPunct = isQuestion ? '?' : '.';

  // Determine blanks and expected answers
  if (tense === 'perfekt') {
    let auxExpected = '';
    let altFirst = null;
    if (verb.auxiliary === 'sein') {
      auxExpected = SEIN_PRAESENS[pronounKey];
    } else if (verb.auxiliary === 'sein/haben') {
      auxExpected = extra.altAux ? extra.altAux[0] : SEIN_PRAESENS[pronounKey];
      altFirst = extra.altAux || [SEIN_PRAESENS[pronounKey], HABEN_PRAESENS[pronounKey]];
    } else {
      auxExpected = HABEN_PRAESENS[pronounKey];
    }

    const refl = verb.isReflexive ? `${REFLEXIVE_PRONOUNS[pronounKey]} ` : '';
    const middleParts = [refl.trim(), adv, rest].filter(Boolean).join(' ');
    const partizip = verb.partizip2;

    // Special case: custom question like "Was [ist] gestern [passiert]?"
    if (isQuestion && verb.infinitive === 'passieren') {
      return {
        id: `${verb.id}_${tense}`,
        verb,
        tense,
        pronounKey,
        englishHint,
        segments: [`${rawSubject} `, null, ` ${adv} `, null, endPunct],
        answers: [auxExpected, partizip],
        altAnswers: altFirst ? [altFirst, null] : null,
        fullSentence: `${rawSubject} ${auxExpected} ${adv} ${partizip}${endPunct}`
      };
    }

    if (isQuestion && verb.infinitive === 'meinen') {
      return {
        id: `${verb.id}_${tense}`,
        verb,
        tense,
        pronounKey,
        englishHint,
        segments: [`${rawSubject} `, null, ` er damit `, null, endPunct],
        answers: [auxExpected, partizip],
        altAnswers: null,
        fullSentence: `${rawSubject} ${auxExpected} er damit ${partizip}${endPunct}`
      };
    }

    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ` ${middleParts} `, null, endPunct],
      answers: [auxExpected, partizip],
      altAnswers: altFirst ? [altFirst, null] : null,
      fullSentence: `${rawSubject} ${auxExpected} ${middleParts} ${partizip}${endPunct}`
    };
  }

  // Präsens or Präteritum
  const conjugated = verb[tense][pronounKey];

  // Custom question handling for 'passieren' and 'meinen'
  if (isQuestion && verb.infinitive === 'passieren') {
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ` ${adv}${endPunct}`],
      answers: [conjugated],
      altAnswers: null,
      fullSentence: `${rawSubject} ${conjugated} ${adv}${endPunct}`
    };
  }

  if (isQuestion && verb.infinitive === 'meinen') {
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ` er ${rest}${endPunct}`],
      answers: [conjugated],
      altAnswers: null,
      fullSentence: `${rawSubject} ${conjugated} er ${rest}${endPunct}`
    };
  }

  // Case 1: Fixed phrases (e.g. 'Staub saugen', 'Rad fahren', 'Angst haben', 'sitzen bleiben')
  if (verb.features && verb.features.toLowerCase().includes('fixed phrase')) {
    const parts = conjugated.split(' ');
    const vPart = parts[0];
    const secondPart = parts.slice(1).join(' ');
    const middle = [adv, rest].filter(Boolean).join(' ');
    const midStr = middle ? ` ${middle} ` : ' ';
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, midStr, null, endPunct],
      answers: [vPart, secondPart],
      altAnswers: null,
      fullSentence: `${rawSubject} ${vPart}${midStr}${secondPart}${endPunct}`
    };
  }

  // Case 2: Separable + Reflexive -> e.g. 'ruhe mich aus' -> "Ich [ruhe] mich nach der Arbeit auf dem Sofa [aus]."
  if (verb.isSeparable && verb.isReflexive) {
    const parts = conjugated.split(' ');
    const verbWord = parts[0];
    const reflWord = parts[1];
    const sepPrefix = parts.slice(2).join(' ');
    const middle = [reflWord, adv, rest].filter(Boolean).join(' ');
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ` ${middle} `, null, endPunct],
      answers: [verbWord, sepPrefix],
      altAnswers: null,
      fullSentence: `${rawSubject} ${verbWord} ${middle} ${sepPrefix}${endPunct}`
    };
  }

  // Case 3: Separable (non-reflexive) -> e.g. 'trockne ab' -> "Ich [trockne] jeden Abend die Teller [ab]."
  if (verb.isSeparable) {
    const parts = conjugated.split(' ');
    const verbWord = parts[0];
    const sepPrefix = parts.slice(1).join(' ');
    const middle = [adv, rest].filter(Boolean).join(' ');
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ` ${middle} `, null, endPunct],
      answers: [verbWord, sepPrefix],
      altAnswers: null,
      fullSentence: `${rawSubject} ${verbWord} ${middle} ${sepPrefix}${endPunct}`
    };
  }

  // Case 4: Reflexive (non-separable) -> e.g. 'beeile mich' -> "Wir [beeilen] [uns] morgens oft..."
  if (verb.isReflexive) {
    const parts = conjugated.split(' ');
    const verbWord = parts[0];
    const reflWord = parts[1];
    const after = [adv, rest].filter(Boolean).join(' ');
    return {
      id: `${verb.id}_${tense}`,
      verb,
      tense,
      pronounKey,
      englishHint,
      segments: [`${rawSubject} `, null, ' ', null, ` ${after}${endPunct}`],
      answers: [verbWord, reflWord],
      altAnswers: null,
      fullSentence: `${rawSubject} ${verbWord} ${reflWord} ${after}${endPunct}`
    };
  }

  // Case 5: Standard single-word verb
  const after = [adv, rest].filter(Boolean).join(' ');
  const afterStr = after ? ` ${after}` : '';
  return {
    id: `${verb.id}_${tense}`,
    verb,
    tense,
    pronounKey,
    englishHint,
    segments: [`${rawSubject} `, null, `${afterStr}${endPunct}`],
    answers: [conjugated],
    altAnswers: null,
    fullSentence: `${rawSubject} ${conjugated}${afterStr}${endPunct}`
  };
}

/**
 * Generates a shuffled list of worksheet items filtered by topic, type, tense, or specific verb.
 */
export function generateWorksheetItems({
  verbs = ALL_VERBS,
  tense = 'MIXED',
  count = 10
}) {
  const tenses = tense === 'MIXED' ? ['praesens', 'praeteritum', 'perfekt'] : [tense];
  const pool = [];

  for (const verb of verbs) {
    for (const t of tenses) {
      if (t === 'praeteritum' && verb.praeteritum?.ich === '—') continue;
      if (t === 'perfekt' && verb.partizip2 === '—') continue;
      pool.push(buildWorksheetItem(verb, t));
    }
  }

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return count === 'ALL' ? pool : pool.slice(0, Math.min(count, pool.length));
}

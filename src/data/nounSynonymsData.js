/**
 * German Noun Synonym & Near-Synonym Comparison Groups.
 * Explains German nouns that share similar English translations and when to use each.
 */

export const NOUN_SYNONYM_GROUPS = [
  {
    id: 'nsyn_job_work',
    meaning: 'work / job / profession / position',
    category: 'Arbeit & Beruf',
    tip: 'Use "der Beruf" for your trained career/occupation, "die Arbeit" for work in general, "der Job" for a casual/current job, and "die Stelle" for a specific job opening.',
    nouns: [
      {
        article: 'die',
        word: 'Arbeit',
        plural: 'die Arbeiten',
        whenToUse: 'Work in general, daily tasks, or your workplace ("zur Arbeit gehen").',
        example: 'Ich fahre jeden Morgen um acht Uhr zur Arbeit.',
        exampleEn: 'I drive to work every morning at eight.'
      },
      {
        article: 'der',
        word: 'Beruf',
        plural: 'die Berufe',
        whenToUse: 'Your long-term profession, trade, or trained occupation ("Was sind Sie von Beruf?").',
        example: 'Mein Traumberuf ist Ärztin.',
        exampleEn: 'My dream profession is to be a doctor.'
      },
      {
        article: 'der',
        word: 'Job',
        plural: 'die Jobs',
        whenToUse: 'Informal/everyday word for a paid job, part-time job, or temporary work.',
        example: 'Er hat einen guten Job als Programmierer gefunden.',
        exampleEn: 'He found a good job as a programmer.'
      },
      {
        article: 'die',
        word: 'Stelle',
        plural: 'die Stellen',
        whenToUse: 'A specific job vacancy or position in a company ("sich um eine Stelle bewerben").',
        example: 'Sie bewirbt sich um eine Stelle im Büro.',
        exampleEn: 'She is applying for a position in the office.'
      }
    ]
  },
  {
    id: 'nsyn_room',
    meaning: 'room / space',
    category: 'Wohnen',
    tip: 'Use "das Zimmer" for rooms inside a house or hotel; use "der Raum" for larger halls, conference rooms, or physical space.',
    nouns: [
      {
        article: 'das',
        word: 'Zimmer',
        plural: 'die Zimmer',
        whenToUse: 'A standard room in a flat, house, or hotel (Wohnzimmer, Schlafzimmer, Doppelzimmer).',
        example: 'Unsere Wohnung hat drei Zimmer, eine Küche und ein Bad.',
        exampleEn: 'Our flat has three rooms, a kitchen, and a bathroom.'
      },
      {
        article: 'der',
        word: 'Raum',
        plural: 'die Räume',
        whenToUse: 'Larger or public rooms (Klassenraum, Konferenzraum), or abstract "space".',
        example: 'Der Raum für das Treffen ist im zweiten Stock.',
        exampleEn: 'The room for the meeting is on the second floor.'
      }
    ]
  },
  {
    id: 'nsyn_home_flat',
    meaning: 'apartment / flat',
    category: 'Wohnen',
    tip: '"die Wohnung" is the standard word for any apartment/flat in Germany; "das Apartment" usually refers to a smaller 1-room or furnished studio.',
    nouns: [
      {
        article: 'die',
        word: 'Wohnung',
        plural: 'die Wohnungen',
        whenToUse: 'Standard everyday word for a rented or owned flat/apartment.',
        example: 'Wir mieten ab Mai eine kleine Wohnung in Berlin.',
        exampleEn: 'We are renting a small flat in Berlin from May.'
      },
      {
        article: 'das',
        word: 'Apartment',
        plural: 'die Apartments',
        whenToUse: 'Usually a small studio flat or a furnished holiday apartment.',
        example: 'Im Urlaub wohnen wir in einem modernen Apartment am Meer.',
        exampleEn: 'On holiday we are staying in a modern apartment by the sea.'
      }
    ]
  },
  {
    id: 'nsyn_sea_lake',
    meaning: 'sea / ocean vs lake (der See vs die See!)',
    category: 'Reisen & Natur',
    tip: 'Watch the article! "der See" (masculine) = LAKE, while "die See" (feminine) = SEA! "das Meer" is the clearest everyday word for sea/ocean.',
    nouns: [
      {
        article: 'das',
        word: 'Meer',
        plural: 'die Meere',
        whenToUse: 'The most common word for the sea or ocean ("ans Meer fahren").',
        example: 'Im Sommer fahren wir ans Meer.',
        exampleEn: 'In summer we go to the sea.'
      },
      {
        article: 'die',
        word: 'See',
        plural: '—',
        whenToUse: 'Feminine "die See" = the sea (especially North Sea "Nordsee" / Baltic Sea "Ostsee").',
        example: 'Das Schiff fährt auf die offene See hinaus.',
        exampleEn: 'The ship sails out onto the open sea.'
      },
      {
        article: 'der',
        word: 'See',
        plural: 'die Seen',
        whenToUse: 'Masculine "der See" = a freshwater LAKE surrounded by land (e.g., der Bodensee).',
        example: 'Am Wochenende schwimmen wir im See.',
        exampleEn: 'At the weekend we swim in the lake.'
      }
    ]
  },
  {
    id: 'nsyn_ticket',
    meaning: 'ticket',
    category: 'Reisen & Verkehr',
    tip: '"die Fahrkarte" is specifically for buses/trains/trams; "das Ticket" works for flights, concerts, cinema, AND public transport.',
    nouns: [
      {
        article: 'die',
        word: 'Fahrkarte',
        plural: 'die Fahrkarten',
        whenToUse: 'Traditional German word for a travel ticket (bus, tram, train, U-Bahn).',
        example: 'Vergessen Sie nicht, Ihre Fahrkarte zu entwerten!',
        exampleEn: 'Do not forget to validate your travel ticket!'
      },
      {
        article: 'das',
        word: 'Ticket',
        plural: 'die Tickets',
        whenToUse: 'Modern all-purpose word for flights, concerts, events, cinema, and transit.',
        example: 'Ich habe die Tickets für das Konzert online gekauft.',
        exampleEn: 'I bought the tickets for the concert online.'
      }
    ]
  },
  {
    id: 'nsyn_train_platform',
    meaning: 'train & platform / track',
    category: 'Reisen & Verkehr',
    tip: '"der Zug" is the train itself; "die Bahn" is the railway system/tram; "der Bahnsteig" is the platform you stand on, and "das Gleis" is the numbered track.',
    nouns: [
      {
        article: 'der',
        word: 'Zug',
        plural: 'die Züge',
        whenToUse: 'The physical train vehicle ("den Zug verpassen", "mit dem Zug fahren").',
        example: 'Unser Zug fährt pünktlich um zehn Uhr ab.',
        exampleEn: 'Our train departs on time at ten o’clock.'
      },
      {
        article: 'die',
        word: 'Bahn',
        plural: 'die Bahnen',
        whenToUse: 'The rail network/company ("Deutsche Bahn") or urban rail like S-Bahn / U-Bahn / Straßenbahn.',
        example: 'Ich nehme heute die Bahn in die Stadt.',
        exampleEn: 'I am taking the train/tram into town today.'
      },
      {
        article: 'der',
        word: 'Bahnsteig',
        plural: 'die Bahnsteige',
        whenToUse: 'The physical concrete platform where passengers wait.',
        example: 'Auf dem Bahnsteig warten viele Reisende.',
        exampleEn: 'Many travellers are waiting on the platform.'
      },
      {
        article: 'das',
        word: 'Gleis',
        plural: 'die Gleise',
        whenToUse: 'The numbered railway track ("Der Zug fährt auf Gleis 4 ein").',
        example: 'Der ICE nach München fährt von Gleis drei.',
        exampleEn: 'The ICE to Munich departs from platform/track 3.'
      }
    ]
  },
  {
    id: 'nsyn_shop',
    meaning: 'shop / store / business',
    category: 'Einkaufen',
    tip: '"der Laden" feels like a smaller local shop; "das Geschäft" can mean both a shop/store AND a business/company.',
    nouns: [
      {
        article: 'der',
        word: 'Laden',
        plural: 'die Läden',
        whenToUse: 'Everyday word for a retail shop or small corner store (Buchladen, Bioladen).',
        example: 'Dieser kleine Laden hat sehr frisches Obst.',
        exampleEn: 'This little shop has very fresh fruit.'
      },
      {
        article: 'das',
        word: 'Geschäft',
        plural: 'die Geschäfte',
        whenToUse: 'Slightly more formal word for a shop/store OR a business deal/enterprise.',
        example: 'Die Geschäfte in der Innenstadt öffnen um neun Uhr.',
        exampleEn: 'The shops in the city centre open at nine o’clock.'
      }
    ]
  },
  {
    id: 'nsyn_vacation',
    meaning: 'holiday / vacation',
    category: 'Arbeit & Freizeit',
    tip: 'Adults/employees take "der Urlaub" (always singular!), while schools/students have "die Ferien" (always plural!).',
    nouns: [
      {
        article: 'der',
        word: 'Urlaub',
        plural: '— (usually singular)',
        whenToUse: 'Paid leave from work or an adult/family vacation trip.',
        example: 'Im August nehme ich zwei Wochen Urlaub.',
        exampleEn: 'In August I am taking two weeks of holiday/leave.'
      },
      {
        article: 'die',
        word: 'Ferien',
        plural: 'die Ferien (pl.)',
        whenToUse: 'School or university breaks (Sommerferien, Winterferien). Always plural!',
        example: 'In den Sommerferien fahren die Kinder zu ihren Großeltern.',
        exampleEn: 'During the summer holidays the children go to their grandparents.'
      }
    ]
  },
  {
    id: 'nsyn_exam_test',
    meaning: 'exam / test',
    category: 'Schule & Arbeit',
    tip: '"die Prüfung" is an official, high-stakes exam (Goethe A1/A2, driving test); "der Test" is a shorter class quiz or medical/product test.',
    nouns: [
      {
        article: 'die',
        word: 'Prüfung',
        plural: 'die Prüfungen',
        whenToUse: 'Official/final exam (Führerscheinprüfung, Deutschprüfung).',
        example: 'Ich habe die A2-Prüfung bestanden!',
        exampleEn: 'I passed the A2 exam!'
      },
      {
        article: 'der',
        word: 'Test',
        plural: 'die Tests',
        whenToUse: 'Short quiz in class, vocabulary test, or medical/software test.',
        example: 'Am Freitag schreiben wir einen kurzen Vokabeltest.',
        exampleEn: 'On Friday we are writing a short vocabulary test.'
      }
    ]
  },
  {
    id: 'nsyn_answer_solution',
    meaning: 'answer / solution',
    category: 'Schule & Sprache',
    tip: 'You give "die Antwort" to a question ("Frage"); you find "die Lösung" to a math problem, puzzle, or difficulty ("Problem").',
    nouns: [
      {
        article: 'die',
        word: 'Antwort',
        plural: 'die Antworten',
        whenToUse: 'A reply to a question, letter, or email.',
        example: 'Vielen Dank für Ihre schnelle Antwort.',
        exampleEn: 'Thank you very much for your quick reply.'
      },
      {
        article: 'die',
        word: 'Lösung',
        plural: 'die Lösungen',
        whenToUse: 'The solution to a problem, exercise, or answer key in a textbook.',
        example: 'Wir haben gemeinsam eine gute Lösung gefunden.',
        exampleEn: 'We found a good solution together.'
      }
    ]
  },
  {
    id: 'nsyn_number',
    meaning: 'number',
    category: 'Zahlen & Grundlagen',
    tip: 'Use "die Zahl" for math/counting/quantities (1, 2, 3...); use "die Nummer" for ID labels like phone numbers, house numbers, or shoe sizes.',
    nouns: [
      {
        article: 'die',
        word: 'Zahl',
        plural: 'die Zahlen',
        whenToUse: 'Mathematical numbers, quantities, or figures ("von 1 bis 100").',
        example: 'Sieben ist meine Lieblingszahl.',
        exampleEn: 'Seven is my favourite number.'
      },
      {
        article: 'die',
        word: 'Nummer',
        plural: 'die Nummern',
        whenToUse: 'An identifying sequence/label: Telefonnummer, Hausnummer, Schuhgröße/Nummer.',
        example: 'Können Sie mir Ihre Telefonnummer geben?',
        exampleEn: 'Can you give me your phone number?'
      }
    ]
  },
  {
    id: 'nsyn_person_human',
    meaning: 'person / human',
    category: 'Person & Familie',
    tip: '"der Mensch" means human being / mankind in general; "die Person" means a specific individual (especially in official forms: "für 2 Personen").',
    nouns: [
      {
        article: 'der',
        word: 'Mensch',
        plural: 'die Menschen',
        whenToUse: 'Human beings in general, or describing someone’s character ("ein netter Mensch").',
        example: 'Viele Menschen mögen das frühe Aufstehen nicht.',
        exampleEn: 'Many people do not like waking up early.'
      },
      {
        article: 'die',
        word: 'Person',
        plural: 'die Personen',
        whenToUse: 'Counting individuals in bookings, lifts, or official contexts.',
        example: 'Einen Tisch für vier Personen, bitte.',
        exampleEn: 'A table for four people, please.'
      }
    ]
  },
  {
    id: 'nsyn_doctor',
    meaning: 'doctor',
    category: 'Gesundheit & Körper',
    tip: '"der Arzt / die Ärztin" is the medical job; "der Doktor" is the academic title (Dr.) or informal spoken term for a physician.',
    nouns: [
      {
        article: 'der',
        word: 'Arzt',
        plural: 'die Ärzte',
        whenToUse: 'Standard profession word for a medical doctor (female: die Ärztin).',
        example: 'Ich habe heute einen Termin beim Arzt.',
        exampleEn: 'I have an appointment at the doctor’s today.'
      },
      {
        article: 'der',
        word: 'Doktor',
        plural: 'die Doktoren',
        whenToUse: 'Title before a name ("Herr Doktor Weber") or PhD holder, also informal for doctor.',
        example: 'Guten Tag, Herr Doktor!',
        exampleEn: 'Hello, Doctor!'
      }
    ]
  },
  {
    id: 'nsyn_stomach',
    meaning: 'stomach / belly',
    category: 'Gesundheit & Körper',
    tip: '"der Bauch" is the outer belly/tummy; "der Magen" is the inner digestive organ (though both are used for stomach ache!).',
    nouns: [
      {
        article: 'der',
        word: 'Bauch',
        plural: 'die Bäuche',
        whenToUse: 'The outer abdomen/tummy ("Bauchschmerzen", "auf dem Bauch liegen").',
        example: 'Das Kind hat heute Bauchschmerzen.',
        exampleEn: 'The child has a tummy ache today.'
      },
      {
        article: 'der',
        word: 'Magen',
        plural: 'die Mägen',
        whenToUse: 'The internal organ where food is digested ("auf leeren Magen").',
        example: 'Nach dem scharfen Essen tut mein Magen weh.',
        exampleEn: 'After the spicy food my stomach hurts.'
      }
    ]
  },
  {
    id: 'nsyn_cake',
    meaning: 'cake',
    category: 'Essen & Trinken',
    tip: '"der Kuchen" is baked cake (apple cake, pound cake); "die Torte" is a fancy layered cake with cream/frosting (like Schwarzwälder Kirschtorte).',
    nouns: [
      {
        article: 'der',
        word: 'Kuchen',
        plural: 'die Kuchen',
        whenToUse: 'Everyday baked cakes (Apfelkuchen, Käsekuchen, Schokoladenkuchen).',
        example: 'Meine Oma backt am Sonntag einen Apfelkuchen.',
        exampleEn: 'My grandma bakes an apple cake on Sunday.'
      },
      {
        article: 'die',
        word: 'Torte',
        plural: 'die Torten',
        whenToUse: 'Layered, cream-filled celebration cake or gateau (Geburtstagstorte).',
        example: 'Zur Hochzeit gab es eine große Torte mit Erdbeeren.',
        exampleEn: 'At the wedding there was a big cream cake with strawberries.'
      }
    ]
  },
  {
    id: 'nsyn_restaurant_pub',
    meaning: 'restaurant / pub',
    category: 'Essen & Trinken',
    tip: '"das Restaurant" is a dining restaurant; "das Lokal" is a cosy neighbourhood pub, tavern, or bistro.',
    nouns: [
      {
        article: 'das',
        word: 'Restaurant',
        plural: 'die Restaurants',
        whenToUse: 'Standard place to sit down for a full meal.',
        example: 'Wir reservieren einen Tisch in einem italienischen Restaurant.',
        exampleEn: 'We are reserving a table at an Italian restaurant.'
      },
      {
        article: 'das',
        word: 'Lokal',
        plural: 'die Lokale',
        whenToUse: 'Local pub, bistro, or eatery where people meet for drinks and casual food.',
        example: 'An der Ecke gibt es ein gemütliches Lokal.',
        exampleEn: 'On the corner there is a cosy pub/bistro.'
      }
    ]
  },
  {
    id: 'nsyn_party_festival',
    meaning: 'party / celebration / festival',
    category: 'Freizeit & Feste',
    tip: '"die Party" is casual with friends; "die Feier" is a formal or family celebration; "das Fest" is a traditional/community festival.',
    nouns: [
      {
        article: 'die',
        word: 'Party',
        plural: 'die Partys',
        whenToUse: 'Casual get-together with music, friends, and drinks (Geburtstagsparty).',
        example: 'Am Samstag gehe ich auf eine Geburtstagsparty.',
        exampleEn: 'On Saturday I am going to a birthday party.'
      },
      {
        article: 'die',
        word: 'Feier',
        plural: 'die Feiern',
        whenToUse: 'A slightly more formal or family celebration (Familienfeier, Weihnachtsfeier).',
        example: 'Die Weihnachtsfeier der Firma findet am Freitag statt.',
        exampleEn: 'The company Christmas party takes place on Friday.'
      },
      {
        article: 'das',
        word: 'Fest',
        plural: 'die Feste',
        whenToUse: 'Traditional holiday, fair, or town/school festival (Schulfest, Oktoberfest).',
        example: 'Im Sommer organisieren wir ein großes Schulfest.',
        exampleEn: 'In summer we are organising a big school festival.'
      },
      {
        article: 'das',
        word: 'Festival',
        plural: 'die Festivals',
        whenToUse: 'Multi-day music, film, or arts festival.',
        example: 'Viele junge Leute fahren im Juli zum Musikfestival.',
        exampleEn: 'Many young people travel to the music festival in July.'
      }
    ]
  },
  {
    id: 'nsyn_pen_pencil',
    meaning: 'pen / pencil',
    category: 'Schule & Büro',
    tip: '"der Stift" is the umbrella word for any pen/pencil; "der Kugelschreiber" is specifically a ballpoint pen; "der Bleistift" is a graphite pencil.',
    nouns: [
      {
        article: 'der',
        word: 'Stift',
        plural: 'die Stifte',
        whenToUse: 'General word for any pen, marker, or coloured pencil.',
        example: 'Hast du einen Stift für mich?',
        exampleEn: 'Do you have a pen for me?'
      },
      {
        article: 'der',
        word: 'Kugelschreiber',
        plural: 'die Kugelschreiber',
        whenToUse: 'Specifically a ballpoint pen (often shortened to "Kuli").',
        example: 'Bitte unterschreiben Sie mit einem blauen Kugelschreiber.',
        exampleEn: 'Please sign with a blue ballpoint pen.'
      },
      {
        article: 'der',
        word: 'Bleistift',
        plural: 'die Bleistifte',
        whenToUse: 'Specifically a wooden pencil (erasable).',
        example: 'Der Künstler zeichnet ein Porträt mit Bleistift.',
        exampleEn: 'The artist draws a portrait with a pencil.'
      }
    ]
  },
  {
    id: 'nsyn_thing',
    meaning: 'thing / matter',
    category: 'Allgemeine Wörter',
    tip: '"das Ding" is a physical object; "die Sache" is used for a matter/topic/issue OR plural "Sachen" for belongings/clothes.',
    nouns: [
      {
        article: 'das',
        word: 'Ding',
        plural: 'die Dinge',
        whenToUse: 'A tangible physical object or general "things" ("vor allen Dingen").',
        example: 'Auf dem Tisch liegen viele kleine Dinge.',
        exampleEn: 'There are many small things lying on the table.'
      },
      {
        article: 'die',
        word: 'Sache',
        plural: 'die Sachen',
        whenToUse: 'An abstract matter/issue ("eine wichtige Sache") or in plural for belongings/stuff.',
        example: 'Pack bitte deine Sachen ein!',
        exampleEn: 'Please pack your things!'
      }
    ]
  },
  {
    id: 'nsyn_mobile_camera',
    meaning: 'mobile phone & camera',
    category: 'Freizeit & Medien',
    tip: 'In real German, everyone says "das Handy" (never "das Mobile"!). "die Kamera" is now standard for both photo and video cameras.',
    nouns: [
      {
        article: 'das',
        word: 'Handy',
        plural: 'die Handys',
        whenToUse: 'The universal everyday German word for a mobile/cell phone.',
        example: 'Mein Handy liegt auf dem Schreibtisch.',
        exampleEn: 'My mobile phone is on the desk.'
      },
      {
        article: 'das',
        word: 'Mobiltelefon',
        plural: 'die Mobiltelefone',
        whenToUse: 'Formal/technical term seen in contracts, manuals, or airport signs.',
        example: 'Bitte schalten Sie Ihr Mobiltelefon aus.',
        exampleEn: 'Please switch off your mobile telephone.'
      },
      {
        article: 'die',
        word: 'Kamera',
        plural: 'die Kameras',
        whenToUse: 'Modern standard word for a digital, phone, or video camera.',
        example: 'Ich nehme meine Kamera mit in den Urlaub.',
        exampleEn: 'I am taking my camera along on holiday.'
      },
      {
        article: 'der',
        word: 'Fotoapparat',
        plural: 'die Fotoapparate',
        whenToUse: 'Classic German word specifically for a still-photo camera.',
        example: 'Mein Opa fotografiert noch mit einem alten Fotoapparat.',
        exampleEn: 'My grandpa still takes photos with an old camera.'
      }
    ]
  },
  {
    id: 'nsyn_note',
    meaning: 'note / slip of paper',
    category: 'Schule & Büro',
    tip: '"die Notiz" is the written information itself; "der Zettel" is the physical small piece of paper you write it on.',
    nouns: [
      {
        article: 'die',
        word: 'Notiz',
        plural: 'die Notizen',
        whenToUse: 'Written notes/memos from a meeting, lecture, or phone call ("sich Notizen machen").',
        example: 'Im Unterricht mache ich mir immer kurze Notizen.',
        exampleEn: 'In class I always take short notes.'
      },
      {
        article: 'der',
        word: 'Zettel',
        plural: 'die Zettel',
        whenToUse: 'A small loose piece of paper (shopping list "Einkaufszettel", sticky note).',
        example: 'Ich habe die Adresse auf einen Zettel geschrieben.',
        exampleEn: 'I wrote the address down on a slip of paper.'
      }
    ]
  },
  {
    id: 'nsyn_floor_place',
    meaning: 'floor (storey) & place / square',
    category: 'Wohnen & Stadt',
    tip: '"der Stock" and "das Stockwerk" both mean floor/storey of a building. "der Platz" = seat or town square; "der Ort" = town/village/location.',
    nouns: [
      {
        article: 'der',
        word: 'Stock',
        plural: 'die Stockwerke',
        whenToUse: 'Used with floor numbers ("im ersten Stock" = on the first floor).',
        example: 'Meine Wohnung ist im dritten Stock.',
        exampleEn: 'My flat is on the third floor.'
      },
      {
        article: 'das',
        word: 'Stockwerk',
        plural: 'die Stockwerke',
        whenToUse: 'Countable storeys of a building ("Das Haus hat vier Stockwerke").',
        example: 'Dieses Gebäude hat fünf Stockwerke.',
        exampleEn: 'This building has five storeys.'
      },
      {
        article: 'der',
        word: 'Platz',
        plural: 'die Plätze',
        whenToUse: 'A seat ("Platz nehmen"), space/room ("genug Platz"), or city square (Marktplatz).',
        example: 'Ist dieser Platz noch frei?',
        exampleEn: 'Is this seat still free?'
      },
      {
        article: 'der',
        word: 'Ort',
        plural: 'die Orte',
        whenToUse: 'A town, village, or geographic place/location (Geburtsort, Wohnort).',
        example: 'Das ist ein sehr schöner Ort am See.',
        exampleEn: 'That is a very nice place/village by the lake.'
      }
    ]
  }
];

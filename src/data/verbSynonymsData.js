/**
 * German Verb Synonym & Near-Synonym Comparison Groups.
 * Groups verbs with the same or similar English meanings and explains
 * when to use each one in real German.
 */

export const VERB_SYNONYM_GROUPS = [
  {
    id: 'syn_know',
    meaning: 'to know',
    category: 'Feelings, thoughts & social life',
    tip: 'Never use "wissen" for people or places ("Ich weiß Berlin" is wrong — always say "Ich kenne Berlin").',
    verbs: [
      {
        infinitive: 'kennen',
        type: 'irregular (mixed)',
        grammar: '+ Akkusativ (noun/person/place)',
        whenToUse: 'Use when you are familiar with a person, city, book, film, or thing.',
        example: 'Ich kenne deinen Bruder schon lange.',
        exampleEn: 'I have known your brother for a long time.'
      },
      {
        infinitive: 'wissen',
        type: 'irregular',
        grammar: '+ fact / dass-clause / question word',
        whenToUse: 'Use for facts, information, or answers ("I know that...", "I know where...").',
        example: 'Weißt du, wann der Zug abfährt?',
        exampleEn: 'Do you know when the train departs?'
      },
      {
        infinitive: 'kennenlernen',
        type: 'regular',
        grammar: 'separable (kennen-) + Akkusativ',
        whenToUse: 'Use for meeting someone or discovering a place for the very first time.',
        example: 'Wir haben uns gestern auf der Party kennengelernt.',
        exampleEn: 'We met (got to know each other) at the party yesterday.'
      },
      {
        infinitive: 'erkennen',
        type: 'irregular (mixed)',
        grammar: 'inseparable + Akkusativ',
        whenToUse: 'Use when you recognise someone/something you already know (by voice, face, etc.) or realise a truth.',
        example: 'Ich habe dich sofort an deiner Stimme erkannt.',
        exampleEn: 'I recognised you immediately by your voice.'
      }
    ]
  },
  {
    id: 'syn_open_close',
    meaning: 'to open / to close',
    category: 'Daily routine & household',
    tip: 'aufmachen/zumachen are everyday spoken German; öffnen/schließen sound slightly neater and are used on signs and for businesses.',
    verbs: [
      {
        infinitive: 'aufmachen',
        type: 'regular',
        grammar: 'separable (auf-) • informal/everyday',
        whenToUse: 'Everyday spoken German for doors, windows, bottles, eyes, or shops.',
        example: 'Kannst du bitte das Fenster aufmachen?',
        exampleEn: 'Can you please open the window?'
      },
      {
        infinitive: 'öffnen',
        type: 'regular',
        grammar: 'inseparable • neutral / formal',
        whenToUse: 'More formal or written style; also used for shops/museums opening, files on a PC, and signs.',
        example: 'Der Supermarkt öffnet um acht Uhr.',
        exampleEn: 'The supermarket opens at eight o’clock.'
      },
      {
        infinitive: 'zumachen',
        type: 'regular',
        grammar: 'separable (zu-) • informal/everyday',
        whenToUse: 'Everyday spoken German for closing doors, windows, jackets, or bags.',
        example: 'Mach bitte die Tür zu, es ist kalt!',
        exampleEn: 'Please close the door, it is cold!'
      },
      {
        infinitive: 'schließen',
        type: 'irregular (strong)',
        grammar: 'neutral / formal',
        whenToUse: 'Neutral/formal closing of doors, businesses, eyes, or contracts ("abschließen" means to lock with a key).',
        example: 'Die Bank schließt freitags schon um 16 Uhr.',
        exampleEn: 'The bank closes at 4 pm on Fridays.'
      },
      {
        infinitive: 'abschließen',
        type: 'irregular (strong)',
        grammar: 'separable (ab-)',
        whenToUse: 'Specifically closing with a key (locking) OR completing/finishing a contract or degree.',
        example: 'Hast du die Haustür abgeschlossen?',
        exampleEn: 'Did you lock the front door?'
      }
    ]
  },
  {
    id: 'syn_switch_on_off',
    meaning: 'to switch on / switch off',
    category: 'Daily routine & household',
    tip: 'Both pairs mean the same for lights & devices, though anmachen/ausmachen are more colloquial and anschalten/ausschalten focus on electrical switches.',
    verbs: [
      {
        infinitive: 'anmachen',
        type: 'regular',
        grammar: 'separable (an-) • colloquial',
        whenToUse: 'Casual everyday speech for turning on lights, TV, heating, or radio (also "to put on" salad dressing).',
        example: 'Es wird dunkel, mach bitte das Licht an.',
        exampleEn: 'It is getting dark, please switch the light on.'
      },
      {
        infinitive: 'anschalten',
        type: 'regular',
        grammar: 'separable (an-) • standard',
        whenToUse: 'Standard term for powering on electrical appliances, computers, and machines.',
        example: 'Er schaltet morgens zuerst den Computer an.',
        exampleEn: 'In the morning he switches on the computer first.'
      },
      {
        infinitive: 'ausmachen',
        type: 'regular',
        grammar: 'separable (aus-) • colloquial',
        whenToUse: 'Casual speech for turning off lights/devices (and extinguishing candles/fires).',
        example: 'Vergiss nicht, die Lampe auszumachen.',
        exampleEn: 'Don’t forget to switch off the lamp.'
      },
      {
        infinitive: 'ausschalten',
        type: 'regular',
        grammar: 'separable (aus-) • standard',
        whenToUse: 'Standard/polite instruction for switching off phones, machines, and electronics.',
        example: 'Bitte schalten Sie im Flugzeug Ihr Handy aus.',
        exampleEn: 'Please switch off your mobile phone on the plane.'
      }
    ]
  },
  {
    id: 'syn_put_place',
    meaning: 'to put / place (Action vs Position)',
    category: 'Daily routine & household',
    tip: 'Action verbs (legen, stellen, stecken, hängen-regular) are ALWAYS regular and take Akkusativ ("wohin?"). State verbs (liegen, stehen, hängen-irregular) are irregular and take Dativ ("wo?").',
    verbs: [
      {
        infinitive: 'legen',
        type: 'regular',
        grammar: 'transitive (wohin? + Akk)',
        whenToUse: 'To place something flat / horizontally (a book, newspaper, fork).',
        example: 'Ich lege die Zeitung auf den Tisch.',
        exampleEn: 'I lay the newspaper onto the table.'
      },
      {
        infinitive: 'stellen',
        type: 'regular',
        grammar: 'transitive (wohin? + Akk)',
        whenToUse: 'To place something upright / vertically (a bottle, vase, chair, cup).',
        example: 'Sie stellt die Vase auf das Regal.',
        exampleEn: 'She places the vase (upright) onto the shelf.'
      },
      {
        infinitive: 'stecken',
        type: 'regular',
        grammar: 'transitive (wohin? + Akk)',
        whenToUse: 'To put/stick something INSIDE something else (pocket, bag, keyhole, envelope).',
        example: 'Er steckt den Schlüssel in die Tasche.',
        exampleEn: 'He puts the key into his pocket.'
      },
      {
        infinitive: 'hängen (transitiv)',
        type: 'regular',
        grammar: 'transitive (wohin? + Akk)',
        whenToUse: 'Action of hanging something up (coat, picture). Always regular: hängte, hat gehängt.',
        example: 'Ich hänge das Bild an die Wand.',
        exampleEn: 'I hang the picture on the wall.'
      },
      {
        infinitive: 'liegen',
        type: 'irregular (strong)',
        grammar: 'intransitive (wo? + Dat)',
        whenToUse: 'State of already lying flat somewhere (no movement).',
        example: 'Die Zeitung liegt auf dem Tisch.',
        exampleEn: 'The newspaper is lying on the table.'
      },
      {
        infinitive: 'stehen',
        type: 'irregular (strong)',
        grammar: 'intransitive (wo? + Dat)',
        whenToUse: 'State of already standing upright somewhere.',
        example: 'Die Vase steht auf dem Regal.',
        exampleEn: 'The vase is standing on the shelf.'
      },
      {
        infinitive: 'hängen (intransitiv)',
        type: 'irregular (strong)',
        grammar: 'intransitive (wo? + Dat)',
        whenToUse: 'State of already hanging somewhere. Irregular in the past: hing, hat gehangen.',
        example: 'Das Bild hing jahrelang im Flur.',
        exampleEn: 'The picture hung in the hallway for years.'
      }
    ]
  },
  {
    id: 'syn_speak_say_tell',
    meaning: 'to speak / talk / say / tell',
    category: 'Communication & language',
    tip: 'Use "sprechen" for languages ("Ich spreche Deutsch"), "sagen" for specific words/quotes, "reden" for chatting/having a talk, and "erzählen" for stories.',
    verbs: [
      {
        infinitive: 'sprechen',
        type: 'irregular (strong)',
        grammar: 'mit + Dat / über + Akk',
        whenToUse: 'Speaking a language, giving a speech, or having a serious/focused conversation.',
        example: 'Sprichst du Deutsch oder Englisch?',
        exampleEn: 'Do you speak German or English?'
      },
      {
        infinitive: 'reden',
        type: 'regular',
        grammar: 'mit + Dat / über + Akk',
        whenToUse: 'Informal talking/chatting; emphasizes the act of talking ("Don’t talk so loudly!").',
        example: 'Wir müssen über den Plan reden.',
        exampleEn: 'We need to talk about the plan.'
      },
      {
        infinitive: 'sagen',
        type: 'regular',
        grammar: '+ Akkusativ (+ Dativ person)',
        whenToUse: 'Saying a short statement, word, opinion, or quote ("What did he say?").',
        example: 'Er hat mir die Wahrheit gesagt.',
        exampleEn: 'He told me the truth.'
      },
      {
        infinitive: 'erzählen',
        type: 'regular',
        grammar: '+ Akkusativ (+ Dativ) / von + Dat',
        whenToUse: 'Telling a story, recounting an experience, or sharing news in detail.',
        example: 'Oma erzählt den Kindern eine Geschichte.',
        exampleEn: 'Grandma tells the children a story.'
      },
      {
        infinitive: 'plaudern',
        type: 'regular',
        grammar: 'mit + Dat / über + Akk',
        whenToUse: 'Light, relaxed small talk or friendly chatting.',
        example: 'Die Nachbarn plaudern im Garten.',
        exampleEn: 'The neighbours are chatting in the garden.'
      },
      {
        infinitive: 'sich unterhalten',
        type: 'irregular (strong)',
        grammar: 'reflexive • mit + Dat / über + Akk',
        whenToUse: 'Having a pleasant two-way conversation with someone.',
        example: 'Wir haben uns lange über Musik unterhalten.',
        exampleEn: 'We talked for a long time about music.'
      }
    ]
  },
  {
    id: 'syn_ask',
    meaning: 'to ask',
    category: 'Communication & language',
    tip: '"fragen" = you want information (an answer). "bitten" = you want a favour or action ("please").',
    verbs: [
      {
        infinitive: 'fragen',
        type: 'regular',
        grammar: 'jemanden (Akk) nach + Dat / ob...',
        whenToUse: 'Asking a question to get information.',
        example: 'Ich habe nach dem Weg gefragt.',
        exampleEn: 'I asked for directions.'
      },
      {
        infinitive: 'bitten',
        type: 'irregular (strong)',
        grammar: 'jemanden (Akk) um + Akk',
        whenToUse: 'Requesting help, a favour, or politeness ("bitte" comes from this verb!).',
        example: 'Wir bitten Sie um Geduld.',
        exampleEn: 'We ask you for patience.'
      }
    ]
  },
  {
    id: 'syn_answer',
    meaning: 'to answer',
    category: 'Communication & language',
    tip: 'You "antwortest" a PERSON (Dativ) or "auf eine Frage", whereas you "beantwortest" a QUESTION directly (Akkusativ, no preposition).',
    verbs: [
      {
        infinitive: 'antworten',
        type: 'regular',
        grammar: 'Dativ (person) / auf + Akk (thing)',
        whenToUse: 'Used with a person ("Antworte mir!") or with the preposition "auf" ("auf die Frage antworten").',
        example: 'Der Schüler antwortet sofort auf die Frage.',
        exampleEn: 'The pupil answers the question immediately.'
      },
      {
        infinitive: 'beantworten',
        type: 'regular',
        grammar: 'inseparable • + Akkusativ (thing ONLY)',
        whenToUse: 'Takes the question, letter, or email as a direct object (never used with a person).',
        example: 'Ich beantworte heute alle deine E-Mails.',
        exampleEn: 'I am answering all your emails today.'
      }
    ]
  },
  {
    id: 'syn_call_phone',
    meaning: 'to call / phone',
    category: 'Communication & language',
    tip: '"anrufen" ALWAYS takes Akkusativ ("Ich rufe dich an"), while "telefonieren" uses "mit + Dativ" ("Ich telefoniere mit dir").',
    verbs: [
      {
        infinitive: 'anrufen',
        type: 'irregular (strong)',
        grammar: 'separable (an-) + Akkusativ',
        whenToUse: 'To ring someone up / initiate a phone call with a specific person.',
        example: 'Ich rufe dich heute Abend an.',
        exampleEn: 'I will call you tonight.'
      },
      {
        infinitive: 'telefonieren',
        type: 'regular',
        grammar: 'mit + Dativ',
        whenToUse: 'To be on the phone / have a phone conversation (cannot take a direct person object).',
        example: 'Meine Schwester telefoniert mit ihrer Freundin.',
        exampleEn: 'My sister is on the phone with her friend.'
      },
      {
        infinitive: 'rufen',
        type: 'irregular (strong)',
        grammar: '+ Akkusativ / nach + Dat',
        whenToUse: 'To shout or call out with your voice (or summon a taxi/doctor).',
        example: 'Die Mutter ruft nach den Kindern.',
        exampleEn: 'The mother is calling for the children.'
      }
    ]
  },
  {
    id: 'syn_use',
    meaning: 'to use',
    category: 'Daily routine & household',
    tip: '"benutzen" is the normal everyday word for using tools/objects; "gebrauchen" is slightly older/more formal or means "could make good use of".',
    verbs: [
      {
        infinitive: 'benutzen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Everyday standard word for using an object, app, bus, or dictionary.',
        example: 'Im Unterricht benutzen wir ein Wörterbuch.',
        exampleEn: 'In class we use a dictionary.'
      },
      {
        infinitive: 'gebrauchen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'More formal ("to make use of"), or with "können" meaning "I could really use...".',
        example: 'Ich könnte jetzt eine Pause gut gebrauchen.',
        exampleEn: 'I could really use a break right now.'
      },
      {
        infinitive: 'verbrauchen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'To use UP / consume resources like fuel, electricity, water, or time.',
        example: 'Dieses Auto verbraucht wenig Benzin.',
        exampleEn: 'This car consumes little petrol.'
      }
    ]
  },
  {
    id: 'syn_change_exchange',
    meaning: 'to change / exchange / swap',
    category: 'Shopping, money & services',
    tip: 'Use "ändern" for plans/opinions, "wechseln" for swapping money/jobs/clothes-type-items, and "tauschen" for trading with another person.',
    verbs: [
      {
        infinitive: 'ändern',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Changing a plan, address, password, or opinion (specific modification).',
        example: 'Ich muss meinen Plan ändern.',
        exampleEn: 'I have to change my plan.'
      },
      {
        infinitive: 'verändern',
        type: 'regular',
        grammar: '+ Akkusativ (or reflexive)',
        whenToUse: 'Gradual or deeper transformation of a situation, city, or person ("sich verändern").',
        example: 'Die Stadt hat sich in zehn Jahren stark verändert.',
        exampleEn: 'The city has changed a lot in ten years.'
      },
      {
        infinitive: 'wechseln',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Replacing one thing for another of the same type: money, tyres, jobs, schools, sides.',
        example: 'Am Flughafen wechsle ich Euro in Franken.',
        exampleEn: 'At the airport I exchange euros into francs.'
      },
      {
        infinitive: 'tauschen',
        type: 'regular',
        grammar: '+ Akkusativ (mit + Dat)',
        whenToUse: 'Swapping or trading items between two people (cards, seats, roles).',
        example: 'Wollen wir die Plätze tauschen?',
        exampleEn: 'Shall we swap seats?'
      },
      {
        infinitive: 'austauschen',
        type: 'regular',
        grammar: 'separable (aus-) + Akk',
        whenToUse: 'Exchanging ideas/data OR replacing a broken part/defective product.',
        example: 'Beim Treffen tauschen wir unsere Ideen aus.',
        exampleEn: 'At the meeting we exchange our ideas.'
      }
    ]
  },
  {
    id: 'syn_pay_buy',
    meaning: 'to buy / to pay',
    category: 'Shopping, money & services',
    tip: '"kaufen" needs an item ("ein Brot kaufen"); "einkaufen" is the activity of going shopping (often groceries) with or without an object.',
    verbs: [
      {
        infinitive: 'kaufen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Buying a specific product or item.',
        example: 'Ich kaufe heute eine neue Jacke.',
        exampleEn: 'I am buying a new jacket today.'
      },
      {
        infinitive: 'einkaufen',
        type: 'regular',
        grammar: 'separable (ein-)',
        whenToUse: 'Going shopping (especially grocery/household shopping). Can stand alone without an object.',
        example: 'Samstags kaufen wir im Supermarkt ein.',
        exampleEn: 'On Saturdays we do our shopping at the supermarket.'
      },
      {
        infinitive: 'zahlen',
        type: 'regular',
        grammar: 'often without object / mit Karte',
        whenToUse: 'Standard in restaurants ("Zahlen, bitte!") or when saying how you pay (cash/card).',
        example: 'Herr Schmidt zahlt im Restaurant bar.',
        exampleEn: 'Mr Schmidt pays in cash at the restaurant.'
      },
      {
        infinitive: 'bezahlen',
        type: 'regular',
        grammar: 'inseparable • + Akk (item/bill)',
        whenToUse: 'Usually takes a direct object (paying the bill, rent, coffee, or a person).',
        example: 'Er bezahlt an der Kasse die Rechnung.',
        exampleEn: 'He pays the bill at the checkout.'
      }
    ]
  },
  {
    id: 'syn_book_reserve',
    meaning: 'to book / to reserve',
    category: 'Shopping, money & services',
    tip: 'You "reservieren" a restaurant table (hold a spot), and "buchen" a flight or holiday package (usually with payment/ticket).',
    verbs: [
      {
        infinitive: 'buchen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Booking flights, train tickets, hotels, or tours (usually involves purchasing/confirming a booking).',
        example: 'Wir haben einen Flug nach Rom gebucht.',
        exampleEn: 'We booked a flight to Rome.'
      },
      {
        infinitive: 'reservieren',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Reserving a table at a restaurant, a seat, or holding a room/item for later.',
        example: 'Ich möchte einen Tisch für vier Personen reservieren.',
        exampleEn: 'I would like to reserve a table for four people.'
      }
    ]
  },
  {
    id: 'syn_get_receive',
    meaning: 'to get / receive / earn',
    category: 'Shopping, money & services',
    tip: '"bekommen" is standard, "kriegen" is very common casual speech, and "verdienen" means earning money through work (or deserving something).',
    verbs: [
      {
        infinitive: 'bekommen',
        type: 'irregular (strong)',
        grammar: 'inseparable • + Akkusativ',
        whenToUse: 'Standard polite/neutral word for receiving a letter, gift, grade, or food. (Never means "to become" — that is "werden"!)',
        example: 'Ich habe heute einen Brief bekommen.',
        exampleEn: 'I received a letter today.'
      },
      {
        infinitive: 'kriegen',
        type: 'regular',
        grammar: '+ Akkusativ • informal',
        whenToUse: 'Colloquial spoken equivalent of "bekommen" (gifts, colds, money).',
        example: 'Zum Geburtstag kriege ich ein Fahrrad.',
        exampleEn: 'For my birthday I am getting a bicycle.'
      },
      {
        infinitive: 'verdienen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Earning money/salary at a job, or deserving praise/a break.',
        example: 'Sie verdient als Ärztin gut Geld.',
        exampleEn: 'She earns good money as a doctor.'
      }
    ]
  },
  {
    id: 'syn_study_learn',
    meaning: 'to study / learn / teach / practise',
    category: 'School, learning & work',
    tip: 'Only use "studieren" when talking about university/college! For homework, vocabulary, or driving, always use "lernen".',
    verbs: [
      {
        infinitive: 'lernen',
        type: 'regular',
        grammar: '+ Akkusativ / infinitive',
        whenToUse: 'Learning a skill, language, school subject, or studying for an exam.',
        example: 'Ich lerne jeden Tag neue deutsche Vokabeln.',
        exampleEn: 'I learn new German vocabulary every day.'
      },
      {
        infinitive: 'studieren',
        type: 'regular',
        grammar: '+ Akkusativ (subject) / an + Dat',
        whenToUse: 'Enrolled in and studying a subject at university/college.',
        example: 'Meine Schwester studiert in Hamburg Medizin.',
        exampleEn: 'My sister studies medicine in Hamburg.'
      },
      {
        infinitive: 'üben',
        type: 'regular',
        grammar: '+ Akkusativ / für + Akk',
        whenToUse: 'Practising repeatedly to get better (piano, pronunciation, grammar exercises).',
        example: 'Du übst am Klavier für das Konzert.',
        exampleEn: 'You are practising on the piano for the concert.'
      },
      {
        infinitive: 'unterrichten',
        type: 'regular',
        grammar: 'inseparable • + Akk (subject/students)',
        whenToUse: 'Teaching a school subject or class as a teacher/instructor.',
        example: 'Herr Weber unterrichtet dienstags Mathematik.',
        exampleEn: 'Mr Weber teaches mathematics on Tuesdays.'
      },
      {
        infinitive: 'lehren',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'More formal/academic (used at universities or for life lessons: "die Geschichte lehrt uns...").',
        example: 'Professor Klein lehrt Geschichte an der Universität.',
        exampleEn: 'Professor Klein teaches history at the university.'
      }
    ]
  },
  {
    id: 'syn_begin_end',
    meaning: 'to start / begin & to stop / end',
    category: 'School, learning & work',
    tip: '"anfangen" and "aufhören" are separable and everyday; "beginnen" and "beenden" are inseparable and slightly more formal.',
    verbs: [
      {
        infinitive: 'anfangen',
        type: 'irregular (strong)',
        grammar: 'separable (an-) • mit + Dat',
        whenToUse: 'Everyday word for starting work, school, a film, or a hobby.',
        example: 'Der Unterricht fängt um acht Uhr an.',
        exampleEn: 'Class starts at eight o’clock.'
      },
      {
        infinitive: 'beginnen',
        type: 'irregular (strong)',
        grammar: 'inseparable • mit + Dat',
        whenToUse: 'Slightly more formal/written equivalent of "anfangen" (events, concerts, seasons).',
        example: 'Das Konzert beginnt gleich mit Mozart.',
        exampleEn: 'The concert is about to begin with Mozart.'
      },
      {
        infinitive: 'aufhören',
        type: 'regular',
        grammar: 'separable (auf-) • mit + Dat / zu + Inf',
        whenToUse: 'Stopping an ongoing activity or habit (smoking, raining, talking).',
        example: 'Der Regen hat endlich aufgehört.',
        exampleEn: 'The rain has finally stopped.'
      },
      {
        infinitive: 'beenden',
        type: 'regular',
        grammar: 'inseparable • + Akkusativ',
        whenToUse: 'Actively finishing/ending something (a meeting, relationship, studies, call).',
        example: 'Der Chef hat die Besprechung pünktlich beendet.',
        exampleEn: 'The boss ended the meeting on time.'
      },
      {
        infinitive: 'enden',
        type: 'regular',
        grammar: 'intransitive (no object)',
        whenToUse: 'When something comes to an end on its own (a course, film, street, word).',
        example: 'Der Kurs endet am Freitag mit einem Test.',
        exampleEn: 'The course ends on Friday with a test.'
      }
    ]
  },
  {
    id: 'syn_look_watch',
    meaning: 'to see / look at / watch',
    category: 'Leisure, sport & culture',
    tip: '"sehen" is passive perception (your eyes see it); "ansehen" and "anschauen" are intentional watching/looking.',
    verbs: [
      {
        infinitive: 'sehen',
        type: 'irregular (strong)',
        grammar: '+ Akkusativ',
        whenToUse: 'Simply seeing something with your eyes (without necessarily focusing intentionally).',
        example: 'Vom Fenster sehen wir die hohen Berge.',
        exampleEn: 'From the window we see the high mountains.'
      },
      {
        infinitive: 'ansehen',
        type: 'irregular (strong)',
        grammar: 'separable (an-) + Akkusativ',
        whenToUse: 'Intentionally watching or looking closely at a movie, photo, or person.',
        example: 'Wir sehen uns heute einen neuen Film an.',
        exampleEn: 'We are watching a new film today.'
      },
      {
        infinitive: 'anschauen',
        type: 'regular',
        grammar: 'separable (an-) + Akkusativ',
        whenToUse: 'Very common (especially Southern Germany/Austria/Switzerland) synonym of "ansehen".',
        example: 'Schaut euch mal dieses Foto an!',
        exampleEn: 'Have a look at this photo!'
      },
      {
        infinitive: 'fernsehen',
        type: 'irregular (strong)',
        grammar: 'separable (fern-) • no object',
        whenToUse: 'Specifically watching television (as an activity on its own).',
        example: 'Mein Opa sieht abends gern fern.',
        exampleEn: 'My grandpa likes watching TV in the evening.'
      },
      {
        infinitive: 'besichtigen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Touring or sightseeing a museum, castle, church, or city as a visitor.',
        example: 'Die Touristen besichtigen das alte Schloss.',
        exampleEn: 'The tourists are touring the old castle.'
      }
    ]
  },
  {
    id: 'syn_bring_take_fetch',
    meaning: 'to bring / take along / pick up / fetch',
    category: 'Travel & transport',
    tip: '"bringen" moves toward the listener/place; "nehmen" moves away with you; "holen" means going somewhere to bring something back.',
    verbs: [
      {
        infinitive: 'bringen',
        type: 'irregular (mixed)',
        grammar: '+ Dativ + Akkusativ',
        whenToUse: 'Carrying/delivering something to someone or to the speaker’s location.',
        example: 'Kannst du mir eine Tasse Tee bringen?',
        exampleEn: 'Can you bring me a cup of tea?'
      },
      {
        infinitive: 'mitbringen',
        type: 'irregular (mixed)',
        grammar: 'separable (mit-) + Akk',
        whenToUse: 'Bringing something/someone WITH you when arriving at a destination/party.',
        example: 'Ich bringe einen Kuchen zur Party mit.',
        exampleEn: 'I am bringing a cake along to the party.'
      },
      {
        infinitive: 'mitnehmen',
        type: 'irregular (strong)',
        grammar: 'separable (mit-) + Akk',
        whenToUse: 'Taking something/someone WITH you when leaving your current spot.',
        example: 'Nimm deinen Regenschirm mit, es regnet!',
        exampleEn: 'Take your umbrella with you, it’s raining!'
      },
      {
        infinitive: 'holen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Going to get something and bringing it back (bread from bakery, water from kitchen).',
        example: 'Lukas holt morgens frische Brötchen.',
        exampleEn: 'Lukas fetches fresh bread rolls in the morning.'
      },
      {
        infinitive: 'abholen',
        type: 'regular',
        grammar: 'separable (ab-) + Akk',
        whenToUse: 'Picking up a person (at station/school) or collecting a parcel/ticket.',
        example: 'Ich hole dich um acht Uhr vom Bahnhof ab.',
        exampleEn: 'I will pick you up from the station at eight.'
      }
    ]
  },
  {
    id: 'syn_travel_go_walk',
    meaning: 'to go / walk / run / travel',
    category: 'Travel & transport',
    tip: '"gehen" is on foot, "fahren" is by vehicle/wheels, "reisen" is travelling, and "verreisen" specifically means going away on a trip.',
    verbs: [
      {
        infinitive: 'gehen',
        type: 'irregular (strong)',
        grammar: 'Perfekt: sein',
        whenToUse: 'Walking on foot, or general going to school/work/cinema.',
        example: 'Ich gehe nach der Arbeit in den Park.',
        exampleEn: 'I walk to the park after work.'
      },
      {
        infinitive: 'fahren',
        type: 'irregular (strong)',
        grammar: 'Perfekt: sein',
        whenToUse: 'Travelling or going anywhere by car, bus, train, bike, or boat.',
        example: 'Mein Vater fährt jeden Tag mit dem Auto zur Arbeit.',
        exampleEn: 'My father drives to work by car every day.'
      },
      {
        infinitive: 'laufen',
        type: 'irregular (strong)',
        grammar: 'Perfekt: sein',
        whenToUse: 'Jogging/running OR walking briskly (in everyday German, often used for walking!).',
        example: 'Lukas läuft jeden Morgen durch den Wald.',
        exampleEn: 'Lukas runs through the forest every morning.'
      },
      {
        infinitive: 'rennen',
        type: 'irregular (mixed)',
        grammar: 'Perfekt: sein',
        whenToUse: 'Sprinting or running fast/racing (faster than "laufen").',
        example: 'Die Kinder rennen fröhlich zum Spielplatz.',
        exampleEn: 'The children race happily to the playground.'
      },
      {
        infinitive: 'reisen',
        type: 'regular',
        grammar: 'Perfekt: sein',
        whenToUse: 'General travelling through countries/regions.',
        example: 'Wir reisen im Sommer durch Italien.',
        exampleEn: 'We are travelling through Italy in summer.'
      },
      {
        infinitive: 'verreisen',
        type: 'regular',
        grammar: 'inseparable • Perfekt: sein',
        whenToUse: 'Leaving home to go away on a holiday/trip.',
        example: 'Meine Tante ist für zwei Wochen ans Meer verreist.',
        exampleEn: 'My aunt went away to the seaside for two weeks.'
      }
    ]
  },
  {
    id: 'syn_get_lost',
    meaning: 'to get lost',
    category: 'Travel & transport',
    tip: 'Both are reflexive with "sich": "sich verlaufen" is specifically on foot, whereas "sich verirren" works for any kind of getting lost.',
    verbs: [
      {
        infinitive: 'sich verlaufen',
        type: 'irregular (strong)',
        grammar: 'reflexive • inseparable',
        whenToUse: 'Getting lost while walking on foot in a city, building, or forest (by car it’s "sich verfahren").',
        example: 'Ich habe mich in der Altstadt verlaufen.',
        exampleEn: 'I got lost (walking) in the old town.'
      },
      {
        infinitive: 'sich verirren',
        type: 'regular',
        grammar: 'reflexive • inseparable',
        whenToUse: 'General word for losing your way (in woods, mountains, or metaphorically).',
        example: 'Ohne Karte haben wir uns im Wald verirrt.',
        exampleEn: 'Without a map we got lost in the forest.'
      }
    ]
  },
  {
    id: 'syn_wake_get_up',
    meaning: 'to wake up / get up',
    category: 'Daily routine & household',
    tip: 'You wake up ("aufwachen") when your eyes open; someone else wakes you ("wecken"); you get out of bed ("aufstehen").',
    verbs: [
      {
        infinitive: 'aufwachen',
        type: 'regular',
        grammar: 'separable (auf-) • Perfekt: sein',
        whenToUse: 'Intransitive: waking up on your own from sleep.',
        example: 'Ich wache werktags um sieben Uhr auf.',
        exampleEn: 'I wake up at seven o’clock on weekdays.'
      },
      {
        infinitive: 'wecken',
        type: 'regular',
        grammar: 'transitive + Akkusativ • haben',
        whenToUse: 'Waking SOMEONE ELSE up (alarm clock, parent, noise).',
        example: 'Der Wecker weckt mich jeden Tag um sechs Uhr.',
        exampleEn: 'The alarm clock wakes me up at six every day.'
      },
      {
        infinitive: 'aufstehen',
        type: 'irregular (strong)',
        grammar: 'separable (auf-) • Perfekt: sein',
        whenToUse: 'Physically getting out of bed or standing up from a chair.',
        example: 'Wir stehen morgens sehr zeitig auf.',
        exampleEn: 'We get up very early in the morning.'
      }
    ]
  },
  {
    id: 'syn_wash_clean',
    meaning: 'to wash / wash up / clean',
    category: 'Daily routine & household',
    tip: '"abwaschen" and "spülen" are for dishes; "waschen" is for clothes/fruit/hands; "putzen" is for cleaning rooms, windows, or teeth.',
    verbs: [
      {
        infinitive: 'abwaschen',
        type: 'irregular (strong)',
        grammar: 'separable (ab-)',
        whenToUse: 'Washing up dishes and cutlery after a meal.',
        example: 'Nach dem Essen wäschst du das Geschirr ab.',
        exampleEn: 'After eating you wash up the dishes.'
      },
      {
        infinitive: 'spülen',
        type: 'regular',
        grammar: '+ Akkusativ / intransitive',
        whenToUse: 'Rinsing or washing dishes/pots (also what a dishwasher "Spülmaschine" does!).',
        example: 'Ich spüle nach dem Kochen die Töpfe.',
        exampleEn: 'I wash up the pots after cooking.'
      },
      {
        infinitive: 'waschen',
        type: 'irregular (strong)',
        grammar: '+ Akk (or reflexive: sich waschen)',
        whenToUse: 'Washing laundry, hair, fruit, or washing yourself ("sich waschen").',
        example: 'Am Samstag wasche ich meine Pullover.',
        exampleEn: 'On Saturday I wash my jumpers.'
      },
      {
        infinitive: 'putzen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Cleaning surfaces, rooms, windows, shoes, or brushing teeth ("Zähne putzen").',
        example: 'Wir putzen am Wochenende das Badezimmer.',
        exampleEn: 'We clean the bathroom at the weekend.'
      }
    ]
  },
  {
    id: 'syn_clothes_move',
    meaning: 'to dress / undress / move house (ziehen-family)',
    category: 'Daily routine & household',
    tip: 'Reflexive ("sich anziehen/ausziehen/umziehen") = clothes + haben! Non-reflexive "einziehen/ausziehen/umziehen" = moving apartments + sein!',
    verbs: [
      {
        infinitive: 'sich anziehen',
        type: 'irregular (strong)',
        grammar: 'separable + reflexive • haben',
        whenToUse: 'Getting dressed (or "etwas anziehen" = putting on a specific item of clothing).',
        example: 'Das Kind zieht sich morgens schnell an.',
        exampleEn: 'The child gets dressed quickly in the morning.'
      },
      {
        infinitive: 'sich ausziehen',
        type: 'irregular (strong)',
        grammar: 'separable + reflexive • haben',
        whenToUse: 'Getting undressed (non-reflexive "etwas ausziehen" = taking off a coat/shoes, with "haben").',
        example: 'Nach dem Sport zieht er sich in der Kabine aus.',
        exampleEn: 'After sport he gets undressed in the changing room.'
      },
      {
        infinitive: 'ausziehen',
        type: 'irregular (strong)',
        grammar: 'separable • sein (move) / haben (clothes)',
        whenToUse: 'With "sein": moving out of an apartment. With "haben" + clothing item: taking off clothes.',
        example: 'Wir sind letzten Monat aus der alten Wohnung ausgezogen.',
        exampleEn: 'We moved out of the old flat last month.'
      },
      {
        infinitive: 'einziehen',
        type: 'irregular (strong)',
        grammar: 'separable • Perfekt: sein',
        whenToUse: 'Moving INTO a new home or apartment.',
        example: 'Unsere neuen Nachbarn sind gestern eingezogen.',
        exampleEn: 'Our new neighbours moved in yesterday.'
      },
      {
        infinitive: 'sich umziehen',
        type: 'irregular (strong)',
        grammar: 'separable + reflexive • haben',
        whenToUse: 'Changing into different clothes.',
        example: 'Wir ziehen uns vor dem Theater festlich um.',
        exampleEn: 'We change into smart clothes before the theatre.'
      },
      {
        infinitive: 'umziehen',
        type: 'irregular (strong)',
        grammar: 'separable (no sich!) • Perfekt: sein',
        whenToUse: 'Moving house to a new address or city.',
        example: 'Meine Schwester ist nach Köln umgezogen.',
        exampleEn: 'My sister moved to Cologne.'
      }
    ]
  },
  {
    id: 'syn_complain',
    meaning: 'to complain / scold',
    category: 'Feelings, thoughts & social life',
    tip: '"sich beschweren" is an official/direct complaint (hotel, shop, boss); "sich beklagen" is expressing dissatisfaction/lamenting.',
    verbs: [
      {
        infinitive: 'sich beschweren',
        type: 'regular',
        grammar: 'reflexive • über + Akk / bei + Dat',
        whenToUse: 'Making a formal or direct complaint about bad service, noise, or a product.',
        example: 'Der Kunde beschwert sich über den Lärm.',
        exampleEn: 'The customer is complaining about the noise.'
      },
      {
        infinitive: 'sich beklagen',
        type: 'regular',
        grammar: 'reflexive • über + Akk',
        whenToUse: 'Voicing dissatisfaction, moaning, or lamenting (slightly softer or literary).',
        example: 'Niemand hat sich über das Essen beklagt.',
        exampleEn: 'Nobody complained about the food.'
      },
      {
        infinitive: 'schimpfen',
        type: 'regular',
        grammar: 'über / auf + Akk / mit + Dat',
        whenToUse: 'Grumbling angrily or scolding someone loudly.',
        example: 'Der Trainer schimpft über die Fehler.',
        exampleEn: 'The coach is grumbling about the mistakes.'
      }
    ]
  },
  {
    id: 'syn_advise_recommend',
    meaning: 'to advise / recommend',
    category: 'Feelings, thoughts & social life',
    tip: '"raten" takes Dativ ("Ich rate dir..."), while "beraten" takes Akkusativ ("Ich berate dich").',
    verbs: [
      {
        infinitive: 'raten',
        type: 'irregular (strong)',
        grammar: '+ Dativ (person) + zu + Dat',
        whenToUse: 'Giving personal advice to someone (also means "to guess" a riddle/number).',
        example: 'Der Arzt rät mir zu mehr Ruhe.',
        exampleEn: 'The doctor advises me to get more rest.'
      },
      {
        infinitive: 'beraten',
        type: 'irregular (strong)',
        grammar: 'inseparable + Akkusativ (person)',
        whenToUse: 'Professional consultation or advising a customer/client.',
        example: 'Der Verkäufer hat uns sehr gut beraten.',
        exampleEn: 'The salesperson advised us very well.'
      },
      {
        infinitive: 'empfehlen',
        type: 'irregular (strong)',
        grammar: '+ Dativ (person) + Akkusativ (thing)',
        whenToUse: 'Recommending a dish, film, hotel, or book.',
        example: 'Der Kellner empfiehlt uns die Tagessuppe.',
        exampleEn: 'The waiter recommends the soup of the day to us.'
      }
    ]
  },
  {
    id: 'syn_live',
    meaning: 'to live / reside',
    category: 'Daily routine & household',
    tip: 'Use "wohnen" for your home/city/address; use "leben" for being alive, lifestyle, or living in a country/era.',
    verbs: [
      {
        infinitive: 'wohnen',
        type: 'regular',
        grammar: 'in / auf / bei + Dativ',
        whenToUse: 'Specifically residing at an address, flat, street, or city.',
        example: 'Ich wohne seit zwei Jahren in München.',
        exampleEn: 'I have lived in Munich for two years.'
      },
      {
        infinitive: 'leben',
        type: 'regular',
        grammar: 'in + Dativ / adverb',
        whenToUse: 'Being alive, way of life ("gesund leben"), or living in a country/period.',
        example: 'Meine Großeltern leben auf dem Land.',
        exampleEn: 'My grandparents live in the countryside.'
      }
    ]
  },
  {
    id: 'syn_eat_animals',
    meaning: 'to eat',
    category: 'Food & cooking',
    tip: 'Never use "fressen" for people unless you intentionally want to sound rude (like "stuffing one’s face")!',
    verbs: [
      {
        infinitive: 'essen',
        type: 'irregular (strong)',
        grammar: '+ Akkusativ • humans',
        whenToUse: 'Always used for humans eating food.',
        example: 'Du isst mittags gern eine warme Suppe.',
        exampleEn: 'You like to eat a warm soup at midday.'
      },
      {
        infinitive: 'fressen',
        type: 'irregular (strong)',
        grammar: '+ Akkusativ • animals',
        whenToUse: 'Standard polite word for animals eating.',
        example: 'Der Hund frisst morgens sein Futter.',
        exampleEn: 'The dog eats his food in the morning.'
      }
    ]
  },
  {
    id: 'syn_hear_listen',
    meaning: 'to hear / listen',
    category: 'Basic & auxiliary verbs, general actions',
    tip: '"hören" is hearing/listening to music; "zuhören" is paying close attention to someone speaking (+ Dativ).',
    verbs: [
      {
        infinitive: 'hören',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Hearing a sound or listening to music/radio.',
        example: 'Ich höre morgens gern klassische Musik.',
        exampleEn: 'I like listening to classical music in the morning.'
      },
      {
        infinitive: 'zuhören',
        type: 'regular',
        grammar: 'separable (zu-) + Dativ',
        whenToUse: 'Listening attentively to a person (teacher, friend, speaker).',
        example: 'Die Schüler hören dem Lehrer aufmerksam zu.',
        exampleEn: 'The pupils listen attentively to the teacher.'
      }
    ]
  },
  {
    id: 'syn_meet',
    meaning: 'to meet',
    category: 'Feelings, thoughts & social life',
    tip: 'Use "treffen" for bumping into someone or hitting a target; use "sich treffen (mit)" for an arranged meetup.',
    verbs: [
      {
        infinitive: 'treffen',
        type: 'irregular (strong)',
        grammar: '+ Akkusativ',
        whenToUse: 'Meeting someone (often by chance) or hitting a target/goal.',
        example: 'Ich habe gestern zufällig meinen alten Lehrer getroffen.',
        exampleEn: 'I bumped into my old teacher yesterday.'
      },
      {
        infinitive: 'sich treffen',
        type: 'irregular (strong)',
        grammar: 'reflexive • mit + Dativ',
        whenToUse: 'Meeting up intentionally with friends/colleagues at a set time/place.',
        example: 'Wir treffen uns am Freitag im Stadtzentrum.',
        exampleEn: 'We are meeting up on Friday in the city centre.'
      }
    ]
  },
  {
    id: 'syn_check_examine',
    meaning: 'to check / examine / correct',
    category: 'School, learning & work',
    tip: 'Doctors "untersuchen" patients; inspectors/tickets use "kontrollieren"; exams/devices use "prüfen"; teachers "korrigieren" mistakes.',
    verbs: [
      {
        infinitive: 'kontrollieren',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Checking tickets, passports, quality, or verifying something is in order.',
        example: 'Der Schaffner kontrolliert im Zug die Fahrkarten.',
        exampleEn: 'The conductor checks the tickets on the train.'
      },
      {
        infinitive: 'prüfen',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Testing/inspecting thoroughly (safety, facts, heating, or examining a student).',
        example: 'Der Techniker prüft heute die Heizung.',
        exampleEn: 'The technician is inspecting the heating today.'
      },
      {
        infinitive: 'untersuchen',
        type: 'regular',
        grammar: 'inseparable + Akkusativ',
        whenToUse: 'Medical examination by a doctor, or police/scientific investigation.',
        example: 'Der Arzt untersucht mein Knie.',
        exampleEn: 'The doctor examines my knee.'
      },
      {
        infinitive: 'korrigieren',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Marking/fixing errors in homework, essays, or text.',
        example: 'Die Lehrerin korrigiert unsere Hefte.',
        exampleEn: 'The teacher is correcting our notebooks.'
      },
      {
        infinitive: 'verbessern',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Making something better (pronunciation, skills) or correcting a mistake.',
        example: 'Durch Übung verbessere ich meine Aussprache.',
        exampleEn: 'Through practice I improve my pronunciation.'
      }
    ]
  },
  {
    id: 'syn_rent',
    meaning: 'to rent / rent out',
    category: 'Daily routine & household',
    tip: '"mieten" = you pay rent (tenant); "vermieten" = you own it and receive rent (landlord).',
    verbs: [
      {
        infinitive: 'mieten',
        type: 'regular',
        grammar: '+ Akkusativ',
        whenToUse: 'Renting a flat, car, or bike as the tenant/customer.',
        example: 'Wir mieten ab Mai eine kleine Wohnung in Berlin.',
        exampleEn: 'We are renting a small flat in Berlin from May.'
      },
      {
        infinitive: 'vermieten',
        type: 'regular',
        grammar: 'inseparable • an + Akk',
        whenToUse: 'Renting out a property or room as the owner/landlord.',
        example: 'Herr Becker vermietet ein Zimmer an Studenten.',
        exampleEn: 'Mr Becker rents out a room to students.'
      }
    ]
  },
  {
    id: 'syn_happen',
    meaning: 'to happen / take place',
    category: 'Basic & auxiliary verbs, general actions',
    tip: 'Accidents or surprises "passieren"; planned events like concerts or meetings "finden statt".',
    verbs: [
      {
        infinitive: 'passieren',
        type: 'regular',
        grammar: 'Perfekt: sein (+ Dativ)',
        whenToUse: 'Unplanned occurrences, accidents, or unexpected events.',
        example: 'Was ist gestern auf der Straße passiert?',
        exampleEn: 'What happened on the street yesterday?'
      },
      {
        infinitive: 'stattfinden',
        type: 'irregular (strong)',
        grammar: 'separable (statt-) • haben',
        whenToUse: 'Scheduled or organised events (conferences, concerts, classes, matches).',
        example: 'Die Konferenz findet morgen im Rathaus statt.',
        exampleEn: 'The conference takes place tomorrow in the town hall.'
      }
    ]
  },
  {
    id: 'syn_lose_forget',
    meaning: 'to forget / to lose',
    category: 'Feelings, thoughts & social life',
    tip: 'Careful! "vergessen" = left in your memory or left behind intentionally/absentmindedly; "verlieren" = misplaced/lost a game.',
    verbs: [
      {
        infinitive: 'vergessen',
        type: 'irregular (strong)',
        grammar: 'inseparable + Akk',
        whenToUse: 'Forgetting a name, birthday, or leaving your keys/umbrella behind at home.',
        example: 'Du hast zu Hause deinen Schlüssel vergessen.',
        exampleEn: 'You forgot your key at home.'
      },
      {
        infinitive: 'verlieren',
        type: 'irregular (strong)',
        grammar: 'inseparable + Akk',
        whenToUse: 'Losing something so you no longer have it, or losing a match/race.',
        example: 'Ich habe im Zug meinen Schirm verloren.',
        exampleEn: 'I lost my umbrella on the train.'
      }
    ]
  }
];

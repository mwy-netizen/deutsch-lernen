/* Extra course content: unit transfer tasks, graded stories and weekly real-life missions.
   All German is original. Loaded after content.js; adds to window.NL. */
(function () {
  const NL = window.NL;

  // Step 7 of every unit: use the unit's German in a new situation, with a change of plan halfway.
  // who: the other person; open: what they say first; twist: what changes; m1/m2: model answers.
  NL.transfer = {
    u1: { title: 'Registering at the Bürgeramt', who: 'a clerk at the Bürgeramt in Leipzig',
      sit: 'You have an appointment at the Bürgeramt to register your new address. The clerk asks for your details.',
      goals: ['Say your name, where you come from and your new address', 'Say since when you live there', 'React when a document is missing and ask what to do'],
      open: 'Guten Tag. Sie möchten sich anmelden? Wie ist Ihr Name, bitte?',
      twist: 'Ich brauche noch die Wohnungsgeberbestätigung. Die fehlt leider.',
      m1: 'Guten Tag. Ja, ich möchte mich anmelden. Ich heiße Daniel Costa und ich komme aus Portugal. Ich wohne seit Montag in der Kastanienstraße 8, im dritten Stock.',
      m2: 'Oh, das tut mir leid. Mein Vermieter schickt sie mir heute. Kann ich morgen wiederkommen? Brauche ich einen neuen Termin?' },
    u2: { title: 'At the bakery, something is sold out', who: 'a shop assistant at a bakery',
      sit: 'It is Saturday morning. You want to buy bread rolls and a cake for a visit at your neighbour\'s. You have a card and five euros in cash.',
      goals: ['Ask for two things with an amount', 'Choose something else when it is sold out', 'Pay when the card machine does not work'],
      open: 'Guten Morgen! Was darf es sein?',
      twist: 'Der Apfelkuchen ist leider aus. Und unser Kartengerät geht heute nicht, nur Barzahlung.',
      m1: 'Guten Morgen. Ich hätte gern sechs Brötchen und einen Apfelkuchen, bitte.',
      m2: 'Oh, schade. Dann nehme ich vier Stück Käsekuchen. Was macht das zusammen? Ich habe nur fünf Euro bar. Reicht das?' },
    u3: { title: 'The viewing is moved', who: 'Herr Wagner, the landlord, on the phone',
      sit: 'You have a flat viewing on Wednesday at 5 pm. Herr Wagner calls you.',
      goals: ['Confirm who you are and the viewing', 'Agree on a new day and time', 'Ask one question about the flat'],
      open: 'Guten Tag, hier ist Wagner. Wir haben am Mittwoch um 17 Uhr einen Besichtigungstermin, richtig?',
      twist: 'Leider kann ich am Mittwoch nicht. Geht es auch am Donnerstag?',
      m1: 'Guten Tag, Herr Wagner. Ja, genau, am Mittwoch um 17 Uhr in der Goethestraße.',
      m2: 'Am Donnerstag kann ich ab 16 Uhr. Passt Ihnen 17 Uhr? Und noch eine Frage: Hat die Wohnung einen Keller?' },
    u4: { title: 'At the pharmacy', who: 'a pharmacist',
      sit: 'You have had a cold for two days. You go to the pharmacy and want something for your throat and your headache.',
      goals: ['Say what is wrong and since when', 'Ask how often to take the medicine', 'React when the medicine needs a prescription'],
      open: 'Guten Tag, was kann ich für Sie tun?',
      twist: 'Diese Tabletten gibt es leider nur mit Rezept vom Arzt.',
      m1: 'Guten Tag. Ich habe seit zwei Tagen Halsschmerzen und Kopfschmerzen. Haben Sie etwas dagegen? Wie oft muss ich das nehmen?',
      m2: 'Ach so. Gibt es auch etwas ohne Rezept? Sonst rufe ich heute meinen Hausarzt an.' }
  };

  // Short graded stories: read for pleasure, tap words, three questions each.
  NL.stories = [
    { id: 's1', level: 'A1', story: true, title: 'Ein Fahrrad für Amira',
      text: 'Amira wohnt seit einem Monat in Leipzig. Viele Leute in Leipzig fahren Fahrrad, aber Amira hat noch kein Fahrrad.\nAm Samstag geht sie auf einen Flohmarkt. Dort gibt es viele alte Fahrräder. Ein rotes Fahrrad kostet 250 Euro. Das ist zu teuer. Ein blaues Fahrrad kostet 90 Euro. Es ist alt, aber gut.\n„Kann ich eine Runde fahren?", fragt Amira. „Natürlich", sagt der Verkäufer. Das Fahrrad fährt gut. Amira kauft das blaue Fahrrad und zwei Schlösser. „Zwei?", fragt der Verkäufer. „In Leipzig braucht man zwei", sagt Amira und lacht.',
      gloss: { fahren: 'ride, go (by vehicle)', fahrrad: 'bicycle', flohmarkt: 'flea market', alte: 'old', fahrräder: 'bicycles', rotes: 'red', teuer: 'expensive', blaues: 'blue', runde: 'round, spin', fragt: 'asks', verkäufer: 'seller', fährt: 'rides, runs', schlösser: 'locks', lacht: 'laughs' },
      qs: [['How long has Amira lived in Leipzig?', 'A week|A month|A year', 1], ['Why doesn\'t she buy the red bike?', 'It is too expensive|It is too old|It is too small', 0], ['How many locks does she buy?', 'One|Two|Three', 1]] },
    { id: 's2', level: 'A1', story: true, title: 'Kaffee bei Helga',
      text: 'Es ist Sonntag. Daniel bekommt eine Nachricht von Helga: „Kommst du um drei Uhr zum Kaffee?"\nDaniel kauft beim Bäcker einen Kuchen. Helga wohnt im zweiten Stock, direkt unter ihm. Er klingelt, und Helga macht die Tür auf. „Hallo, Daniel! Komm rein!"\nIm Wohnzimmer sitzt eine Katze auf dem Sofa. „Das ist Mimi", sagt Helga. Sie trinken Kaffee, essen Kuchen und sprechen über das Haus. Helga weiß alles über die Nachbarn. Um sechs Uhr geht Daniel nach Hause. Er ist müde, aber glücklich: Er hat drei Stunden Deutsch gesprochen!',
      gloss: { nachricht: 'message', bäcker: 'baker\'s', klingelt: 'rings the bell', macht: 'makes (macht … auf = opens)', auf: 'open (aufmachen); on', tür: 'door', sitzt: 'sits', sofa: 'sofa', weiß: 'knows', nachbarn: 'neighbours', müde: 'tired', glücklich: 'happy', stunden: 'hours', gesprochen: 'spoken' },
      qs: [['What time is the coffee?', '2 o\'clock|3 o\'clock|6 o\'clock', 1], ['What does Daniel bring?', 'Flowers|A cake|Wine', 1], ['Who is Mimi?', 'Helga\'s cat|Helga\'s daughter|A neighbour', 0]] },
    { id: 's3', level: 'A1', story: true, title: 'Ein langer Montag',
      text: 'Lina steht um halb sieben auf. Sie duscht und isst ein Brötchen mit Käse. Um halb acht geht sie zur Straßenbahn.\nAber die Straßenbahn kommt nicht: zwanzig Minuten Verspätung! Lina ruft ihre Chefin an. „Ich komme ein bisschen später", sagt sie. „Kein Problem", sagt die Chefin.\nIm Büro hat Lina drei Besprechungen. Mittags isst sie schnell einen Salat. Um sechs Uhr ist sie fertig. Zu Hause kocht sie Nudeln und schaut einen Film. Um zehn Uhr schläft sie schon.',
      gloss: { duscht: 'showers', isst: 'eats', straßenbahn: 'tram', verspätung: 'delay', chefin: 'boss (f)', später: 'later', büro: 'office', besprechungen: 'meetings', mittags: 'at lunchtime', schnell: 'quickly', salat: 'salad', fertig: 'finished', kocht: 'cooks', nudeln: 'pasta', schaut: 'watches', schläft: 'sleeps' },
      qs: [['How late is the tram?', '10 minutes|20 minutes|30 minutes', 1], ['Who does Lina call?', 'Her boss|Her mother|A colleague', 0], ['What does she cook in the evening?', 'Soup|Rice|Pasta', 2]] }
  ];

  // One real-life mission per week (optional). phrases: [German, English].
  NL.missions = [
    { t: 'Greet a neighbour in German', d: 'Say hello to a neighbour in the stairwell and add one sentence about the weather.', p: [['Guten Morgen! Wie geht es Ihnen?', 'Good morning! How are you?'], ['Schönes Wetter heute, oder?', 'Nice weather today, isn\'t it?'], ['Was für ein Regen!', 'What rain!']] },
    { t: 'Order a coffee in German', d: 'Order a drink in a café and pay, without switching to English.', p: [['Einen Kaffee, bitte.', 'A coffee, please.'], ['Mit Milch, bitte.', 'With milk, please.'], ['Zahlen, bitte!', 'The bill, please!']] },
    { t: 'Buy bread at a bakery', d: 'Ask for bread rolls and say when you are done.', p: [['Vier Brötchen, bitte.', 'Four bread rolls, please.'], ['Das ist alles.', 'That\'s everything.'], ['Kann ich mit Karte zahlen?', 'Can I pay by card?']] },
    { t: 'Ask for directions', d: 'Ask someone the way to the station, a shop or a street.', p: [['Entschuldigung, wo ist der Bahnhof?', 'Excuse me, where is the station?'], ['Ist das weit zu Fuß?', 'Is it far on foot?'], ['Vielen Dank!', 'Thank you very much!']] },
    { t: 'Listen to the news in easy German', d: 'Read and listen to one article on nachrichtenleicht.de. Write down five new words and look them up.', p: [['Was bedeutet das Wort?', 'What does the word mean?'], ['die Nachrichten', 'the news']] },
    { t: 'Ask them to keep speaking German', d: 'When someone switches to English, ask them kindly to continue in German.', p: [['Können wir Deutsch sprechen? Ich lerne Deutsch.', 'Can we speak German? I\'m learning German.'], ['Können Sie bitte langsamer sprechen?', 'Could you speak more slowly, please?']] },
    { t: 'Find something in a shop', d: 'Ask a shop assistant where you can find a product.', p: [['Wo finde ich den Reis?', 'Where can I find the rice?'], ['Haben Sie das auch in einer anderen Größe?', 'Do you have this in another size too?']] },
    { t: 'Read a product label', d: 'In the supermarket, read the German label of one product and understand the main words.', p: [['Zutaten', 'ingredients'], ['mindestens haltbar bis', 'best before'], ['enthält', 'contains']] },
    { t: 'Return your bottles', d: 'Take your Pfand bottles back to the machine and use the slip at the till.', p: [['Wo ist der Pfandautomat?', 'Where is the deposit machine?'], ['Ich habe hier noch einen Pfandbon.', 'I have a deposit slip here.']] },
    { t: 'Visit the library', d: 'Go to a public library (Stadtbibliothek) and ask about a library card or easy German books.', p: [['Ich möchte einen Bibliotheksausweis.', 'I\'d like a library card.'], ['Haben Sie Bücher in einfachem Deutsch?', 'Do you have books in easy German?']] },
    { t: 'Send a letter or parcel', d: 'Buy a stamp or send a parcel at the post office or a parcel shop.', p: [['Eine Briefmarke für Deutschland, bitte.', 'A stamp for Germany, please.'], ['Ich möchte dieses Paket schicken.', 'I\'d like to send this parcel.']] },
    { t: 'Make small talk for one minute', d: 'Talk with a colleague, neighbour or shop assistant for one minute in German.', p: [['Was machst du am Wochenende?', 'What are you doing at the weekend?'], ['Heute ist viel los, oder?', 'It\'s busy today, isn\'t it?']] }
  ];
})();

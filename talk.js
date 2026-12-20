/* Speaking and interaction content for the units.
   Per unit:
   quick:  timed free answers, 20 seconds each: [question, English, model answer]
   twist:  an unexpected turn at the end of the scripted dialogue: { say, en, opts: [[answer, fits?, why]] }
   talk:   a short conversation that reacts to what you say (no AI needed).
           nodes: id → [partner says, English, example answer, ways, default way]
           ways:  [[keywords], partner's reaction, English, next node]. The first way whose keyword is in your answer is taken;
                  if none matches, the default way is used. Keywords of 4+ letters also match longer words (arbeit → arbeite, arbeitet).
           An end node is [partner says, English].
   chunks: useful fixed phrases for this situation: [German, English, what it is for] */
window.NL_TALK = {
  u1: {
    quick: [
      ['Woher kommen Sie?', 'Where are you from?', 'Ich komme aus Polen, aus Krakau. Jetzt wohne ich in Leipzig.'],
      ['Was machen Sie beruflich?', 'What do you do for a living?', 'Ich bin Ingenieurin. Ich arbeite bei einer Firma in Leipzig.'],
      ['Seit wann wohnen Sie in Deutschland?', 'How long have you lived in Germany?', 'Ich wohne seit drei Monaten in Deutschland.']],
    twist: { say: 'Ach, übrigens: Am Donnerstag ist das Bürgeramt geschlossen. Dein Termin ist leider abgesagt.', en: 'Oh, by the way: the Bürgeramt is closed on Thursday. Unfortunately your appointment is cancelled.', opts: [
      ['Oh nein! Dann mache ich einen neuen Termin. Danke!', true, 'You react to the change and say what you will do.'],
      ['Wirklich? Wo kann ich einen neuen Termin machen?', true, 'You ask for help with the new situation.'],
      ['Super, dann bis Donnerstag!', false, 'Thursday is cancelled: react to the change.']] },
    talk: { who: 'Helga, your new neighbour, in the stairwell', start: 'a', nodes: {
      a: ['Guten Tag! Sind Sie neu hier im Haus?', 'Hello! Are you new in the building?', 'Ja, ich wohne seit Montag im dritten Stock.',
        [[['nein', 'besuch', 'freund', 'freundin', 'gast'], 'Ach so, Sie sind zu Besuch. Wie schön!', 'Oh, you\'re visiting. How nice!', 'b'],
         [['ja', 'seit', 'wohne', 'neu', 'genau', 'stock'], 'Herzlich willkommen im Haus!', 'Welcome to the building!', 'b']], 1],
      b: ['Ich bin Helga Becker. Wie heißen Sie?', 'I\'m Helga Becker. What\'s your name?', 'Ich heiße Daniel Costa.',
        [[[], 'Freut mich!', 'Nice to meet you!', 'c']], 0],
      c: ['Und woher kommen Sie?', 'And where are you from?', 'Ich komme aus Portugal.',
        [[['deutschland', 'leipzig', 'berlin', 'hamburg', 'münchen'], 'Ach, Sie sind aus Deutschland! Dann sind wir fast Nachbarn.', 'Oh, you\'re from Germany! Then we\'re almost neighbours.', 'd'],
         [['komme', 'aus'], 'Oh, wie interessant!', 'Oh, how interesting!', 'd']], 1],
      d: ['Was machen Sie beruflich?', 'What do you do for a living?', 'Ich bin Krankenpfleger.',
        [[['suche', 'keine arbeit', 'arbeitslos'], 'Viel Glück! Ich hoffe, Sie finden schnell etwas.', 'Good luck! I hope you find something soon.', 'e'],
         [['studiere', 'student', 'studentin', 'uni', 'universität', 'schule', 'kurs', 'lerne'], 'Schön! Lernen ist immer gut.', 'Nice! Learning is always good.', 'e'],
         [['bin', 'arbeite', 'arbeit', 'job', 'firma'], 'Ah, sehr gut! Ich war Lehrerin, jetzt bin ich Rentnerin.', 'Ah, very good! I was a teacher, now I\'m retired.', 'e']], 2],
      e: ['Sagen wir doch du! Ich bin Helga. Möchtest du am Sonntag einen Kaffee bei mir trinken?', 'Let\'s use du! I\'m Helga. Would you like to have coffee at my place on Sunday?', 'Ja, gern! Um wie viel Uhr?',
        [[['nein', 'leider', 'keine zeit', 'kann nicht', 'schade'], 'Kein Problem. Ein anderes Mal!', 'No problem. Another time!', 'z'],
         [['ja', 'gern', 'gerne', 'gut', 'super', 'toll', 'prima'], 'Schön! Dann komm um drei Uhr, ich wohne im zweiten Stock.', 'Lovely! Then come at three, I live on the second floor.', 'z']], 1],
      z: ['Bis Sonntag! Tschüss!', 'See you on Sunday! Bye!'] } },
    chunks: [['Freut mich!', 'Nice to meet you!', 'greeting'], ['Wie bitte? Wie heißen Sie?', 'Pardon? What\'s your name?', 'asking again'], ['Wie schreibt man das?', 'How do you spell that?', 'asking for clarity'], ['Ich spreche ein bisschen Deutsch.', 'I speak a little German.', 'explaining'], ['Sagen wir doch du!', 'Let\'s use du!', 'becoming informal'], ['Darf ich Sie etwas fragen?', 'May I ask you something?', 'starting a conversation']]
  },
  u2: {
    quick: [
      ['Wo kaufen Sie meistens ein?', 'Where do you usually shop?', 'Meistens im Supermarkt in meiner Straße. Am Samstag gehe ich auf den Wochenmarkt.'],
      ['Was kaufen Sie jede Woche?', 'What do you buy every week?', 'Ich kaufe jede Woche Brot, Milch, Käse und viel Gemüse.'],
      ['Zahlen Sie lieber bar oder mit Karte?', 'Do you prefer to pay in cash or by card?', 'Meistens mit Karte. Aber ich habe immer ein bisschen Bargeld dabei.']],
    twist: { say: 'Oh, warten Sie! Möchten Sie unseren Apfelsaft probieren? Der ist neu und kostenlos.', en: 'Oh, wait! Would you like to try our apple juice? It\'s new and free.', opts: [
      ['Ja, gern! Vielen Dank.', true, 'You accept and thank the seller.'],
      ['Nein danke, ich habe keinen Durst.', true, 'You say no politely.'],
      ['Ich hätte gern ein Kilo Tomaten.', false, 'You already have your tomatoes: answer the question about the juice.']] },
    talk: { who: 'a market seller', start: 'a', nodes: {
      a: ['Guten Morgen! Was darf es sein?', 'Good morning! What would you like?', 'Ich hätte gern ein Kilo Äpfel.',
        [[['apfel', 'äpfel', 'birne', 'birnen', 'banane', 'bananen', 'tomate', 'tomaten', 'kartoffel', 'kartoffeln', 'orange', 'orangen', 'zwiebel', 'zwiebeln', 'karotte', 'karotten', 'möhren', 'gurke', 'salat', 'obst', 'gemüse', 'kilo', 'pfund'], 'Sehr gern. Die sind heute ganz frisch.', 'With pleasure. They\'re really fresh today.', 'b'],
         [[], 'Das habe ich leider nicht. Ich habe Äpfel, Birnen und Tomaten.', 'I\'m afraid I don\'t have that. I have apples, pears and tomatoes.', 'a2']], 1],
      a2: ['Was möchten Sie?', 'What would you like?', 'Dann nehme ich Birnen.',
        [[[], 'Prima.', 'Great.', 'b']], 0],
      b: ['Wie viel möchten Sie?', 'How much would you like?', 'Ein Kilo, bitte.',
        [[[], 'Bitte schön.', 'Here you are.', 'c']], 0],
      c: ['Sonst noch etwas?', 'Anything else?', 'Nein danke, das ist alles. Was macht das?',
        [[['nein', 'alles', 'nichts', 'das wars', 'das war\'s'], 'Das macht vier Euro zwanzig.', 'That\'s four euros twenty.', 'd'],
         [['ja', 'auch', 'noch', 'gern'], 'Gern, das packe ich ein. Das macht zusammen sechs Euro.', 'Sure, I\'ll pack that. That\'s six euros altogether.', 'd']], 1],
      d: ['Zahlen Sie bar oder mit Karte?', 'Are you paying in cash or by card?', 'Mit Karte, bitte.',
        [[['karte', 'kreditkarte', 'ec', 'handy', 'telefon'], 'Tut mir leid, wir nehmen nur Bargeld. Gibt es ein Problem?', 'Sorry, we only take cash. Is there a problem?', 'e'],
         [['bar', 'bargeld', 'cash', 'euro', 'münzen'], 'Danke schön. Und hier ist Ihr Wechselgeld.', 'Thank you. And here\'s your change.', 'z']], 1],
      e: ['Am Markt, neben der Apotheke, ist ein Geldautomat. Oder haben Sie doch Bargeld?', 'There\'s a cash machine at the market square, next to the pharmacy. Or do you have cash after all?', 'Ich gehe schnell zum Geldautomaten und komme gleich zurück.',
        [[['geldautomat', 'automat', 'hole', 'komme', 'zurück', 'gleich'], 'Kein Problem, ich lege die Äpfel zur Seite.', 'No problem, I\'ll put the apples aside.', 'z'],
         [['bargeld', 'bar', 'hier', 'bitte', 'habe'], 'Wunderbar, danke! Hier ist Ihr Wechselgeld.', 'Wonderful, thanks! Here\'s your change.', 'z']], 1],
      z: ['Vielen Dank und ein schönes Wochenende!', 'Thank you very much and have a nice weekend!'] } },
    chunks: [['Ich hätte gern …', 'I\'d like …', 'ordering'], ['Was kostet das?', 'How much is that?', 'asking the price'], ['Das ist alles.', 'That\'s everything.', 'finishing your order'], ['Kann ich mit Karte zahlen?', 'Can I pay by card?', 'paying'], ['Haben Sie das auch in Bio?', 'Do you have that in organic too?', 'asking about products'], ['Ich brauche keine Tüte, danke.', 'I don\'t need a bag, thanks.', 'saying no politely']]
  },
  u3: {
    quick: [
      ['Wie ist Ihre Wohnung?', 'What is your flat like?', 'Meine Wohnung ist klein, aber hell. Sie hat zwei Zimmer, eine Küche und einen Balkon.'],
      ['Wohnen Sie allein oder in einer WG?', 'Do you live alone or in a shared flat?', 'Ich wohne allein. Aber früher habe ich in einer WG gewohnt.'],
      ['Was ist Ihr Lieblingszimmer?', 'What is your favourite room?', 'Mein Lieblingszimmer ist die Küche. Dort koche ich gern mit Freunden.']],
    twist: { say: 'Ach, eine Sache noch: Im Haus sind Haustiere leider doch nicht erlaubt. Ist das ein Problem?', en: 'Oh, one more thing: pets are not allowed in the building after all. Is that a problem?', opts: [
      ['Ja, das ist ein Problem. Ich habe eine Katze. Dann nehme ich die Wohnung leider nicht.', true, 'You explain the problem and decide.'],
      ['Hm. Kann ich mit der Hausverwaltung sprechen? Meine Katze ist sehr ruhig.', true, 'You look for a solution.'],
      ['Toll, dann ziehe ich mit meiner Katze am ersten Mai ein!', false, 'The cat is not allowed: react to the change.']] },
    talk: { who: 'Herr Wagner, the landlord, at a flat viewing', start: 'a', nodes: {
      a: ['Guten Tag! Kommen Sie rein. Haben Sie die Wohnung gut gefunden?', 'Hello! Come in. Did you find the flat all right?', 'Ja, danke. Die Straße ist sehr schön.',
        [[['nein', 'schwer', 'lange', 'verlaufen', 'problem'], 'Oh, das tut mir leid. Jetzt sind Sie ja hier!', 'Oh, I\'m sorry. Well, you\'re here now!', 'b'],
         [['ja', 'gut', 'kein problem', 'leicht', 'schön', 'danke'], 'Wunderbar.', 'Wonderful.', 'b']], 1],
      b: ['Hier ist das Wohnzimmer, und links ist die Küche. Haben Sie Fragen?', 'Here\'s the living room, and on the left is the kitchen. Do you have any questions?', 'Ja. Wie hoch ist die Miete?',
        [[['miete', 'kosten', 'kostet', 'teuer', 'preis', 'euro'], 'Die Kaltmiete ist 520 Euro, plus 130 Euro Nebenkosten.', 'The basic rent is 520 euros, plus 130 euros of additional costs.', 'c'],
         [['balkon', 'garten', 'keller'], 'Ja, es gibt einen Balkon und einen Keller.', 'Yes, there is a balcony and a cellar.', 'c'],
         [['frei', 'wann', 'einziehen', 'ab'], 'Die Wohnung ist ab dem ersten Mai frei.', 'The flat is available from the first of May.', 'c']], 0],
      c: ['Und was machen Sie beruflich?', 'And what do you do for a living?', 'Ich bin Grafikerin. Ich arbeite bei einer Agentur.',
        [[['studiere', 'student', 'studentin', 'ausbildung', 'kurs'], 'Ah, Sie studieren. Haben Sie eine Bürgschaft von Ihren Eltern?', 'Ah, you\'re a student. Do you have a guarantee from your parents?', 'd'],
         [['bin', 'arbeite', 'arbeit', 'firma', 'job', 'stelle'], 'Sehr gut. Können Sie mir bitte Ihre letzten drei Gehaltsabrechnungen schicken?', 'Very good. Could you send me your last three payslips, please?', 'd']], 1],
      d: ['Haben Sie Haustiere?', 'Do you have any pets?', 'Ja, ich habe eine Katze.',
        [[['nein', 'keine', 'kein'], 'Gut.', 'Good.', 'e'],
         [['ja', 'katze', 'hund', 'vogel', 'hamster', 'fisch'], 'Eine Katze ist kein Problem, aber bitte keinen großen Hund.', 'A cat is no problem, but no big dog, please.', 'e']], 0],
      e: ['Möchten Sie die Wohnung nehmen?', 'Would you like to take the flat?', 'Ja, sehr gern!',
        [[['nein', 'überlegen', 'nachdenken', 'noch nicht', 'vielleicht'], 'Natürlich, überlegen Sie in Ruhe. Rufen Sie mich bis Freitag an.', 'Of course, take your time. Call me by Friday.', 'z'],
         [['ja', 'gern', 'gerne', 'sehr', 'nehme'], 'Wunderbar! Dann schicke ich Ihnen den Mietvertrag per E-Mail.', 'Wonderful! Then I\'ll send you the tenancy agreement by e-mail.', 'z']], 1],
      z: ['Vielen Dank für Ihren Besuch. Auf Wiedersehen!', 'Thank you for coming. Goodbye!'] } },
    chunks: [['Wie hoch ist die Miete?', 'How high is the rent?', 'asking about money'], ['Sind die Nebenkosten inklusive?', 'Are the additional costs included?', 'asking about costs'], ['Ab wann ist die Wohnung frei?', 'From when is the flat available?', 'asking about dates'], ['Darf ich mir das Bad ansehen?', 'May I have a look at the bathroom?', 'asking to see something'], ['Ich melde mich bis Freitag.', 'I\'ll get back to you by Friday.', 'ending politely'], ['Ich interessiere mich für die Wohnung.', 'I\'m interested in the flat.', 'starting']]
  },
  u4: {
    quick: [
      ['Was machen Sie, wenn Sie krank sind?', 'What do you do when you are ill?', 'Ich bleibe zu Hause und trinke viel Tee. Wenn es schlimm ist, rufe ich beim Hausarzt an.'],
      ['Wie oft gehen Sie zum Arzt?', 'How often do you go to the doctor?', 'Nicht so oft. Vielleicht zweimal im Jahr, zum Beispiel zum Zahnarzt.'],
      ['Was haben Sie zuletzt in der Apotheke gekauft?', 'What did you last buy at the pharmacy?', 'Ich habe Tabletten gegen Kopfschmerzen gekauft.']],
    twist: { say: 'Oh, Entschuldigung, ich sehe gerade: Dr. Klein ist heute krank. Können Sie morgen um neun Uhr kommen?', en: 'Oh, sorry, I\'ve just seen: Dr Klein is ill today. Can you come tomorrow at nine?', opts: [
      ['Ja, morgen um neun passt. Vielen Dank.', true, 'You accept the new time.'],
      ['Morgen kann ich leider nicht. Gibt es heute noch einen anderen Arzt?', true, 'You say no politely and ask for an alternative.'],
      ['Gut, dann bis halb elf!', false, 'Half past ten today is cancelled: react to the change.']] },
    talk: { who: 'Frau Roth at Dr. Klein\'s practice, on the phone', start: 'a', nodes: {
      a: ['Praxis Dr. Klein, guten Morgen. Was kann ich für Sie tun?', 'Dr Klein\'s practice, good morning. What can I do for you?', 'Guten Morgen, hier ist Amira Haddad. Ich brauche einen Termin.',
        [[['rezept', 'medikament', 'tabletten'], 'Ein Rezept, gern. Wie ist Ihr Name, bitte?', 'A prescription, certainly. What\'s your name, please?', 'b'],
         [['termin', 'krank', 'arzt', 'hier ist', 'name'], 'Gern. Wie ist Ihr Name, bitte?', 'Certainly. What\'s your name, please?', 'b']], 1],
      b: ['Und was haben Sie denn?', 'And what\'s wrong?', 'Ich habe Fieber und Halsschmerzen.',
        [[['fieber', 'husten', 'schnupfen', 'erkältet', 'erkältung', 'grippe', 'hals', 'halsschmerzen'], 'Oh, Sie sind erkältet. Seit wann haben Sie das?', 'Oh, you\'ve got a cold. How long have you had it?', 'c'],
         [['kopf', 'kopfschmerzen', 'bauch', 'bauchschmerzen', 'rücken', 'rückenschmerzen', 'schmerzen', 'weh'], 'Oh je, Schmerzen. Seit wann haben Sie die Schmerzen?', 'Oh dear, pain. How long have you had the pain?', 'c']], 0],
      c: ['Seit wann?', 'Since when?', 'Seit gestern.',
        [[['woche', 'wochen', 'lange', 'monat'], 'Das ist schon lange. Dann kommen Sie bitte heute noch.', 'That\'s a long time. Then please come today.', 'd'],
         [[], 'Gut.', 'All right.', 'd']], 1],
      d: ['Können Sie heute um halb elf kommen?', 'Can you come at half past ten today?', 'Ja, das passt.',
        [[['nein', 'leider', 'kann nicht', 'arbeite', 'später', 'nachmittag'], 'Dann vielleicht um 16 Uhr? Ich trage Sie ein.', 'Then maybe at 4 pm? I\'ll put you down.', 'e'],
         [['ja', 'passt', 'gut', 'gern', 'okay', 'prima'], 'Gut, dann bis halb elf.', 'Good, see you at half past ten then.', 'e']], 1],
      e: ['Bringen Sie bitte Ihre Versichertenkarte mit. Brauchen Sie noch etwas?', 'Please bring your health insurance card. Do you need anything else?', 'Ja, ich brauche eine Krankschreibung.',
        [[['krankschreibung', 'arbeitgeber', 'chef', 'arbeit', 'attest'], 'Kein Problem, das macht Dr. Klein.', 'No problem, Dr Klein will do that.', 'z'],
         [['nein', 'nichts', 'alles', 'danke'], 'Gut.', 'Good.', 'z']], 1],
      z: ['Gute Besserung und bis später!', 'Get well soon and see you later!'] } },
    chunks: [['Ich brauche einen Termin.', 'I need an appointment.', 'asking'], ['Ich habe seit … Fieber.', 'I\'ve had a temperature since …', 'saying what is wrong'], ['Mir ist schlecht.', 'I feel sick.', 'saying what is wrong'], ['Der Kopf tut mir weh.', 'My head hurts.', 'saying where it hurts'], ['Geht es auch etwas später?', 'Is a bit later possible too?', 'changing a time'], ['Ich brauche eine Krankschreibung.', 'I need a sick note.', 'asking for a document']]
  }
};

/* Can-do task after each unit test: [speak|write, can-do statement, situation, [three points to cover], model answer] */
window.NL_TASKS = {
  u1: ['write', 'I can introduce myself in a short message.', 'Your German course has a group chat. The teacher asks everyone to introduce themselves. Write a short message.', ['Your name and where you come from', 'Where you live and since when', 'What you do (work or study) and one more thing about you'], 'Hallo zusammen! Ich heiße Daniel und ich komme aus Portugal. Seit Montag wohne ich in Leipzig, im Osten der Stadt. Ich bin Krankenpfleger und arbeite im Krankenhaus. In meiner Freizeit spiele ich gern Fußball. Bis morgen im Kurs!'],
  u2: ['write', 'I can write a shopping message with amounts.', 'You are going to the market. Your flatmate wants to cook tonight. Write them a message.', ['Say where you are going and when', 'Ask what they need, or say what you will buy, with amounts', 'Ask one question (for example about money or a bag)'], 'Hallo Sara! Ich gehe gleich auf den Markt. Ich kaufe ein Kilo Kartoffeln, sechs Äpfel und Tomaten. Brauchst du etwas für heute Abend? Vielleicht Zwiebeln? Hast du ein bisschen Bargeld für mich? Die Karte geht dort nicht. Liebe Grüße, Amira'],
  u3: ['speak', 'I can leave a phone message about a flat.', 'You saw an advert for a flat. You call the landlord, Herr Wagner, but he doesn\'t answer. Leave a voicemail.', ['Say who you are and which flat you are calling about', 'Ask one question (rent, Nebenkosten or when it is free)', 'Say when you have time for a viewing and give your number'], 'Guten Tag, Herr Wagner, hier ist Lina Nowak. Ich rufe wegen der Wohnung in der Goethestraße an. Wie hoch sind die Nebenkosten? Ich habe am Montag und am Mittwoch Zeit für eine Besichtigung. Meine Nummer ist 0176 1234 5678. Vielen Dank und auf Wiederhören!'],
  u4: ['speak', 'I can call in sick at work.', 'You are ill. You call your boss before work, but nobody answers. Leave a voicemail.', ['Say who you are and that you are ill', 'Say what is wrong and that you can\'t come today', 'Say that you are going to the doctor and when you will call again'], 'Guten Morgen, Herr Lang, hier ist Amira Haddad. Leider bin ich krank. Ich habe Fieber und starke Halsschmerzen. Ich kann heute nicht zur Arbeit kommen. Um halb elf gehe ich zum Arzt. Ich rufe Sie heute Nachmittag wieder an. Vielen Dank!']
};

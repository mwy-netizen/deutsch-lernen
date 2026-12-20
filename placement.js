/* Placement test item bank: listening and reading.
   Each item: [German, correct option, near-miss option, near-miss option]. The wrong options reuse the same
   words and topic and differ in one detail (time, number, negation, who, direction), so one recognised word is not enough. */
(function () {
  const NL = window.NL;
  NL.placeBank = {
    listen: {
      A1: [
        ['Ich wohne nicht in Berlin, sondern in Potsdam.', 'I live in Potsdam, not in Berlin.', 'I live in Berlin, not in Potsdam.', 'I work in Potsdam, not in Berlin.'],
        ['Der Supermarkt macht um halb acht zu.', 'The supermarket closes at 7:30.', 'The supermarket closes at 8:30.', 'The supermarket opens at 7:30.'],
        ['Meine Schwester hat zwei Kinder und einen Hund.', 'My sister has two children and a dog.', 'My sister has one child and two dogs.', 'My brother has two children and a dog.'],
        ['Das kostet drei Euro fünfzig.', 'It costs €3.50.', 'It costs €5.30.', 'It costs €3.15.'],
        ['Ich habe keine Zeit, ich muss arbeiten.', 'I have no time, I have to work.', 'I have time, I don\'t have to work.', 'I don\'t want to work, I have no time.'],
        ['Wir fahren morgen mit dem Zug nach Dresden.', 'Tomorrow we are going to Dresden by train.', 'Yesterday we went to Dresden by train.', 'Tomorrow we are coming back from Dresden by train.'],
        ['Der Termin ist am Donnerstag um zehn nach neun.', 'The appointment is on Thursday at 9:10.', 'The appointment is on Tuesday at 9:10.', 'The appointment is on Thursday at 8:50.'],
        ['Er trinkt keinen Kaffee, nur Tee.', 'He doesn\'t drink coffee, only tea.', 'He only drinks coffee, no tea.', 'He drinks both coffee and tea.'],
        ['Die Toiletten sind im ersten Stock, links.', 'The toilets are on the first floor, on the left.', 'The toilets are on the ground floor, on the left.', 'The toilets are on the first floor, on the right.'],
        ['Kannst du bitte Brot und Milch mitbringen?', 'Can you bring bread and milk, please?', 'Can you bring bread and cheese, please?', 'I\'m bringing bread and milk.']],
      A2: [
        ['Ich bin gestern mit dem Fahrrad zur Arbeit gefahren, weil die Straßenbahn kaputt war.', 'Yesterday I cycled to work because the tram wasn\'t running.', 'Yesterday I took the tram to work because my bike was broken.', 'Tomorrow I\'ll cycle to work because the tram isn\'t running.'],
        ['Der Zug nach Hamburg fährt heute ausnahmsweise von Gleis sieben.', 'Today the train to Hamburg leaves from platform 7, as an exception.', 'The train to Hamburg always leaves from platform 7.', 'Today the train from Hamburg arrives at platform 7.'],
        ['Wir haben die Wohnung genommen, obwohl sie ziemlich teuer ist.', 'We took the flat, although it is quite expensive.', 'We didn\'t take the flat, because it is quite expensive.', 'We took the flat, because it is quite cheap.'],
        ['Könnten Sie mich bitte morgen Vormittag zurückrufen?', 'Could you call me back tomorrow morning, please?', 'Could you call me back this afternoon, please?', 'I\'ll call you back tomorrow morning.'],
        ['Am Wochenende haben wir den Geburtstag meiner Oma gefeiert.', 'At the weekend we celebrated my grandmother\'s birthday.', 'At the weekend we are celebrating my grandmother\'s birthday.', 'At the weekend we celebrated my mother\'s birthday.'],
        ['Die Heizung funktioniert seit Montag nicht mehr.', 'The heating hasn\'t worked since Monday.', 'The heating has worked again since Monday.', 'The heating will be repaired on Monday.'],
        ['Ich interessiere mich für den Deutschkurs am Abend, nicht für den am Vormittag.', 'I\'m interested in the evening course, not the morning one.', 'I\'m interested in the morning course, not the evening one.', 'I\'m not interested in any course.'],
        ['Mein Sohn muss morgen nicht in die Schule, weil die Lehrer streiken.', 'My son doesn\'t have to go to school tomorrow because the teachers are on strike.', 'My son has to go to school tomorrow although the teachers are on strike.', 'My son is ill, so he isn\'t going to school tomorrow.'],
        ['Wenn es regnet, bleiben wir zu Hause und spielen Karten.', 'If it rains, we\'ll stay at home and play cards.', 'If it doesn\'t rain, we\'ll stay at home and play cards.', 'It is raining, so we went out to play cards.'],
        ['Ich habe meinen Schlüssel bei meiner Kollegin vergessen.', 'I left my key at my colleague\'s.', 'My colleague forgot her key at my place.', 'I found my key at my colleague\'s.']],
      B1: [
        ['Hätte ich gewusst, dass du kommst, hätte ich mehr gekocht.', 'If I had known you were coming, I would have cooked more.', 'I knew you were coming, so I cooked more.', 'If you come, I will cook more.'],
        ['Die Veranstaltung wurde wegen des schlechten Wetters auf nächste Woche verschoben.', 'The event was postponed to next week because of the bad weather.', 'The event was cancelled because of the bad weather.', 'The event will take place despite the bad weather.'],
        ['Obwohl er seit Jahren in Deutschland lebt, fällt ihm die Grammatik immer noch schwer.', 'Although he has lived in Germany for years, he still finds the grammar hard.', 'Because he has lived in Germany for years, he finds the grammar easy.', 'He has only just come to Germany and finds the grammar hard.'],
        ['Je früher man sich bewirbt, desto größer sind die Chancen.', 'The earlier you apply, the better your chances.', 'The later you apply, the better your chances.', 'Applying early makes no difference.'],
        ['Mir wurde gesagt, dass ich die Unterlagen persönlich abgeben muss.', 'I was told I have to hand in the documents in person.', 'I was told I can send the documents by post.', 'I told them they had to hand in the documents in person.'],
        ['Statt mit dem Auto zu fahren, nehme ich inzwischen meistens das Fahrrad.', 'These days I mostly cycle instead of driving.', 'These days I mostly drive instead of cycling.', 'I used to cycle, but now I mostly drive.'],
        ['Der Vermieter behauptet, die Reparatur sei nicht seine Aufgabe.', 'The landlord claims the repair is not his job.', 'The landlord promised to do the repair.', 'The landlord says the tenant did the repair.'],
        ['Nachdem wir lange diskutiert hatten, haben wir uns doch für die kleinere Wohnung entschieden.', 'After a long discussion we chose the smaller flat after all.', 'After a long discussion we chose the bigger flat.', 'We chose the smaller flat without discussing it.'],
        ['Es lohnt sich, die Verträge genau zu vergleichen, bevor man unterschreibt.', 'It\'s worth comparing the contracts carefully before you sign.', 'It\'s not worth comparing the contracts before you sign.', 'You should sign first and compare the contracts later.'],
        ['Sie hat die Stelle abgelehnt, weil sie dafür nach München hätte ziehen müssen.', 'She turned the job down because she would have had to move to Munich.', 'She took the job and moved to Munich.', 'She turned the job down because it was in Munich, where she already lives.']]
    },
    read: {
      A1: [
        ['Montags geschlossen. Dienstag bis Samstag geöffnet von 9 bis 18 Uhr.', 'The shop is open Tuesday to Saturday, 9:00–18:00.', 'The shop is open Monday to Saturday, 9:00–18:00.', 'The shop is open Tuesday to Saturday, 9:00–19:00.'],
        ['Hallo Sara, ich bin krank. Ich komme heute Abend nicht zum Kurs. Liebe Grüße, Tom', 'Tom is ill and won\'t come to the course tonight.', 'Tom is ill, but he will come to the course tonight.', 'Sara is ill and won\'t come to the course tonight.'],
        ['Bitte nicht rauchen!', 'Smoking is not allowed here.', 'You can smoke here.', 'Please smoke outside only on Sundays.'],
        ['Heute Angebot: 1 kg Tomaten nur 1,99 €', 'Tomatoes are on offer today: €1.99 a kilo.', 'Tomatoes cost €1.99 each today.', 'Tomatoes are on offer tomorrow: €1.99 a kilo.'],
        ['Die Praxis ist vom 1. bis 14. August geschlossen.', 'The practice is closed from 1 to 14 August.', 'The practice is open from 1 to 14 August only.', 'The practice is closed until 1 August.'],
        ['Zimmer frei! 20 m², 350 € warm, ab sofort.', 'A room is available now, €350 including heating.', 'A room is available next month, €350 without heating.', 'A room is wanted for €350.'],
        ['Liebe Nachbarn, am Samstag feiere ich meinen Geburtstag. Es wird etwas lauter. Danke für euer Verständnis! Lena, 4. Stock', 'Lena is having a birthday party on Saturday and it may be noisy.', 'Lena is asking the neighbours to be quiet on Saturday.', 'Lena is inviting the neighbours to her flat-warming on Sunday.'],
        ['Ausgang links. Bitte die Treppe benutzen, der Aufzug ist kaputt.', 'The lift is broken; use the stairs. The exit is on the left.', 'The stairs are closed; use the lift. The exit is on the left.', 'The lift is broken; the exit is on the right.'],
        ['Der Bus Linie 60 fährt heute nicht. Bitte nehmen Sie die Straßenbahn.', 'Bus 60 isn\'t running today; take the tram.', 'The tram isn\'t running today; take bus 60.', 'Bus 60 is running later today.'],
        ['Wir suchen Verkäufer/in für unsere Bäckerei. Arbeitszeit: Montag bis Freitag, 6 bis 12 Uhr.', 'A bakery is looking for a shop assistant to work weekday mornings.', 'A bakery is looking for a baker to work weekends.', 'A bakery is looking for a shop assistant to work evenings.']],
      A2: [
        ['Sehr geehrte Mieter, am Mittwoch zwischen 8 und 12 Uhr gibt es kein Wasser, weil Rohre repariert werden. Ihre Hausverwaltung', 'There will be no water on Wednesday morning because of repairs.', 'There will be no water all day on Wednesday.', 'The pipes were repaired last Wednesday.'],
        ['Liebe Eltern, der Ausflug am Freitag fällt wegen des Streiks aus. Die Kinder haben normal Unterricht.', 'Friday\'s trip is cancelled because of the strike; normal lessons instead.', 'Friday\'s trip is moved to Monday because of the strike.', 'There is no school on Friday because of the strike.'],
        ['Ich habe deine Nachricht leider erst heute gelesen. Natürlich helfe ich dir am Samstag beim Umzug!', 'The writer will help with the move on Saturday.', 'The writer can\'t help with the move on Saturday.', 'The writer is moving on Saturday and needs help.'],
        ['Kostenlose Beratung für neue Mieter: jeden ersten Montag im Monat, 17–19 Uhr, im Stadtteilzentrum.', 'Free advice for new tenants on the first Monday of each month.', 'Advice for new tenants every Monday, for a fee.', 'Free advice for landlords on the first Monday of each month.'],
        ['Wegen Bauarbeiten hält die Straßenbahn bis Ende Mai nicht an der Haltestelle Rathaus.', 'Until the end of May the tram doesn\'t stop at Rathaus because of building work.', 'From the end of May the tram won\'t stop at Rathaus.', 'Until the end of May the tram only stops at Rathaus.'],
        ['Rückgabe nur mit Kassenbon innerhalb von 14 Tagen.', 'You can return items within 14 days with a receipt.', 'You can return items within 14 days without a receipt.', 'Items cannot be returned.'],
        ['Hallo Herr Lang, mein Sohn ist krank, deshalb arbeite ich heute von zu Hause. Ich bin per E-Mail erreichbar. Viele Grüße, A. Haddad', 'The writer is working from home today because her son is ill.', 'The writer is ill and won\'t work today.', 'The writer\'s son is working from home today.'],
        ['Die Volkshochschule bietet ab September einen Abendkurs „Deutsch für den Beruf" an. Anmeldung bis 31. August.', 'An evening course on German for work starts in September; register by 31 August.', 'An evening course on German for work started in August.', 'A morning course on German for work starts in September.'],
        ['Fundbüro: Gefundene Sachen können Sie montags bis freitags von 9 bis 15 Uhr abholen.', 'You can pick up lost property on weekdays from 9 to 3.', 'You can hand in lost property on weekdays from 9 to 3.', 'You can pick up lost property every day from 9 to 3.'],
        ['Unser Restaurant ist am Montag wegen einer privaten Feier ab 18 Uhr geschlossen.', 'The restaurant is closed on Monday evening for a private party.', 'The restaurant is closed all day on Monday.', 'The restaurant is having a public party on Monday evening.']],
      B1: [
        ['Immer mehr Menschen in Deutschland arbeiten zumindest teilweise von zu Hause aus, obwohl viele Firmen ihre Mitarbeiter wieder im Büro sehen möchten.', 'More and more people work from home at least partly, although many companies want staff back in the office.', 'Fewer people work from home because companies want staff in the office.', 'Companies want more people to work from home.'],
        ['Die Stadt plant, die Innenstadt bis 2030 weitgehend autofrei zu machen, stößt damit aber bei vielen Geschäftsleuten auf Kritik.', 'The city plans a largely car-free centre by 2030, but many business people criticise it.', 'Business people want a car-free centre, but the city is against it.', 'The city centre has been car-free since 2030.'],
        ['Wer seinen Ausweis verliert, sollte das möglichst schnell beim Bürgeramt melden, damit niemand ihn missbrauchen kann.', 'If you lose your ID, report it quickly so nobody can misuse it.', 'If you lose your ID, you can wait before reporting it.', 'If you find an ID, take it to the police quickly.'],
        ['Trotz steigender Mieten ziehen nach wie vor viele junge Menschen in die großen Städte.', 'Despite rising rents, many young people still move to the big cities.', 'Because of rising rents, young people are leaving the big cities.', 'Rents are rising because young people are leaving the cities.'],
        ['Die Krankenkasse übernimmt die Kosten für die Behandlung nur, wenn vorher ein Antrag gestellt wurde.', 'The health insurer only pays if an application was made beforehand.', 'The health insurer always pays, even without an application.', 'You have to pay first and apply afterwards.'],
        ['Ehrenamtliche Helfer werden dringend gesucht, insbesondere für die Hausaufgabenbetreuung am Nachmittag.', 'Volunteers are urgently needed, especially for afternoon homework help.', 'Paid helpers are needed for morning homework help.', 'Enough volunteers have been found for homework help.'],
        ['Laut einer Umfrage fühlen sich die meisten Zugewanderten in ihrer Nachbarschaft wohl, wünschen sich aber mehr Kontakt zu Einheimischen.', 'Most immigrants feel at home in their neighbourhood but want more contact with locals.', 'Most immigrants don\'t feel at home and want to move.', 'Locals want more contact with immigrants, but immigrants don\'t.'],
        ['Die Bahn kündigte an, dass sich die Bauarbeiten auf der Strecke um mindestens drei Monate verzögern werden.', 'The rail company announced that the works will be delayed by at least three months.', 'The rail company announced that the works will finish three months early.', 'The works were delayed by three months last year.'],
        ['Anders als früher kann man viele Behördengänge inzwischen online erledigen, was vor allem Berufstätigen Zeit spart.', 'Many official matters can now be done online, which saves working people time.', 'Official matters must still be done in person.', 'Working people have more time, so they go to the offices in person.'],
        ['Der Mieterverein rät, sich jede Mängelmeldung schriftlich bestätigen zu lassen.', 'The tenants\' association advises getting every defect report confirmed in writing.', 'The tenants\' association advises reporting defects only by phone.', 'Landlords must report defects in writing.']]
    }
  };

  window.NL.writeBank = {
    A1: [
      ['Ihre Nachbarin hat ein Paket für Sie angenommen. Schreiben Sie ihr eine kurze Nachricht: Bedanken Sie sich, und schreiben Sie, wann Sie das Paket abholen.',
        'Liebe Frau Becker,\nvielen Dank für das Paket! Ich komme heute Abend um sieben Uhr und hole es ab. Ist das okay?\nViele Grüße\nDaniel',
        ['You thank her', 'You say when you will pick it up', 'Greeting and your name', 'The verb is in second place in every sentence'], 20],
      ['Sie sind krank und können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrem Lehrer, Herrn Schulz: Sie kommen nicht, warum nicht, und fragen Sie nach den Hausaufgaben.',
        'Lieber Herr Schulz,\nich bin krank. Ich habe Fieber und Kopfschmerzen. Morgen komme ich leider nicht zum Kurs. Was sind die Hausaufgaben? Dann mache ich sie zu Hause.\nViele Grüße\nAmira',
        ['You say you are not coming', 'You give a reason', 'You ask about the homework', 'Greeting and your name', 'nicht / kein used correctly'], 20],
      ['Eine neue Kollegin fragt: „Erzähl doch mal etwas über dich!" Schreiben Sie fünf Sätze: Name, Land, Wohnort, Arbeit und ein Hobby.',
        'Ich heiße Lina und ich komme aus Polen. Ich wohne seit zwei Jahren in Leipzig. Ich arbeite als Grafikerin in einer Agentur. In meiner Freizeit lese ich gern. Ich lerne auch Deutsch.',
        ['Name, country, where you live, work, a hobby', 'Five sentences', 'Verb forms match the subject (ich wohne, er wohnt)', 'The verb is in second place'], 25]],
    A2: [
      ['Die Heizung in Ihrer Wohnung funktioniert nicht. Schreiben Sie Ihrem Vermieter, Herrn Wagner, eine E-Mail: Was ist das Problem, seit wann, und wann kann jemand kommen? Sie sind am Mittwoch den ganzen Tag zu Hause.',
        'Sehr geehrter Herr Wagner,\nseit Samstag funktioniert die Heizung in meiner Wohnung nicht mehr. Es ist sehr kalt, besonders am Abend. Könnten Sie bitte einen Handwerker schicken? Ich bin am Mittwoch den ganzen Tag zu Hause.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nLina Nowak',
        ['Formal greeting and closing (Sehr geehrter …, Mit freundlichen Grüßen)', 'The problem and since when', 'A polite request (Könnten Sie …?)', 'When you are at home', 'Sie, not du'], 35],
      ['Sie haben online Schuhe gekauft, aber sie sind zu klein. Schreiben Sie dem Online-Shop eine E-Mail: Was haben Sie wann gekauft, was ist das Problem, und was möchten Sie: umtauschen oder Ihr Geld zurück?',
        'Sehr geehrte Damen und Herren,\nletzte Woche habe ich bei Ihnen schwarze Schuhe in Größe 40 gekauft. Leider sind sie zu klein. Ich möchte sie gern gegen Größe 41 umtauschen. Wenn das nicht geht, möchte ich mein Geld zurück. Wie kann ich die Schuhe zurückschicken?\nMit freundlichen Grüßen\nDaniel Costa',
        ['What you bought and when', 'The problem', 'What you want (exchange or refund)', 'Formal greeting and closing', 'Past tense (habe … gekauft) used correctly'], 35],
      ['Ein Freund fragt: „Wie war dein Wochenende?" Schreiben Sie ihm eine Nachricht: Was haben Sie am Samstag und am Sonntag gemacht, und wie war es?',
        'Hallo Jonas!\nAm Samstag bin ich mit Freunden nach Dresden gefahren. Wir haben die Altstadt besichtigt und in einem Café Kuchen gegessen. Am Sonntag habe ich lange geschlafen und dann meine Wohnung aufgeräumt. Es war ein schönes Wochenende! Und deins?\nLiebe Grüße\nSam',
        ['Saturday', 'Sunday', 'How it was', 'Perfect tense with haben / sein', 'A question back'], 35]],
    B1: [
      ['Sollen Geschäfte in Deutschland auch am Sonntag öffnen dürfen? Schreiben Sie Ihre Meinung für ein Online-Forum (ca. 80 Wörter). Nennen Sie Argumente dafür und dagegen.',
        'Ich finde, dass Geschäfte am Sonntag geschlossen bleiben sollten. Einerseits wäre es praktisch, am Sonntag einzukaufen, vor allem für Menschen, die unter der Woche lange arbeiten. Andererseits brauchen auch Verkäuferinnen und Verkäufer einen freien Tag mit ihrer Familie. Außerdem ist der Sonntag für viele ein Tag der Ruhe. Meiner Meinung nach reicht es, wenn Bäckereien und Geschäfte im Bahnhof geöffnet sind. So bleibt der Sonntag ein besonderer Tag.',
        ['A clear opinion', 'Arguments for and against (einerseits … andererseits)', 'Linking words (außerdem, deshalb, weil)', 'A conclusion', 'Verb at the end after dass / weil / wenn'], 60],
      ['Ihr Paket kam zwei Wochen zu spät, und der Karton war kaputt. Schreiben Sie eine Beschwerde an den Online-Shop: Was ist passiert, welche Folgen hatte das für Sie, und was erwarten Sie?',
        'Sehr geehrte Damen und Herren,\nam 3. Mai habe ich bei Ihnen eine Kaffeemaschine bestellt. Sie sollte innerhalb von zwei Tagen geliefert werden, kam aber erst zwei Wochen später an. Außerdem war der Karton kaputt und die Maschine funktioniert nicht. Ich habe mehrmals angerufen, aber niemand konnte mir helfen. Ich erwarte, dass Sie mir bis Ende der Woche eine neue Maschine schicken oder den Kaufpreis erstatten.\nMit freundlichen Grüßen\nAmira Haddad',
        ['What happened, with dates', 'The consequences for you', 'A clear expectation and deadline', 'Formal register', 'Past tenses used correctly'], 60],
      ['Erzählen Sie von einem Tag, an dem etwas Unerwartetes passiert ist. Was ist passiert, wie haben Sie sich gefühlt, und was haben Sie daraus gelernt?',
        'Letzten Winter wollte ich mit dem Zug zu einem Vorstellungsgespräch nach Berlin fahren. Kurz vor Halle blieb der Zug plötzlich stehen, weil ein Baum auf den Gleisen lag. Ich war sehr nervös und habe sofort die Firma angerufen. Zu meiner Überraschung haben sie das Gespräch einfach per Video gemacht. Am Ende habe ich die Stelle bekommen. Seitdem weiß ich: Ehrlich und schnell Bescheid zu sagen, hilft fast immer.',
        ['What happened (past tenses)', 'How you felt', 'What you learned', 'Clear order (zuerst, dann, am Ende)', 'Subordinate clauses (weil, als, dass)'], 60]]
  };
})();

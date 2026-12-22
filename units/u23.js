/* Unit 23 · Nachbarschaft und Konflikte (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u23', level: 'A2', title: 'Nachbarschaft und Konflikte', en: 'Neighbours and conflicts', boss: '🏘️',
  goal: 'Solve a conflict with a neighbour politely, understand house rules, say what you do something for (damit, um … zu) and soften what you say with doch, mal, eigentlich.',
  culture: "Most rented buildings have house rules (Hausordnung). Typical points: quiet hours (Ruhezeiten) usually from 10 pm to 6 am and often at lunchtime and all day on Sundays; separating rubbish correctly; keeping the stairwell and entrance free of bikes and pushchairs; sometimes a cleaning rota for the stairs (Treppenhausreinigung). In a conflict, Germans usually expect you to talk to the neighbour first, calmly and directly – a friendly note can also work. Only if that doesn't help do you contact the landlord or the property management (Hausverwaltung). Calling the police for noise is a last resort. Small gestures go a long way: introducing yourself when you move in, or warning neighbours before a party.",
  dialogue: { id: 'laerm', title: 'A neighbour complains about noise', who: ['Herr Wagner', 'Fatima'], lines: [
    [0, 'Guten Abend. Entschuldigen Sie die Störung. Ich bin Herr Wagner, ich wohne direkt unter Ihnen.'],
    [1, 'Guten Abend, Herr Wagner. Kein Problem. Was gibt es denn?'],
    [0, 'Ich wollte mal mit Ihnen sprechen. Es ist abends oft ziemlich laut bei Ihnen, manchmal bis elf Uhr.'],
    [1, 'Oh, das tut mir leid. Das wusste ich gar nicht. Was hören Sie denn genau?'],
    [0, 'Vor allem Schritte und Möbelrücken. Und gestern lief die Waschmaschine noch um halb elf.'],
    [1, 'Ja, das stimmt leider. Ich arbeite im Schichtdienst und komme oft erst spät nach Hause. Dann wasche ich noch schnell.'],
    [0, 'Das verstehe ich. Aber in der Hausordnung steht, dass man ab zweiundzwanzig Uhr keine laute Musik und keine Waschmaschine anmachen darf.'],
    [1, 'Das habe ich eigentlich nicht gewusst. Ich habe die Hausordnung noch gar nicht richtig gelesen.'],
    [0, 'Sie hängt unten im Flur, neben den Briefkästen. Ich muss jeden Morgen um fünf aufstehen, deshalb brauche ich abends meine Ruhe.'],
    [1, 'Natürlich. Ich will Sie ja nicht stören. Was kann ich denn machen, damit es leiser ist?'],
    [0, 'Vielleicht könnten Sie Hausschuhe tragen? Und die Waschmaschine lieber am Wochenende anmachen, aber nicht am Sonntag.'],
    [1, 'Das ist kein Problem. Ich kaufe auch einen Teppich für das Wohnzimmer, damit man die Schritte nicht so hört.'],
    [0, 'Das wäre wirklich nett. Vielen Dank, dass Sie so verständnisvoll sind.'],
    [1, 'Und sagen Sie es mir doch bitte direkt, wenn es wieder zu laut ist. Dann kann ich sofort etwas ändern.'],
    [0, 'Gern. Ach, und noch etwas: Ihr Fahrrad steht immer im Treppenhaus. Es gibt eigentlich einen Fahrradkeller.'],
    [1, 'Oh, wirklich? Wo ist denn der Keller?'],
    [0, 'Die Tür ist hinten links. Sie brauchen den kleinen Schlüssel, um sie aufzuschließen.'],
    [1, 'Ah, ich wusste nicht, wofür dieser Schlüssel ist! Dann stelle ich das Fahrrad morgen in den Keller.'],
    [0, 'Prima. Dann wünsche ich Ihnen noch einen schönen Abend.'],
    [1, 'Danke, Ihnen auch. Und schlafen Sie gut!']],
    qs: [["Why does Herr Wagner come to Fatima?", "It's often loud in her flat in the evening|Her rent is late|He needs help", 0], ["Why does Fatima do her washing late?", "She works shifts and comes home late|Her machine is broken during the day|Electricity is cheaper at night", 0],
      ["What will Fatima buy?", "A carpet for the living room|A new washing machine|Earplugs for her neighbour", 0], ["Where should Fatima put her bike?", "In the bike cellar|In the courtyard|In her flat", 0]],
    qsDE: [["Warum kommt Herr Wagner zu Fatima?", "Es ist abends oft laut in ihrer Wohnung|Ihre Miete ist zu spät|Er braucht Hilfe"], ["Warum wäscht Fatima so spät?", "Sie arbeitet im Schichtdienst und kommt spät nach Hause|Ihre Maschine ist tagsüber kaputt|Strom ist nachts billiger"],
      ["Was kauft Fatima?", "Einen Teppich für das Wohnzimmer|Eine neue Waschmaschine|Ohrstöpsel für den Nachbarn"], ["Wo soll Fatima ihr Fahrrad abstellen?", "Im Fahrradkeller|Im Hof|In ihrer Wohnung"]] },
  text: { id: 'hausordnung', title: 'Aus der Hausordnung', text: `Hausordnung für das Haus Lindenstraße 14
Damit alle Bewohnerinnen und Bewohner gut zusammenleben können, bitten wir Sie, die folgenden Regeln zu beachten.
1. Ruhezeiten: Von 22 bis 6 Uhr und von 13 bis 15 Uhr ist Ruhezeit. An Sonn- und Feiertagen gilt die Ruhezeit den ganzen Tag. In dieser Zeit darf man keine laute Musik hören und keine lauten Arbeiten machen, zum Beispiel bohren oder staubsaugen. Wenn Sie eine Feier planen, informieren Sie bitte vorher Ihre Nachbarn.
2. Treppenhaus: Das Treppenhaus muss frei bleiben, damit man im Notfall schnell hinauskommt. Fahrräder, Kinderwagen und Schuhe gehören nicht in den Flur. Für Fahrräder gibt es einen Fahrradkeller.
3. Reinigung: Die Mieter putzen das Treppenhaus abwechselnd. Den Plan finden Sie am Schwarzen Brett. Wer nicht selbst putzen kann, muss jemanden finden, der ihn vertritt.
4. Müll: Trennen Sie bitte den Müll: Papier in die blaue Tonne, Verpackungen in die gelbe Tonne, Bioabfall in die braune Tonne und den Rest in die schwarze Tonne. Glas bringt man zum Glascontainer an der Ecke.
5. Haustür: Die Haustür soll ab 22 Uhr geschlossen sein. Lassen Sie keine fremden Personen ins Haus.
Bei Problemen wenden Sie sich bitte an die Hausverwaltung Müller & Partner, Telefon 0531 778 20.`,
    easy: `Hausordnung für das Haus Lindenstraße 14
1. Ruhezeiten: Von 22 bis 6 Uhr und von 13 bis 15 Uhr muss es leise sein. Am Sonntag den ganzen Tag. Keine laute Musik, nicht bohren, nicht staubsaugen. Vor einer Party informieren Sie die Nachbarn.
2. Treppenhaus: Keine Fahrräder und keine Kinderwagen im Flur. Fahrräder kommen in den Fahrradkeller.
3. Reinigung: Die Mieter putzen das Treppenhaus. Der Plan hängt am Schwarzen Brett.
4. Müll: Papier in die blaue Tonne, Verpackungen in die gelbe, Bioabfall in die braune und Restmüll in die schwarze Tonne. Glas bringt man zum Container.
5. Haustür: Ab 22 Uhr ist die Haustür zu.
Bei Problemen rufen Sie die Hausverwaltung an.`,
    gloss: 'hausordnung:house rules;bewohnerinnen:residents (f);zusammenleben:live together;folgenden:following;regeln:rules;beachten:observe;ruhezeiten:quiet hours;feiertagen:public holidays;gilt:applies;arbeiten:work, jobs;bohren:drill;staubsaugen:vacuum;feier:party;vorher:beforehand;treppenhaus:stairwell;frei bleiben:stay clear;notfall:emergency;hinauskommt:gets out;kinderwagen:pushchairs;flur:hallway;reinigung:cleaning;mieter:tenants;abwechselnd:taking turns;schwarzen brett:noticeboard;vertritt:stands in for;trennen:separate;tonne:bin;verpackungen:packaging;bioabfall:organic waste;rest:the rest;glascontainer:bottle bank;geschlossen:closed;fremden:unknown;wenden sie sich an:contact;hausverwaltung:property management',
    qs: [["When is it quiet time on Sundays?", "All day|From 10 pm|Only at lunchtime", 0], ["Why must the stairwell stay clear?", "So people can get out quickly in an emergency|So it's easier to clean|Because it looks nicer", 0],
      ["Where does packaging go?", "In the yellow bin|In the blue bin|In the brown bin", 0], ["Who should you contact if there are problems?", "The property management|The police|The neighbours", 0]],
    qsDE: [["Wann ist am Sonntag Ruhezeit?", "Den ganzen Tag|Ab 22 Uhr|Nur mittags"], ["Warum muss das Treppenhaus frei bleiben?", "Damit man im Notfall schnell hinauskommt|Damit man es leichter putzen kann|Weil es schöner aussieht"],
      ["Wohin kommen Verpackungen?", "In die gelbe Tonne|In die blaue Tonne|In die braune Tonne"], ["An wen soll man sich bei Problemen wenden?", "An die Hausverwaltung|An die Polizei|An die Nachbarn"]] },
  words: `die Störung|disturbance, interruption|Entschuldigen Sie die [Störung].|Sorry to disturb you.
unter|below, under|Ich bin Herr Wagner, ich wohne direkt [unter] Ihnen.|I'm Mr Wagner, I live directly below you.
ziemlich|quite, rather|Es ist abends oft [ziemlich] laut bei Ihnen, manchmal bis elf Uhr.|It's often quite loud at your place in the evening, sometimes until eleven.
gar nicht|not at all|Das wusste ich [gar nicht].|I didn't know that at all.
der Schritt|step|Vor allem [Schritte] und Möbelrücken.|Mainly footsteps and furniture being moved.
die Waschmaschine|washing machine|Und gestern lief die [Waschmaschine] noch um halb elf.|And yesterday the washing machine was still running at half past ten.
der Schichtdienst|shift work|Ich arbeite im [Schichtdienst] und komme oft erst spät nach Hause.|I work shifts and often only get home late.
die Hausordnung|house rules|Aber in der [Hausordnung] steht, dass man ab zweiundzwanzig Uhr keine laute Musik und keine Waschmaschine anmachen darf.|But the house rules say that you can't play loud music or use the washing machine after 10 pm.
anmachen|to switch on|dass man ab zweiundzwanzig Uhr keine laute Musik und keine Waschmaschine [anmachen] darf.|that you can't play loud music or use the washing machine after 10 pm.
eigentlich|actually|Das habe ich [eigentlich] nicht gewusst.|Actually I didn't know that.
der Flur|hallway|Sie hängt unten im [Flur], neben den Briefkästen.|It's hanging downstairs in the hallway, next to the letterboxes.
die Ruhe|peace and quiet|deshalb brauche ich abends meine [Ruhe].|so I need my peace and quiet in the evening.
stören|to disturb|Ich will Sie ja nicht [stören].|I really don't want to disturb you.
damit|so that|Was kann ich denn machen, [damit] es leiser ist?|What can I do so that it's quieter?
der Hausschuh|slipper|Vielleicht könnten Sie [Hausschuhe] tragen?|Maybe you could wear slippers?
der Teppich|carpet, rug|Ich kaufe auch einen [Teppich] für das Wohnzimmer|I'll also buy a rug for the living room
verständnisvoll|understanding|Vielen Dank, dass Sie so [verständnisvoll] sind.|Thank you very much for being so understanding.
direkt|directly, straight|Und sagen Sie es mir doch bitte [direkt], wenn es wieder zu laut ist.|And please just tell me directly if it's too loud again.
ändern|to change|Dann kann ich sofort etwas [ändern].|Then I can change something straight away.
das Treppenhaus|stairwell|Ihr Fahrrad steht immer im [Treppenhaus].|Your bike is always in the stairwell.
der Keller|cellar, basement|Wo ist denn der [Keller]?|Where is the cellar?
aufschließen|to unlock|Sie brauchen den kleinen Schlüssel, um sie [aufzuschließen].|You need the small key to unlock it.
die Regel|rule|bitten wir Sie, die folgenden [Regeln] zu beachten.|we ask you to observe the following rules.
beachten|to observe, to follow|bitten wir Sie, die folgenden Regeln zu [beachten].|we ask you to observe the following rules.
die Ruhezeit|quiet hours|Von 22 bis 6 Uhr und von 13 bis 15 Uhr ist [Ruhezeit].|From 10 pm to 6 am and from 1 pm to 3 pm are quiet hours.
der Feiertag|public holiday|An Sonn- und [Feiertagen] gilt die Ruhezeit den ganzen Tag.|On Sundays and public holidays the quiet hours apply all day.
bohren|to drill|zum Beispiel [bohren] oder staubsaugen.|for example drilling or vacuuming.
der Notfall|emergency|damit man im [Notfall] schnell hinauskommt.|so that people can get out quickly in an emergency.
der Kinderwagen|pushchair, pram|Fahrräder, [Kinderwagen] und Schuhe gehören nicht in den Flur.|Bikes, pushchairs and shoes don't belong in the hallway.
abwechselnd|taking turns|Die Mieter putzen das Treppenhaus [abwechselnd].|The tenants take turns to clean the stairwell.
das Schwarze Brett|noticeboard|Den Plan finden Sie am [Schwarzen Brett].|You'll find the rota on the noticeboard.
trennen|to separate|[Trennen] Sie bitte den Müll|Please separate the rubbish
die Tonne|(wheelie) bin|Papier in die blaue [Tonne], Verpackungen in die gelbe Tonne|Paper in the blue bin, packaging in the yellow bin
fremd|unknown, foreign, strange|Lassen Sie keine [fremden] Personen ins Haus.|Don't let unknown people into the building.
sich wenden an|to contact, to turn to|Bei Problemen [wenden] Sie [sich] bitte an die Hausverwaltung Müller & Partner|If there are problems, please contact the property management Müller & Partner`,
  grammar: [
    { id: 'damit', short: 'damit, um … zu', ecat: 'Word order', title: 'Damit es leiser ist – um sie aufzuschließen: purpose', goal: 'Say why or what for with damit (+ clause) and um … zu (+ infinitive).',
      target: 'damit um zu aufzuschließen wofür',
      wo: [['damit', 'Ich:s kaufe:v einen_Teppich,:o damit:q man:s die_Schritte:o nicht:o hört.:ve'], ['um … zu', 'Sie:s brauchen:v den_Schlüssel,:o um:q sie:o aufzuschließen.:ve'], 'damit: new subject, verb at the end. um … zu: same subject, zu + infinitive at the end.'],
      body: `<h3>1 · Two ways to say "so that / in order to"</h3>
<table><tr><th></th><th>use</th><th>example</th></tr>
<tr><td><b>um … zu</b> + infinitive</td><td>same person in both parts</td><td>Sie brauchen den Schlüssel, <b>um</b> die Tür auf<b>zu</b>schließen.</td></tr>
<tr><td><b>damit</b> + clause</td><td>different person, or any time</td><td>Ich kaufe einen Teppich, <b>damit</b> man die Schritte nicht <b>hört</b>.</td></tr></table>
<h3>2 · Same subject? Both work – um … zu is shorter</h3>
<p><i>Ich trage Hausschuhe, <b>um</b> leiser <b>zu</b> sein.</i> = <i>Ich trage Hausschuhe, <b>damit</b> ich leiser <b>bin</b>.</i></p>
<h3>3 · Separable verbs and the question</h3>
<p>zu goes in the middle: auf<b>zu</b>schließen, an<b>zu</b>machen. Question: <b>Wofür?</b> / <b>Wozu?</b> – <i>Wofür ist dieser Schlüssel? – Um den Keller aufzuschließen.</i></p>`,
      ex: [
        ['f', 'Was kann ich machen, ___ es leiser ist?', 'damit', 'New subject (es) → damit.'],
        ['f', 'Sie brauchen den Schlüssel, ___ sie aufzuschließen.', 'um', 'um … zu.'],
        ['f', 'Ich kaufe einen Teppich, damit man die Schritte nicht ___. (hören)', 'hört', 'Verb at the end.'],
        ['f', 'Ich stehe früh auf, um pünktlich ___ sein.', 'zu', 'um … zu + infinitive.'],
        ['f', 'Ich gehe in den Keller, um das Fahrrad ___. (abstellen)', 'abzustellen', 'zu in the middle.'],
        ['f', 'Das Treppenhaus muss frei bleiben, ___ man im Notfall hinauskommt.', 'damit', 'damit + clause.'],
        ['f', '___ ist dieser Schlüssel? (what for)', 'Wofür', 'Wofür / Wozu.'],
        ['m', 'Ich rede mit dem Nachbarn, …', 'damit er mich versteht.|um er mich versteht.|damit er versteht mich.', 0, 'Different subject → damit.'],
        ['m', 'Ich trage Hausschuhe, …', 'um leiser zu sein.|um leiser sein.|damit leiser zu sein.', 0, 'um … zu + infinitive.'],
        ['m', 'Wir informieren die Nachbarn, …', 'damit sie Bescheid wissen.|um sie Bescheid zu wissen.|damit sie wissen Bescheid.', 0, 'Different subject.'],
        ['o', 'ich|lerne|Deutsch|um|mit den Nachbarn|zu sprechen', 'Ich lerne Deutsch, um mit den Nachbarn zu sprechen', 'zu + infinitive last.'],
        ['t', 'I\'m buying a rug so that it\'s quieter.', 'Ich kaufe einen Teppich, damit es leiser ist', 'damit.']],
      extra: [
        ['f', 'Ich schreibe einen Zettel, ___ alle informiert sind.', 'damit', 'Different subject.'],
        ['f', 'Er spart Geld, um ein Auto zu ___. (kaufen)', 'kaufen', 'Infinitive.'],
        ['f', 'Mach das Fenster zu, damit die Nachbarn die Musik nicht ___. (hören)', 'hören', 'Verb at the end.'],
        ['f', 'Ich brauche den Schlüssel, um den Keller ___. (aufmachen)', 'aufzumachen', 'zu in the middle.'],
        ['f', 'Wir trennen den Müll, ___ die Umwelt zu schützen.', 'um', 'um … zu.'],
        ['f', 'Sie spricht leise, ___ das Baby nicht aufwacht.', 'damit', 'Different subject.'],
        ['m', 'Wozu brauchst du die Leiter?', 'Um die Lampe zu reparieren.|Damit die Lampe zu reparieren.|Um die Lampe reparieren.', 0, 'um … zu.'],
        ['m', 'Ich lege eine Decke unter den Tisch, …', 'damit es leiser ist.|um es leiser ist.|damit leiser es ist.', 0, 'damit + verb last.'],
        ['m', 'Which is right?', 'Ich rufe an, um mich zu entschuldigen.|Ich rufe an, um zu mich entschuldigen.|Ich rufe an, damit mich zu entschuldigen.', 0, 'Pronoun before zu.'],
        ['o', 'die Tür|muss|zu sein|damit|niemand|hereinkommt', 'Die Tür muss zu sein, damit niemand hereinkommt', 'damit: verb last.'],
        ['o', 'er|geht|in den Keller|um|sein Fahrrad|zu holen', 'Er geht in den Keller, um sein Fahrrad zu holen', 'um … zu.'],
        ['t', 'I need the key to unlock the cellar.', 'Ich brauche den Schlüssel, um den Keller aufzuschließen', 'um … zu.'],
        ['t', 'Please tell me so that I can change something. (formal)', 'Bitte sagen Sie es mir, damit ich etwas ändern kann|Sagen Sie es mir bitte, damit ich etwas ändern kann', 'damit.'],
        ['t', 'What is this key for?', 'Wofür ist dieser Schlüssel|Wozu ist dieser Schlüssel|Wofür ist der Schlüssel', 'Wofür.']],
      trans: [['What can I do so that it\'s quieter?', 'Was kann ich machen, damit es leiser ist|Was kann ich tun, damit es leiser ist'], ['You need the key to unlock it. (formal)', 'Sie brauchen den Schlüssel, um sie aufzuschließen|Sie brauchen den Schlüssel, um ihn aufzuschließen'], ['I\'m buying a rug so that you can\'t hear the steps.', 'Ich kaufe einen Teppich, damit man die Schritte nicht hört'],
        ['The stairwell must stay clear so that people can get out.', 'Das Treppenhaus muss frei bleiben, damit man hinauskommt'], ['I\'m learning German to talk to my neighbours.', 'Ich lerne Deutsch, um mit meinen Nachbarn zu sprechen'], ['What do you need it for? (informal)', 'Wofür brauchst du das|Wozu brauchst du das|Wofür brauchst du es']] },
    { id: 'man', short: 'man darf nicht …', ecat: 'Verb forms', title: 'Man darf nicht, man muss, man soll: rules with man', goal: 'Understand and explain rules with man + modal verb: man muss, man darf (nicht), man soll, man kann.',
      target: 'man darf man muss man soll man kann man braucht nicht zu',
      body: `<h3>1 · man = people in general (like English "you" or "one")</h3>
<p>The verb is like er/sie/es: <i>man <b>darf</b>, man <b>muss</b>, man <b>trennt</b></i>. Never use <i>er</i> to refer back to man.</p>
<h3>2 · Rules</h3>
<table><tr><th>meaning</th><th>example</th></tr>
<tr><td>obligation</td><td>Man <b>muss</b> den Müll trennen.</td></tr>
<tr><td>forbidden</td><td>Man <b>darf</b> nach 22 Uhr <b>nicht</b> bohren. / Man <b>darf keine</b> laute Musik hören.</td></tr>
<tr><td>allowed</td><td>Man <b>darf</b> im Hof grillen.</td></tr>
<tr><td>rule from someone else</td><td>Man <b>soll</b> die Nachbarn vorher informieren.</td></tr>
<tr><td>not necessary</td><td>Man <b>muss nicht</b> / <b>braucht nicht zu</b> putzen, wenn …</td></tr>
<tr><td>possible</td><td>Man <b>kann</b> den Plan am Schwarzen Brett finden.</td></tr></table>
<h3>3 · Careful</h3>
<p><i>muss nicht</i> = don't have to (it's optional). <i>darf nicht</i> = mustn't (forbidden). Accusative of man: <b>einen</b>, dative: <b>einem</b> – <i>Das stört einen.</i></p>`,
      ex: [
        ['f', 'Ab 22 Uhr ___ man keine Waschmaschine anmachen. (dürfen)', 'darf', 'man darf.'],
        ['f', 'Man ___ den Müll trennen. (müssen)', 'muss', 'man muss.'],
        ['f', 'Man ___ die Nachbarn vorher informieren. (sollen)', 'soll', 'man soll.'],
        ['f', 'Im Treppenhaus darf man ___ Fahrräder abstellen.', 'keine', 'darf keine + noun.'],
        ['f', 'Glas ___ man zum Glascontainer. (bringen)', 'bringt', 'man + er-form.'],
        ['f', 'Am Sonntag darf man ___ bohren.', 'nicht', 'darf nicht.'],
        ['f', 'Den Plan ___ man am Schwarzen Brett finden. (können)', 'kann', 'man kann.'],
        ['m', 'Quiet hours: after 10 pm …', 'man darf keine laute Musik hören.|man muss keine laute Musik hören.|man kann keine laute Musik hören.', 0, 'Forbidden → darf nicht / keine.'],
        ['m', 'You don\'t have to clean if you pay for it.', 'Man muss nicht putzen, wenn man dafür bezahlt.|Man darf nicht putzen, wenn man dafür bezahlt.|Man soll nicht putzen, wenn man dafür bezahlt.', 0, 'muss nicht = not necessary.'],
        ['m', 'Which is right?', 'Man darf hier rauchen, wenn man das Fenster öffnet.|Man darf hier rauchen, wenn er das Fenster öffnet.|Man dürfen hier rauchen.', 0, 'man … man.'],
        ['o', 'man|darf|im Hof|grillen', 'Man darf im Hof grillen||Im Hof darf man grillen', 'Modal second.'],
        ['t', 'You mustn\'t drill on Sundays.', 'Am Sonntag darf man nicht bohren|Man darf am Sonntag nicht bohren|Sonntags darf man nicht bohren', 'darf nicht.']],
      extra: [
        ['f', 'Hier ___ man nicht parken. (dürfen)', 'darf', 'Forbidden.'],
        ['f', 'Man braucht nicht ___ klingeln, die Tür ist offen.', 'zu', 'brauchen nicht zu.'],
        ['f', 'Wie ___ man das auf Deutsch? (sagen)', 'sagt', 'man + er-form.'],
        ['f', 'Man ___ keine fremden Personen ins Haus lassen. (sollen)', 'soll', 'Rule.'],
        ['f', 'Bioabfall ___ man in die braune Tonne. (werfen)', 'wirft', 'werfen → wirft.'],
        ['f', 'Laute Musik stört ___. (man, Akk.)', 'einen', 'man → einen.'],
        ['m', 'In Deutschland … man an der Haustür die Schuhe nicht ausziehen.', 'muss|darf|soll nicht', 0, 'Not necessary: muss nicht.'],
        ['m', 'Was darf man im Treppenhaus nicht?', 'Man darf dort keine Kinderwagen abstellen.|Man muss dort Kinderwagen abstellen.|Man darf dort Kinderwagen abstellen nicht.', 0, 'darf keine.'],
        ['m', 'man in the dative:', 'Das kann einem passieren.|Das kann man passieren.|Das kann einen passieren.', 0, 'Dative: einem.'],
        ['o', 'muss|man|die Haustür|ab 22 Uhr|schließen', 'Man muss die Haustür ab 22 Uhr schließen||Ab 22 Uhr muss man die Haustür schließen', 'Modal second.'],
        ['o', 'man|darf|keine laute Musik|hören', 'Man darf keine laute Musik hören', 'darf keine.'],
        ['t', 'You have to separate the rubbish.', 'Man muss den Müll trennen', 'man muss.'],
        ['t', 'You can barbecue in the courtyard.', 'Man darf im Hof grillen|Man kann im Hof grillen|Im Hof darf man grillen', 'darf / kann.'],
        ['t', 'You don\'t have to ring.', 'Man muss nicht klingeln|Man braucht nicht zu klingeln', 'muss nicht.']],
      trans: [['After 10 pm you mustn\'t use the washing machine.', 'Ab 22 Uhr darf man die Waschmaschine nicht anmachen|Ab 22 Uhr darf man keine Waschmaschine anmachen|Nach 22 Uhr darf man keine Waschmaschine anmachen'], ['You have to separate the rubbish.', 'Man muss den Müll trennen'], ['You should inform your neighbours beforehand.', 'Man soll die Nachbarn vorher informieren|Man soll seine Nachbarn vorher informieren'],
        ['You can find the rota on the noticeboard.', 'Man kann den Plan am Schwarzen Brett finden|Den Plan kann man am Schwarzen Brett finden'], ['You mustn\'t leave bikes in the hallway.', 'Man darf keine Fahrräder im Flur abstellen|Im Flur darf man keine Fahrräder abstellen'], ['You don\'t have to clean.', 'Man muss nicht putzen|Man braucht nicht zu putzen']] },
    { id: 'partikeln', short: 'doch, mal, ja, eigentlich', ecat: 'Words', title: 'Sagen Sie es mir doch bitte! softening words', goal: 'Sound friendlier with doch, mal, ja, eigentlich, denn, vielleicht – especially in requests and complaints.',
      target: 'doch mal ja eigentlich denn vielleicht',
      body: `<h3>1 · Small words, big effect</h3>
<p>These words don't change the facts, but they change the tone. A request without them can sound harsh: <i>Tragen Sie Hausschuhe!</i> → <i>Könnten Sie <b>vielleicht</b> Hausschuhe tragen?</i></p>
<table><tr><th>word</th><th>effect</th><th>example</th></tr>
<tr><td><b>mal</b></td><td>makes a request casual, "just"</td><td>Ich wollte <b>mal</b> mit Ihnen sprechen. Schauen Sie <b>mal</b>!</td></tr>
<tr><td><b>doch</b></td><td>friendly push / encouragement</td><td>Sagen Sie es mir <b>doch</b> bitte direkt! Komm <b>doch</b> mit!</td></tr>
<tr><td><b>ja</b></td><td>"as we both know", reassuring</td><td>Ich will Sie <b>ja</b> nicht stören.</td></tr>
<tr><td><b>eigentlich</b></td><td>"actually", softens a contradiction</td><td>Es gibt <b>eigentlich</b> einen Fahrradkeller.</td></tr>
<tr><td><b>denn</b></td><td>interest in questions</td><td>Was gibt es <b>denn</b>? Wo ist <b>denn</b> der Keller?</td></tr>
<tr><td><b>vielleicht</b></td><td>polite suggestion</td><td><b>Vielleicht</b> könnten Sie leiser sein?</td></tr></table>
<h3>2 · Position</h3>
<p>Usually after the verb and pronouns, before <i>nicht</i> and the rest: <i>Kommen Sie <b>doch mal</b> vorbei!</i> Combination: <b>doch mal</b>, <b>ja mal</b>.</p>`,
      ex: [
        ['m', 'A friendly request:', 'Sagen Sie es mir doch bitte direkt!|Sagen Sie es mir direkt!|Sie sagen es mir direkt.', 0, 'doch bitte softens.'],
        ['m', 'Most polite complaint:', 'Könnten Sie vielleicht etwas leiser sein?|Seien Sie leiser!|Sie sind zu laut.', 0, 'Könnten + vielleicht.'],
        ['m', 'Interested question:', 'Was gibt es denn?|Was gibt es?|Gibt es was?', 0, 'denn shows interest.'],
        ['f', 'Ich wollte ___ mit Ihnen sprechen. (just)', 'mal', 'casual: mal.'],
        ['f', 'Ich will Sie ___ nicht stören. (as you know)', 'ja', 'ja = reassuring.'],
        ['f', 'Es gibt ___ einen Fahrradkeller. (actually)', 'eigentlich', 'eigentlich.'],
        ['f', 'Wo ist ___ der Keller? (interest)', 'denn', 'denn in questions.'],
        ['f', 'Komm ___ mit! Das wird lustig. (encouraging)', 'doch', 'doch.'],
        ['m', 'Correct order:', 'Kommen Sie doch mal vorbei!|Kommen Sie mal doch vorbei!|Doch kommen Sie mal vorbei!', 0, 'doch mal.'],
        ['m', 'Which sounds softer?', 'Das ist eigentlich nicht erlaubt.|Das ist nicht erlaubt!|Verboten!', 0, 'eigentlich softens.'],
        ['o', 'könnten|Sie|vielleicht|Hausschuhe|tragen', 'Könnten Sie vielleicht Hausschuhe tragen', 'Polite request.'],
        ['t', 'What\'s the matter? (with denn)', 'Was gibt es denn|Was ist denn los', 'denn.']],
      extra: [
        ['f', 'Schau ___! Da ist der Briefkasten. (just)', 'mal', 'mal.'],
        ['f', 'Das habe ich ___ nicht gewusst. (actually)', 'eigentlich', 'eigentlich.'],
        ['f', 'Setzen Sie sich ___! (friendly)', 'doch', 'doch.'],
        ['f', 'Wie heißt du ___? (interest)', 'denn', 'denn.'],
        ['f', 'Das ist ___ kein Problem. (as we know)', 'ja', 'ja.'],
        ['f', '___ können wir zusammen eine Lösung finden. (perhaps)', 'Vielleicht', 'vielleicht.'],
        ['m', 'You want to invite a neighbour casually:', 'Kommen Sie doch mal auf einen Kaffee vorbei!|Kommen Sie auf einen Kaffee!|Sie kommen auf einen Kaffee.', 0, 'doch mal.'],
        ['m', 'Your neighbour\'s music is loud. Best start:', 'Entschuldigung, ich wollte mal kurz mit Ihnen sprechen.|Ihre Musik ist zu laut!|Machen Sie die Musik aus!', 0, 'mal + kurz.'],
        ['m', 'Reassure: I don\'t want to complain.', 'Ich will mich ja nicht beschweren.|Ich will mich nicht beschweren!|Ich beschwere mich nicht.', 0, 'ja reassures.'],
        ['o', 'ich|wollte|Sie|mal|etwas|fragen', 'Ich wollte Sie mal etwas fragen', 'mal after the pronoun.'],
        ['o', 'sagen Sie|es mir|doch|bitte', 'Sagen Sie es mir doch bitte', 'doch after pronouns.'],
        ['t', 'I just wanted to talk to you. (formal)', 'Ich wollte mal mit Ihnen sprechen|Ich wollte mal mit Ihnen reden', 'mal.'],
        ['t', 'Actually, there is a bike cellar.', 'Es gibt eigentlich einen Fahrradkeller|Eigentlich gibt es einen Fahrradkeller', 'eigentlich.'],
        ['t', 'Come along! (friendly, informal)', 'Komm doch mit|Komm doch mal mit', 'doch.']],
      trans: [['I just wanted to talk to you. (formal)', 'Ich wollte mal mit Ihnen sprechen|Ich wollte mal mit Ihnen reden'], ['I really don\'t want to disturb you. (formal, with ja)', 'Ich will Sie ja nicht stören|Ich möchte Sie ja nicht stören'], ['Please just tell me directly! (formal, with doch)', 'Sagen Sie es mir doch bitte direkt|Sagen Sie es mir doch direkt'],
        ['What\'s the matter? (with denn)', 'Was gibt es denn|Was ist denn los'], ['Actually I didn\'t know that.', 'Das habe ich eigentlich nicht gewusst|Eigentlich habe ich das nicht gewusst|Das wusste ich eigentlich nicht'], ['Could you maybe wear slippers? (formal)', 'Könnten Sie vielleicht Hausschuhe tragen']] }
  ],
  roleplay: { title: 'Talking to a noisy neighbour', role: 'You are Lukas, a 25-year-old student who lives above the learner. You often play guitar and have friends over until late. The learner rings your bell to talk about the noise. At first be a bit surprised and defensive ("Es ist doch erst zehn!"), then become understanding and agree on a solution: no guitar after 21:30, and you will warn them before parties. Ask them politely for something in return (e.g. their child\'s pushchair in the hallway). Use Sie at first; offer du at the end.', start: 'Oh, hallo! Sie sind doch die Nachbarin oder der Nachbar von unten, oder? Was gibt\'s?' },
  writing: { title: 'A note for the neighbours', prompt: 'Sie feiern am Samstag Ihren Geburtstag zu Hause. Schreiben Sie einen Zettel für das Treppenhaus (50–70 Wörter): Wer sind Sie? Was ist wann? Entschuldigen Sie sich für den Lärm. Bis wann wird gefeiert? Laden Sie die Nachbarn ein oder geben Sie eine Telefonnummer.',
    model: 'Liebe Nachbarinnen und Nachbarn,\nam Samstag, dem 14. Juni, feiere ich meinen Geburtstag. Die Party beginnt um 19 Uhr in meiner Wohnung im 2. Stock links. Es wird vielleicht etwas lauter als sonst – dafür entschuldige ich mich schon jetzt. Wir machen die Musik um 23 Uhr leiser, damit Sie schlafen können. Wenn es Sie trotzdem stört, klingeln Sie doch einfach. Und wer möchte, ist herzlich eingeladen!\nViele Grüße\nFatima Haddou',
    rubric: [['I said who I am and where I live.', 'I gave the date and time.', 'I apologised in advance for the noise.', 'I promised something (damit …).', 'I gave a way to contact me or invited them.'], 'Use a softening word: doch, mal, gern.'] },
  transfer: { title: 'The bike in the stairwell', who: 'Frau Kowalski, the caretaker (Hausmeisterin)',
    sit: 'There was a note on your door: "Bitte kein Kinderwagen im Treppenhaus!" You go to the caretaker to explain that you have nowhere else for the pushchair and to find a solution together.',
    goals: ['Explain your situation politely', 'Ask about rules and possibilities (Darf man …? Kann man …?)', 'React to her suggestion and agree on a solution'],
    open: 'Ja, bitte? Ach, Sie sind aus dem dritten Stock, oder? Kommen Sie wegen des Zettels?',
    twist: 'Im Fahrradkeller ist leider kein Platz mehr. Aber hinter dem Haus gibt es einen kleinen Schuppen. Dafür brauchen Sie einen Schlüssel von der Hausverwaltung.',
    m1: 'Ja, genau. Es tut mir leid wegen des Kinderwagens. Ich wohne im dritten Stock, und es gibt keinen Aufzug. Ich kann den Kinderwagen nicht jeden Tag hochtragen. Darf man ihn vielleicht unten unter die Treppe stellen?',
    m2: 'Das ist eine gute Idee. Dann rufe ich morgen bei der Hausverwaltung an, um einen Schlüssel für den Schuppen zu bekommen. Darf der Kinderwagen bis dahin noch unter der Treppe stehen?',
    conv: [[0, 'Ja, bitte? Kommen Sie wegen des Zettels?', 'Yes? Are you here because of the note?'],
      [1, 'Ja, genau. Es tut mir leid wegen des Kinderwagens.', 'Yes, exactly. I\'m sorry about the pushchair.'],
      [0, 'Na ja, in der Hausordnung steht, dass das Treppenhaus frei bleiben muss.', 'Well, the house rules say that the stairwell must stay clear.'],
      [1, 'Das verstehe ich. Aber ich wohne im dritten Stock, und es gibt keinen Aufzug.', 'I understand. But I live on the third floor, and there\'s no lift.'],
      [0, 'Hm, das ist natürlich schwierig mit einem Baby.', 'Hmm, that\'s difficult with a baby, of course.'],
      [1, 'Darf man den Kinderwagen vielleicht unten unter die Treppe stellen?', 'Could the pushchair maybe go downstairs under the stairs?'],
      [0, 'Eigentlich nicht, wegen der Feuerwehr. Im Notfall muss alles frei sein.', 'Actually no, because of the fire brigade. In an emergency everything must be clear.'],
      [1, 'Und im Fahrradkeller?', 'And in the bike cellar?'],
      [0, 'Da ist leider kein Platz mehr. Aber hinter dem Haus gibt es einen kleinen Schuppen.', 'Unfortunately there\'s no more space there. But there\'s a small shed behind the building.'],
      [1, 'Oh, das wusste ich gar nicht. Kann man den benutzen?', 'Oh, I didn\'t know that at all. Can it be used?'],
      [0, 'Ja, aber Sie brauchen einen Schlüssel von der Hausverwaltung.', 'Yes, but you need a key from the property management.'],
      [1, 'Dann rufe ich morgen an, um einen Schlüssel zu bekommen.', 'Then I\'ll call tomorrow to get a key.'],
      [0, 'Gut. Und bis dahin lassen wir den Kinderwagen unter der Treppe. Ich sage den anderen Bescheid.', 'Good. And until then we\'ll leave the pushchair under the stairs. I\'ll let the others know.'],
      [1, 'Das ist wirklich nett von Ihnen. Vielen Dank!', 'That\'s really kind of you. Thank you very much!'],
      [0, 'Gern. Fragen Sie doch einfach, wenn Sie etwas brauchen.', 'You\'re welcome. Just ask if you need anything.']] },
  talk: {
    quick: [
      ['Kennen Sie Ihre Nachbarn gut?', 'Do you know your neighbours well?', 'Ich kenne nur die Familie neben mir. Wir grüßen uns immer im Treppenhaus.'],
      ['Gab es schon einmal Probleme mit Nachbarn?', 'Have there ever been problems with neighbours?', 'Ja, einmal war die Musik von oben sehr laut. Ich habe mit dem Nachbarn gesprochen, und jetzt ist es besser.'],
      ['Welche Regeln in Ihrem Haus finden Sie wichtig?', 'Which rules in your building do you find important?', 'Ich finde die Ruhezeiten wichtig, damit alle gut schlafen können.']],
    twist: { say: 'Hm, ich muss ehrlich sagen: Das mit der Waschmaschine war nicht ich, sondern die Familie neben Ihnen.', en: 'Hmm, I have to be honest: the washing machine wasn\'t me, but the family next to you.', opts: [
      ['Oh, Entschuldigung! Das wusste ich nicht. Dann spreche ich mal mit der Familie.', true, 'You apologise and react to the new information.'],
      ['Ach so! Dann tut es mir leid. Aber die Musik am Abend, war die von Ihnen?', true, 'You apologise and check the other point.'],
      ['Gut, dann machen Sie bitte die Waschmaschine nicht mehr so spät an.', false, 'Listen again: it wasn\'t this neighbour.']] },
    talk: { who: 'Herr Wagner, your neighbour', start: 'a', nodes: {
      a: ['Guten Abend. Entschuldigen Sie die Störung.', 'Good evening. Sorry to disturb you.', 'Guten Abend. Kein Problem. Was gibt es denn?',
        [[['was', 'gibt', 'problem', 'hallo', 'abend', 'bitte'], 'Es ist abends oft ziemlich laut bei Ihnen.', 'It\'s often quite loud at your place in the evening.', 'b']], 0],
      b: ['Es ist abends oft laut.', 'It\'s often loud in the evening.', 'Oh, das tut mir leid. Das wusste ich nicht.',
        [[['leid', 'entschuldigung', 'sorry', 'wusste', 'nicht'], 'Gestern lief die Waschmaschine noch um halb elf.', 'Yesterday the washing machine was still running at half past ten.', 'c'],
         [['nein', 'nicht ich', 'nicht wahr', 'stimmt nicht'], 'Hm, ich glaube, es kommt aus Ihrer Wohnung.', 'Hmm, I think it comes from your flat.', 'c']], 0],
      c: ['Können Sie etwas ändern?', 'Can you change something?', 'Ja, natürlich. Ich wasche dann am Wochenende, damit es abends leiser ist.',
        [[['ja', 'natürlich', 'wochenende', 'damit', 'hausschuhe', 'teppich', 'leiser'], 'Das wäre sehr nett. Vielen Dank!', 'That would be very kind. Thank you!', 'd']], 0],
      d: ['Vielen Dank für Ihr Verständnis.', 'Thank you for your understanding.', 'Sagen Sie es mir doch direkt, wenn es wieder zu laut ist.',
        [[['sagen', 'direkt', 'wieder', 'gern', 'bitte'], 'Das mache ich. Gute Nacht!', 'I will. Good night!', 'z'],
         [['danke', 'gute nacht', 'abend'], 'Gute Nacht!', 'Good night!', 'z']], 0],
      z: ['Schönen Abend noch!', 'Have a nice evening!'] } },
    chunks: [['Entschuldigen Sie die Störung.', 'Sorry to disturb you.', 'starting politely'], ['Ich wollte mal mit Ihnen sprechen.', 'I just wanted to talk to you.', 'raising a problem'], ['Das wusste ich gar nicht.', 'I didn\'t know that at all.', 'reacting'], ['Was kann ich machen, damit …?', 'What can I do so that …?', 'finding a solution'], ['Könnten Sie vielleicht …?', 'Could you maybe …?', 'polite requests'], ['Sagen Sie es mir doch direkt.', 'Just tell me directly.', 'keeping peace']]
  },
  task: ['speak', 'I can talk to a neighbour about a problem and find a solution.', 'Your neighbour\'s dog barks every day for hours while she is at work. You meet her in the stairwell. Speak for 45–60 seconds.', ['Start politely and explain the problem (mal, eigentlich)', 'Say why it is a problem for you', 'Suggest a solution (vielleicht könnten Sie …, damit …)'], 'Hallo Frau Becker, haben Sie kurz Zeit? Ich wollte mal mit Ihnen sprechen. Ihr Hund bellt eigentlich jeden Tag, wenn Sie bei der Arbeit sind, manchmal stundenlang. Ich arbeite im Homeoffice und kann mich dann schlecht konzentrieren. Ich will mich ja nicht beschweren, aber vielleicht könnten Sie einen Hundesitter fragen, damit er nicht so lange allein ist? Oder sollen wir zusammen eine Lösung suchen?'],
  gloss: { wagner: '(name)', fatima: '(name)', 'was gibt es denn': 'what\'s the matter', 'bis elf uhr': 'until eleven', 'vor allem': 'mainly', möbelrücken: 'moving furniture', lief: 'was running', 'halb elf': 'half past ten', 'das stimmt': 'that\'s right', spät: 'late', schnell: 'quickly', 'laute musik': 'loud music', 'richtig gelesen': 'read properly', briefkästen: 'letterboxes', aufstehen: 'get up', leiser: 'quieter', tragen: 'wear', wohnzimmer: 'living room', fahrradkeller: 'bike cellar', 'hinten links': 'at the back on the left', schlüssel: 'key', wofür: 'what for', 'schlafen sie gut': 'sleep well' },
  dictation: [['Entschuldigen Sie die Störung.', 'Sorry to disturb you.'], ['Was kann ich machen, damit es leiser ist?', 'What can I do so that it\'s quieter?'], ['Ab zweiundzwanzig Uhr darf man keine laute Musik hören.', 'After 10 pm you mustn\'t play loud music.'], ['Sagen Sie es mir doch bitte direkt.', 'Please just tell me directly.']]
});

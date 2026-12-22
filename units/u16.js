/* Unit 16 · Am Arbeitsplatz (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u16', level: 'A2', title: 'Am Arbeitsplatz', en: 'At work', boss: '🗂️',
  goal: 'Ask colleagues for help, swap a shift, make suggestions and talk about conditions with wenn.',
  culture: "Working hours are usually recorded, and overtime (Überstunden) is either paid or taken as time off (Freizeitausgleich). By law you get a break of at least 30 minutes after six hours of work. Holiday requests (Urlaubsantrag) are made early, often for the whole year. Many companies have a works council (Betriebsrat) that represents employees. Whether colleagues use du or Sie depends on the company: in offices and start-ups du is common, in traditional companies Sie – follow your colleagues, and let the person in a higher position offer du.",
  dialogue: { id: 'schicht', title: 'Swapping a shift', who: ['Sandra', 'Daniel'], lines: [
    [1, 'Hallo Sandra, hast du kurz Zeit? Ich hätte eine Bitte.'],
    [0, 'Klar, worum geht es?'],
    [1, 'Nächsten Samstag hat meine Tochter Geburtstag. Ich habe aber Spätschicht. Würdest du vielleicht mit mir tauschen?'],
    [0, 'Hm, nächsten Samstag … Ich habe Frühschicht. Das heißt, du würdest meine Frühschicht übernehmen?'],
    [1, 'Genau. Wenn du meine Spätschicht machst, übernehme ich deine Frühschicht.'],
    [0, 'Eigentlich wollte ich am Samstagabend ins Theater gehen.'],
    [1, 'Oh, das wusste ich nicht. Dann frage ich lieber jemand anderen.'],
    [0, 'Warte mal. Wenn ich die Karten auf Freitag umtauschen kann, ist es kein Problem.'],
    [1, 'Das wäre super! Und wenn es nicht klappt, bin ich dir nicht böse.'],
    [0, 'Ich rufe gleich im Theater an. Was sagt denn die Stationsleitung?'],
    [1, 'Frau Krause hat gesagt, dass es in Ordnung ist, wenn wir uns einigen.'],
    [0, 'Gut. Dann trage ich den Tausch in den Dienstplan ein, sobald ich Bescheid weiß.'],
    [1, 'Danke! Du hast echt was gut bei mir.'],
    [0, 'Schon gut. Ach, könntest du mir übrigens bei der Dokumentation helfen? Ich verstehe das neue Programm noch nicht.'],
    [1, 'Natürlich. Wie wäre es nach der Übergabe um zwei? Dann haben wir eine halbe Stunde Zeit.'],
    [0, 'Perfekt. Und noch etwas: Wollen wir in der Pause zusammen in die Kantine gehen?'],
    [1, 'Gern, heute gibt es Lasagne. Ich lade dich ein, als Dankeschön.'],
    [0, 'Das musst du nicht. Aber ich sage nicht nein!'],
    [0, 'So, ich habe gerade im Theater angerufen. Die Karten für Freitag sind kein Problem!'],
    [1, 'Super, vielen Dank! Dann sehen wir uns um zwei.']],
    qs: [["Why does Daniel want to swap shifts?", "It's his daughter's birthday|He is ill|He has a doctor's appointment", 0], ["What did Sandra want to do on Saturday evening?", "Go to the theatre|Go to the cinema|Visit her parents", 0],
      ["What does Sandra need help with?", "The new documentation program|Her shift plan|A patient", 0], ["What does Daniel do as a thank-you?", "He invites her to lunch in the canteen|He buys theatre tickets|He gives her flowers", 0]],
    qsDE: [["Warum möchte Daniel die Schicht tauschen?", "Seine Tochter hat Geburtstag|Er ist krank|Er hat einen Arzttermin"], ["Was wollte Sandra am Samstagabend machen?", "Ins Theater gehen|Ins Kino gehen|Ihre Eltern besuchen"],
      ["Wobei braucht Sandra Hilfe?", "Beim neuen Programm für die Dokumentation|Bei ihrem Dienstplan|Bei einem Patienten"], ["Was macht Daniel als Dankeschön?", "Er lädt sie in der Kantine zum Essen ein|Er kauft Theaterkarten|Er schenkt ihr Blumen"]] },
  text: { id: 'arbeitsalltag', title: 'Arbeitsalltag in Deutschland', text: `In Deutschland arbeiten Vollzeitbeschäftigte meistens zwischen 38 und 40 Stunden pro Woche. In vielen Firmen gibt es Gleitzeit: Man kann zum Beispiel zwischen sieben und neun Uhr anfangen, wenn man seine Stunden am Ende des Monats schafft. Wer länger arbeitet, macht Überstunden. Diese werden bezahlt oder man bekommt dafür freie Tage.
Nach sechs Stunden Arbeit muss man mindestens dreißig Minuten Pause machen. Viele Kolleginnen und Kollegen essen zusammen in der Kantine oder treffen sich in der Kaffeeküche. Dort spricht man nicht nur über die Arbeit, sondern auch über das Wochenende oder den letzten Urlaub.
Jedes Jahr hat man Anspruch auf mindestens zwanzig Urlaubstage bei einer Fünftagewoche. Die meisten Arbeitnehmer bekommen aber 25 bis 30 Tage. Den Urlaub muss man vorher beantragen. Wenn mehrere Kollegen gleichzeitig frei haben wollen, entscheidet oft der Chef oder die Chefin.
Wenn man krank ist, ruft man vor Arbeitsbeginn an. Ab dem vierten Krankheitstag braucht man eine Krankschreibung vom Arzt. In größeren Firmen gibt es einen Betriebsrat. Er vertritt die Interessen der Mitarbeiter, zum Beispiel bei Fragen zu Arbeitszeiten oder bei Kündigungen.
Und duzen oder siezen? Das ist von Firma zu Firma verschieden. Wer unsicher ist, beginnt mit „Sie" und wartet, bis die Kollegen das „Du" anbieten.`,
    easy: `In Deutschland arbeiten viele Menschen 38 bis 40 Stunden pro Woche. Oft gibt es Gleitzeit: Man kann zwischen sieben und neun Uhr anfangen. Wer länger arbeitet, macht Überstunden.
Nach sechs Stunden Arbeit muss man dreißig Minuten Pause machen. Viele essen zusammen in der Kantine.
Man hat mindestens zwanzig Urlaubstage im Jahr, meistens aber 25 bis 30. Den Urlaub muss man vorher beantragen.
Wenn man krank ist, ruft man vor der Arbeit an. Ab dem vierten Tag braucht man eine Krankschreibung. In großen Firmen gibt es einen Betriebsrat. Er hilft den Mitarbeitern.
Duzen oder siezen? Wer unsicher ist, sagt zuerst „Sie".`,
    gloss: 'vollzeitbeschäftigte:full-time employees;zwischen:between;gleitzeit:flexitime;schafft:manages (to do);länger:longer;werden bezahlt:are paid;dafür:for it;freie:free;mindestens:at least;kolleginnen:colleagues (f);kaffeeküche:office kitchen;nicht nur … sondern auch:not only … but also;letzten:last;anspruch auf:right to;urlaubstage:days of holiday;fünftagewoche:five-day week;arbeitnehmer:employees;vorher:beforehand;mehrere:several;gleichzeitig:at the same time;entscheidet:decides;arbeitsbeginn:start of work;krankheitstag:day of illness;größeren:larger;betriebsrat:works council;vertritt:represents;interessen:interests;mitarbeiter:employees;kündigungen:dismissals;duzen:say du;siezen:say Sie;verschieden:different;unsicher:unsure;anbieten:offer',
    qs: [["What is Gleitzeit?", "Flexible start times|A longer lunch break|Working at the weekend", 0], ["How long must your break be after six hours?", "At least 30 minutes|10 minutes|One hour", 0],
      ["From which day of illness do you need a sick note?", "From the fourth day|From the first day|After two weeks", 0], ["What does the Betriebsrat do?", "It represents the employees' interests|It pays the salaries|It writes the shift plan", 0]],
    qsDE: [["Was ist Gleitzeit?", "Flexible Anfangszeiten|Eine längere Mittagspause|Arbeit am Wochenende"], ["Wie lange muss die Pause nach sechs Stunden sein?", "Mindestens 30 Minuten|10 Minuten|Eine Stunde"],
      ["Ab welchem Krankheitstag braucht man eine Krankschreibung?", "Ab dem vierten Tag|Ab dem ersten Tag|Nach zwei Wochen"], ["Was macht der Betriebsrat?", "Er vertritt die Interessen der Mitarbeiter|Er bezahlt die Gehälter|Er schreibt den Dienstplan"]] },
  words: `die Bitte|request|Ich hätte eine [Bitte].|I have a favour to ask.
klar|sure, of course|[Klar], worum geht es?|Sure, what's it about?
tauschen|to swap|Würdest du vielleicht mit mir [tauschen]?|Would you maybe swap with me?
übernehmen|to take over|Das heißt, du würdest meine Frühschicht [übernehmen]?|So you'd take over my early shift?
eigentlich|actually|[Eigentlich] wollte ich am Samstagabend ins Theater gehen.|Actually I wanted to go to the theatre on Saturday evening.
jemand anderes|someone else|Dann frage ich lieber [jemand anderen].|Then I'd better ask someone else.
umtauschen|to exchange|Wenn ich die Karten auf Freitag [umtauschen] kann, ist es kein Problem.|If I can exchange the tickets for Friday, it's no problem.
böse sein|to be angry (with someone)|Und wenn es nicht klappt, bin ich dir nicht [böse].|And if it doesn't work out, I won't be angry with you.
sich einigen|to agree|Frau Krause hat gesagt, dass es in Ordnung ist, wenn wir [uns einigen].|Ms Krause said that it's fine if we agree between us.
der Dienstplan|rota, duty roster|Dann trage ich den Tausch in den [Dienstplan] ein, sobald ich Bescheid weiß.|Then I'll enter the swap in the rota as soon as I know.
sobald|as soon as|Dann trage ich den Tausch in den Dienstplan ein, [sobald] ich Bescheid weiß.|Then I'll enter the swap in the rota as soon as I know.
Bescheid wissen|to know (have the information)|Dann trage ich den Tausch in den Dienstplan ein, sobald ich [Bescheid weiß].|Then I'll enter the swap in the rota as soon as I know.
die Dokumentation|documentation, records|Ach, könntest du mir übrigens bei der [Dokumentation] helfen?|Oh, by the way, could you help me with the documentation?
Wie wäre es …?|How about …?|[Wie wäre es] nach der Übergabe um zwei?|How about after the handover at two?
die Übergabe|handover|Wie wäre es nach der [Übergabe] um zwei?|How about after the handover at two?
die Kantine|canteen|Wollen wir in der Pause zusammen in die [Kantine] gehen?|Shall we go to the canteen together at break?
das Dankeschön|thank-you|Ich lade dich ein, als [Dankeschön].|I'll treat you, as a thank-you.
die Gleitzeit|flexitime|In vielen Firmen gibt es [Gleitzeit]|Many companies have flexitime.
die Überstunde|overtime (hour)|Wer länger arbeitet, macht [Überstunden].|Anyone who works longer does overtime.
die Kollegin|colleague (f)|Viele [Kolleginnen] und Kollegen essen zusammen in der Kantine oder treffen sich in der Kaffeeküche.|Many colleagues eat together in the canteen or meet in the office kitchen.
nicht nur … sondern auch|not only … but also|Dort spricht man [nicht nur] über die Arbeit, [sondern auch] über das Wochenende oder den letzten Urlaub.|There people talk not only about work but also about the weekend or their last holiday.
der Anspruch|right, entitlement|Jedes Jahr hat man [Anspruch] auf mindestens zwanzig Urlaubstage bei einer Fünftagewoche|Every year you are entitled to at least twenty days' holiday with a five-day week.
der Arbeitnehmer|employee|Die meisten [Arbeitnehmer] bekommen aber 25 bis 30 Tage|But most employees get 25 to 30 days.
gleichzeitig|at the same time|Wenn mehrere Kollegen [gleichzeitig] frei haben wollen, entscheidet oft der Chef oder die Chefin.|If several colleagues want time off at the same time, the boss often decides.
entscheiden|to decide|Wenn mehrere Kollegen gleichzeitig frei haben wollen, [entscheidet] oft der Chef oder die Chefin.|If several colleagues want time off at the same time, the boss often decides.
der Chef|boss (m)|Wenn mehrere Kollegen gleichzeitig frei haben wollen, entscheidet oft der [Chef] oder die Chefin.|If several colleagues want time off at the same time, the boss often decides.
der Betriebsrat|works council|In größeren Firmen gibt es einen [Betriebsrat].|Larger companies have a works council.
vertreten|to represent; to stand in for|Er [vertritt] die Interessen der Mitarbeiter, zum Beispiel bei Fragen zu Arbeitszeiten oder bei Kündigungen.|It represents the employees' interests, for example in questions about working hours or dismissals.
der Mitarbeiter|employee, member of staff|Er vertritt die Interessen der [Mitarbeiter], zum Beispiel bei Fragen zu Arbeitszeiten oder bei Kündigungen.|It represents the employees' interests, for example in questions about working hours or dismissals.
die Arbeitszeit|working hours|Er vertritt die Interessen der Mitarbeiter, zum Beispiel bei Fragen zu [Arbeitszeiten] oder bei Kündigungen.|It represents the employees' interests, for example in questions about working hours or dismissals.
duzen|to say du (to someone)|Und [duzen] oder siezen?|And du or Sie?
siezen|to say Sie (to someone)|Und duzen oder [siezen]?|And du or Sie?
unsicher|unsure|Wer [unsicher] ist, beginnt mit „Sie" und wartet, bis die Kollegen das „Du" anbieten.|If you're unsure, start with "Sie" and wait until your colleagues offer "du".
anbieten|to offer|Wer unsicher ist, beginnt mit „Sie" und wartet, bis die Kollegen das „Du" [anbieten].|If you're unsure, start with "Sie" and wait until your colleagues offer "du".`,
  grammar: [
    { id: 'wuensche', short: 'würde, wäre, hätte', ecat: 'Verb forms', title: 'Würdest du …? Das wäre super! asking, wishing, suggesting', goal: 'Ask for favours, make suggestions and express wishes with würde, wäre, hätte and könnte.',
      target: 'würde würdest würden wäre wären hätte hätten könnte könntest könnten',
      body: `<h3>1 · Asking a colleague for a favour</h3>
<p><i><b>Würdest</b> du mit mir tauschen? <b>Könntest</b> du mir helfen? Ich <b>hätte</b> eine Bitte.</i> – softer than <i>Kannst du …?</i></p>
<h3>2 · Suggestions</h3>
<table><tr><th>suggestion</th><th>example</th></tr>
<tr><td>Wie wäre es mit …? / Wie wäre es, wenn …?</td><td>Wie wäre es mit Montag?</td></tr>
<tr><td>Wir könnten …</td><td>Wir könnten zusammen in die Kantine gehen.</td></tr>
<tr><td>Du solltest / Sie sollten …</td><td>Du solltest mit der Chefin sprechen.</td></tr></table>
<h3>3 · Wishes and reactions</h3>
<p><i>Das <b>wäre</b> super! Ich <b>hätte</b> gern mehr Zeit. Ich <b>würde</b> gern weniger arbeiten.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>sein → wäre</th><th>werden → würde</th><th>sollen → sollte</th></tr>
<tr><td>ich</td><td>wäre</td><td>würde</td><td>sollte</td></tr><tr><td>du</td><td>wärst</td><td>würdest</td><td>solltest</td></tr><tr><td>er / sie / es</td><td>wäre</td><td>würde</td><td>sollte</td></tr>
<tr><td>wir</td><td>wären</td><td>würden</td><td>sollten</td></tr><tr><td>ihr</td><td>wärt</td><td>würdet</td><td>solltet</td></tr><tr><td>sie / Sie</td><td>wären</td><td>würden</td><td>sollten</td></tr></table>`,
      ex: [
        ['f', '___ du mit mir tauschen? (würde)', 'Würdest', 'du würdest.'],
        ['f', 'Ich ___ eine Bitte. (hätte)', 'hätte', 'ich hätte.'],
        ['f', 'Das ___ super! (sein)', 'wäre', 'sein → wäre.'],
        ['f', 'Wie ___ es nach der Übergabe? (sein)', 'wäre', 'Wie wäre es …?'],
        ['f', '___ du mir bei der Dokumentation helfen? (könnte)', 'Könntest', 'du könntest.'],
        ['f', 'Wir ___ zusammen in die Kantine gehen. (könnte)', 'könnten', 'wir könnten.'],
        ['f', 'Du ___ mit der Chefin sprechen. (sollte)', 'solltest', 'Advice: du solltest.'],
        ['m', 'Which is the most polite request?', 'Würden Sie mir bitte helfen?|Helfen Sie mir!|Sie helfen mir.', 0, 'Würden Sie …?'],
        ['m', 'A suggestion:', 'Wie wäre es mit Freitag?|Wie ist es Freitag?|Wie war es mit Freitag?', 0, 'Wie wäre es mit …?'],
        ['m', 'Ich … gern weniger arbeiten.', 'würde|wäre|hätte', 0, 'würde + infinitive.'],
        ['o', 'du|würdest|meine Schicht|übernehmen', 'Würdest du meine Schicht übernehmen', 'würde first, infinitive last.'],
        ['t', 'Could you help me? (informal)', 'Könntest du mir helfen|Würdest du mir helfen', 'Könntest du …?']],
      extra: [
        ['f', '___ Sie morgen früher kommen? (würde)', 'Würden', 'Sie würden.'],
        ['f', 'Es ___ schön, wenn du kommst. (sein)', 'wäre', 'Es wäre schön, wenn …'],
        ['f', 'Ihr ___ mehr Pausen machen. (sollte)', 'solltet', 'ihr solltet.'],
        ['f', 'Ich ___ gern mehr Urlaub. (hätte)', 'hätte', 'ich hätte gern.'],
        ['f', '___ ihr am Wochenende Zeit? (hätte)', 'Hättet', 'ihr hättet.'],
        ['f', 'Wir ___ froh, wenn das klappt. (sein)', 'wären', 'wir wären.'],
        ['m', 'Your colleague is very tired. Advice:', 'Du solltest nach Hause gehen.|Du sollst nach Hause gehen.|Du würdest nach Hause gehen.', 0, 'Advice: solltest.'],
        ['m', 'Hättest du …', 'kurz Zeit?|kurz Zeit hast?|kurz Zeit haben?', 0, 'Hättest du kurz Zeit?'],
        ['m', 'Wie wäre es, wenn wir …', 'die Schicht tauschen?|tauschen die Schicht?|die Schicht tauschen würden wir?', 0, 'wenn → verb last.'],
        ['o', 'wir|könnten|am Montag|telefonieren', 'Wir könnten am Montag telefonieren||Am Montag könnten wir telefonieren', 'Modal second, infinitive last.'],
        ['o', 'wäre|das|wirklich|nett', 'Das wäre wirklich nett', 'Das wäre …'],
        ['t', 'That would be great!', 'Das wäre super|Das wäre toll|Das wäre prima', 'Das wäre …'],
        ['t', 'How about Monday?', 'Wie wäre es mit Montag|Wie wäre es am Montag', 'Wie wäre es mit …?'],
        ['t', 'You should talk to the boss. (informal)', 'Du solltest mit dem Chef sprechen|Du solltest mit der Chefin sprechen|Du solltest mit dem Chef reden', 'solltest.']],
      trans: [['Would you swap with me? (informal)', 'Würdest du mit mir tauschen'], ['I have a favour to ask.', 'Ich hätte eine Bitte'], ['That would be great!', 'Das wäre super|Das wäre toll'],
        ['We could go to the canteen together.', 'Wir könnten zusammen in die Kantine gehen'], ['Could you help me with the program? (informal)', 'Könntest du mir mit dem Programm helfen|Könntest du mir bei dem Programm helfen|Könntest du mir beim Programm helfen'], ['You should take a break. (informal)', 'Du solltest eine Pause machen']] },
    { id: 'wenn', short: 'wenn …, dann …', ecat: 'Word order', title: 'Wenn du meine Schicht machst, …: conditions with wenn', goal: 'Talk about conditions with wenn – and get the word order right when the wenn-clause comes first.',
      target: 'wenn dann sobald falls',
      wo: [['wenn second', 'Ich:s übernehme:v deine_Schicht,:o wenn:q du:s meine:o machst.:ve'], ['wenn first', 'Wenn:q du:s meine:o machst,:ve übernehme:v ich:s deine.:o'], 'After a wenn-clause comes the main verb straight away: verb, verb.'],
      body: `<h3>1 · wenn = if (a condition), verb at the end</h3>
<p><i>Ich übernehme deine Frühschicht, <b>wenn</b> du meine Spätschicht <b>machst</b>.</i></p>
<h3>2 · wenn-clause first: verb – comma – verb</h3>
<p><i><b>Wenn</b> du meine Spätschicht <b>machst</b>, <b>übernehme</b> ich deine Frühschicht.</i> The main clause starts with its verb. You can add <b>dann</b>: <i>Wenn …, dann übernehme ich …</i></p>
<h3>3 · More words like wenn</h3>
<table><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td>falls</td><td>in case</td><td>Falls es nicht klappt, rufe ich dich an.</td></tr>
<tr><td>sobald</td><td>as soon as</td><td>Sobald ich Bescheid weiß, trage ich es ein.</td></tr>
<tr><td>bis</td><td>until</td><td>Warte, bis ich zurück bin.</td></tr></table>
<h3>4 · wenn or ob?</h3>
<p><b>wenn</b> = if (condition). <b>ob</b> = whether (indirect question): <i>Ich weiß nicht, <b>ob</b> es klappt.</i></p>`,
      ex: [
        ['f', 'Wenn du meine Schicht ___, übernehme ich deine. (machen)', 'machst', 'wenn → verb last.'],
        ['f', 'Wenn es nicht klappt, ___ ich dir nicht böse. (sein)', 'bin', 'Main verb right after the comma.'],
        ['f', 'Ich komme mit, ___ ich Zeit habe. (if)', 'wenn', 'Condition → wenn.'],
        ['f', '___ ich Bescheid weiß, trage ich es ein. (as soon as)', 'Sobald', 'as soon as = sobald.'],
        ['f', 'Ich weiß nicht, ___ es klappt. (whether)', 'ob', 'whether = ob.'],
        ['f', 'Wenn ich krank ___, rufe ich vor der Arbeit an. (sein)', 'bin', 'Verb last in the wenn-clause.'],
        ['m', 'Which is right?', 'Wenn ich Zeit habe, helfe ich dir.|Wenn ich habe Zeit, ich helfe dir.|Wenn ich Zeit habe, ich helfe dir.', 0, 'verb, verb.'],
        ['m', 'Which is right?', 'Ich helfe dir, wenn ich Zeit habe.|Ich helfe dir, wenn habe ich Zeit.|Ich helfe dir wenn ich habe Zeit.', 0, 'wenn → verb last.'],
        ['m', '… es regnet, fahre ich mit dem Bus. (in case)', 'Falls|Ob|Dass', 0, 'in case = falls.'],
        ['o', 'wenn du willst|komme|ich|mit', 'Wenn du willst, komme ich mit', 'Verb, verb: willst, komme.'],
        ['o', 'wenn|ich|fertig|bin', 'wenn ich fertig bin', 'wenn → verb last.'],
        ['t', 'If you do my shift, I will do yours. (informal)', 'Wenn du meine Schicht machst, mache ich deine|Wenn du meine Schicht übernimmst, übernehme ich deine', 'Wenn …, verb + subject.']],
      extra: [
        ['f', 'Wenn ich Überstunden ___, bekomme ich frei. (machen)', 'mache', 'wenn → verb last.'],
        ['f', 'Wenn ihr Hilfe braucht, ___ mir Bescheid! (sagen, ihr)', 'sagt', 'Imperative after the comma.'],
        ['f', '___ du das nicht schaffst, frag Sandra. (in case)', 'Falls', 'falls.'],
        ['f', 'Warte bitte, ___ ich zurück bin. (until)', 'bis', 'until = bis.'],
        ['f', 'Wenn die Chefin ___, ist es in Ordnung. (zustimmen)', 'zustimmt', 'Separable verb together at the end.'],
        ['f', 'Wenn wir uns ___, ist das kein Problem. (einigen)', 'einigen', 'Reflexive: uns … einigen.'],
        ['m', 'Wenn du willst, …', 'können wir zusammen essen.|wir können zusammen essen.|können zusammen wir essen.', 0, 'verb, verb.'],
        ['m', 'Sobald ich zu Hause bin, …', 'rufe ich dich an.|ich rufe dich an.|ich dich anrufe.', 0, 'Main verb right after the comma.'],
        ['m', 'Ich frage, … ich früher gehen darf.', 'ob|wenn|falls', 0, 'Indirect question → ob.'],
        ['o', 'falls|der Zug|Verspätung|hat', 'falls der Zug Verspätung hat', 'falls → verb last.'],
        ['o', 'sobald|ich|es|weiß', 'sobald ich es weiß', 'sobald → verb last.'],
        ['t', 'If I am ill, I call before work.', 'Wenn ich krank bin, rufe ich vor der Arbeit an', 'Wenn …, rufe ich …'],
        ['t', 'As soon as I know, I\'ll tell you. (informal)', 'Sobald ich es weiß, sage ich es dir|Sobald ich Bescheid weiß, sage ich dir Bescheid', 'Sobald …, sage ich …'],
        ['t', 'In case it doesn\'t work, call me. (informal)', 'Falls es nicht klappt, ruf mich an|Falls es nicht klappt, rufe mich an', 'Falls …, ruf …']],
      trans: [['If you do my shift, I will do yours. (informal)', 'Wenn du meine Schicht machst, mache ich deine|Wenn du meine Schicht machst, übernehme ich deine'], ['If it doesn\'t work out, I won\'t be angry.', 'Wenn es nicht klappt, bin ich nicht böse|Wenn es nicht klappt, bin ich dir nicht böse'],
        ['As soon as I know, I will enter it in the rota.', 'Sobald ich Bescheid weiß, trage ich es in den Dienstplan ein|Sobald ich es weiß, trage ich es in den Dienstplan ein'], ['I\'ll come if I have time.', 'Ich komme, wenn ich Zeit habe'], ['If you need help, tell me. (informal)', 'Wenn du Hilfe brauchst, sag mir Bescheid|Wenn du Hilfe brauchst, sag es mir'], ['In case the train is late, I\'ll call you. (informal)', 'Falls der Zug Verspätung hat, rufe ich dich an']] },
    { id: 'prefix', short: 'über-, ver-, be- …', ecat: 'Word order', title: 'übernehmen, vertreten, anbieten: separable or not?', goal: 'Know which verbs split (an-, ein-, um-, mit- …) and which never split (be-, ver-, er-, über-, ent- …).',
      target: 'übernehme übernimmt vertritt vertrete besprechen bespreche verschieben verschiebe biete an trage ein tausche um',
      body: `<h3>1 · Separable prefixes – stressed, split off</h3>
<p><b>an-, auf-, aus-, ein-, mit-, um-, zu-, ab-, vor-, zurück-</b>: <i>Ich trage den Tausch <b>ein</b>. Sie bietet das Du <b>an</b>. Ich tausche die Karten <b>um</b>.</i> Perfekt: ein<b>ge</b>tragen, an<b>ge</b>boten, um<b>ge</b>tauscht.</p>
<h3>2 · Inseparable prefixes – never split, no ge-</h3>
<p><b>be-, ver-, er-, ent-, emp-, ge-, zer-, miss-</b> and usually <b>über-</b>: <i>Ich <b>übernehme</b> deine Schicht. Der Betriebsrat <b>vertritt</b> die Mitarbeiter. Wir <b>besprechen</b> das morgen. Ich <b>verschiebe</b> den Termin.</i></p>
<table><tr><th>separable</th><th>Perfekt</th><th>inseparable</th><th>Perfekt</th></tr>
<tr><td>eintragen</td><td>hat eingetragen</td><td>übernehmen</td><td>hat übernommen</td></tr>
<tr><td>anbieten</td><td>hat angeboten</td><td>vertreten</td><td>hat vertreten</td></tr>
<tr><td>umtauschen</td><td>hat umgetauscht</td><td>besprechen</td><td>hat besprochen</td></tr>
<tr><td>absagen</td><td>hat abgesagt</td><td>verschieben</td><td>hat verschoben</td></tr></table>
<h3>3 · zu-infinitive</h3>
<p>Separable: ein<b>zu</b>tragen, an<b>zu</b>bieten. Inseparable: <b>zu</b> übernehmen, <b>zu</b> besprechen.</p>`,
      ex: [
        ['f', 'Ich ___ deine Frühschicht. (übernehmen)', 'übernehme', 'Inseparable: no split.'],
        ['f', 'Ich trage den Tausch in den Dienstplan ___. (eintragen)', 'ein', 'Separable: ein at the end.'],
        ['f', 'Wer ___ dich, wenn du Urlaub hast? (vertreten)', 'vertritt', 'Inseparable, e → i.'],
        ['f', 'Sie bietet uns das Du ___. (anbieten)', 'an', 'Separable.'],
        ['f', 'Ich habe die Schicht ___. (übernehmen)', 'übernommen', 'Inseparable: no ge-.'],
        ['f', 'Ich habe die Karten ___. (umtauschen)', 'umgetauscht', 'Separable: um-ge-tauscht.'],
        ['f', 'Wir müssen den Termin ___. (verschieben)', 'verschieben', 'Infinitive after müssen.'],
        ['m', 'Perfekt of besprechen:', 'hat besprochen|hat gebesprochen|hat bespricht', 0, 'be-: no ge-.'],
        ['m', 'Perfekt of absagen:', 'hat abgesagt|hat geabsagt|hat absagt', 0, 'Separable: ab-ge-sagt.'],
        ['m', 'Which is right?', 'Ich verschiebe den Termin.|Ich schiebe den Termin ver.|Ich verschiebe den Termin ver.', 0, 'ver- never splits.'],
        ['o', 'besprechen|wir|das|morgen', 'Wir besprechen das morgen||Morgen besprechen wir das', 'Inseparable verb in position 2.'],
        ['t', 'I am taking over your shift. (informal)', 'Ich übernehme deine Schicht', 'übernehmen.']],
      extra: [
        ['f', 'Kannst du den Termin ___? (absagen)', 'absagen', 'Infinitive: together.'],
        ['f', 'Ich sage den Termin ___. (absagen)', 'ab', 'Separable.'],
        ['f', 'Der Chef hat mir eine neue Stelle ___. (anbieten)', 'angeboten', 'Separable Perfekt.'],
        ['f', 'Sie ___ ihren Kollegen in der Pause. (vertreten)', 'vertritt', 'Inseparable.'],
        ['f', 'Ich habe vergessen, den Urlaub ___. (eintragen)', 'einzutragen', 'Separable zu-infinitive.'],
        ['f', 'Es ist nicht leicht, eine Schicht zu ___. (übernehmen)', 'übernehmen', 'Inseparable: zu übernehmen.'],
        ['f', 'Wir haben das Problem ___. (besprechen)', 'besprochen', 'be-: no ge-.'],
        ['m', 'Which is right?', 'Er übernimmt die Leitung.|Er nimmt die Leitung über.|Er übernimmt die Leitung über.', 0, 'über- here is inseparable.'],
        ['m', 'Perfekt of erklären:', 'hat erklärt|hat geerklärt|hat erklärte', 0, 'er-: no ge-.'],
        ['m', 'Ich habe meine Kollegin …', 'vertreten|gevertreten|vertretet', 0, 'Inseparable: vertreten.'],
        ['o', 'trägt|die Chefin|den Urlaub|ein', 'Die Chefin trägt den Urlaub ein', 'ein at the end.'],
        ['o', 'hat|er|den Termin|verschoben', 'Er hat den Termin verschoben', 'Inseparable Perfekt: verschoben.'],
        ['t', 'We will discuss that tomorrow.', 'Wir besprechen das morgen|Das besprechen wir morgen', 'besprechen.'],
        ['t', 'She offered me a job.', 'Sie hat mir eine Stelle angeboten|Sie bot mir eine Stelle an', 'anbieten → angeboten.']],
      trans: [['I am taking over your early shift. (informal)', 'Ich übernehme deine Frühschicht'], ['I\'ll enter it in the rota.', 'Ich trage es in den Dienstplan ein|Ich trage das in den Dienstplan ein'], ['Who stands in for you? (informal)', 'Wer vertritt dich'],
        ['We discussed the problem.', 'Wir haben das Problem besprochen'], ['I have to postpone the appointment.', 'Ich muss den Termin verschieben'], ['She offered us the du.', 'Sie hat uns das Du angeboten']] }
  ],
  roleplay: { title: 'Asking a colleague for a favour', role: 'You are Sandra, a friendly but busy nurse and the learner\'s colleague at a hospital in Leipzig. The learner asks you for a favour (swapping a shift, covering for them, or help with something). First hesitate because you have plans, then agree under a condition (wenn …). At the end ask them for a small favour in return. Use du.', start: 'Hi! Du siehst aus, als hättest du eine Frage. Was gibt\'s?' },
  writing: { title: 'A holiday request', prompt: 'Sie möchten im August zwei Wochen Urlaub nehmen. Schreiben Sie Ihrer Chefin eine kurze E-Mail (60–80 Wörter): Wann möchten Sie Urlaub? Warum gerade dann? Wer kann Sie vertreten? Bitten Sie um eine Antwort.',
    model: 'Liebe Frau Krause,\nich möchte gern vom 4. bis zum 15. August Urlaub nehmen. Meine Familie besucht uns aus Portugal, und es wäre schön, wenn ich dann Zeit für sie hätte. Ich habe schon mit Sandra gesprochen: Sie würde mich in dieser Zeit vertreten, wenn Sie einverstanden sind. Könnten Sie mir bitte bis Ende des Monats Bescheid geben?\nVielen Dank und viele Grüße\nDaniel Costa',
    rubric: [['I gave the exact dates.', 'I gave a reason.', 'I said who can stand in for me (with wenn …).', 'I asked politely for an answer (Könnten Sie …?).', 'Polite tone: Liebe Frau … / Viele Grüße or formal.'], 'Offer to work extra shifts before the holiday.'] },
  transfer: { title: 'Asking the boss for time off', who: 'Frau Krause, the ward manager',
    sit: 'Next Friday your child has a school performance in the afternoon. You go to your boss to ask if you can finish work earlier.',
    goals: ['Explain your request politely', 'Offer a solution (make up the hours, swap)', 'React to her condition and agree on a plan'],
    open: 'Ja, bitte? Kommen Sie rein. Was kann ich für Sie tun?',
    twist: 'Am Freitag haben wir aber die Teamsitzung um drei. Wenn Sie die verpassen, müssen Sie das Protokoll lesen und mir bis Montag Ihre Ideen schicken.',
    m1: 'Hätten Sie kurz Zeit? Ich hätte eine Bitte: Nächsten Freitag hat meine Tochter eine Aufführung in der Schule. Könnte ich ausnahmsweise um zwei gehen?',
    m2: 'Das ist kein Problem. Ich lese das Protokoll am Wochenende und schicke Ihnen bis Montag meine Ideen. Die zwei Stunden arbeite ich nächste Woche nach.',
    conv: [[0, 'Ja, bitte? Kommen Sie rein. Was kann ich für Sie tun?', 'Yes? Come in. What can I do for you?'],
      [1, 'Hätten Sie kurz Zeit? Ich hätte eine Bitte.', 'Would you have a moment? I have a favour to ask.'],
      [0, 'Natürlich. Worum geht es?', 'Of course. What\'s it about?'],
      [1, 'Nächsten Freitag hat meine Tochter eine Aufführung in der Schule. Könnte ich ausnahmsweise um zwei gehen?', 'Next Friday my daughter has a performance at school. Could I leave at two, as an exception?'],
      [0, 'Hm, um zwei … Wer übernimmt dann Ihre Patienten?', 'Hmm, at two … Who will take over your patients then?'],
      [1, 'Sandra würde mich vertreten. Ich habe schon mit ihr gesprochen.', 'Sandra would stand in for me. I\'ve already spoken to her.'],
      [0, 'Gut. Aber am Freitag haben wir um drei die Teamsitzung.', 'Good. But on Friday we have the team meeting at three.'],
      [1, 'Oh, das habe ich vergessen. Was soll ich machen?', 'Oh, I forgot. What should I do?'],
      [0, 'Wenn Sie die Sitzung verpassen, lesen Sie bitte das Protokoll und schicken mir bis Montag Ihre Ideen.', 'If you miss the meeting, please read the minutes and send me your ideas by Monday.'],
      [1, 'Das ist kein Problem. Ich lese es am Wochenende.', 'That\'s no problem. I\'ll read it at the weekend.'],
      [0, 'Und die zwei Stunden?', 'And the two hours?'],
      [1, 'Die arbeite ich nächste Woche nach, wenn Sie einverstanden sind.', 'I\'ll make them up next week, if you agree.'],
      [0, 'Einverstanden. Tragen Sie das bitte in den Dienstplan ein.', 'Agreed. Please enter it in the rota.'],
      [1, 'Mache ich. Vielen Dank, das ist sehr nett von Ihnen!', 'I will. Thank you very much, that\'s very kind of you!'],
      [0, 'Gern. Viel Spaß bei der Aufführung!', 'You\'re welcome. Enjoy the performance!']] },
  talk: {
    quick: [
      ['Was würden Sie an Ihrer Arbeit gern ändern?', 'What would you like to change about your work?', 'Ich hätte gern mehr Zeit für die Patienten und weniger Papierkram.'],
      ['Duzen oder siezen Sie Ihre Kollegen?', 'Do you say du or Sie to your colleagues?', 'Die meisten Kollegen duze ich, aber die Chefin sieze ich.'],
      ['Was machen Sie, wenn Sie bei der Arbeit Hilfe brauchen?', 'What do you do when you need help at work?', 'Wenn ich Hilfe brauche, frage ich eine Kollegin. Sie hilft mir immer gern.']],
    twist: { say: 'Moment, ich sehe gerade: Am Samstag bin ich ja auf der Fortbildung. Ich kann gar nicht tauschen.', en: 'Wait, I\'ve just seen: on Saturday I\'m on a training course. I can\'t swap at all.', opts: [
      ['Schade! Weißt du vielleicht, wer am Samstag noch frei ist?', true, 'You react and ask for another solution.'],
      ['Kein Problem, dann frage ich Tim. Viel Spaß bei der Fortbildung!', true, 'You accept and find another solution.'],
      ['Super, dann tauschen wir am Samstag.', false, 'She can\'t swap: react to the change.']] },
    talk: { who: 'Sandra, your colleague', start: 'a', nodes: {
      a: ['Hi! Was gibt\'s?', 'Hi! What\'s up?', 'Hast du kurz Zeit? Ich hätte eine Bitte.',
        [[['bitte', 'frage', 'zeit', 'helfen', 'hilfe'], 'Klar. Worum geht es?', 'Sure. What\'s it about?', 'b']], 0],
      b: ['Worum geht es?', 'What\'s it about?', 'Würdest du am Samstag mit mir die Schicht tauschen?',
        [[['tauschen', 'schicht', 'übernehmen', 'samstag', 'dienst'], 'Hm, eigentlich habe ich am Samstag etwas vor. Warum denn?', 'Hmm, actually I have plans on Saturday. Why?', 'c'],
         [['helfen', 'programm', 'computer', 'dokumentation'], 'Klar helfe ich dir. Wann denn?', 'Of course I\'ll help you. When?', 'd']], 0],
      c: ['Warum möchtest du tauschen?', 'Why do you want to swap?', 'Meine Tochter hat Geburtstag.',
        [[['geburtstag', 'familie', 'tochter', 'sohn', 'arzt', 'termin', 'hochzeit'], 'Oh, das ist wichtig. Okay, wenn du nächste Woche meinen Spätdienst machst, tausche ich.', 'Oh, that\'s important. OK, if you do my late shift next week, I\'ll swap.', 'd']], 0],
      d: ['Passt das?', 'Does that work?', 'Ja, das passt. Vielen Dank!',
        [[['ja', 'passt', 'gut', 'danke', 'super', 'okay'], 'Gern! Dann trage ich es in den Dienstplan ein.', 'You\'re welcome! Then I\'ll enter it in the rota.', 'z'],
         [['nein', 'leider', 'nicht'], 'Schade. Dann frag doch Tim.', 'What a pity. Then ask Tim.', 'z']], 0],
      z: ['Bis später!', 'See you later!'] } },
    chunks: [['Hast du kurz Zeit?', 'Have you got a moment?', 'starting'], ['Ich hätte eine Bitte.', 'I have a favour to ask.', 'asking for a favour'], ['Würdest du …? / Könntest du …?', 'Would you …? / Could you …?', 'asking politely'], ['Wie wäre es mit …?', 'How about …?', 'suggesting'], ['Wenn du …, dann …', 'If you …, then …', 'offering a deal'], ['Du hast was gut bei mir.', 'I owe you one.', 'thanking']]
  },
  task: ['write', 'I can ask a colleague for a favour in writing.', 'You have an important appointment next Tuesday morning. Write a message to your colleague Tim in the team chat and ask him to swap shifts.', ['Say what you need and why', 'Offer something in return (wenn …)', 'Ask him to answer by a certain day'], 'Hallo Tim, ich hätte eine Bitte: Nächsten Dienstag habe ich um neun einen Termin bei der Ausländerbehörde. Würdest du vielleicht meine Frühschicht übernehmen? Wenn du willst, mache ich dafür deine Spätschicht am Donnerstag. Könntest du mir bis Freitag Bescheid geben? Das wäre super! Danke und viele Grüße, Daniel'],
  gloss: { sandra: '(name)', spätschicht: 'late shift', frühschicht: 'early shift', 'das heißt': 'that means', genau: 'exactly', theater: 'theatre', karten: 'tickets', klappt: 'works out', stationsleitung: 'ward management', krause: '(name)', tausch: 'swap', 'du hast echt was gut bei mir': 'I really owe you one', 'schon gut': 'that\'s all right', programm: 'program', halbe: 'half', lasagne: 'lasagne', 'ich lade dich ein': 'my treat' },
  dictation: [['Würdest du mit mir die Schicht tauschen?', 'Would you swap shifts with me?'], ['Wenn du meine Schicht machst, übernehme ich deine.', 'If you do my shift, I\'ll take over yours.'], ['Wie wäre es nach der Übergabe?', 'How about after the handover?'], ['Ich trage den Tausch in den Dienstplan ein.', 'I\'ll enter the swap in the rota.']]
});

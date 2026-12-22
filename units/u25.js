/* Unit 25 · A2 Abschluss: DTZ-Training (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u25', level: 'A2', title: 'A2-Abschluss: DTZ-Training', en: 'A2 finale: DTZ training', boss: '🎓',
  goal: 'Plan something together, describe a picture, understand notices and announcements, write a formal message – the four parts of the DTZ – and review the A2 grammar.',
  culture: "The DTZ (Deutsch-Test für Zuwanderer) is the final exam of the integration course. It tests A2 and B1 in one exam: listening (about 25 minutes), reading (45 minutes), writing (30 minutes) and speaking (about 16 minutes, in pairs). For B1 you need at least 33 of 45 points in speaking and in listening plus reading or writing. The speaking part has three tasks: introducing yourself, describing a picture and talking about your experiences, and planning something together with your partner. The certificate with B1 is needed for a settlement permit (Niederlassungserlaubnis) and, together with the Leben-in-Deutschland test, for naturalisation. Tip: in the planning task, it's not about the perfect plan – the examiners want to hear you suggest, react, agree and disagree.",
  dialogue: { id: 'planen', title: 'DTZ speaking: planning together', who: ['Ivana', 'Kofi'], lines: [
    [0, 'Also, unsere Kursleiterin, Frau Möller, hört nächsten Monat auf. Wir möchten eine Abschiedsfeier für sie organisieren. Was meinst du, wann sollen wir feiern?'],
    [1, 'Ich würde vorschlagen, dass wir am letzten Kurstag feiern, am Freitag, dem 27. Dann sind alle noch da.'],
    [0, 'Gute Idee. Aber am Freitag haben viele nur bis zwölf Uhr Zeit, weil sie danach arbeiten müssen.'],
    [1, 'Stimmt. Wie wäre es dann mit der Pause um halb elf? Wir könnten die Pause ein bisschen länger machen.'],
    [0, 'Ja, das finde ich gut. Und wo feiern wir? Im Kursraum oder lieber in einem Café?'],
    [1, 'Ich bin für den Kursraum. Ein Café ist zu teuer, und nicht alle können so viel Geld ausgeben.'],
    [0, 'Da hast du recht. Dann bringt jeder etwas zu essen mit. Ich backe einen Kuchen, der in meinem Land typisch ist.'],
    [1, 'Toll! Ich bringe Getränke mit: Saft, Wasser und Tee. Und wer kümmert sich um das Geschirr?'],
    [0, 'Ich frage die Sekretärin, ob wir Teller und Tassen von der Schule leihen können.'],
    [1, 'Gut. Und was schenken wir Frau Möller? Hast du eine Idee?'],
    [0, 'Wir könnten Blumen kaufen. Oder findest du das langweilig?'],
    [1, 'Blumen sind schön, aber nach einer Woche sind sie weg. Ich fände ein Fotobuch besser, in dem jeder eine Seite gestaltet.'],
    [0, 'Das ist eine wunderbare Idee! Aber das dauert lange. Schaffen wir das bis zum 27.?'],
    [1, 'Wenn alle bis Montag ein Foto und ein paar Sätze schicken, kann ich das Buch am Wochenende machen. Ich habe das schon einmal gemacht.'],
    [0, 'Super. Dann sammle ich das Geld. Wenn jeder fünf Euro gibt, reicht es für das Buch und noch für Blumen.'],
    [1, 'Perfekt, dann haben wir beides. Und wer sagt den anderen Bescheid?'],
    [0, 'Ich schreibe heute Abend in die Gruppe. Aber Frau Möller darf nichts davon wissen!'],
    [1, 'Natürlich, es soll ja eine Überraschung sein. Also, fassen wir zusammen: Freitag in der Pause im Kursraum, jeder bringt etwas mit, und wir schenken ein Fotobuch und Blumen.'],
    [0, 'Genau. Ich schreibe die Nachricht, sammle das Geld und frage nach dem Geschirr.'],
    [1, 'Und ich kaufe die Getränke und mache das Fotobuch. Ich freue mich schon!']],
    qs: [["What are Ivana and Kofi planning?", "A farewell party for their teacher|A trip to the museum|Their exam preparation", 0], ["Why don't they celebrate in a café?", "It's too expensive for some people|It's too far|It's closed on Fridays", 0],
      ["What will they give Frau Möller?", "A photo book and flowers|Only flowers|A voucher", 0], ["What is Ivana going to do?", "Write the message, collect the money and ask about dishes|Buy drinks and make the photo book|Bake a cake and buy flowers only", 0]],
    qsDE: [["Was planen Ivana und Kofi?", "Eine Abschiedsfeier für ihre Kursleiterin|Einen Ausflug ins Museum|Ihre Prüfungsvorbereitung"], ["Warum feiern sie nicht in einem Café?", "Es ist für manche zu teuer|Es ist zu weit weg|Es ist freitags geschlossen"],
      ["Was schenken sie Frau Möller?", "Ein Fotobuch und Blumen|Nur Blumen|Einen Gutschein"], ["Was macht Ivana?", "Sie schreibt die Nachricht, sammelt das Geld und fragt nach dem Geschirr|Sie kauft Getränke und macht das Fotobuch|Sie backt einen Kuchen und kauft nur Blumen"]] },
  text: { id: 'aushang', title: 'Aushänge im Haus und in der Stadt', text: `A – Liebe Mieterinnen und Mieter, am Dienstag, dem 12. März, wird von 8 bis 14 Uhr das Wasser abgestellt, weil die Leitungen im Keller repariert werden müssen. Bitte füllen Sie vorher Wasser in Flaschen ab. Ihre Hausverwaltung.
B – Stadtbibliothek: Ab dem 1. April haben wir neue Öffnungszeiten. Montags ist die Bibliothek geschlossen. Dienstag bis Freitag: 10 bis 19 Uhr, Samstag: 10 bis 14 Uhr. Bücher, die Sie zurückgeben möchten, können Sie jederzeit in den Rückgabekasten am Eingang werfen.
C – Gesucht: Wer hat Lust, mit uns im Gemeinschaftsgarten hinter dem Bürgerhaus Gemüse anzubauen? Wir treffen uns jeden Samstag um 10 Uhr. Erfahrung ist nicht nötig, Werkzeug ist vorhanden. Kontakt: garten.nord@mail.de
D – Achtung, Eltern! Wegen einer Fortbildung der Erzieherinnen bleibt die Kita „Regenbogen" am Freitag, dem 15. März, geschlossen. Wenn Sie keine Betreuung finden, melden Sie sich bitte bis Mittwoch bei der Leitung. Wir versuchen dann, eine Lösung zu finden.
E – Verkaufe gut erhaltenen Kinderwagen, nur ein Jahr alt, wegen Umzug. Preis: 120 Euro, Verhandlungsbasis. Abholung in der Gartenstraße. Bitte nur abends anrufen: 0176 2345 9981.
F – Deutschkurs für Eltern: Sie möchten mit der Schule Ihrer Kinder besser kommunizieren? Im Mai beginnt ein kostenloser Kurs, der speziell für Eltern gedacht ist. Kinderbetreuung während des Kurses ist möglich. Anmeldung bis 20. April im Sekretariat der Volkshochschule.`,
    easy: `A – Am 12. März gibt es von 8 bis 14 Uhr kein Wasser. Die Leitungen werden repariert. Füllen Sie vorher Wasser in Flaschen.
B – Die Bibliothek hat ab April neue Zeiten. Montags ist sie geschlossen. Dienstag bis Freitag: 10 bis 19 Uhr, Samstag: 10 bis 14 Uhr.
C – Wer möchte im Garten Gemüse anbauen? Wir treffen uns jeden Samstag um 10 Uhr. Sie brauchen keine Erfahrung.
D – Am 15. März ist die Kita geschlossen. Brauchen Sie Hilfe? Dann melden Sie sich bis Mittwoch.
E – Kinderwagen zu verkaufen, ein Jahr alt, 120 Euro. Bitte abends anrufen.
F – Im Mai beginnt ein kostenloser Deutschkurs für Eltern. Es gibt eine Kinderbetreuung. Anmeldung bis 20. April.`,
    gloss: 'aushänge:notices;mieterinnen:tenants (f);abgestellt:turned off;leitungen:pipes;füllen … ab:fill;flaschen:bottles;öffnungszeiten:opening hours;geschlossen:closed;jederzeit:at any time;rückgabekasten:return box;eingang:entrance;gesucht:wanted;lust haben:feel like;gemeinschaftsgarten:community garden;anzubauen:to grow;erfahrung:experience;nötig:necessary;werkzeug:tools;vorhanden:available;fortbildung:training course;erzieherinnen:nursery teachers;betreuung:childcare;leitung:management;lösung:solution;gut erhaltenen:in good condition;umzug:move;verhandlungsbasis:or near offer;abholung:collection;kommunizieren:communicate;kostenloser:free;speziell:especially;gedacht:intended;anmeldung:registration;volkshochschule:adult education centre',
    qs: [["Notice A: why is the water turned off?", "The pipes are being repaired|The bill wasn't paid|There is a party", 0], ["Notice B: when is the library closed?", "On Mondays|On Saturdays|On Fridays", 0],
      ["Notice D: what should parents do if they have no childcare?", "Contact the management by Wednesday|Bring the child anyway|Call on Friday", 0], ["Notice F: who is the course for?", "Parents who want to communicate better with school|Children|Teachers", 0]],
    qsDE: [["Aushang A: Warum wird das Wasser abgestellt?", "Die Leitungen werden repariert|Die Rechnung wurde nicht bezahlt|Es gibt eine Feier"], ["Aushang B: Wann ist die Bibliothek geschlossen?", "Montags|Samstags|Freitags"],
      ["Aushang D: Was sollen Eltern ohne Betreuung tun?", "Sich bis Mittwoch bei der Leitung melden|Das Kind trotzdem bringen|Am Freitag anrufen"], ["Aushang F: Für wen ist der Kurs?", "Für Eltern, die besser mit der Schule kommunizieren möchten|Für Kinder|Für Lehrer"]] },
  words: `die Kursleiterin|course teacher (f)|Also, unsere [Kursleiterin], Frau Möller, hört nächsten Monat auf.|So, our course teacher, Ms Möller, is leaving next month.
aufhören|to stop, to leave|Also, unsere Kursleiterin, Frau Möller, [hört] nächsten Monat [auf].|So, our course teacher, Ms Möller, is leaving next month.
die Abschiedsfeier|farewell party|Wir möchten eine [Abschiedsfeier] für sie organisieren.|We'd like to organise a farewell party for her.
organisieren|to organise|Wir möchten eine Abschiedsfeier für sie [organisieren].|We'd like to organise a farewell party for her.
vorschlagen|to suggest|Ich würde [vorschlagen], dass wir am letzten Kurstag feiern|I would suggest that we celebrate on the last day of the course
stimmt|that's right|[Stimmt].|True.
der Kursraum|classroom|Im [Kursraum] oder lieber in einem Café?|In the classroom or rather in a café?
für etwas sein|to be in favour of something|Ich bin [für] den Kursraum.|I'm in favour of the classroom.
ausgeben|to spend (money)|und nicht alle können so viel Geld [ausgeben].|and not everyone can spend that much money.
typisch|typical|Ich backe einen Kuchen, der in meinem Land [typisch] ist.|I'll bake a cake that's typical in my country.
das Getränk|drink|Ich bringe [Getränke] mit: Saft, Wasser und Tee.|I'll bring drinks: juice, water and tea.
das Geschirr|dishes, crockery|Und wer kümmert sich um das [Geschirr]?|And who will take care of the dishes?
leihen|to borrow, to lend|ob wir Teller und Tassen von der Schule [leihen] können.|whether we can borrow plates and cups from the school.
schenken|to give (as a present)|Und was [schenken] wir Frau Möller?|And what shall we give Ms Möller?
langweilig|boring|Oder findest du das [langweilig]?|Or do you find that boring?
gestalten|to design, to create|in dem jeder eine Seite [gestaltet].|in which everyone designs a page.
sammeln|to collect|Dann [sammle] ich das Geld.|Then I'll collect the money.
reichen|to be enough|Wenn jeder fünf Euro gibt, [reicht] es für das Buch und noch für Blumen.|If everyone gives five euros, it'll be enough for the book and flowers too.
beides|both (things)|Perfekt, dann haben wir [beides].|Perfect, then we'll have both.
die Überraschung|surprise|Natürlich, es soll ja eine [Überraschung] sein.|Of course, it's supposed to be a surprise.
zusammenfassen|to summarise|Also, [fassen] wir [zusammen]|So, let's summarise
abstellen|to turn off (water, gas)|wird von 8 bis 14 Uhr das Wasser [abgestellt]|the water will be turned off from 8 am to 2 pm
die Leitung|pipe; management|weil die [Leitungen] im Keller repariert werden müssen.|because the pipes in the cellar have to be repaired.
die Öffnungszeiten|opening hours|Ab dem 1. April haben wir neue [Öffnungszeiten].|From 1 April we have new opening hours.
geschlossen|closed|Montags ist die Bibliothek [geschlossen].|The library is closed on Mondays.
jederzeit|at any time|können Sie [jederzeit] in den Rückgabekasten am Eingang werfen.|you can put them into the return box at the entrance at any time.
Lust haben|to feel like|Wer hat [Lust], mit uns im Gemeinschaftsgarten hinter dem Bürgerhaus Gemüse anzubauen?|Who feels like growing vegetables with us in the community garden behind the community centre?
die Erfahrung|experience|[Erfahrung] ist nicht nötig, Werkzeug ist vorhanden.|Experience isn't necessary, tools are available.
nötig|necessary|Erfahrung ist nicht [nötig], Werkzeug ist vorhanden.|Experience isn't necessary, tools are available.
die Betreuung|care, childcare|Wenn Sie keine [Betreuung] finden, melden Sie sich bitte bis Mittwoch bei der Leitung.|If you can't find childcare, please contact the management by Wednesday.
die Lösung|solution|Wir versuchen dann, eine [Lösung] zu finden.|We'll then try to find a solution.
der Umzug|move (house)|Verkaufe gut erhaltenen Kinderwagen, nur ein Jahr alt, wegen [Umzug].|Selling pushchair in good condition, only one year old, due to move.
kostenlos|free of charge|Im Mai beginnt ein [kostenloser] Kurs, der speziell für Eltern gedacht ist.|In May a free course begins that is especially for parents.
die Anmeldung|registration|[Anmeldung] bis 20. April im Sekretariat der Volkshochschule.|Registration by 20 April at the office of the adult education centre.`,
  grammar: [
    { id: 'rev2satz', short: 'Review: clauses', ecat: 'Word order', title: 'Review A2: weil, dass, wenn, als, ob, damit, der/die/das …', goal: 'Choose the right connector and put the verb in the right place in A2 sentences.',
      target: 'weil dass wenn als ob damit obwohl deshalb trotzdem der die das',
      body: `<h3>1 · Verb at the end: subordinate clauses</h3>
<table><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td>weil</td><td>because</td><td>…, weil sie danach arbeiten <b>müssen</b>.</td></tr>
<tr><td>dass</td><td>that</td><td>Ich schlage vor, dass wir am Freitag <b>feiern</b>.</td></tr>
<tr><td>wenn / als</td><td>if, when / when (once, past)</td><td>Wenn jeder fünf Euro <b>gibt</b>, … / Als ich klein <b>war</b>, …</td></tr>
<tr><td>ob</td><td>whether</td><td>Ich frage, ob wir Teller leihen <b>können</b>.</td></tr>
<tr><td>damit / um … zu</td><td>so that / in order to</td><td>…, damit alle Zeit <b>haben</b>.</td></tr>
<tr><td>der / die / das</td><td>who, that</td><td>ein Kuchen, der typisch <b>ist</b></td></tr></table>
<h3>2 · Verb in position 2: deshalb, trotzdem, dann</h3>
<p><i>Ein Café ist teuer, <b>deshalb feiern</b> wir im Kursraum.</i> <i>Es dauert lange, <b>trotzdem schaffe</b> ich es.</i></p>
<h3>3 · No change: und, aber, oder, denn, sondern</h3>
<p><i>Blumen sind schön, <b>aber</b> nach einer Woche <b>sind</b> sie weg.</i></p>
<h3>4 · Clause first → verb, verb</h3>
<p><i>Wenn alle ein Foto <b>schicken</b>, <b>kann</b> ich das Buch machen.</i></p>`,
      ex: [
        ['f', 'Am Freitag haben viele nur bis zwölf Zeit, ___ sie danach arbeiten müssen.', 'weil', 'Reason → weil.'],
        ['f', 'Ich würde vorschlagen, ___ wir am letzten Kurstag feiern.', 'dass', 'vorschlagen, dass.'],
        ['f', 'Ich frage die Sekretärin, ___ wir Teller leihen können.', 'ob', 'Yes/no → ob.'],
        ['f', 'Ein Café ist zu teuer, ___ feiern wir im Kursraum.', 'deshalb', 'deshalb + verb second.'],
        ['f', 'Ich backe einen Kuchen, ___ in meinem Land typisch ist.', 'der', 'der Kuchen, Nom.'],
        ['f', 'Wenn alle ein Foto schicken, ___ ich das Buch machen. (können)', 'kann', 'verb, verb.'],
        ['f', 'Blumen sind schön, ___ nach einer Woche sind sie weg.', 'aber', 'Contrast.'],
        ['m', '… ich nach Deutschland kam, konnte ich kein Deutsch.', 'Als|Wenn|Ob', 0, 'Once, past.'],
        ['m', 'Ich schreibe in die Gruppe, … alle Bescheid wissen.', 'damit|um|weil zu', 0, 'Different subject → damit.'],
        ['m', 'Es dauert lange, … mache ich es.', 'trotzdem|obwohl|weil', 0, 'trotzdem + verb second.'],
        ['o', 'ich|bin|für den Kursraum|weil|ein Café|zu teuer|ist', 'Ich bin für den Kursraum, weil ein Café zu teuer ist', 'weil → verb last.'],
        ['t', 'I suggest that we celebrate on Friday.', 'Ich schlage vor, dass wir am Freitag feiern|Ich würde vorschlagen, dass wir am Freitag feiern', 'dass.']],
      extra: [
        ['f', 'Ich weiß nicht, ___ der Kurs endet. (when – question)', 'wann', 'Indirect question.'],
        ['f', '___ es regnet, gehen wir spazieren. (although)', 'Obwohl', 'Although → obwohl.'],
        ['f', 'Er lernt jeden Tag, ___ die Prüfung zu bestehen.', 'um', 'um … zu.'],
        ['f', 'Die Frau, ___ ich gestern getroffen habe, ist Lehrerin.', 'die', 'die Frau, Akk.'],
        ['f', 'Der Mann, ___ ich angerufen habe, war nicht da.', 'den', 'Object, masc. → den.'],
        ['f', 'Ich war krank, ___ konnte ich nicht kommen.', 'deshalb', 'deshalb.'],
        ['m', 'Which is right?', 'Weil ich krank war, bin ich zu Hause geblieben.|Weil ich war krank, bin ich zu Hause geblieben.|Weil ich krank war, ich bin zu Hause geblieben.', 0, 'Verb last; verb, verb.'],
        ['m', 'Which is right?', 'Ich hoffe, dass du kommen kannst.|Ich hoffe, dass du kannst kommen.|Ich hoffe, dass kannst du kommen.', 0, 'Modal at the very end.'],
        ['m', 'Ich lerne Deutsch, … ich in Deutschland arbeiten möchte.', 'weil|deshalb|trotzdem', 0, 'Verb last → weil.'],
        ['o', 'wenn|ich|Zeit|habe|helfe|ich|dir', 'Wenn ich Zeit habe, helfe ich dir', 'verb, verb.'],
        ['o', 'sie|fragt|ob|der Kurs|kostenlos|ist', 'Sie fragt, ob der Kurs kostenlos ist', 'ob → verb last.'],
        ['t', 'I\'m learning German because I want to work here.', 'Ich lerne Deutsch, weil ich hier arbeiten möchte|Ich lerne Deutsch, weil ich hier arbeiten will', 'weil.'],
        ['t', 'I don\'t know whether she is coming.', 'Ich weiß nicht, ob sie kommt', 'ob.'],
        ['t', 'It is expensive, but I\'ll buy it anyway.', 'Es ist teuer, trotzdem kaufe ich es|Es ist teuer, aber ich kaufe es trotzdem|Das ist teuer, trotzdem kaufe ich es', 'trotzdem.']],
      trans: [['Many only have time until twelve because they have to work.', 'Viele haben nur bis zwölf Zeit, weil sie arbeiten müssen'], ['I\'ll ask whether we can borrow plates.', 'Ich frage, ob wir Teller leihen können'], ['A café is too expensive, so we\'ll celebrate in the classroom.', 'Ein Café ist zu teuer, deshalb feiern wir im Kursraum'],
        ['If everyone sends a photo, I can make the book.', 'Wenn alle ein Foto schicken, kann ich das Buch machen'], ['I\'ll bake a cake that is typical in my country.', 'Ich backe einen Kuchen, der in meinem Land typisch ist'], ['It\'s supposed to be a surprise.', 'Es soll eine Überraschung sein|Es soll ja eine Überraschung sein']] },
    { id: 'rev2verb', short: 'Review: verb forms', ecat: 'Verb forms', title: 'Review A2: Präteritum, würde/könnte, werden, lassen, modal verbs', goal: 'Choose the right verb form: polite suggestions, past stories, plans and having things done.',
      target: 'würde könnte wäre hätte war hatte musste konnte werde lasse',
      body: `<h3>1 · Polite and suggesting: Konjunktiv II</h3>
<p><i>Ich <b>würde</b> vorschlagen, … Wir <b>könnten</b> die Pause länger machen. Ich <b>fände</b> ein Fotobuch besser. Das <b>wäre</b> super. <b>Hätten</b> Sie kurz Zeit?</i></p>
<h3>2 · The past</h3>
<table><tr><th>Perfekt (speech)</th><th>Präteritum (writing; always: sein, haben, modals)</th></tr>
<tr><td>Ich habe das schon einmal gemacht.</td><td>Ich war müde. Wir hatten keine Zeit. Er musste arbeiten. Sie konnte nicht kommen.</td></tr>
<tr><td>Wir sind ans Meer gefahren.</td><td>Wir fuhren ans Meer. (story)</td></tr></table>
<h3>3 · Future and plans</h3>
<p>Present + time: <i>Am Freitag <b>feiern</b> wir.</i> Promise / prediction: <i>Ich <b>werde</b> es <b>schaffen</b>.</i></p>
<h3>4 · lassen and modal verbs</h3>
<p><i>Ich <b>lasse</b> das Fotobuch <b>drucken</b>. Frau Möller <b>darf</b> nichts <b>wissen</b>. Wer <b>soll</b> das <b>machen</b>?</i></p>`,
      ex: [
        ['f', 'Ich ___ vorschlagen, dass wir am Freitag feiern. (werden, polite)', 'würde', 'Polite: würde.'],
        ['f', 'Wir ___ die Pause ein bisschen länger machen. (können, suggestion)', 'könnten', 'Suggestion: könnten.'],
        ['f', 'Das ___ eine wunderbare Idee. (sein, polite)', 'wäre', 'wäre.'],
        ['f', 'Ich habe das schon einmal ___. (machen)', 'gemacht', 'Perfekt.'],
        ['f', 'Gestern ___ ich keine Zeit. (haben, Präteritum)', 'hatte', 'hatte.'],
        ['f', 'Er ___ nicht kommen, weil er krank war. (können, Präteritum)', 'konnte', 'konnte.'],
        ['f', 'Frau Möller ___ nichts davon wissen. (dürfen)', 'darf', 'darf.'],
        ['m', 'A promise:', 'Ich werde das Fotobuch rechtzeitig fertig machen.|Ich wurde das Fotobuch rechtzeitig fertig machen.|Ich werde das Fotobuch rechtzeitig fertig gemacht.', 0, 'werde + infinitive.'],
        ['m', 'I\'m having the book printed.', 'Ich lasse das Buch drucken.|Ich drucke das Buch lassen.|Ich lasse das Buch gedruckt.', 0, 'lassen + infinitive.'],
        ['m', 'Story: Last year we … to Italy.', 'fuhren|fahren|führen', 0, 'Präteritum: fuhren.'],
        ['o', 'wie wäre es|mit|der Pause|um halb elf', 'Wie wäre es mit der Pause um halb elf', 'Wie wäre es mit …?'],
        ['t', 'We could buy flowers.', 'Wir könnten Blumen kaufen', 'könnten.']],
      extra: [
        ['f', '___ Sie mir bitte helfen? (können, polite)', 'Könnten', 'Polite.'],
        ['f', 'Ich ___ gern mehr Zeit. (haben, wish)', 'hätte', 'Wish: hätte.'],
        ['f', 'Wir ___ gestern lange warten. (müssen, Präteritum)', 'mussten', 'mussten.'],
        ['f', 'Ich ___ mir die Haare schneiden. (lassen)', 'lasse', 'lasse.'],
        ['f', 'Du ___ die Prüfung bestimmt bestehen. (werden)', 'wirst', 'Prediction.'],
        ['f', 'Als Kind ___ ich nicht allein in die Stadt. (dürfen, Präteritum)', 'durfte', 'durfte.'],
        ['m', 'You should rest. (advice)', 'Du solltest dich ausruhen.|Du sollst dich ausruhen.|Du solltest dich ausgeruht.', 0, 'Advice: solltest.'],
        ['m', 'Which is right for speech?', 'Ich bin gestern ins Kino gegangen.|Ich habe gestern ins Kino gegangen.|Ich bin gestern ins Kino gegeht.', 0, 'gehen → sein + gegangen.'],
        ['m', 'Ich … dir das morgen erklären.', 'werde|wird|würden', 0, 'ich werde.'],
        ['o', 'ich|fände|ein Fotobuch|besser', 'Ich fände ein Fotobuch besser', 'Konjunktiv II.'],
        ['o', 'wir|hatten|keine Zeit|weil|wir|arbeiten mussten', 'Wir hatten keine Zeit, weil wir arbeiten mussten', 'Präteritum.'],
        ['t', 'That would be great!', 'Das wäre super|Das wäre toll|Das wäre prima', 'wäre.'],
        ['t', 'I had to work yesterday.', 'Ich musste gestern arbeiten|Gestern musste ich arbeiten', 'musste.'],
        ['t', 'I\'ll manage it.', 'Ich werde es schaffen|Ich schaffe das|Ich werde das schaffen', 'werde.']],
      trans: [['I would suggest that we celebrate on Friday.', 'Ich würde vorschlagen, dass wir am Freitag feiern'], ['We could make the break longer.', 'Wir könnten die Pause länger machen'], ['I\'d find a photo book better.', 'Ich fände ein Fotobuch besser|Ich würde ein Fotobuch besser finden'],
        ['I\'ve done that once before.', 'Ich habe das schon einmal gemacht'], ['She couldn\'t come because she had to work.', 'Sie konnte nicht kommen, weil sie arbeiten musste'], ['She mustn\'t know anything about it.', 'Sie darf nichts davon wissen']] },
    { id: 'rev2kasus', short: 'Review: cases and endings', ecat: 'Cases', title: 'Review A2: dative verbs, verbs with prepositions, adjective endings', goal: 'Choose the right case after verbs and prepositions, and the right adjective endings.',
      target: 'mir dir ihm ihr uns Ihnen auf um für an über einen guten eine gute ein gutes',
      body: `<h3>1 · Dative verbs (Unit 21)</h3>
<p><i>Das Fotobuch gefällt <b>ihr</b> bestimmt. Kannst du <b>mir</b> helfen? Die Tasche gehört <b>mir</b>.</i></p>
<h3>2 · Verbs with prepositions (Units 18, 22)</h3>
<table><tr><th>verb</th><th>example</th></tr>
<tr><td>sich kümmern um</td><td>Wer kümmert sich <b>um</b> das Geschirr?</td></tr>
<tr><td>sich freuen auf / über</td><td>Ich freue mich <b>auf</b> die Feier. / <b>über</b> das Geschenk.</td></tr>
<tr><td>warten auf</td><td>Wir warten <b>auf</b> die Antwort.</td></tr>
<tr><td>Bescheid sagen + Dat.</td><td>Wer sagt <b>den anderen</b> Bescheid?</td></tr></table>
<h3>3 · Adjective endings (Units 9, 19)</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th><th>plural</th></tr>
<tr><td>der/das/die, Nom.</td><td>der gut<b>e</b></td><td>das gut<b>e</b></td><td>die gut<b>e</b></td><td>die gut<b>en</b></td></tr>
<tr><td>ein, Nom.</td><td>ein gut<b>er</b></td><td>ein gut<b>es</b></td><td>eine gut<b>e</b></td><td>– gut<b>e</b></td></tr>
<tr><td>ein, Akk.</td><td>einen gut<b>en</b></td><td>ein gut<b>es</b></td><td>eine gut<b>e</b></td><td>– gut<b>e</b></td></tr>
<tr><td>Dat. (all)</td><td colspan="4">-en: mit einem gut<b>en</b> Freund, in der neu<b>en</b> Wohnung</td></tr></table>`,
      ex: [
        ['f', 'Das Fotobuch gefällt ___ bestimmt. (sie, sg.)', 'ihr', 'gefallen + Dat.'],
        ['f', 'Wer kümmert sich ___ das Geschirr?', 'um', 'sich kümmern um.'],
        ['f', 'Ich freue mich ___ die Feier. (future)', 'auf', 'freuen auf.'],
        ['f', 'Das ist eine wunderbar___ Idee!', 'e', 'eine + -e.'],
        ['f', 'Ich backe einen typisch___ Kuchen.', 'en', 'der, Akk. → -en.'],
        ['f', 'Wir feiern in dem klein___ Kursraum.', 'en', 'Dative → -en.'],
        ['f', 'Kannst du ___ helfen? (ich)', 'mir', 'helfen + Dat.'],
        ['m', 'Wir warten … eine Antwort.', 'auf|für|an', 0, 'warten auf.'],
        ['m', 'Sie hat ein … Fotobuch bekommen.', 'schönes|schöner|schönen', 0, 'das, Akk. → -es.'],
        ['m', 'Die Blumen gehören …', 'der Lehrerin.|die Lehrerin.|den Lehrerin.', 0, 'gehören + Dat.'],
        ['o', 'wir|schenken|unserer Lehrerin|ein Fotobuch', 'Wir schenken unserer Lehrerin ein Fotobuch', 'Dat. before Akk.'],
        ['t', 'I\'m looking forward to the party.', 'Ich freue mich auf die Feier|Ich freue mich auf die Party', 'freuen auf.']],
      extra: [
        ['f', 'Ich habe mich sehr ___ dein Geschenk gefreut.', 'über', 'Past → über.'],
        ['f', 'Er sucht eine neu___ Wohnung.', 'e', 'die, Akk. → -e.'],
        ['f', 'Ich wohne mit meinem best___ Freund zusammen.', 'en', 'Dative → -en.'],
        ['f', 'Der Kuchen schmeckt ___ sehr gut. (wir)', 'uns', 'schmecken + Dat.'],
        ['f', 'Denk bitte ___ das Geld!', 'an', 'denken an.'],
        ['f', 'Das ist ein gut___ Plan.', 'er', 'der, Nom. → -er.'],
        ['m', 'Ich danke … für die Hilfe.', 'Ihnen|Sie|Ihr', 0, 'danken + Dat.'],
        ['m', 'Hast du einen … Tipp für mich?', 'guten|guter|gutes', 0, 'der, Akk. → -en.'],
        ['m', 'Ich interessiere mich … Politik.', 'für|an|auf', 0, 'interessieren für.'],
        ['o', 'die neue|Kollegin|gefällt|mir', 'Die neue Kollegin gefällt mir', 'gefallen + Dat.'],
        ['o', 'ich|kümmere|mich|um die Getränke', 'Ich kümmere mich um die Getränke', 'kümmern um.'],
        ['t', 'Who will take care of the drinks?', 'Wer kümmert sich um die Getränke', 'kümmern um.'],
        ['t', 'That\'s a good idea.', 'Das ist eine gute Idee', 'eine gute.'],
        ['t', 'Can you help me? (informal)', 'Kannst du mir helfen', 'helfen + mir.']],
      trans: [['Who will take care of the dishes?', 'Wer kümmert sich um das Geschirr'], ['She will certainly like the photo book.', 'Das Fotobuch gefällt ihr bestimmt|Das Fotobuch wird ihr bestimmt gefallen'], ['That\'s a wonderful idea!', 'Das ist eine wunderbare Idee'],
        ['I\'ll bake a typical cake.', 'Ich backe einen typischen Kuchen'], ['I\'m looking forward to it.', 'Ich freue mich darauf'], ['We\'re giving our teacher a photo book.', 'Wir schenken unserer Lehrerin ein Fotobuch|Wir schenken unserer Kursleiterin ein Fotobuch']] }
  ],
  roleplay: { title: 'DTZ speaking: plan a course trip', role: 'You are the learner\'s exam partner in the DTZ speaking test, part 3. Your task: plan a trip with your German class to a nearby city or to a lake. Points to discuss: when, where to, how to get there, what to bring, who does what. Make suggestions (Ich würde vorschlagen …, Wie wäre es mit …?), sometimes disagree politely and give a reason (Ich finde das nicht so gut, weil …), and at the end summarise the plan together. Use du. Keep each turn short (1–3 sentences) so the learner has to speak a lot.', start: 'Also, wir sollen einen Ausflug mit unserem Deutschkurs planen. Hast du schon eine Idee, wohin wir fahren könnten?' },
  writing: { title: 'DTZ writing: a formal message', prompt: 'Sie haben in der Zeitung eine Anzeige gelesen: Die Volkshochschule bietet einen kostenlosen Computerkurs für Erwachsene an. Schreiben Sie eine E-Mail an die Volkshochschule (80–100 Wörter). Schreiben Sie etwas zu allen vier Punkten: Warum schreiben Sie? Ihre Erfahrungen mit Computern. Wann haben Sie Zeit? Fragen nach Kinderbetreuung.',
    model: 'Sehr geehrte Damen und Herren,\nich habe in der Zeitung gelesen, dass Sie einen kostenlosen Computerkurs anbieten, und ich interessiere mich sehr dafür. Ich kann E-Mails schreiben und im Internet suchen, aber mit Word und Excel habe ich noch keine Erfahrung. Das brauche ich aber für meine Arbeit. Ich habe montags und mittwochs ab 17 Uhr Zeit, weil ich vormittags arbeite. Ich habe einen Sohn, der vier Jahre alt ist. Können Sie mir sagen, ob es während des Kurses eine Kinderbetreuung gibt?\nÜber eine Antwort würde ich mich freuen.\nMit freundlichen Grüßen\nIvana Horvat',
    rubric: [['I wrote about all four points.', 'I used a formal greeting and closing.', 'I used at least three different connectors (weil, dass, ob, der/die …).', 'I asked a polite question (Können Sie mir sagen, ob …?).', 'About 80–100 words.'], 'End with "Über eine Antwort würde ich mich freuen."'] },
  transfer: { title: 'DTZ speaking: describe a picture', who: 'the examiner (Prüferin)',
    sit: 'In part 2 of the DTZ speaking test you get a photo: a family having breakfast together at a kitchen table on a Sunday morning, a child is spilling milk. Describe the picture and then talk about your own experiences with the topic "family meals".',
    goals: ['Describe what you see (Auf dem Bild sehe ich …, links, rechts, im Hintergrund)', 'Guess what is happening and how people feel', 'Answer the examiner\'s questions about your own experience'],
    open: 'So, hier ist Ihr Foto. Bitte beschreiben Sie, was Sie sehen.',
    twist: 'Danke. Und wie ist das bei Ihnen? Frühstücken Sie mit Ihrer Familie zusammen, oder hat jeder einen anderen Rhythmus?',
    m1: 'Auf dem Bild sehe ich eine Familie beim Frühstück. Ich glaube, es ist Sonntag, weil alle Zeit haben. Links sitzt der Vater und liest Zeitung, rechts sitzt die Mutter mit einer Tasse Kaffee. In der Mitte ist ein kleines Mädchen. Es hat gerade die Milch umgeworfen. Die Mutter lacht, deshalb glaube ich, dass sie nicht böse ist.',
    m2: 'Bei uns ist das unterschiedlich. In der Woche frühstückt jeder allein, weil mein Mann sehr früh arbeitet. Aber am Wochenende frühstücken wir immer zusammen. Als ich klein war, war das in meinem Land genauso. Ich finde es wichtig, dass die Familie mindestens einmal am Tag zusammen isst.',
    conv: [[0, 'So, hier ist Ihr Foto. Bitte beschreiben Sie, was Sie sehen.', 'So, here is your photo. Please describe what you see.'],
      [1, 'Auf dem Bild sehe ich eine Familie beim Frühstück.', 'In the picture I see a family having breakfast.'],
      [0, 'Ja. Was machen die Personen?', 'Yes. What are the people doing?'],
      [1, 'Links sitzt der Vater und liest Zeitung. Rechts sitzt die Mutter mit einer Tasse Kaffee.', 'On the left the father is sitting reading the newspaper. On the right the mother is sitting with a cup of coffee.'],
      [0, 'Und das Kind?', 'And the child?'],
      [1, 'Das Mädchen in der Mitte hat gerade die Milch umgeworfen.', 'The girl in the middle has just knocked over the milk.'],
      [0, 'Wie reagiert die Mutter, was meinen Sie?', 'How is the mother reacting, what do you think?'],
      [1, 'Sie lacht. Deshalb glaube ich, dass sie nicht böse ist.', 'She\'s laughing. So I think she isn\'t angry.'],
      [0, 'Welcher Tag ist es vielleicht?', 'Which day might it be?'],
      [1, 'Ich glaube, es ist Sonntag, weil alle Zeit haben und niemand gestresst ist.', 'I think it\'s Sunday, because everyone has time and nobody is stressed.'],
      [0, 'Danke. Und wie ist das bei Ihnen? Frühstücken Sie mit Ihrer Familie zusammen?', 'Thank you. And how is it for you? Do you have breakfast with your family?'],
      [1, 'In der Woche frühstückt jeder allein, weil mein Mann sehr früh arbeitet.', 'During the week everyone has breakfast alone because my husband works very early.'],
      [0, 'Und am Wochenende?', 'And at the weekend?'],
      [1, 'Am Wochenende frühstücken wir immer zusammen. Als ich klein war, war das bei uns genauso.', 'At the weekend we always have breakfast together. When I was little, it was just the same with us.'],
      [0, 'Vielen Dank. Das war Teil zwei.', 'Thank you very much. That was part two.']] },
  talk: {
    quick: [
      ['Bitte stellen Sie sich kurz vor.', 'Please introduce yourself briefly.', 'Mein Name ist Kofi Mensah. Ich komme aus Ghana und wohne seit drei Jahren in Dortmund. Ich arbeite als Lagerist und habe zwei Kinder.'],
      ['Warum lernen Sie Deutsch?', 'Why are you learning German?', 'Ich lerne Deutsch, weil ich eine Ausbildung als Elektriker machen möchte und weil ich mit den Lehrern meiner Kinder sprechen will.'],
      ['Was werden Sie nach dem Kurs machen?', 'What will you do after the course?', 'Nach dem Kurs werde ich einen B1-Beruf-Kurs besuchen, damit ich bessere Chancen auf dem Arbeitsmarkt habe.']],
    twist: { say: 'Hm, ich habe gerade gehört: Frau Möller ist am Freitag gar nicht da, sie hat einen Arzttermin.', en: 'Hmm, I\'ve just heard: Ms Möller isn\'t there at all on Friday, she has a doctor\'s appointment.', opts: [
      ['Oh, dann müssen wir einen anderen Tag finden. Wie wäre es mit Donnerstag?', true, 'You react and suggest a new plan.'],
      ['Schade! Können wir sie fragen, wann sie Zeit hat? Natürlich ohne die Überraschung zu verraten.', true, 'You react and suggest a way forward.'],
      ['Gut, dann bleibt alles wie geplant am Freitag.', false, 'Listen again: she isn\'t there on Friday.']] },
    talk: { who: 'Ivana, your exam partner', start: 'a', nodes: {
      a: ['Wann sollen wir die Feier machen?', 'When shall we have the party?', 'Ich würde vorschlagen, am letzten Kurstag, am Freitag.',
        [[['freitag', 'donnerstag', 'montag', 'letzten', 'kurstag', 'vorschlagen', 'wie wäre'], 'Gute Idee. Aber viele müssen um zwölf arbeiten.', 'Good idea. But many have to work at twelve.', 'b']], 0],
      b: ['Viele haben nur bis zwölf Zeit.', 'Many only have time until twelve.', 'Dann feiern wir in der Pause um halb elf.',
        [[['pause', 'halb', 'früh', 'morgens', 'vormittag', 'zehn', 'elf'], 'Ja, das passt. Wo feiern wir?', 'Yes, that works. Where shall we celebrate?', 'c']], 0],
      c: ['Wo feiern wir?', 'Where shall we celebrate?', 'Im Kursraum, weil ein Café zu teuer ist.',
        [[['kursraum', 'raum', 'schule', 'teuer', 'weil'], 'Da hast du recht. Was schenken wir ihr?', 'You\'re right. What shall we give her?', 'd'],
         [['café', 'restaurant', 'park'], 'Hm, ist das nicht zu teuer für manche?', 'Hmm, isn\'t that too expensive for some?', 'c']], 0],
      d: ['Was schenken wir ihr?', 'What shall we give her?', 'Wir könnten ein Fotobuch machen.',
        [[['fotobuch', 'blumen', 'buch', 'gutschein', 'karte', 'könnten'], 'Super Idee! Also, fassen wir zusammen …', 'Great idea! So, let\'s summarise …', 'z']], 0],
      z: ['Perfekt, dann ist alles geplant!', 'Perfect, then everything is planned!'] } },
    chunks: [['Ich würde vorschlagen, dass …', 'I would suggest that …', 'suggesting'], ['Wie wäre es mit …?', 'How about …?', 'suggesting'], ['Da hast du recht, aber …', 'You\'re right, but …', 'agreeing partly'], ['Ich finde das nicht so gut, weil …', 'I don\'t think that\'s so good because …', 'disagreeing'], ['Auf dem Bild sehe ich …', 'In the picture I see …', 'describing a picture'], ['Also, fassen wir zusammen: …', 'So, let\'s summarise: …', 'finishing']]
  },
  task: ['speak', 'I can complete the three DTZ speaking tasks.', 'Do a mini mock exam: (1) introduce yourself in 30 seconds, (2) describe a picture of a busy market in 30 seconds, (3) say what you would suggest for a class picnic in 30 seconds.', ['Part 1: name, origin, family, work, German', 'Part 2: Auf dem Bild sehe ich …, links / rechts, ich glaube …', 'Part 3: Ich würde vorschlagen …, wir könnten …, weil …'], 'Mein Name ist Ivana Horvat, ich komme aus Kroatien und lebe seit zwei Jahren in Stuttgart. Ich bin verheiratet und habe eine Tochter. – Auf dem Bild sehe ich einen Markt. Links verkauft ein Mann Obst, rechts kauft eine Frau Blumen. Ich glaube, es ist Samstag, weil viele Leute da sind. – Für das Picknick würde ich den Park am See vorschlagen. Wir könnten am Sonntag fahren, weil dann alle Zeit haben. Jeder bringt etwas zu essen mit.'],
  gloss: { ivana: '(name)', kofi: '(name)', möller: '(name)', 'was meinst du': 'what do you think', kurstag: 'course day', danach: 'afterwards', 'ein bisschen': 'a bit', länger: 'longer', café: 'café', 'da hast du recht': 'you\'re right there', kuchen: 'cake', saft: 'juice', sekretärin: 'secretary', teller: 'plates', tassen: 'cups', blumen: 'flowers', 'ich fände': 'I would find', fotobuch: 'photo book', seite: 'page', wunderbare: 'wonderful', wochenende: 'weekend', 'bescheid sagen': 'let know', gruppe: 'group (chat)', davon: 'about it' },
  dictation: [['Ich würde vorschlagen, dass wir am Freitag feiern.', 'I would suggest that we celebrate on Friday.'], ['Wie wäre es mit der Pause um halb elf?', 'How about the break at half past ten?'], ['Wer kümmert sich um das Geschirr?', 'Who will take care of the dishes?'], ['Also, fassen wir zusammen.', 'So, let\'s summarise.']]
});

/* Unit 17 · Kinder, Kita und Schule (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u17', level: 'A2', title: 'Kinder, Kita und Schule', en: 'Children, nursery and school', boss: '🎒',
  goal: 'Talk to a teacher, ask indirect questions, say what your child had to or wanted to do, and give children instructions.',
  culture: "Children usually go to a Kita (day care) from age one to six; every child has a legal right to a place from age one, but places are often scarce, so register early. School starts at about six with the Grundschule (four years, six in Berlin and Brandenburg). After that, children go to different types of secondary school (Gymnasium, Realschule, Gesamtschule …), depending on the federal state and on the teachers' recommendation. Schooling is compulsory, also for refugee children. Parents are expected to take part: there are parents' evenings (Elternabend), parent-teacher meetings (Elternsprechtag) and a class representative (Elternvertreter). If your child is ill, you must tell the school in the morning.",
  dialogue: { id: 'sprechtag', title: 'At the parent-teacher meeting', who: ['Frau Berger', 'Amira'], lines: [
    [0, 'Guten Tag, Frau Haddad. Schön, dass Sie da sind. Bitte nehmen Sie Platz.'],
    [1, 'Guten Tag, Frau Berger. Danke für den Termin.'],
    [0, 'Gern. Ich möchte mit Ihnen über Yusuf sprechen. Er ist ein sehr freundliches Kind und hat viele Freunde in der Klasse.'],
    [1, 'Das freut mich. Zu Hause erzählt er oft von der Schule.'],
    [0, 'In Mathe ist er richtig gut. Nur beim Lesen braucht er noch etwas Hilfe.'],
    [1, 'Ja, das weiß ich. Letztes Jahr konnte er noch kaum Deutsch. Er musste alles neu lernen.'],
    [0, 'Dafür hat er wirklich große Fortschritte gemacht. Lesen Sie zu Hause mit ihm?'],
    [1, 'Ich versuche es, aber mein Deutsch ist auch nicht perfekt. Können Sie mir sagen, welche Bücher gut für ihn sind?'],
    [0, 'Natürlich. Die Stadtbibliothek hat eine Kinderabteilung. Dort gibt es leichte Bücher, und der Ausweis für Kinder ist kostenlos.'],
    [1, 'Das ist gut zu wissen. Wissen Sie auch, wann die Bibliothek geöffnet hat?'],
    [0, 'Ich glaube, dienstags bis sieben Uhr. Und wir haben an der Schule eine Lese-AG, mittwochs nach der sechsten Stunde.'],
    [1, 'Eine Lese-AG? Was macht man da genau?'],
    [0, 'Die Kinder lesen in kleinen Gruppen zusammen, mit einer Lesepatin. Yusuf wollte letzte Woche schon mitmachen, aber er durfte nicht, weil Ihre Unterschrift gefehlt hat.'],
    [1, 'Oh, das wusste ich nicht. Er hat mir keinen Zettel gegeben.'],
    [0, 'Kein Problem, ich gebe Ihnen das Formular gleich mit. Und noch etwas: Am Freitag machen wir einen Ausflug in den Zoo.'],
    [1, 'Was muss er mitbringen?'],
    [0, 'Ein Pausenbrot, etwas zu trinken und feste Schuhe. Bitte geben Sie ihm auch zehn Euro für den Eintritt mit.'],
    [1, 'Mache ich. Darf ich noch fragen, wie ich Sie am besten erreichen kann?'],
    [0, 'Am einfachsten über die Schul-App oder per E-Mail. Wenn Yusuf krank ist, rufen Sie bitte morgens im Sekretariat an.'],
    [1, 'Alles klar. Vielen Dank für das Gespräch, Frau Berger!']],
    qs: [["What is Yusuf good at?", "Maths|Reading|Sport", 0], ["Why couldn't Yusuf join the reading club last week?", "His parent's signature was missing|He was ill|The group was full", 0],
      ["What happens on Friday?", "A trip to the zoo|A parents' evening|A school party", 0], ["How should Amira tell the school that Yusuf is ill?", "Call the school office in the morning|Write in the school app in the evening|Send a letter", 0]],
    qsDE: [["Worin ist Yusuf gut?", "In Mathe|Im Lesen|Im Sport"], ["Warum durfte Yusuf letzte Woche nicht bei der Lese-AG mitmachen?", "Die Unterschrift hat gefehlt|Er war krank|Die Gruppe war voll"],
      ["Was passiert am Freitag?", "Ein Ausflug in den Zoo|Ein Elternabend|Ein Schulfest"], ["Wie soll Amira der Schule sagen, dass Yusuf krank ist?", "Morgens im Sekretariat anrufen|Abends in der Schul-App schreiben|Einen Brief schicken"]] },
  text: { id: 'elternbrief', title: 'Ein Brief an die Eltern', text: `Liebe Eltern der Klasse 3b,
das neue Schuljahr hat begonnen, und ich freue mich auf die Zeit mit Ihren Kindern. Heute möchte ich Ihnen einige wichtige Informationen geben.
Der Unterricht beginnt jeden Tag um 8 Uhr. Bitte achten Sie darauf, dass Ihr Kind pünktlich ist. Wenn Ihr Kind krank ist, melden Sie es bitte bis 7:45 Uhr im Sekretariat ab. Ab dem dritten Krankheitstag brauchen wir eine schriftliche Entschuldigung.
Am Dienstag, dem 24. September, findet um 19 Uhr der erste Elternabend statt. Wir wählen dann zwei Elternvertreter und besprechen die Ausflüge in diesem Schuljahr. Wenn Sie nicht kommen können, geben Sie mir bitte vorher Bescheid.
Viele Kinder bringen Süßigkeiten mit in die Schule. Bitte geben Sie Ihrem Kind lieber Obst oder Gemüse für die Pause mit. Handys müssen während des Unterrichts ausgeschaltet in der Schultasche bleiben.
Haben Sie Fragen? Sie erreichen mich über die Schul-App oder nach Vereinbarung in meiner Sprechstunde am Donnerstag.
Mit freundlichen Grüßen
Katrin Berger, Klassenlehrerin`,
    easy: `Liebe Eltern der Klasse 3b,
das neue Schuljahr hat begonnen. Hier sind wichtige Informationen.
Der Unterricht beginnt um 8 Uhr. Ihr Kind soll pünktlich sein. Ist Ihr Kind krank? Dann rufen Sie bis 7:45 Uhr im Sekretariat an. Ab dem dritten Tag brauchen wir eine Entschuldigung.
Am 24. September um 19 Uhr ist der erste Elternabend. Wir wählen zwei Elternvertreter.
Bitte geben Sie Ihrem Kind Obst oder Gemüse für die Pause mit, keine Süßigkeiten. Handys müssen im Unterricht aus sein.
Fragen? Schreiben Sie mir in der Schul-App.
Viele Grüße
Katrin Berger`,
    gloss: 'schuljahr:school year;begonnen:begun;einige:some;unterricht:lessons;achten sie darauf:make sure;pünktlich:on time;melden … ab:report absent;sekretariat:school office;krankheitstag:day of illness;schriftliche:written;entschuldigung:note of excuse;findet … statt:takes place;elternabend:parents\' evening;wählen:elect;elternvertreter:parent representatives;besprechen:discuss;ausflüge:trips;vorher:beforehand;süßigkeiten:sweets;lieber:rather;während:during;ausgeschaltet:switched off;schultasche:school bag;erreichen:reach;nach vereinbarung:by appointment;sprechstunde:office hours;klassenlehrerin:class teacher (f)',
    qs: [["By what time must you report a sick child?", "7:45|8:00|9:00", 0], ["When do you need a written note?", "From the third day of illness|From the first day|Never", 0],
      ["What happens at the first parents' evening?", "Parents elect two representatives|The children get their reports|There is a party", 0], ["What should children bring for the break?", "Fruit or vegetables|Sweets|Nothing", 0]],
    qsDE: [["Bis wann muss man ein krankes Kind abmelden?", "Bis 7:45 Uhr|Bis 8 Uhr|Bis 9 Uhr"], ["Wann braucht man eine schriftliche Entschuldigung?", "Ab dem dritten Krankheitstag|Ab dem ersten Tag|Nie"],
      ["Was passiert beim ersten Elternabend?", "Die Eltern wählen zwei Elternvertreter|Die Kinder bekommen ihre Zeugnisse|Es gibt eine Party"], ["Was sollen die Kinder für die Pause mitbringen?", "Obst oder Gemüse|Süßigkeiten|Nichts"]] },
  words: `nehmen Sie Platz|have a seat|Bitte [nehmen Sie Platz].|Please have a seat.
das Kind|child|Er ist ein sehr freundliches [Kind] und hat viele Freunde in der Klasse.|He is a very friendly child and has lots of friends in the class.
die Klasse|class|Er ist ein sehr freundliches Kind und hat viele Freunde in der [Klasse].|He is a very friendly child and has lots of friends in the class.
erzählen|to tell, to talk about|Zu Hause [erzählt] er oft von der Schule.|At home he often talks about school.
kaum|hardly|Letztes Jahr konnte er noch [kaum] Deutsch.|Last year he hardly knew any German.
der Fortschritt|progress|Dafür hat er wirklich große [Fortschritte] gemacht.|But he has really made great progress.
versuchen|to try|Ich [versuche] es, aber mein Deutsch ist auch nicht perfekt.|I try, but my German isn't perfect either.
die Bibliothek|library|Wissen Sie auch, wann die [Bibliothek] geöffnet hat?|Do you also know when the library is open?
kostenlos|free (of charge)|Dort gibt es leichte Bücher, und der Ausweis für Kinder ist [kostenlos].|There are easy books there, and the children's card is free.
die Stunde|lesson; hour|Und wir haben an der Schule eine Lese-AG, mittwochs nach der sechsten [Stunde].|And we have a reading club at school, on Wednesdays after sixth period.
mitmachen|to take part, to join in|Yusuf wollte letzte Woche schon [mitmachen], aber er durfte nicht|Yusuf already wanted to join in last week, but he wasn't allowed to
die Unterschrift|signature|aber er durfte nicht, weil Ihre [Unterschrift] gefehlt hat.|but he wasn't allowed to because your signature was missing.
fehlen|to be missing|aber er durfte nicht, weil Ihre Unterschrift [gefehlt] hat.|but he wasn't allowed to because your signature was missing.
der Zettel|note, slip of paper|Er hat mir keinen [Zettel] gegeben.|He didn't give me a note.
der Ausflug|trip, outing|Am Freitag machen wir einen [Ausflug] in den Zoo.|On Friday we're going on a trip to the zoo.
mitbringen|to bring along|Was muss er [mitbringen]?|What does he have to bring?
das Pausenbrot|packed snack for break|Ein [Pausenbrot], etwas zu trinken und feste Schuhe.|A sandwich, something to drink and sturdy shoes.
der Eintritt|admission|Bitte geben Sie ihm auch zehn Euro für den [Eintritt] mit.|Please also give him ten euros for admission.
erreichen|to reach, to contact|Darf ich noch fragen, wie ich Sie am besten [erreichen] kann?|May I also ask how I can best reach you?
das Sekretariat|school office|Wenn Yusuf krank ist, rufen Sie bitte morgens im [Sekretariat] an.|If Yusuf is ill, please call the school office in the morning.
das Schuljahr|school year|das neue [Schuljahr] hat begonnen, und ich freue mich auf die Zeit mit Ihren Kindern.|the new school year has started, and I'm looking forward to the time with your children.
der Unterricht|lessons, teaching|Der [Unterricht] beginnt jeden Tag um 8 Uhr.|Lessons start every day at 8 o'clock.
pünktlich|on time|Bitte achten Sie darauf, dass Ihr Kind [pünktlich] ist.|Please make sure that your child is on time.
abmelden|to report absent; to deregister|Wenn Ihr Kind krank ist, melden Sie es bitte bis 7:45 Uhr im Sekretariat [ab].|If your child is ill, please report it to the school office by 7:45.
die Entschuldigung|note of excuse; apology|Ab dem dritten Krankheitstag brauchen wir eine schriftliche [Entschuldigung].|From the third day of illness we need a written note.
stattfinden|to take place|Am Dienstag, dem 24. September, [findet] um 19 Uhr der erste Elternabend [statt].|On Tuesday, 24 September, the first parents' evening takes place at 7 pm.
der Elternabend|parents' evening|Am Dienstag, dem 24. September, findet um 19 Uhr der erste [Elternabend] statt.|On Tuesday, 24 September, the first parents' evening takes place at 7 pm.
wählen|to elect; to choose|Wir [wählen] dann zwei Elternvertreter und besprechen die Ausflüge in diesem Schuljahr.|We will then elect two parent representatives and discuss the trips this school year.
Bescheid geben|to let (someone) know|Wenn Sie nicht kommen können, geben Sie mir bitte vorher [Bescheid].|If you can't come, please let me know beforehand.
die Süßigkeit|sweet, candy|Viele Kinder bringen [Süßigkeiten] mit in die Schule.|Many children bring sweets to school.
während|during|Handys müssen [während] des Unterrichts ausgeschaltet in der Schultasche bleiben.|Mobile phones must stay switched off in the school bag during lessons.
die Sprechstunde|office hours, consultation time|Sie erreichen mich über die Schul-App oder nach Vereinbarung in meiner [Sprechstunde] am Donnerstag.|You can reach me via the school app or by appointment during my office hours on Thursday.`,
  grammar: [
    { id: 'modalpraet', short: 'musste, durfte, wollte', ecat: 'Verb forms', title: 'Er musste, er durfte nicht: modal verbs in the past', goal: 'Say what someone had to, was allowed to, wanted to, could or was supposed to do.',
      target: 'musste mussten durfte durften wollte wollten konnte konnten sollte sollten mochte',
      body: `<h3>1 · Modal verbs use the simple past, even in speech</h3>
<p><i>Er <b>musste</b> alles neu lernen. Er <b>wollte</b> mitmachen, aber er <b>durfte</b> nicht.</i> – Germans rarely say <i>hat … gemusst</i>.</p>
<h3>2 · Forms: no umlaut, -te endings</h3>
<table class="conj"><tr><th>Pronoun</th><th>müssen</th><th>dürfen</th><th>können</th><th>wollen</th><th>sollen</th></tr>
<tr><td>ich</td><td>musste</td><td>durfte</td><td>konnte</td><td>wollte</td><td>sollte</td></tr>
<tr><td>du</td><td>musstest</td><td>durftest</td><td>konntest</td><td>wolltest</td><td>solltest</td></tr>
<tr><td>er / sie / es</td><td>musste</td><td>durfte</td><td>konnte</td><td>wollte</td><td>sollte</td></tr>
<tr><td>wir</td><td>mussten</td><td>durften</td><td>konnten</td><td>wollten</td><td>sollten</td></tr>
<tr><td>ihr</td><td>musstet</td><td>durftet</td><td>konntet</td><td>wolltet</td><td>solltet</td></tr>
<tr><td>sie / Sie</td><td>mussten</td><td>durften</td><td>konnten</td><td>wollten</td><td>sollten</td></tr></table>
<p>ich and er/sie/es are the same. The infinitive goes to the end: <i>Er <b>konnte</b> kaum Deutsch <b>sprechen</b>.</i></p>
<h3>3 · Careful</h3>
<p><i>sollte</i> = was supposed to (past) <b>or</b> should (advice, Unit 16). <i>mochte</i> (from mögen) = liked: <i>Als Kind mochte ich keinen Spinat.</i></p>`,
      ex: [
        ['f', 'Er ___ alles neu lernen. (müssen)', 'musste', 'müssen → musste.'],
        ['f', 'Yusuf ___ mitmachen. (wollen)', 'wollte', 'wollen → wollte.'],
        ['f', 'Aber er ___ nicht. (dürfen)', 'durfte', 'dürfen → durfte (no umlaut).'],
        ['f', 'Letztes Jahr ___ er kaum Deutsch. (können)', 'konnte', 'können → konnte.'],
        ['f', 'Wir ___ gestern lange warten. (müssen)', 'mussten', 'wir mussten.'],
        ['f', '___ du als Kind lange aufbleiben? (dürfen)', 'Durftest', 'du durftest.'],
        ['f', 'Ihr ___ doch anrufen! (sollen)', 'solltet', 'ihr solltet.'],
        ['m', 'I wasn\'t allowed to watch TV.', 'Ich durfte nicht fernsehen.|Ich musste nicht fernsehen.|Ich wollte nicht fernsehen.', 0, 'dürfen = be allowed.'],
        ['m', 'Which is right?', 'Sie konnte nicht kommen.|Sie konnte nicht gekommen.|Sie könnte nicht kommen gestern.', 0, 'konnte + infinitive.'],
        ['m', 'Als Kind … ich keinen Fisch.', 'mochte|möchte|mögte', 0, 'mögen → mochte.'],
        ['o', 'er|wollte|mitmachen|letzte Woche', 'Er wollte letzte Woche mitmachen||Letzte Woche wollte er mitmachen', 'Modal second, infinitive last.'],
        ['t', 'I had to work yesterday.', 'Ich musste gestern arbeiten|Gestern musste ich arbeiten', 'musste.']],
      extra: [
        ['f', 'Die Kinder ___ nicht in den Zoo. (dürfen)', 'durften', 'sie durften.'],
        ['f', 'Ich ___ dich anrufen, aber ich hatte kein Netz. (wollen)', 'wollte', 'ich wollte.'],
        ['f', 'Er ___ um acht in der Schule sein. (sollen)', 'sollte', 'was supposed to.'],
        ['f', '___ ihr den Weg finden? (können)', 'Konntet', 'ihr konntet.'],
        ['f', 'Als Kind ___ ich jeden Tag Klavier üben. (müssen)', 'musste', 'ich musste.'],
        ['f', 'Wir ___ den Film nicht. (mögen)', 'mochten', 'wir mochten.'],
        ['m', 'Why didn\'t you come? – Ich … arbeiten.', 'musste|muss|müsste', 0, 'Past: musste.'],
        ['m', 'Ich wollte kommen, …', 'aber ich konnte nicht.|aber ich kann nicht gestern.|aber ich habe nicht gekonnt kommen.', 0, 'konnte.'],
        ['m', 'Du solltest doch Brot kaufen! means:', 'You were supposed to buy bread!|You should buy bread one day.|You wanted to buy bread.', 0, 'sollte = was supposed to.'],
        ['o', 'durften|wir|nicht|spielen|draußen', 'Wir durften nicht draußen spielen||Draußen durften wir nicht spielen', 'Infinitive last.'],
        ['o', 'konnte|meine Tochter|schon|lesen|mit fünf', 'Meine Tochter konnte mit fünf schon lesen||Mit fünf konnte meine Tochter schon lesen', 'konnte … lesen.'],
        ['t', 'He wanted to join in, but he wasn\'t allowed to.', 'Er wollte mitmachen, aber er durfte nicht|Er wollte mitmachen, aber durfte nicht', 'wollte … durfte.'],
        ['t', 'We couldn\'t find the school.', 'Wir konnten die Schule nicht finden', 'konnten … finden.'],
        ['t', 'As a child I wasn\'t allowed to have a mobile phone.', 'Als Kind durfte ich kein Handy haben', 'durfte.']],
      trans: [['He had to learn everything again.', 'Er musste alles neu lernen'], ['She wanted to join in.', 'Sie wollte mitmachen'], ['He wasn\'t allowed to.', 'Er durfte nicht|Er durfte das nicht'],
        ['Last year I could hardly speak German.', 'Letztes Jahr konnte ich kaum Deutsch|Letztes Jahr konnte ich kaum Deutsch sprechen'], ['We had to wait.', 'Wir mussten warten'], ['You were supposed to call! (informal)', 'Du solltest doch anrufen|Du solltest anrufen']] },
    { id: 'wfrind', short: 'Wissen Sie, wann …?', ecat: 'Word order', title: 'Wissen Sie, wann die Bibliothek geöffnet hat? indirect questions', goal: 'Ask politely with Wissen Sie / Können Sie mir sagen + question word – and put the verb at the end.',
      target: 'wann wie wo welche was warum wer wie viel',
      wo: [['direct', 'Wann:q hat:v die_Bibliothek:s geöffnet?:ve'], ['indirect', 'Wissen:v Sie,:s wann:q die_Bibliothek:s geöffnet:o hat?:ve'], 'After the question word: subject … verb at the end.'],
      body: `<h3>1 · A softer question</h3>
<p>Direct: <i>Wann <b>hat</b> die Bibliothek geöffnet?</i><br>Indirect: <i>Wissen Sie, wann die Bibliothek geöffnet <b>hat</b>?</i></p>
<h3>2 · Openers</h3>
<table><tr><th>opener</th><th>example</th></tr>
<tr><td>Wissen Sie, …?</td><td>Wissen Sie, wo das Sekretariat ist?</td></tr>
<tr><td>Können Sie mir sagen, …?</td><td>Können Sie mir sagen, welche Bücher gut sind?</td></tr>
<tr><td>Darf ich fragen, …?</td><td>Darf ich fragen, wie ich Sie erreichen kann?</td></tr>
<tr><td>Ich weiß nicht, …</td><td>Ich weiß nicht, warum er traurig ist.</td></tr></table>
<h3>3 · Yes/no questions → ob (Unit 15)</h3>
<p><i>Wissen Sie, <b>ob</b> der Ausflug stattfindet?</i></p>
<h3>4 · Separable verbs and modals</h3>
<p><i>Wissen Sie, wann der Unterricht <b>anfängt</b>? Darf ich fragen, wie ich Sie erreichen <b>kann</b>?</i></p>`,
      ex: [
        ['f', 'Wissen Sie, wann die Bibliothek geöffnet ___? (haben)', 'hat', 'Verb at the end.'],
        ['f', 'Können Sie mir sagen, welche Bücher gut für ihn ___? (sein)', 'sind', 'Verb at the end.'],
        ['f', 'Darf ich fragen, wie ich Sie erreichen ___? (können)', 'kann', 'Modal at the very end.'],
        ['f', 'Ich weiß nicht, ___ das Sekretariat ist. (where)', 'wo', 'where = wo.'],
        ['f', 'Wissen Sie, ___ der Ausflug stattfindet? (whether)', 'ob', 'Yes/no → ob.'],
        ['f', 'Können Sie mir sagen, wann der Unterricht ___? (anfangen)', 'anfängt', 'Separable verb together at the end.'],
        ['m', 'Which is right?', 'Wissen Sie, wo der Elternabend ist?|Wissen Sie, wo ist der Elternabend?|Wissen Sie, wo der Elternabend sein?', 0, 'Verb at the end.'],
        ['m', 'Which is right?', 'Ich weiß nicht, warum er weint.|Ich weiß nicht, warum weint er.|Ich weiß nicht warum er weinen.', 0, 'Verb at the end.'],
        ['m', 'Können Sie mir sagen, … der Eintritt kostet?', 'wie viel|ob|dass', 0, 'how much = wie viel.'],
        ['o', 'wissen Sie|wo|meine Tochter|ist', 'Wissen Sie, wo meine Tochter ist', 'Verb last.'],
        ['o', 'können Sie mir sagen|was|er|mitbringen|muss', 'Können Sie mir sagen, was er mitbringen muss', 'Modal at the very end.'],
        ['t', 'Do you know when the parents\' evening is?', 'Wissen Sie, wann der Elternabend ist', 'Wissen Sie, wann …?']],
      extra: [
        ['f', 'Können Sie mir sagen, wer die Klassenlehrerin ___? (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Ich weiß nicht, was mein Sohn heute gelernt ___. (haben)', 'hat', 'Perfekt: haben at the end.'],
        ['f', 'Wissen Sie, warum die Kita heute zu ___? (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Darf ich fragen, wie viel der Ausflug ___? (kosten)', 'kostet', 'Verb at the end.'],
        ['f', 'Weißt du, ___ Lina heute kommt? (whether)', 'ob', 'Yes/no → ob.'],
        ['f', 'Sag mir bitte, wann du nach Hause ___. (kommen)', 'kommst', 'Verb at the end.'],
        ['m', 'Where does the bus leave from? (polite)', 'Wissen Sie, wo der Bus abfährt?|Wissen Sie, wo fährt der Bus ab?|Wissen Sie, wo der Bus fährt ab?', 0, 'abfährt at the end.'],
        ['m', 'Können Sie mir sagen, …', 'wie lange die Kita geöffnet hat?|wie lange hat die Kita geöffnet?|wie lange die Kita hat geöffnet?', 0, 'hat at the end.'],
        ['m', 'Ich frage mich, … die Lehrerin so streng ist.', 'warum|ob|dass', 0, 'why = warum.'],
        ['o', 'ich weiß nicht|wann|der Zoo|aufmacht', 'Ich weiß nicht, wann der Zoo aufmacht', 'aufmacht at the end.'],
        ['o', 'darf ich fragen|welche Schule|Ihr Sohn|besucht', 'Darf ich fragen, welche Schule Ihr Sohn besucht', 'Verb last.'],
        ['t', 'Can you tell me where the school office is?', 'Können Sie mir sagen, wo das Sekretariat ist', 'Verb last.'],
        ['t', 'I don\'t know why he is sad.', 'Ich weiß nicht, warum er traurig ist', 'Verb last.'],
        ['t', 'Do you know how much admission costs?', 'Wissen Sie, wie viel der Eintritt kostet|Wissen Sie, was der Eintritt kostet', 'Verb last.']],
      trans: [['Do you know when the library is open?', 'Wissen Sie, wann die Bibliothek geöffnet hat|Wissen Sie, wann die Bibliothek offen ist'], ['Can you tell me which books are good?', 'Können Sie mir sagen, welche Bücher gut sind'], ['May I ask how I can reach you?', 'Darf ich fragen, wie ich Sie erreichen kann'],
        ['I don\'t know where the school office is.', 'Ich weiß nicht, wo das Sekretariat ist'], ['Do you know what he has to bring?', 'Wissen Sie, was er mitbringen muss'], ['Do you know whether the trip is taking place?', 'Wissen Sie, ob der Ausflug stattfindet']] },
    { id: 'imperativ2', short: 'Zieh dich an!', ecat: 'Verb forms', title: 'Zieh dich an! Putz dir die Zähne! instructions for children', goal: 'Give children everyday instructions with the du- and ihr-imperative, including reflexive and separable verbs.',
      target: 'zieh dich an zieht euch an putz dir wasch dir räum auf beeil dich beeilt euch vergiss nimm',
      body: `<h3>1 · du-imperative: verb stem, no du</h3>
<p><i>Komm! Hör zu! Räum dein Zimmer <b>auf</b>!</i> Stem-change e → i stays: <i><b>Nimm</b> deine Jacke! <b>Vergiss</b> dein Pausenbrot nicht! <b>Iss</b> auf!</i> (but a → ä does not: <i>Schlaf gut!</i>)</p>
<h3>2 · ihr-imperative: ihr-form, no ihr</h3>
<p><i>Kommt! Hört zu! Räumt auf!</i></p>
<h3>3 · Reflexive verbs keep their pronoun</h3>
<table><tr><th>infinitive</th><th>du</th><th>ihr</th></tr>
<tr><td>sich anziehen</td><td>Zieh <b>dich</b> an!</td><td>Zieht <b>euch</b> an!</td></tr>
<tr><td>sich beeilen</td><td>Beeil <b>dich</b>!</td><td>Beeilt <b>euch</b>!</td></tr>
<tr><td>sich die Zähne putzen</td><td>Putz <b>dir</b> die Zähne!</td><td>Putzt <b>euch</b> die Zähne!</td></tr>
<tr><td>sich die Hände waschen</td><td>Wasch <b>dir</b> die Hände!</td><td>Wascht <b>euch</b> die Hände!</td></tr></table>
<h3>4 · Softer</h3>
<p>Add <i>bitte, mal, doch</i>: <i>Komm <b>doch mal</b> her! Sei <b>bitte</b> leise!</i> sein: <i>Sei / Seid!</i></p>`,
      ex: [
        ['f', '___ dich an! (sich anziehen, du)', 'Zieh', 'du-imperative: stem.'],
        ['f', 'Putz ___ die Zähne! (du)', 'dir', 'Dative: dir die Zähne.'],
        ['f', '___ euch! Der Bus kommt. (sich beeilen, ihr)', 'Beeilt', 'ihr-form.'],
        ['f', '___ deine Jacke! (nehmen, du)', 'Nimm', 'e → i stays.'],
        ['f', '___ dein Pausenbrot nicht! (vergessen, du)', 'Vergiss', 'e → i stays.'],
        ['f', 'Räum dein Zimmer ___! (aufräumen)', 'auf', 'Separable: auf at the end.'],
        ['f', '___ bitte leise, Kinder! (sein, ihr)', 'Seid', 'sein → seid.'],
        ['m', 'Wash your hands! (to two children)', 'Wascht euch die Hände!|Wasch euch die Hände!|Wascht dir die Hände!', 0, 'ihr: wascht euch.'],
        ['m', 'Hurry up! (to one child)', 'Beeil dich!|Beeil dir!|Beeilst dich!', 0, 'Accusative: dich.'],
        ['m', 'Sleep well! (to one child)', 'Schlaf gut!|Schläf gut!|Schlafst gut!', 0, 'a → ä does not appear in the imperative.'],
        ['o', 'zieh|dir|die Schuhe|an', 'Zieh dir die Schuhe an', 'Separable an at the end.'],
        ['t', 'Brush your teeth! (to one child)', 'Putz dir die Zähne|Putz dir bitte die Zähne', 'Putz dir …']],
      extra: [
        ['f', '___ zu! (zuhören, ihr)', 'Hört', 'ihr-form, zu at the end.'],
        ['f', '___ dein Gemüse! (essen, du)', 'Iss', 'e → i.'],
        ['f', 'Zieht ___ warm an! (ihr)', 'euch', 'ihr → euch.'],
        ['f', '___ bitte nicht so laut! (sein, du)', 'Sei', 'sein → sei.'],
        ['f', '___ mir mal das Buch! (geben, du)', 'Gib', 'e → i.'],
        ['f', 'Setz ___ bitte hin! (du)', 'dich', 'sich hinsetzen.'],
        ['m', 'Tidy up! (to two children)', 'Räumt auf!|Räumt euch auf!|Aufräumt!', 0, 'Not reflexive.'],
        ['m', 'Don\'t forget your sports kit! (one child)', 'Vergiss deine Sportsachen nicht!|Vergess deine Sportsachen nicht!|Vergisst deine Sportsachen nicht!', 0, 'Vergiss.'],
        ['m', 'Softer:', 'Komm doch mal her!|Komm her doch mal!|Kommst doch mal her!', 0, 'doch mal after the verb.'],
        ['o', 'wascht|euch|die Hände|vor dem Essen', 'Wascht euch vor dem Essen die Hände||Wascht euch die Hände vor dem Essen', 'Pronoun right after the verb.'],
        ['o', 'mach|den Fernseher|bitte|aus', 'Mach bitte den Fernseher aus||Mach den Fernseher bitte aus', 'aus at the end.'],
        ['t', 'Get dressed! (to two children)', 'Zieht euch an', 'Zieht euch an!'],
        ['t', 'Take your jacket! (to one child)', 'Nimm deine Jacke|Nimm deine Jacke mit', 'Nimm.'],
        ['t', 'Hurry up, the bus is coming! (to one child)', 'Beeil dich, der Bus kommt', 'Beeil dich.']],
      trans: [['Get dressed! (to one child)', 'Zieh dich an'], ['Brush your teeth! (to two children)', 'Putzt euch die Zähne'], ['Hurry up! (to one child)', 'Beeil dich'],
        ['Don\'t forget your snack! (to one child)', 'Vergiss dein Pausenbrot nicht'], ['Tidy up your room! (to one child)', 'Räum dein Zimmer auf'], ['Be quiet, please! (to several children)', 'Seid bitte leise|Seid leise, bitte']] }
  ],
  roleplay: { title: 'Talking to the class teacher', role: 'You are Herr Wolf, the friendly class teacher of the learner\'s child (class 2a) at a primary school in Hannover. The learner calls you or meets you after school. Tell them their child is doing well socially, but forgot their homework three times this month. Answer their questions about homework, the school trip next week (bring 5 euros, a snack, rain jacket) and how to reach you. Use Sie and speak slowly and clearly.', start: 'Guten Tag! Schön, dass Sie vorbeikommen. Sie sind die Mutter oder der Vater von …?' },
  writing: { title: 'A sick note for school', prompt: 'Ihr Kind ist seit gestern krank und kann heute und morgen nicht in die Schule gehen. Schreiben Sie der Klassenlehrerin eine kurze Entschuldigung (50–70 Wörter): Was hat Ihr Kind? Seit wann? Wann kommt es wieder? Fragen Sie nach den Hausaufgaben.',
    model: 'Sehr geehrte Frau Berger,\nmein Sohn Yusuf (Klasse 3b) ist seit gestern krank. Er hat Fieber und Halsschmerzen und musste den ganzen Tag im Bett bleiben. Deshalb kann er heute und morgen leider nicht in die Schule kommen. Ich hoffe, dass er am Montag wieder gesund ist. Können Sie mir bitte sagen, welche Hausaufgaben er machen soll?\nMit freundlichen Grüßen\nAmira Haddad',
    rubric: [['I named my child and the class.', 'I said what the illness is and since when.', 'I said when the child will come back.', 'I asked about homework (indirect question).', 'Formal greeting and closing.'], 'Add that you can pick up the homework or that a classmate can bring it.'] },
  transfer: { title: 'Registering at the Kita', who: 'Frau Neumann, the Kita manager',
    sit: 'You have moved to a new town and you are looking for a Kita place for your three-year-old daughter. You visit the Kita "Sonnenblume" to ask about a place.',
    goals: ['Say what you need and since when', 'Ask indirect questions about times, costs and food', 'React to the waiting list and agree on the next step'],
    open: 'Hallo, kommen Sie herein! Wie kann ich Ihnen helfen?',
    twist: 'Im Moment haben wir leider keinen freien Platz. Ich kann Ihre Tochter auf die Warteliste setzen. Im Februar werden vielleicht zwei Plätze frei.',
    m1: 'Guten Tag. Wir sind neu in der Stadt, und ich suche einen Kita-Platz für meine Tochter. Sie ist drei Jahre alt. Können Sie mir sagen, ob Sie noch Plätze haben?',
    m2: 'Ja, bitte setzen Sie sie auf die Warteliste. Darf ich fragen, welche Unterlagen Sie brauchen? Dann bringe ich sie nächste Woche vorbei.',
    conv: [[0, 'Hallo, kommen Sie herein! Wie kann ich Ihnen helfen?', 'Hello, come in! How can I help you?'],
      [1, 'Guten Tag. Wir sind neu in der Stadt, und ich suche einen Kita-Platz für meine Tochter.', 'Hello. We\'re new in town, and I\'m looking for a Kita place for my daughter.'],
      [0, 'Wie alt ist Ihre Tochter denn?', 'How old is your daughter?'],
      [1, 'Sie ist drei. Können Sie mir sagen, ob Sie noch Plätze haben?', 'She\'s three. Can you tell me whether you still have places?'],
      [0, 'Im Moment leider nicht. Aber ich kann sie auf die Warteliste setzen.', 'Unfortunately not at the moment. But I can put her on the waiting list.'],
      [1, 'Wissen Sie, wie lange man ungefähr warten muss?', 'Do you know roughly how long you have to wait?'],
      [0, 'Im Februar werden vielleicht zwei Plätze frei.', 'Maybe two places will become free in February.'],
      [1, 'Gut, dann bitte auf die Warteliste. Darf ich fragen, wann die Kita geöffnet hat?', 'Good, then the waiting list, please. May I ask when the Kita is open?'],
      [0, 'Von halb sieben bis halb fünf. Mittags gibt es ein warmes Essen.', 'From half past six to half past four. At lunchtime there\'s a hot meal.'],
      [1, 'Meine Tochter isst kein Schweinefleisch. Ist das ein Problem?', 'My daughter doesn\'t eat pork. Is that a problem?'],
      [0, 'Nein, gar nicht. Wir kochen auch vegetarisch.', 'No, not at all. We cook vegetarian too.'],
      [1, 'Super. Welche Unterlagen brauchen Sie von mir?', 'Great. Which documents do you need from me?'],
      [0, 'Die Geburtsurkunde, den Impfpass und die Anmeldung bei der Stadt.', 'The birth certificate, the vaccination record and the town registration.'],
      [1, 'Die bringe ich nächste Woche vorbei. Vielen Dank!', 'I\'ll drop them off next week. Thank you very much!'],
      [0, 'Gern. Und schauen Sie sich ruhig noch unseren Garten an!', 'You\'re welcome. And feel free to have a look at our garden!']] },
  talk: {
    quick: [
      ['Was durften Sie als Kind nicht machen?', 'What weren\'t you allowed to do as a child?', 'Als Kind durfte ich abends nicht lange fernsehen.'],
      ['Was mussten Sie in der Schule lernen?', 'What did you have to learn at school?', 'In der Schule mussten wir viele Gedichte auswendig lernen.'],
      ['Was ist anders an den Schulen in Ihrem Land?', 'What is different about the schools in your country?', 'In meinem Land tragen die Kinder eine Schuluniform, und die Schule dauert bis zum Nachmittag.']],
    twist: { say: 'Ach, übrigens: Morgen fällt der Unterricht ab der vierten Stunde aus. Die Kinder haben schon um elf Schluss.', en: 'Oh, by the way: tomorrow lessons are cancelled from fourth period. The children finish at eleven.', opts: [
      ['Oh, gut zu wissen! Gibt es eine Betreuung bis zum Mittag?', true, 'You react and ask about childcare.'],
      ['Danke für die Info. Dann hole ich ihn um elf ab.', true, 'You react and say what you will do.'],
      ['Gut, dann bis morgen um acht.', false, 'Listen again: the children finish at eleven.']] },
    talk: { who: 'Herr Wolf, the class teacher', start: 'a', nodes: {
      a: ['Guten Tag! Was kann ich für Sie tun?', 'Hello! What can I do for you?', 'Ich bin die Mutter von Lina. Haben Sie kurz Zeit?',
        [[['mutter', 'vater', 'eltern', 'zeit', 'tochter', 'sohn'], 'Natürlich. Lina ist ein tolles Kind. Haben Sie eine Frage?', 'Of course. Lina is a great child. Do you have a question?', 'b']], 0],
      b: ['Haben Sie eine Frage?', 'Do you have a question?', 'Können Sie mir sagen, wie Lina in der Schule ist?',
        [[['wie', 'schule', 'lernt', 'gut', 'noten', 'mathe', 'lesen'], 'Sie ist gut in Mathe, aber sie hat dreimal die Hausaufgaben vergessen.', 'She\'s good at maths, but she forgot her homework three times.', 'c'],
         [['ausflug', 'mitbringen', 'zoo'], 'Für den Ausflug braucht sie fünf Euro und eine Regenjacke.', 'For the trip she needs five euros and a rain jacket.', 'd']], 0],
      c: ['Was machen wir mit den Hausaufgaben?', 'What shall we do about the homework?', 'Ich kontrolliere jeden Abend ihre Hausaufgaben.',
        [[['kontrolliere', 'helfe', 'jeden', 'abend', 'zusammen', 'schaue'], 'Sehr gut, danke! Das hilft bestimmt.', 'Very good, thank you! That will certainly help.', 'd']], 0],
      d: ['Haben Sie noch eine Frage?', 'Do you have another question?', 'Wie kann ich Sie am besten erreichen?',
        [[['erreichen', 'telefon', 'mail', 'app', 'anrufen'], 'Am besten über die Schul-App.', 'Best via the school app.', 'z'],
         [['nein', 'danke', 'alles'], 'Gut. Dann einen schönen Tag noch!', 'Good. Have a nice day!', 'z']], 0],
      z: ['Auf Wiedersehen!', 'Goodbye!'] } },
    chunks: [['Ich bin die Mutter / der Vater von …', 'I am …\'s mother / father.', 'introducing yourself'], ['Können Sie mir sagen, wie … ?', 'Can you tell me how … ?', 'asking politely'], ['Wissen Sie, ob …?', 'Do you know whether …?', 'yes/no questions'], ['Er / Sie musste …', 'He / She had to …', 'explaining'], ['Was muss er / sie mitbringen?', 'What does he / she have to bring?', 'school trips'], ['Wie kann ich Sie erreichen?', 'How can I reach you?', 'contact']]
  },
  task: ['write', 'I can write a message to my child\'s teacher.', 'Your son has a doctor\'s appointment on Thursday morning and will come to school at about 10:30. Write a message to the class teacher in the school app.', ['Say who you are and what is happening', 'Say when your child will come', 'Ask what he has to do for the missed lesson (indirect question)'], 'Sehr geehrte Frau Berger, mein Sohn Yusuf hat am Donnerstag um 8:30 Uhr einen Termin beim Kinderarzt. Er kommt deshalb erst um ungefähr 10:30 Uhr in die Schule. Können Sie mir bitte sagen, was er für die erste Stunde nacharbeiten muss? Vielen Dank und freundliche Grüße, Amira Haddad'],
  gloss: { berger: '(name)', haddad: '(name)', yusuf: '(name)', 'schön, dass sie da sind': 'nice that you\'re here', termin: 'appointment', freundliches: 'friendly', 'das freut mich': 'I\'m glad', mathe: 'maths', richtig: 'really', 'beim lesen': 'with reading', 'neu lernen': 'learn from scratch', dafür: 'but then, in return', perfekt: 'perfect', stadtbibliothek: 'city library', kinderabteilung: 'children\'s section', leichte: 'easy', ausweis: 'card', 'gut zu wissen': 'good to know', 'lese-ag': 'reading club', 'was macht man da genau': 'what exactly do you do there', gruppen: 'groups', lesepatin: 'volunteer reading helper (f)', formular: 'form', zoo: 'zoo', feste: 'sturdy', 'am einfachsten': 'easiest', 'schul-app': 'school app', gespräch: 'conversation' },
  dictation: [['Er musste alles neu lernen.', 'He had to learn everything again.'], ['Wissen Sie, wann die Bibliothek geöffnet hat?', 'Do you know when the library is open?'], ['Am Freitag machen wir einen Ausflug in den Zoo.', 'On Friday we\'re going on a trip to the zoo.'], ['Bitte melden Sie Ihr Kind im Sekretariat ab.', 'Please report your child absent at the school office.']]
});

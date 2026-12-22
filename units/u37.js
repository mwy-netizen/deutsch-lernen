/* Unit 37 · Konflikte lösen (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u37', level: 'B1', title: 'Konflikte lösen', en: 'Resolving conflicts', boss: '🤝',
  goal: 'Mediate and negotiate in a conflict, talk about unreal situations (Wenn ich mehr Zeit hätte, würde ich …), show consequences with sodass / so …, dass, and soften what you say.',
  culture: "In Germany, conflicts at work and in the neighbourhood are usually addressed directly but factually: describe the problem, not the person ('Mich stört, dass …' rather than 'Sie sind rücksichtslos'). Many companies have mediators or the works council, and many cities offer free mediation for neighbours (Schiedsstelle, Nachbarschaftsmediation) – in some federal states you even have to try this before going to court over small disputes. Mediators don't decide who is right; they help both sides find a solution. Useful principles: listen until the other person has finished, repeat what you understood, speak in 'I' messages, look for interests behind positions, and agree on concrete, checkable steps.",
  dialogue: { id: 'mediation', title: 'A conflict in the team', who: ['Frau Lang', 'Kerem'], lines: [
    [0, 'Herr Öztürk, danke, dass Sie gekommen sind. Herr Bauer hat mir erzählt, dass es zwischen Ihnen beiden Spannungen gibt. Wie sehen Sie die Situation?'],
    [1, 'Ehrlich gesagt bin ich ziemlich frustriert. Herr Bauer gibt mir seine Aufgaben oft so spät, dass ich sie nicht mehr rechtzeitig erledigen kann.'],
    [0, 'Können Sie ein Beispiel nennen?'],
    [1, 'Letzten Freitag hat er mir um halb fünf einen Bericht geschickt, der um fünf fertig sein sollte. Ich musste bis acht Uhr bleiben, sodass ich meine Tochter nicht von der Kita abholen konnte.'],
    [0, 'Das verstehe ich. Das war sicher sehr ärgerlich. Haben Sie mit Herrn Bauer darüber gesprochen?'],
    [1, 'Ich habe es versucht, aber er war so gestresst, dass er gar nicht zugehört hat. Er hat nur gesagt, das sei eben so in unserer Abteilung.'],
    [0, 'Ich habe auch mit Herrn Bauer gesprochen. Er sagt, er bekomme die Informationen selbst oft erst sehr spät vom Kunden.'],
    [1, 'Das wusste ich nicht. Wenn er mir das gesagt hätte, wäre ich vielleicht nicht so sauer gewesen.'],
    [0, 'Genau darum geht es: Sie beide haben eigentlich das gleiche Problem. Was würden Sie sich wünschen?'],
    [1, 'Wenn ich die Aufgaben einen Tag früher bekäme, könnte ich meine Zeit besser planen. Und ich wünschte, wir würden uns jeden Morgen kurz abstimmen.'],
    [0, 'Das klingt konstruktiv. Wäre es für Sie in Ordnung, wenn wir morgen zu dritt zusammensitzen?'],
    [1, 'Ja, gern. Ich möchte nur nicht, dass es wie eine Beschwerde aussieht. Herr Bauer ist eigentlich ein netter Kollege.'],
    [0, 'Keine Sorge. Es geht nicht darum, wer schuld ist, sondern darum, eine Lösung zu finden, mit der Sie beide gut leben können.'],
    [1, 'Was wäre, wenn der Kunde trotzdem kurzfristig etwas verlangt?'],
    [0, 'Dann müssten wir eine Regel finden, zum Beispiel, dass dringende Aufgaben auf zwei Personen verteilt werden, sodass niemand allein länger bleiben muss.'],
    [1, 'Das fände ich fair. Und wenn ich doch einmal länger bleiben muss, hätte ich gern einen Ausgleich, zum Beispiel einen früheren Feierabend am nächsten Tag.'],
    [0, 'Das ist ein berechtigter Wunsch. Ich schreibe die Punkte auf, dann können wir sie morgen besprechen.'],
    [1, 'Vielen Dank, Frau Lang. Ich hätte nicht gedacht, dass ein Gespräch so viel helfen kann.'],
    [0, 'Gern. Ich finde es gut, dass Sie offen darüber sprechen. Wenn alle das täten, gäbe es weniger Konflikte.'],
    [1, 'Da haben Sie recht. Dann bis morgen um neun.']],
    qs: [["What is Kerem's problem?", "He gets tasks too late to finish them on time|He doesn't like his colleague|He wants a pay rise", 0], ["What happened last Friday?", "He had to stay until eight and couldn't pick up his daughter|He was ill|He missed a meeting", 0],
      ["What did Kerem not know?", "Mr Bauer gets the information late from the customer|Mr Bauer was leaving|The customer was angry", 0], ["What does Kerem want if he has to stay longer?", "Time off in lieu, e.g. leaving earlier the next day|More money|A new job", 0]],
    qsDE: [["Was ist Kerems Problem?", "Er bekommt Aufgaben zu spät, um sie rechtzeitig zu erledigen|Er mag seinen Kollegen nicht|Er möchte mehr Gehalt"], ["Was ist letzten Freitag passiert?", "Er musste bis acht bleiben und konnte seine Tochter nicht abholen|Er war krank|Er hat eine Besprechung verpasst"],
      ["Was wusste Kerem nicht?", "Herr Bauer bekommt die Informationen spät vom Kunden|Herr Bauer kündigt|Der Kunde war wütend"], ["Was möchte Kerem, wenn er länger bleiben muss?", "Einen Ausgleich, z. B. am nächsten Tag früher Feierabend|Mehr Geld|Eine neue Stelle"]] },
  text: { id: 'streitkultur', title: 'Richtig streiten – geht das?', text: `Konflikte gehören zum Leben. Ob in der Familie, am Arbeitsplatz oder unter Nachbarn: Überall, wo Menschen zusammenleben, gibt es unterschiedliche Interessen. Ein Streit ist deshalb nicht automatisch etwas Schlechtes. Entscheidend ist, wie man damit umgeht.
Kommunikationsexperten empfehlen vor allem sogenannte Ich-Botschaften. Statt zu sagen „Du bist immer so unordentlich!", sagt man besser: „Mich stört es, wenn die Küche nicht aufgeräumt ist." So fühlt sich der andere nicht angegriffen, sodass er eher bereit ist, zuzuhören. Außerdem sollte man Verallgemeinerungen wie „immer" oder „nie" vermeiden, weil sie meistens nicht stimmen und den anderen ärgern.
Ein zweiter wichtiger Punkt ist das aktive Zuhören. Dabei wiederholt man mit eigenen Worten, was der andere gesagt hat: „Habe ich richtig verstanden, dass du dich übergangen fühlst?" Das zeigt Respekt und verhindert Missverständnisse.
Oft streiten Menschen über Positionen, obwohl ihre eigentlichen Interessen gar nicht so verschieden sind. Ein bekanntes Beispiel: Zwei Schwestern streiten sich um eine Orange. Am Ende teilen sie sie in zwei Hälften. Hätten sie miteinander gesprochen, hätten sie gemerkt, dass die eine nur den Saft und die andere nur die Schale für einen Kuchen brauchte. Beide hätten alles bekommen können.
Wenn zwei Parteien allein keine Lösung finden, kann eine Mediation helfen. Ein neutraler Mediator leitet das Gespräch so, dass beide Seiten zu Wort kommen. Er entscheidet nicht, wer recht hat, sondern unterstützt die Parteien dabei, selbst eine Vereinbarung zu finden. Viele Städte bieten solche Mediationen für Nachbarschaftskonflikte kostenlos an.`,
    easy: `Konflikte gibt es überall: in der Familie, bei der Arbeit, unter Nachbarn. Streit ist nicht immer schlecht. Wichtig ist, wie man streitet.
Experten empfehlen Ich-Botschaften. Sagen Sie nicht: „Du bist immer unordentlich!" Sagen Sie lieber: „Mich stört es, wenn die Küche nicht aufgeräumt ist." Dann hört der andere besser zu. Sagen Sie nicht „immer" oder „nie".
Hören Sie aktiv zu: Wiederholen Sie, was der andere gesagt hat. So gibt es weniger Missverständnisse.
Ein Beispiel: Zwei Schwestern streiten um eine Orange. Sie teilen sie. Aber die eine wollte nur den Saft, die andere nur die Schale. Wenn sie miteinander gesprochen hätten, hätten beide alles bekommen.
Wenn man allein keine Lösung findet, hilft eine Mediation. Ein Mediator hilft beiden Seiten, eine Lösung zu finden. In vielen Städten ist das kostenlos.`,
    gloss: 'gehören zu:are part of;unterschiedliche:different;interessen:interests;automatisch:automatically;entscheidend:decisive;umgeht:deals;kommunikationsexperten:communication experts;ich-botschaften:I-messages;unordentlich:untidy;angegriffen:attacked;eher:more likely;verallgemeinerungen:generalisations;aktive zuhören:active listening;wiederholt:repeats;übergangen:ignored, passed over;verhindert:prevents;missverständnisse:misunderstandings;positionen:positions;eigentlichen:actual;hälften:halves;gemerkt:noticed;saft:juice;schale:peel;parteien:parties;mediation:mediation;neutraler:neutral;leitet:leads;zu wort kommen:get to speak;vereinbarung:agreement;nachbarschaftskonflikte:neighbourhood disputes',
    qs: [["What are I-messages?", "Saying how something affects you instead of attacking the other person|Talking only about yourself|Writing messages", 0], ["Why should you avoid immer and nie?", "They are usually not true and annoy the other person|They are rude words|They are too formal", 0],
      ["What is the lesson of the orange story?", "Talking about interests can give both sides everything|Sharing is always best|Sisters always fight", 0], ["What does a mediator do?", "Helps both sides find their own agreement|Decides who is right|Punishes the guilty person", 0]],
    qsDE: [["Was sind Ich-Botschaften?", "Sagen, was einen stört, statt den anderen anzugreifen|Nur über sich selbst sprechen|Nachrichten schreiben"], ["Warum sollte man „immer“ und „nie“ vermeiden?", "Sie stimmen meistens nicht und ärgern den anderen|Es sind unhöfliche Wörter|Sie sind zu formell"],
      ["Was zeigt die Geschichte mit der Orange?", "Wenn man über Interessen spricht, können beide alles bekommen|Teilen ist immer am besten|Schwestern streiten immer"], ["Was macht ein Mediator?", "Er hilft beiden Seiten, selbst eine Vereinbarung zu finden|Er entscheidet, wer recht hat|Er bestraft den Schuldigen"]] },
  words: `die Spannung|tension|dass es zwischen Ihnen beiden [Spannungen] gibt.|that there are tensions between the two of you.
frustriert|frustrated|Ehrlich gesagt bin ich ziemlich [frustriert].|To be honest I'm quite frustrated.
so … dass|so … that|Herr Bauer gibt mir seine Aufgaben oft [so] spät, [dass] ich sie nicht mehr rechtzeitig erledigen kann.|Mr Bauer often gives me his tasks so late that I can no longer finish them on time.
rechtzeitig|in time, on time|dass ich sie nicht mehr [rechtzeitig] erledigen kann.|that I can no longer finish them on time.
erledigen|to deal with, to get done|dass ich sie nicht mehr rechtzeitig [erledigen] kann.|that I can no longer finish them on time.
sodass|so that (result)|Ich musste bis acht Uhr bleiben, [sodass] ich meine Tochter nicht von der Kita abholen konnte.|I had to stay until eight, so I couldn't pick up my daughter from Kita.
ärgerlich|annoying|Das war sicher sehr [ärgerlich].|That must have been very annoying.
gestresst|stressed|aber er war so [gestresst], dass er gar nicht zugehört hat.|but he was so stressed that he didn't listen at all.
zuhören|to listen|aber er war so gestresst, dass er gar nicht [zugehört] hat.|but he was so stressed that he didn't listen at all.
die Abteilung|department|das sei eben so in unserer [Abteilung].|that's just how it is in our department.
sauer|annoyed, cross|wäre ich vielleicht nicht so [sauer] gewesen.|I perhaps wouldn't have been so annoyed.
sich wünschen|to wish (for)|Was würden Sie [sich] [wünschen]?|What would you like?
sich abstimmen|to coordinate|Und ich wünschte, wir würden uns jeden Morgen kurz [abstimmen].|and I wish we would coordinate briefly every morning.
konstruktiv|constructive|Das klingt [konstruktiv].|That sounds constructive.
die Beschwerde|complaint|Ich möchte nur nicht, dass es wie eine [Beschwerde] aussieht.|I just don't want it to look like a complaint.
schuld sein|to be to blame|Es geht nicht darum, wer [schuld] ist|It's not about who is to blame
kurzfristig|at short notice|Was wäre, wenn der Kunde trotzdem [kurzfristig] etwas verlangt?|What if the customer still demands something at short notice?
verteilen|to distribute|dass dringende Aufgaben auf zwei Personen [verteilt] werden|that urgent tasks are distributed between two people
fair|fair|Das fände ich [fair].|I'd find that fair.
der Ausgleich|compensation, time off in lieu|hätte ich gern einen [Ausgleich], zum Beispiel einen früheren Feierabend am nächsten Tag.|I'd like some compensation, for example finishing earlier the next day.
der Feierabend|end of the working day|zum Beispiel einen früheren [Feierabend] am nächsten Tag.|for example finishing earlier the next day.
berechtigt|justified|Das ist ein [berechtigter] Wunsch.|That's a justified wish.
offen|openly; open|Ich finde es gut, dass Sie [offen] darüber sprechen.|I think it's good that you speak openly about it.
der Konflikt|conflict|Wenn alle das täten, gäbe es weniger [Konflikte].|If everyone did that, there would be fewer conflicts.
der Streit|argument, dispute|Ein [Streit] ist deshalb nicht automatisch etwas Schlechtes.|An argument is therefore not automatically something bad.
entscheidend|decisive, crucial|[Entscheidend] ist, wie man damit umgeht.|What matters is how you deal with it.
umgehen mit|to deal with, to handle|Entscheidend ist, wie man damit [umgeht].|What matters is how you deal with it.
stören|to bother, to disturb|„Mich [stört] es, wenn die Küche nicht aufgeräumt ist."|"It bothers me when the kitchen isn't tidy."
angreifen|to attack|So fühlt sich der andere nicht [angegriffen]|That way the other person doesn't feel attacked
das Missverständnis|misunderstanding|Das zeigt Respekt und verhindert [Missverständnisse].|That shows respect and prevents misunderstandings.
verhindern|to prevent|Das zeigt Respekt und [verhindert] Missverständnisse.|That shows respect and prevents misunderstandings.
merken|to notice|hätten sie [gemerkt], dass die eine nur den Saft und die andere nur die Schale für einen Kuchen brauchte.|they would have noticed that one only needed the juice and the other only the peel for a cake.
neutral|neutral|Ein [neutraler] Mediator leitet das Gespräch so, dass beide Seiten zu Wort kommen.|A neutral mediator leads the conversation so that both sides get to speak.
die Vereinbarung|agreement|sondern unterstützt die Parteien dabei, selbst eine [Vereinbarung] zu finden.|but supports the parties in finding an agreement themselves.`,
  grammar: [
    { id: 'konj2irreal', short: 'Wenn ich … hätte, würde ich …', ecat: 'Verb forms', title: 'Wenn ich die Aufgaben früher bekäme, könnte ich besser planen: unreal conditions', goal: 'Talk about unreal or hypothetical situations in the present and make wishes with Konjunktiv II (wäre, hätte, könnte, würde + infinitive, bekäme, gäbe, täte).',
      target: 'wäre hätte könnte würde bekäme gäbe täte käme wüsste wünschte',
      body: `<h3>1 · Real vs unreal</h3>
<p>Real (possible): <i>Wenn ich die Aufgaben früher <b>bekomme</b>, <b>kann</b> ich besser planen.</i><br>Unreal (it isn't so now): <i>Wenn ich die Aufgaben früher <b>bekäme</b>, <b>könnte</b> ich besser planen.</i></p>
<h3>2 · Forms</h3>
<table><tr><th>type</th><th>forms</th></tr>
<tr><td>sein / haben</td><td>wäre, hätte</td></tr>
<tr><td>modal verbs</td><td>könnte, müsste, dürfte, sollte, wollte</td></tr>
<tr><td>common strong verbs</td><td>käme, gäbe, bekäme, wüsste, täte, ginge, fände</td></tr>
<tr><td>all other verbs</td><td><b>würde</b> + infinitive: <i>Ich würde mich freuen.</i></td></tr></table>
<h3>3 · Patterns</h3>
<p>Condition: <i>Wenn alle das <b>täten</b>, <b>gäbe</b> es weniger Konflikte.</i><br>Without wenn (verb first): <i><b>Hätte</b> ich mehr Zeit, <b>würde</b> ich öfter Sport machen.</i><br>Wish: <i>Ich <b>wünschte</b>, wir <b>würden</b> uns jeden Morgen abstimmen. <b>Wenn</b> ich doch mehr Zeit <b>hätte</b>!</i><br>Question: <i>Was <b>wäre</b>, wenn der Kunde kurzfristig etwas <b>verlangen würde</b>?</i></p>
<h3>4 · Past unreal (Unit 31)</h3>
<p><i>Wenn er mir das gesagt <b>hätte</b>, <b>wäre</b> ich nicht so sauer <b>gewesen</b>.</i></p>`,
      ex: [
        ['f', 'Wenn ich die Aufgaben einen Tag früher ___, könnte ich besser planen. (bekommen)', 'bekäme', 'Konj. II: bekäme.'],
        ['f', 'Wenn ich die Aufgaben früher bekäme, ___ ich meine Zeit besser planen. (können)', 'könnte', 'könnte.'],
        ['f', 'Ich wünschte, wir ___ uns jeden Morgen abstimmen. (würden)', 'würden', 'Wish.'],
        ['f', 'Wenn alle das täten, ___ es weniger Konflikte. (geben)', 'gäbe', 'geben → gäbe.'],
        ['f', 'Was ___, wenn der Kunde kurzfristig etwas verlangt? (sein)', 'wäre', 'Was wäre, wenn …?'],
        ['f', 'Das ___ ich fair. (finden, Konj. II)', 'fände', 'finden → fände.'],
        ['f', '___ ich mehr Zeit, würde ich öfter Sport machen. (haben, verb first)', 'Hätte', 'Without wenn.'],
        ['m', 'If I knew the answer, I would tell you.', 'Wenn ich die Antwort wüsste, würde ich sie dir sagen.|Wenn ich die Antwort weiß, würde ich sie dir sagen.|Wenn ich die Antwort wusste, sage ich sie dir.', 0, 'wüsste … würde.'],
        ['m', 'Real or unreal? „Wenn ich Zeit habe, komme ich."', 'real|unreal|past', 0, 'Indicative = real.'],
        ['m', 'A wish:', 'Wenn ich doch mehr Geduld hätte!|Wenn ich doch mehr Geduld habe!|Wenn ich doch mehr Geduld hatte!', 0, 'Konj. II.'],
        ['o', 'wenn|wir|mehr|miteinander|reden würden|gäbe es|weniger Streit', 'Wenn wir mehr miteinander reden würden, gäbe es weniger Streit', 'verb, verb.'],
        ['t', 'If I had more time, I would help you. (informal)', 'Wenn ich mehr Zeit hätte, würde ich dir helfen|Hätte ich mehr Zeit, würde ich dir helfen', 'hätte … würde.']],
      extra: [
        ['f', 'Wenn ich du ___, würde ich mit ihm reden. (sein)', 'wäre', 'Advice: Wenn ich du wäre …'],
        ['f', 'An deiner Stelle ___ ich das nicht machen.', 'würde', 'würde.'],
        ['f', 'Wenn er pünktlich ___, hätten wir kein Problem. (kommen)', 'käme', 'kommen → käme.'],
        ['f', 'Es ___ schön, wenn wir eine Lösung fänden. (sein)', 'wäre', 'wäre.'],
        ['f', 'Ich ___ gern mehr Verantwortung. (haben)', 'hätte', 'Wish.'],
        ['f', 'Wenn wir ein Meeting ___, könnten wir das klären. (machen → würden)', 'machen würden', 'würde + infinitive.'],
        ['m', 'If I were you, I would apologise.', 'Wenn ich du wäre, würde ich mich entschuldigen.|Wenn ich du bin, entschuldige ich mich.|Wenn ich du war, hätte ich mich entschuldigt.', 0, 'wäre … würde.'],
        ['m', 'Wenn es keine Konflikte …, wäre das Leben langweilig.', 'gäbe|gibt|gab', 0, 'gäbe.'],
        ['m', 'I wish she would listen.', 'Ich wünschte, sie würde zuhören.|Ich wünsche, sie hört zu.|Ich wünschte, sie hat zugehört.', 0, 'wünschte … würde.'],
        ['o', 'an Ihrer Stelle|würde|ich|zuerst|mit ihm|sprechen', 'An Ihrer Stelle würde ich zuerst mit ihm sprechen', 'würde.'],
        ['o', 'hätte|ich|das|gewusst|wäre|ich|ruhiger', 'Hätte ich das gewusst, wäre ich ruhiger', 'Without wenn.'],
        ['t', 'If I were you, I would talk to him. (informal)', 'Wenn ich du wäre, würde ich mit ihm reden|Wenn ich du wäre, würde ich mit ihm sprechen|An deiner Stelle würde ich mit ihm reden', 'wäre … würde.'],
        ['t', 'What if the customer says no?', 'Was wäre, wenn der Kunde nein sagt|Was wäre, wenn der Kunde nein sagen würde', 'Was wäre, wenn …?'],
        ['t', 'If everyone did that, there would be fewer conflicts.', 'Wenn alle das täten, gäbe es weniger Konflikte|Wenn alle das machen würden, gäbe es weniger Konflikte', 'täten … gäbe.']],
      trans: [['If I got the tasks a day earlier, I could plan better.', 'Wenn ich die Aufgaben einen Tag früher bekäme, könnte ich besser planen|Wenn ich die Aufgaben einen Tag früher bekommen würde, könnte ich besser planen'], ['I wish we would coordinate every morning.', 'Ich wünschte, wir würden uns jeden Morgen abstimmen'], ['If everyone did that, there would be fewer conflicts.', 'Wenn alle das täten, gäbe es weniger Konflikte|Wenn alle das machen würden, gäbe es weniger Konflikte'],
        ['I would find that fair.', 'Das fände ich fair|Ich fände das fair|Das würde ich fair finden'], ['What if the customer still demands something?', 'Was wäre, wenn der Kunde trotzdem etwas verlangt|Was wäre, wenn der Kunde trotzdem etwas verlangen würde'], ['If I were you, I would talk to him. (informal)', 'Wenn ich du wäre, würde ich mit ihm reden|Wenn ich du wäre, würde ich mit ihm sprechen']] },
    { id: 'sodass', short: 'sodass, so … dass', ecat: 'Word order', title: 'So spät, dass …; …, sodass ich nicht abholen konnte: consequences', goal: 'Express a result or consequence with sodass and so + adjective …, dass, and compare with damit (purpose).',
      target: 'sodass so dass so viel dass derart dass',
      wo: [['so … dass', 'Er:s war:v so_gestresst,:o dass:q er:s nicht:o zugehört_hat.:ve'], ['sodass', 'Ich:s musste:v bleiben,:o sodass:q ich:s sie:o nicht_abholen:o konnte.:ve'], 'Both: verb at the end of the dass-part.'],
      body: `<h3>1 · sodass = so (that), as a result</h3>
<p><i>Ich musste bis acht Uhr bleiben, <b>sodass</b> ich meine Tochter nicht abholen <b>konnte</b>.</i> (= deshalb konnte ich sie nicht abholen)</p>
<h3>2 · so + adjective/adverb …, dass = so … that</h3>
<p><i>Er war <b>so</b> gestresst, <b>dass</b> er gar nicht zugehört <b>hat</b>.</i> · <i>Er gibt mir die Aufgaben <b>so</b> spät, <b>dass</b> ich sie nicht erledigen <b>kann</b>.</i></p>
<p>Also: <i><b>so viel</b> …, dass · <b>solch</b> ein / <b>so ein</b> …, dass</i>: <i>Es war <b>so ein</b> Lärm, <b>dass</b> niemand schlafen konnte.</i></p>
<h3>3 · Result or purpose?</h3>
<table><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td><b>sodass</b></td><td>result (it happened)</td><td>Es regnete, sodass das Spiel ausfiel.</td></tr>
<tr><td><b>damit</b></td><td>purpose (intention)</td><td>Wir verteilen die Aufgaben, damit niemand allein bleiben muss.</td></tr></table>
<p>In the dialogue: <i>…, sodass niemand allein länger bleiben muss</i> – here sodass describes the expected result of the rule.</p>
<h3>4 · Position</h3>
<p>The sodass / dass part always comes <b>after</b> the main clause.</p>`,
      ex: [
        ['f', 'Ich musste bis acht bleiben, ___ ich meine Tochter nicht abholen konnte.', 'sodass', 'Result → sodass.'],
        ['f', 'Er war ___ gestresst, dass er gar nicht zugehört hat.', 'so', 'so … dass.'],
        ['f', 'Er gibt mir die Aufgaben so spät, ___ ich sie nicht erledigen kann.', 'dass', 'so … dass.'],
        ['f', 'Aufgaben werden verteilt, sodass niemand allein länger bleiben ___. (müssen)', 'muss', 'Verb at the end.'],
        ['f', 'So fühlt sich der andere nicht angegriffen, ___ er eher zuhört.', 'sodass', 'Result.'],
        ['f', 'Es war so ein Lärm, dass niemand schlafen ___. (können, Präteritum)', 'konnte', 'Verb at the end.'],
        ['f', 'Wir sprechen langsam, ___ alle uns verstehen. (purpose)', 'damit', 'Purpose → damit.'],
        ['m', 'It rained so much that the party was cancelled.', 'Es regnete so stark, dass die Party ausfiel.|Es regnete so stark, damit die Party ausfiel.|Es regnete so stark, sodass fiel die Party aus.', 0, 'so … dass.'],
        ['m', 'Result or purpose? „Ich stehe früh auf, … ich pünktlich bin."', 'damit (purpose)|sodass (result)|so (result)', 0, 'Intention → damit.'],
        ['m', 'Der Zug hatte Verspätung, …', 'sodass ich den Anschluss verpasst habe.|sodass ich habe den Anschluss verpasst.|so dass habe ich den Anschluss verpasst.', 0, 'Verb at the end.'],
        ['o', 'sie|sprach|so leise|dass|niemand|sie|verstand', 'Sie sprach so leise, dass niemand sie verstand', 'so … dass.'],
        ['t', 'He was so tired that he fell asleep.', 'Er war so müde, dass er eingeschlafen ist|Er war so müde, dass er einschlief', 'so … dass.']],
      extra: [
        ['f', 'Die Besprechung dauerte lange, ___ ich den Bus verpasste.', 'sodass', 'Result.'],
        ['f', 'Ich hatte so viel Arbeit, ___ ich keine Pause machen konnte.', 'dass', 'so viel … dass.'],
        ['f', 'Der Streit wurde so laut, dass die Nachbarn die Polizei ___. (rufen, Präteritum)', 'riefen', 'Verb at the end.'],
        ['f', 'Er hat sich entschuldigt, ___ der Konflikt schnell gelöst war.', 'sodass', 'Result.'],
        ['f', 'Sie war ___ wütend, dass sie die Tür zuknallte.', 'so', 'so … dass.'],
        ['f', 'Der Mediator hörte gut zu, sodass sich beide verstanden ___. (fühlen)', 'fühlten', 'Verb at the end.'],
        ['m', 'Ich war krank, …', 'sodass ich nicht kommen konnte.|damit ich nicht kommen konnte.|sodass ich konnte nicht kommen.', 0, 'Result.'],
        ['m', 'The film was so boring that I left.', 'Der Film war so langweilig, dass ich gegangen bin.|Der Film war so langweilig, damit ich gegangen bin.|Der Film war langweilig so, dass ich ging.', 0, 'so … dass.'],
        ['m', 'Which expresses a result?', 'Es schneite, sodass die Schule ausfiel.|Wir räumen den Schnee, damit die Kinder gehen können.|Wir räumen den Schnee, um zu gehen.', 0, 'sodass.'],
        ['o', 'es|gab|so viele Missverständnisse|dass|wir|einen Mediator|brauchten', 'Es gab so viele Missverständnisse, dass wir einen Mediator brauchten', 'so … dass.'],
        ['o', 'der Chef|war|nicht da|sodass|wir|warten mussten', 'Der Chef war nicht da, sodass wir warten mussten', 'sodass.'],
        ['t', 'I had to stay late, so I couldn\'t pick up my daughter.', 'Ich musste länger bleiben, sodass ich meine Tochter nicht abholen konnte', 'sodass.'],
        ['t', 'It was so loud that nobody could sleep.', 'Es war so laut, dass niemand schlafen konnte', 'so … dass.'],
        ['t', 'He spoke so fast that I didn\'t understand anything.', 'Er sprach so schnell, dass ich nichts verstanden habe|Er sprach so schnell, dass ich nichts verstand|Er hat so schnell gesprochen, dass ich nichts verstanden habe', 'so … dass.']],
      trans: [['He often gives me the tasks so late that I can\'t finish them.', 'Er gibt mir die Aufgaben oft so spät, dass ich sie nicht erledigen kann'], ['I had to stay until eight, so I couldn\'t pick up my daughter.', 'Ich musste bis acht Uhr bleiben, sodass ich meine Tochter nicht abholen konnte|Ich musste bis acht bleiben, sodass ich meine Tochter nicht abholen konnte'], ['He was so stressed that he didn\'t listen.', 'Er war so gestresst, dass er nicht zugehört hat|Er war so gestresst, dass er nicht zuhörte'],
        ['Tasks are shared so that nobody has to stay late alone.', 'Aufgaben werden verteilt, sodass niemand allein länger bleiben muss|Die Aufgaben werden verteilt, damit niemand allein länger bleiben muss'], ['There was so much noise that nobody could sleep.', 'Es war so laut, dass niemand schlafen konnte|Es gab so viel Lärm, dass niemand schlafen konnte'], ['It rained, so the match was cancelled.', 'Es regnete, sodass das Spiel ausfiel|Es hat geregnet, sodass das Spiel ausgefallen ist']] },
    { id: 'abschwaechen', short: 'Ich verstehe, aber …', ecat: 'Words', title: 'Ich verstehe Ihren Standpunkt, aber …: softening and mediating', goal: 'Disagree, criticise and negotiate politely: I-messages, softening words, paraphrasing and proposing compromises.',
      target: 'mich stört ich verstehe Ihren Standpunkt habe ich richtig verstanden wäre es möglich könnten wir vielleicht',
      body: `<h3>1 · I-messages instead of accusations</h3>
<table><tr><th>harsh</th><th>softer</th></tr>
<tr><td>Sie sind immer zu spät!</td><td><b>Mich stört es, wenn</b> ich die Aufgaben so spät bekomme.</td></tr>
<tr><td>Das ist falsch.</td><td><b>Ich sehe das etwas anders.</b></td></tr>
<tr><td>Machen Sie das!</td><td><b>Wäre es möglich, dass</b> … / <b>Könnten Sie vielleicht</b> …?</td></tr></table>
<h3>2 · Showing understanding</h3>
<p><i>Ich verstehe Ihren Standpunkt, aber … · Da haben Sie natürlich recht, aber … · Das war sicher ärgerlich. · Ich kann gut nachvollziehen, dass …</i></p>
<h3>3 · Active listening</h3>
<p><i><b>Habe ich richtig verstanden, dass</b> Sie …? · Sie meinen also, dass … · Wenn ich Sie richtig verstehe, …</i></p>
<h3>4 · Proposing and agreeing</h3>
<p><i>Was halten Sie davon, wenn …? · Ich schlage vor, dass … · Wie wäre es mit einem Kompromiss: … · Damit könnte ich leben. · Dann machen wir es so.</i></p>
<h3>5 · Softening words</h3>
<p><i>eigentlich, vielleicht, ein bisschen, etwas, eher, ehrlich gesagt</i>: <i>Das ist <b>eher</b> schwierig für mich. Ich bin <b>ein bisschen</b> enttäuscht.</i></p>`,
      ex: [
        ['m', 'Softest way to complain:', 'Mich stört es, wenn die Aufgaben so spät kommen.|Sie geben mir immer alles zu spät!|Das ist unmöglich!', 0, 'I-message.'],
        ['m', 'Active listening:', 'Habe ich richtig verstanden, dass Sie mehr Zeit brauchen?|Sie brauchen mehr Zeit, oder was?|Das stimmt nicht.', 0, 'Paraphrasing.'],
        ['m', 'Polite request:', 'Wäre es möglich, dass wir uns morgens kurz abstimmen?|Wir stimmen uns morgens ab!|Abstimmen, morgens!', 0, 'Wäre es möglich …'],
        ['f', 'Ich verstehe Ihren ___, aber ich sehe das anders. (point of view)', 'Standpunkt', 'Standpunkt.'],
        ['f', 'Mich ___ es, wenn die Küche nicht aufgeräumt ist.', 'stört', 'Mich stört es …'],
        ['f', 'Was ___ Sie davon, wenn wir die Aufgaben teilen? (halten)', 'halten', 'Was halten Sie davon …?'],
        ['f', 'Damit könnte ich ___. (leben)', 'leben', 'Agreeing.'],
        ['f', 'Ich sehe das etwas ___. (differently)', 'anders', 'Softened disagreement.'],
        ['f', '___ ich Sie richtig verstehe, möchten Sie mehr Zeit. (if)', 'Wenn', 'Paraphrasing.'],
        ['m', 'Showing understanding:', 'Das war sicher sehr ärgerlich für Sie.|Das ist Ihr Problem.|Stellen Sie sich nicht so an.', 0, 'Empathy.'],
        ['o', 'wie wäre es|mit|einem Kompromiss', 'Wie wäre es mit einem Kompromiss', 'Proposing.'],
        ['t', 'Did I understand correctly that you need more time? (formal)', 'Habe ich richtig verstanden, dass Sie mehr Zeit brauchen', 'Active listening.']],
      extra: [
        ['f', 'Da haben Sie natürlich ___, aber … (right)', 'recht', 'recht haben.'],
        ['f', 'Ich kann gut ___, dass Sie verärgert sind. (understand)', 'nachvollziehen', 'nachvollziehen.'],
        ['f', 'Ich ___ vor, dass wir uns jeden Montag treffen. (schlagen)', 'schlage', 'vorschlagen.'],
        ['f', 'Das ist ___ schwierig für mich. (rather)', 'eher', 'Softening.'],
        ['f', 'Sie ___ also, dass die Regel unfair ist? (meinen)', 'meinen', 'Paraphrasing.'],
        ['f', 'Gut, dann ___ wir es so. (machen)', 'machen', 'Agreement.'],
        ['m', 'Replace „Sie lügen!" with:', 'Ich habe das anders in Erinnerung.|Sie sind ein Lügner.|Das ist gelogen.', 0, 'Softened.'],
        ['m', 'Replace „Nein, auf keinen Fall!" with:', 'Das ist für mich leider schwierig, aber vielleicht könnten wir …|Nein!|Vergessen Sie es.', 0, 'Softened + alternative.'],
        ['m', 'Accepting a compromise:', 'Damit kann ich gut leben.|Wenn es sein muss …!|Mir egal.', 0, 'Positive.'],
        ['o', 'könnten|wir|vielleicht|eine andere Lösung|finden', 'Könnten wir vielleicht eine andere Lösung finden', 'Polite.'],
        ['o', 'mich|stört|es|wenn|niemand|zuhört', 'Mich stört es, wenn niemand zuhört', 'I-message.'],
        ['t', 'I understand your point of view, but … (formal)', 'Ich verstehe Ihren Standpunkt, aber', 'Standpunkt.'],
        ['t', 'What do you think about sharing the tasks? (formal)', 'Was halten Sie davon, wenn wir die Aufgaben teilen|Was halten Sie davon, die Aufgaben zu teilen', 'Was halten Sie davon …?'],
        ['t', 'I could live with that.', 'Damit könnte ich leben|Damit kann ich leben', 'Agreeing.']],
      trans: [['It bothers me when I get the tasks so late.', 'Mich stört es, wenn ich die Aufgaben so spät bekomme'], ['I understand your point of view, but I see it differently. (formal)', 'Ich verstehe Ihren Standpunkt, aber ich sehe das anders|Ich verstehe Ihren Standpunkt, aber ich sehe das etwas anders'], ['Did I understand correctly that you feel ignored? (formal)', 'Habe ich richtig verstanden, dass Sie sich übergangen fühlen'],
        ['Would it be possible for us to coordinate every morning?', 'Wäre es möglich, dass wir uns jeden Morgen abstimmen'], ['How about a compromise?', 'Wie wäre es mit einem Kompromiss'], ['I could live with that.', 'Damit könnte ich leben']] }
  ],
  roleplay: { title: 'Mediating between two neighbours', role: 'You are Herr Sommer, an elderly neighbour. The learner acts as a mediator (or as the neighbour you are in conflict with). The conflict: the family above you lets their children play football in the courtyard every afternoon; the ball hits your window and your flowers. You are annoyed and a bit exaggerated at first ("Die Kinder sind immer so laut!"). If the learner listens actively, uses I-messages and suggests compromises (fixed play times, a softer ball, a net), become calmer and agree to a concrete solution. Use Sie.', start: 'Also, ich sage Ihnen ehrlich: So geht das nicht weiter! Jeden Tag dieser Fußball an meinem Fenster!' },
  writing: { title: 'A conflict-solving email', prompt: 'Ihr Kollege nimmt immer wieder Ihre Lebensmittel aus dem gemeinsamen Kühlschrank im Büro, ohne zu fragen. Schreiben Sie ihm eine freundliche, aber klare E-Mail (100–120 Wörter): Beschreiben Sie das Problem mit einer Ich-Botschaft. Zeigen Sie Verständnis. Schlagen Sie eine Lösung vor (Konjunktiv II). Bitten Sie um ein kurzes Gespräch.',
    model: 'Lieber Jan,\nich möchte etwas ansprechen, das mich schon eine Weile beschäftigt. In den letzten Wochen haben mehrmals Lebensmittel von mir im Kühlschrank gefehlt, sodass ich mittags ohne Essen dastand. Ehrlich gesagt hat mich das ein bisschen geärgert.\nIch kann gut verstehen, dass man manchmal in Eile ist oder denkt, die Sachen gehören allen. Vielleicht ist es auch nur ein Missverständnis.\nWas hältst du davon, wenn wir die Fächer im Kühlschrank beschriften? Dann wüsste jeder, was wem gehört. Und wenn du mal etwas brauchst, frag mich einfach – ich teile gern.\nHättest du morgen in der Mittagspause kurz Zeit, darüber zu sprechen?\nViele Grüße\nKerem',
    rubric: [['I described the problem with an I-message.', 'I showed understanding.', 'I suggested a concrete solution with Konjunktiv II.', 'I used sodass or so … dass.', 'Friendly but clear tone; I asked for a conversation.'], 'Avoid "immer" and "nie" – or use them consciously only once.'] },
  transfer: { title: 'Negotiating with your landlord about a repair', who: 'Herr Krämer, your landlord',
    sit: 'Your washing machine was damaged by a burst water pipe in the wall. The landlord had the pipe repaired, but he doesn\'t want to pay for your new washing machine (450 €). You meet him to find a solution.',
    goals: ['Describe the problem calmly (I-messages, sodass)', 'Show understanding for his position and paraphrase it', 'Negotiate a compromise (Konjunktiv II) and agree on concrete steps'],
    open: 'Guten Tag. Sie wollten wegen der Waschmaschine mit mir sprechen?',
    twist: 'Ehrlich gesagt sehe ich nicht ein, warum ich das bezahlen soll. Die Maschine war doch schon acht Jahre alt. Und für Ihre Sachen haben Sie doch hoffentlich eine Hausratversicherung?',
    m1: 'Ja, danke, dass Sie Zeit haben. Durch das kaputte Rohr in der Wand ist Wasser in die Maschine gelaufen, sodass sie jetzt nicht mehr funktioniert. Mich belastet das, weil ich mit zwei Kindern jeden Tag waschen muss.',
    m2: 'Ich verstehe Ihren Standpunkt: Die Maschine war nicht neu. Und ja, ich habe eine Hausratversicherung. Wie wäre es mit einem Kompromiss: Ich frage zuerst meine Versicherung, und wenn sie nicht alles bezahlt, würden wir uns den Rest teilen?',
    conv: [[0, 'Guten Tag. Sie wollten wegen der Waschmaschine mit mir sprechen?', 'Hello. You wanted to talk to me about the washing machine?'],
      [1, 'Ja, danke, dass Sie Zeit haben. Durch das kaputte Rohr ist Wasser in die Maschine gelaufen.', 'Yes, thank you for taking the time. Water got into the machine through the broken pipe.'],
      [0, 'Das Rohr habe ich ja sofort reparieren lassen.', 'I had the pipe repaired immediately.'],
      [1, 'Dafür bin ich Ihnen auch dankbar. Aber die Maschine funktioniert jetzt nicht mehr, sodass ich in den Waschsalon gehen muss.', 'I\'m grateful to you for that. But the machine doesn\'t work any more, so I have to go to the launderette.'],
      [0, 'Ehrlich gesagt sehe ich nicht ein, warum ich eine neue Maschine bezahlen soll. Sie war doch schon acht Jahre alt.', 'To be honest, I don\'t see why I should pay for a new machine. It was already eight years old.'],
      [1, 'Habe ich richtig verstanden, dass Sie meinen, die Maschine wäre sowieso bald kaputtgegangen?', 'Did I understand correctly that you think the machine would have broken soon anyway?'],
      [0, 'Ja, genau. Und haben Sie keine Hausratversicherung?', 'Yes, exactly. And don\'t you have household contents insurance?'],
      [1, 'Doch. Ich verstehe Ihren Standpunkt. Wie wäre es mit einem Kompromiss?', 'Yes, I do. I understand your point of view. How about a compromise?'],
      [0, 'Was schlagen Sie vor?', 'What do you suggest?'],
      [1, 'Ich frage zuerst meine Versicherung. Wenn sie nicht alles bezahlt, würden wir uns den Rest teilen.', 'I\'ll ask my insurance first. If they don\'t pay everything, we would split the rest.'],
      [0, 'Hm. Und wenn die Versicherung gar nichts zahlt?', 'Hmm. And if the insurance pays nothing at all?'],
      [1, 'Dann wäre es fair, wenn jeder die Hälfte übernähme. Der Schaden kam ja vom Rohr in der Wand.', 'Then it would be fair if each of us covered half. The damage did come from the pipe in the wall.'],
      [0, 'Na gut. Damit könnte ich leben. Schicken Sie mir dann die Antwort der Versicherung.', 'All right. I could live with that. Send me the insurance\'s answer then.'],
      [1, 'Mache ich. Ich bin froh, dass wir eine Lösung gefunden haben.', 'I will. I\'m glad we\'ve found a solution.'],
      [0, 'Ich auch. Wenn alle Mieter so vernünftig wären, hätte ich weniger Probleme.', 'Me too. If all tenants were so reasonable, I\'d have fewer problems.']] },
  talk: {
    quick: [
      ['Wie reagieren Sie normalerweise in einem Konflikt?', 'How do you usually react in a conflict?', 'Ich versuche, ruhig zu bleiben und zuerst zuzuhören. Wenn ich zu wütend bin, warte ich lieber einen Tag.'],
      ['Was würden Sie tun, wenn ein Kollege Ihre Arbeit als seine eigene präsentieren würde?', 'What would you do if a colleague presented your work as his own?', 'Ich würde zuerst allein mit ihm sprechen. Wenn das nicht hilft, würde ich mit der Chefin reden.'],
      ['Was wäre anders, wenn Sie in Ihrem Herkunftsland leben würden?', 'What would be different if you lived in your country of origin?', 'Wenn ich dort leben würde, hätte ich meine Familie in der Nähe, aber ich hätte vielleicht weniger Möglichkeiten im Beruf.']],
    twist: { say: 'Moment, Herr Bauer hat mir gerade gesagt, dass er morgen nicht kann. Er ist auf einer Dienstreise.', en: 'Wait, Mr Bauer has just told me he can\'t make it tomorrow. He\'s on a business trip.', opts: [
      ['Schade. Wäre es möglich, dass wir das Gespräch auf Montag verschieben?', true, 'You react and suggest a new date.'],
      ['Okay. Könnten wir dann vielleicht kurz per Video sprechen, statt ganz abzusagen?', true, 'You react and suggest an alternative.'],
      ['Gut, dann treffen wir uns morgen um neun.', false, 'Listen again: he can\'t come tomorrow.']] },
    talk: { who: 'Frau Lang, HR / mediator', start: 'a', nodes: {
      a: ['Wie sehen Sie die Situation?', 'How do you see the situation?', 'Ehrlich gesagt bin ich frustriert. Ich bekomme die Aufgaben so spät, dass ich sie nicht schaffe.',
        [[['frustriert', 'spät', 'stress', 'problem', 'schaffe', 'stört', 'ärger'], 'Das verstehe ich. Können Sie ein Beispiel nennen?', 'I understand. Can you give an example?', 'b']], 0],
      b: ['Können Sie ein Beispiel nennen?', 'Can you give an example?', 'Letzten Freitag musste ich bis acht bleiben, sodass ich meine Tochter nicht abholen konnte.',
        [[['freitag', 'bleiben', 'sodass', 'abholen', 'tochter', 'beispiel', 'gestern'], 'Das war sicher ärgerlich. Was würden Sie sich wünschen?', 'That must have been annoying. What would you like?', 'c']], 0],
      c: ['Was würden Sie sich wünschen?', 'What would you like?', 'Wenn ich die Aufgaben früher bekäme, könnte ich besser planen.',
        [[['wenn', 'würde', 'könnte', 'bekäme', 'wünschte', 'früher', 'wäre'], 'Das klingt konstruktiv. Wäre ein Gespräch zu dritt in Ordnung?', 'That sounds constructive. Would a three-way conversation be OK?', 'd']], 0],
      d: ['Wäre ein Gespräch zu dritt okay?', 'Would a three-way talk be OK?', 'Ja, gern. Ich möchte eine Lösung finden.',
        [[['ja', 'gern', 'lösung', 'okay', 'gut'], 'Sehr gut. Dann bis morgen um neun.', 'Very good. Then see you tomorrow at nine.', 'z'],
         [['nein', 'lieber nicht', 'schwierig'], 'Ich verstehe. Wir finden einen anderen Weg.', 'I understand. We\'ll find another way.', 'z']], 0],
      z: ['Danke für Ihre Offenheit!', 'Thank you for your openness!'] } },
    chunks: [['Mich stört es, wenn …', 'It bothers me when …', 'I-messages'], ['Habe ich richtig verstanden, dass …?', 'Did I understand correctly that …?', 'active listening'], ['Ich verstehe Ihren Standpunkt, aber …', 'I understand your point of view, but …', 'disagreeing politely'], ['Wenn …, könnte / würde …', 'If …, could / would …', 'hypotheses'], ['Wie wäre es mit einem Kompromiss?', 'How about a compromise?', 'negotiating'], ['Damit könnte ich leben.', 'I could live with that.', 'agreeing']]
  },
  task: ['speak', 'I can mediate or negotiate in a conflict (DTZ B1 speaking).', 'Two flatmates argue about cleaning: one cleans every week, the other rarely. You are the third flatmate and want to help. Speak for 60–90 seconds.', ['Describe the problem neutrally (Ich habe den Eindruck, dass …; sodass)', 'Show understanding for both sides (Habe ich richtig verstanden …?)', 'Propose a concrete compromise (Wenn wir …, könnten …; Was haltet ihr davon …?)'], 'Also, ich habe den Eindruck, dass wir ein Problem mit dem Putzen haben. Lisa putzt fast jede Woche, und Tom hat oft keine Zeit, sodass Lisa langsam sauer wird. Tom, habe ich richtig verstanden, dass du wegen deiner Nachtschichten so wenig Zeit hast? Und Lisa, dich stört es, dass du alles allein machst, oder? Ich verstehe euch beide. Was haltet ihr davon, wenn wir einen Putzplan machen? Wenn jeder eine feste Aufgabe hätte, wäre es fairer. Tom könnte zum Beispiel am Wochenende das Bad putzen. Damit könnten wir alle leben, oder?'],
  gloss: { lang: '(name)', kerem: '(name)', öztürk: '(name)', bauer: '(name)', 'danke, dass sie gekommen sind': 'thank you for coming', situation: 'situation', aufgaben: 'tasks', beispiel: 'example', bericht: 'report', 'halb fünf': 'half past four', kita: 'day nursery', 'eben so': 'just like that', informationen: 'information', kunden: 'customer', 'darum geht es': 'that\'s the point', 'zu dritt': 'the three of us', zusammensitzen: 'sit down together', kollege: 'colleague', 'keine sorge': 'don\'t worry', lösung: 'solution', regel: 'rule', dringende: 'urgent', wunsch: 'wish', punkte: 'points', besprechen: 'discuss', 'täten': 'did (Konj. II)', 'gäbe es': 'there would be' },
  dictation: [['Er gibt mir die Aufgaben so spät, dass ich sie nicht erledigen kann.', 'He gives me the tasks so late that I can\'t finish them.'], ['Wenn ich die Aufgaben früher bekäme, könnte ich besser planen.', 'If I got the tasks earlier, I could plan better.'], ['Ich verstehe Ihren Standpunkt, aber ich sehe das etwas anders.', 'I understand your point of view, but I see it a bit differently.'], ['Wenn alle das täten, gäbe es weniger Konflikte.', 'If everyone did that, there would be fewer conflicts.']]
});

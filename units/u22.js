/* Unit 22 · Feste und Traditionen (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u22', level: 'A2', title: 'Feste und Traditionen', en: 'Festivals and traditions', boss: '🎄',
  goal: 'Talk about festivals and customs, invite people and react to invitations, and use als, wenn, wann, bevor and nachdem.',
  culture: "The big festivals in Germany are Christmas (Weihnachten, with Advent calendars, Christmas markets and presents on the evening of 24 December), Easter (Ostern, with painted eggs and chocolate bunnies) and New Year's Eve (Silvester, with fireworks at midnight). In some regions carnival (Karneval, Fasching, Fastnacht) is a huge event in February. Many towns have a local festival (Stadtfest, Schützenfest, Kirmes). Germans also celebrate Muslim, Jewish and other festivals more and more in public – many towns have an Iftar or Hanukkah event. When you are invited to someone's home, it's normal to bring a small present (flowers, wine, chocolate) and to arrive on time; for a birthday you say 'Herzlichen Glückwunsch!' – but never before the actual day, that brings bad luck.",
  dialogue: { id: 'einladung', title: 'An invitation to a party', who: ['Katja', 'Samir'], lines: [
    [0, 'Hallo Samir! Hast du am Samstag schon etwas vor?'],
    [1, 'Hallo Katja! Nein, noch nicht. Warum?'],
    [0, 'Ich werde dreißig und feiere eine Party. Ich würde mich sehr freuen, wenn du kommst.'],
    [1, 'Oh, das ist ja toll! Natürlich komme ich gern. Wann geht es los?'],
    [0, 'Um acht Uhr bei mir zu Hause. Nachdem wir gegessen haben, gehen wir vielleicht noch tanzen.'],
    [1, 'Super. Soll ich etwas mitbringen?'],
    [0, 'Wenn du möchtest, kannst du einen Salat mitbringen. Jeder bringt etwas fürs Buffet mit.'],
    [1, 'Gern. Ich mache einen Linsensalat, so wie meine Mutter. Den habe ich immer gegessen, als ich klein war.'],
    [0, 'Lecker! Ach, und noch etwas: Bitte gratulier mir nicht vor Samstag. Das bringt in Deutschland Unglück.'],
    [1, 'Wirklich? Das wusste ich nicht. In Marokko ist das egal.'],
    [0, 'Ja, das ist ein alter Aberglaube. Man gratuliert erst an dem Tag, an dem man Geburtstag hat.'],
    [1, 'Gut, dass du das sagst. Wie feiert man denn sonst Geburtstag in Deutschland?'],
    [0, 'Oft gibt es Kuchen mit Kerzen. Wenn man Geburtstag hat, bringt man im Büro selbst Kuchen für die Kollegen mit.'],
    [1, 'Ach so! Als ich letztes Jahr Geburtstag hatte, haben meine Kollegen mir einen Kuchen gebacken. Ich habe mich sehr gefreut.'],
    [0, 'Dann hast du nette Kollegen! Und wie feiert ihr in Marokko?'],
    [1, 'Bei uns sind die religiösen Feste wichtiger, zum Beispiel das Zuckerfest nach dem Ramadan. Dann besucht man die ganze Familie.'],
    [0, 'Das klingt schön. Erzählst du mir am Samstag mehr davon?'],
    [1, 'Sehr gern. Bevor ich komme, schreibe ich dir noch eine Nachricht.'],
    [0, 'Prima. Ich freue mich auf dich!'],
    [1, 'Ich mich auch. Bis Samstag!']],
    qs: [["Why is Katja having a party?", "She's turning thirty|She's moving house|She got a new job", 0], ["What will Samir bring?", "A lentil salad|A cake|Drinks", 0],
      ["Why shouldn't Samir congratulate Katja before Saturday?", "It brings bad luck in Germany|It's rude|She doesn't like birthdays", 0], ["What did Samir's colleagues do last year?", "They baked him a cake|They forgot his birthday|They gave him flowers", 0]],
    qsDE: [["Warum macht Katja eine Party?", "Sie wird dreißig|Sie zieht um|Sie hat eine neue Stelle"], ["Was bringt Samir mit?", "Einen Linsensalat|Einen Kuchen|Getränke"],
      ["Warum soll Samir Katja nicht vor Samstag gratulieren?", "Das bringt in Deutschland Unglück|Das ist unhöflich|Sie mag keine Geburtstage"], ["Was haben Samirs Kollegen letztes Jahr gemacht?", "Sie haben ihm einen Kuchen gebacken|Sie haben seinen Geburtstag vergessen|Sie haben ihm Blumen geschenkt"]] },
  text: { id: 'weihnachten', title: 'Mein erstes Weihnachten in Deutschland', text: `Als ich vor drei Jahren nach Deutschland kam, wusste ich fast nichts über Weihnachten. In meinem Heimatland Indien feiern wir vor allem Diwali, das Lichterfest. Deshalb war ich sehr neugierig, als meine Nachbarin mich zu sich nach Hause einlud.
Schon im November veränderte sich die Stadt. Überall gab es Lichter, und auf dem Marktplatz öffnete der Weihnachtsmarkt. Dort tranken die Leute Glühwein und aßen gebrannte Mandeln. Meine Nachbarin erklärte mir, was ein Adventskranz ist: An jedem Sonntag im Dezember zündet man eine Kerze mehr an. Wenn alle vier Kerzen brennen, ist bald Weihnachten.
Am 24. Dezember, dem Heiligabend, war ich bei ihrer Familie. Bevor wir aßen, gingen alle zusammen in die Kirche. Danach gab es Kartoffelsalat mit Würstchen – ein ganz einfaches Essen. Ich war ein bisschen überrascht, weil ich ein großes Festessen erwartet hatte. Aber die Großmutter sagte: „Das gibt es bei uns immer, schon seit sechzig Jahren."
Nachdem wir gegessen hatten, sangen wir Lieder vor dem Weihnachtsbaum, und dann packten alle ihre Geschenke aus. Sogar für mich lag ein kleines Päckchen unter dem Baum: ein Paar warme Socken. Ich habe mich sehr darüber gefreut.
Heute feiere ich beide Feste: Diwali mit meinen indischen Freunden und Weihnachten mit meiner Nachbarin. Wenn ich an mein erstes Weihnachten denke, muss ich immer lächeln.`,
    easy: `Vor drei Jahren kam ich nach Deutschland. Ich wusste fast nichts über Weihnachten. In Indien feiern wir Diwali, das Lichterfest. Meine Nachbarin lud mich zu Weihnachten ein.
Im November gab es überall Lichter, und der Weihnachtsmarkt öffnete. Die Leute tranken Glühwein. Meine Nachbarin erklärte mir den Adventskranz: Jeden Sonntag im Dezember zündet man eine Kerze mehr an.
Am 24. Dezember war ich bei ihrer Familie. Zuerst gingen wir in die Kirche. Dann gab es Kartoffelsalat mit Würstchen. Das isst die Familie jedes Jahr.
Nach dem Essen sangen wir Lieder und packten die Geschenke aus. Ich bekam warme Socken. Ich habe mich sehr gefreut.
Heute feiere ich Diwali und Weihnachten.`,
    gloss: 'als ich … kam:when I came;fast nichts:almost nothing;heimatland:home country;indien:India;lichterfest:festival of lights;neugierig:curious;einlud:invited;veränderte sich:changed;überall:everywhere;lichter:lights;weihnachtsmarkt:Christmas market;glühwein:mulled wine;gebrannte mandeln:roasted almonds;adventskranz:Advent wreath;zündet … an:lights;kerze:candle;brennen:burn;heiligabend:Christmas Eve;kirche:church;kartoffelsalat:potato salad;würstchen:sausages;einfaches:simple;überrascht:surprised;festessen:feast;erwartet hatte:had expected;nachdem … hatten:after … had;sangen:sang;lieder:songs;weihnachtsbaum:Christmas tree;packten … aus:unwrapped;geschenke:presents;sogar:even;päckchen:small parcel;socken:socks;darüber:about it;lächeln:smile',
    qs: [["Which festival does the writer celebrate in India?", "Diwali|Christmas|Easter", 0], ["What is an Advent wreath?", "A wreath with four candles, one lit each Sunday|A Christmas tree|A special cake", 0],
      ["Why was the writer surprised at dinner?", "The food was very simple|There was no food|The food was very spicy", 0], ["What present did the writer get?", "Warm socks|A book|Chocolate", 0]],
    qsDE: [["Welches Fest feiert die Person in Indien?", "Diwali|Weihnachten|Ostern"], ["Was ist ein Adventskranz?", "Ein Kranz mit vier Kerzen, jeden Sonntag brennt eine mehr|Ein Weihnachtsbaum|Ein besonderer Kuchen"],
      ["Warum war die Person beim Essen überrascht?", "Das Essen war ganz einfach|Es gab kein Essen|Das Essen war sehr scharf"], ["Was hat die Person geschenkt bekommen?", "Warme Socken|Ein Buch|Schokolade"]] },
  words: `vorhaben|to plan, to have on|Hast du am Samstag schon etwas [vor]?|Have you got anything on on Saturday?
feiern|to celebrate|Ich werde dreißig und [feiere] eine Party.|I'm turning thirty and having a party.
sich freuen|to be glad, pleased|Ich würde [mich] sehr [freuen], wenn du kommst.|I'd be very happy if you came.
losgehen|to start|Wann geht es [los]?|When does it start?
nachdem|after (conjunction)|[Nachdem] wir gegessen haben, gehen wir vielleicht noch tanzen.|After we've eaten, we might go dancing.
tanzen|to dance|Nachdem wir gegessen haben, gehen wir vielleicht noch [tanzen].|After we've eaten, we might go dancing.
das Buffet|buffet|Jeder bringt etwas fürs [Buffet] mit.|Everyone brings something for the buffet.
als|when (once in the past)|Den habe ich immer gegessen, [als] ich klein war.|I always ate it when I was little.
gratulieren|to congratulate|Bitte [gratulier] mir nicht vor Samstag.|Please don't congratulate me before Saturday.
das Unglück|bad luck|Das bringt in Deutschland [Unglück].|That brings bad luck in Germany.
der Aberglaube|superstition|Ja, das ist ein alter [Aberglaube].|Yes, that's an old superstition.
Geburtstag haben|to have one's birthday|Man gratuliert erst an dem Tag, an dem man [Geburtstag hat].|You only congratulate on the day of the birthday.
die Kerze|candle|Oft gibt es Kuchen mit [Kerzen].|There's often cake with candles.
selbst|oneself|Wenn man Geburtstag hat, bringt man im Büro [selbst] Kuchen für die Kollegen mit.|When it's your birthday, you bring cake for your colleagues at the office yourself.
backen|to bake|haben meine Kollegen mir einen Kuchen [gebacken].|my colleagues baked me a cake.
religiös|religious|Bei uns sind die [religiösen] Feste wichtiger|For us the religious festivals are more important
das Fest|festival, celebration|Bei uns sind die religiösen [Feste] wichtiger|For us the religious festivals are more important
besuchen|to visit|Dann [besucht] man die ganze Familie.|Then you visit the whole family.
bevor|before (conjunction)|[Bevor] ich komme, schreibe ich dir noch eine Nachricht.|Before I come, I'll send you a message.
sich freuen auf|to look forward to|Ich [freue mich auf] dich!|I'm looking forward to seeing you!
neugierig|curious|Deshalb war ich sehr [neugierig], als meine Nachbarin mich zu sich nach Hause einlud.|So I was very curious when my neighbour invited me to her home.
einladen|to invite|als meine Nachbarin mich zu sich nach Hause [einlud].|when my neighbour invited me to her home.
überall|everywhere|[Überall] gab es Lichter, und auf dem Marktplatz öffnete der Weihnachtsmarkt.|There were lights everywhere, and the Christmas market opened on the market square.
erklären|to explain|Meine Nachbarin [erklärte] mir, was ein Adventskranz ist|My neighbour explained to me what an Advent wreath is
anzünden|to light|An jedem Sonntag im Dezember [zündet] man eine Kerze mehr [an].|On every Sunday in December you light one more candle.
die Kirche|church|Bevor wir aßen, gingen alle zusammen in die [Kirche].|Before we ate, everyone went to church together.
einfach|simple; simply|Danach gab es Kartoffelsalat mit Würstchen – ein ganz [einfaches] Essen.|Then there was potato salad with sausages – a very simple meal.
überrascht|surprised|Ich war ein bisschen [überrascht], weil ich ein großes Festessen erwartet hatte.|I was a bit surprised because I had expected a big feast.
erwarten|to expect|weil ich ein großes Festessen [erwartet] hatte.|because I had expected a big feast.
das Lied|song|Nachdem wir gegessen hatten, sangen wir [Lieder] vor dem Weihnachtsbaum|After we had eaten, we sang songs in front of the Christmas tree
auspacken|to unwrap, to unpack|und dann [packten] alle ihre Geschenke [aus].|and then everyone unwrapped their presents.
das Geschenk|present|und dann packten alle ihre [Geschenke] aus.|and then everyone unwrapped their presents.
sich freuen über|to be pleased about|Ich habe [mich] sehr [darüber gefreut].|I was very pleased about it.
lächeln|to smile|Wenn ich an mein erstes Weihnachten denke, muss ich immer [lächeln].|When I think of my first Christmas, I always have to smile.`,
  grammar: [
    { id: 'alswenn', short: 'als, wenn, wann', ecat: 'Word order', title: 'Als ich klein war … Wenn man Geburtstag hat …: als, wenn or wann?', goal: 'Choose als (once in the past), wenn (every time / in the present or future) or wann (question).',
      target: 'als wenn wann immer wenn',
      body: `<h3>1 · Three words for "when"</h3>
<table><tr><th>word</th><th>use</th><th>example</th></tr>
<tr><td><b>als</b></td><td>one event or period in the past</td><td><b>Als</b> ich klein war, habe ich oft Linsensalat gegessen.</td></tr>
<tr><td><b>wenn</b></td><td>every time (past or present) · present / future</td><td><b>Wenn</b> man Geburtstag hat, bringt man Kuchen mit. (Immer) <b>wenn</b> ich an Weihnachten denke, lächle ich.</td></tr>
<tr><td><b>wann</b></td><td>question (also indirect)</td><td><b>Wann</b> geht es los? Weißt du, <b>wann</b> die Party beginnt?</td></tr></table>
<h3>2 · All three send the verb to the end</h3>
<p><i>…, als ich klein <b>war</b>. …, wenn du <b>kommst</b>. Weißt du, wann es <b>losgeht</b>?</i> (but in a direct question: <i>Wann <b>geht</b> es los?</i>)</p>
<h3>3 · Quick test</h3>
<p>Past + once → <b>als</b>. Repeated, or now/future → <b>wenn</b>. Asking for a time → <b>wann</b>.</p>`,
      ex: [
        ['f', '___ ich klein war, habe ich oft Linsensalat gegessen.', 'Als', 'Once, past → als.'],
        ['f', '___ man Geburtstag hat, bringt man Kuchen mit.', 'Wenn', 'Every time → wenn.'],
        ['f', '___ geht es los?', 'Wann', 'Question → wann.'],
        ['f', '___ ich nach Deutschland kam, wusste ich nichts über Weihnachten.', 'Als', 'One event in the past.'],
        ['f', 'Immer ___ ich an mein erstes Weihnachten denke, lächle ich.', 'wenn', 'Every time → wenn.'],
        ['f', 'Weißt du, ___ die Party beginnt?', 'wann', 'Indirect question → wann.'],
        ['f', 'Ich würde mich freuen, ___ du kommst.', 'wenn', 'Condition/future → wenn.'],
        ['m', 'Last year, … I had my birthday, my colleagues baked a cake.', 'als|wenn|wann', 0, 'Once in the past.'],
        ['m', 'As a child: … es schneite, bauten wir einen Schneemann. (every time)', 'Wenn|Als|Wann', 0, 'Repeated in the past → wenn.'],
        ['m', 'Ich weiß nicht, … Ostern dieses Jahr ist.', 'wann|wenn|als', 0, 'Indirect question.'],
        ['o', 'als|ich|nach Deutschland|kam', 'als ich nach Deutschland kam', 'Verb last.'],
        ['t', 'When I was little, I loved Christmas.', 'Als ich klein war, habe ich Weihnachten geliebt|Als ich klein war, liebte ich Weihnachten', 'als.']],
      extra: [
        ['f', '___ hast du Geburtstag?', 'Wann', 'Question.'],
        ['f', '___ wir 2019 in Marokko waren, war es sehr heiß.', 'Als', 'Once, past.'],
        ['f', '___ es Weihnachten wird, backt meine Oma Plätzchen. (every year)', 'Wenn', 'Every time.'],
        ['f', 'Ruf mich an, ___ du da bist.', 'wenn', 'Future → wenn.'],
        ['f', 'Ich war sehr überrascht, ___ ich das Geschenk sah.', 'als', 'Once, past.'],
        ['f', 'Kannst du mir sagen, ___ das Zuckerfest ist?', 'wann', 'Indirect question.'],
        ['m', '… meine Tochter geboren wurde, war ich 28.', 'Als|Wenn|Wann', 0, 'Once, past.'],
        ['m', '… ich Zeit habe, besuche ich meine Familie.', 'Wenn|Als|Wann', 0, 'Present → wenn.'],
        ['m', 'Which is right?', 'Als ich jung war, habe ich viel getanzt.|Wenn ich jung war, habe ich viel getanzt.|Als ich jung war, ich habe viel getanzt.', 0, 'als + verb, verb.'],
        ['o', 'wenn|alle vier Kerzen|brennen|ist|bald Weihnachten', 'Wenn alle vier Kerzen brennen, ist bald Weihnachten', 'verb, verb.'],
        ['o', 'weißt du|wann|der Weihnachtsmarkt|öffnet', 'Weißt du, wann der Weihnachtsmarkt öffnet', 'Indirect: verb last.'],
        ['t', 'When it\'s your birthday, you bring cake.', 'Wenn man Geburtstag hat, bringt man Kuchen mit|Wenn du Geburtstag hast, bringst du Kuchen mit', 'wenn.'],
        ['t', 'When does the party start?', 'Wann beginnt die Party|Wann fängt die Party an|Wann geht die Party los', 'wann.'],
        ['t', 'When I came to Germany, I was 25.', 'Als ich nach Deutschland kam, war ich 25|Als ich nach Deutschland gekommen bin, war ich 25', 'als.']],
      trans: [['When I was little, I always ate it.', 'Als ich klein war, habe ich ihn immer gegessen|Als ich klein war, habe ich das immer gegessen|Als ich klein war, aß ich ihn immer'], ['I\'d be happy if you came. (informal)', 'Ich würde mich freuen, wenn du kommst'], ['When does it start?', 'Wann geht es los|Wann fängt es an|Wann beginnt es'],
        ['When I came to Germany, I knew nothing about Christmas.', 'Als ich nach Deutschland kam, wusste ich nichts über Weihnachten'], ['Whenever I think of it, I smile.', 'Immer wenn ich daran denke, lächle ich|Wenn ich daran denke, lächle ich|Immer wenn ich daran denke, muss ich lächeln'], ['Do you know when the market opens? (informal)', 'Weißt du, wann der Markt öffnet|Weißt du, wann der Markt aufmacht']] },
    { id: 'bevornach', short: 'bevor, nachdem', ecat: 'Word order', title: 'Bevor wir aßen … Nachdem wir gegessen hatten …: bevor and nachdem', goal: 'Put events in order with bevor (before) and nachdem (after), and with vor / nach + noun.',
      target: 'bevor nachdem vor dem nach dem gegessen hatten gegessen haben',
      body: `<h3>1 · bevor = before, nachdem = after (clauses: verb at the end)</h3>
<p><i><b>Bevor</b> ich <b>komme</b>, schreibe ich dir eine Nachricht.</i><br><i><b>Nachdem</b> wir gegessen <b>haben</b>, gehen wir tanzen.</i></p>
<h3>2 · nachdem: the first action is "one step further back"</h3>
<table><tr><th>main clause</th><th>nachdem-clause</th><th>example</th></tr>
<tr><td>Präsens</td><td>Perfekt</td><td>Nachdem wir gegessen <b>haben</b>, gehen wir tanzen.</td></tr>
<tr><td>Präteritum / Perfekt</td><td>Plusquamperfekt (hatte / war + Partizip)</td><td>Nachdem wir gegessen <b>hatten</b>, sangen wir Lieder.</td></tr></table>
<p>Plusquamperfekt = <b>hatte / war</b> + participle: <i>ich hatte gegessen, sie war gekommen</i> (more in Unit 34).</p>
<h3>3 · Shorter with a noun: vor / nach + Dativ</h3>
<p><i><b>Vor dem</b> Essen gingen wir in die Kirche. <b>Nach dem</b> Essen sangen wir.</i> – <i>vor</i> and <i>nach</i> are prepositions, <i>bevor</i> and <i>nachdem</i> start a clause.</p>`,
      ex: [
        ['f', '___ ich komme, schreibe ich dir eine Nachricht. (before)', 'Bevor', 'bevor + clause.'],
        ['f', '___ wir gegessen haben, gehen wir tanzen. (after)', 'Nachdem', 'nachdem + clause.'],
        ['f', 'Nachdem wir gegessen ___, sangen wir Lieder. (haben, past)', 'hatten', 'Plusquamperfekt.'],
        ['f', 'Bevor wir ___, gingen alle in die Kirche. (essen, Präteritum)', 'aßen', 'Verb at the end.'],
        ['f', '___ dem Essen gingen wir in die Kirche. (before)', 'Vor', 'Preposition + noun.'],
        ['f', '___ dem Essen packten wir die Geschenke aus. (after)', 'Nach', 'Preposition + noun.'],
        ['f', 'Nachdem sie angekommen ___, tranken wir Kaffee. (sein, past)', 'war', 'ankommen → war angekommen.'],
        ['m', '… dem Fest räumen wir auf.', 'Nach|Nachdem|Bevor', 0, 'Noun → nach.'],
        ['m', '… du gehst, mach bitte das Licht aus.', 'Bevor|Vor|Nach', 0, 'Clause → bevor.'],
        ['m', 'Nachdem ich die Kerzen angezündet …, kamen die Gäste.', 'hatte|habe|hat', 0, 'Past → hatte.'],
        ['o', 'bevor|wir|feiern|müssen|wir|einkaufen', 'Bevor wir feiern, müssen wir einkaufen', 'verb, verb.'],
        ['t', 'Before I come, I\'ll write to you. (informal)', 'Bevor ich komme, schreibe ich dir', 'Bevor …, verb.']],
      extra: [
        ['f', 'Wasch dir die Hände, ___ du isst. (before)', 'bevor', 'bevor.'],
        ['f', '___ der Party war die Wohnung chaotisch. (after)', 'Nach', 'nach + Dat.'],
        ['f', 'Nachdem er das Geschenk ___ hatte, lachte er. (auspacken)', 'ausgepackt', 'Participle.'],
        ['f', '___ Weihnachten kaufen alle Geschenke. (before)', 'Vor', 'vor + noun.'],
        ['f', 'Nachdem die Gäste gegangen ___, schliefen wir sofort ein. (sein, past)', 'waren', 'gehen → waren gegangen.'],
        ['f', 'Bevor das Zuckerfest ___, fasten viele Muslime einen Monat. (beginnen)', 'beginnt', 'Verb at the end.'],
        ['m', 'After the meal:', 'nach dem Essen|nachdem dem Essen|nach das Essen', 0, 'nach + Dat.'],
        ['m', 'Nachdem wir gegessen haben, …', 'gehen wir tanzen.|wir gehen tanzen.|tanzen gehen wir wir.', 0, 'verb, verb.'],
        ['m', 'Which is right?', 'Bevor ich schlafe, lese ich.|Vor ich schlafe, lese ich.|Bevor ich schlafe, ich lese.', 0, 'bevor + clause; verb, verb.'],
        ['o', 'nachdem|wir|gesungen hatten|packten|wir|die Geschenke aus', 'Nachdem wir gesungen hatten, packten wir die Geschenke aus', 'verb, verb.'],
        ['o', 'vor dem Essen|gingen|wir|in die Kirche', 'Vor dem Essen gingen wir in die Kirche', 'Verb second.'],
        ['t', 'After the meal we sang songs.', 'Nach dem Essen sangen wir Lieder|Nach dem Essen haben wir Lieder gesungen', 'nach dem Essen.'],
        ['t', 'After we have eaten, we\'ll go dancing.', 'Nachdem wir gegessen haben, gehen wir tanzen', 'nachdem + Perfekt.'],
        ['t', 'Before Christmas everyone is stressed.', 'Vor Weihnachten sind alle gestresst|Vor Weihnachten haben alle Stress', 'vor + noun.']],
      trans: [['After we\'ve eaten, we\'ll go dancing.', 'Nachdem wir gegessen haben, gehen wir tanzen'], ['Before I come, I\'ll write you a message. (informal)', 'Bevor ich komme, schreibe ich dir eine Nachricht'], ['Before we ate, we went to church.', 'Bevor wir aßen, gingen wir in die Kirche|Bevor wir gegessen haben, sind wir in die Kirche gegangen'],
        ['After we had eaten, we sang songs.', 'Nachdem wir gegessen hatten, sangen wir Lieder'], ['After the meal we unwrapped the presents.', 'Nach dem Essen packten wir die Geschenke aus|Nach dem Essen haben wir die Geschenke ausgepackt'], ['Before Christmas we buy presents.', 'Vor Weihnachten kaufen wir Geschenke']] },
    { id: 'freuen', short: 'sich freuen auf / über', ecat: 'Cases', title: 'Ich freue mich auf dich – ich habe mich darüber gefreut: reflexive verbs with prepositions', goal: 'Use sich freuen auf / über, sich erinnern an, sich bedanken für, sich interessieren für, sich ärgern über.',
      target: 'freue mich auf freue mich über erinnere mich an bedanke mich für interessiere mich für ärgere mich über',
      body: `<h3>1 · Verb + reflexive pronoun + preposition</h3>
<table><tr><th>verb</th><th>meaning</th><th>example</th></tr>
<tr><td>sich freuen <b>auf</b> + Akk.</td><td>look forward to (future)</td><td>Ich freue mich <b>auf</b> die Party.</td></tr>
<tr><td>sich freuen <b>über</b> + Akk.</td><td>be pleased about (now / past)</td><td>Ich habe mich <b>über</b> die Socken gefreut.</td></tr>
<tr><td>sich erinnern <b>an</b> + Akk.</td><td>remember</td><td>Ich erinnere mich gern <b>an</b> mein erstes Weihnachten.</td></tr>
<tr><td>sich bedanken <b>für</b> + Akk.</td><td>say thank you for</td><td>Ich bedanke mich <b>für</b> die Einladung.</td></tr>
<tr><td>sich interessieren <b>für</b> + Akk.</td><td>be interested in</td><td>Sie interessiert sich <b>für</b> andere Kulturen.</td></tr>
<tr><td>sich ärgern <b>über</b> + Akk.</td><td>be annoyed about</td><td>Er ärgert sich <b>über</b> den Lärm.</td></tr></table>
<h3>2 · freuen auf or über?</h3>
<p>Future → <b>auf</b>: <i>Ich freue mich auf Samstag.</i> Now / already happened → <b>über</b>: <i>Ich freue mich über dein Geschenk.</i></p>
<h3>3 · With da(r)- and wo(r)- (Unit 18)</h3>
<p><i>Ich habe mich sehr <b>darüber</b> gefreut. <b>Worauf</b> freust du dich? Ich freue mich <b>darauf</b>, dich zu sehen.</i></p>`,
      ex: [
        ['f', 'Ich freue mich ___ dich! (future)', 'auf', 'Looking forward → auf.'],
        ['f', 'Ich habe mich sehr ___ die Socken gefreut.', 'über', 'Already happened → über.'],
        ['f', 'Ich erinnere ___ gern an mein erstes Weihnachten.', 'mich', 'Reflexive: mich.'],
        ['f', 'Wir bedanken uns ___ die Einladung.', 'für', 'sich bedanken für.'],
        ['f', 'Sie interessiert sich ___ andere Kulturen.', 'für', 'sich interessieren für.'],
        ['f', 'Er ärgert ___ über den Lärm.', 'sich', 'er → sich.'],
        ['f', 'Ich habe mich sehr ___ gefreut. (about it)', 'darüber', 'da + r + über.'],
        ['m', 'Freust du dich … die Ferien?', 'auf|über|an', 0, 'Future → auf.'],
        ['m', 'Erinnerst du dich … unseren Urlaub?', 'an|auf|für', 0, 'sich erinnern an.'],
        ['m', '… freust du dich am meisten?', 'Worauf|Wofür|Woran', 0, 'freuen auf → worauf.'],
        ['o', 'wir|freuen uns|auf|das Fest', 'Wir freuen uns auf das Fest', 'freuen auf.'],
        ['t', 'Thank you for the invitation. (formal, bedanken)', 'Ich bedanke mich für die Einladung|Vielen Dank für die Einladung', 'sich bedanken für.']],
      extra: [
        ['f', 'Freut ihr ___ auf Weihnachten?', 'euch', 'ihr → euch.'],
        ['f', 'Die Kinder freuen sich ___ den Schnee. (it\'s here now)', 'über', 'Now → über.'],
        ['f', 'Ich kann ___ nicht an seinen Namen erinnern.', 'mich', 'Reflexive.'],
        ['f', 'Wir interessieren uns sehr ___ das Zuckerfest.', 'für', 'interessieren für.'],
        ['f', '___ ärgerst du dich? (about what)', 'Worüber', 'wo + r + über.'],
        ['f', 'Ich freue mich ___, dich zu sehen. (to it)', 'darauf', 'da + r + auf.'],
        ['m', 'Ich habe mich … dein Geschenk gefreut.', 'über|auf|an', 0, 'Past → über.'],
        ['m', 'She remembers her childhood.', 'Sie erinnert sich an ihre Kindheit.|Sie erinnert an ihre Kindheit sich.|Sie erinnert sich ihre Kindheit.', 0, 'sich erinnern an.'],
        ['m', 'He is annoyed about the fireworks.', 'Er ärgert sich über das Feuerwerk.|Er ärgert über das Feuerwerk.|Er ärgert sich auf das Feuerwerk.', 0, 'sich ärgern über.'],
        ['o', 'ich|erinnere mich|gern|an|meine Oma', 'Ich erinnere mich gern an meine Oma', 'sich erinnern an.'],
        ['o', 'sie|hat sich|über die Blumen|gefreut', 'Sie hat sich über die Blumen gefreut', 'Perfekt with haben.'],
        ['t', 'I\'m looking forward to the party.', 'Ich freue mich auf die Party', 'freuen auf.'],
        ['t', 'I was very pleased about it.', 'Ich habe mich sehr darüber gefreut|Ich freute mich sehr darüber', 'darüber.'],
        ['t', 'Do you remember me? (informal)', 'Erinnerst du dich an mich', 'sich erinnern an.']],
      trans: [['I\'m looking forward to seeing you! (informal)', 'Ich freue mich auf dich|Ich freue mich, dich zu sehen|Ich freue mich darauf, dich zu sehen'], ['I was very pleased about the socks.', 'Ich habe mich sehr über die Socken gefreut|Ich freute mich sehr über die Socken'], ['I like to remember my first Christmas.', 'Ich erinnere mich gern an mein erstes Weihnachten'],
        ['We thank you for the invitation.', 'Wir bedanken uns für die Einladung'], ['She is interested in other cultures.', 'Sie interessiert sich für andere Kulturen'], ['What are you looking forward to? (informal)', 'Worauf freust du dich']] }
  ],
  roleplay: { title: 'Explaining a festival from your culture', role: 'You are Frau Schneider, a curious and friendly retired teacher who lives next door to the learner. You are having coffee together. Ask about an important festival in the learner\'s country or family: when it is, how they celebrate, what they eat, what they did as a child (als ich klein war …). Tell them a little about how you celebrate Christmas or Easter. At the end, invite them to your Advent coffee afternoon. Use Sie.', start: 'Schön, dass Sie Zeit für einen Kaffee haben! Sagen Sie mal, welche Feste feiert man eigentlich in Ihrem Land?' },
  writing: { title: 'Answering an invitation', prompt: 'Ihre Kollegin Katja hat Sie zu ihrer Geburtstagsparty am Samstag um 20 Uhr eingeladen. Leider können Sie nicht kommen. Schreiben Sie ihr eine Nachricht (50–70 Wörter): Bedanken Sie sich für die Einladung. Sagen Sie, warum Sie nicht kommen können. Machen Sie einen Vorschlag für ein anderes Treffen.',
    model: 'Liebe Katja,\nvielen Dank für deine Einladung! Ich habe mich sehr darüber gefreut. Leider kann ich am Samstag nicht kommen, weil meine Schwester an diesem Wochenende heiratet. Das ist wirklich schade! Wie wäre es, wenn wir nächste Woche zusammen essen gehen? Dann bringe ich dir auch dein Geschenk mit. Ich wünsche dir eine tolle Party!\nViele Grüße\nSamir',
    rubric: [['I thanked her for the invitation (sich bedanken / sich freuen über).', 'I gave a reason (weil …).', 'I suggested another meeting.', 'I wished her a nice party.', 'Friendly tone: Liebe … / Viele Grüße.'], 'Mention something you remember about her (Ich erinnere mich an …).'] },
  transfer: { title: 'At a neighbour\'s Christmas dinner', who: 'Herr Fischer, your neighbour\'s father',
    sit: 'Your neighbour has invited you to her family\'s Christmas Eve dinner. Her father sits next to you and wants to know more about you and your traditions.',
    goals: ['Thank the family and give your present', 'Talk about a festival from your country (als ich klein war …)', 'React when he offers food you don\'t eat'],
    open: 'Frohe Weihnachten! Schön, dass Sie da sind. Meine Tochter hat schon viel von Ihnen erzählt.',
    twist: 'Möchten Sie noch ein Würstchen? Das ist Schweinefleisch vom Metzger um die Ecke, ganz frisch!',
    m1: 'Frohe Weihnachten! Vielen Dank für die Einladung. Ich habe mich sehr darüber gefreut. Das ist ein kleines Geschenk für Sie.',
    m2: 'Das ist sehr nett, aber ich esse kein Schweinefleisch. Ich nehme gern noch etwas Kartoffelsalat, der ist wirklich lecker!',
    conv: [[0, 'Frohe Weihnachten! Schön, dass Sie da sind.', 'Merry Christmas! Nice that you\'re here.'],
      [1, 'Frohe Weihnachten! Vielen Dank für die Einladung. Das ist ein kleines Geschenk für Sie.', 'Merry Christmas! Thank you for the invitation. This is a small present for you.'],
      [0, 'Oh, das wäre doch nicht nötig gewesen! Danke schön.', 'Oh, you shouldn\'t have! Thank you.'],
      [1, 'Ich freue mich sehr, dass ich hier sein darf.', 'I\'m very happy that I can be here.'],
      [0, 'Feiern Sie in Ihrem Land auch Weihnachten?', 'Do you celebrate Christmas in your country too?'],
      [1, 'Nein, bei uns ist das Zuckerfest am wichtigsten.', 'No, for us the Sugar Feast is the most important.'],
      [0, 'Interessant! Wie feiert man das?', 'Interesting! How do you celebrate it?'],
      [1, 'Als ich klein war, haben wir am Morgen neue Kleider angezogen und die ganze Familie besucht.', 'When I was little, we put on new clothes in the morning and visited the whole family.'],
      [0, 'Und gibt es auch Geschenke?', 'And are there presents too?'],
      [1, 'Ja, die Kinder bekommen Geld oder Süßigkeiten. Nachdem wir gegessen hatten, haben wir draußen gespielt.', 'Yes, the children get money or sweets. After we had eaten, we played outside.'],
      [0, 'Schön! Möchten Sie noch ein Würstchen? Das ist Schweinefleisch vom Metzger.', 'Lovely! Would you like another sausage? It\'s pork from the butcher.'],
      [1, 'Das ist sehr nett, aber ich esse kein Schweinefleisch. Ich nehme gern noch Kartoffelsalat.', 'That\'s very kind, but I don\'t eat pork. I\'d love some more potato salad.'],
      [0, 'Natürlich, bitte schön! Den macht meine Frau seit vierzig Jahren.', 'Of course, here you are! My wife has been making it for forty years.'],
      [1, 'Er schmeckt wirklich wunderbar. Erinnern Sie sich an Ihr erstes Weihnachten mit Ihrer Frau?', 'It tastes really wonderful. Do you remember your first Christmas with your wife?'],
      [0, 'Oh ja, sehr gut! Das war 1985, und da ist der Weihnachtsbaum umgefallen …', 'Oh yes, very well! That was in 1985, and the Christmas tree fell over …']] },
  talk: {
    quick: [
      ['Welches Fest feiern Sie am liebsten?', 'Which festival do you like celebrating best?', 'Am liebsten feiere ich Neujahr, weil die ganze Familie zusammenkommt.'],
      ['Was haben Sie an Ihrem letzten Geburtstag gemacht?', 'What did you do on your last birthday?', 'Als ich Geburtstag hatte, bin ich mit Freunden essen gegangen.'],
      ['Worauf freuen Sie sich in diesem Jahr?', 'What are you looking forward to this year?', 'Ich freue mich auf den Sommer, weil wir in mein Heimatland fliegen.']],
    twist: { say: 'Ach, übrigens: Die Party ist doch nicht bei mir, sondern im Restaurant „Linde". Ich habe einen Tisch reserviert.', en: 'Oh, by the way: the party isn\'t at my place after all, but at the restaurant "Linde". I\'ve booked a table.', opts: [
      ['Ah, gut zu wissen! Soll ich dann trotzdem einen Salat mitbringen?', true, 'You react and check the plan.'],
      ['Okay, wo ist das Restaurant genau? Ich kenne es nicht.', true, 'You react and ask for the address.'],
      ['Super, dann komme ich um acht zu dir nach Hause.', false, 'Listen again: the party is at a restaurant.']] },
    talk: { who: 'Katja, your colleague', start: 'a', nodes: {
      a: ['Hallo! Hast du am Samstag Zeit?', 'Hi! Are you free on Saturday?', 'Ja, ich habe noch nichts vor. Warum?',
        [[['ja', 'zeit', 'nichts vor', 'warum'], 'Ich feiere meinen Geburtstag. Ich würde mich freuen, wenn du kommst!', 'I\'m celebrating my birthday. I\'d be happy if you came!', 'b'],
         [['nein', 'leider', 'arbeiten', 'keine zeit'], 'Schade! Ich feiere nämlich meinen Geburtstag.', 'What a pity! I\'m celebrating my birthday, you see.', 'c']], 0],
      b: ['Kommst du?', 'Are you coming?', 'Ja, sehr gern! Soll ich etwas mitbringen?',
        [[['ja', 'gern', 'komme', 'mitbringen', 'toll'], 'Vielleicht einen Salat fürs Buffet?', 'Maybe a salad for the buffet?', 'd']], 0],
      c: ['Vielleicht ein anderes Mal?', 'Maybe another time?', 'Ja, wie wäre es nächste Woche?',
        [[['ja', 'woche', 'gern', 'wäre', 'treffen'], 'Gute Idee! Dann gehen wir zusammen essen.', 'Good idea! Then we\'ll go out for a meal together.', 'z']], 0],
      d: ['Was bringst du mit?', 'What will you bring?', 'Ich mache einen Linsensalat.',
        [[['salat', 'kuchen', 'mache', 'bringe', 'nachtisch'], 'Lecker! Ich freue mich auf dich.', 'Delicious! I\'m looking forward to seeing you.', 'z']], 0],
      z: ['Bis bald!', 'See you soon!'] } },
    chunks: [['Hast du am … schon etwas vor?', 'Have you got anything on on …?', 'inviting'], ['Ich würde mich freuen, wenn …', 'I\'d be happy if …', 'inviting'], ['Vielen Dank für die Einladung!', 'Thank you for the invitation!', 'accepting'], ['Leider kann ich nicht, weil …', 'Unfortunately I can\'t because …', 'declining'], ['Als ich klein war, …', 'When I was little, …', 'telling about the past'], ['Herzlichen Glückwunsch!', 'Congratulations! / Happy birthday!', 'congratulating']]
  },
  task: ['speak', 'I can describe a festival and how I celebrated it as a child.', 'In your German course, everyone presents a festival from their culture. Talk for 45–60 seconds.', ['When the festival is and what it is about', 'How you celebrated it as a child (als ich klein war …, bevor / nachdem …)', 'How you celebrate it now in Germany'], 'Ich möchte euch das Zuckerfest vorstellen. Es ist am Ende des Ramadan. Als ich klein war, sind wir früh aufgestanden und haben neue Kleider angezogen. Bevor wir gegessen haben, sind die Männer in die Moschee gegangen. Nachdem wir gegessen hatten, haben wir die ganze Familie besucht, und die Kinder haben Geld bekommen. Heute in Deutschland feiere ich mit Freunden. Wir kochen zusammen, und ich freue mich jedes Jahr darauf.'],
  gloss: { katja: '(name)', samir: '(name)', 'ich werde dreißig': 'I\'m turning thirty', party: 'party', toll: 'great', 'bei mir zu hause': 'at my place', salat: 'salad', linsensalat: 'lentil salad', 'so wie': 'just like', lecker: 'delicious', wirklich: 'really', marokko: 'Morocco', egal: 'doesn\'t matter', 'gut, dass du das sagst': 'good that you say that', sonst: 'otherwise, usually', büro: 'office', 'ach so': 'oh, I see', zuckerfest: 'Sugar Feast (Eid al-Fitr)', ramadan: 'Ramadan', 'das klingt schön': 'that sounds lovely', davon: 'about it', nachricht: 'message', prima: 'great' },
  dictation: [['Ich würde mich sehr freuen, wenn du kommst.', 'I\'d be very happy if you came.'], ['Als ich klein war, habe ich immer Linsensalat gegessen.', 'When I was little, I always ate lentil salad.'], ['Nachdem wir gegessen hatten, sangen wir Lieder.', 'After we had eaten, we sang songs.'], ['Ich habe mich sehr über die Socken gefreut.', 'I was very pleased about the socks.']]
});

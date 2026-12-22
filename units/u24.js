/* Unit 24 · Medien und Kommunikation (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u24', level: 'A2', title: 'Medien und Kommunikation', en: 'Media and communication', boss: '📱',
  goal: 'Talk about how you use media, give your opinion, describe people and things with relative clauses (der Film, den ich gesehen habe), talk about the future with werden, and use seitdem.',
  culture: "Every household in Germany must pay the broadcasting fee (Rundfunkbeitrag, about 18 euros a month) – even without a TV – which funds public channels like ARD, ZDF and Deutschlandfunk. If you get certain benefits you can apply to be exempted. Germans are careful about data protection (Datenschutz): you should ask before taking photos of people or posting them online, and many people prefer email or Signal to WhatsApp groups for work. For learners, public broadcasters offer free news in easy German, such as the 'nachrichtenleicht' service and the slow news of Deutsche Welle. Many towns also have a free library card that includes e-books, newspapers and streaming.",
  dialogue: { id: 'medien', title: 'Talking about media habits', who: ['Lena', 'Tarek'], lines: [
    [0, 'Tarek, du hast doch immer dein Handy in der Hand. Wie viele Stunden bist du eigentlich am Tag online?'],
    [1, 'Ehrlich gesagt weiß ich das nicht genau. Vielleicht vier oder fünf Stunden?'],
    [0, 'So viel? Was machst du denn die ganze Zeit?'],
    [1, 'Ich schreibe mit meiner Familie, die in Syrien wohnt. Und ich höre Podcasts auf Deutsch. Seitdem ich das mache, verstehe ich viel mehr.'],
    [0, 'Das ist ja eine gute Idee. Welche Podcasts hörst du denn?'],
    [1, 'Am liebsten einen Podcast, der jeden Tag die Nachrichten in einfachem Deutsch erklärt. Die Sprecherin, die ihn macht, spricht sehr langsam und deutlich.'],
    [0, 'Den kenne ich, glaube ich. Und was ist mit Fernsehen?'],
    [1, 'Fernsehen schaue ich fast nie. Ich streame lieber Serien. Gerade schaue ich eine deutsche Krimiserie, die in Hamburg spielt.'],
    [0, 'Mit Untertiteln?'],
    [1, 'Ja, mit deutschen Untertiteln. Am Anfang war es schwer, aber jetzt geht es schon besser.'],
    [0, 'Ich finde, viele Leute verbringen zu viel Zeit am Handy. Meine Kinder zum Beispiel schauen ständig Videos.'],
    [1, 'Da hast du recht. Aber das Handy ist für mich auch ein wichtiges Werkzeug. Ohne Handy hätte ich keinen Kontakt zu meiner Familie.'],
    [0, 'Das stimmt natürlich. Und liest du auch Zeitung?'],
    [1, 'Nur online. Die Zeitung, die mein Nachbar abonniert hat, gibt er mir manchmal am Wochenende.'],
    [0, 'Ich lese abends lieber ein Buch. Seitdem ich das Handy nach acht Uhr ausschalte, schlafe ich viel besser.'],
    [1, 'Das sollte ich vielleicht auch mal probieren.'],
    [0, 'Nächsten Monat werde ich eine Woche ganz ohne soziale Medien leben. Machst du mit?'],
    [1, 'Eine ganze Woche? Hm … ich werde es versuchen, aber nur, wenn ich meine Familie anrufen darf.'],
    [0, 'Klar, Telefonieren ist erlaubt! Wir werden sehen, wer es länger schafft.'],
    [1, 'Abgemacht! Aber ich glaube, du wirst gewinnen.']],
    qs: [["Why is Tarek online so much?", "He writes to his family and listens to podcasts|He plays games|He works online", 0], ["What does Tarek like about his favourite podcast?", "The speaker talks slowly and clearly|It is very funny|It is in Arabic", 0],
      ["Why does Lena sleep better now?", "She switches her phone off after eight|She reads the news|She goes to bed earlier", 0], ["What will Lena do next month?", "Live a week without social media|Buy a new phone|Start a podcast", 0]],
    qsDE: [["Warum ist Tarek so viel online?", "Er schreibt mit seiner Familie und hört Podcasts|Er spielt Spiele|Er arbeitet online"], ["Was gefällt Tarek an seinem Lieblingspodcast?", "Die Sprecherin spricht langsam und deutlich|Er ist sehr lustig|Er ist auf Arabisch"],
      ["Warum schläft Lena jetzt besser?", "Sie schaltet das Handy nach acht Uhr aus|Sie liest die Nachrichten|Sie geht früher ins Bett"], ["Was wird Lena nächsten Monat machen?", "Eine Woche ohne soziale Medien leben|Ein neues Handy kaufen|Einen Podcast machen"]] },
  text: { id: 'fakenews', title: 'Falsche Nachrichten erkennen', text: `Jeden Tag sehen wir im Internet Hunderte von Nachrichten, Fotos und Videos. Nicht alles, was wir lesen, ist wahr. Manche Meldungen sind falsch, weil jemand einen Fehler gemacht hat. Andere werden absichtlich verbreitet, um Menschen zu täuschen oder Angst zu machen. Man nennt sie „Fake News".
Wie kann man falsche Nachrichten erkennen? Experten geben ein paar einfache Tipps. Erstens: Schauen Sie, wer die Nachricht geschrieben hat. Eine Zeitung, die man kennt, ist meistens zuverlässiger als eine Webseite ohne Impressum. Zweitens: Lesen Sie nicht nur die Überschrift. Viele Überschriften sind übertrieben, damit möglichst viele Leute klicken.
Drittens: Suchen Sie die Information auch bei anderen Quellen. Wenn nur eine einzige Seite über ein wichtiges Ereignis berichtet, sollten Sie vorsichtig sein. Viertens: Prüfen Sie Fotos. Ein Bild, das scheinbar aktuell ist, kann in Wirklichkeit zehn Jahre alt sein.
Besonders oft werden falsche Nachrichten in Messenger-Gruppen weitergeleitet. Die Leute, die sie teilen, meinen es oft gut. Sie wollen ihre Freunde warnen. Trotzdem gilt: Erst prüfen, dann teilen!
Experten glauben, dass das Problem in Zukunft noch größer werden wird. Mit künstlicher Intelligenz kann man heute sehr leicht Bilder und Stimmen fälschen. Deshalb wird es immer wichtiger, kritisch zu bleiben.`,
    easy: `Im Internet sehen wir jeden Tag viele Nachrichten. Nicht alles ist wahr. Manche Nachrichten sind falsch. Man nennt sie „Fake News".
Wie erkennt man falsche Nachrichten? Erstens: Wer hat die Nachricht geschrieben? Eine bekannte Zeitung ist meistens besser als eine unbekannte Webseite. Zweitens: Lesen Sie nicht nur die Überschrift.
Drittens: Suchen Sie die Information auch auf anderen Seiten. Viertens: Prüfen Sie Fotos. Ein Foto kann alt sein.
Oft schicken Leute falsche Nachrichten in WhatsApp-Gruppen weiter. Sie wollen ihre Freunde warnen. Aber: Erst prüfen, dann teilen!
In Zukunft wird das Problem größer. Mit künstlicher Intelligenz kann man Bilder leicht fälschen.`,
    gloss: 'hunderte:hundreds;wahr:true;meldungen:reports;fehler:mistake;absichtlich:deliberately;verbreitet:spread;täuschen:deceive;angst machen:frighten;nennt:calls;erkennen:recognise;experten:experts;erstens:firstly;zuverlässiger:more reliable;impressum:legal notice (publisher info);überschrift:headline;übertrieben:exaggerated;möglichst viele:as many as possible;klicken:click;quellen:sources;einzige:single;ereignis:event;berichtet:reports;vorsichtig:careful;prüfen:check;scheinbar:apparently;aktuell:current;in wirklichkeit:in reality;weitergeleitet:forwarded;teilen:share;meinen es gut:mean well;warnen:warn;trotzdem gilt:still, the rule is;zukunft:future;künstlicher intelligenz:artificial intelligence;stimmen:voices;fälschen:fake;kritisch:critical',
    qs: [["Why are some fake news spread on purpose?", "To deceive people or make them afraid|Because of mistakes|To sell newspapers", 0], ["Why are many headlines exaggerated?", "So that as many people as possible click|Because journalists are tired|To save space", 0],
      ["What should you do if only one site reports an important event?", "Be careful|Share it quickly|Believe it", 0], ["Why will the problem get bigger?", "AI makes it easy to fake pictures and voices|People read less|There are fewer newspapers", 0]],
    qsDE: [["Warum werden manche Fake News absichtlich verbreitet?", "Um Menschen zu täuschen oder Angst zu machen|Wegen Fehlern|Um Zeitungen zu verkaufen"], ["Warum sind viele Überschriften übertrieben?", "Damit möglichst viele Leute klicken|Weil Journalisten müde sind|Um Platz zu sparen"],
      ["Was sollte man tun, wenn nur eine Seite über ein wichtiges Ereignis berichtet?", "Vorsichtig sein|Die Nachricht schnell teilen|Es glauben"], ["Warum wird das Problem größer?", "Mit KI kann man Bilder und Stimmen leicht fälschen|Die Leute lesen weniger|Es gibt weniger Zeitungen"]] },
  words: `online sein|to be online|Wie viele Stunden bist du eigentlich am Tag [online]?|How many hours a day are you actually online?
die Sprecherin|presenter (f)|Die [Sprecherin], die ihn macht, spricht sehr langsam und deutlich.|The presenter who makes it speaks very slowly and clearly.
der Podcast|podcast|Und ich höre [Podcasts] auf Deutsch.|And I listen to podcasts in German.
seitdem|since (then)|[Seitdem] ich das mache, verstehe ich viel mehr.|Since I've been doing that, I understand much more.
die Nachrichten|news|der jeden Tag die [Nachrichten] in einfachem Deutsch erklärt.|that explains the news in simple German every day.
deutlich|clearly|Die Sprecherin, die ihn macht, spricht sehr langsam und [deutlich].|The presenter who makes it speaks very slowly and clearly.
das Fernsehen|television|Und was ist mit [Fernsehen]?|And what about television?
streamen|to stream|Ich [streame] lieber Serien.|I prefer streaming series.
die Serie|series|Ich streame lieber [Serien].|I prefer streaming series.
spielen|to be set (story); to play|Gerade schaue ich eine deutsche Krimiserie, die in Hamburg [spielt].|At the moment I'm watching a German crime series that is set in Hamburg.
der Untertitel|subtitle|Ja, mit deutschen [Untertiteln].|Yes, with German subtitles.
am Anfang|at the beginning|[Am Anfang] war es schwer, aber jetzt geht es schon besser.|At the beginning it was hard, but now it's already going better.
verbringen|to spend (time)|Ich finde, viele Leute [verbringen] zu viel Zeit am Handy.|I think many people spend too much time on their phones.
ständig|constantly|Meine Kinder zum Beispiel schauen [ständig] Videos.|My children, for example, constantly watch videos.
das Werkzeug|tool|Aber das Handy ist für mich auch ein wichtiges [Werkzeug].|But the phone is also an important tool for me.
der Kontakt|contact|Ohne Handy hätte ich keinen [Kontakt] zu meiner Familie.|Without a phone I'd have no contact with my family.
abonnieren|to subscribe to|Die Zeitung, die mein Nachbar [abonniert] hat, gibt er mir manchmal am Wochenende.|My neighbour sometimes gives me the newspaper he subscribes to at the weekend.
ausschalten|to switch off|Seitdem ich das Handy nach acht Uhr [ausschalte], schlafe ich viel besser.|Since I switch my phone off after eight, I sleep much better.
probieren|to try|Das sollte ich vielleicht auch mal [probieren].|Maybe I should try that too.
werden|will (future)|Nächsten Monat [werde] ich eine Woche ganz ohne soziale Medien leben.|Next month I'm going to live a whole week without social media.
soziale Medien|social media|Nächsten Monat werde ich eine Woche ganz ohne [soziale Medien] leben.|Next month I'm going to live a whole week without social media.
erlaubt|allowed|Klar, Telefonieren ist [erlaubt]!|Sure, phoning is allowed!
schaffen|to manage|Wir werden sehen, wer es länger [schafft].|We'll see who manages it longer.
abgemacht|deal, agreed|[Abgemacht]!|Deal!
gewinnen|to win|Aber ich glaube, du wirst [gewinnen].|But I think you'll win.
wahr|true|Nicht alles, was wir lesen, ist [wahr].|Not everything we read is true.
der Fehler|mistake|Manche Meldungen sind falsch, weil jemand einen [Fehler] gemacht hat.|Some reports are wrong because someone made a mistake.
erkennen|to recognise, to spot|Wie kann man falsche Nachrichten [erkennen]?|How can you spot false news?
zuverlässig|reliable|Eine Zeitung, die man kennt, ist meistens [zuverlässiger] als eine Webseite ohne Impressum.|A newspaper you know is usually more reliable than a website without a legal notice.
die Überschrift|headline|Lesen Sie nicht nur die [Überschrift].|Don't just read the headline.
die Quelle|source|Suchen Sie die Information auch bei anderen [Quellen].|Look for the information in other sources too.
vorsichtig|careful|sollten Sie [vorsichtig] sein.|you should be careful.
prüfen|to check|[Prüfen] Sie Fotos.|Check photos.
teilen|to share|Die Leute, die sie [teilen], meinen es oft gut.|The people who share them often mean well.
die Zukunft|future|Experten glauben, dass das Problem in [Zukunft] noch größer werden wird.|Experts believe that the problem will become even bigger in the future.`,
  grammar: [
    { id: 'relativ', short: 'der Film, den …', ecat: 'Word order', title: 'Eine Serie, die in Hamburg spielt: relative clauses', goal: 'Describe people and things with relative clauses in the nominative and accusative (der, die, das, den).',
      target: 'der die das den die',
      wo: [['main clause', 'Ich:s schaue:v eine_Krimiserie.:o'], ['+ relative clause', 'Ich:s schaue:v eine_Krimiserie,:o die:q in_Hamburg:o spielt.:ve'], 'The relative pronoun opens the clause, the verb goes to the end.'],
      body: `<h3>1 · Joining two sentences</h3>
<p><i>Ich höre einen Podcast. <b>Der</b> Podcast erklärt die Nachrichten.</i> → <i>Ich höre einen Podcast, <b>der</b> die Nachrichten <b>erklärt</b>.</i></p>
<h3>2 · Gender from the noun, case from the clause</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th><th>plural</th></tr>
<tr><td>Nom. (subject in the clause)</td><td>der</td><td>das</td><td>die</td><td>die</td></tr>
<tr><td>Akk. (object in the clause)</td><td><b>den</b></td><td>das</td><td>die</td><td>die</td></tr></table>
<p>Only the masculine accusative is different: <b>den</b>.</p>
<p><i>Der Podcast, <b>der</b> die Nachrichten erklärt …</i> (der Podcast erklärt → Nom.)<br><i>Der Podcast, <b>den</b> ich jeden Tag höre …</i> (ich höre den Podcast → Akk.)</p>
<h3>3 · Commas and verb</h3>
<p>Always a comma before (and after, if the sentence continues): <i>Die Zeitung, die mein Nachbar abonniert <b>hat</b>, gibt er mir.</i></p>`,
      ex: [
        ['f', 'Ich schreibe mit meiner Familie, ___ in Syrien wohnt.', 'die', 'die Familie, Nom.'],
        ['f', 'Ich höre einen Podcast, ___ die Nachrichten erklärt.', 'der', 'der Podcast, Nom.'],
        ['f', 'Das ist der Podcast, ___ ich jeden Tag höre.', 'den', 'ich höre den Podcast → Akk.'],
        ['f', 'Ich schaue eine Serie, ___ in Hamburg spielt.', 'die', 'die Serie, Nom.'],
        ['f', 'Das Buch, ___ ich gerade lese, ist spannend.', 'das', 'das Buch, Akk. = das.'],
        ['f', 'Die Leute, ___ falsche Nachrichten teilen, meinen es oft gut.', 'die', 'Plural.'],
        ['f', 'Der Film, den wir gestern gesehen ___, war toll. (haben)', 'haben', 'Verb at the end.'],
        ['m', 'Der Mann, … neben mir wohnt, ist Journalist.', 'der|den|die', 0, 'Subject → der.'],
        ['m', 'Der Mann, … ich gestern getroffen habe, ist Journalist.', 'den|der|dem', 0, 'Object → den.'],
        ['m', 'Wo ist das Handy, … ich gekauft habe?', 'das|der|den', 0, 'das Handy → das.'],
        ['o', 'die Zeitung|die|ich|lese|ist|kostenlos', 'Die Zeitung, die ich lese, ist kostenlos', 'Relative clause in the middle.'],
        ['t', 'I\'m watching a series that is set in Berlin.', 'Ich schaue eine Serie, die in Berlin spielt|Ich sehe eine Serie, die in Berlin spielt', 'die … spielt.']],
      extra: [
        ['f', 'Das ist die Sprecherin, ___ ich so gern höre.', 'die', 'die Sprecherin, Akk. = die.'],
        ['f', 'Ich habe einen Freund, ___ in Kanada lebt.', 'der', 'Subject.'],
        ['f', 'Ich habe einen Freund, ___ ich jeden Tag anrufe.', 'den', 'Object → den.'],
        ['f', 'Das Video, ___ du geschickt hast, ist falsch.', 'das', 'das Video.'],
        ['f', 'Die Apps, ___ ich benutze, sind kostenlos.', 'die', 'Plural.'],
        ['f', 'Ein Bild, das aktuell ___, kann alt sein. (scheinen)', 'scheint', 'Verb at the end.'],
        ['m', 'Kennst du den Podcast, … über Fußball spricht?', 'der|den|das', 0, 'Subject → der.'],
        ['m', 'Das ist der Laptop, … mein Sohn haben möchte.', 'den|der|das', 0, 'Object → den.'],
        ['m', 'Which is right?', 'Die Serie, die ich schaue, ist spannend.|Die Serie, die ich schaue ist spannend.|Die Serie die schaue ich, ist spannend.', 0, 'Commas; verb last.'],
        ['o', 'ich|suche|eine App|die|gut|übersetzt', 'Ich suche eine App, die gut übersetzt', 'Verb last.'],
        ['o', 'der Film|den|wir|gesehen haben|war|lustig', 'Der Film, den wir gesehen haben, war lustig', 'den = object.'],
        ['t', 'The man who lives next to me is nice.', 'Der Mann, der neben mir wohnt, ist nett', 'der.'],
        ['t', 'The book that I\'m reading is good.', 'Das Buch, das ich lese, ist gut', 'das.'],
        ['t', 'The podcast that I hear every day is free.', 'Der Podcast, den ich jeden Tag höre, ist kostenlos', 'den.']],
      trans: [['I write to my family, who live in Syria.', 'Ich schreibe mit meiner Familie, die in Syrien wohnt|Ich schreibe meiner Familie, die in Syrien wohnt'], ['I listen to a podcast that explains the news.', 'Ich höre einen Podcast, der die Nachrichten erklärt'], ['That\'s the podcast I listen to every day.', 'Das ist der Podcast, den ich jeden Tag höre'],
        ['The newspaper my neighbour subscribes to is good.', 'Die Zeitung, die mein Nachbar abonniert hat, ist gut|Die Zeitung, die mein Nachbar abonniert, ist gut'], ['The people who share it mean well.', 'Die Leute, die es teilen, meinen es gut|Die Leute, die das teilen, meinen es gut'], ['The film we saw was funny.', 'Der Film, den wir gesehen haben, war lustig']] },
    { id: 'futur', short: 'ich werde …', ecat: 'Verb forms', title: 'Ich werde es versuchen: the future with werden', goal: 'Talk about plans, promises and predictions with werden + infinitive.',
      target: 'werde wirst wird werden werdet',
      body: `<h3>1 · Usually the present is enough</h3>
<p>With a time word, Germans use the present: <i>Nächsten Monat <b>mache</b> ich eine Pause.</i></p>
<h3>2 · werden + infinitive for promises, predictions and emphasis</h3>
<p><i>Ich <b>werde</b> es <b>versuchen</b>. (promise) Du <b>wirst gewinnen</b>. (prediction) Das Problem <b>wird</b> größer <b>werden</b>.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>werden</th></tr>
<tr><td>ich</td><td>werde</td></tr><tr><td>du</td><td>wirst</td></tr><tr><td>er / sie / es</td><td>wird</td></tr>
<tr><td>wir</td><td>werden</td></tr><tr><td>ihr</td><td>werdet</td></tr><tr><td>sie / Sie</td><td>werden</td></tr></table>
<p>The infinitive goes to the end: <i>Ich werde eine Woche ohne soziale Medien <b>leben</b>.</i> In a clause: <i>…, dass das Problem größer werden <b>wird</b>.</i></p>
<h3>3 · werden alone = become</h3>
<p><i>Ich <b>werde</b> dreißig. Es <b>wird</b> kalt.</i> (Unit 22) – with an infinitive it\'s the future.</p>`,
      ex: [
        ['f', 'Ich ___ es versuchen. (werden)', 'werde', 'ich werde.'],
        ['f', 'Ich glaube, du ___ gewinnen. (werden)', 'wirst', 'du wirst.'],
        ['f', 'Wir ___ sehen, wer es länger schafft. (werden)', 'werden', 'wir werden.'],
        ['f', 'Nächsten Monat werde ich ohne soziale Medien ___. (live)', 'leben', 'Infinitive at the end.'],
        ['f', 'Das Problem ___ noch größer werden. (werden)', 'wird', 'es wird.'],
        ['f', '___ ihr morgen anrufen? (werden)', 'Werdet', 'ihr werdet.'],
        ['f', 'Experten glauben, dass es schwieriger werden ___. (werden)', 'wird', 'Clause: wird at the end.'],
        ['m', 'A promise:', 'Ich werde dich jeden Tag anrufen.|Ich werde dich jeden Tag angerufen.|Ich wird dich jeden Tag anrufen.', 0, 'werde + infinitive.'],
        ['m', 'Ich werde dreißig means:', 'I\'m turning thirty.|I will thirty.|I was thirty.', 0, 'werden alone = become.'],
        ['m', 'Which is right?', 'Morgen wird es regnen.|Morgen es wird regnen.|Morgen wird es geregnet.', 0, 'Verb second, infinitive last.'],
        ['o', 'ich|werde|das Handy|ausschalten', 'Ich werde das Handy ausschalten', 'Infinitive last.'],
        ['t', 'I\'ll try it.', 'Ich werde es versuchen|Ich werde es probieren', 'werde … versuchen.']],
      extra: [
        ['f', 'Sie ___ morgen eine E-Mail schreiben. (werden, er/sie)', 'wird', 'sie wird.'],
        ['f', 'Werden Sie am Montag ___? (come)', 'kommen', 'Infinitive.'],
        ['f', 'Ich ___ nie wieder so lange am Handy sitzen! (werden)', 'werde', 'Promise.'],
        ['f', 'Ihr ___ sehen: Es klappt! (werden)', 'werdet', 'ihr werdet.'],
        ['f', 'Ich bin sicher, dass du die Prüfung ___ wirst. (bestehen)', 'bestehen', 'Infinitive before wird.'],
        ['f', 'Es ___ dunkel. (become)', 'wird', 'werden = become.'],
        ['m', 'Prediction about the weather:', 'Es wird heute Abend schneien.|Es wird heute Abend geschneit.|Es werden heute Abend schneien.', 0, 'wird + infinitive.'],
        ['m', 'Most natural with a time word:', 'Am Samstag besuche ich meine Oma.|Am Samstag werde ich meine Oma besuchen werden.|Am Samstag besuchen ich meine Oma.', 0, 'Present + time word.'],
        ['m', 'Du wirst … sehen.', 'es|es zu|zu es', 0, 'No zu after werden.'],
        ['o', 'wir|werden|eine Woche|ohne Handy|leben', 'Wir werden eine Woche ohne Handy leben', 'Infinitive last.'],
        ['o', 'ich|glaube|dass|sie|gewinnen|wird', 'Ich glaube, dass sie gewinnen wird', 'wird at the end.'],
        ['t', 'You will win. (informal)', 'Du wirst gewinnen', 'wirst.'],
        ['t', 'I promise I\'ll call you. (informal)', 'Ich verspreche dir, ich werde dich anrufen|Ich verspreche, ich werde dich anrufen|Ich verspreche dir, dass ich dich anrufen werde', 'werde … anrufen.'],
        ['t', 'It will rain tomorrow.', 'Morgen wird es regnen|Es wird morgen regnen', 'wird … regnen.']],
      trans: [['I\'ll try it.', 'Ich werde es versuchen|Ich werde es probieren'], ['I think you\'ll win. (informal)', 'Ich glaube, du wirst gewinnen|Ich glaube, dass du gewinnen wirst'], ['We\'ll see who manages it longer.', 'Wir werden sehen, wer es länger schafft'],
        ['Next month I\'m going to live without social media.', 'Nächsten Monat werde ich ohne soziale Medien leben'], ['The problem will get bigger.', 'Das Problem wird größer werden|Das Problem wird größer'], ['I\'m turning forty.', 'Ich werde vierzig']] },
    { id: 'seitdem', short: 'seitdem, seit', ecat: 'Word order', title: 'Seitdem ich Podcasts höre, verstehe ich mehr', goal: 'Say since when something has been true with seitdem / seit (clause) and seit (+ dative noun), using the present tense.',
      target: 'seitdem seit seit einem seit zwei',
      body: `<h3>1 · Since something started – and it is still true: present tense</h3>
<p><i><b>Seitdem</b> ich Podcasts <b>höre</b>, <b>verstehe</b> ich viel mehr.</i> English uses "have been …-ing", German uses the present.</p>
<h3>2 · Three forms</h3>
<table><tr><th>form</th><th>use</th><th>example</th></tr>
<tr><td><b>seit</b> + Dativ</td><td>with a noun / time</td><td><b>Seit</b> einem Jahr lerne ich Deutsch. <b>Seit</b> dem Umzug schlafe ich schlecht.</td></tr>
<tr><td><b>seitdem / seit</b> + clause</td><td>with a whole event, verb last</td><td><b>Seitdem</b> ich das Handy ausschalte, schlafe ich besser.</td></tr>
<tr><td><b>seitdem</b> (adverb)</td><td>"since then", verb second</td><td>Ich habe einen Podcast gefunden. <b>Seitdem</b> höre ich ihn jeden Tag.</td></tr></table>
<h3>3 · Compare vor (Unit 10)</h3>
<p><i><b>Vor</b> einem Jahr bin ich nach Deutschland gekommen.</i> (a point in the past) – <i><b>Seit</b> einem Jahr wohne ich hier.</i> (still true)</p>`,
      ex: [
        ['f', '___ ich Podcasts höre, verstehe ich mehr. (since)', 'Seitdem', 'seitdem + clause.'],
        ['f', 'Seitdem ich das Handy ___, schlafe ich besser. (ausschalten)', 'ausschalte', 'Verb at the end.'],
        ['f', '___ einem Jahr lerne ich Deutsch. (for)', 'Seit', 'seit + Dat.'],
        ['f', 'Seit zwei Monaten ___ ich hier. (wohnen, present)', 'wohne', 'Present tense.'],
        ['f', 'Ich habe einen guten Podcast gefunden. ___ höre ich ihn jeden Tag. (since then)', 'Seitdem', 'Adverb, verb second.'],
        ['f', '___ drei Jahren bin ich nach Deutschland gekommen. (ago)', 'Vor', 'Point in the past → vor.'],
        ['f', 'Seit ___ Umzug schlafe ich schlecht. (der)', 'dem', 'seit + Dat.'],
        ['m', 'I\'ve been living here for a year.', 'Ich wohne seit einem Jahr hier.|Ich habe seit einem Jahr hier gewohnt.|Ich wohne seit ein Jahr hier.', 0, 'Present + seit + Dat.'],
        ['m', 'Seitdem ich Sport mache, …', 'fühle ich mich besser.|ich fühle mich besser.|ich mich besser fühle.', 0, 'verb, verb.'],
        ['m', '… einer Woche ist das Internet kaputt.', 'Seit|Vor|Seitdem', 0, 'Noun → seit.'],
        ['o', 'seitdem|ich|Untertitel|benutze|verstehe|ich|mehr', 'Seitdem ich Untertitel benutze, verstehe ich mehr', 'verb, verb.'],
        ['t', 'I\'ve been learning German for a year.', 'Ich lerne seit einem Jahr Deutsch|Seit einem Jahr lerne ich Deutsch', 'seit + present.']],
      extra: [
        ['f', 'Seit wann ___ du das Handy? (haben)', 'hast', 'Present.'],
        ['f', '___ sie in Deutschland ist, liest sie deutsche Zeitungen.', 'Seitdem', 'Clause.'],
        ['f', 'Seit ___ Woche schaue ich keine Serien mehr. (eine)', 'einer', 'seit + Dat.'],
        ['f', 'Seitdem wir einen Router ___, ist das Internet schneller. (haben)', 'haben', 'Verb at the end.'],
        ['f', 'Er hat das Handy verloren. ___ ist er viel ruhiger. (since then)', 'Seitdem', 'Adverb.'],
        ['f', 'Seit ___ Kindheit liebt sie Bücher. (ihre)', 'ihrer', 'seit + Dat.'],
        ['m', 'Seit wann lernst du Deutsch? – …', 'Seit zwei Jahren.|Vor zwei Jahren.|Seit zwei Jahre.', 0, 'seit + Dat. plural -n.'],
        ['m', 'Wann bist du gekommen? – …', 'Vor zwei Jahren.|Seit zwei Jahren.|Seitdem zwei Jahren.', 0, 'Point → vor.'],
        ['m', 'Which is right?', 'Seitdem ich hier wohne, habe ich viele Freunde.|Seitdem ich wohne hier, habe ich viele Freunde.|Seitdem ich hier wohne, ich habe viele Freunde.', 0, 'Verb last, then verb, subject.'],
        ['o', 'seit|dem Sommer|arbeite|ich|im Homeoffice', 'Seit dem Sommer arbeite ich im Homeoffice', 'Verb second.'],
        ['o', 'seitdem|sie|liest|keine Nachrichten|mehr', 'Seitdem liest sie keine Nachrichten mehr', 'Adverb, verb second.'],
        ['t', 'Since I\'ve been switching off my phone, I sleep better.', 'Seitdem ich das Handy ausschalte, schlafe ich besser|Seit ich das Handy ausschalte, schlafe ich besser', 'seitdem.'],
        ['t', 'How long have you been living here? (informal)', 'Seit wann wohnst du hier|Wie lange wohnst du schon hier', 'Seit wann + present.'],
        ['t', 'Since then I\'ve been reading the news every day.', 'Seitdem lese ich jeden Tag die Nachrichten', 'Seitdem, verb second.']],
      trans: [['Since I\'ve been doing that, I understand much more.', 'Seitdem ich das mache, verstehe ich viel mehr|Seit ich das mache, verstehe ich viel mehr'], ['Since I switch off my phone after eight, I sleep better.', 'Seitdem ich das Handy nach acht Uhr ausschalte, schlafe ich besser|Seit ich das Handy nach acht ausschalte, schlafe ich besser|Seitdem ich das Handy nach acht ausschalte, schlafe ich besser'], ['I\'ve been learning German for a year.', 'Ich lerne seit einem Jahr Deutsch|Seit einem Jahr lerne ich Deutsch'],
        ['I came to Germany two years ago.', 'Ich bin vor zwei Jahren nach Deutschland gekommen|Vor zwei Jahren bin ich nach Deutschland gekommen'], ['How long have you lived here? (informal)', 'Seit wann wohnst du hier|Wie lange wohnst du schon hier'], ['Since then I listen to it every day.', 'Seitdem höre ich ihn jeden Tag|Seitdem höre ich es jeden Tag']] }
  ],
  roleplay: { title: 'Discussing phones and children', role: 'You are Herr Krämer, the father of a classmate of the learner\'s child, at a parents\' evening. The class is discussing whether ten-year-olds should have smartphones. You think children should only get a smartphone at 13 and use a simple phone before. Ask the learner\'s opinion, give your reasons, react to theirs and try to agree on a rule for the class (e.g. no phones at school). Use Sie, be friendly but have a clear opinion.', start: 'Guten Abend! Was meinen Sie: Sollten Kinder in der vierten Klasse schon ein Smartphone haben?' },
  writing: { title: 'An opinion in a forum', prompt: 'In einem Forum lesen Sie die Frage: „Wie viel Zeit am Handy ist zu viel?" Schreiben Sie Ihre Meinung (70–90 Wörter): Wie nutzen Sie Ihr Handy? Was finden Sie gut, was nicht? Was werden Sie in Zukunft anders machen?',
    model: 'Ich nutze mein Handy jeden Tag ungefähr drei Stunden. Ich schreibe mit meiner Familie, die in Syrien wohnt, und ich höre Podcasts auf Deutsch. Seitdem ich das mache, verstehe ich viel mehr. Das finde ich super. Aber ich glaube, dass viele Leute zu viel Zeit mit Videos verbringen. Auch ich schaue abends oft zu lange auf den Bildschirm und schlafe dann schlecht. In Zukunft werde ich das Handy um neun Uhr ausschalten und lieber ein Buch lesen.',
    rubric: [['I described how I use my phone.', 'I gave my opinion with reasons (Ich finde / glaube, dass …).', 'I used a relative clause (…, die / der / den …).', 'I said what I will do in the future (werden).', 'I used seit / seitdem.'], 'Add a tip for other readers.'] },
  transfer: { title: 'A phone problem at the shop', who: 'a salesperson in a phone shop',
    sit: 'Your smartphone is three months old and the battery is empty after only a few hours. You go to the phone shop where you bought it.',
    goals: ['Describe the problem and since when it has happened (seit, seitdem)', 'Ask what they will do and how long it will take (werden)', 'React when you have to leave the phone there for a week'],
    open: 'Hallo! Was kann ich für Sie tun?',
    twist: 'Wir müssen das Handy zum Hersteller schicken. Das dauert ungefähr eine Woche. In der Zeit kann ich Ihnen ein Ersatzhandy leihen.',
    m1: 'Hallo. Ich habe vor drei Monaten dieses Handy bei Ihnen gekauft. Seit zwei Wochen ist der Akku nach ein paar Stunden leer. Seitdem ich das letzte Update gemacht habe, ist es noch schlimmer.',
    m2: 'Eine Woche ist lang, aber mit einem Ersatzhandy ist das in Ordnung. Werden Sie mich anrufen, wenn das Handy zurück ist? Und werden meine Fotos gelöscht?',
    conv: [[0, 'Hallo! Was kann ich für Sie tun?', 'Hello! What can I do for you?'],
      [1, 'Hallo. Ich habe vor drei Monaten dieses Handy bei Ihnen gekauft.', 'Hello. I bought this phone from you three months ago.'],
      [0, 'Und gibt es ein Problem?', 'And is there a problem?'],
      [1, 'Ja, seit zwei Wochen ist der Akku nach ein paar Stunden leer.', 'Yes, for two weeks the battery has been empty after a few hours.'],
      [0, 'Haben Sie etwas geändert? Neue Apps vielleicht?', 'Have you changed anything? New apps maybe?'],
      [1, 'Nein, aber seitdem ich das letzte Update gemacht habe, ist es noch schlimmer.', 'No, but since I did the last update it\'s even worse.'],
      [0, 'Hm. Das klingt nach einem Fehler im Akku. Wir müssen das Handy zum Hersteller schicken.', 'Hmm. That sounds like a fault in the battery. We have to send the phone to the manufacturer.'],
      [1, 'Wie lange wird das dauern?', 'How long will that take?'],
      [0, 'Ungefähr eine Woche. Ich kann Ihnen aber ein Ersatzhandy leihen.', 'About a week. But I can lend you a replacement phone.'],
      [1, 'Das ist gut. Werden meine Fotos gelöscht?', 'That\'s good. Will my photos be deleted?'],
      [0, 'Das kann passieren. Machen Sie am besten vorher eine Sicherung.', 'That can happen. It\'s best to make a backup beforehand.'],
      [1, 'Okay, das mache ich heute Abend. Muss ich etwas bezahlen?', 'OK, I\'ll do that this evening. Do I have to pay anything?'],
      [0, 'Nein, das ist Garantie. Bringen Sie das Handy morgen vorbei?', 'No, that\'s under guarantee. Will you bring the phone in tomorrow?'],
      [1, 'Ja. Und werden Sie mich anrufen, wenn es zurück ist?', 'Yes. And will you call me when it\'s back?'],
      [0, 'Natürlich. Wir schicken Ihnen auch eine SMS.', 'Of course. We\'ll also send you a text message.']] },
  talk: {
    quick: [
      ['Wie informieren Sie sich über Nachrichten?', 'How do you get your news?', 'Ich lese die Nachrichten in einer App, und manchmal höre ich Radio im Auto.'],
      ['Welche Serie oder welchen Film können Sie empfehlen?', 'Which series or film can you recommend?', 'Ich empfehle eine Serie, die in Berlin spielt. Sie ist spannend und nicht zu schwer.'],
      ['Was werden Sie nächstes Jahr anders machen?', 'What will you do differently next year?', 'Nächstes Jahr werde ich weniger Zeit am Handy verbringen und mehr Sport machen.']],
    twist: { say: 'Moment, ich habe gerade gelesen: Die Nachricht, die du in der Gruppe geteilt hast, ist falsch. Das Foto ist von 2015.', en: 'Wait, I\'ve just read: the news you shared in the group is false. The photo is from 2015.', opts: [
      ['Oh nein, das wusste ich nicht! Ich lösche die Nachricht sofort und schreibe allen eine Erklärung.', true, 'You react and take responsibility.'],
      ['Wirklich? Woher weißt du das? Hast du eine Quelle?', true, 'You react and check the information.'],
      ['Egal, ich teile sie noch einmal.', false, 'Listen again: the news is false.']] },
    talk: { who: 'Lena, your colleague', start: 'a', nodes: {
      a: ['Wie viele Stunden bist du am Tag online?', 'How many hours a day are you online?', 'Ungefähr vier Stunden.',
        [[['stunde', 'stunden', 'viel', 'wenig', 'ungefähr', 'zwei', 'drei', 'vier', 'fünf'], 'Was machst du denn die ganze Zeit?', 'What do you do the whole time?', 'b']], 0],
      b: ['Was machst du online?', 'What do you do online?', 'Ich schreibe mit meiner Familie und höre Podcasts.',
        [[['familie', 'podcast', 'nachrichten', 'serie', 'video', 'schreibe', 'höre', 'lese'], 'Interessant! Hilft dir das beim Deutschlernen?', 'Interesting! Does that help you learn German?', 'c']], 0],
      c: ['Hilft dir das?', 'Does it help you?', 'Ja, seitdem ich Podcasts höre, verstehe ich viel mehr.',
        [[['ja', 'seitdem', 'seit', 'mehr', 'besser', 'hilft'], 'Super! Nächsten Monat werde ich eine Woche ohne soziale Medien leben. Machst du mit?', 'Great! Next month I\'ll live a week without social media. Will you join?', 'd'],
         [['nein', 'nicht', 'wenig'], 'Schade. Vielleicht brauchst du andere Podcasts.', 'Pity. Maybe you need different podcasts.', 'z']], 0],
      d: ['Machst du mit?', 'Will you join?', 'Ich werde es versuchen!',
        [[['ja', 'versuchen', 'mache mit', 'gern', 'okay', 'werde'], 'Abgemacht! Wir werden sehen, wer es länger schafft.', 'Deal! We\'ll see who manages it longer.', 'z'],
         [['nein', 'kann nicht', 'brauche'], 'Okay, das verstehe ich.', 'OK, I understand.', 'z']], 0],
      z: ['Bis morgen!', 'See you tomorrow!'] } },
    chunks: [['Ich finde, dass …', 'I think that …', 'opinion'], ['Da hast du recht, aber …', 'You\'re right, but …', 'agreeing partly'], ['Seitdem ich …, …', 'Since I …, …', 'changes'], ['Ich werde es versuchen.', 'I\'ll try.', 'promising'], ['…, der / die / das …', '…, who / that …', 'describing'], ['Erst prüfen, dann teilen!', 'Check first, then share!', 'media tips']]
  },
  task: ['write', 'I can give my opinion about media and describe what I use.', 'A friend who is new in Germany asks you in a message: "Wie kann ich mit Medien besser Deutsch lernen?" Write an answer (60–80 words).', ['Recommend at least two things (a podcast, a series, an app …) with relative clauses', 'Say what has helped you since you started (seitdem)', 'Say what you will do together or what you will send her (werden)'], 'Hallo Amal! Ich empfehle dir einen Podcast, der jeden Tag die Nachrichten in einfachem Deutsch erklärt. Die Sprecherin spricht sehr langsam. Und schau doch eine Serie, die dich interessiert, mit deutschen Untertiteln. Seitdem ich das mache, verstehe ich viel mehr. Ich werde dir heute Abend die Links schicken. Und am Wochenende werden wir zusammen einen Film schauen, okay? Liebe Grüße, Tarek'],
  gloss: { lena: '(name)', tarek: '(name)', 'in der hand': 'in your hand', 'ehrlich gesagt': 'to be honest', 'so viel': 'that much', 'die ganze zeit': 'the whole time', syrien: 'Syria', 'gute idee': 'good idea', 'am liebsten': 'most of all', einfachem: 'simple', langsam: 'slowly', 'fast nie': 'almost never', krimiserie: 'crime series', schwer: 'hard', handy: 'mobile phone', videos: 'videos', 'da hast du recht': 'you\'re right there', 'hätte ich keinen': 'I wouldn\'t have any', zeitung: 'newspaper', 'machst du mit': 'will you join in', telefonieren: 'phoning', länger: 'longer' },
  dictation: [['Ich schreibe mit meiner Familie, die in Syrien wohnt.', 'I write to my family, who live in Syria.'], ['Seitdem ich Podcasts höre, verstehe ich viel mehr.', 'Since I\'ve been listening to podcasts, I understand much more.'], ['Ich werde es versuchen.', 'I\'ll try.'], ['Erst prüfen, dann teilen!', 'Check first, then share!']]
});

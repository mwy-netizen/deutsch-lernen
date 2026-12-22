/* Unit 32 · Geld, Verträge und Versicherungen (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u32', level: 'B1', title: 'Geld, Verträge und Versicherungen', en: 'Money, contracts and insurance', boss: '🛡️',
  goal: 'Ask for advice about insurance and contracts, understand conditions, make guesses about the present and future (Das wird wohl … sein), use n-nouns (den Kunden, dem Kollegen) and all uses of werden.',
  culture: "Some insurance is compulsory: health insurance, and third-party liability insurance (Kfz-Haftpflicht) if you own a car. Highly recommended is private liability insurance (private Haftpflichtversicherung, often 50–80 euros a year), which pays if you accidentally damage someone else's property – for example, a broken phone or a water leak into your neighbour's flat. Household contents insurance (Hausratversicherung) covers burglary, fire and water damage to your belongings. Be careful with door-to-door or phone sales: you have 14 days to withdraw from contracts concluded at your door, by phone or online. Consumer advice centres (Verbraucherzentralen) give independent advice. If you have debt problems, free debt counselling (Schuldnerberatung) is offered by cities and charities.",
  dialogue: { id: 'versicherung', title: 'Advice about insurance', who: ['Herr Fuchs', 'Kemal'], lines: [
    [0, 'Guten Tag, Herr Aydın. Willkommen bei der Verbraucherzentrale. Wie kann ich Ihnen helfen?'],
    [1, 'Guten Tag. Ich bin gerade umgezogen, und letzte Woche war ein Versicherungsvertreter bei mir. Er wollte mir gleich vier Versicherungen verkaufen. Ich weiß nicht, welche ich wirklich brauche.'],
    [0, 'Gut, dass Sie zu uns kommen. Haben Sie schon etwas unterschrieben?'],
    [1, 'Ja, leider. Eine Unfallversicherung und eine Handyversicherung. Er war sehr überzeugend.'],
    [0, 'Keine Sorge. Wenn Sie den Vertrag an der Haustür abgeschlossen haben, können Sie ihn innerhalb von vierzehn Tagen widerrufen. Wann war das genau?'],
    [1, 'Am Dienstag vor einer Woche. Dann wird die Frist wohl noch nicht vorbei sein, oder?'],
    [0, 'Nein, Sie haben noch ein paar Tage Zeit. Ich gebe Ihnen gleich ein Musterschreiben für den Widerruf. Schicken Sie es am besten heute noch per Einschreiben.'],
    [1, 'Danke. Aber welche Versicherungen brauche ich denn wirklich?'],
    [0, 'Das Wichtigste ist eine private Haftpflichtversicherung. Wenn Sie zum Beispiel aus Versehen das Handy eines Kollegen kaputt machen oder einen Passanten mit dem Fahrrad verletzen, zahlt die Versicherung.'],
    [1, 'Ach, und das kann teuer werden?'],
    [0, 'Sehr teuer. Wenn ein Mensch verletzt wird, kann das schnell Hunderttausende Euro kosten. Ohne Versicherung müssten Sie das selbst bezahlen.'],
    [1, 'Das wusste ich nicht. Was kostet so eine Versicherung?'],
    [0, 'Für eine Person ungefähr fünfzig bis achtzig Euro im Jahr. Vergleichen Sie die Angebote im Internet, aber achten Sie auf die Versicherungssumme.'],
    [1, 'Und die Hausratversicherung? Der Vertreter hat gesagt, die braucht jeder.'],
    [0, 'Das hängt davon ab, wie wertvoll Ihre Sachen sind. Wenn bei Ihnen eingebrochen wird oder es brennt, ersetzt sie Ihre Möbel und Geräte. Für eine kleine Wohnung mit wenigen Möbeln ist sie nicht unbedingt nötig.'],
    [1, 'Ich habe nur einen Laptop und ein paar alte Möbel. Dann werde ich erst mal darauf verzichten.'],
    [0, 'Das klingt vernünftig. Und die Handyversicherung brauchen Sie meistens auch nicht. Die ist im Verhältnis zum Wert des Handys oft zu teuer.'],
    [1, 'Und warum hat mir der Vertreter das alles empfohlen?'],
    [0, 'Er wird wohl eine Provision bekommen haben. Je mehr er verkauft, desto mehr verdient er. Deshalb sollte man nie sofort unterschreiben.'],
    [1, 'Das werde ich mir merken. Vielen Dank für die ehrliche Beratung!']],
    qs: [["What did Kemal sign at his door?", "An accident insurance and a phone insurance|A new rental contract|A bank loan", 0], ["How long does he have to withdraw from the contract?", "14 days|One month|One year", 0],
      ["Which insurance is most important, according to the adviser?", "Private liability insurance|Phone insurance|Household contents insurance", 0], ["Why did the salesman recommend so much?", "He probably gets a commission|He wanted to help|It's the law", 0]],
    qsDE: [["Was hat Kemal an der Haustür unterschrieben?", "Eine Unfallversicherung und eine Handyversicherung|Einen neuen Mietvertrag|Einen Kredit"], ["Wie lange kann er den Vertrag widerrufen?", "Vierzehn Tage|Einen Monat|Ein Jahr"],
      ["Welche Versicherung ist laut Berater am wichtigsten?", "Die private Haftpflichtversicherung|Die Handyversicherung|Die Hausratversicherung"], ["Warum hat der Vertreter so viel empfohlen?", "Er bekommt wahrscheinlich eine Provision|Er wollte helfen|Das ist Gesetz"]] },
  text: { id: 'schulden', title: 'Wenn das Geld nicht reicht', text: `Fast sechs Millionen Erwachsene in Deutschland sind überschuldet. Das bedeutet, dass sie ihre Rechnungen über längere Zeit nicht mehr bezahlen können. Die Gründe sind sehr unterschiedlich: Arbeitslosigkeit, Krankheit, eine Trennung, aber auch zu viele Ratenkäufe oder teure Verträge, die man nicht richtig verstanden hat.
Oft beginnt das Problem klein. Ein neues Handy wird in Raten bezahlt, ein Fernseher auch, dazu kommt ein Kredit für das Auto. Jeder Betrag für sich ist nicht groß, aber am Ende des Monats bleibt kein Geld mehr übrig. Wenn dann eine unerwartete Rechnung kommt, etwa eine hohe Nebenkostennachzahlung, wird es schwierig.
Experten raten, frühzeitig zu reagieren. Wer Briefe von Gläubigern ungeöffnet in die Schublade legt, macht das Problem nur größer. Denn zu den Schulden kommen schnell Mahngebühren und Zinsen. Besser ist es, sofort Kontakt mit dem Gläubiger aufzunehmen und eine Ratenzahlung vorzuschlagen.
Kostenlose Hilfe bieten die Schuldnerberatungsstellen von Städten, Wohlfahrtsverbänden und Verbraucherzentralen. Die Berater verschaffen sich zuerst einen Überblick über Einnahmen und Ausgaben. Dann verhandeln sie mit den Gläubigern. Wenn das nicht hilft, gibt es als letzten Schritt die Privatinsolvenz. Nach drei Jahren kann man dann schuldenfrei sein – allerdings muss man in dieser Zeit mit sehr wenig Geld auskommen.
Vorsicht vor unseriösen Angeboten: Firmen, die im Internet „schnelle Hilfe gegen Gebühr" versprechen, wollen oft nur verdienen. Eine seriöse Beratung erkennt man daran, dass sie kostenlos oder sehr günstig ist und keine Vorauszahlung verlangt.`,
    easy: `In Deutschland haben fast sechs Millionen Erwachsene zu viele Schulden. Sie können ihre Rechnungen nicht mehr bezahlen. Gründe sind zum Beispiel Arbeitslosigkeit, Krankheit oder zu viele Ratenkäufe.
Oft beginnt es klein: Das Handy, der Fernseher und das Auto werden in Raten bezahlt. Am Ende des Monats ist kein Geld mehr da. Dann kommt eine unerwartete Rechnung.
Wichtig: Öffnen Sie die Briefe! Sprechen Sie sofort mit dem Gläubiger und schlagen Sie eine Ratenzahlung vor. Sonst werden die Schulden größer.
Hilfe gibt es kostenlos bei der Schuldnerberatung. Die Berater helfen, einen Plan zu machen, und sprechen mit den Gläubigern. Der letzte Schritt ist die Privatinsolvenz.
Vorsicht vor Firmen im Internet, die Geld für schnelle Hilfe wollen. Gute Beratung ist kostenlos.`,
    gloss: 'überschuldet:over-indebted;rechnungen:bills;längere zeit:a longer period;gründe:reasons;arbeitslosigkeit:unemployment;trennung:separation;ratenkäufe:instalment purchases;in raten:in instalments;kredit:loan;betrag:amount;für sich:on its own;bleibt … übrig:is left;unerwartete:unexpected;etwa:for example;nebenkostennachzahlung:extra payment for service charges;raten:advise;frühzeitig:early;gläubigern:creditors;ungeöffnet:unopened;schublade:drawer;mahngebühren:reminder fees;zinsen:interest;ratenzahlung:payment in instalments;schuldnerberatungsstellen:debt advice centres;wohlfahrtsverbänden:welfare organisations;verschaffen sich einen überblick:get an overview;einnahmen:income;ausgaben:expenses;privatinsolvenz:personal bankruptcy;schuldenfrei:debt-free;auskommen:manage;unseriösen:dubious;gebühr:fee;versprechen:promise;seriöse:reputable;vorauszahlung:advance payment',
    qs: [["What does überschuldet mean?", "Not being able to pay bills for a long time|Having a lot of savings|Having a bank loan", 0], ["What makes the problem bigger?", "Leaving letters unopened|Talking to creditors|Asking for advice", 0],
      ["What do debt advisers do first?", "Get an overview of income and expenses|Go to court|Pay the debts", 0], ["How do you recognise reputable advice?", "It's free or very cheap and asks for no advance payment|It promises quick help for a fee|It's only online", 0]],
    qsDE: [["Was bedeutet überschuldet?", "Seine Rechnungen lange nicht bezahlen können|Viel gespart haben|Einen Kredit haben"], ["Was macht das Problem größer?", "Briefe ungeöffnet liegen lassen|Mit den Gläubigern sprechen|Sich beraten lassen"],
      ["Was machen die Schuldnerberater zuerst?", "Sie verschaffen sich einen Überblick über Einnahmen und Ausgaben|Sie gehen vor Gericht|Sie bezahlen die Schulden"], ["Woran erkennt man eine seriöse Beratung?", "Sie ist kostenlos oder sehr günstig und verlangt keine Vorauszahlung|Sie verspricht schnelle Hilfe gegen Gebühr|Sie ist nur online"]] },
  words: `die Verbraucherzentrale|consumer advice centre|Willkommen bei der [Verbraucherzentrale].|Welcome to the consumer advice centre.
der Versicherungsvertreter|insurance salesman|und letzte Woche war ein [Versicherungsvertreter] bei mir.|and last week an insurance salesman came to see me.
die Versicherung|insurance|Er wollte mir gleich vier [Versicherungen] verkaufen.|He wanted to sell me four insurance policies at once.
überzeugend|convincing|Er war sehr [überzeugend].|He was very convincing.
einen Vertrag abschließen|to conclude a contract|Wenn Sie den [Vertrag] an der Haustür [abgeschlossen] haben|If you concluded the contract at your front door
widerrufen|to withdraw from, to revoke|können Sie ihn innerhalb von vierzehn Tagen [widerrufen].|you can withdraw from it within fourteen days.
wohl|probably|Dann wird die Frist [wohl] noch nicht vorbei sein, oder?|Then the deadline probably won't have passed yet, right?
vorbei|over, past|Dann wird die Frist wohl noch nicht [vorbei] sein, oder?|Then the deadline probably won't have passed yet, right?
der Widerruf|withdrawal, cancellation|Ich gebe Ihnen gleich ein Musterschreiben für den [Widerruf].|I'll give you a template letter for the withdrawal in a moment.
die Haftpflichtversicherung|liability insurance|Das Wichtigste ist eine private [Haftpflichtversicherung].|The most important thing is private liability insurance.
aus Versehen|by accident|Wenn Sie zum Beispiel [aus Versehen] das Handy eines Kollegen kaputt machen|If, for example, you accidentally break a colleague's phone
der Kollege|colleague|das Handy eines [Kollegen] kaputt machen|break a colleague's phone
der Passant|passer-by|oder einen [Passanten] mit dem Fahrrad verletzen|or injure a passer-by with your bike
verletzen|to injure|oder einen Passanten mit dem Fahrrad [verletzen]|or injure a passer-by with your bike
vergleichen|to compare|[Vergleichen] Sie die Angebote im Internet|Compare the offers online
die Versicherungssumme|sum insured|aber achten Sie auf die [Versicherungssumme].|but pay attention to the sum insured.
die Hausratversicherung|household contents insurance|Und die [Hausratversicherung]?|And the household contents insurance?
abhängen von|to depend on|Das [hängt] davon [ab], wie wertvoll Ihre Sachen sind.|That depends on how valuable your things are.
wertvoll|valuable|Das hängt davon ab, wie [wertvoll] Ihre Sachen sind.|That depends on how valuable your things are.
einbrechen|to break in|Wenn bei Ihnen [eingebrochen] wird oder es brennt|If your home is burgled or there's a fire
ersetzen|to replace, to compensate|[ersetzt] sie Ihre Möbel und Geräte.|it replaces your furniture and appliances.
verzichten auf|to do without|Dann werde ich erst mal darauf [verzichten].|Then I'll do without it for now.
vernünftig|sensible|Das klingt [vernünftig].|That sounds sensible.
im Verhältnis zu|in relation to|Die ist [im Verhältnis zum] Wert des Handys oft zu teuer.|It's often too expensive in relation to the value of the phone.
die Provision|commission|Er wird wohl eine [Provision] bekommen haben.|He'll probably have got a commission.
sich etwas merken|to remember something|Das werde ich mir [merken].|I'll remember that.
die Schulden|debts|Wer Briefe von Gläubigern ungeöffnet in die Schublade legt, macht das Problem nur größer. Denn zu den [Schulden] kommen schnell Mahngebühren und Zinsen.|Anyone who puts letters from creditors unopened into a drawer only makes the problem bigger. Because reminder fees and interest are quickly added to the debts.
in Raten|in instalments|Ein neues Handy wird [in Raten] bezahlt, ein Fernseher auch|A new phone is paid for in instalments, a TV too
der Kredit|loan|dazu kommt ein [Kredit] für das Auto.|on top of that comes a loan for the car.
der Betrag|amount|Jeder [Betrag] für sich ist nicht groß|Each amount on its own isn't big
unerwartet|unexpected|Wenn dann eine [unerwartete] Rechnung kommt|If an unexpected bill then comes
raten|to advise|Experten [raten], frühzeitig zu reagieren.|Experts advise reacting early.
der Gläubiger|creditor|Besser ist es, sofort Kontakt mit dem [Gläubiger] aufzunehmen|It's better to get in touch with the creditor immediately
die Zinsen|interest|Denn zu den Schulden kommen schnell Mahngebühren und [Zinsen].|Because reminder fees and interest are quickly added to the debts.
die Einnahmen|income|Die Berater verschaffen sich zuerst einen Überblick über [Einnahmen] und Ausgaben.|The advisers first get an overview of income and expenses.
die Ausgaben|expenses|Die Berater verschaffen sich zuerst einen Überblick über Einnahmen und [Ausgaben].|The advisers first get an overview of income and expenses.
seriös|reputable, trustworthy|Eine [seriöse] Beratung erkennt man daran, dass sie kostenlos oder sehr günstig ist|You can recognise reputable advice by the fact that it's free or very cheap`,
  grammar: [
    { id: 'vermutung', short: 'Das wird wohl … sein', ecat: 'Verb forms', title: 'Die Frist wird wohl noch nicht vorbei sein: guesses with werden', goal: 'Make guesses about the present (wird … sein) and the past (wird … gemacht haben) with werden + wohl / wahrscheinlich.',
      target: 'wird wohl wird wahrscheinlich wird sein wird haben werden wohl',
      body: `<h3>1 · werden + infinitive = a guess about now</h3>
<p><i>Die Frist <b>wird wohl</b> noch nicht vorbei <b>sein</b>.</i> (= Die Frist ist wahrscheinlich noch nicht vorbei.)<br><i>Wo ist Kemal? – Er <b>wird</b> noch bei der Arbeit <b>sein</b>.</i></p>
<p>Add <b>wohl, wahrscheinlich, vielleicht, sicher</b> to show it is a guess.</p>
<h3>2 · werden + participle + haben/sein = a guess about the past</h3>
<p><i>Er <b>wird wohl</b> eine Provision <b>bekommen haben</b>.</i> (= He probably got a commission.)<br><i>Sie <b>wird</b> den Bus <b>verpasst haben</b>. Er <b>wird</b> schon <b>nach Hause gegangen sein</b>.</i></p>
<h3>3 · Future, promise or guess?</h3>
<table><tr><th>meaning</th><th>example</th></tr>
<tr><td>future / promise (Unit 24)</td><td>Ich <b>werde</b> es mir merken.</td></tr>
<tr><td>guess about now</td><td>Das <b>wird</b> teuer <b>sein</b>.</td></tr>
<tr><td>guess about the past</td><td>Er <b>wird</b> es <b>vergessen haben</b>.</td></tr></table>
<p>Context and words like <i>wohl</i> make the difference.</p>`,
      ex: [
        ['f', 'Dann ___ die Frist wohl noch nicht vorbei sein. (werden)', 'wird', 'Guess: wird … sein.'],
        ['f', 'Er wird wohl eine Provision bekommen ___.', 'haben', 'Past guess: participle + haben.'],
        ['f', 'Wo ist Kemal? – Er wird noch bei der Arbeit ___.', 'sein', 'Present guess.'],
        ['f', 'Sie wird den Bus verpasst ___.', 'haben', 'verpassen → haben.'],
        ['f', 'Er wird schon nach Hause gegangen ___.', 'sein', 'gehen → sein.'],
        ['f', 'Das ___ wohl teuer werden. (werden)', 'wird', 'wird … werden.'],
        ['f', 'Die Kinder ___ jetzt wohl schlafen. (werden)', 'werden', 'Plural.'],
        ['m', 'A guess about the present:', 'Er wird wohl krank sein.|Er ist krank gewesen.|Er war krank.', 0, 'wird … sein.'],
        ['m', 'A guess about the past:', 'Sie wird den Termin vergessen haben.|Sie wird den Termin vergessen.|Sie hat den Termin vergessen werden.', 0, 'wird + participle + haben.'],
        ['m', 'Das wird wohl stimmen means:', 'That\'s probably right.|That will become right.|That was right.', 0, 'Guess.'],
        ['o', 'er|wird|wohl|im Stau|stehen', 'Er wird wohl im Stau stehen', 'Guess about now.'],
        ['t', 'He\'s probably still at work.', 'Er wird wohl noch bei der Arbeit sein|Er wird wahrscheinlich noch bei der Arbeit sein|Er ist wohl noch bei der Arbeit', 'wird … sein.']],
      extra: [
        ['f', 'Das Paket wird morgen ___. (ankommen)', 'ankommen', 'Future / guess.'],
        ['f', 'Sie wird wohl den Schlüssel verloren ___.', 'haben', 'haben.'],
        ['f', 'Ihr ___ sicher müde sein. (werden)', 'werdet', 'ihr werdet.'],
        ['f', 'Er wird wohl zu spät aufgestanden ___.', 'sein', 'aufstehen → sein.'],
        ['f', 'Das wird ___ ein Missverständnis sein. (probably)', 'wohl', 'wohl.'],
        ['f', 'Der Vertreter wird gut ___ haben. (verdienen)', 'verdient', 'Participle.'],
        ['m', 'Why isn\'t she answering? – …', 'Sie wird wohl beschäftigt sein.|Sie wird wohl beschäftigt.|Sie ist wohl beschäftigt gewesen werden.', 0, 'wird … sein.'],
        ['m', 'He has probably already left.', 'Er wird schon gegangen sein.|Er wird schon gegangen haben.|Er wird schon gehen sein.', 0, 'gehen → sein.'],
        ['m', 'Which is a promise?', 'Ich werde den Vertrag nicht unterschreiben.|Er wird wohl krank sein.|Sie wird es vergessen haben.', 0, 'ich werde = promise.'],
        ['o', 'sie|wird|den Brief|noch nicht|bekommen haben', 'Sie wird den Brief noch nicht bekommen haben', 'Past guess.'],
        ['o', 'das|wird|wohl|ein Fehler|sein', 'Das wird wohl ein Fehler sein', 'Guess.'],
        ['t', 'He probably got a commission.', 'Er wird wohl eine Provision bekommen haben|Er hat wohl eine Provision bekommen', 'wird … bekommen haben.'],
        ['t', 'That will probably be expensive.', 'Das wird wohl teuer sein|Das wird wohl teuer werden|Das wird wahrscheinlich teuer sein', 'Guess.'],
        ['t', 'She probably missed the bus.', 'Sie wird wohl den Bus verpasst haben|Sie hat wohl den Bus verpasst', 'Past guess.']],
      trans: [['Then the deadline probably won\'t have passed yet.', 'Dann wird die Frist wohl noch nicht vorbei sein'], ['He\'ll probably have got a commission.', 'Er wird wohl eine Provision bekommen haben'], ['She\'s probably still at work.', 'Sie wird wohl noch bei der Arbeit sein|Sie wird noch bei der Arbeit sein'],
        ['He has probably gone home already.', 'Er wird schon nach Hause gegangen sein|Er wird wohl schon nach Hause gegangen sein'], ['That can get expensive.', 'Das kann teuer werden'], ['I\'ll remember that.', 'Das werde ich mir merken|Ich werde mir das merken']] },
    { id: 'ndekl', short: 'den Kunden, dem Kollegen', ecat: 'Cases', title: 'Das Handy eines Kollegen, einen Passanten: n-nouns', goal: 'Recognise and use the masculine nouns that add -n / -en in all cases except the nominative singular.',
      target: 'Kunden Kollegen Passanten Menschen Nachbarn Jungen Herrn Studenten Praktikanten Namen',
      body: `<h3>1 · Some masculine nouns add -(e)n</h3>
<p><i>der Kollege → das Handy <b>eines Kollegen</b> · der Passant → <b>einen Passanten</b> verletzen · der Mensch → <b>einem Menschen</b> helfen</i></p>
<table><tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>Nom.</td><td>der Kunde</td><td>die Kunde<b>n</b></td></tr>
<tr><td>Akk.</td><td>den Kunde<b>n</b></td><td>die Kunde<b>n</b></td></tr>
<tr><td>Dat.</td><td>dem Kunde<b>n</b></td><td>den Kunde<b>n</b></td></tr>
<tr><td>Gen.</td><td>des Kunde<b>n</b></td><td>der Kunde<b>n</b></td></tr></table>
<h3>2 · Which nouns?</h3>
<p>Masculine nouns for people/animals ending in <b>-e</b>: der Kunde, Kollege, Junge, Neffe, Experte, Löwe.<br>Masculine nouns ending in <b>-ent, -ant, -ist, -at, -oge</b>: der Student, Praktikant, Passant, Polizist, Soldat, Biologe.<br>Some others: der Mensch, Nachbar, Herr (den Herr<b>n</b>), Bauer, Bär.</p>
<h3>3 · Special: der Name, der Gedanke, der Glaube</h3>
<p>Genitive adds <b>-ns</b>: <i>des Name<b>ns</b></i>. Otherwise -n: <i>Wie war Ihr Name? Ich habe den Name<b>n</b> vergessen.</i></p>
<h3>4 · In letters: Sehr geehrter Herr Meier – an Herr<b>n</b> Meier</h3>`,
      ex: [
        ['f', 'Sie machen das Handy eines ___ kaputt. (der Kollege)', 'Kollegen', 'Gen. → -n.'],
        ['f', 'Sie verletzen einen ___ mit dem Fahrrad. (der Passant)', 'Passanten', 'Akk. → -en.'],
        ['f', 'Wenn ein ___ verletzt wird, … (der Mensch, Nom.)', 'Mensch', 'Nom. singular: no ending.'],
        ['f', 'Ich habe meinem ___ geholfen. (der Nachbar)', 'Nachbarn', 'Dat. → -n.'],
        ['f', 'Der Verkäufer spricht mit dem ___. (der Kunde)', 'Kunden', 'Dat. → -n.'],
        ['f', 'Bitte schicken Sie den Brief an ___ Meier. (Herr)', 'Herrn', 'an + Akk. → Herrn.'],
        ['f', 'Ich habe den ___ vergessen. (der Name)', 'Namen', 'Akk. → -n.'],
        ['m', 'Kennst du den neuen …?', 'Praktikanten|Praktikant|Praktikantes', 0, 'Akk. → -en.'],
        ['m', 'Das ist das Auto des …', 'Polizisten.|Polizists.|Polizist.', 0, 'Gen. → -en.'],
        ['m', 'Der … ist erst fünf Jahre alt.', 'Junge|Jungen|Jungens', 0, 'Nom. singular.'],
        ['o', 'ich|frage|einen Experten', 'Ich frage einen Experten', 'Akk. → -en.'],
        ['t', 'I\'m helping a colleague.', 'Ich helfe einem Kollegen|Ich helfe einer Kollegin', 'Dat. → -n.']],
      extra: [
        ['f', 'Die Bank berät den ___. (der Kunde)', 'Kunden', 'Akk.'],
        ['f', 'Das ist das Zimmer des ___. (der Student)', 'Studenten', 'Gen.'],
        ['f', 'Wir haben einen neuen ___. (der Kollege)', 'Kollegen', 'Akk.'],
        ['f', 'Der ___ wohnt neben mir. (der Nachbar, Nom.)', 'Nachbar', 'Nom.: no ending.'],
        ['f', 'Ich gebe dem ___ die Hand. (der Herr)', 'Herrn', 'Dat. → -n.'],
        ['f', 'Wie ist die Adresse des ___? (der Mensch)', 'Menschen', 'Gen.'],
        ['m', 'Ich rufe … an.', 'den Experten|den Experte|der Experten', 0, 'Akk.'],
        ['m', 'Wir sprechen über den …', 'Patienten.|Patient.|Patientes.', 0, 'über + Akk.'],
        ['m', 'Which is NOT an n-noun?', 'der Lehrer|der Kunde|der Student', 0, 'Lehrer: normal.'],
        ['o', 'die Versicherung|zahlt|den Schaden|des Nachbarn', 'Die Versicherung zahlt den Schaden des Nachbarn', 'Gen. → -n.'],
        ['o', 'der Vertreter|überzeugt|den Kunden', 'Der Vertreter überzeugt den Kunden', 'Akk.'],
        ['t', 'the phone of a colleague', 'das Handy eines Kollegen', 'Gen.'],
        ['t', 'I don\'t know the man.', 'Ich kenne den Herrn nicht|Ich kenne den Mann nicht', 'den Herrn.'],
        ['t', 'He injured a passer-by.', 'Er hat einen Passanten verletzt|Er verletzte einen Passanten', 'Akk.']],
      trans: [['You break a colleague\'s phone.', 'Sie machen das Handy eines Kollegen kaputt'], ['You injure a passer-by with your bike.', 'Sie verletzen einen Passanten mit dem Fahrrad'], ['The salesman talks to the customer.', 'Der Verkäufer spricht mit dem Kunden'],
        ['I helped my neighbour.', 'Ich habe meinem Nachbarn geholfen'], ['I\'ve forgotten the name.', 'Ich habe den Namen vergessen'], ['Please send it to Mr Meier.', 'Bitte schicken Sie es an Herrn Meier']] },
    { id: 'werdenrev', short: 'werden: 4 uses', ecat: 'Verb forms', title: 'Werden: become, future, passive, würde', goal: 'Recognise and use all four meanings of werden.',
      target: 'wird werden wurde geworden worden würde',
      body: `<h3>1 · Four jobs of one verb</h3>
<table><tr><th>use</th><th>structure</th><th>example</th></tr>
<tr><td>become</td><td>werden + noun / adjective</td><td>Das kann teuer <b>werden</b>. Sie <b>wird</b> Ärztin.</td></tr>
<tr><td>future / guess</td><td>werden + infinitive</td><td>Ich <b>werde</b> darauf <b>verzichten</b>. Das <b>wird</b> wohl stimmen.</td></tr>
<tr><td>passive</td><td>werden + participle</td><td>Wenn ein Mensch <b>verletzt wird</b>, … Bei Ihnen <b>wird eingebrochen</b>.</td></tr>
<tr><td>Konjunktiv II</td><td>würde + infinitive</td><td>Ich <b>würde</b> die Angebote <b>vergleichen</b>.</td></tr></table>
<h3>2 · Past forms</h3>
<p>become: <i>Es <b>wurde</b> teuer. Es ist teuer <b>geworden</b>.</i><br>passive: <i>Der Vertrag <b>wurde</b> widerrufen. Er ist widerrufen <b>worden</b>.</i></p>
<p><b>geworden</b> = became · <b>worden</b> = passive (Unit 27).</p>
<h3>3 · How to recognise</h3>
<p>Look at the <b>end</b> of the sentence: adjective/noun → become; infinitive → future/guess; participle → passive; würde → hypothetical/polite.</p>`,
      ex: [
        ['m', 'Das kann teuer werden. – Which use?', 'become|future|passive', 0, 'werden + adjective.'],
        ['m', 'Ich werde darauf verzichten. – Which use?', 'future|become|passive', 0, 'werden + infinitive.'],
        ['m', 'Wenn ein Mensch verletzt wird … – Which use?', 'passive|future|become', 0, 'werden + participle.'],
        ['m', 'Ich würde die Angebote vergleichen. – Which use?', 'Konjunktiv II (advice)|passive|become', 0, 'würde + infinitive.'],
        ['f', 'Es ist sehr teuer ___. (become, Perfekt)', 'geworden', 'become → geworden.'],
        ['f', 'Der Vertrag ist widerrufen ___. (passive, Perfekt)', 'worden', 'passive → worden.'],
        ['f', 'Meine Tochter ___ nächstes Jahr zehn. (werden)', 'wird', 'become.'],
        ['f', 'Ich ___ an Ihrer Stelle nicht sofort unterschreiben. (Konj. II)', 'würde', 'Advice.'],
        ['f', 'Letztes Jahr ___ bei uns eingebrochen. (passive, Präteritum)', 'wurde', 'wurde + participle.'],
        ['m', 'Er ist Lehrer …', 'geworden.|worden.|werden.', 0, 'become → geworden.'],
        ['o', 'ich|würde|eine Haftpflichtversicherung|abschließen', 'Ich würde eine Haftpflichtversicherung abschließen', 'würde + infinitive.'],
        ['t', 'It got cold.', 'Es wurde kalt|Es ist kalt geworden', 'become, past.']],
      extra: [
        ['f', 'Die Versicherung ___ immer teurer. (werden)', 'wird', 'become.'],
        ['f', 'Ihr Antrag ___ gerade bearbeitet. (passive)', 'wird', 'Passive.'],
        ['f', '___ Sie mir bitte helfen? (Konj. II, polite)', 'Würden', 'Polite.'],
        ['f', 'Nach dem Gespräch ___ er ganz ruhig. (become, Präteritum)', 'wurde', 'became.'],
        ['f', 'Wir ___ nächste Woche umziehen. (future)', 'werden', 'Future.'],
        ['f', 'Das Fahrrad ist gestohlen ___. (passive, Perfekt)', 'worden', 'worden.'],
        ['m', 'Das Problem wurde gelöst. – Which use?', 'passive (past)|become (past)|future', 0, 'wurde + participle.'],
        ['m', 'Sie ist krank geworden. – Which use?', 'become|passive|future', 0, 'geworden.'],
        ['m', 'Er wird es wohl vergessen haben. – Which use?', 'guess about the past|passive|become', 0, 'wird + participle + haben.'],
        ['o', 'das Handy|wurde|aus Versehen|kaputt gemacht', 'Das Handy wurde aus Versehen kaputt gemacht', 'Passive past.'],
        ['o', 'es|ist|schon|spät|geworden', 'Es ist schon spät geworden', 'become.'],
        ['t', 'I would compare the offers.', 'Ich würde die Angebote vergleichen', 'würde.'],
        ['t', 'My son wants to become a doctor.', 'Mein Sohn will Arzt werden|Mein Sohn möchte Arzt werden', 'become.'],
        ['t', 'The car was stolen.', 'Das Auto wurde gestohlen|Das Auto ist gestohlen worden', 'Passive.']],
      trans: [['That can get expensive.', 'Das kann teuer werden'], ['I\'ll do without it for now.', 'Ich werde erst mal darauf verzichten|Ich werde erst einmal darauf verzichten'], ['If someone is injured …', 'Wenn ein Mensch verletzt wird|Wenn jemand verletzt wird'],
        ['I would compare the offers.', 'Ich würde die Angebote vergleichen'], ['It has become very expensive.', 'Es ist sehr teuer geworden|Das ist sehr teuer geworden'], ['The contract has been cancelled.', 'Der Vertrag ist widerrufen worden|Der Vertrag wurde widerrufen|Der Vertrag ist gekündigt worden']] }
  ],
  roleplay: { title: 'Calling the insurance about damage', role: 'You are Frau Lorenz from the claims department of a private liability insurance company. The learner calls because they accidentally knocked over a colleague\'s laptop at work, and the screen is broken. Ask for: policy number, date, what exactly happened, the value and age of the laptop, whether there were witnesses, and whether there is a cost estimate. Explain the next steps: send photos, a repair estimate and the colleague\'s contact details. Use Sie.', start: 'Schadenabteilung, Lorenz, guten Tag. Was kann ich für Sie tun?' },
  writing: { title: 'Withdrawing from a contract', prompt: 'Sie haben vor fünf Tagen an der Haustür einen Vertrag für eine Unfallversicherung unterschrieben. Jetzt möchten Sie den Vertrag widerrufen. Schreiben Sie einen Brief (90–110 Wörter): Vertragsnummer und Datum, Widerruf, Grund (optional), Bitte um Bestätigung und darum, kein Geld abzubuchen.',
    model: 'Widerruf des Vertrags Nr. 2026-44871\nSehr geehrte Damen und Herren,\nam 3. März 2026 habe ich an meiner Haustür mit Ihrem Vertreter, Herrn Wolf, einen Vertrag über eine Unfallversicherung abgeschlossen.\nHiermit widerrufe ich diesen Vertrag fristgerecht innerhalb von vierzehn Tagen. Nach einer unabhängigen Beratung bei der Verbraucherzentrale bin ich zu dem Ergebnis gekommen, dass ich diese Versicherung nicht brauche.\nIch bitte Sie, mir den Widerruf schriftlich zu bestätigen. Bitte buchen Sie keine Beiträge von meinem Konto ab. Sollte bereits ein Betrag abgebucht worden sein, überweisen Sie ihn bitte umgehend zurück.\nMit freundlichen Grüßen\nKemal Aydın',
    rubric: [['I named the contract (number, date, place).', 'I clearly withdrew (Hiermit widerrufe ich …).', 'I asked for written confirmation.', 'I asked them not to take money / to pay it back.', 'Formal letter style.'], 'Use a passive or werden form (Sollte … abgebucht worden sein).'] },
  transfer: { title: 'At the bank: a payment problem', who: 'Herr Schmitt, a bank adviser',
    sit: 'Two direct debits from your account bounced this month because there wasn\'t enough money – your salary came late. Now the bank has charged fees, and your phone company sent a reminder. You go to the bank to find a solution.',
    goals: ['Explain the situation and why it happened', 'Ask about the fees and possible solutions (overdraft, instalments)', 'React to his suggestion and make a sensible decision'],
    open: 'Guten Tag. Nehmen Sie Platz. Was kann ich für Sie tun?',
    twist: 'Ich könnte Ihnen einen Dispositionskredit von 1.000 Euro einrichten. Aber Vorsicht: Die Zinsen dafür sind sehr hoch, über zwölf Prozent im Jahr.',
    m1: 'Guten Tag. Diesen Monat sind zwei Lastschriften zurückgegangen, weil mein Gehalt zu spät gekommen ist. Jetzt wurden mir Gebühren berechnet. Das wird wohl ein Missverständnis sein, denn normalerweise ist immer genug Geld auf dem Konto.',
    m2: 'Zwölf Prozent ist viel. Ich würde lieber auf den Dispo verzichten. Könnten Sie die Gebühren vielleicht dieses Mal erstatten? Und ich werde meinen Arbeitgeber fragen, ob das Gehalt in Zukunft pünktlich kommt.',
    conv: [[0, 'Guten Tag. Nehmen Sie Platz. Was kann ich für Sie tun?', 'Hello. Have a seat. What can I do for you?'],
      [1, 'Guten Tag. Diesen Monat sind zwei Lastschriften zurückgegangen.', 'Hello. This month two direct debits bounced.'],
      [0, 'Ich sehe es. Es war nicht genug Geld auf dem Konto.', 'I can see it. There wasn\'t enough money in the account.'],
      [1, 'Ja, weil mein Gehalt zu spät gekommen ist. Jetzt wurden mir Gebühren berechnet.', 'Yes, because my salary came late. Now I\'ve been charged fees.'],
      [0, 'Richtig, für jede Rücklastschrift drei Euro fünfzig.', 'That\'s right, 3.50 euros for each returned debit.'],
      [1, 'Und die Telefongesellschaft hat mir auch eine Mahnung geschickt.', 'And the phone company sent me a reminder too.'],
      [0, 'Das wird wohl noch eine Gebühr von ihr sein. Bezahlen Sie die Rechnung am besten sofort.', 'That will probably be another fee from them. It\'s best to pay the bill straight away.'],
      [1, 'Wie kann ich so etwas in Zukunft vermeiden?', 'How can I avoid something like this in future?'],
      [0, 'Ich könnte Ihnen einen Dispositionskredit einrichten, bis 1.000 Euro.', 'I could set up an overdraft for you, up to 1,000 euros.'],
      [1, 'Was kostet das?', 'What does that cost?'],
      [0, 'Die Zinsen sind leider hoch, über zwölf Prozent im Jahr.', 'Unfortunately the interest is high, over twelve percent a year.'],
      [1, 'Das ist viel. Ich würde lieber darauf verzichten. Könnten Sie die Gebühren dieses Mal erstatten?', 'That\'s a lot. I\'d rather do without. Could you refund the fees this time?'],
      [0, 'Da Sie sonst nie Probleme hatten, mache ich das gern als Ausnahme.', 'Since you\'ve never had problems before, I\'ll gladly do that as an exception.'],
      [1, 'Vielen Dank! Ich werde meinen Arbeitgeber fragen, warum das Gehalt so spät kam.', 'Thank you very much! I\'ll ask my employer why the salary came so late.'],
      [0, 'Gute Idee. Und vielleicht legen Sie sich eine kleine Reserve auf einem Sparkonto an.', 'Good idea. And maybe you could build up a small reserve in a savings account.']] },
  talk: {
    quick: [
      ['Welche Versicherungen halten Sie für wichtig?', 'Which insurance do you think is important?', 'Ich halte die Haftpflichtversicherung für am wichtigsten, weil Schäden sehr teuer werden können.'],
      ['Haben Sie schon einmal einen Vertrag unterschrieben, den Sie bereut haben?', 'Have you ever signed a contract that you regretted?', 'Ja, einen Handyvertrag. Ich hätte die Bedingungen genauer lesen sollen.'],
      ['Was würden Sie einem Freund raten, der Schulden hat?', 'What would you advise a friend who has debts?', 'Ich würde ihm raten, sofort zur Schuldnerberatung zu gehen und keine Briefe ungeöffnet liegen zu lassen.']],
    twist: { say: 'Ach, übrigens: Der Vertreter hat angerufen. Er sagt, die Frist für den Widerruf ist schon vorbei.', en: 'Oh, by the way: the salesman called. He says the deadline for withdrawal has already passed.', opts: [
      ['Das glaube ich nicht. Der Vertrag wurde vor zehn Tagen unterschrieben, also habe ich noch vier Tage.', true, 'You react and check the facts.'],
      ['Das wird wohl ein Trick sein. Ich frage lieber noch einmal bei der Verbraucherzentrale nach.', true, 'You react carefully and plan to check.'],
      ['Dann muss ich die Versicherung wohl behalten.', false, 'Not true: 14 days from signing, so there is still time.']] },
    talk: { who: 'Herr Fuchs, consumer adviser', start: 'a', nodes: {
      a: ['Wie kann ich Ihnen helfen?', 'How can I help you?', 'Ein Vertreter wollte mir vier Versicherungen verkaufen.',
        [[['versicherung', 'vertreter', 'vertrag', 'verkaufen', 'unterschrieben'], 'Haben Sie schon etwas unterschrieben?', 'Have you signed anything yet?', 'b']], 0],
      b: ['Haben Sie etwas unterschrieben?', 'Have you signed anything?', 'Ja, leider eine Handyversicherung.',
        [[['ja', 'leider', 'unterschrieben', 'handy', 'unfall'], 'Keine Sorge, Sie können den Vertrag innerhalb von vierzehn Tagen widerrufen.', 'Don\'t worry, you can withdraw from the contract within 14 days.', 'c'],
         [['nein', 'nichts', 'noch nicht'], 'Sehr gut! Unterschreiben Sie nichts sofort.', 'Very good! Don\'t sign anything straight away.', 'c']], 0],
      c: ['Welche Versicherung brauchen Sie wirklich?', 'Which insurance do you really need?', 'Ich glaube, eine Haftpflichtversicherung.',
        [[['haftpflicht', 'haftpflichtversicherung'], 'Genau, das ist die wichtigste. Vergleichen Sie die Angebote.', 'Exactly, that\'s the most important. Compare the offers.', 'z'],
         [['hausrat', 'handy', 'unfall', 'alle'], 'Das hängt davon ab. Am wichtigsten ist die Haftpflichtversicherung.', 'That depends. The most important is liability insurance.', 'z']], 0],
      z: ['Viel Erfolg!', 'Good luck!'] } },
    chunks: [['Das hängt davon ab, ob / wie …', 'That depends on whether / how …', 'conditions'], ['Ich würde an Ihrer Stelle …', 'If I were you, I would …', 'advice'], ['Das wird wohl … sein.', 'That will probably be …', 'guessing'], ['Hiermit widerrufe ich …', 'I hereby withdraw from …', 'contracts'], ['Achten Sie auf …', 'Pay attention to …', 'warnings'], ['Das werde ich mir merken.', 'I\'ll remember that.', 'thanking']]
  },
  task: ['speak', 'I can give advice about insurance and contracts.', 'Your cousin has just arrived in Germany and a salesman wants to sell him three insurance policies. Give him advice in 60–90 seconds.', ['Which insurance is important and why (werden: Das kann teuer werden)', 'What to be careful about (Provision, Widerruf, 14 Tage)', 'What you would do (Ich würde …) and a guess (Er wird wohl …)'], 'Hör mal, unterschreib bitte nichts sofort! Der Vertreter wird wohl eine Provision bekommen, deshalb will er dir so viel verkaufen. Wirklich wichtig ist nur die private Haftpflichtversicherung. Wenn du aus Versehen etwas kaputt machst oder einen Menschen verletzt, kann das sehr teuer werden. Die kostet nur etwa fünfzig Euro im Jahr. Eine Hausratversicherung brauchst du am Anfang nicht, du hast ja noch kaum Möbel. Ich würde die Angebote im Internet vergleichen. Und wenn du schon unterschrieben hast: Du kannst den Vertrag innerhalb von vierzehn Tagen widerrufen.'],
  gloss: { fuchs: '(name)', kemal: '(name)', aydın: '(name)', umgezogen: 'moved house', 'gleich vier': 'four at once', verkaufen: 'sell', unfallversicherung: 'accident insurance', handyversicherung: 'phone insurance', 'keine sorge': 'don\'t worry', haustür: 'front door', innerhalb: 'within', frist: 'deadline', musterschreiben: 'template letter', einschreiben: 'registered post', privat: 'private', 'kaputt machen': 'break', hunderttausende: 'hundreds of thousands', 'achten sie auf': 'pay attention to', vertreter: 'salesman', möbel: 'furniture', geräte: 'appliances', 'nicht unbedingt': 'not necessarily', laptop: 'laptop', wert: 'value', ehrliche: 'honest' },
  dictation: [['Dann wird die Frist wohl noch nicht vorbei sein.', 'Then the deadline probably hasn\'t passed yet.'], ['Er wird wohl eine Provision bekommen haben.', 'He probably got a commission.'], ['Wenn Sie das Handy eines Kollegen kaputt machen, zahlt die Versicherung.', 'If you break a colleague\'s phone, the insurance pays.'], ['Das hängt davon ab, wie wertvoll Ihre Sachen sind.', 'That depends on how valuable your things are.']]
});

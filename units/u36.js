/* Unit 36 · Mobilität und Verkehr (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u36', level: 'B1', title: 'Mobilität und Verkehr', en: 'Mobility and transport', boss: '🚲',
  goal: 'Compare ways of travelling, discuss pros and cons (Goethe B1 speaking part 3), and use the passive with modal verbs (muss repariert werden), nominal style (die Nutzung des Busses) and statt / ohne … zu.',
  culture: "Most Germans live within walking distance of a bus or tram stop, and in cities you can usually get by without a car. The Deutschlandticket covers all local and regional transport nationwide for a monthly fee; many employers subsidise it (Jobticket). Cycling is popular and taken seriously: cyclists must use cycle paths where marked, need lights at night, and can be fined for riding on the pavement or using a phone. If you have a driving licence from a non-EU country, it is usually valid for six months after you register your residence; after that you need a German licence – sometimes with a theory and practical test. Car sharing and e-scooters are common in cities. Important: drink-driving limits are strict (0.5 per mille, 0.0 for new drivers).",
  dialogue: { id: 'pendeln', title: 'Car, bike or train?', who: ['Tom', 'Fatma'], lines: [
    [0, 'Fatma, du siehst müde aus. Alles in Ordnung?'],
    [1, 'Ach, ich stand heute Morgen wieder eine Stunde im Stau. Statt pünktlich im Büro zu sein, kam ich zu spät zur Besprechung.'],
    [0, 'Das kenne ich. Deshalb fahre ich seit letztem Jahr mit dem Zug und dem Rad. Ohne Auto zu leben, war am Anfang komisch, aber jetzt finde ich es super.'],
    [1, 'Wie machst du das genau?'],
    [0, 'Ich fahre mit dem Rad zum Bahnhof, nehme es im Zug mit und fahre die letzten zwei Kilometer wieder mit dem Rad. Das dauert zwar zehn Minuten länger, aber ich bin entspannter.'],
    [1, 'Und das Fahrrad muss nicht extra bezahlt werden?'],
    [0, 'Doch, man braucht eine Fahrradkarte. Aber mit dem Jobticket ist das trotzdem viel billiger als mit dem Auto.'],
    [1, 'Bei uns in der Firma gibt es kein Jobticket. Das müsste eigentlich mal eingeführt werden.'],
    [0, 'Sprich doch mit dem Betriebsrat! Bei uns wurde es letztes Jahr eingeführt, nachdem viele Kollegen danach gefragt hatten.'],
    [1, 'Gute Idee. Aber ehrlich gesagt brauche ich das Auto auch für die Kinder. Sie müssen nachmittags zum Fußball und zur Musikschule gebracht werden.'],
    [0, 'Das verstehe ich. Mit Kindern ist das schwieriger. Gibt es keinen Bus dorthin?'],
    [1, 'Doch, aber nur jede Stunde. Und die Kinder sind erst acht und zehn.'],
    [0, 'Vielleicht kann man Fahrgemeinschaften mit anderen Eltern bilden? Dann muss nicht jeder jeden Tag fahren.'],
    [1, 'Das ist ein guter Vorschlag. Darüber habe ich noch gar nicht nachgedacht.'],
    [0, 'Und für den Weg zur Arbeit könntest du ja mal einen Monat lang den Zug testen, statt sofort das Auto zu verkaufen.'],
    [1, 'Hm. Der Zug fährt aber oft nicht pünktlich. Letzte Woche wurde meine Verbindung zweimal gestrichen.'],
    [0, 'Das stimmt, die Bahn ist nicht perfekt. Aber im Zug kann man wenigstens lesen oder arbeiten, statt nur auf die Straße zu schauen.'],
    [1, 'Da hast du recht. Und die Benzinkosten sind in den letzten Monaten auch enorm gestiegen.'],
    [0, 'Eben. Probier es einfach aus! Wenn es nicht klappt, kannst du immer noch zurück zum Auto.'],
    [1, 'Okay, ich teste es ab nächster Woche. Aber nur, wenn du mir die besten Verbindungen zeigst!']],
    qs: [["Why is Fatma tired?", "She was stuck in a traffic jam for an hour|She worked all night|Her children were ill", 0], ["How does Tom get to work?", "By bike and train|By car|On foot", 0],
      ["Why does Fatma need her car in the afternoon?", "To take her children to football and music school|To go shopping|For her job", 0], ["What does Tom suggest for the children's journeys?", "Car-sharing with other parents|Taking a taxi|Moving house", 0]],
    qsDE: [["Warum ist Fatma müde?", "Sie stand eine Stunde im Stau|Sie hat die ganze Nacht gearbeitet|Ihre Kinder waren krank"], ["Wie kommt Tom zur Arbeit?", "Mit dem Rad und dem Zug|Mit dem Auto|Zu Fuß"],
      ["Warum braucht Fatma nachmittags das Auto?", "Um die Kinder zum Fußball und zur Musikschule zu bringen|Zum Einkaufen|Für ihre Arbeit"], ["Was schlägt Tom für die Kinder vor?", "Fahrgemeinschaften mit anderen Eltern|Ein Taxi|Umziehen"]] },
  text: { id: 'verkehrswende', title: 'Mobilität auf dem Land und in der Stadt', text: `Die Diskussion über die sogenannte Verkehrswende wird in Deutschland seit Jahren geführt. Gemeint ist die Veränderung des Verkehrs weg vom Auto und hin zu Bus, Bahn, Fahrrad und Fußwegen. Doch die Bedingungen für die Menschen sind sehr unterschiedlich – je nachdem, ob sie in der Stadt oder auf dem Land wohnen.
In Großstädten ist der Umstieg vergleichsweise einfach. Busse und Bahnen fahren oft im Zehn-Minuten-Takt, Radwege werden ausgebaut, und Carsharing-Angebote können per App gebucht werden. Viele junge Menschen machen deshalb gar keinen Führerschein mehr. Ohne eigenes Auto zu leben, ist in der Stadt nicht nur möglich, sondern oft auch billiger und schneller.
Auf dem Land sieht die Situation ganz anders aus. In vielen Dörfern fährt der Bus nur zwei- oder dreimal am Tag, am Wochenende manchmal gar nicht. Wer dort zur Arbeit, zum Arzt oder zum Einkaufen muss, ist auf das Auto angewiesen. Für ältere Menschen, die nicht mehr selbst fahren können, ist das ein großes Problem.
Um die Lage zu verbessern, werden neue Ideen getestet. In einigen Regionen können Rufbusse per Telefon oder App bestellt werden. Sie fahren keine festen Strecken, sondern holen die Fahrgäste direkt zu Hause ab. Außerdem werden Mitfahrbänke aufgestellt: Wer sich darauf setzt, zeigt, dass er mitgenommen werden möchte.
Experten sind sich einig, dass die Verkehrswende nur gelingen kann, wenn die Alternativen zum Auto attraktiv sind. Statt Autofahrer zu bestrafen, müsse man den Nahverkehr verbessern. Für die Finanzierung von Bus und Bahn auf dem Land müssten Bund, Länder und Gemeinden mehr Geld zur Verfügung stellen.`,
    easy: `Viele Menschen in Deutschland sprechen über die „Verkehrswende". Das heißt: weniger Autos, mehr Bus, Bahn und Fahrrad. Aber in der Stadt und auf dem Land ist die Situation sehr verschieden.
In großen Städten ist es einfach: Busse und Bahnen fahren oft, es gibt viele Radwege und Carsharing. Viele junge Leute haben gar kein Auto mehr.
Auf dem Land ist es schwer. Der Bus fährt oft nur zwei- oder dreimal am Tag. Man braucht ein Auto. Für ältere Menschen ist das ein Problem.
Es gibt neue Ideen: Rufbusse kann man per Telefon bestellen. Sie holen die Leute zu Hause ab. Und es gibt Mitfahrbänke: Wer dort sitzt, möchte mitgenommen werden.
Experten sagen: Bus und Bahn müssen besser werden. Dafür braucht man mehr Geld.`,
    gloss: 'sogenannte:so-called;verkehrswende:transport transition;geführt:conducted;gemeint:meant;veränderung:change;hin zu:towards;fußwegen:footpaths;bedingungen:conditions;je nachdem:depending on;umstieg:switch;vergleichsweise:comparatively;takt:interval;ausgebaut:expanded;gebucht:booked;führerschein:driving licence;dörfern:villages;angewiesen auf:dependent on;lage:situation;rufbusse:on-demand buses;festen strecken:fixed routes;fahrgäste:passengers;mitfahrbänke:ride-sharing benches;aufgestellt:set up;sind sich einig:agree;gelingen:succeed;attraktiv:attractive;bestrafen:punish;nahverkehr:local transport;finanzierung:funding;gemeinden:municipalities;zur verfügung stellen:provide',
    qs: [["What does Verkehrswende mean?", "A shift away from the car to public transport, bikes and walking|Building more roads|Cheaper petrol", 0], ["Why do many young city people not get a driving licence?", "Living without a car is possible and often cheaper|They are not allowed|It's too difficult", 0],
      ["What is a Rufbus?", "A bus you order by phone or app that picks you up at home|A night bus|A school bus", 0], ["What do experts say is needed?", "Attractive alternatives and better local transport|Punishing drivers|More car parks", 0]],
    qsDE: [["Was bedeutet Verkehrswende?", "Weg vom Auto, hin zu Bus, Bahn, Rad und Fußwegen|Mehr Straßen bauen|Billigeres Benzin"], ["Warum machen viele junge Städter keinen Führerschein?", "Ohne Auto zu leben ist möglich und oft billiger|Sie dürfen nicht|Es ist zu schwer"],
      ["Was ist ein Rufbus?", "Ein Bus, den man per Telefon oder App bestellt und der einen zu Hause abholt|Ein Nachtbus|Ein Schulbus"], ["Was ist laut Experten nötig?", "Attraktive Alternativen und ein besserer Nahverkehr|Autofahrer bestrafen|Mehr Parkplätze"]] },
  words: `der Stau|traffic jam|ich stand heute Morgen wieder eine Stunde im [Stau].|I was stuck in a traffic jam again for an hour this morning.
statt … zu|instead of (doing)|[Statt] pünktlich im Büro [zu] sein, kam ich zu spät zur Besprechung.|Instead of being at the office on time, I was late for the meeting.
die Besprechung|meeting|kam ich zu spät zur [Besprechung].|I was late for the meeting.
ohne … zu|without (doing)|[Ohne] Auto [zu] leben, war am Anfang komisch|Living without a car felt strange at first
komisch|strange, funny|Ohne Auto zu leben, war am Anfang [komisch]|Living without a car felt strange at first
entspannt|relaxed|aber ich bin [entspannter].|but I'm more relaxed.
das Jobticket|job ticket (employer-subsidised pass)|Aber mit dem [Jobticket] ist das trotzdem viel billiger als mit dem Auto.|But with the job ticket it's still much cheaper than by car.
einführen|to introduce|Das müsste eigentlich mal [eingeführt] werden.|That really ought to be introduced.
der Betriebsrat|works council|Sprich doch mit dem [Betriebsrat]!|Why don't you talk to the works council!
die Fahrgemeinschaft|car pool|Vielleicht kann man [Fahrgemeinschaften] mit anderen Eltern bilden?|Maybe you could set up car pools with other parents?
bilden|to form|Vielleicht kann man Fahrgemeinschaften mit anderen Eltern [bilden]?|Maybe you could set up car pools with other parents?
testen|to test, to try|könntest du ja mal einen Monat lang den Zug [testen]|you could try the train for a month
die Verbindung|connection|Letzte Woche wurde meine [Verbindung] zweimal gestrichen.|Last week my connection was cancelled twice.
streichen|to cancel; to paint|Letzte Woche wurde meine Verbindung zweimal [gestrichen].|Last week my connection was cancelled twice.
wenigstens|at least|Aber im Zug kann man [wenigstens] lesen oder arbeiten|But on the train you can at least read or work
die Benzinkosten|petrol costs|Und die [Benzinkosten] sind in den letzten Monaten auch enorm gestiegen.|And petrol costs have also risen enormously in recent months.
enorm|enormous(ly)|Und die Benzinkosten sind in den letzten Monaten auch [enorm] gestiegen.|And petrol costs have also risen enormously in recent months.
ausprobieren|to try out|[Probier] es einfach [aus]!|Just try it out!
die Veränderung|change|Gemeint ist die [Veränderung] des Verkehrs weg vom Auto|What is meant is the change in transport away from the car
die Bedingung|condition|Doch die [Bedingungen] für die Menschen sind sehr unterschiedlich|But the conditions for people are very different
je nachdem|depending on|[je nachdem], ob sie in der Stadt oder auf dem Land wohnen.|depending on whether they live in the city or the country.
der Umstieg|switch, change|In Großstädten ist der [Umstieg] vergleichsweise einfach.|In big cities the switch is comparatively easy.
vergleichsweise|comparatively|In Großstädten ist der Umstieg [vergleichsweise] einfach.|In big cities the switch is comparatively easy.
der Führerschein|driving licence|Viele junge Menschen machen deshalb gar keinen [Führerschein] mehr.|Many young people therefore don't take a driving test any more.
angewiesen sein auf|to depend on|ist auf das Auto [angewiesen].|is dependent on the car.
die Lage|situation|Um die [Lage] zu verbessern, werden neue Ideen getestet.|To improve the situation, new ideas are being tested.
bestellen|to order|In einigen Regionen können Rufbusse per Telefon oder App [bestellt] werden.|In some regions on-demand buses can be ordered by phone or app.
der Fahrgast|passenger|sondern holen die [Fahrgäste] direkt zu Hause ab.|but pick passengers up directly at home.
mitnehmen|to take along, to give a lift|zeigt, dass er [mitgenommen] werden möchte.|shows that they would like to be given a lift.
sich einig sein|to agree|Experten sind [sich] [einig], dass die Verkehrswende nur gelingen kann|Experts agree that the transport transition can only succeed
gelingen|to succeed|dass die Verkehrswende nur [gelingen] kann, wenn die Alternativen zum Auto attraktiv sind.|that the transport transition can only succeed if the alternatives to the car are attractive.
bestrafen|to punish|Statt Autofahrer zu [bestrafen], müsse man den Nahverkehr verbessern.|Instead of punishing drivers, local transport must be improved.
zur Verfügung stellen|to provide, to make available|müssten Bund, Länder und Gemeinden mehr Geld [zur Verfügung] stellen.|the federal government, states and municipalities would have to provide more money.`,
  grammar: [
    { id: 'passivmodal', short: 'muss repariert werden', ecat: 'Verb forms', title: 'Das müsste eingeführt werden: the passive with modal verbs', goal: 'Say what must, can or should be done with modal verb + participle + werden.',
      target: 'muss gebracht werden kann bestellt werden müsste eingeführt werden können gebucht werden soll gebaut werden',
      body: `<h3>1 · Form: modal verb + Partizip II + werden (at the end)</h3>
<p><i>Die Kinder <b>müssen</b> zum Fußball <b>gebracht werden</b>. Rufbusse <b>können</b> per App <b>bestellt werden</b>. Das <b>müsste</b> mal <b>eingeführt werden</b>.</i></p>
<table><tr><th>active</th><th>passive with modal</th></tr>
<tr><td>Man muss das Fahrrad bezahlen.</td><td>Das Fahrrad <b>muss</b> bezahlt <b>werden</b>.</td></tr>
<tr><td>Man kann die Tickets online kaufen.</td><td>Die Tickets <b>können</b> online gekauft <b>werden</b>.</td></tr>
<tr><td>Man sollte den Nahverkehr verbessern.</td><td>Der Nahverkehr <b>sollte</b> verbessert <b>werden</b>.</td></tr></table>
<h3>2 · Past</h3>
<p><i>Der Zug <b>musste</b> gestoppt <b>werden</b>. Das <b>konnte</b> nicht geklärt <b>werden</b>.</i></p>
<h3>3 · In a subordinate clause: modal at the very end</h3>
<p><i>…, dass die Kinder zum Training gebracht werden <b>müssen</b>.</i></p>
<h3>4 · Konjunktiv II for suggestions</h3>
<p><i>Das <b>müsste</b> eingeführt werden. Das <b>sollte</b> geändert werden. Das <b>könnte</b> besser organisiert werden.</i></p>`,
      ex: [
        ['f', 'Die Kinder müssen zum Fußball gebracht ___.', 'werden', 'Modal + participle + werden.'],
        ['f', 'Das müsste eigentlich mal ___ werden. (einführen)', 'eingeführt', 'Participle.'],
        ['f', 'Rufbusse ___ per App bestellt werden. (können)', 'können', 'Plural modal.'],
        ['f', 'Das Fahrrad muss extra ___ werden. (bezahlen)', 'bezahlt', 'bezahlen → bezahlt.'],
        ['f', 'Der Nahverkehr ___ verbessert werden. (sollte)', 'sollte', 'Suggestion.'],
        ['f', 'Carsharing-Angebote können per App ___ werden. (buchen)', 'gebucht', 'Participle.'],
        ['f', 'Ich weiß, dass die Kinder abgeholt werden ___. (müssen)', 'müssen', 'Clause: modal last.'],
        ['m', 'Passive of: Man muss den Antrag online stellen.', 'Der Antrag muss online gestellt werden.|Der Antrag muss online stellen werden.|Der Antrag wird online gestellt müssen.', 0, 'Modal + participle + werden.'],
        ['m', 'The train had to be stopped.', 'Der Zug musste gestoppt werden.|Der Zug musste gestoppt worden.|Der Zug wurde stoppen müssen.', 0, 'musste … werden.'],
        ['m', 'Tickets … am Automaten gekauft werden.', 'können|kann|könnt', 0, 'Tickets = plural.'],
        ['o', 'das Jobticket|sollte|bei uns|eingeführt werden', 'Das Jobticket sollte bei uns eingeführt werden', 'Modal second, participle + werden last.'],
        ['t', 'The tickets can be bought online.', 'Die Tickets können online gekauft werden|Die Fahrkarten können online gekauft werden', 'können … gekauft werden.']],
      extra: [
        ['f', 'Die Straße muss dringend ___ werden. (reparieren)', 'repariert', 'Participle.'],
        ['f', 'Hier darf nicht geparkt ___.', 'werden', 'darf … werden.'],
        ['f', 'Das Problem konnte nicht gelöst ___.', 'werden', 'Past modal passive.'],
        ['f', 'Fahrräder ___ im Zug mitgenommen werden. (dürfen)', 'dürfen', 'dürfen.'],
        ['f', 'Mehr Radwege müssten ___ werden. (bauen)', 'gebaut', 'Participle.'],
        ['f', 'Er sagt, dass die Linie eingestellt werden ___. (soll)', 'soll', 'Clause.'],
        ['m', 'Bikes must not be parked here.', 'Fahrräder dürfen hier nicht abgestellt werden.|Fahrräder dürfen hier nicht abstellen werden.|Fahrräder werden hier nicht abgestellt dürfen.', 0, 'dürfen … werden.'],
        ['m', 'Suggestion:', 'Die Busse könnten öfter eingesetzt werden.|Die Busse werden öfter eingesetzt.|Die Busse wurden öfter eingesetzt.', 0, 'könnten … werden.'],
        ['m', 'Ich glaube, dass mehr investiert …', 'werden muss.|muss werden.|werden musst.', 0, 'Clause order.'],
        ['o', 'die Kinder|müssen|nachmittags|abgeholt werden', 'Die Kinder müssen nachmittags abgeholt werden', 'Modal passive.'],
        ['o', 'der Rufbus|kann|per Telefon|bestellt werden', 'Der Rufbus kann per Telefon bestellt werden', 'Modal passive.'],
        ['t', 'That should be changed.', 'Das sollte geändert werden|Das müsste geändert werden', 'sollte … geändert werden.'],
        ['t', 'Bikes may be taken on the train.', 'Fahrräder dürfen im Zug mitgenommen werden|Fahrräder können im Zug mitgenommen werden', 'dürfen … werden.'],
        ['t', 'The road had to be closed.', 'Die Straße musste gesperrt werden', 'musste … werden.']],
      trans: [['The children have to be taken to football.', 'Die Kinder müssen zum Fußball gebracht werden'], ['That really ought to be introduced.', 'Das müsste eigentlich eingeführt werden|Das müsste eigentlich mal eingeführt werden'], ['On-demand buses can be ordered by app.', 'Rufbusse können per App bestellt werden'],
        ['Local transport should be improved.', 'Der Nahverkehr sollte verbessert werden|Der Nahverkehr müsste verbessert werden'], ['Does the bike have to be paid for?', 'Muss das Fahrrad bezahlt werden|Muss das Fahrrad extra bezahlt werden'], ['The problem couldn\'t be solved.', 'Das Problem konnte nicht gelöst werden']] },
    { id: 'nominal', short: 'die Nutzung des Busses', ecat: 'Words', title: 'Die Veränderung des Verkehrs: nominal style', goal: 'Understand and use nouns made from verbs (-ung, nominalised infinitives) typical of written and formal German.',
      target: 'Veränderung Verbesserung Nutzung Finanzierung Einführung das Fahren beim Fahren zum Lernen',
      body: `<h3>1 · Verb → noun with -ung (always die)</h3>
<table><tr><th>verb</th><th>noun</th><th>example</th></tr>
<tr><td>verändern</td><td>die Veränderung</td><td>die Veränderung <b>des</b> Verkehrs</td></tr>
<tr><td>verbessern</td><td>die Verbesserung</td><td>die Verbesserung <b>des</b> Nahverkehrs</td></tr>
<tr><td>finanzieren</td><td>die Finanzierung</td><td>die Finanzierung <b>von</b> Bus und Bahn</td></tr>
<tr><td>einführen</td><td>die Einführung</td><td>die Einführung <b>des</b> Jobtickets</td></tr>
<tr><td>nutzen</td><td>die Nutzung</td><td>die Nutzung <b>des</b> Busses</td></tr></table>
<p>The object of the verb becomes a <b>genitive</b> (or von + Dat.): <i>den Verkehr verändern → die Veränderung des Verkehrs</i>.</p>
<h3>2 · Infinitive → noun (das, capital letter)</h3>
<p><i>fahren → <b>das</b> Fahren · <b>beim</b> Fahren</i> (while driving) · <i><b>zum</b> Lernen</i> (for learning) · <i>Rauchen verboten</i></p>
<h3>3 · Verbal vs nominal style</h3>
<p>Verbal (spoken): <i>Wenn man den Nahverkehr verbessert, …</i><br>Nominal (written): <i><b>Durch die Verbesserung</b> des Nahverkehrs …</i><br><i>Nachdem das Jobticket eingeführt wurde, …</i> → <i><b>Nach der Einführung</b> des Jobtickets …</i></p>`,
      ex: [
        ['f', 'verändern → die ___', 'Veränderung', '-ung.'],
        ['f', 'verbessern → die ___', 'Verbesserung', '-ung.'],
        ['f', 'Gemeint ist die Veränderung ___ Verkehrs. (der)', 'des', 'Genitive.'],
        ['f', 'Nach der ___ des Jobtickets fahren mehr Leute Bahn. (einführen)', 'Einführung', 'Nominal.'],
        ['f', 'Für die ___ von Bus und Bahn braucht man mehr Geld. (finanzieren)', 'Finanzierung', '-ung.'],
        ['f', '___ Fahren darf man nicht telefonieren. (bei dem)', 'Beim', 'beim + infinitive noun.'],
        ['f', 'Ich brauche Ruhe ___ Lernen. (zu dem)', 'zum', 'zum + infinitive noun.'],
        ['m', 'Nominal form of „wenn man den Bus nutzt":', 'bei der Nutzung des Busses|bei die Nutzung den Bus|beim Nutzen der Bus', 0, 'Genitive.'],
        ['m', 'Article of all nouns ending in -ung:', 'die|der|das', 0, 'Always die.'],
        ['m', 'Nachdem die Straße gebaut wurde … =', 'Nach dem Bau der Straße …|Nach dem Bauen die Straße …|Nach der Baue der Straße …', 0, 'der Bau.'],
        ['o', 'die Verbesserung|des Nahverkehrs|ist|wichtig', 'Die Verbesserung des Nahverkehrs ist wichtig', 'Genitive.'],
        ['t', 'while cycling', 'beim Radfahren|beim Fahrradfahren', 'beim + infinitive.']],
      extra: [
        ['f', 'planen → die ___', 'Planung', '-ung.'],
        ['f', 'entscheiden → die ___', 'Entscheidung', '-ung.'],
        ['f', 'Die Nutzung ___ Carsharings ist einfach. (das)', 'des', 'Genitive.'],
        ['f', 'Durch die ___ der Radwege fahren mehr Menschen Rad. (ausbauen)', 'Ausbau', 'der Ausbau (no -ung).'],
        ['f', '___ Parken ist hier verboten. (das)', 'Das', 'das + infinitive noun.'],
        ['f', 'Wir brauchen eine schnelle ___. (lösen)', 'Lösung', '-ung.'],
        ['m', 'Spoken version of „Bei Verspätung des Zuges …":', 'Wenn der Zug Verspätung hat, …|Bei Zug Verspätung, …|Wenn Verspätung der Zug, …', 0, 'Verbal style.'],
        ['m', 'die Anmeldung means:', 'registration|announcement|arrival', 0, 'anmelden.'],
        ['m', 'Nominal: „Weil die Preise steigen, …"', 'Wegen der steigenden Preise …|Wegen die Preise steigen …|Wegen den Steigen Preise …', 0, 'Nominal with Partizip I.'],
        ['o', 'nach|der Einführung|des Deutschlandtickets|fahren|mehr Menschen|Bahn', 'Nach der Einführung des Deutschlandtickets fahren mehr Menschen Bahn', 'Nominal.'],
        ['o', 'beim|Autofahren|telefoniert|man|nicht', 'Beim Autofahren telefoniert man nicht', 'beim + infinitive.'],
        ['t', 'the improvement of local transport', 'die Verbesserung des Nahverkehrs', 'Genitive.'],
        ['t', 'after the introduction of the job ticket', 'nach der Einführung des Jobtickets', 'Nominal.'],
        ['t', 'No smoking!', 'Rauchen verboten|Rauchen ist verboten', 'Infinitive noun.']],
      trans: [['the change in transport', 'die Veränderung des Verkehrs'], ['the improvement of local transport', 'die Verbesserung des Nahverkehrs'], ['the funding of buses and trains', 'die Finanzierung von Bus und Bahn|die Finanzierung von Bussen und Bahnen'],
        ['after the introduction of the job ticket', 'nach der Einführung des Jobtickets'], ['You mustn\'t phone while driving.', 'Beim Fahren darf man nicht telefonieren|Beim Autofahren darf man nicht telefonieren'], ['the use of the bus', 'die Nutzung des Busses']] },
    { id: 'stattohne', short: 'statt / ohne … zu', ecat: 'Word order', title: 'Statt pünktlich zu sein …, ohne Auto zu leben: statt / ohne … zu', goal: 'Say what someone does instead of something else or without doing something, with statt … zu, ohne … zu (and statt dass, ohne dass).',
      target: 'statt zu ohne zu anstatt statt dass ohne dass',
      body: `<h3>1 · statt … zu = instead of (doing)</h3>
<p><i><b>Statt</b> pünktlich im Büro <b>zu</b> sein, kam ich zu spät.</i> · <i>Teste den Zug, <b>statt</b> sofort das Auto <b>zu</b> verkaufen.</i> (also: <b>anstatt</b> … zu)</p>
<h3>2 · ohne … zu = without (doing)</h3>
<p><i><b>Ohne</b> Auto <b>zu</b> leben, war am Anfang komisch.</i> · <i>Er fuhr los, <b>ohne</b> sich an<b>zu</b>schnallen.</i></p>
<h3>3 · Different subject → statt dass / ohne dass</h3>
<p><i>Ich fahre die Kinder, <b>statt dass</b> sie den Bus nehmen.</i> · <i>Er ging, <b>ohne dass</b> ich es merkte.</i></p>
<h3>4 · Compare um … zu (Unit 29)</h3>
<table><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td>um … zu</td><td>in order to</td><td>Ich fahre Rad, um fit zu bleiben.</td></tr>
<tr><td>statt … zu</td><td>instead of</td><td>Ich fahre Rad, statt den Bus zu nehmen.</td></tr>
<tr><td>ohne … zu</td><td>without</td><td>Ich fahre Rad, ohne einen Helm zu tragen.</td></tr></table>
<p>statt and ohne can also be prepositions: <i>statt des Autos, ohne Auto</i>.</p>`,
      ex: [
        ['f', '___ pünktlich im Büro zu sein, kam ich zu spät. (instead of)', 'Statt', 'statt … zu.'],
        ['f', '___ Auto zu leben, war am Anfang komisch. (without)', 'Ohne', 'ohne … zu.'],
        ['f', 'Teste den Zug, statt sofort das Auto ___ verkaufen.', 'zu', 'statt … zu.'],
        ['f', 'Im Zug kann man lesen, statt nur auf die Straße zu ___. (schauen)', 'schauen', 'Infinitive last.'],
        ['f', 'Er fuhr los, ohne sich ___. (anschnallen)', 'anzuschnallen', 'zu in the middle.'],
        ['f', 'Ich fahre die Kinder, statt ___ sie den Bus nehmen. (different subject)', 'dass', 'statt dass.'],
        ['f', 'Ich fahre Rad, ___ fit zu bleiben. (in order to)', 'um', 'um … zu.'],
        ['m', 'He left without saying goodbye.', 'Er ging, ohne sich zu verabschieden.|Er ging, ohne zu sich verabschieden.|Er ging, ohne dass verabschieden.', 0, 'ohne … zu.'],
        ['m', 'Instead of complaining, help!', 'Statt dich zu beschweren, hilf mit!|Statt beschweren, hilf zu mit!|Um dich zu beschweren, hilf mit!', 0, 'statt … zu.'],
        ['m', 'Sie nahm mein Rad, … ich es wusste.', 'ohne dass|ohne zu|statt zu', 0, 'Different subject → ohne dass.'],
        ['o', 'ich|nehme|den Zug|statt|mit dem Auto|zu fahren', 'Ich nehme den Zug, statt mit dem Auto zu fahren', 'statt … zu.'],
        ['t', 'She crossed the road without looking.', 'Sie ging über die Straße, ohne zu schauen|Sie überquerte die Straße, ohne zu schauen', 'ohne … zu.']],
      extra: [
        ['f', 'Er fährt schwarz, ___ eine Fahrkarte zu kaufen. (without)', 'ohne', 'ohne … zu.'],
        ['f', '___ zu warten, nahmen wir ein Taxi. (instead of)', 'Statt', 'statt … zu.'],
        ['f', 'Sie hat bestanden, ohne viel gelernt zu ___. (haben)', 'haben', 'Perfect infinitive.'],
        ['f', 'Ich nehme das Rad, ___ im Stau zu stehen. (instead of)', 'statt', 'statt.'],
        ['f', 'Die Kinder fuhren mit dem Bus, ohne ___ ich es wusste.', 'dass', 'Different subject → ohne dass.'],
        ['f', 'Man sollte nicht fahren, ohne Licht ___ haben.', 'zu', 'ohne … zu.'],
        ['m', 'Which means "in order to"?', 'Ich fahre Rad, um Geld zu sparen.|Ich fahre Rad, statt Geld zu sparen.|Ich fahre Rad, ohne Geld zu sparen.', 0, 'um … zu.'],
        ['m', 'Statt des Autos …', 'nehme ich das Rad.|ich nehme das Rad.|das Rad nehme ich zu.', 0, 'Preposition + Gen.; verb second.'],
        ['m', 'without a helmet', 'ohne Helm|ohne zu Helm|ohne dass Helm', 0, 'Preposition.'],
        ['o', 'er|verließ|das Haus|ohne|die Tür|abzuschließen', 'Er verließ das Haus, ohne die Tür abzuschließen', 'ohne … zu.'],
        ['o', 'statt|zu|diskutieren|sollten|wir|handeln', 'Statt zu diskutieren, sollten wir handeln', 'statt … zu.'],
        ['t', 'instead of selling the car straight away', 'statt das Auto sofort zu verkaufen|anstatt das Auto sofort zu verkaufen|statt sofort das Auto zu verkaufen', 'statt … zu.'],
        ['t', 'Living without a car is possible.', 'Ohne Auto zu leben, ist möglich|Ohne Auto zu leben ist möglich', 'ohne … zu.'],
        ['t', 'He took my bike without asking.', 'Er hat mein Fahrrad genommen, ohne zu fragen|Er nahm mein Rad, ohne zu fragen|Er hat mein Rad genommen, ohne zu fragen', 'ohne zu fragen.']],
      trans: [['Instead of being at the office on time, I was late.', 'Statt pünktlich im Büro zu sein, kam ich zu spät|Anstatt pünktlich im Büro zu sein, kam ich zu spät'], ['Living without a car felt strange at first.', 'Ohne Auto zu leben, war am Anfang komisch'], ['Try the train instead of selling the car straight away. (informal)', 'Teste den Zug, statt sofort das Auto zu verkaufen|Probier den Zug aus, statt sofort das Auto zu verkaufen'],
        ['On the train you can read instead of just looking at the road.', 'Im Zug kann man lesen, statt nur auf die Straße zu schauen'], ['He drove off without fastening his seatbelt.', 'Er fuhr los, ohne sich anzuschnallen|Er ist losgefahren, ohne sich anzuschnallen'], ['I take the bike to stay fit.', 'Ich nehme das Rad, um fit zu bleiben|Ich fahre Rad, um fit zu bleiben']] }
  ],
  roleplay: { title: 'Goethe B1 speaking part 3: planning a trip together', role: 'You are the learner\'s exam partner in a Goethe B1 speaking test (part 3: planning something together). Task: your German course wants to make a day trip to a city 150 km away. You need to decide together: by car (car pool), by train or by coach; when to leave; what it costs; what to do there. You prefer the coach because it is cheap, but listen to the learner\'s arguments. Make suggestions, give reasons (statt … zu, ohne … zu, muss … gebucht werden), react, and agree on a plan at the end. Keep turns short. Use du.', start: 'Also, wir sollen den Ausflug planen. Ich finde, wir sollten mit dem Reisebus fahren. Was meinst du?' },
  writing: { title: 'Goethe B1: an email to the city', prompt: 'In Ihrem Stadtteil fährt der Bus nur einmal pro Stunde, und der Radweg zur Schule ist gefährlich. Schreiben Sie eine E-Mail an das Verkehrsamt der Stadt (100–120 Wörter): Beschreiben Sie die Situation. Erklären Sie die Folgen. Machen Sie Vorschläge, was verbessert werden sollte (Passiv mit Modalverb). Bitten Sie um eine Antwort.',
    model: 'Sehr geehrte Damen und Herren,\nich wohne im Stadtteil Nord und möchte Sie auf zwei Probleme aufmerksam machen.\nErstens fährt der Bus Linie 7 nur einmal pro Stunde. Viele Berufstätige nehmen deshalb das Auto, statt den Bus zu nutzen. Zweitens ist der Radweg in der Bergstraße sehr gefährlich, weil er plötzlich endet. Viele Eltern lassen ihre Kinder deshalb nicht mit dem Rad zur Schule fahren.\nMeiner Meinung nach müsste der Bus mindestens alle 30 Minuten eingesetzt werden. Außerdem sollte der Radweg bis zur Schule verlängert werden. Durch die Verbesserung des Nahverkehrs könnten viele Autofahrten vermieden werden.\nIch würde mich über eine Antwort freuen.\nMit freundlichen Grüßen\nFatma Yılmaz',
    rubric: [['I described the problems clearly.', 'I explained the consequences.', 'I made suggestions with the passive + modal (müsste … werden).', 'I used statt / ohne … zu or a nominal phrase.', 'Formal structure and polite request.'], 'Offer to take part in a citizens\' meeting.'] },
  transfer: { title: 'Changing your driving licence', who: 'Herr Albrecht at the driving licence office (Führerscheinstelle)',
    sit: 'You have lived in Germany for five months and have a driving licence from Turkey. You want to know how to get a German licence before your foreign one is no longer valid.',
    goals: ['Explain your situation and ask what has to be done (Passiv + Modalverb)', 'Ask about documents, costs and tests', 'React when you learn you must take a test'],
    open: 'Guten Tag. Was kann ich für Sie tun?',
    twist: 'Für einen türkischen Führerschein müssen Sie leider eine theoretische und eine praktische Prüfung machen. Ohne die Prüfungen kann der Führerschein nicht umgeschrieben werden.',
    m1: 'Guten Tag. Ich wohne seit fünf Monaten in Deutschland und habe einen türkischen Führerschein. Ich habe gehört, dass er nach sechs Monaten umgeschrieben werden muss. Was muss gemacht werden?',
    m2: 'Oh, das wusste ich nicht. Muss ich dafür eine Fahrschule besuchen, oder kann ich mich direkt zur Prüfung anmelden? Und kann die Theorieprüfung auch auf Türkisch gemacht werden?',
    conv: [[0, 'Guten Tag. Was kann ich für Sie tun?', 'Hello. What can I do for you?'],
      [1, 'Guten Tag. Ich habe einen türkischen Führerschein und wohne seit fünf Monaten hier.', 'Hello. I have a Turkish driving licence and have lived here for five months.'],
      [0, 'Dann ist er nur noch einen Monat gültig. Er muss umgeschrieben werden.', 'Then it\'s only valid for one more month. It has to be converted.'],
      [1, 'Was muss dafür gemacht werden?', 'What has to be done for that?'],
      [0, 'Für einen türkischen Führerschein müssen Sie eine Theorie- und eine Fahrprüfung machen.', 'For a Turkish licence you have to take a theory and a driving test.'],
      [1, 'Oh, das wusste ich nicht. Muss ich zur Fahrschule gehen?', 'Oh, I didn\'t know that. Do I have to go to a driving school?'],
      [0, 'Ja, die Prüfung muss über eine Fahrschule angemeldet werden. Aber Sie brauchen keine Pflichtstunden.', 'Yes, the test has to be registered through a driving school. But you don\'t need compulsory lessons.'],
      [1, 'Kann die Theorieprüfung auch auf Türkisch gemacht werden?', 'Can the theory test be taken in Turkish too?'],
      [0, 'Ja, sie wird in zwölf Sprachen angeboten, auch auf Türkisch.', 'Yes, it\'s offered in twelve languages, including Turkish.'],
      [1, 'Das ist gut. Welche Unterlagen brauche ich?', 'That\'s good. Which documents do I need?'],
      [0, 'Ihren Pass, die Meldebescheinigung, ein Passfoto, einen Sehtest und einen Erste-Hilfe-Kurs.', 'Your passport, registration certificate, a passport photo, an eye test and a first-aid course.'],
      [1, 'Und was passiert, wenn ich es nicht in einem Monat schaffe?', 'And what happens if I don\'t manage it in a month?'],
      [0, 'Dann dürfen Sie nicht mehr fahren, bis Sie die Prüfungen bestanden haben.', 'Then you\'re not allowed to drive any more until you\'ve passed the tests.'],
      [1, 'Verstanden. Dann melde ich mich heute noch bei einer Fahrschule an.', 'Understood. Then I\'ll register with a driving school today.'],
      [0, 'Gute Idee. Hier ist das Antragsformular. Viel Erfolg!', 'Good idea. Here\'s the application form. Good luck!']] },
  talk: {
    quick: [
      ['Wie kommen Sie normalerweise zur Arbeit oder zum Kurs?', 'How do you usually get to work or to your course?', 'Ich fahre mit dem Bus, statt mit dem Auto zu fahren, weil das billiger und entspannter ist.'],
      ['Was müsste in Ihrer Stadt im Verkehr verbessert werden?', 'What should be improved about transport in your town?', 'Die Busse müssten öfter fahren, und es sollten mehr Radwege gebaut werden.'],
      ['Könnten Sie ohne Auto leben?', 'Could you live without a car?', 'In der Stadt schon, aber ohne Auto zu meiner Familie aufs Land zu kommen, wäre schwierig.']],
    twist: { say: 'Moment, ich habe gerade nachgeschaut: Der Reisebus ist für unseren Termin schon ausgebucht.', en: 'Wait, I\'ve just checked: the coach is already fully booked for our date.', opts: [
      ['Schade. Dann sollten wir den Zug nehmen. Die Tickets müssen aber bald gebucht werden.', true, 'You react and suggest an alternative.'],
      ['Können wir den Ausflug vielleicht eine Woche verschieben, statt eine andere Lösung zu suchen?', true, 'You react and suggest another date.'],
      ['Gut, dann fahren wir mit dem Reisebus.', false, 'Listen again: the coach is fully booked.']] },
    talk: { who: 'Tom, your colleague', start: 'a', nodes: {
      a: ['Wie kommst du zur Arbeit?', 'How do you get to work?', 'Mit dem Auto, aber ich stehe oft im Stau.',
        [[['auto', 'stau', 'fahre'], 'Hast du schon mal den Zug probiert?', 'Have you ever tried the train?', 'b'],
         [['bus', 'zug', 'bahn', 'rad', 'fahrrad', 'zu fuß'], 'Super! Wie lange brauchst du?', 'Great! How long does it take you?', 'c']], 0],
      b: ['Hast du den Zug probiert?', 'Have you tried the train?', 'Nein, aber der Zug ist oft unpünktlich.',
        [[['unpünktlich', 'spät', 'verspätung', 'teuer', 'nein', 'kinder'], 'Das stimmt. Aber statt im Stau zu stehen, kannst du im Zug lesen.', 'True. But instead of standing in traffic, you can read on the train.', 'c'],
         [['ja', 'schon'], 'Und wie war es?', 'And how was it?', 'c']], 0],
      c: ['Was müsste besser werden?', 'What should get better?', 'Bei uns müsste ein Jobticket eingeführt werden.',
        [[['müsste', 'sollte', 'werden', 'jobticket', 'bus', 'radweg', 'eingeführt', 'gebaut'], 'Gute Idee! Sprich doch mit dem Betriebsrat.', 'Good idea! Why not talk to the works council.', 'z']], 0],
      z: ['Probier es einfach aus!', 'Just try it out!'] } },
    chunks: [['Statt … zu …, …', 'Instead of …ing, …', 'alternatives'], ['Ohne … zu …', 'Without …ing', 'conditions'], ['Das müsste … werden.', 'That ought to be …', 'suggestions'], ['Ich schlage vor, dass …', 'I suggest that …', 'planning'], ['Was hältst du davon, wenn …?', 'What do you think of …?', 'planning'], ['Einverstanden, dann machen wir es so.', 'Agreed, let\'s do it that way.', 'agreeing']]
  },
  task: ['speak', 'I can plan something together and argue for my choice (Goethe B1 speaking part 3).', 'Your class is planning a trip to a lake 40 km away. Present your plan in 60–90 seconds as if you were talking to your exam partner.', ['How to travel and why (statt … zu)', 'What has to be organised (müssen … gebucht / mitgenommen werden)', 'React to a possible problem and propose a solution'], 'Ich schlage vor, dass wir mit dem Zug und dann mit dem Rad fahren, statt einen teuren Bus zu mieten. Mit dem Deutschlandticket kostet die Fahrt fast nichts. Die Fahrräder müssen allerdings vorher angemeldet werden, weil am Wochenende viele Leute fahren. Ohne Reservierung zu fahren, wäre riskant. Außerdem müssen Getränke und Essen mitgenommen werden, denn am See gibt es nur einen kleinen Kiosk. Wenn es regnet, könnten wir stattdessen ins Museum in der Stadt gehen. Was hältst du davon?'],
  gloss: { tom: '(name)', fatma: '(name)', 'siehst müde aus': 'look tired', 'alles in ordnung': 'everything OK', 'zu spät': 'late', 'das kenne ich': 'I know that feeling', bahnhof: 'station', 'nehme … mit': 'take along', kilometer: 'kilometres', zwar: 'admittedly', 'extra bezahlt': 'paid for separately', fahrradkarte: 'bike ticket', firma: 'company', kollegen: 'colleagues', 'ehrlich gesagt': 'to be honest', musikschule: 'music school', 'jede stunde': 'every hour', vorschlag: 'suggestion', nachgedacht: 'thought', verkaufen: 'sell', bahn: 'railway', perfekt: 'perfect', eben: 'exactly', 'immer noch': 'still' },
  dictation: [['Statt pünktlich im Büro zu sein, kam ich zu spät.', 'Instead of being at the office on time, I was late.'], ['Ohne Auto zu leben, war am Anfang komisch.', 'Living without a car was strange at first.'], ['Die Kinder müssen zum Fußball gebracht werden.', 'The children have to be taken to football.'], ['Das Jobticket müsste eingeführt werden.', 'The job ticket ought to be introduced.']]
});

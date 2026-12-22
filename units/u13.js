/* Unit 13 · Wohnungssuche & Mietvertrag (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u13', level: 'A2', title: 'Mietvertrag und Mängel', en: 'Rental contract and repairs', boss: '🛠️',
  goal: 'Understand the main points of a rental contract, report a defect in your flat and say where things are and where you put them.',
  culture: "A German rental contract (Mietvertrag) usually runs without an end date. As a tenant you can give notice (kündigen) with three months' notice, in writing. The deposit (Kaution) may be at most three months' basic rent and is paid back when you move out. Report defects (Mängel) to your landlord or the property management (Hausverwaltung) quickly and in writing; if something important doesn't work for a long time, you may have the right to pay less rent (Mietminderung) – get advice first, for example from a tenants' association (Mieterverein).",
  dialogue: { id: 'heizung', title: 'The heating is broken', who: ['Hausverwaltung', 'Lina'], lines: [
    [0, 'Hausverwaltung Krüger, Sie sprechen mit Herrn Brandt. Was kann ich für Sie tun?'],
    [1, 'Guten Tag, hier ist Lina Nowak aus der Goethestraße 12. Ich möchte einen Schaden melden.'],
    [0, 'Was ist denn kaputt?'],
    [1, 'Seit gestern funktioniert die Heizung im Wohnzimmer nicht mehr. Es ist eiskalt in der Wohnung.'],
    [0, 'Oh, das ist ärgerlich. Ist nur das Wohnzimmer betroffen?'],
    [1, 'Nein, im Bad ist es auch kalt. Und unter dem Waschbecken ist Wasser.'],
    [0, 'Wasser? Wie viel Wasser liegt denn auf dem Boden?'],
    [1, 'Nicht viel. Ich habe einen Eimer unter das Waschbecken gestellt und ein Handtuch auf den Boden gelegt.'],
    [0, 'Gut gemacht. Haben Sie den Haupthahn schon zugedreht?'],
    [1, 'Nein. Wo finde ich den denn?'],
    [0, 'Der Haupthahn ist im Keller, neben der Waschmaschine. Er ist rot.'],
    [1, 'Okay, ich gehe gleich in den Keller. Wann kann ein Handwerker kommen?'],
    [0, 'Ich versuche, heute noch einen Installateur zu finden. Sind Sie am Nachmittag zu Hause?'],
    [1, 'Ab drei Uhr bin ich zu Hause. Ich kann auch einen Zettel an die Tür hängen.'],
    [0, 'Das ist nicht nötig. Der Installateur ruft Sie vorher an.'],
    [1, 'Gut. Noch eine Frage: Muss ich die Reparatur bezahlen?'],
    [0, 'Nein, die Heizung und die Leitungen sind Sache des Vermieters. Das steht auch in Ihrem Mietvertrag.'],
    [1, 'Da bin ich froh. Bitte schicken Sie mir eine kurze Bestätigung per E-Mail.'],
    [0, 'Mache ich. Es tut mir leid, dass Sie frieren müssen.'],
    [1, 'Danke für Ihre Hilfe. Auf Wiederhören!']],
    qs: [["What is broken?", "The heating, and there is water under the basin|The fridge|The front door", 0], ["What did Lina put under the basin?", "A bucket|A towel|A note", 0],
      ["Where is the main tap?", "In the cellar, next to the washing machine|In the bathroom|In the kitchen", 0], ["Who pays for the repair?", "The landlord|Lina|The plumber", 0]],
    qsDE: [["Was ist kaputt?", "Die Heizung, und unter dem Waschbecken ist Wasser|Der Kühlschrank|Die Haustür"], ["Was hat Lina unter das Waschbecken gestellt?", "Einen Eimer|Ein Handtuch|Einen Zettel"],
      ["Wo ist der Haupthahn?", "Im Keller, neben der Waschmaschine|Im Bad|In der Küche"], ["Wer bezahlt die Reparatur?", "Der Vermieter|Lina|Der Installateur"]] },
  text: { id: 'mietvertrag', title: 'Was steht im Mietvertrag?', text: `Wer in Deutschland eine Wohnung mietet, unterschreibt einen Mietvertrag. Dieser Vertrag ist oft zehn Seiten lang, und die Sprache ist nicht einfach. Trotzdem lohnt es sich, ihn genau zu lesen. Hier sind die wichtigsten Punkte.
Am Anfang stehen die Namen von Mieter und Vermieter und die Adresse der Wohnung. Dann folgt die Miete: die Kaltmiete und die Vorauszahlung für die Nebenkosten, also für Heizung, Wasser, Müllabfuhr und Hausreinigung. Einmal im Jahr bekommt man eine Nebenkostenabrechnung. Hat man zu wenig bezahlt, muss man Geld nachzahlen. Hat man zu viel bezahlt, bekommt man Geld zurück.
Die Kaution darf höchstens drei Kaltmieten betragen. Man kann sie in drei Raten zahlen. Wenn man auszieht und die Wohnung in Ordnung ist, bekommt man die Kaution zurück.
Die meisten Mietverträge sind unbefristet. Möchte man ausziehen, muss man schriftlich kündigen. Die Kündigungsfrist beträgt drei Monate. Wichtig ist auch die Hausordnung: Sie regelt zum Beispiel die Ruhezeiten und die Mülltrennung.
Und wenn etwas kaputtgeht? Dann sollte man den Schaden sofort beim Vermieter oder bei der Hausverwaltung melden, am besten schriftlich. Kleine Reparaturen, zum Beispiel an einem Wasserhahn, muss der Mieter manchmal selbst bezahlen. Für Heizung, Fenster und Leitungen ist aber der Vermieter zuständig. Bei Problemen hilft der Mieterverein. Die Mitgliedschaft kostet nicht viel, und die Beratung lohnt sich oft.`,
    easy: `Wer eine Wohnung mietet, unterschreibt einen Mietvertrag. Der Vertrag ist oft lang und nicht einfach. Trotzdem sollte man ihn genau lesen.
Im Vertrag steht die Miete: die Kaltmiete und die Nebenkosten für Heizung, Wasser und Müll. Einmal im Jahr bekommt man eine Nebenkostenabrechnung. Manchmal muss man Geld nachzahlen, manchmal bekommt man Geld zurück.
Die Kaution darf höchstens drei Kaltmieten betragen. Wenn man auszieht, bekommt man sie zurück.
Möchte man ausziehen, muss man schriftlich kündigen. Die Kündigungsfrist beträgt drei Monate.
Wenn etwas kaputtgeht, meldet man den Schaden sofort beim Vermieter. Für Heizung und Fenster ist der Vermieter zuständig. Bei Problemen hilft der Mieterverein.`,
    gloss: 'mietet:rents;unterschreibt:signs;vertrag:contract;seiten:pages;sprache:language;lohnt es sich:it is worth it;genau:carefully;wichtigsten:most important;punkte:points;mieter:tenant;folgt:follows;vorauszahlung:advance payment;müllabfuhr:rubbish collection;hausreinigung:cleaning of the building;nebenkostenabrechnung:annual statement of additional costs;nachzahlen:pay extra;höchstens:at most;raten:instalments;auszieht:moves out;in ordnung:in good condition;meisten:most;unbefristet:without an end date;regelt:regulates;ruhezeiten:quiet hours;kaputtgeht:breaks;wasserhahn:tap;selbst:yourself;leitungen:pipes;mitgliedschaft:membership;beratung:advice',
    qs: [["What are Nebenkosten for?", "Heating, water, rubbish and cleaning|The deposit|Repairs only", 0], ["How much can the deposit be at most?", "Three months' basic rent|One month's rent|Six months' rent", 0],
      ["How do you give notice?", "In writing, three months before|By phone, one month before|You can't", 0], ["Who is responsible for the heating?", "The landlord|The tenant|The Mieterverein", 0]],
    qsDE: [["Wofür sind die Nebenkosten?", "Für Heizung, Wasser, Müll und Reinigung|Für die Kaution|Nur für Reparaturen"], ["Wie hoch darf die Kaution höchstens sein?", "Drei Kaltmieten|Eine Monatsmiete|Sechs Monatsmieten"],
      ["Wie kündigt man?", "Schriftlich, drei Monate vorher|Am Telefon, einen Monat vorher|Man kann nicht kündigen"], ["Wer ist für die Heizung zuständig?", "Der Vermieter|Der Mieter|Der Mieterverein"]] },
  words: `die Hausverwaltung|property management|[Hausverwaltung] Krüger, Sie sprechen mit Herrn Brandt.|Krüger property management, you're speaking to Mr Brandt.
der Schaden|damage|Ich möchte einen [Schaden] melden.|I'd like to report some damage.
melden|to report|Ich möchte einen Schaden [melden].|I'd like to report some damage.
kaputt|broken|Was ist denn [kaputt]?|What's broken?
funktionieren|to work, function|Seit gestern [funktioniert] die Heizung im Wohnzimmer nicht mehr.|Since yesterday the heating in the living room hasn't been working.
die Heizung|heating|Seit gestern funktioniert die [Heizung] im Wohnzimmer nicht mehr.|Since yesterday the heating in the living room hasn't been working.
ärgerlich|annoying|Oh, das ist [ärgerlich].|Oh, that's annoying.
das Waschbecken|washbasin|Und unter dem [Waschbecken] ist Wasser.|And there's water under the washbasin.
der Boden|floor|Wie viel Wasser liegt denn auf dem [Boden]?|How much water is there on the floor?
liegen|to lie, be (flat)|Wie viel Wasser [liegt] denn auf dem Boden?|How much water is there on the floor?
stellen|to put (upright)|Ich habe einen Eimer unter das Waschbecken [gestellt] und ein Handtuch auf den Boden gelegt.|I put a bucket under the washbasin and a towel on the floor.
legen|to lay, put (flat)|Ich habe einen Eimer unter das Waschbecken gestellt und ein Handtuch auf den Boden [gelegt].|I put a bucket under the washbasin and a towel on the floor.
der Eimer|bucket|Ich habe einen [Eimer] unter das Waschbecken gestellt und ein Handtuch auf den Boden gelegt.|I put a bucket under the washbasin and a towel on the floor.
das Handtuch|towel|Ich habe einen Eimer unter das Waschbecken gestellt und ein [Handtuch] auf den Boden gelegt.|I put a bucket under the washbasin and a towel on the floor.
zudrehen|to turn off (a tap)|Haben Sie den Haupthahn schon [zugedreht]?|Have you already turned off the main tap?
der Keller|cellar|Der Haupthahn ist im [Keller], neben der Waschmaschine.|The main tap is in the cellar, next to the washing machine.
die Waschmaschine|washing machine|Der Haupthahn ist im Keller, neben der [Waschmaschine].|The main tap is in the cellar, next to the washing machine.
der Handwerker|tradesman, workman|Wann kann ein [Handwerker] kommen?|When can a workman come?
versuchen|to try|Ich [versuche], heute noch einen Installateur zu finden.|I'll try to find a plumber today.
hängen|to hang|Ich kann auch einen Zettel an die Tür [hängen].|I can also put a note on the door.
nötig|necessary|Das ist nicht [nötig].|That isn't necessary.
die Reparatur|repair|Muss ich die [Reparatur] bezahlen?|Do I have to pay for the repair?
die Bestätigung|confirmation|Bitte schicken Sie mir eine kurze [Bestätigung] per E-Mail.|Please send me a short confirmation by e-mail.
frieren|to be cold, freeze|Es tut mir leid, dass Sie [frieren] müssen.|I'm sorry that you have to be cold.
mieten|to rent|Wer in Deutschland eine Wohnung [mietet], unterschreibt einen Mietvertrag.|Anyone who rents a flat in Germany signs a rental contract.
unterschreiben|to sign|Wer in Deutschland eine Wohnung mietet, [unterschreibt] einen Mietvertrag.|Anyone who rents a flat in Germany signs a rental contract.
der Mieter|tenant|Am Anfang stehen die Namen von [Mieter] und Vermieter und die Adresse der Wohnung.|At the beginning are the names of the tenant and the landlord and the address of the flat.
die Nebenkosten|additional costs (bills)|Dann folgt die Miete: die Kaltmiete und die Vorauszahlung für die [Nebenkosten], also für Heizung, Wasser, Müllabfuhr und Hausreinigung.|Then comes the rent: the basic rent and the advance payment for the additional costs, i.e. for heating, water, rubbish collection and cleaning.
die Kaution|deposit|Die [Kaution] darf höchstens drei Kaltmieten betragen.|The deposit may be at most three months' basic rent.
ausziehen|to move out|Wenn man [auszieht] und die Wohnung in Ordnung ist, bekommt man die Kaution zurück.|When you move out and the flat is in good condition, you get the deposit back.
schriftlich|in writing|Möchte man ausziehen, muss man [schriftlich] kündigen.|If you want to move out, you have to give notice in writing.
kündigen|to give notice, cancel|Möchte man ausziehen, muss man schriftlich [kündigen].|If you want to move out, you have to give notice in writing.
die Kündigungsfrist|notice period|Die [Kündigungsfrist] beträgt drei Monate.|The notice period is three months.
die Hausordnung|house rules|Wichtig ist auch die [Hausordnung]: Sie regelt zum Beispiel die Ruhezeiten und die Mülltrennung.|The house rules are important too: they regulate, for example, quiet hours and waste separation.
zuständig|responsible|Für Heizung, Fenster und Leitungen ist aber der Vermieter [zuständig].|But the landlord is responsible for heating, windows and pipes.
der Mieterverein|tenants' association|Bei Problemen hilft der [Mieterverein].|If there are problems, the tenants' association helps.`,
  grammar: [
    { id: 'wechsel', short: 'in den / im', ecat: 'Prepositions & small words', title: 'Wohin? or Wo? in, auf, an, unter … + accusative or dative', goal: 'Use the two-way prepositions: accusative for movement (wohin?), dative for position (wo?).',
      target: 'in auf an unter über neben vor hinter zwischen den dem der die das ins im',
      wo: [['Wohin? (accusative)', 'Ich:s gehe:v in_den_Keller.:p'], ['Wo? (dative)', 'Der_Haupthahn:s ist:v im_Keller.:p'], 'Movement to a place → accusative. Being at a place → dative.'],
      body: `<h3>1 · Nine prepositions, two cases</h3>
<p><b>in, an, auf, unter, über, neben, vor, hinter, zwischen</b> take the <b>accusative</b> for a movement to a place (<b>Wohin?</b>) and the <b>dative</b> for a position (<b>Wo?</b>).</p>
<table class="conj"><tr><th></th><th>Wohin? (accusative)</th><th>Wo? (dative)</th></tr>
<tr><td>der Keller</td><td>in <b>den</b> Keller</td><td>in <b>dem</b> (im) Keller</td></tr>
<tr><td>die Tür</td><td>an <b>die</b> Tür</td><td>an <b>der</b> Tür</td></tr>
<tr><td>das Bad</td><td>in <b>das</b> (ins) Bad</td><td>in <b>dem</b> (im) Bad</td></tr>
<tr><td>der Boden</td><td>auf <b>den</b> Boden</td><td>auf <b>dem</b> Boden</td></tr></table>
<h3>2 · Short forms</h3>
<p>in + das = <b>ins</b>, in + dem = <b>im</b>, an + das = <b>ans</b>, an + dem = <b>am</b>.</p>
<h3>3 · Test question</h3>
<p>Ask yourself: <b>Wohin?</b> (where to – something moves) or <b>Wo?</b> (where – it stays). <i>Ich gehe <b>in den</b> Keller.</i> – <i>Ich bin <b>im</b> Keller.</i></p>`,
      ex: [
        ['f', 'Ich gehe gleich in ___ Keller. (der)', 'den', 'Wohin? → accusative: den.'],
        ['f', 'Der Haupthahn ist ___ Keller. (in + dem)', 'im', 'Wo? → im.'],
        ['f', 'Ich hänge einen Zettel an ___ Tür. (die)', 'die', 'Wohin? → accusative: die.'],
        ['f', 'Der Zettel hängt an ___ Tür. (die)', 'der', 'Wo? → dative: der.'],
        ['f', 'Wasser liegt auf ___ Boden. (der)', 'dem', 'Wo? → dative: dem.'],
        ['f', 'Ich lege das Handtuch auf ___ Boden. (der)', 'den', 'Wohin? → accusative: den.'],
        ['f', 'Geh bitte ___ Bad! (in + das)', 'ins', 'Wohin? → ins.'],
        ['f', 'Der Eimer steht unter ___ Waschbecken. (das)', 'dem', 'Wo? → dative: dem.'],
        ['m', 'Ich stelle die Lampe … Tisch.', 'auf den|auf dem|auf der', 0, 'Wohin? → auf den.'],
        ['m', 'Die Lampe steht … Tisch.', 'auf dem|auf den|auf das', 0, 'Wo? → auf dem.'],
        ['o', 'ich|in die Küche|gehe', 'Ich gehe in die Küche', 'Wohin? → in die.'],
        ['t', 'The bike is in the cellar.', 'Das Fahrrad ist im Keller|Das Fahrrad steht im Keller', 'Wo? → im.']],
      extra: [
        ['f', 'Wir fahren ___ Stadt. (in + die)', 'in die', 'Wohin? → accusative.'],
        ['f', 'Die Katze schläft unter ___ Bett. (das)', 'dem', 'Wo? → dative.'],
        ['f', 'Das Bild hängt über ___ Sofa. (das)', 'dem', 'Wo? → dative.'],
        ['f', 'Ich hänge das Bild über ___ Sofa. (das)', 'das', 'Wohin? → accusative.'],
        ['f', 'Stell die Flaschen neben ___ Kühlschrank! (der)', 'den', 'Wohin? → accusative.'],
        ['f', 'Das Auto steht vor ___ Haus. (das)', 'dem', 'Wo? → dative.'],
        ['f', 'Wir sitzen ___ Balkon. (auf + dem)', 'auf dem', 'Wo? → dative.'],
        ['f', 'Der Brief liegt zwischen ___ Büchern. (die, plural)', 'den', 'Wo? → dative plural.'],
        ['m', 'Wohin gehst du? – …', 'In den Supermarkt.|Im Supermarkt.|In dem Supermarkt.', 0, 'Wohin? → accusative.'],
        ['m', 'Wo ist Lina? – …', 'Im Büro.|Ins Büro.|In das Büro.', 0, 'Wo? → dative.'],
        ['m', 'Ich lege den Schlüssel … Tisch.', 'auf den|auf dem|im', 0, 'Wohin? → accusative.'],
        ['o', 'hängt|der Mantel|an der Garderobe', 'Der Mantel hängt an der Garderobe', 'Wo? → dative.'],
        ['o', 'ich|den Mantel|an die Garderobe|hänge', 'Ich hänge den Mantel an die Garderobe', 'Wohin? → accusative.'],
        ['t', 'I am going into the garden.', 'Ich gehe in den Garten', 'Wohin? → in den.'],
        ['t', 'The keys are on the table.', 'Die Schlüssel liegen auf dem Tisch|Die Schlüssel sind auf dem Tisch', 'Wo? → auf dem.']],
      trans: [['I am going into the cellar.', 'Ich gehe in den Keller'], ['The main tap is in the cellar.', 'Der Haupthahn ist im Keller'], ['I am hanging a note on the door.', 'Ich hänge einen Zettel an die Tür'],
        ['There is water on the floor.', 'Auf dem Boden ist Wasser|Auf dem Boden liegt Wasser|Es ist Wasser auf dem Boden'], ['Put the bucket under the washbasin! (informal)', 'Stell den Eimer unter das Waschbecken|Stelle den Eimer unter das Waschbecken'], ['We are sitting on the balcony.', 'Wir sitzen auf dem Balkon']] },
    { id: 'stellen', short: 'stellen / stehen', ecat: 'Verb forms', title: 'stellen or stehen, legen or liegen, hängen or hängen', goal: 'Use the verb pairs for putting (accusative) and for being somewhere (dative).',
      target: 'stellen stelle stellt gestellt stehen steht stehe gestanden legen lege legt gelegt liegen liegt liege gelegen hängen hängt hänge gehängt gehangen setzen sitzen',
      body: `<h3>1 · Put something somewhere (action, Wohin?, accusative)</h3>
<table class="conj"><tr><th>how?</th><th>action (Wohin?)</th><th>result (Wo?)</th></tr>
<tr><td>upright</td><td>stellen – hat gestellt</td><td>stehen – hat gestanden</td></tr>
<tr><td>flat</td><td>legen – hat gelegt</td><td>liegen – hat gelegen</td></tr>
<tr><td>hanging</td><td>hängen – hat gehängt</td><td>hängen – hat gehangen</td></tr>
<tr><td>sitting</td><td>(sich) setzen – hat gesetzt</td><td>sitzen – hat gesessen</td></tr></table>
<h3>2 · Action verbs + accusative, position verbs + dative</h3>
<p><i>Ich <b>stelle</b> den Eimer unter <b>das</b> Waschbecken.</i> → <i>Der Eimer <b>steht</b> unter <b>dem</b> Waschbecken.</i></p>
<p><i>Ich <b>lege</b> das Handtuch auf <b>den</b> Boden.</i> → <i>Das Handtuch <b>liegt</b> auf <b>dem</b> Boden.</i></p>
<h3>3 · Upright or flat?</h3>
<p>Bottles, glasses, furniture, a bucket: <b>stehen</b>. Books (flat), keys, a towel, a mobile phone: <b>liegen</b>. A picture, a coat: <b>hängen</b>.</p>`,
      ex: [
        ['f', 'Ich ___ den Eimer unter das Waschbecken. (put upright)', 'stelle', 'Action, upright: stellen.'],
        ['f', 'Der Eimer ___ unter dem Waschbecken. (is, upright)', 'steht', 'Position, upright: stehen.'],
        ['f', 'Ich ___ das Handtuch auf den Boden. (put flat)', 'lege', 'Action, flat: legen.'],
        ['f', 'Das Handtuch ___ auf dem Boden. (is, flat)', 'liegt', 'Position, flat: liegen.'],
        ['f', 'Der Zettel ___ an der Tür. (is hanging)', 'hängt', 'Position: hängen.'],
        ['f', 'Wo hast du die Schlüssel hin___? (legen)', 'gelegt', 'Perfekt: gelegt.'],
        ['f', 'Die Flaschen ___ im Kühlschrank. (upright)', 'stehen', 'Bottles stand.'],
        ['m', 'Wo ist mein Handy? – Es … auf dem Tisch.', 'liegt|steht|legt', 0, 'A phone lies flat.'],
        ['m', 'Ich … das Bild an die Wand.', 'hänge|hängt|liege', 0, 'Action: ich hänge.'],
        ['m', '… dich bitte! (sit down)', 'Setz|Sitz|Sitzt', 0, 'Action: sich setzen.'],
        ['o', 'stellt|die Gläser|er|in den Schrank', 'Er stellt die Gläser in den Schrank', 'Action + accusative.'],
        ['t', 'The book is on the table.', 'Das Buch liegt auf dem Tisch', 'liegen + dative.']],
      extra: [
        ['f', 'Bitte ___ die Stühle an den Tisch! (put, ihr)', 'stellt', 'ihr stellt.'],
        ['f', 'Die Stühle ___ am Tisch.', 'stehen', 'Position: stehen.'],
        ['f', 'Wir ___ uns auf das Sofa. (sit down)', 'setzen', 'Action: sich setzen.'],
        ['f', 'Wir ___ auf dem Sofa. (are sitting)', 'sitzen', 'Position: sitzen.'],
        ['f', 'Ich habe den Mantel an die Garderobe ___. (hängen)', 'gehängt', 'Action: gehängt.'],
        ['f', 'Die Zeitung ___ auf dem Stuhl. (flat)', 'liegt', 'Flat: liegt.'],
        ['m', 'Wohin hast du die Milch gestellt? – …', 'In den Kühlschrank.|Im Kühlschrank.|In dem Kühlschrank.', 0, 'Wohin? → accusative.'],
        ['m', 'Wo steht das Fahrrad? – …', 'Im Hof.|In den Hof.|Ins Hof.', 0, 'Wo? → dative.'],
        ['m', 'Der Teppich … auf dem Boden.', 'liegt|legt|stellt', 0, 'Position, flat.'],
        ['o', 'lege|ich|die Post|auf den Tisch', 'Ich lege die Post auf den Tisch', 'legen + accusative.'],
        ['o', 'hängt|an der Wand|ein Bild', 'An der Wand hängt ein Bild||Ein Bild hängt an der Wand', 'hängen (position) + dative.'],
        ['t', 'Put the bottles in the fridge! (informal)', 'Stell die Flaschen in den Kühlschrank|Stelle die Flaschen in den Kühlschrank', 'stellen + accusative.'],
        ['t', 'My keys are lying on the floor.', 'Meine Schlüssel liegen auf dem Boden', 'liegen + dative.'],
        ['t', 'The picture is hanging over the sofa.', 'Das Bild hängt über dem Sofa', 'hängen + dative.']],
      trans: [['I put the bucket under the washbasin.', 'Ich habe den Eimer unter das Waschbecken gestellt|Ich stelle den Eimer unter das Waschbecken'], ['The towel is lying on the floor.', 'Das Handtuch liegt auf dem Boden'],
        ['Hang the note on the door! (informal)', 'Häng den Zettel an die Tür|Hänge den Zettel an die Tür'], ['The bottles are in the fridge.', 'Die Flaschen stehen im Kühlschrank|Die Flaschen sind im Kühlschrank'], ['Sit down, please! (formal)', 'Setzen Sie sich bitte|Bitte setzen Sie sich'], ['Where did you put the keys? (informal)', 'Wohin hast du die Schlüssel gelegt|Wo hast du die Schlüssel hingelegt']] },
    { id: 'zuinf', short: 'zu + infinitive', ecat: 'Word order', title: 'Ich versuche, … zu finden: zu + infinitive', goal: 'Use zu + infinitive after verbs like versuchen, vergessen, anfangen and after es ist wichtig.',
      target: 'zu versuche vergessen anfangen wichtig lohnt hilft',
      wo: [['zu + infinitive at the end', 'Ich:s versuche,:v heute:t einen_Installateur:o zu_finden.:ve'], ['Separable verb', 'Vergiss:v nicht,:n den_Haupthahn:o zuzudrehen.:ve'], 'The zu + infinitive goes to the end; separable verbs put zu in the middle: zuzudrehen, anzurufen.'],
      body: `<h3>1 · Verb + , + … zu + infinitive</h3>
<p><i>Ich versuche, heute noch einen Installateur <b>zu finden</b>.</i> The zu-infinitive goes to the very end, usually after a comma.</p>
<h3>2 · Typical starters</h3>
<table><tr><th>starter</th><th>example</th></tr>
<tr><td>versuchen</td><td>Ich versuche, pünktlich zu kommen.</td></tr>
<tr><td>vergessen</td><td>Ich habe vergessen, die Miete zu überweisen.</td></tr>
<tr><td>anfangen / beginnen</td><td>Wir fangen an, die Wohnung zu streichen.</td></tr>
<tr><td>Lust / Zeit haben</td><td>Hast du Lust, ins Kino zu gehen?</td></tr>
<tr><td>Es ist wichtig / schwer / verboten</td><td>Es ist wichtig, den Vertrag genau zu lesen.</td></tr></table>
<h3>3 · Separable verbs: zu in the middle</h3>
<p>anrufen → an<b>zu</b>rufen, zudrehen → zu<b>zu</b>drehen, ausziehen → aus<b>zu</b>ziehen.</p>
<h3>4 · Not after modal verbs</h3>
<p><i>Ich muss die Miete zahlen.</i> (no zu!) – but: <i>Ich habe vergessen, die Miete <b>zu</b> zahlen.</i></p>`,
      ex: [
        ['f', 'Ich versuche, einen Installateur ___ finden.', 'zu', 'versuchen + zu.'],
        ['f', 'Es ist wichtig, den Vertrag genau zu ___. (lesen)', 'lesen', 'zu + infinitive.'],
        ['f', 'Vergiss nicht, den Haupthahn ___. (zudrehen)', 'zuzudrehen', 'Separable: zu-zu-drehen.'],
        ['f', 'Ich habe vergessen, dich ___. (anrufen)', 'anzurufen', 'Separable: an-zu-rufen.'],
        ['f', 'Hast du Lust, heute ins Kino ___ gehen?', 'zu', 'Lust haben + zu.'],
        ['f', 'Wir fangen an, die Wohnung zu ___. (streichen)', 'streichen', 'zu + infinitive.'],
        ['m', 'Which is right?', 'Ich muss die Miete zahlen.|Ich muss die Miete zu zahlen.|Ich muss zu die Miete zahlen.', 0, 'No zu after modal verbs.'],
        ['m', 'Which is right?', 'Es ist verboten, hier zu rauchen.|Es ist verboten, zu hier rauchen.|Es ist verboten, hier rauchen zu.', 0, 'zu + infinitive at the end.'],
        ['m', 'Ich versuche, morgen früher …', 'aufzustehen|zu aufstehen|aufstehen zu', 0, 'Separable: auf-zu-stehen.'],
        ['o', 'ich|habe|vergessen|die Miete|zu überweisen', 'Ich habe vergessen, die Miete zu überweisen', 'zu-infinitive last.'],
        ['o', 'es|ist|schwer|eine Wohnung|zu finden', 'Es ist schwer, eine Wohnung zu finden', 'Es ist + adjective, … zu.'],
        ['t', 'I am trying to find a flat.', 'Ich versuche, eine Wohnung zu finden', 'versuchen + zu.']],
      extra: [
        ['f', 'Ich habe keine Zeit, die Fenster ___ putzen.', 'zu', 'Zeit haben + zu.'],
        ['f', 'Es ist wichtig, den Schaden schnell ___. (melden)', 'zu melden', 'zu + melden.'],
        ['f', 'Er hat angefangen, Deutsch ___. (lernen)', 'zu lernen', 'anfangen + zu.'],
        ['f', 'Vergessen Sie nicht, die Tür ___. (abschließen)', 'abzuschließen', 'Separable: ab-zu-schließen.'],
        ['f', 'Wir planen, im Mai ___. (umziehen)', 'umzuziehen', 'Separable: um-zu-ziehen.'],
        ['f', 'Ich kann heute nicht ___. (kommen)', 'kommen', 'Modal verb: no zu.'],
        ['m', 'Es lohnt sich, …', 'Mitglied im Mieterverein zu werden.|Mitglied im Mieterverein werden.|zu Mitglied im Mieterverein werden.', 0, 'zu before the last infinitive.'],
        ['m', 'Hast du vergessen, …?', 'mich anzurufen|mich anrufen|mich zu anrufen', 0, 'Separable: anzurufen.'],
        ['m', 'Ich möchte …', 'ausziehen|auszuziehen|zu ausziehen', 0, 'möchte = modal: no zu.'],
        ['o', 'hast|du|Lust|zu helfen|mir', 'Hast du Lust, mir zu helfen', 'zu-infinitive last.'],
        ['o', 'ich|versuche|anzurufen|den Vermieter', 'Ich versuche, den Vermieter anzurufen', 'Separable: anzurufen.'],
        ['t', 'It is important to give notice in writing.', 'Es ist wichtig, schriftlich zu kündigen', 'Es ist wichtig, … zu.'],
        ['t', 'Don\'t forget to call the landlord! (informal)', 'Vergiss nicht, den Vermieter anzurufen', 'vergessen + anzurufen.'],
        ['t', 'Do you feel like going to the lake? (informal)', 'Hast du Lust, an den See zu gehen|Hast du Lust, zum See zu gehen', 'Lust haben + zu.']],
      trans: [['I am trying to find a plumber.', 'Ich versuche, einen Installateur zu finden|Ich versuche, einen Klempner zu finden'], ['It is important to read the contract carefully.', 'Es ist wichtig, den Vertrag genau zu lesen'], ['I forgot to pay the rent.', 'Ich habe vergessen, die Miete zu zahlen|Ich habe vergessen, die Miete zu bezahlen|Ich habe vergessen, die Miete zu überweisen'],
        ['Don\'t forget to turn off the main tap! (formal)', 'Vergessen Sie nicht, den Haupthahn zuzudrehen'], ['Do you have time to help me? (informal)', 'Hast du Zeit, mir zu helfen'], ['It is hard to find a flat.', 'Es ist schwer, eine Wohnung zu finden']] }
  ],
  roleplay: { title: 'Reporting a defect', role: 'You are Herr Brandt from Hausverwaltung Krüger, the property management. A tenant calls to report a problem in their flat. Ask what exactly is broken, since when, where in the flat, whether it is dangerous (water, gas, electricity), what they have done so far, and when they are at home. Promise to send a workman and a written confirmation. Use Sie and natural A2-level German.', start: 'Hausverwaltung Krüger, Brandt am Apparat. Was kann ich für Sie tun?' },
  writing: { title: 'Reporting a defect in writing', prompt: 'In Ihrer Wohnung ist etwas kaputt (zum Beispiel das Fenster im Schlafzimmer oder die Dusche). Schreiben Sie eine E-Mail an die Hausverwaltung (60–80 Wörter): Was ist kaputt? Seit wann? Was haben Sie schon gemacht? Wann sind Sie zu Hause? Bitten Sie um schnelle Hilfe.',
    model: 'Sehr geehrte Damen und Herren,\nich wohne in der Goethestraße 12, 2. Stock links. Seit Montag lässt sich das Fenster im Schlafzimmer nicht mehr schließen. Es zieht sehr, und nachts ist es kalt im Zimmer. Ich habe versucht, das Fenster selbst zu reparieren, aber es hat nicht funktioniert. Ich bin jeden Tag ab 16 Uhr zu Hause. Bitte schicken Sie so schnell wie möglich einen Handwerker.\nMit freundlichen Grüßen\nLina Nowak',
    rubric: [['I gave my address and floor.', 'I said what is broken and since when.', 'I said what I have already done.', 'I said when I am at home.', 'Formal letter: Sehr geehrte …, Mit freundlichen Grüßen; at least one zu-infinitive.'], 'Ask for a written confirmation.'] },
  transfer: { title: 'Water in the bathroom', who: 'Herr Brandt from the property management, on the phone',
    sit: 'On Saturday evening you notice water dripping from the ceiling in your bathroom. You call the emergency number of the property management.',
    goals: ['Describe the problem clearly: what, where, since when', 'Say what you have already done', 'Agree what happens next and ask about the costs'],
    open: 'Hausverwaltung Krüger, Notdienst, Brandt. Was ist passiert?',
    twist: 'Ein Installateur kann leider erst morgen früh um acht kommen. Können Sie die Nachbarn oben fragen, ob bei ihnen Wasser auf dem Boden ist?',
    m1: 'Guten Abend, hier ist Lina Nowak aus der Goethestraße 12. Im Bad tropft Wasser von der Decke, seit etwa einer Stunde. Ich habe einen Eimer auf den Boden gestellt.',
    m2: 'Erst morgen? Okay, ich gehe sofort nach oben und frage die Nachbarn. Und wer bezahlt den Schaden?',
    conv: [[0, 'Hausverwaltung Krüger, Notdienst, Brandt. Was ist passiert?', 'Krüger property management, emergency service, Brandt. What has happened?'],
      [1, 'Guten Abend, hier ist Lina Nowak aus der Goethestraße 12. Im Bad tropft Wasser von der Decke.', 'Good evening, this is Lina Nowak from Goethestraße 12. Water is dripping from the ceiling in the bathroom.'],
      [0, 'Seit wann tropft es?', 'Since when has it been dripping?'],
      [1, 'Seit etwa einer Stunde. Es wird immer mehr.', 'For about an hour. It\'s getting more and more.'],
      [0, 'Was haben Sie schon gemacht?', 'What have you done so far?'],
      [1, 'Ich habe einen Eimer auf den Boden gestellt und die Handtücher aus dem Bad genommen.', 'I put a bucket on the floor and took the towels out of the bathroom.'],
      [0, 'Sehr gut. Ist Wasser in der Nähe von Steckdosen oder Lampen?', 'Very good. Is there water near sockets or lamps?'],
      [1, 'Nein, die Lampe ist auf der anderen Seite. Aber ich habe trotzdem Angst.', 'No, the lamp is on the other side. But I\'m still scared.'],
      [0, 'Ein Installateur kann leider erst morgen früh um acht kommen.', 'Unfortunately a plumber can\'t come until eight tomorrow morning.'],
      [1, 'Erst morgen? Was soll ich bis dahin machen?', 'Not until tomorrow? What should I do until then?'],
      [0, 'Können Sie die Nachbarn oben fragen, ob bei ihnen Wasser auf dem Boden ist?', 'Can you ask the neighbours upstairs whether there is water on their floor?'],
      [1, 'Ja, ich gehe sofort nach oben. Soll ich Sie danach noch einmal anrufen?', 'Yes, I\'ll go upstairs right away. Should I call you again afterwards?'],
      [0, 'Ja, bitte. Und machen Sie Fotos von dem Schaden.', 'Yes, please. And take photos of the damage.'],
      [1, 'Mache ich. Noch eine Frage: Wer bezahlt den Schaden?', 'I will. One more question: who pays for the damage?'],
      [0, 'Das klären wir mit der Versicherung. Sie müssen nichts bezahlen.', 'We\'ll sort that out with the insurance. You don\'t have to pay anything.']] },
  talk: {
    quick: [
      ['Was war schon einmal in Ihrer Wohnung kaputt?', 'What has been broken in your flat before?', 'Einmal hat die Waschmaschine nicht funktioniert. Der Vermieter hat einen Handwerker geschickt.'],
      ['Wo liegen bei Ihnen die Schlüssel, wenn Sie nach Hause kommen?', 'Where do your keys go when you come home?', 'Ich lege die Schlüssel immer auf den kleinen Tisch neben der Tür.'],
      ['Was ist Ihnen bei einer Wohnung wichtig?', 'What is important to you in a flat?', 'Es ist mir wichtig, einen Balkon zu haben und in der Nähe von einem Park zu wohnen.']],
    twist: { say: 'Ach so, Moment: Laut Ihrem Mietvertrag müssen Sie kleine Reparaturen bis 100 Euro selbst bezahlen.', en: 'Oh, wait: according to your rental contract you have to pay for small repairs up to 100 euros yourself.', opts: [
      ['Aber die Heizung ist doch keine kleine Reparatur. Können Sie das bitte noch einmal prüfen?', true, 'You object politely and ask them to check.'],
      ['Das wusste ich nicht. Wo steht das genau im Vertrag?', true, 'You ask for the exact place in the contract.'],
      ['Gut, dann bezahle ich 2000 Euro.', false, 'Only small repairs up to 100 euros: don\'t agree to pay everything.']] },
    talk: { who: 'Herr Brandt from the property management', start: 'a', nodes: {
      a: ['Hausverwaltung Krüger, Brandt. Was kann ich für Sie tun?', 'Krüger property management, Brandt. What can I do for you?', 'Guten Tag, bei mir ist die Heizung kaputt.',
        [[['heizung', 'kalt', 'warm'], 'Oh, die Heizung. In welchen Zimmern ist es kalt?', 'Oh, the heating. Which rooms are cold?', 'b'],
         [['wasser', 'tropft', 'nass', 'dusche', 'waschbecken', 'toilette'], 'Wasser? Wo genau ist das Wasser?', 'Water? Where exactly is the water?', 'b'],
         [['fenster', 'tür', 'licht', 'strom', 'kaputt'], 'Das tut mir leid. Wo genau ist das Problem?', 'I\'m sorry. Where exactly is the problem?', 'b']], 2],
      b: ['Wo genau?', 'Where exactly?', 'Im Wohnzimmer und im Bad.',
        [[['im', 'in der', 'küche', 'bad', 'wohnzimmer', 'schlafzimmer', 'flur'], 'Seit wann haben Sie das Problem?', 'Since when have you had the problem?', 'c']], 0],
      c: ['Seit wann?', 'Since when?', 'Seit gestern Abend.',
        [[['seit', 'gestern', 'heute', 'tagen', 'woche', 'morgen'], 'Und was haben Sie schon gemacht?', 'And what have you done so far?', 'd']], 0],
      d: ['Haben Sie schon etwas gemacht?', 'Have you done anything yet?', 'Ich habe einen Eimer unter das Waschbecken gestellt.',
        [[['gestellt', 'gelegt', 'zugedreht', 'versucht', 'eimer', 'handtuch'], 'Gut gemacht. Wann sind Sie zu Hause?', 'Well done. When are you at home?', 'e'],
         [['nichts', 'nein', 'noch nicht'], 'Kein Problem. Wann sind Sie zu Hause?', 'No problem. When are you at home?', 'e']], 0],
      e: ['Wann sind Sie zu Hause?', 'When are you at home?', 'Ab drei Uhr bin ich zu Hause.',
        [[['ab', 'uhr', 'nachmittag', 'morgen', 'immer', 'heute'], 'Gut, ich schicke Ihnen einen Handwerker.', 'Good, I\'ll send you a workman.', 'z']], 0],
      z: ['Sie bekommen eine Bestätigung per E-Mail. Auf Wiederhören!', 'You\'ll get a confirmation by e-mail. Goodbye!'] } },
    chunks: [['Ich möchte einen Schaden melden.', 'I\'d like to report some damage.', 'starting'], ['Seit … funktioniert … nicht mehr.', 'Since … the … hasn\'t been working.', 'describing a problem'], ['Ich habe schon versucht, … zu …', 'I\'ve already tried to …', 'saying what you did'], ['Wann kann ein Handwerker kommen?', 'When can a workman come?', 'asking for help'], ['Muss ich die Reparatur bezahlen?', 'Do I have to pay for the repair?', 'asking about costs'], ['Bitte schicken Sie mir eine Bestätigung.', 'Please send me a confirmation.', 'asking for something in writing']]
  },
  task: ['write', 'I can report a defect to the property management in writing.', 'The light in the stairwell of your building has been broken for a week. It is dark and dangerous in the evening. Write an e-mail to the property management.', ['Say who you are and where you live', 'Describe the problem and why it is dangerous', 'Ask for a quick repair and a reply'], 'Sehr geehrte Damen und Herren,\nich wohne in der Goethestraße 12 im zweiten Stock. Seit einer Woche funktioniert das Licht im Treppenhaus nicht mehr. Abends ist es ganz dunkel, und gestern ist meine Nachbarin fast auf der Treppe gefallen. Es ist wichtig, das Licht schnell zu reparieren. Bitte schicken Sie bald einen Handwerker und geben Sie mir kurz Bescheid.\nMit freundlichen Grüßen\nLina Nowak'],
  gloss: { krüger: '(name)', brandt: '(name)', nowak: '(name)', goethestraße: '(street name)', eiskalt: 'ice-cold', betroffen: 'affected', haupthahn: 'main water tap', installateur: 'plumber', vorher: 'beforehand', leitungen: 'pipes', 'sache des vermieters': 'the landlord\'s responsibility', froh: 'glad', 'per e-mail': 'by e-mail', 'auf wiederhören': 'goodbye (on the phone)' },
  dictation: [['Die Heizung funktioniert seit gestern nicht mehr.', 'The heating hasn\'t been working since yesterday.'], ['Ich habe den Eimer unter das Waschbecken gestellt.', 'I put the bucket under the washbasin.'], ['Die Kündigungsfrist beträgt drei Monate.', 'The notice period is three months.'], ['Es ist wichtig, den Vertrag genau zu lesen.', 'It is important to read the contract carefully.']]
});

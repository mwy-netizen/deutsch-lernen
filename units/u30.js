/* Unit 30 · Umwelt und Alltag (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u30', level: 'B1', title: 'Umwelt und Alltag', en: 'Environment and everyday life', boss: '🌱',
  goal: 'Discuss environmental topics, argue for and against, write a forum post (Goethe B1 writing part 2), and use two-part connectors (entweder … oder, sowohl … als auch, weder … noch) and je … desto.',
  culture: "Germany has a strong recycling culture: a deposit (Pfand) of 25 cents is charged on most plastic bottles and cans, 8 or 15 cents on glass bottles – you get it back at the machines in supermarkets. Rubbish is separated into several bins (see Unit 23). Many cities have low-emission zones (Umweltzonen) where cars need a green sticker. Repair cafés, where volunteers help fix broken appliances for free, exist in most towns, and second-hand shops and online marketplaces are popular. Energy is expensive, so people often air rooms briefly with windows wide open (Stoßlüften) instead of leaving them tilted, and turn down the heating at night. Climate protection is a big political topic; opinions differ, and it's normal to discuss it openly.",
  dialogue: { id: 'umwelt', title: 'A discussion about plastic and cars', who: ['Sophie', 'Ahmed'], lines: [
    [0, 'Ahmed, hast du schon gehört? Unsere Stadt will die Innenstadt ab nächstem Jahr für Autos sperren.'],
    [1, 'Ja, ich habe es in der Zeitung gelesen. Ich finde die Idee einerseits gut, andererseits mache ich mir Sorgen.'],
    [0, 'Warum denn Sorgen? Je weniger Autos in der Stadt fahren, desto besser ist die Luft.'],
    [1, 'Das stimmt. Aber ich arbeite in einem Laden in der Fußgängerzone, und viele Kunden kommen mit dem Auto. Wenn sie nicht mehr parken können, kaufen sie entweder im Internet oder im Einkaufszentrum am Stadtrand.'],
    [0, 'Das verstehe ich. Aber die Stadt will ja sowohl die Busse als auch die Radwege ausbauen.'],
    [1, 'Wenn das klappt, wäre es super. Bis jetzt fährt der Bus in meinem Viertel weder pünktlich noch oft genug.'],
    [0, 'Da hast du recht. Ich glaube, man müsste zuerst den Nahverkehr verbessern und dann die Autos reduzieren.'],
    [1, 'Genau das meine ich. Und was denkst du über das neue Gesetz zu Einwegverpackungen?'],
    [0, 'Das finde ich richtig. Je mehr Plastik wir vermeiden, desto weniger Müll landet im Meer.'],
    [1, 'Natürlich. Aber Mehrwegverpackungen sind oft teurer. Nicht jeder kann sich das leisten.'],
    [0, 'Das ist ein wichtiger Punkt. Aber man kann auch im Alltag viel machen, ohne Geld auszugeben. Ich nehme zum Beispiel immer meine eigene Tasche und meinen Kaffeebecher mit.'],
    [1, 'Das mache ich auch. Und seitdem wir zu Hause den Müll trennen, haben wir nur noch halb so viel Restmüll.'],
    [0, 'Toll! Ich gehe außerdem einmal im Monat ins Repair-Café. Letzte Woche haben sie dort meinen Toaster repariert.'],
    [1, 'Ein Repair-Café? Das kenne ich gar nicht. Wie funktioniert das?'],
    [0, 'Ehrenamtliche helfen dir, kaputte Geräte zu reparieren. Das ist kostenlos, man gibt nur eine kleine Spende.'],
    [1, 'Das ist eine super Idee. Je länger man Sachen benutzt, desto weniger muss man neu kaufen.'],
    [0, 'Eben. Also, was meinst du jetzt zur autofreien Innenstadt?'],
    [1, 'Ich bin nicht grundsätzlich dagegen. Aber die Stadt sollte die Geschäfte unterstützen, zum Beispiel mit einem Lieferservice.'],
    [0, 'Das ist ein guter Kompromiss. Schreib das doch ins Bürgerforum der Stadt!'],
    [1, 'Gute Idee. Das mache ich heute Abend.']],
    qs: [["What does the city want to do?", "Close the city centre to cars|Build a new car park|Make buses free", 0], ["Why is Ahmed worried?", "Customers of his shop might stop coming|He has no bike|He lives in the city centre", 0],
      ["What is a Repair Café?", "A place where volunteers help repair broken appliances|A café with cheap coffee|A shop for new appliances", 0], ["What compromise does Ahmed suggest?", "The city should support shops, e.g. with a delivery service|Cars only at night|No changes at all", 0]],
    qsDE: [["Was will die Stadt machen?", "Die Innenstadt für Autos sperren|Ein neues Parkhaus bauen|Die Busse kostenlos machen"], ["Warum macht sich Ahmed Sorgen?", "Die Kunden seines Ladens kommen vielleicht nicht mehr|Er hat kein Fahrrad|Er wohnt in der Innenstadt"],
      ["Was ist ein Repair-Café?", "Ein Ort, wo Ehrenamtliche helfen, kaputte Geräte zu reparieren|Ein Café mit billigem Kaffee|Ein Geschäft für neue Geräte"], ["Welchen Kompromiss schlägt Ahmed vor?", "Die Stadt soll die Geschäfte unterstützen, z. B. mit einem Lieferservice|Autos nur nachts|Gar keine Änderungen"]] },
  text: { id: 'forum', title: 'Forum: Autofreie Innenstadt – ja oder nein?', text: `Thema der Woche: Die Stadt plant, die Innenstadt ab Januar für Autos zu sperren. Was meinen Sie dazu?
Karin, 54: Ich bin absolut dafür. Ich wohne seit zwanzig Jahren in der Altstadt, und der Verkehr wird immer schlimmer. Je weniger Autos, desto ruhiger und gesünder ist es für alle. In vielen europäischen Städten funktioniert das schon lange, zum Beispiel in Kopenhagen oder in Gent. Dort sind die Innenstädte heute sowohl für Bewohner als auch für Touristen attraktiver.
Tobias, 38: Ich verstehe die Idee, aber ich bin dagegen. Ich bin Handwerker und muss mit meinem Transporter zu meinen Kunden fahren. Mit dem Lastenrad kann ich weder mein Werkzeug noch das Material transportieren. Wenn es keine Ausnahmen für Handwerker gibt, muss ich entweder höhere Preise verlangen oder auf Kunden in der Innenstadt verzichten.
Leyla, 27: Einerseits finde ich es wichtig, etwas für das Klima zu tun. Andererseits denke ich an meine Oma, die nicht mehr gut laufen kann. Wie soll sie zum Arzt kommen? Meiner Meinung nach braucht man deshalb gute Lösungen für ältere und behinderte Menschen, zum Beispiel kleine Elektrobusse, die regelmäßig fahren.
Martin, 45: Ich habe ein Geschäft am Marktplatz. Viele meiner Kunden kommen aus den Dörfern in der Umgebung, wo der Bus nur zweimal am Tag fährt. Ich befürchte, dass sie in Zukunft lieber ins Einkaufszentrum fahren, wo das Parken kostenlos ist. Je länger die Stadt mit einer Lösung wartet, desto mehr Geschäfte werden schließen.
Redaktion: Vielen Dank für Ihre Beiträge! Am 15. März findet im Rathaus eine Bürgerversammlung zum Thema statt.`,
    easy: `Die Stadt will die Innenstadt ab Januar für Autos sperren. Was meinen die Leute?
Karin, 54: Ich finde das super. Ich wohne in der Altstadt, und es gibt zu viel Verkehr. Weniger Autos bedeuten mehr Ruhe und bessere Luft.
Tobias, 38: Ich bin dagegen. Ich bin Handwerker und brauche mein Auto für Werkzeug und Material. Mit dem Fahrrad geht das nicht.
Leyla, 27: Das Klima ist wichtig. Aber meine Oma kann nicht gut laufen. Wie kommt sie zum Arzt? Wir brauchen kleine Busse für ältere Menschen.
Martin, 45: Ich habe ein Geschäft. Viele Kunden kommen aus den Dörfern mit dem Auto. Ich habe Angst, dass sie dann ins Einkaufszentrum fahren.
Am 15. März gibt es im Rathaus eine Versammlung zum Thema.`,
    gloss: 'thema der woche:topic of the week;plant:plans;sperren:close off;absolut:absolutely;dafür:in favour;altstadt:old town;verkehr:traffic;schlimmer:worse;ruhiger:quieter;europäischen:European;bewohner:residents;touristen:tourists;attraktiver:more attractive;dagegen:against it;handwerker:tradesperson;transporter:van;lastenrad:cargo bike;werkzeug:tools;material:materials;ausnahmen:exceptions;verlangen:charge;verzichten auf:do without;klima:climate;laufen:walk;meiner meinung nach:in my opinion;lösungen:solutions;behinderte:disabled;elektrobusse:electric buses;regelmäßig:regularly;dörfern:villages;umgebung:surrounding area;befürchte:fear;einkaufszentrum:shopping centre;schließen:close;redaktion:editorial team;beiträge:contributions;bürgerversammlung:public meeting',
    qs: [["Why is Karin in favour?", "Less traffic makes it quieter and healthier|She has no car|She works in Copenhagen", 0], ["What is Tobias's problem?", "He needs his van for tools and materials|He lives far away|He doesn't like bikes", 0],
      ["What does Leyla suggest?", "Small electric buses for older and disabled people|More car parks|Free taxis", 0], ["What does Martin fear?", "Customers will go to the shopping centre instead|Prices will fall|The market will close", 0]],
    qsDE: [["Warum ist Karin dafür?", "Weniger Verkehr macht es ruhiger und gesünder|Sie hat kein Auto|Sie arbeitet in Kopenhagen"], ["Was ist das Problem von Tobias?", "Er braucht seinen Transporter für Werkzeug und Material|Er wohnt weit weg|Er mag keine Fahrräder"],
      ["Was schlägt Leyla vor?", "Kleine Elektrobusse für ältere und behinderte Menschen|Mehr Parkplätze|Kostenlose Taxis"], ["Was befürchtet Martin?", "Die Kunden fahren lieber ins Einkaufszentrum|Die Preise fallen|Der Markt schließt"]] },
  words: `die Innenstadt|city centre|Unsere Stadt will die [Innenstadt] ab nächstem Jahr für Autos sperren.|Our city wants to close the city centre to cars from next year.
sperren|to close off, to block|Unsere Stadt will die Innenstadt ab nächstem Jahr für Autos [sperren].|Our city wants to close the city centre to cars from next year.
einerseits … andererseits|on the one hand … on the other hand|Ich finde die Idee [einerseits] gut, [andererseits] mache ich mir Sorgen.|On the one hand I like the idea, on the other hand I'm worried.
sich Sorgen machen|to worry|andererseits [mache] ich mir [Sorgen].|on the other hand I'm worried.
je … desto|the … the|[Je] weniger Autos in der Stadt fahren, [desto] besser ist die Luft.|The fewer cars drive in the city, the better the air is.
die Luft|air|Je weniger Autos in der Stadt fahren, desto besser ist die [Luft].|The fewer cars drive in the city, the better the air is.
die Fußgängerzone|pedestrian zone|Aber ich arbeite in einem Laden in der [Fußgängerzone]|But I work in a shop in the pedestrian zone
entweder … oder|either … or|kaufen sie [entweder] im Internet [oder] im Einkaufszentrum am Stadtrand.|they'll buy either online or in the shopping centre on the edge of town.
sowohl … als auch|both … and|Aber die Stadt will ja [sowohl] die Busse [als auch] die Radwege ausbauen.|But the city wants to expand both the buses and the cycle paths.
ausbauen|to expand, to develop|Aber die Stadt will ja sowohl die Busse als auch die Radwege [ausbauen].|But the city wants to expand both the buses and the cycle paths.
weder … noch|neither … nor|Bis jetzt fährt der Bus in meinem Viertel [weder] pünktlich [noch] oft genug.|Until now the bus in my area runs neither on time nor often enough.
das Viertel|neighbourhood, district|Bis jetzt fährt der Bus in meinem [Viertel] weder pünktlich noch oft genug.|Until now the bus in my area runs neither on time nor often enough.
der Nahverkehr|local public transport|man müsste zuerst den [Nahverkehr] verbessern und dann die Autos reduzieren.|you'd first have to improve local transport and then reduce cars.
reduzieren|to reduce|man müsste zuerst den Nahverkehr verbessern und dann die Autos [reduzieren].|you'd first have to improve local transport and then reduce cars.
die Einwegverpackung|disposable packaging|Und was denkst du über das neue Gesetz zu [Einwegverpackungen]?|And what do you think about the new law on disposable packaging?
vermeiden|to avoid|Je mehr Plastik wir [vermeiden], desto weniger Müll landet im Meer.|The more plastic we avoid, the less rubbish ends up in the sea.
landen|to end up, to land|Je mehr Plastik wir vermeiden, desto weniger Müll [landet] im Meer.|The more plastic we avoid, the less rubbish ends up in the sea.
sich etwas leisten|to afford something|Nicht jeder kann [sich] das [leisten].|Not everyone can afford that.
eigen|own|Ich nehme zum Beispiel immer meine [eigene] Tasche und meinen Kaffeebecher mit.|For example, I always take my own bag and my coffee cup.
der Restmüll|general waste|haben wir nur noch halb so viel [Restmüll].|we only have half as much general waste.
der Ehrenamtliche|volunteer|[Ehrenamtliche] helfen dir, kaputte Geräte zu reparieren.|Volunteers help you repair broken appliances.
die Spende|donation|Das ist kostenlos, man gibt nur eine kleine [Spende].|It's free, you just give a small donation.
grundsätzlich|fundamentally, in principle|Ich bin nicht [grundsätzlich] dagegen.|I'm not against it in principle.
dagegen sein|to be against (it)|Ich bin nicht grundsätzlich [dagegen].|I'm not against it in principle.
der Kompromiss|compromise|Das ist ein guter [Kompromiss].|That's a good compromise.
dafür sein|to be in favour|Ich bin absolut [dafür].|I'm absolutely in favour.
der Verkehr|traffic|und der [Verkehr] wird immer schlimmer.|and the traffic is getting worse and worse.
der Handwerker|tradesperson, craftsman|Ich bin [Handwerker] und muss mit meinem Transporter zu meinen Kunden fahren.|I'm a tradesman and have to drive to my customers in my van.
verzichten auf|to do without|oder auf Kunden in der Innenstadt [verzichten].|or do without customers in the city centre.
das Klima|climate|Einerseits finde ich es wichtig, etwas für das [Klima] zu tun.|On the one hand I think it's important to do something for the climate.
meiner Meinung nach|in my opinion|[Meiner Meinung nach] braucht man deshalb gute Lösungen für ältere und behinderte Menschen|In my opinion we therefore need good solutions for older and disabled people
die Umgebung|surrounding area|Viele meiner Kunden kommen aus den Dörfern in der [Umgebung]|Many of my customers come from the villages in the surrounding area
befürchten|to fear|Ich [befürchte], dass sie in Zukunft lieber ins Einkaufszentrum fahren|I fear that in future they'll prefer to go to the shopping centre
der Beitrag|contribution, post|Vielen Dank für Ihre [Beiträge]!|Thank you very much for your contributions!`,
  grammar: [
    { id: 'zweiteilig', short: 'entweder … oder', ecat: 'Word order', title: 'Sowohl … als auch, weder … noch: two-part connectors', goal: 'Link ideas with entweder … oder, sowohl … als auch, weder … noch, nicht nur … sondern auch, zwar … aber.',
      target: 'entweder oder sowohl als auch weder noch zwar aber nicht nur sondern auch',
      body: `<h3>1 · Five pairs</h3>
<table><tr><th>pair</th><th>meaning</th><th>example</th></tr>
<tr><td>entweder … oder</td><td>either … or</td><td>Sie kaufen <b>entweder</b> im Internet <b>oder</b> im Einkaufszentrum.</td></tr>
<tr><td>sowohl … als auch</td><td>both … and</td><td>Die Stadt baut <b>sowohl</b> die Busse <b>als auch</b> die Radwege aus.</td></tr>
<tr><td>weder … noch</td><td>neither … nor</td><td>Der Bus fährt <b>weder</b> pünktlich <b>noch</b> oft genug.</td></tr>
<tr><td>nicht nur … sondern auch</td><td>not only … but also</td><td>Das spart <b>nicht nur</b> Geld, <b>sondern auch</b> Energie.</td></tr>
<tr><td>zwar … aber</td><td>admittedly … but</td><td>Mehrweg ist <b>zwar</b> teurer, <b>aber</b> besser für die Umwelt.</td></tr></table>
<h3>2 · Word order</h3>
<p>Between parts of a sentence: no change. Between whole clauses: <i><b>Entweder</b> nehme ich den Bus, <b>oder</b> ich fahre mit dem Rad.</i> (entweder can start the clause and the verb follows; after oder normal order.)<br><i><b>Zwar</b> ist das teurer, <b>aber</b> …</i> / <i>Das ist <b>zwar</b> teurer, <b>aber</b> …</i></p>
<h3>3 · weder … noch = no nicht / kein</h3>
<p><i>Ich habe <b>weder</b> Zeit <b>noch</b> Geld.</i> (not: weder keine …)</p>`,
      ex: [
        ['f', 'Sie kaufen entweder im Internet ___ im Einkaufszentrum.', 'oder', 'entweder … oder.'],
        ['f', 'Die Stadt baut sowohl die Busse ___ auch die Radwege aus.', 'als', 'sowohl … als auch.'],
        ['f', 'Der Bus fährt weder pünktlich ___ oft genug.', 'noch', 'weder … noch.'],
        ['f', 'Das spart nicht nur Geld, ___ auch Energie.', 'sondern', 'nicht nur … sondern auch.'],
        ['f', 'Mehrweg ist ___ teurer, aber besser für die Umwelt.', 'zwar', 'zwar … aber.'],
        ['f', 'Mit dem Lastenrad kann ich ___ mein Werkzeug noch das Material transportieren.', 'weder', 'weder … noch.'],
        ['f', 'Die Innenstädte sind ___ für Bewohner als auch für Touristen attraktiver.', 'sowohl', 'sowohl … als auch.'],
        ['m', 'I have neither time nor money.', 'Ich habe weder Zeit noch Geld.|Ich habe weder keine Zeit noch Geld.|Ich habe nicht Zeit noch Geld.', 0, 'No kein with weder.'],
        ['m', 'Either we take the bus, or we walk.', 'Entweder nehmen wir den Bus, oder wir gehen zu Fuß.|Entweder wir nehmen den Bus, oder gehen wir zu Fuß.|Oder wir nehmen den Bus, entweder zu Fuß.', 0, 'After oder: normal order.'],
        ['m', 'Das Auto ist … praktisch, aber schlecht für die Umwelt.', 'zwar|sowohl|weder', 0, 'zwar … aber.'],
        ['o', 'ich|trenne|sowohl Papier|als auch|Plastik', 'Ich trenne sowohl Papier als auch Plastik', 'sowohl … als auch.'],
        ['t', 'The bus is neither punctual nor cheap.', 'Der Bus ist weder pünktlich noch billig|Der Bus ist weder pünktlich noch günstig', 'weder … noch.']],
      extra: [
        ['f', 'Wir fahren ___ mit dem Zug oder mit dem Bus.', 'entweder', 'entweder … oder.'],
        ['f', 'Er isst weder Fleisch ___ Fisch.', 'noch', 'weder … noch.'],
        ['f', 'Das ist zwar praktisch, ___ teuer.', 'aber', 'zwar … aber.'],
        ['f', 'Sie spricht sowohl Arabisch ___ auch Französisch.', 'als', 'als auch.'],
        ['f', 'Fahrradfahren ist nicht ___ gesund, sondern auch billig.', 'nur', 'nicht nur.'],
        ['f', 'Entweder du hilfst mir, ___ ich mache es allein.', 'oder', 'oder + normal order.'],
        ['m', 'Both children and adults …', 'Sowohl Kinder als auch Erwachsene …|Sowohl Kinder auch als Erwachsene …|Weder Kinder als auch Erwachsene …', 0, 'sowohl … als auch.'],
        ['m', 'Ich habe … ein Auto noch einen Führerschein.', 'weder|nicht|kein', 0, 'weder … noch.'],
        ['m', 'Zwar ist das Repair-Café klein, …', 'aber die Leute sind sehr hilfsbereit.|sondern die Leute sind sehr hilfsbereit.|oder die Leute sind sehr hilfsbereit.', 0, 'zwar … aber.'],
        ['o', 'ich|habe|weder|Zeit|noch|Lust', 'Ich habe weder Zeit noch Lust', 'weder … noch.'],
        ['o', 'entweder|nehmen|wir|den Bus|oder|das Rad', 'Entweder nehmen wir den Bus oder das Rad', 'entweder … oder.'],
        ['t', 'not only cheaper but also healthier', 'nicht nur billiger, sondern auch gesünder|nicht nur günstiger, sondern auch gesünder', 'nicht nur … sondern auch.'],
        ['t', 'either online or in the shop', 'entweder online oder im Geschäft|entweder im Internet oder im Geschäft|entweder online oder im Laden', 'entweder … oder.'],
        ['t', 'It\'s admittedly expensive, but good.', 'Es ist zwar teuer, aber gut|Das ist zwar teuer, aber gut', 'zwar … aber.']],
      trans: [['They buy either online or in the shopping centre.', 'Sie kaufen entweder im Internet oder im Einkaufszentrum|Sie kaufen entweder online oder im Einkaufszentrum'], ['The city is expanding both the buses and the cycle paths.', 'Die Stadt baut sowohl die Busse als auch die Radwege aus'], ['The bus runs neither on time nor often enough.', 'Der Bus fährt weder pünktlich noch oft genug'],
        ['That saves not only money but also energy.', 'Das spart nicht nur Geld, sondern auch Energie'], ['Reusable is admittedly more expensive, but better.', 'Mehrweg ist zwar teurer, aber besser'], ['I have neither time nor money.', 'Ich habe weder Zeit noch Geld']] },
    { id: 'jedesto', short: 'je … desto', ecat: 'Comparison', title: 'Je weniger Autos, desto besser die Luft: je … desto', goal: 'Say that two things change together with je + comparative …, desto + comparative.',
      target: 'je desto umso weniger mehr besser länger',
      wo: [['je-clause', 'Je:q weniger_Autos:s fahren,:ve desto:q besser:o ist:v die_Luft.:s'], ['example 2', 'Je:q länger:o man_Sachen:s benutzt,:ve desto:q weniger:o muss:v man:s kaufen.:o'], 'je-part: verb at the end. desto-part: desto + comparative, then the verb.'],
      body: `<h3>1 · The structure</h3>
<p><b>Je</b> + comparative … verb at the end, <b>desto</b> + comparative + verb + subject …</p>
<p><i><b>Je</b> mehr Plastik wir <b>vermeiden</b>, <b>desto</b> weniger Müll <b>landet</b> im Meer.</i><br><i><b>Je</b> länger man Sachen <b>benutzt</b>, <b>desto</b> weniger <b>muss</b> man neu kaufen.</i></p>
<h3>2 · Without verbs (short form)</h3>
<p><i><b>Je</b> früher, <b>desto</b> besser. <b>Je</b> weniger Autos, <b>desto</b> ruhiger.</i></p>
<h3>3 · umso = desto</h3>
<p><i>Je mehr Leute mitmachen, <b>umso</b> besser.</i></p>
<h3>4 · Comparatives you need</h3>
<p>mehr, weniger, besser, schlechter, länger, früher, später, teurer, billiger, schneller, ruhiger, gesünder.</p>`,
      ex: [
        ['f', '___ weniger Autos in der Stadt fahren, desto besser ist die Luft.', 'Je', 'je … desto.'],
        ['f', 'Je mehr Plastik wir vermeiden, ___ weniger Müll landet im Meer.', 'desto', 'desto.'],
        ['f', 'Je länger man Sachen benutzt, desto weniger ___ man neu kaufen. (müssen)', 'muss', 'desto + comp. + verb.'],
        ['f', 'Je früher, desto ___. (gut)', 'besser', 'Comparative.'],
        ['f', 'Je mehr man Rad ___, desto fitter wird man. (fahren)', 'fährt', 'je-part: verb at the end.'],
        ['f', 'Je länger die Stadt wartet, desto mehr Geschäfte ___ schließen. (werden)', 'werden', 'desto + comp. + verb.'],
        ['f', 'Je mehr Leute mitmachen, ___ besser. (= desto)', 'umso', 'umso = desto.'],
        ['m', 'The more you practise, the better you speak.', 'Je mehr man übt, desto besser spricht man.|Je mehr man übt, desto besser man spricht.|Je man mehr übt, desto spricht man besser.', 0, 'desto + comp. + verb + subject.'],
        ['m', 'Je … es ist, desto mehr Leute fahren mit dem Rad.', 'wärmer|warm|am wärmsten', 0, 'Comparative.'],
        ['m', 'Je weniger Autos, …', 'desto ruhiger.|desto ruhig.|so ruhiger.', 0, 'Short form.'],
        ['o', 'je|mehr|wir|recyceln|desto|weniger|Müll|haben|wir', 'Je mehr wir recyceln, desto weniger Müll haben wir', 'Verb end; desto + comp. + verb.'],
        ['t', 'The sooner, the better.', 'Je früher, desto besser|Je eher, desto besser|Je früher, umso besser', 'je … desto.']],
      extra: [
        ['f', 'Je teurer das Benzin ___, desto mehr Leute fahren Bus. (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Je älter ich werde, desto ___ schlafe ich. (wenig)', 'weniger', 'Comparative.'],
        ['f', 'Je mehr Bäume es gibt, desto ___ ist die Luft. (sauber)', 'sauberer', 'sauber → sauberer.'],
        ['f', 'Je schneller man fährt, desto mehr Benzin ___ man. (brauchen)', 'braucht', 'Verb after desto + comp.'],
        ['f', 'Je ___ man einkauft, desto weniger wirft man weg. (bewusst)', 'bewusster', 'Comparative.'],
        ['f', 'Je mehr ich lese, ___ mehr verstehe ich.', 'desto', 'desto.'],
        ['m', 'The more expensive, the better?', 'Je teurer, desto besser?|Je teuer, desto gut?|Desto teurer, je besser?', 0, 'Short form.'],
        ['m', 'Je länger ich in Deutschland lebe, …', 'desto besser verstehe ich die Kultur.|desto verstehe ich die Kultur besser.|desto besser ich verstehe die Kultur.', 0, 'desto + comp. + verb.'],
        ['m', 'Which is right?', 'Je mehr Leute kommen, desto lustiger wird es.|Je mehr Leute kommen, desto es wird lustiger.|Je kommen mehr Leute, desto lustiger wird es.', 0, 'Structure.'],
        ['o', 'je|wärmer|es|ist|desto|mehr|Leute|fahren|Rad', 'Je wärmer es ist, desto mehr Leute fahren Rad', 'je … desto.'],
        ['o', 'je|weniger|man|kauft|desto|mehr|spart|man', 'Je weniger man kauft, desto mehr spart man', 'je … desto.'],
        ['t', 'The more you use things, the less you have to buy.', 'Je länger man Sachen benutzt, desto weniger muss man kaufen|Je länger man Dinge benutzt, desto weniger muss man kaufen', 'je … desto.'],
        ['t', 'The fewer cars, the quieter.', 'Je weniger Autos, desto ruhiger', 'Short form.'],
        ['t', 'The older I get, the less I sleep.', 'Je älter ich werde, desto weniger schlafe ich', 'je … desto.']],
      trans: [['The fewer cars drive, the better the air is.', 'Je weniger Autos fahren, desto besser ist die Luft'], ['The more plastic we avoid, the less rubbish ends up in the sea.', 'Je mehr Plastik wir vermeiden, desto weniger Müll landet im Meer'], ['The longer you use things, the less you have to buy new.', 'Je länger man Sachen benutzt, desto weniger muss man neu kaufen'],
        ['The sooner, the better.', 'Je früher, desto besser|Je eher, desto besser'], ['The longer the city waits, the more shops will close.', 'Je länger die Stadt wartet, desto mehr Geschäfte werden schließen'], ['The more people join in, the better.', 'Je mehr Leute mitmachen, desto besser|Je mehr Leute mitmachen, umso besser']] },
    { id: 'argument', short: 'dafür, dagegen, meiner Meinung nach', ecat: 'Words', title: 'Einerseits …, andererseits …: arguing for and against', goal: 'Structure an argument with opinion phrases, connectors for pros and cons and a conclusion (Goethe B1 forum post).',
      target: 'einerseits andererseits meiner Meinung nach ich bin dafür ich bin dagegen außerdem zum Schluss',
      body: `<h3>1 · Giving your opinion</h3>
<p><i>Ich bin (absolut) <b>dafür / dagegen</b>, dass … · <b>Meiner Meinung nach</b> + verb … · Ich bin der <b>Meinung / Ansicht</b>, dass … · Ich <b>finde / glaube / denke</b>, dass …</i></p>
<h3>2 · Pros and cons</h3>
<table><tr><th>function</th><th>phrases</th></tr>
<tr><td>two sides</td><td><b>Einerseits</b> …, <b>andererseits</b> … · Auf der einen Seite …, auf der anderen Seite …</td></tr>
<tr><td>adding</td><td><b>Außerdem</b> … · Dazu kommt, dass … · Ein weiterer Vorteil ist …</td></tr>
<tr><td>contrast</td><td><b>Allerdings</b> … · Trotzdem … · Ein Nachteil ist …</td></tr>
<tr><td>example</td><td>Zum Beispiel … · Ich habe die Erfahrung gemacht, dass …</td></tr>
<tr><td>conclusion</td><td><b>Zusammenfassend</b> kann man sagen … · <b>Zum Schluss</b> … · Deshalb …</td></tr></table>
<h3>3 · Word order</h3>
<p>einerseits, andererseits, außerdem, allerdings, meiner Meinung nach take position 1 → verb next: <i><b>Meiner Meinung nach braucht</b> man gute Lösungen.</i></p>
<h3>4 · Reacting to others</h3>
<p><i>Da hast du recht. · Das sehe ich anders. · Das ist ein wichtiger Punkt, aber … · Ich bin nicht grundsätzlich dagegen, aber …</i></p>`,
      ex: [
        ['f', 'Ich finde die Idee ___ gut, andererseits mache ich mir Sorgen.', 'einerseits', 'einerseits … andererseits.'],
        ['f', 'Meiner Meinung ___ braucht man gute Lösungen.', 'nach', 'Meiner Meinung nach.'],
        ['f', 'Ich bin absolut ___. (in favour)', 'dafür', 'dafür sein.'],
        ['f', 'Ich verstehe die Idee, aber ich bin ___. (against)', 'dagegen', 'dagegen sein.'],
        ['f', 'Meiner Meinung nach ___ das eine gute Idee. (sein)', 'ist', 'Verb right after.'],
        ['f', '___ ist das Rad billiger. (in addition)', 'Außerdem', 'Adding.'],
        ['f', 'Das sehe ich ___. (differently)', 'anders', 'Disagreeing.'],
        ['m', 'Which is right?', 'Meiner Meinung nach ist das falsch.|Meiner Meinung nach das ist falsch.|Meiner Meinung das ist nach falsch.', 0, 'Verb second.'],
        ['m', 'Best start for a conclusion:', 'Zusammenfassend kann man sagen, dass …|Zuerst möchte ich sagen …|Zum Beispiel …', 0, 'Conclusion.'],
        ['m', 'Polite disagreement:', 'Das ist ein wichtiger Punkt, aber ich sehe das anders.|Das ist Quatsch.|Du hast keine Ahnung.', 0, 'Polite.'],
        ['o', 'einerseits|ist|das Auto|praktisch', 'Einerseits ist das Auto praktisch', 'Verb second.'],
        ['t', 'In my opinion that is a good compromise.', 'Meiner Meinung nach ist das ein guter Kompromiss', 'Meiner Meinung nach + verb.']],
      extra: [
        ['f', '___ ist das teuer. (however)', 'Allerdings', 'Contrast.'],
        ['f', 'Ich bin der ___, dass wir mehr Radwege brauchen.', 'Meinung', 'der Meinung sein.'],
        ['f', 'Ein weiterer ___ ist, dass es gesund ist. (advantage)', 'Vorteil', 'Vorteil.'],
        ['f', 'Ein ___ ist, dass es länger dauert. (disadvantage)', 'Nachteil', 'Nachteil.'],
        ['f', 'Auf der einen Seite …, auf der ___ Seite …', 'anderen', 'auf der anderen Seite.'],
        ['f', 'Da hast du ___. (right)', 'recht', 'recht haben.'],
        ['m', 'Andererseits …', 'gibt es auch Nachteile.|es gibt auch Nachteile.|auch Nachteile es gibt.', 0, 'Verb second.'],
        ['m', 'Adding an argument:', 'Dazu kommt, dass …|Zusammenfassend …|Das sehe ich anders.', 0, 'Dazu kommt.'],
        ['m', 'I\'m not against it in principle, but …', 'Ich bin nicht grundsätzlich dagegen, aber …|Ich bin grundsätzlich nicht dafür, sondern …|Ich bin nicht dagegen grundsätzlich, aber …', 0, 'grundsätzlich.'],
        ['o', 'ich|bin|dafür|dass|die Innenstadt|autofrei|wird', 'Ich bin dafür, dass die Innenstadt autofrei wird', 'dass → verb last.'],
        ['o', 'außerdem|spart|man|Geld', 'Außerdem spart man Geld', 'Verb second.'],
        ['t', 'On the one hand it\'s good, on the other hand it\'s expensive.', 'Einerseits ist es gut, andererseits ist es teuer|Einerseits ist das gut, andererseits ist das teuer|Einerseits ist es gut, andererseits teuer', 'einerseits … andererseits.'],
        ['t', 'I see that differently.', 'Das sehe ich anders|Ich sehe das anders', 'anders.'],
        ['t', 'In conclusion, one can say that …', 'Zusammenfassend kann man sagen, dass', 'Zusammenfassend.']],
      trans: [['On the one hand I like the idea, on the other hand I\'m worried.', 'Einerseits finde ich die Idee gut, andererseits mache ich mir Sorgen|Ich finde die Idee einerseits gut, andererseits mache ich mir Sorgen'], ['In my opinion we need good solutions.', 'Meiner Meinung nach brauchen wir gute Lösungen|Meiner Meinung nach braucht man gute Lösungen'], ['I\'m absolutely in favour.', 'Ich bin absolut dafür'],
        ['I understand the idea, but I\'m against it.', 'Ich verstehe die Idee, aber ich bin dagegen'], ['I\'m not against it in principle.', 'Ich bin nicht grundsätzlich dagegen'], ['That\'s a good compromise.', 'Das ist ein guter Kompromiss']] }
  ],
  roleplay: { title: 'Discussing a plan in the residents\' meeting', role: 'You are Herr Petersen, a resident at a tenants\' meeting. The property management proposes to replace ten car parking spaces in the courtyard with a garden and covered bike parking. You are against it because you need your car for work and parking in the street is difficult. Discuss with the learner, who has their own opinion. Use einerseits/andererseits, react to their arguments, and try to reach a compromise (e.g. five spaces stay). Use Sie.', start: 'Also, ich muss ehrlich sagen: Ich halte nichts von diesem Plan. Wo sollen wir denn dann parken? Was meinen Sie?' },
  writing: { title: 'Goethe B1: a forum post', prompt: 'Sie haben im Forum einer Zeitung den Beitrag „Autofreie Innenstadt – ja oder nein?" gelesen. Schreiben Sie Ihre Meinung (ca. 80–100 Wörter). Nennen Sie Argumente dafür und dagegen und sagen Sie, was Sie selbst denken. Benutzen Sie mindestens einen zweiteiligen Konnektor und je … desto.',
    model: 'Ich finde das Thema sehr wichtig. Einerseits bin ich dafür, dass weniger Autos in die Innenstadt fahren. Je weniger Verkehr es gibt, desto ruhiger und gesünder ist es für alle. Außerdem gibt es dann mehr Platz für Cafés und Spielplätze. Andererseits müssen sowohl ältere Menschen als auch Handwerker weiter in die Stadt kommen können. Der Bus fährt bei uns aber weder oft noch pünktlich genug. Meiner Meinung nach sollte die Stadt deshalb zuerst den Nahverkehr verbessern und Ausnahmen für Lieferanten und Menschen mit Behinderung machen. Dann wäre eine autofreie Innenstadt eine gute Lösung.',
    rubric: [['I gave arguments for and against.', 'I gave my own opinion clearly (Meiner Meinung nach …).', 'I used a two-part connector (sowohl … als auch, weder … noch, entweder … oder).', 'I used je … desto.', 'I used connectors like außerdem, andererseits, deshalb.'], 'Add a personal example (Ich habe die Erfahrung gemacht, dass …).'] },
  transfer: { title: 'At the Repair Café', who: 'Herr Groß, a volunteer at the Repair Café',
    sit: 'Your vacuum cleaner has stopped working. Instead of buying a new one, you bring it to the Repair Café in the community centre on Saturday.',
    goals: ['Describe the problem with the appliance', 'Ask how the Repair Café works and help with the repair', 'React when a spare part is needed'],
    open: 'Hallo! Willkommen im Repair-Café. Was haben Sie denn mitgebracht?',
    twist: 'Hm, ich sehe das Problem: Der Motor ist in Ordnung, aber das Kabel ist kaputt. Ein neues Kabel haben wir leider nicht hier. Sie müssen es entweder online bestellen oder im Elektrogeschäft kaufen.',
    m1: 'Hallo. Das ist mein Staubsauger. Er geht seit letzter Woche nicht mehr an. Er ist erst vier Jahre alt, und ich möchte ihn nicht einfach wegwerfen.',
    m2: 'Okay, dann bestelle ich das Kabel online. Je schneller ich es habe, desto besser. Kann ich nächsten Samstag wiederkommen, damit wir es zusammen einbauen?',
    conv: [[0, 'Hallo! Willkommen im Repair-Café. Was haben Sie denn mitgebracht?', 'Hello! Welcome to the Repair Café. What have you brought?'],
      [1, 'Hallo. Das ist mein Staubsauger. Er geht seit letzter Woche nicht mehr an.', 'Hello. This is my vacuum cleaner. It hasn\'t switched on since last week.'],
      [0, 'Wie alt ist er denn?', 'How old is it?'],
      [1, 'Erst vier Jahre. Ich möchte ihn nicht einfach wegwerfen.', 'Only four years. I don\'t want to just throw it away.'],
      [0, 'Sehr gut! Je länger man Geräte benutzt, desto besser für die Umwelt.', 'Very good! The longer you use appliances, the better for the environment.'],
      [1, 'Wie funktioniert das hier? Muss ich etwas bezahlen?', 'How does it work here? Do I have to pay anything?'],
      [0, 'Die Reparatur ist kostenlos. Wir freuen uns aber über eine kleine Spende.', 'The repair is free. But we\'re happy about a small donation.'],
      [1, 'Natürlich. Darf ich zuschauen?', 'Of course. May I watch?'],
      [0, 'Sie sollen sogar mithelfen! So lernen Sie es selbst. Halten Sie mal hier.', 'You\'re even supposed to help! That way you learn it yourself. Hold this here.'],
      [1, 'Und, sehen Sie schon, was kaputt ist?', 'And can you already see what\'s broken?'],
      [0, 'Ja, der Motor ist in Ordnung, aber das Kabel ist kaputt. Ein neues Kabel haben wir leider nicht.', 'Yes, the motor is fine, but the cable is broken. Unfortunately we don\'t have a new cable.'],
      [1, 'Wo bekomme ich so ein Kabel?', 'Where can I get a cable like that?'],
      [0, 'Entweder online oder im Elektrogeschäft in der Bahnhofstraße.', 'Either online or in the electrical shop on Bahnhofstraße.'],
      [1, 'Dann bestelle ich es online. Kann ich nächsten Samstag wiederkommen?', 'Then I\'ll order it online. Can I come back next Saturday?'],
      [0, 'Gern! Dann bauen wir es zusammen ein. Bis Samstag!', 'Gladly! Then we\'ll fit it together. See you on Saturday!']] },
  talk: {
    quick: [
      ['Was tun Sie im Alltag für die Umwelt?', 'What do you do for the environment in everyday life?', 'Ich fahre sowohl zur Arbeit als auch zum Einkaufen mit dem Rad, und ich trenne den Müll.'],
      ['Sind Sie für oder gegen eine autofreie Innenstadt?', 'Are you for or against a car-free city centre?', 'Einerseits bin ich dafür, andererseits muss der Bus dann besser fahren.'],
      ['Wie ist das Thema Umwelt in Ihrem Herkunftsland?', 'What is the topic of the environment like in your country of origin?', 'In meinem Land gibt es weder Pfand noch Mülltrennung. Je mehr ich hier sehe, desto mehr denke ich darüber nach.']],
    twist: { say: 'Moment, ich habe gerade gelesen: Die Stadt hat den Plan geändert. Lieferverkehr und Handwerker dürfen morgens bis zehn Uhr in die Innenstadt.', en: 'Wait, I\'ve just read: the city has changed the plan. Deliveries and tradespeople may enter the city centre in the morning until ten.', opts: [
      ['Das ist ja eine gute Nachricht! Dann sind meine Sorgen schon viel kleiner.', true, 'You react and change your opinion a little.'],
      ['Gut, aber was ist mit den Kunden, die mit dem Auto kommen?', true, 'You react and ask about another problem.'],
      ['Das ändert nichts, Handwerker dürfen ja gar nicht in die Stadt.', false, 'Listen again: they may enter until ten.']] },
    talk: { who: 'Sophie, your colleague', start: 'a', nodes: {
      a: ['Was hältst du von der autofreien Innenstadt?', 'What do you think of the car-free city centre?', 'Einerseits finde ich die Idee gut, andererseits mache ich mir Sorgen.',
        [[['einerseits', 'andererseits', 'gut', 'sorgen', 'aber'], 'Warum machst du dir Sorgen?', 'Why are you worried?', 'b'],
         [['dafür', 'super', 'toll'], 'Ich auch! Je weniger Autos, desto besser. Siehst du auch Nachteile?', 'Me too! The fewer cars, the better. Do you see any disadvantages?', 'b'],
         [['dagegen', 'schlecht', 'nicht gut'], 'Wirklich? Warum bist du dagegen?', 'Really? Why are you against it?', 'b']], 0],
      b: ['Was ist das Problem?', 'What\'s the problem?', 'Der Bus fährt weder pünktlich noch oft genug.',
        [[['bus', 'pünktlich', 'kunden', 'geschäft', 'laden', 'oma', 'alte'], 'Da hast du recht. Was wäre eine Lösung?', 'You\'re right. What would be a solution?', 'c']], 0],
      c: ['Was wäre eine Lösung?', 'What would be a solution?', 'Meiner Meinung nach muss die Stadt zuerst den Nahverkehr verbessern.',
        [[['meinung', 'zuerst', 'verbessern', 'sollte', 'lösung', 'bus', 'lieferservice'], 'Das ist ein guter Kompromiss!', 'That\'s a good compromise!', 'z']], 0],
      z: ['Schreib das doch ins Bürgerforum!', 'Why not write that in the citizens\' forum!'] } },
    chunks: [['Ich bin dafür / dagegen, dass …', 'I\'m for / against …', 'opinion'], ['Einerseits …, andererseits …', 'On the one hand …, on the other …', 'two sides'], ['Meiner Meinung nach …', 'In my opinion …', 'opinion'], ['Je …, desto …', 'The …, the …', 'connections'], ['Das sehe ich anders.', 'I see that differently.', 'disagreeing'], ['Das ist ein guter Kompromiss.', 'That\'s a good compromise.', 'agreeing']]
  },
  task: ['write', 'I can write a forum post with arguments for and against.', 'A local newspaper asks: "Sollte Plastikgeschirr bei Stadtfesten verboten werden?" Write your post (80–100 words).', ['Arguments for and against (einerseits / andererseits)', 'At least one two-part connector and je … desto', 'Your clear opinion and a suggestion'], 'Ich finde, das ist eine wichtige Frage. Einerseits ist Plastikgeschirr praktisch und billig. Andererseits produziert ein Stadtfest so sehr viel Müll. Je mehr Menschen kommen, desto größer ist der Müllberg am Ende. Es gibt aber Alternativen: Man kann entweder Mehrweggeschirr mit Pfand benutzen oder Geschirr aus Papier. Das ist zwar etwas teurer, aber viel besser für die Umwelt. Meiner Meinung nach sollte die Stadt Plastikgeschirr verbieten und den Vereinen helfen, Mehrweggeschirr zu leihen. So profitieren sowohl die Umwelt als auch die Besucher.'],
  gloss: { sophie: '(name)', ahmed: '(name)', 'hast du schon gehört': 'have you heard', 'ab nächstem jahr': 'from next year', zeitung: 'newspaper', laden: 'shop', kunden: 'customers', parken: 'park', einkaufszentrum: 'shopping centre', stadtrand: 'edge of town', radwege: 'cycle paths', klappt: 'works', 'da hast du recht': 'you\'re right there', 'genau das meine ich': 'that\'s exactly what I mean', gesetz: 'law', plastik: 'plastic', meer: 'sea', mehrwegverpackungen: 'reusable packaging', kaffeebecher: 'coffee cup', 'halb so viel': 'half as much', 'repair-café': 'Repair Café', toaster: 'toaster', geräte: 'appliances', eben: 'exactly', autofreien: 'car-free', lieferservice: 'delivery service', bürgerforum: 'citizens\' forum' },
  dictation: [['Je weniger Autos in der Stadt fahren, desto besser ist die Luft.', 'The fewer cars drive in the city, the better the air is.'], ['Der Bus fährt weder pünktlich noch oft genug.', 'The bus runs neither on time nor often enough.'], ['Einerseits finde ich die Idee gut, andererseits mache ich mir Sorgen.', 'On the one hand I like the idea, on the other I\'m worried.'], ['Meiner Meinung nach ist das ein guter Kompromiss.', 'In my opinion that\'s a good compromise.']]
});

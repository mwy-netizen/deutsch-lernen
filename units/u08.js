/* Unit 8 · Essen gehen (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u8', level: 'A1', title: 'Essen gehen', en: 'Eating out', boss: '🍽️',
  goal: 'Book a table, order food and drinks politely, complain about a problem and pay.',
  culture: "In a German restaurant you wait to be seated only in better places; in many cafés and pubs you just sit down. Call the waiter with \"Entschuldigung!\" (never by snapping or whistling). At the end you ask for the bill (\"Wir möchten zahlen, bitte\") and say if you pay together (zusammen) or separately (getrennt). A tip of about 5–10 % is normal: say the rounded total when you pay (\"Machen Sie 50\") or \"Stimmt so\" (keep the change). Tap water is not always free; many places have a cheaper lunch menu (Mittagstisch).",
  dialogue: { id: 'restaurant', title: 'In the restaurant', who: ['Kellnerin', 'Daniel'], lines: [
    [0, 'Guten Abend! Haben Sie reserviert?'],
    [1, 'Ja, auf den Namen Costa. Ein Tisch für zwei Personen.'],
    [0, 'Ah ja, Herr Costa. Bitte, hier am Fenster. Hier ist die Speisekarte.'],
    [1, 'Danke. Was können Sie uns empfehlen?'],
    [0, 'Heute ist der Fisch sehr gut. Er ist frisch und kommt mit Kartoffeln und Salat.'],
    [1, 'Das klingt lecker. Ich hätte gern den Fisch.'],
    [0, 'Und was möchten Sie trinken?'],
    [1, 'Ich würde gern ein Glas Weißwein trinken. Und meine Frau nimmt ein Wasser.'],
    [0, 'Gern. Und was möchte Ihre Frau essen?'],
    [1, 'Sie nimmt die Gemüsesuppe. Sie isst kein Fleisch.'],
    [1, 'Entschuldigung! Könnten Sie bitte kommen?'],
    [0, 'Ja, bitte? Ist alles in Ordnung?'],
    [1, 'Leider nicht ganz. Die Suppe ist kalt, und der Fisch ist zu salzig.'],
    [0, 'Oh, das tut mir leid! Ich bringe Ihnen sofort eine warme Suppe.'],
    [1, 'Danke. Und könnten Sie uns noch etwas Brot bringen?'],
    [0, 'Natürlich. Darf es sonst noch etwas sein?'],
    [1, 'Nein danke. Wir möchten dann bitte zahlen. Zusammen, bitte.'],
    [0, 'Das macht 46 Euro.'],
    [1, 'Machen Sie 50. Stimmt so.']],
    qs: [["Where is their table?", "By the window|Outside|Next to the kitchen", 0], ["What does Daniel's wife eat?", "Vegetable soup|Fish|Meat", 0],
      ["What is wrong with the food?", "The soup is cold and the fish is too salty|The fish is cold|Everything is fine", 0], ["How much tip does Daniel give?", "4 euros|10 euros|No tip", 0]] },
  text: { id: 'essen', title: 'Essen gehen in Deutschland', text: `In Deutschland gehen viele Leute gern essen. Am Wochenende sind die Restaurants oft voll. Deshalb ist es besser, einen Tisch zu reservieren. Das geht am Telefon oder online.
Mittags ist das Essen oft günstiger als abends. Viele Restaurants haben einen Mittagstisch: ein Gericht mit Suppe oder Salat für zehn oder zwölf Euro. Noch billiger und schneller ist ein Döner oder eine Currywurst an der Imbissbude. In großen Städten sind Restaurants meistens teurer als auf dem Land.
Am Ende fragt man: „Könnten wir bitte zahlen?" Die Kellnerin fragt dann: „Zusammen oder getrennt?" In Deutschland zahlt oft jeder für sich. Trinkgeld ist normal, meistens fünf bis zehn Prozent. Man gibt es direkt der Kellnerin und lässt es nicht auf dem Tisch liegen.
Ist das Essen zu kalt oder zu salzig? Dann sagt man es freundlich. Meistens bekommt man schnell ein neues Gericht. Und wer kein Fleisch isst, findet heute fast überall ein vegetarisches Gericht.`,
    easy: `In Deutschland gehen viele Leute gern essen. Am Wochenende sind die Restaurants oft voll. Deshalb ist es besser, einen Tisch zu reservieren.
Mittags ist das Essen oft günstiger als abends. Noch billiger und schneller ist ein Döner oder eine Currywurst. In großen Städten sind Restaurants teurer als auf dem Land.
Am Ende fragt man: „Könnten wir bitte zahlen?" Oft zahlt jeder für sich. Trinkgeld ist normal: fünf bis zehn Prozent.
Ist das Essen zu kalt? Dann sagt man es freundlich. Und wer kein Fleisch isst, findet fast überall ein vegetarisches Gericht.`,
    gloss: 'leute:people;voll:full;deshalb:that is why;telefon:telephone;online:online;mittags:at lunchtime;abends:in the evening;mittagstisch:lunch menu;zehn:ten;zwölf:twelve;noch:even;döner:doner kebab;currywurst:curry sausage;imbissbude:snack bar;städten:cities;meistens:mostly;land:countryside;am ende:at the end;fragt:asks;jeder für sich:everyone for themselves;normal:normal;prozent:per cent;gibt:gives;direkt:directly;lässt … liegen:leaves (lying);freundlich:friendly, politely;neues:new;wer:whoever;überall:everywhere;vegetarisches:vegetarian',
    qs: [["Why should you book a table at the weekend?", "The restaurants are often full|It is cheaper|You get a better table", 0], ["When is the food often cheaper?", "At lunchtime|In the evening|At the weekend", 0],
      ["What is a normal tip?", "5 to 10 per cent|20 per cent|Nothing", 0], ["Where do you leave the tip?", "You give it directly to the waiter|On the table|In a box at the door", 0]] },
  words: `reservieren|to book, reserve|Haben Sie [reserviert]?|Have you booked?
der Tisch|table|Ein [Tisch] für zwei Personen.|A table for two.
die Person|person|Ein Tisch für zwei [Personen].|A table for two.
das Fenster|window|Bitte, hier am [Fenster].|Please, here by the window.
die Speisekarte|menu|Hier ist die [Speisekarte].|Here is the menu.
empfehlen|to recommend|Was können Sie uns [empfehlen]?|What can you recommend?
der Fisch|fish|Heute ist der [Fisch] sehr gut.|The fish is very good today.
frisch|fresh|Er ist [frisch] und kommt mit Kartoffeln und Salat.|It's fresh and comes with potatoes and salad.
der Salat|salad|Er ist frisch und kommt mit Kartoffeln und [Salat].|It's fresh and comes with potatoes and salad.
lecker|tasty, delicious|Das klingt [lecker].|That sounds delicious.
ich hätte gern|I'd like|[Ich hätte gern] den Fisch.|I'd like the fish.
ich würde gern|I would like to|[Ich würde gern] ein Glas Weißwein trinken.|I'd like to drink a glass of white wine.
das Glas|glass|Ich würde gern ein [Glas] Weißwein trinken.|I'd like to drink a glass of white wine.
die Suppe|soup|Ich bringe Ihnen sofort eine warme [Suppe].|I'll bring you a warm soup right away.
das Fleisch|meat|Sie isst kein [Fleisch].|She doesn't eat meat.
könnten Sie|could you|Entschuldigung! [Könnten Sie] bitte kommen?|Excuse me! Could you come, please?
in Ordnung|all right, OK|Ist alles [in Ordnung]?|Is everything all right?
kalt|cold|Die Suppe ist [kalt], und der Fisch ist zu salzig.|The soup is cold, and the fish is too salty.
salzig|salty|Die Suppe ist kalt, und der Fisch ist zu [salzig].|The soup is cold, and the fish is too salty.
Das tut mir leid.|I'm sorry.|Oh, [das tut mir leid]!|Oh, I'm sorry!
warm|warm|Ich bringe Ihnen sofort eine [warme] Suppe.|I'll bring you a warm soup right away.
das Brot|bread|Und könnten Sie uns noch etwas [Brot] bringen?|And could you bring us some more bread?
zusammen|together|Wir möchten dann bitte zahlen. [Zusammen], bitte.|We'd like to pay then, please. Together, please.
Stimmt so.|Keep the change.|Machen Sie 50. [Stimmt so].|Make it 50. Keep the change.
besser|better|Deshalb ist es [besser], einen Tisch zu reservieren.|That's why it's better to book a table.
günstig|good value, cheap|Mittags ist das Essen oft [günstiger] als abends.|At lunchtime the food is often cheaper than in the evening.
das Gericht|dish|Viele Restaurants haben einen Mittagstisch: ein [Gericht] mit Suppe oder Salat für zehn oder zwölf Euro.|Many restaurants have a lunch menu: a dish with soup or salad for ten or twelve euros.
schnell|fast, quick|Noch billiger und [schneller] ist ein Döner oder eine Currywurst an der Imbissbude.|Even cheaper and faster is a doner kebab or a currywurst at the snack bar.
teuer|expensive|In großen Städten sind Restaurants meistens [teurer] als auf dem Land.|In big cities restaurants are usually more expensive than in the countryside.
getrennt|separately|Die Kellnerin fragt dann: „Zusammen oder [getrennt]?"|The waitress then asks: "Together or separately?"
das Trinkgeld|tip|[Trinkgeld] ist normal, meistens fünf bis zehn Prozent.|A tip is normal, usually five to ten per cent.
vegetarisch|vegetarian|Und wer kein Fleisch isst, findet heute fast überall ein [vegetarisches] Gericht.|And anyone who doesn't eat meat finds a vegetarian dish almost everywhere today.`,
  grammar: [
    { id: 'hoeflich', short: 'Polite requests', ecat: 'Verb forms', title: 'Könnten Sie …? Ich hätte gern …: polite requests', goal: 'Ask and order politely with hätte, würde and könnte.',
      target: 'hätte hättest hätten würde würdest würden könnte könnten könntest dürfte',
      wo: [['Polite question', 'Könnten:v Sie:s mir:o die_Speisekarte:o bringen?:ve'], ['Wish', 'Ich:s würde:v gern:n ein_Wasser:o trinken.:ve'], 'Like a modal verb: the second verb goes to the end.'],
      body: `<h3>1 · Three polite forms</h3>
<table class="conj"><tr><th>Pronoun</th><th>hätte (have)</th><th>würde (would)</th><th>könnte (could)</th></tr>
<tr><td>ich</td><td>hätte</td><td>würde</td><td>könnte</td></tr><tr><td>du</td><td>hättest</td><td>würdest</td><td>könntest</td></tr><tr><td>er / sie / es</td><td>hätte</td><td>würde</td><td>könnte</td></tr>
<tr><td>wir</td><td>hätten</td><td>würden</td><td>könnten</td></tr><tr><td>ihr</td><td>hättet</td><td>würdet</td><td>könntet</td></tr><tr><td>sie / Sie</td><td>hätten</td><td>würden</td><td>könnten</td></tr></table>
<h3>2 · Ordering</h3>
<p><b>Ich hätte gern</b> + thing: <i>Ich hätte gern den Fisch.</i> <b>Ich würde gern</b> + verb at the end: <i>Ich würde gern bestellen.</i></p>
<h3>3 · Asking someone to do something</h3>
<p><b>Könnten Sie</b> … + verb at the end: <i>Könnten Sie mir bitte die Rechnung bringen?</i> Even more polite than <i>Können Sie …?</i></p>
<h3>4 · Asking for permission</h3>
<p><i><b>Dürfte</b> ich kurz stören?</i> = May I disturb you for a moment?</p>`,
      ex: [
        ['f', 'Ich ___ gern den Fisch. (have)', 'hätte', 'Ordering: ich hätte gern.'],
        ['f', '___ Sie bitte kommen? (could)', 'Könnten', 'Polite request: Könnten Sie …?'],
        ['f', 'Ich ___ gern ein Glas Wein trinken. (would)', 'würde', 'ich würde gern + verb.'],
        ['f', 'Wir ___ gern zahlen. (would)', 'würden', 'wir würden.'],
        ['f', '___ du mir helfen? (could)', 'Könntest', 'du könntest.'],
        ['f', 'Könnten Sie uns noch etwas Brot ___? (bring)', 'bringen', 'The second verb at the end.'],
        ['f', 'Meine Frau ___ gern eine Suppe. (have)', 'hätte', 'sie hätte.'],
        ['m', 'The most polite way to ask for the bill:', 'Könnten wir bitte zahlen?|Zahlen!|Wir zahlen jetzt.', 0, 'Könnten wir …? is polite.'],
        ['m', 'Ich … gern einen Tisch für vier Personen.', 'hätte|würde|könnte', 0, 'With a thing: hätte gern.'],
        ['m', 'Ich würde gern …', 'bestellen|bestelle|bestellt', 0, 'würde + infinitive at the end.'],
        ['o', 'Sie|könnten|mir|helfen|bitte', 'Könnten Sie mir bitte helfen', 'Könnten first, verb at the end.'],
        ['t', 'I would like a coffee.', 'Ich hätte gern einen Kaffee|Ich möchte einen Kaffee', 'Ich hätte gern …']],
      extra: [
        ['f', '___ ihr morgen Zeit? (have)', 'Hättet', 'ihr hättet.'],
        ['f', 'Ich würde gern einen Tisch ___. (reserve)', 'reservieren', 'Infinitive at the end.'],
        ['f', 'Könnten Sie das bitte ___? (repeat)', 'wiederholen', 'Infinitive at the end.'],
        ['f', 'Wir ___ gern zwei Wasser. (have)', 'hätten', 'wir hätten.'],
        ['f', '___ ich kurz stören? (may)', 'Dürfte', 'Dürfte ich …?'],
        ['f', 'Er ___ gern Koch werden. (would)', 'würde', 'er würde.'],
        ['f', 'Könntest du das Fenster ___? (open: aufmachen)', 'aufmachen', 'Infinitive at the end, not separated.'],
        ['m', 'Which is polite?', 'Könnten Sie lauter sprechen?|Sprechen Sie lauter!|Lauter!', 0, 'Könnten Sie … ?'],
        ['m', 'Ich hätte gern …', 'die Rechnung|zahlen|bezahlen', 0, 'hätte gern + a thing.'],
        ['m', '… Sie mir die Speisekarte bringen?', 'Könnten|Hätten|Würden gern', 0, 'Könnten Sie … bringen?'],
        ['o', 'würde|ich|gern|bestellen', 'Ich würde gern bestellen', 'würde + gern + infinitive.'],
        ['o', 'hätten|wir|gern|die Rechnung', 'Wir hätten gern die Rechnung', 'hätten gern + thing.'],
        ['t', 'Could you bring me the bill?', 'Könnten Sie mir die Rechnung bringen|Könnten Sie mir bitte die Rechnung bringen', 'Könnten Sie … bringen?'],
        ['t', 'I would like to order.', 'Ich würde gern bestellen|Ich möchte bestellen', 'Ich würde gern bestellen.']],
      trans: [['I would like the fish.', 'Ich hätte gern den Fisch|Ich möchte den Fisch'], ['Could you come, please?', 'Könnten Sie bitte kommen|Könnten Sie kommen'], ['We would like to pay.', 'Wir würden gern zahlen|Wir möchten zahlen|Wir möchten bezahlen'],
        ['I would like to book a table.', 'Ich würde gern einen Tisch reservieren|Ich möchte einen Tisch reservieren'], ['Could you help me? (informal)', 'Könntest du mir helfen'], ['Could we have some bread?', 'Könnten wir etwas Brot haben|Könnten wir noch etwas Brot haben|Hätten Sie etwas Brot']] },
    { id: 'komparativ', short: 'Comparing', ecat: 'Spelling & endings', title: 'billiger, besser, lieber: comparing', goal: 'Compare things with -er + als and so … wie.',
      target: 'billiger günstiger teurer besser schneller größer älter wärmer mehr lieber als wie',
      body: `<h3>1 · Adjective + -er … als</h3>
<p><i>Ein Döner ist billig<b>er als</b> ein Steak.</i> <i>Mittags ist das Essen günstig<b>er als</b> abends.</i></p>
<h3>2 · Short words often get an umlaut</h3>
<table><tr><th>adjective</th><th>comparative</th></tr><tr><td>alt</td><td>älter</td></tr><tr><td>groß</td><td>größer</td></tr><tr><td>warm / kalt</td><td>wärmer / kälter</td></tr><tr><td>jung</td><td>jünger</td></tr><tr><td>teuer</td><td>teurer (no e)</td></tr></table>
<h3>3 · Irregular – learn these</h3>
<table><tr><th>adjective</th><th>comparative</th></tr><tr><td>gut</td><td>besser</td></tr><tr><td>viel</td><td>mehr</td></tr><tr><td>gern</td><td>lieber</td></tr></table>
<h3>4 · The same: so … wie</h3>
<p><i>Der Fisch ist <b>so</b> gut <b>wie</b> das Fleisch.</i> Not as …: <i>nicht so teuer wie</i>.</p>`,
      ex: [
        ['f', 'Ein Döner ist ___ als ein Steak. (billig)', 'billiger', '-er.'],
        ['f', 'Mittags ist das Essen günstiger ___ abends.', 'als', 'comparative + als.'],
        ['f', 'Der Fisch ist heute ___ als gestern. (gut)', 'besser', 'gut → besser.'],
        ['f', 'In der Stadt ist es ___ als auf dem Land. (teuer)', 'teurer', 'teuer → teurer.'],
        ['f', 'Meine Schwester ist ___ als ich. (alt)', 'älter', 'alt → älter (umlaut).'],
        ['f', 'Ich trinke ___ Tee als Kaffee. (gern)', 'lieber', 'gern → lieber.'],
        ['f', 'Die Suppe ist so warm ___ der Tee.', 'wie', 'so … wie.'],
        ['m', 'Hamburg ist … als Leipzig.', 'größer|großer|mehr groß', 0, 'groß → größer.'],
        ['m', 'Ich esse … Gemüse als Fleisch.', 'mehr|viel|vieler', 0, 'viel → mehr.'],
        ['m', 'Das Restaurant ist nicht so teuer … das Café.', 'wie|als|so', 0, 'nicht so … wie.'],
        ['o', 'ist|schneller|der Zug|als der Bus', 'Der Zug ist schneller als der Bus', 'Comparative + als.'],
        ['t', 'The fish is better than the meat.', 'Der Fisch ist besser als das Fleisch', 'gut → besser … als.']],
      extra: [
        ['f', 'Im Sommer ist es ___ als im Winter. (warm)', 'wärmer', 'warm → wärmer.'],
        ['f', 'Mein Bruder ist ___ als ich. (jung)', 'jünger', 'jung → jünger.'],
        ['f', 'Das Café ist ___ als das Restaurant. (klein)', 'kleiner', '-er.'],
        ['f', 'Heute arbeite ich ___ als gestern. (viel)', 'mehr', 'viel → mehr.'],
        ['f', 'Der Kaffee ist heute ___ als gestern. (kalt)', 'kälter', 'kalt → kälter.'],
        ['f', 'Paul ist so groß ___ Mia.', 'wie', 'so … wie.'],
        ['f', 'Die Currywurst ist ___ als der Döner. (scharf)', 'schärfer', 'scharf → schärfer.'],
        ['m', 'Which is right?', 'Der Salat ist gesünder als die Pizza.|Der Salat ist gesund als die Pizza.|Der Salat ist gesünder wie die Pizza.', 0, 'comparative + als.'],
        ['m', 'Ich koche gern, aber ich esse … im Restaurant.', 'lieber|gerner|mehr gern', 0, 'gern → lieber.'],
        ['m', 'Das Essen hier ist … als dort.', 'besser|guter|gutter', 0, 'gut → besser.'],
        ['o', 'teurer|ist|Berlin|als Leipzig', 'Berlin ist teurer als Leipzig', 'teurer als.'],
        ['o', 'so|ist|das Bier|wie|teuer|der Wein', 'Das Bier ist so teuer wie der Wein', 'so … wie.'],
        ['t', 'The flat is bigger than my old flat.', 'Die Wohnung ist größer als meine alte Wohnung', 'groß → größer … als.'],
        ['t', 'I prefer to eat fish.', 'Ich esse lieber Fisch', 'gern → lieber.']],
      trans: [['A doner is cheaper than a pizza.', 'Ein Döner ist billiger als eine Pizza|Ein Döner ist günstiger als eine Pizza'], ['My sister is older than me.', 'Meine Schwester ist älter als ich'], ['The soup is better today.', 'Die Suppe ist heute besser|Heute ist die Suppe besser'],
        ['Berlin is bigger than Leipzig.', 'Berlin ist größer als Leipzig'], ['I eat more vegetables than meat.', 'Ich esse mehr Gemüse als Fleisch'], ['The café is as expensive as the restaurant.', 'Das Café ist so teuer wie das Restaurant']] },
    { id: 'zuadj', short: 'zu salzig, zu teuer', ecat: 'Prepositions & small words', title: 'Zu salzig! too, very and not … enough', goal: 'Say that something is too much (zu), very (sehr) or not enough (nicht … genug), and complain politely.',
      target: 'zu sehr genug ziemlich bisschen',
      body: `<h3>1 · zu = too (a problem)</h3>
<p><i>Der Fisch ist <b>zu</b> salzig.</i> <i>Die Musik ist <b>zu</b> laut.</i> zu always means "more than is good".</p>
<h3>2 · sehr = very (no problem)</h3>
<p><i>Der Fisch ist <b>sehr</b> gut.</i> Compare: <i>sehr scharf</i> (very spicy – maybe you like it) and <i>zu scharf</i> (too spicy – you can't eat it).</p>
<h3>3 · nicht … genug = not … enough</h3>
<p><i>Die Suppe ist <b>nicht warm genug</b>.</i> genug comes after the adjective.</p>
<h3>4 · Softer: ein bisschen, ziemlich</h3>
<p><i>Das ist <b>ein bisschen</b> zu salzig.</i> (a bit too salty) – <i><b>ziemlich</b> teuer</i> (quite expensive). Complaining politely: <i>Entschuldigung, die Suppe ist leider ein bisschen kalt.</i></p>`,
      ex: [
        ['f', 'Der Fisch ist ___ salzig. Ich kann ihn nicht essen.', 'zu', 'A problem → zu.'],
        ['f', 'Der Fisch ist ___ gut. Ich esse ihn gern.', 'sehr', 'No problem → sehr.'],
        ['f', 'Die Suppe ist nicht warm ___.', 'genug', 'nicht … genug.'],
        ['f', 'Das Essen ist ein ___ zu scharf.', 'bisschen', 'ein bisschen zu …'],
        ['f', 'Das Restaurant ist ___ teuer für mich. Ich gehe ins Café.', 'zu', 'A problem → zu.'],
        ['m', 'The music is too loud.', 'Die Musik ist zu laut.|Die Musik ist sehr laut gut.|Die Musik ist laut genug.', 0, 'zu laut.'],
        ['m', 'The coffee isn\'t hot enough.', 'Der Kaffee ist nicht heiß genug.|Der Kaffee ist genug nicht heiß.|Der Kaffee ist zu heiß.', 0, 'nicht heiß genug.'],
        ['m', 'Polite complaint:', 'Entschuldigung, der Fisch ist leider ein bisschen kalt.|Der Fisch ist kalt!|Kalter Fisch, nein!', 0, 'Entschuldigung … leider … ein bisschen.'],
        ['o', 'zu|ist|der Salat|sauer', 'Der Salat ist zu sauer', 'zu + adjective.'],
        ['o', 'genug|nicht|ist|das Zimmer|groß', 'Das Zimmer ist nicht groß genug', 'nicht + adjective + genug.'],
        ['t', 'The soup is too cold.', 'Die Suppe ist zu kalt', 'zu kalt.'],
        ['t', 'That is very tasty.', 'Das ist sehr lecker', 'sehr lecker.']],
      extra: [
        ['f', 'Die Wohnung ist ___ klein für vier Personen.', 'zu', 'A problem → zu.'],
        ['f', 'Wir haben nicht ___ Geld.', 'genug', 'nicht genug Geld (genug before a noun).'],
        ['f', 'Der Kuchen ist ___ lecker! Danke!', 'sehr', 'Praise → sehr.'],
        ['f', 'Das ist ___ teuer, aber okay.', 'ziemlich', 'quite = ziemlich.'],
        ['f', 'Der Kaffee ist ein bisschen ___ stark.', 'zu', 'ein bisschen zu.'],
        ['m', 'Ich kann nicht schlafen. Es ist …', 'zu laut|sehr ruhig|laut genug', 0, 'A problem: zu laut.'],
        ['m', 'Wir können das Sofa nicht nehmen. Das Auto ist …', 'nicht groß genug|sehr groß|groß zu', 0, 'nicht groß genug.'],
        ['m', 'Das Steak ist perfekt. Es ist …', 'sehr gut|zu gut|nicht gut genug', 0, 'Praise: sehr.'],
        ['o', 'leider|ist|das Bier|zu warm', 'Das Bier ist leider zu warm||Leider ist das Bier zu warm', 'zu + adjective.'],
        ['o', 'ein bisschen|ist|die Suppe|zu salzig', 'Die Suppe ist ein bisschen zu salzig', 'ein bisschen zu.'],
        ['t', 'The flat is too expensive.', 'Die Wohnung ist zu teuer', 'zu teuer.'],
        ['t', 'The room is not big enough.', 'Das Zimmer ist nicht groß genug', 'nicht groß genug.'],
        ['t', 'Excuse me, the fish is unfortunately cold.', 'Entschuldigung, der Fisch ist leider kalt', 'Entschuldigung, … leider …']],
      trans: [['The fish is too salty.', 'Der Fisch ist zu salzig'], ['The soup is very good.', 'Die Suppe ist sehr gut'], ['The coffee is not hot enough.', 'Der Kaffee ist nicht heiß genug'],
        ['That is a bit too expensive.', 'Das ist ein bisschen zu teuer'], ['The music is too loud.', 'Die Musik ist zu laut'], ['We don\'t have enough time.', 'Wir haben nicht genug Zeit']] }
  ],
  roleplay: { title: 'Ordering in a restaurant', role: 'You are a friendly waiter in a German restaurant in Leipzig. Seat the learner, recommend the dish of the day (Schnitzel with potato salad, 14.90 €), take their order for food and drinks, and later ask if everything is all right. If they complain, apologise and offer a solution. At the end ask "Zusammen oder getrennt?". Use Sie.', start: 'Guten Abend! Haben Sie reserviert?' },
  writing: { title: 'A restaurant review', prompt: 'Sie waren in einem Restaurant. Schreiben Sie eine kurze Bewertung (5–6 Sätze) für eine App: Was haben Sie gegessen? Wie war das Essen? Was war gut, was war nicht so gut?',
    model: 'Gestern war ich mit meiner Frau im Restaurant „Zur Linde". Ich hatte den Fisch und meine Frau die Gemüsesuppe. Der Fisch war frisch, aber ein bisschen zu salzig. Die Suppe war leider kalt. Die Kellnerin war aber sehr freundlich und hat uns sofort eine warme Suppe gebracht. Das Restaurant ist nicht billig, aber besser als viele andere. Vier von fünf Sternen!',
    rubric: [['I said what I ate.', 'I said how the food was (lecker, zu salzig …).', 'I used one comparison (besser als, teurer als …).', 'I used zu or sehr correctly.', 'I gave a final opinion.'], 'Add a sentence about the service (der Service, die Kellnerin).'] },
  transfer: { title: 'A problem in the café', who: 'a waiter in a café',
    sit: 'You are in a café with a friend. You ordered a cappuccino and a piece of cheesecake, but something goes wrong.',
    goals: ['Order politely with hätte gern or würde gern', 'Explain a problem politely', 'Pay and give a tip'],
    open: 'Hallo! Was darf ich Ihnen bringen?',
    twist: 'Oh, der Käsekuchen ist leider aus. Wir haben noch Apfelkuchen oder Schokoladenkuchen.',
    m1: 'Hallo! Ich hätte gern einen Cappuccino und ein Stück Käsekuchen, bitte.',
    m2: 'Schade! Dann nehme ich den Apfelkuchen. Könnten Sie mir bitte auch ein Glas Wasser bringen?',
    conv: [[0, 'Hallo! Was darf ich Ihnen bringen?', 'Hello! What can I bring you?'],
      [1, 'Hallo! Ich hätte gern einen Cappuccino und ein Stück Käsekuchen, bitte.', 'Hello! I\'d like a cappuccino and a piece of cheesecake, please.'],
      [0, 'Oh, der Käsekuchen ist leider aus. Wir haben noch Apfelkuchen.', 'Oh, the cheesecake is sold out, sorry. We still have apple cake.'],
      [1, 'Schade! Dann nehme ich den Apfelkuchen.', 'What a pity! Then I\'ll have the apple cake.'],
      [0, 'Gern. Mit Sahne?', 'Sure. With cream?'],
      [1, 'Ja, gern. Und könnten Sie mir bitte ein Glas Wasser bringen?', 'Yes, please. And could you bring me a glass of water, please?'],
      [0, 'Natürlich. Kommt sofort.', 'Of course. Coming right up.'],
      [1, 'Entschuldigung, der Cappuccino ist leider kalt.', 'Excuse me, the cappuccino is unfortunately cold.'],
      [0, 'Oh, das tut mir leid! Ich bringe Ihnen sofort einen neuen.', 'Oh, I\'m sorry! I\'ll bring you a new one right away.'],
      [1, 'Danke, das ist nett.', 'Thank you, that\'s kind.'],
      [0, 'Schmeckt Ihnen der Kuchen?', 'Do you like the cake?'],
      [1, 'Ja, sehr! Er ist besser als bei mir zu Hause. Könnte ich bitte zahlen?', 'Yes, very much! It\'s better than at home. Could I pay, please?'],
      [0, 'Gern. Das macht 8,40 Euro.', 'Certainly. That\'s 8.40 euros.'],
      [1, 'Machen Sie neun Euro. Stimmt so.', 'Make it nine euros. Keep the change.'],
      [0, 'Vielen Dank! Einen schönen Tag noch!', 'Thank you very much! Have a nice day!']] },
  talk: {
    quick: [
      ['Was essen Sie am liebsten?', 'What do you like eating most?', 'Am liebsten esse ich Pizza, aber Suppe esse ich auch gern.'],
      ['Kochen Sie lieber oder gehen Sie lieber essen?', 'Do you prefer cooking or eating out?', 'Ich koche lieber, denn das ist billiger und gesünder.'],
      ['Was gibt es in Ihrem Land zu Weihnachten oder zu einem Fest?', 'What is there to eat in your country at Christmas or a festival?', 'Bei uns gibt es Reis mit Fleisch und viele Süßigkeiten.']],
    twist: { say: 'Entschuldigung, die Küche schließt gleich. Wir haben nur noch Suppe und Salat.', en: 'Sorry, the kitchen is closing soon. We only have soup and salad left.', opts: [
      ['Kein Problem, dann hätte ich gern einen Salat.', true, 'You accept and order politely.'],
      ['Schade. Könnten Sie uns dann bitte nur zwei Getränke bringen?', true, 'You change your order politely.'],
      ['Gut, dann nehme ich den Fisch.', false, 'There is no fish any more: only soup and salad.']] },
    talk: { who: 'a waiter in a restaurant', start: 'a', nodes: {
      a: ['Guten Abend! Haben Sie reserviert?', 'Good evening! Have you booked?', 'Ja, auf den Namen Costa. Für zwei Personen.',
        [[['ja', 'reserviert', 'namen', 'name'], 'Ah ja, bitte, hier am Fenster. Was möchten Sie trinken?', 'Ah yes, please, here by the window. What would you like to drink?', 'b'],
         [['nein', 'leider', 'nicht'], 'Kein Problem, wir haben noch einen Tisch frei. Was möchten Sie trinken?', 'No problem, we still have a table free. What would you like to drink?', 'b']], 0],
      b: ['Was möchten Sie trinken?', 'What would you like to drink?', 'Ich hätte gern ein Wasser.',
        [[['wasser', 'saft', 'cola', 'tee', 'kaffee', 'wein', 'bier', 'limo'], 'Gern. Und was möchten Sie essen?', 'Sure. And what would you like to eat?', 'c']], 0],
      c: ['Was möchten Sie essen?', 'What would you like to eat?', 'Was können Sie empfehlen?',
        [[['empfehlen', 'tipp', 'gut', 'heute'], 'Heute ist der Fisch sehr gut. Möchten Sie den Fisch?', 'The fish is very good today. Would you like the fish?', 'd'],
         [['fisch', 'suppe', 'salat', 'schnitzel', 'pizza', 'fleisch', 'nudeln', 'hätte', 'nehme'], 'Sehr gern. Kommt sofort.', 'Certainly. Coming right up.', 'd']], 0],
      d: ['So, bitte schön. Ist alles in Ordnung?', 'There you are. Is everything all right?', 'Leider nicht ganz. Die Suppe ist kalt.',
        [[['kalt', 'salzig', 'scharf', 'leider', 'nicht', 'problem'], 'Oh, das tut mir leid! Ich bringe Ihnen sofort etwas Neues.', 'Oh, I\'m sorry! I\'ll bring you something new right away.', 'e'],
         [['ja', 'lecker', 'gut', 'super', 'alles'], 'Das freut mich!', 'I\'m glad!', 'e']], 1],
      e: ['Möchten Sie noch etwas?', 'Would you like anything else?', 'Nein danke. Wir möchten bitte zahlen.',
        [[['zahlen', 'rechnung', 'bezahlen'], 'Gern. Zusammen oder getrennt?', 'Certainly. Together or separately?', 'z'],
         [['kaffee', 'dessert', 'nachtisch', 'eis', 'kuchen'], 'Gern, kommt sofort!', 'Sure, coming right up!', 'z']], 0],
      z: ['Vielen Dank und einen schönen Abend!', 'Thank you very much and have a nice evening!'] } },
    chunks: [['Ich hätte gern …', 'I\'d like …', 'ordering'], ['Was können Sie empfehlen?', 'What can you recommend?', 'asking for advice'], ['Könnten Sie bitte kommen?', 'Could you come, please?', 'calling the waiter'], ['Die Suppe ist leider kalt.', 'Unfortunately the soup is cold.', 'complaining politely'], ['Wir möchten bitte zahlen.', 'We\'d like to pay, please.', 'asking for the bill'], ['Stimmt so.', 'Keep the change.', 'tipping']]
  },
  task: ['speak', 'I can book a table by phone.', 'You want to book a table for your birthday. You call the restaurant "Zur Linde", but nobody answers. Leave a message.', ['Say your name and that you want to book a table', 'Say the day, the time and the number of people', 'Ask one question (a vegetarian dish? a table by the window?) and give your number'], 'Guten Tag, hier ist Amira Haddad. Ich würde gern einen Tisch reservieren, und zwar für Samstag, den 12. Mai, um 19 Uhr, für sechs Personen. Hätten Sie einen Tisch am Fenster? Und gibt es auch vegetarische Gerichte? Meine Nummer ist 0176 234 567. Vielen Dank!'],
  episode: { title: 'Im Café an der Ecke', text: 'Sam geht mit Frau Becker ins Café an der Ecke. Sie bestellen zwei Cappuccinos und zwei Stück Streuselkuchen. „Der Kuchen ist hier besser als in jeder Bäckerei", sagt Frau Becker.\nAm Fenster sitzt ein Mann. Es ist Herr Yilmaz. Er trinkt einen Tee und schreibt in sein kleines Heft. Er sieht die beiden nicht.\nDie Kellnerin bringt die Rechnung. Sam fragt leise: „Kommt Herr Yilmaz oft hierher?" Die Kellnerin lächelt. „Jeden Tag um vier. Er trinkt immer einen Tee und schreibt. Einmal hat er mir gesagt: ,Mein Deutsch ist nicht so gut. Schreiben ist leichter als sprechen.‘"\nAls Sam und Frau Becker gehen, ist sein Platz leer. Auf dem Tisch liegt ein grüner Füller.',
    gloss: { bestellen: 'order', cappuccinos: 'cappuccinos', streuselkuchen: 'crumble cake', jeder: 'any, every', sieht: 'sees', beiden: 'two (of them)', rechnung: 'bill', leise: 'quietly', hierher: 'here', lächelt: 'smiles', einmal: 'once', gesagt: 'said', leichter: 'easier', als: 'when; than', platz: 'seat', leer: 'empty', liegt: 'lies', füller: 'fountain pen' },
    qs: [['What do Sam and Frau Becker order?', 'Cappuccinos and crumble cake|Tea and cheesecake|Coffee and bread rolls', 0], ['When does Herr Yilmaz come to the café?', 'Every day at four|Every morning|Only on Sundays', 0], ['What is on his table when he has gone?', 'A green fountain pen|His notebook|A note for Sam', 0]] },
  play: { who: 'Die Kellnerin im Café', hint: 'The waitress says Herr Yilmaz was a German teacher in Turkey for twenty years. In Germany he couldn\'t work as a teacher, so he became a caretaker. He speaks German slowly and is shy, but he writes beautifully – with an old green fountain pen from his father.', clue: 'Herr Yilmaz sagt: „Schreiben ist leichter als sprechen." Auf seinem Tisch liegt ein grüner Füller.', q: 'Was machst du mit dem grünen Füller?', a: [['Ich bringe ihn Herrn Yilmaz zurück.', 'Herr Yilmaz ist sehr froh. „Der Füller ist von meinem Vater", sagt er leise. Dann lädt er dich zu einem Tee ein.'], ['Ich gebe ihn der Kellnerin.', 'Die Kellnerin legt den Füller in eine Schublade. „Er kommt ja morgen um vier wieder", sagt sie.']] },
  gloss: { costa: '(name)', reserviert: 'booked (reservieren)', namen: 'name', zwei: 'two', personen: 'people', kartoffeln: 'potatoes', klingt: 'sounds', weißwein: 'white wine', wasser: 'water', gemüsesuppe: 'vegetable soup', isst: 'eats (essen)', ganz: 'completely', bringe: 'bring', sofort: 'right away', noch: 'more', 'darf es sonst noch etwas sein': 'anything else?', sonst: 'else', macht: 'makes, comes to', fünfzig: 'fifty' },
  dictation: [['Ich hätte gern einen Tisch für zwei Personen.', 'I\'d like a table for two.'], ['Könnten Sie uns bitte die Speisekarte bringen?', 'Could you bring us the menu, please?'], ['Die Suppe ist leider zu kalt.', 'Unfortunately the soup is too cold.'], ['Ein Döner ist billiger als eine Pizza.', 'A doner is cheaper than a pizza.']]
});

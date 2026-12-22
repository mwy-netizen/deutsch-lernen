/* Unit 21 · Einkaufen und Reklamation (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u21', level: 'A2', title: 'Einkaufen und Reklamation', en: 'Shopping and complaints', boss: '🧾',
  goal: 'Return faulty goods, complain politely in a shop and in writing, and use dative verbs (gefallen, gehören, passen) and pronoun order (Ich gebe es Ihnen).',
  culture: "In Germany you have a two-year legal guarantee (Gewährleistung) on new goods: if something breaks because of a fault, the shop must repair or replace it. Keep the receipt (Kassenbon). Exchanging something just because you don't like it is a goodwill gesture by the shop, not a right – many shops allow it within 14 or 30 days, often only with the receipt and in the original packaging. For online purchases there is a 14-day right of withdrawal (Widerrufsrecht): you can send things back without a reason. Complaints are normally made calmly and factually; saying exactly what you want (repair, exchange, money back) works best.",
  dialogue: { id: 'reklamation', title: 'Returning a broken kettle', who: ['Verkäufer', 'Olga'], lines: [
    [0, 'Guten Tag! Kann ich Ihnen helfen?'],
    [1, 'Guten Tag. Ja, ich habe vor zwei Wochen diesen Wasserkocher bei Ihnen gekauft. Er funktioniert nicht mehr.'],
    [0, 'Oh, das tut mir leid. Was genau ist das Problem?'],
    [1, 'Er schaltet sich nicht mehr ein. Das Licht geht an, aber das Wasser wird nicht warm.'],
    [0, 'Haben Sie den Kassenbon dabei?'],
    [1, 'Ja, hier ist er. Ich gebe ihn Ihnen.'],
    [0, 'Danke. Ja, das ist noch in der Garantie. Möchten Sie das Gerät umtauschen oder lieber das Geld zurück?'],
    [1, 'Ehrlich gesagt gefällt mir das Modell nicht so gut. Es ist sehr laut. Haben Sie vielleicht einen anderen Wasserkocher?'],
    [0, 'Ja, natürlich. Dort drüben im Regal stehen alle unsere Modelle. Der silberne hier ist sehr leise.'],
    [1, 'Der gefällt mir. Aber er kostet zehn Euro mehr.'],
    [0, 'Das stimmt. Dann zahlen Sie einfach die Differenz.'],
    [1, 'Hm, das ist mir ein bisschen zu teuer. Können Sie mir vielleicht einen Rabatt geben, weil ich schon zweimal kommen musste?'],
    [0, 'Ich frage mal meine Kollegin. Einen Moment bitte.'],
    [0, 'So, ich habe gefragt. Wir können Ihnen fünf Euro Rabatt geben. Dann zahlen Sie nur noch fünf Euro dazu.'],
    [1, 'Das ist nett, vielen Dank. Dann nehme ich den silbernen.'],
    [0, 'Gern. Gehört diese Tasche auch Ihnen? Sie stand neben der Kasse.'],
    [1, 'Ach ja, die gehört mir! Danke. Ich hätte sie fast vergessen.'],
    [0, 'Kein Problem. Hier ist Ihr neuer Wasserkocher. Den Kassenbon gebe ich Ihnen auch gleich.'],
    [1, 'Kann ich ihn wieder zurückgeben, wenn er auch kaputtgeht?'],
    [0, 'Natürlich. Sie haben zwei Jahre Gewährleistung. Heben Sie den Bon gut auf!']],
    qs: [["What's wrong with the kettle?", "The water doesn't get hot|The light doesn't work|It leaks", 0], ["Why does Olga want a different model?", "The old one is very loud|The old one is too big|She doesn't like the colour", 0],
      ["How much extra does Olga pay in the end?", "Five euros|Ten euros|Nothing", 0], ["What does the salesman find next to the till?", "Olga's bag|Her receipt|Her keys", 0]],
    qsDE: [["Was ist das Problem mit dem Wasserkocher?", "Das Wasser wird nicht warm|Das Licht geht nicht an|Er ist undicht"], ["Warum möchte Olga ein anderes Modell?", "Das alte ist sehr laut|Das alte ist zu groß|Die Farbe gefällt ihr nicht"],
      ["Wie viel zahlt Olga am Ende dazu?", "Fünf Euro|Zehn Euro|Nichts"], ["Was findet der Verkäufer neben der Kasse?", "Olgas Tasche|Ihren Kassenbon|Ihre Schlüssel"]] },
  text: { id: 'online', title: 'Online bestellt – und jetzt?', text: `Immer mehr Menschen kaufen im Internet ein: Kleidung, Elektronik, Möbel und sogar Lebensmittel. Das ist bequem, aber manchmal passt die Hose nicht, oder das Paket kommt kaputt an. Was kann man dann machen?
Bei Online-Käufen haben Sie ein Widerrufsrecht von vierzehn Tagen. Das heißt: Sie können die Ware ohne Grund zurückschicken. Die Frist beginnt an dem Tag, an dem Sie das Paket bekommen. Bei vielen Shops ist die Rücksendung kostenlos. Manche Shops verlangen aber Geld für das Porto. Das muss in den Bedingungen stehen.
Ist die Ware kaputt oder funktioniert sie nicht richtig, dann haben Sie ein anderes Recht: die Gewährleistung. Sie gilt zwei Jahre. Der Verkäufer muss die Ware reparieren oder Ihnen eine neue schicken. Erst wenn das nicht klappt, bekommen Sie Ihr Geld zurück.
Wichtig ist: Schreiben Sie dem Shop am besten eine E-Mail oder nutzen Sie das Formular auf der Webseite. Beschreiben Sie das Problem genau und machen Sie Fotos. Bewahren Sie die Rechnung und die Bestätigung der Rücksendung auf.
Und wenn der Shop nicht antwortet? Dann kann Ihnen die Verbraucherzentrale helfen. Dort bekommen Sie günstig eine Beratung.`,
    easy: `Viele Menschen kaufen im Internet ein. Manchmal passt die Kleidung nicht, oder das Paket ist kaputt.
Bei Online-Käufen haben Sie vierzehn Tage Zeit. Sie können die Ware ohne Grund zurückschicken. Oft ist das kostenlos.
Ist die Ware kaputt? Dann muss der Verkäufer sie reparieren oder eine neue schicken. Das gilt zwei Jahre.
Schreiben Sie dem Shop eine E-Mail. Beschreiben Sie das Problem und machen Sie Fotos. Heben Sie die Rechnung auf.
Antwortet der Shop nicht? Dann hilft die Verbraucherzentrale.`,
    gloss: 'immer mehr:more and more;kaufen … ein:shop;elektronik:electronics;möbel:furniture;sogar:even;lebensmittel:groceries;bequem:convenient;passt:fits;kommt … an:arrives;kaputt:broken;käufen:purchases;widerrufsrecht:right of withdrawal;ware:goods;ohne grund:without a reason;zurückschicken:send back;frist:deadline;rücksendung:return;verlangen:charge, ask for;porto:postage;bedingungen:terms and conditions;recht:right;gewährleistung:legal guarantee;gilt:is valid;erst wenn:only if;nutzen:use;beschreiben:describe;genau:exactly;bewahren … auf:keep;rechnung:invoice;bestätigung:confirmation;verbraucherzentrale:consumer advice centre;beratung:advice',
    qs: [["How long can you send back goods bought online without a reason?", "14 days|30 days|Two years", 0], ["When does this period start?", "On the day you receive the parcel|On the day you order|At the end of the month", 0],
      ["What must the seller do first if something is faulty?", "Repair it or send a new one|Give you the money back immediately|Nothing", 0], ["Who can help if the shop doesn't answer?", "The consumer advice centre|The police|The post office", 0]],
    qsDE: [["Wie lange kann man online gekaufte Ware ohne Grund zurückschicken?", "Vierzehn Tage|Dreißig Tage|Zwei Jahre"], ["Wann beginnt die Frist?", "An dem Tag, an dem man das Paket bekommt|Am Tag der Bestellung|Am Ende des Monats"],
      ["Was muss der Verkäufer zuerst machen, wenn die Ware kaputt ist?", "Sie reparieren oder eine neue schicken|Sofort das Geld zurückgeben|Nichts"], ["Wer kann helfen, wenn der Shop nicht antwortet?", "Die Verbraucherzentrale|Die Polizei|Die Post"]] },
  words: `der Wasserkocher|kettle|ich habe vor zwei Wochen diesen [Wasserkocher] bei Ihnen gekauft.|I bought this kettle from you two weeks ago.
funktionieren|to work, to function|Er [funktioniert] nicht mehr.|It doesn't work any more.
genau|exactly|Was [genau] ist das Problem?|What exactly is the problem?
sich einschalten|to switch on|Er [schaltet sich] nicht mehr [ein].|It doesn't switch on any more.
der Kassenbon|receipt|Haben Sie den [Kassenbon] dabei?|Do you have the receipt with you?
die Garantie|guarantee|Ja, das ist noch in der [Garantie].|Yes, that's still under guarantee.
das Gerät|appliance, device|Möchten Sie das [Gerät] umtauschen oder lieber das Geld zurück?|Would you like to exchange the appliance or would you rather have the money back?
umtauschen|to exchange|Möchten Sie das Gerät [umtauschen] oder lieber das Geld zurück?|Would you like to exchange the appliance or would you rather have the money back?
ehrlich gesagt|to be honest|[Ehrlich gesagt] gefällt mir das Modell nicht so gut.|To be honest, I don't like the model that much.
gefallen|to please, to like|Ehrlich gesagt [gefällt] mir das Modell nicht so gut.|To be honest, I don't like the model that much.
laut|loud|Es ist sehr [laut].|It's very loud.
leise|quiet|Der silberne hier ist sehr [leise].|The silver one here is very quiet.
das Regal|shelf|Dort drüben im [Regal] stehen alle unsere Modelle.|All our models are on the shelf over there.
die Differenz|difference|Dann zahlen Sie einfach die [Differenz].|Then you just pay the difference.
der Rabatt|discount|Können Sie mir vielleicht einen [Rabatt] geben|Could you maybe give me a discount
dazuzahlen|to pay extra|Dann zahlen Sie nur noch fünf Euro [dazu].|Then you only pay five euros extra.
gehören|to belong to|Ach ja, die [gehört] mir!|Oh yes, that's mine!
die Kasse|till, checkout|Sie stand neben der [Kasse].|It was next to the till.
fast|almost|Ich hätte sie [fast] vergessen.|I almost forgot it.
zurückgeben|to give back, to return|Kann ich ihn wieder [zurückgeben], wenn er auch kaputtgeht?|Can I return it again if it breaks too?
kaputtgehen|to break|Kann ich ihn wieder zurückgeben, wenn er auch [kaputtgeht]?|Can I return it again if it breaks too?
aufheben|to keep|Heben Sie den Bon gut [auf]!|Keep the receipt safe!
bequem|convenient; comfortable|Das ist [bequem], aber manchmal passt die Hose nicht|It's convenient, but sometimes the trousers don't fit
passen|to fit; to suit|Das ist bequem, aber manchmal [passt] die Hose nicht|It's convenient, but sometimes the trousers don't fit
die Ware|goods|Sie können die [Ware] ohne Grund zurückschicken.|You can send the goods back without a reason.
zurückschicken|to send back|Sie können die Ware ohne Grund [zurückschicken].|You can send the goods back without a reason.
die Frist|deadline, period|Die [Frist] beginnt an dem Tag, an dem Sie das Paket bekommen.|The period starts on the day you receive the parcel.
verlangen|to demand, to charge|Manche Shops [verlangen] aber Geld für das Porto.|But some shops charge for postage.
gelten|to be valid, to apply|Sie [gilt] zwei Jahre.|It's valid for two years.
reparieren|to repair|Der Verkäufer muss die Ware [reparieren] oder Ihnen eine neue schicken.|The seller must repair the goods or send you a new one.
beschreiben|to describe|[Beschreiben] Sie das Problem genau und machen Sie Fotos.|Describe the problem exactly and take photos.
die Rechnung|invoice, bill|Bewahren Sie die [Rechnung] und die Bestätigung der Rücksendung auf.|Keep the invoice and the confirmation of the return.
die Beratung|advice, consultation|Dort bekommen Sie günstig eine [Beratung].|There you get advice at a low price.`,
  grammar: [
    { id: 'dativverb', short: 'gefallen, gehören, passen', ecat: 'Cases', title: 'Das gefällt mir, die Tasche gehört mir: verbs with the dative', goal: 'Use common verbs whose person is in the dative: gefallen, gehören, passen, helfen, danken, schmecken, stehen, gratulieren.',
      target: 'gefällt mir gehört mir passt mir hilft ihm danke Ihnen schmeckt steht dir',
      body: `<h3>1 · The person is in the dative</h3>
<p>With these verbs, the person who likes / owns / is helped is <b>dative</b>: <i>Das Modell gefällt <b>mir</b> nicht. Die Tasche gehört <b>mir</b>. Ich helfe <b>dir</b>.</i></p>
<h3>2 · Common dative verbs</h3>
<table><tr><th>verb</th><th>example</th><th>English idea</th></tr>
<tr><td>gefallen</td><td>Der silberne gefällt <b>mir</b>.</td><td>I like the silver one.</td></tr>
<tr><td>gehören</td><td>Gehört die Tasche <b>Ihnen</b>?</td><td>Is the bag yours?</td></tr>
<tr><td>passen</td><td>Die Hose passt <b>mir</b> nicht.</td><td>The trousers don't fit me.</td></tr>
<tr><td>stehen</td><td>Die Farbe steht <b>dir</b> gut.</td><td>The colour suits you.</td></tr>
<tr><td>schmecken</td><td>Schmeckt <b>dir</b> der Kuchen?</td><td>Do you like the cake?</td></tr>
<tr><td>helfen</td><td>Kann ich <b>Ihnen</b> helfen?</td><td>Can I help you?</td></tr>
<tr><td>danken</td><td>Ich danke <b>Ihnen</b>.</td><td>Thank you.</td></tr>
<tr><td>gratulieren</td><td>Wir gratulieren <b>dir</b>!</td><td>Congratulations!</td></tr></table>
<h3>3 · Thing = subject, so the verb agrees with the thing</h3>
<p><i>Die Schuhe gefall<b>en</b> mir. Der Pullover gefäll<b>t</b> mir.</i> Dative pronouns: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.</p>`,
      ex: [
        ['f', 'Das Modell gefällt ___ nicht so gut. (ich)', 'mir', 'gefallen + Dat.'],
        ['f', 'Gehört diese Tasche ___? (Sie)', 'Ihnen', 'gehören + Dat.'],
        ['f', 'Kann ich ___ helfen? (Sie)', 'Ihnen', 'helfen + Dat.'],
        ['f', 'Die Hose passt ___ nicht. (er)', 'ihm', 'passen + Dat.'],
        ['f', 'Die Farbe steht ___ gut! (du)', 'dir', 'stehen + Dat.'],
        ['f', 'Die Schuhe ___ mir. (gefallen)', 'gefallen', 'Plural subject: gefallen.'],
        ['f', 'Schmeckt ___ das Essen? (ihr)', 'euch', 'ihr → euch.'],
        ['m', 'Is that your bag? (formal)', 'Gehört die Tasche Ihnen?|Gehört die Tasche Sie?|Gehören Sie die Tasche?', 0, 'gehören + Ihnen.'],
        ['m', 'I don\'t like the shoes.', 'Die Schuhe gefallen mir nicht.|Ich gefalle die Schuhe nicht.|Die Schuhe gefällt mich nicht.', 0, 'Thing = subject.'],
        ['m', 'Wir gratulieren …', 'dir zum Geburtstag!|dich zum Geburtstag!|du zum Geburtstag!', 0, 'gratulieren + Dat.'],
        ['o', 'der silberne|gefällt|mir|besser', 'Der silberne gefällt mir besser', 'Thing first.'],
        ['t', 'The trousers don\'t fit me.', 'Die Hose passt mir nicht', 'passen + mir.']],
      extra: [
        ['f', 'Wem gehört der Schlüssel? – Er gehört ___. (wir)', 'uns', 'wir → uns.'],
        ['f', 'Ich danke ___ für die Hilfe. (Sie)', 'Ihnen', 'danken + Dat.'],
        ['f', 'Das Kleid steht ___ sehr gut. (sie, sg.)', 'ihr', 'sie → ihr.'],
        ['f', 'Hilfst du ___? (ich)', 'mir', 'helfen + Dat.'],
        ['f', 'Der Kuchen ___ meinen Kindern. (schmecken)', 'schmeckt', 'Subject: der Kuchen.'],
        ['f', 'Die Jacke gefällt ___ Mann nicht. (mein)', 'meinem', 'Dative: meinem.'],
        ['m', 'Wem … das Handy?', 'gehört|gehören|gehörst', 0, 'Subject: das Handy.'],
        ['m', 'Does it fit you? (informal)', 'Passt es dir?|Passt du es?|Passt es dich?', 0, 'passen + dir.'],
        ['m', 'Can you help my mother?', 'Kannst du meiner Mutter helfen?|Kannst du meine Mutter helfen?|Kannst du meinem Mutter helfen?', 0, 'die Mutter → Dat. meiner.'],
        ['o', 'gehören|die Schuhe|meinem Sohn', 'Die Schuhe gehören meinem Sohn', 'Verb agrees with die Schuhe.'],
        ['o', 'die Farbe|steht|dir|gut', 'Die Farbe steht dir gut', 'stehen + Dat.'],
        ['t', 'I like the silver one.', 'Der silberne gefällt mir|Mir gefällt der silberne', 'gefallen.'],
        ['t', 'Is the bag yours? (formal)', 'Gehört die Tasche Ihnen|Gehört Ihnen die Tasche', 'gehören.'],
        ['t', 'Thank you for your help. (formal)', 'Ich danke Ihnen für Ihre Hilfe|Ich danke Ihnen für die Hilfe', 'danken.']],
      trans: [['To be honest, I don\'t like the model.', 'Ehrlich gesagt gefällt mir das Modell nicht'], ['That bag is mine!', 'Die Tasche gehört mir|Die gehört mir'], ['Can I help you? (formal)', 'Kann ich Ihnen helfen'],
        ['The trousers don\'t fit me.', 'Die Hose passt mir nicht'], ['The colour suits you. (informal)', 'Die Farbe steht dir|Die Farbe steht dir gut'], ['Do you like the cake? (informal)', 'Schmeckt dir der Kuchen']] },
    { id: 'pronorder', short: 'Ich gebe es Ihnen', ecat: 'Word order', title: 'Ich gebe Ihnen den Bon – ich gebe ihn Ihnen: object order', goal: 'Put dative and accusative objects in the right order, with nouns and with pronouns.',
      target: 'gebe ihn Ihnen gebe Ihnen den zeige es dir schicke sie ihm',
      wo: [['two nouns', 'Ich:s gebe:v dem_Verkäufer:o den_Bon.:o'], ['two pronouns', 'Ich:s gebe:v ihn:o ihm.:o'], 'Nouns: dative before accusative. Pronouns: accusative before dative.'],
      body: `<h3>1 · Verbs with two objects</h3>
<p>geben, schenken, zeigen, schicken, bringen, erklären: someone (Dat.) gets something (Akk.).</p>
<h3>2 · The order</h3>
<table><tr><th>case</th><th>rule</th><th>example</th></tr>
<tr><td>two nouns</td><td>Dat. – Akk.</td><td>Ich gebe <b>dem Verkäufer</b> <b>den Bon</b>.</td></tr>
<tr><td>one pronoun</td><td>pronoun first</td><td>Ich gebe <b>ihm</b> den Bon. / Ich gebe <b>ihn</b> dem Verkäufer.</td></tr>
<tr><td>two pronouns</td><td>Akk. – Dat.</td><td>Ich gebe <b>ihn ihm</b>. Ich gebe <b>ihn Ihnen</b>.</td></tr></table>
<p>Memory trick: short words first. Pronouns are shorter than nouns; with two pronouns, the accusative (ihn, sie, es) comes first.</p>
<h3>3 · From the dialogue</h3>
<p><i>Ich gebe <b>ihn Ihnen</b>.</i> (= den Bon) <i>Den Kassenbon gebe ich <b>Ihnen</b> auch gleich.</i> <i>Wir können <b>Ihnen fünf Euro Rabatt</b> geben.</i></p>`,
      ex: [
        ['m', 'Ich gebe … (the receipt, to you)', 'ihn Ihnen.|Ihnen ihn.|ihm Sie.', 0, 'Two pronouns: Akk. – Dat.'],
        ['m', 'Ich gebe … (the salesman the receipt)', 'dem Verkäufer den Bon.|den Bon dem Verkäufer.|der Verkäufer den Bon.', 0, 'Two nouns: Dat. – Akk.'],
        ['m', 'Ich zeige … (it to you, du)', 'es dir.|dir es.|dich es.', 0, 'Akk. – Dat.'],
        ['m', 'Ich schicke … (my sister the parcel)', 'meiner Schwester das Paket.|das Paket meiner Schwester.|meine Schwester das Paket.', 0, 'Nouns: Dat. – Akk.'],
        ['m', 'Ich schicke … (it to my sister)', 'es meiner Schwester.|meiner Schwester es.|es meine Schwester.', 0, 'Pronoun first.'],
        ['f', 'Ich gebe ___ Ihnen. (den Bon)', 'ihn', 'den Bon → ihn.'],
        ['f', 'Kannst du ___ mir zeigen? (die Rechnung)', 'sie', 'die Rechnung → sie.'],
        ['f', 'Wir können ___ fünf Euro Rabatt geben. (Sie)', 'Ihnen', 'Dative.'],
        ['f', 'Bringst du ___ das Paket? (ich)', 'mir', 'Dative pronoun before the noun.'],
        ['o', 'ich|erkläre|es|dir', 'Ich erkläre es dir', 'Akk. – Dat.'],
        ['o', 'sie|schenkt|ihrem Sohn|ein Fahrrad', 'Sie schenkt ihrem Sohn ein Fahrrad', 'Dat. – Akk.'],
        ['t', 'I\'ll give it to you. (the receipt, formal)', 'Ich gebe ihn Ihnen', 'ihn Ihnen.']],
      extra: [
        ['f', 'Ich schenke ___ meiner Freundin. (das Buch)', 'es', 'Pronoun first.'],
        ['f', 'Er zeigt ___ den neuen Wasserkocher. (wir)', 'uns', 'Pronoun before noun.'],
        ['f', 'Schickst du ___ ihm? (die Fotos)', 'sie', 'die Fotos → sie.'],
        ['f', 'Ich bringe ___ euch morgen. (den Schlüssel)', 'ihn', 'Akk. pronoun first.'],
        ['f', 'Gib ___ mir bitte! (das Handy)', 'es', 'Gib es mir!'],
        ['m', 'Can you explain it to me? (formal)', 'Können Sie es mir erklären?|Können Sie mir es erklären?|Können Sie mich es erklären?', 0, 'es mir.'],
        ['m', 'Der Verkäufer gibt …', 'der Kundin das Geld zurück.|das Geld der Kundin zurück.|die Kundin das Geld zurück.', 0, 'Nouns: Dat. – Akk.'],
        ['m', 'Der Verkäufer gibt …', 'es ihr zurück.|ihr es zurück.|sie es zurück.', 0, 'Pronouns: Akk. – Dat.'],
        ['m', 'Ich habe … gezeigt. (the photo to my mother)', 'es meiner Mutter|meiner Mutter es|es meine Mutter', 0, 'Pronoun first.'],
        ['o', 'kannst du|ihn|mir|leihen', 'Kannst du ihn mir leihen', 'Akk. – Dat.'],
        ['o', 'ich|schicke|Ihnen|die Rechnung|per E-Mail', 'Ich schicke Ihnen die Rechnung per E-Mail', 'Pronoun before noun.'],
        ['t', 'Give it to me, please! (das Handy, informal)', 'Gib es mir bitte|Gib es mir, bitte|Gib mir es bitte', 'es mir.'],
        ['t', 'I\'ll send you the invoice. (formal)', 'Ich schicke Ihnen die Rechnung', 'Ihnen die Rechnung.'],
        ['t', 'She shows it to him. (das Foto)', 'Sie zeigt es ihm', 'es ihm.']],
      trans: [['I\'ll give it to you. (the receipt, formal)', 'Ich gebe ihn Ihnen'], ['We can give you a discount. (formal)', 'Wir können Ihnen einen Rabatt geben'], ['Can you show it to me? (die Tasche, formal)', 'Können Sie sie mir zeigen'],
        ['I\'m sending my sister the parcel.', 'Ich schicke meiner Schwester das Paket'], ['Give it to me! (das Buch, informal)', 'Gib es mir'], ['He explained it to us.', 'Er hat es uns erklärt|Er erklärte es uns']] },
    { id: 'sondern', short: 'nicht … sondern', ecat: 'Word order', title: 'Nicht das Licht, sondern das Wasser: nicht … sondern, aber', goal: 'Correct a wrong idea with nicht … sondern, and use aber, nicht nur … sondern auch.',
      target: 'sondern aber nicht nur sondern auch kein sondern',
      body: `<h3>1 · sondern = but (rather) – after a negative</h3>
<p>The first part is <b>wrong</b>, the second is the correction: <i>Das Problem ist <b>nicht</b> das Licht, <b>sondern</b> das Wasser.</i> <i>Ich möchte <b>kein</b> Geld zurück, <b>sondern</b> einen anderen Wasserkocher.</i></p>
<h3>2 · aber = but (however) – adds a contrast</h3>
<p>Both parts are true: <i>Der silberne gefällt mir, <b>aber</b> er kostet zehn Euro mehr.</i> <i>Das Licht geht an, <b>aber</b> das Wasser wird nicht warm.</i></p>
<table><tr><th>sondern</th><th>aber</th></tr>
<tr><td>Nicht A, sondern B. (A is wrong)</td><td>A, aber B. (A and B are both true)</td></tr>
<tr><td>Ich will nicht tauschen, sondern das Geld zurück.</td><td>Ich will tauschen, aber nicht heute.</td></tr></table>
<h3>3 · nicht nur … sondern auch</h3>
<p><i>Online kauft man <b>nicht nur</b> Kleidung, <b>sondern auch</b> Lebensmittel.</i></p>
<p>Word order: sondern and aber don't change the order – <i>…, sondern ich <b>möchte</b> …</i> (verb second).</p>`,
      ex: [
        ['f', 'Das Problem ist nicht das Licht, ___ das Wasser.', 'sondern', 'Correction after nicht.'],
        ['f', 'Der silberne gefällt mir, ___ er ist teuer.', 'aber', 'Both true → aber.'],
        ['f', 'Ich möchte kein Geld, ___ ein anderes Modell.', 'sondern', 'kein … sondern.'],
        ['f', 'Man kauft nicht nur Kleidung, sondern ___ Möbel.', 'auch', 'nicht nur … sondern auch.'],
        ['f', 'Das Licht geht an, ___ das Wasser wird nicht warm.', 'aber', 'Contrast → aber.'],
        ['f', 'Er ist nicht laut, ___ sehr leise.', 'sondern', 'Correction.'],
        ['m', 'Ich habe den Wasserkocher nicht online gekauft, …', 'sondern im Laden.|aber im Laden.|oder im Laden.', 0, 'Correction → sondern.'],
        ['m', 'Ich möchte umtauschen, … ich habe den Bon nicht dabei.', 'aber|sondern|denn', 0, 'Contrast → aber.'],
        ['m', 'Which is right?', 'Ich will nicht warten, sondern ich möchte den Chef sprechen.|Ich will nicht warten, sondern möchte ich den Chef sprechen.|Ich will nicht warten, sondern ich den Chef sprechen möchte.', 0, 'Normal word order after sondern.'],
        ['o', 'nicht ich|sondern|meine Frau|hat|bestellt', 'Nicht ich, sondern meine Frau hat bestellt', 'nicht … sondern.'],
        ['o', 'das ist|nicht nur|bequem|sondern auch|günstig', 'Das ist nicht nur bequem, sondern auch günstig', 'nicht nur … sondern auch.'],
        ['t', 'I don\'t want money, but a new kettle.', 'Ich möchte kein Geld, sondern einen neuen Wasserkocher|Ich will kein Geld, sondern einen neuen Wasserkocher', 'kein … sondern.']],
      extra: [
        ['f', 'Die Hose ist nicht zu klein, ___ zu groß.', 'sondern', 'Correction.'],
        ['f', 'Die Hose ist schön, ___ zu groß.', 'aber', 'Contrast.'],
        ['f', 'Wir zahlen nicht bar, ___ mit Karte.', 'sondern', 'Correction.'],
        ['f', 'Sie spricht nicht nur Deutsch, sondern ___ Englisch.', 'auch', 'sondern auch.'],
        ['f', 'Ich habe angerufen, ___ niemand ist ans Telefon gegangen.', 'aber', 'Contrast.'],
        ['f', 'Das Paket kam nicht am Montag, ___ erst am Freitag.', 'sondern', 'Correction.'],
        ['m', 'Das Geschäft ist nicht teuer, …', 'sondern ziemlich günstig.|aber ziemlich günstig.|oder ziemlich günstig.', 0, 'Correction.'],
        ['m', 'Das Geschäft ist teuer, …', 'aber die Qualität ist gut.|sondern die Qualität ist gut.|denn die Qualität gut ist.', 0, 'Contrast.'],
        ['m', 'Not only cheap, but also good:', 'nicht nur billig, sondern auch gut|nicht nur billig, aber auch gut|nicht billig, sondern gut auch', 0, 'nicht nur … sondern auch.'],
        ['o', 'ich|möchte|nicht umtauschen|sondern|das Geld zurück', 'Ich möchte nicht umtauschen, sondern das Geld zurück', 'nicht … sondern.'],
        ['o', 'er|ist|teuer|aber|sehr leise', 'Er ist teuer, aber sehr leise', 'aber.'],
        ['t', 'Not today, but tomorrow.', 'Nicht heute, sondern morgen', 'sondern.'],
        ['t', 'It\'s nice, but too expensive.', 'Es ist schön, aber zu teuer|Das ist schön, aber zu teuer', 'aber.'],
        ['t', 'Not only clothes, but also food.', 'Nicht nur Kleidung, sondern auch Lebensmittel', 'nicht nur … sondern auch.']],
      trans: [['The problem isn\'t the light, but the water.', 'Das Problem ist nicht das Licht, sondern das Wasser'], ['I like it, but it\'s too expensive.', 'Es gefällt mir, aber es ist zu teuer|Er gefällt mir, aber er ist zu teuer|Das gefällt mir, aber es ist zu teuer'], ['I don\'t want money back, but another model.', 'Ich möchte kein Geld zurück, sondern ein anderes Modell|Ich will kein Geld zurück, sondern ein anderes Modell'],
        ['I didn\'t buy it online, but in the shop.', 'Ich habe es nicht online gekauft, sondern im Laden|Ich habe ihn nicht online gekauft, sondern im Geschäft|Ich habe es nicht online gekauft, sondern im Geschäft|Ich habe ihn nicht online gekauft, sondern im Laden'], ['Not only convenient, but also cheap.', 'Nicht nur bequem, sondern auch günstig|Nicht nur bequem, sondern auch billig'], ['The light comes on, but the water doesn\'t get hot.', 'Das Licht geht an, aber das Wasser wird nicht warm']] }
  ],
  roleplay: { title: 'A complaint in a clothes shop', role: 'You are Frau Wagner, a sales assistant in a clothes shop in Cologne. The learner bought a jacket last week and the zip is already broken. Ask for the receipt. Offer a repair (takes two weeks) or an exchange. The same jacket is only available in another colour; let them choose. If they want the money back, say that is possible because it is a fault. Use Sie and stay friendly.', start: 'Guten Tag! Kann ich Ihnen helfen?' },
  writing: { title: 'A written complaint to an online shop', prompt: 'Sie haben bei einem Online-Shop eine Kaffeemaschine bestellt. Das Paket kam kaputt an, und die Maschine funktioniert nicht. Schreiben Sie eine E-Mail an den Shop (70–90 Wörter): Was haben Sie wann bestellt? Was ist das Problem? Was möchten Sie (Ersatz oder Geld zurück)? Bis wann erwarten Sie eine Antwort?',
    model: 'Sehr geehrte Damen und Herren,\nam 3. März habe ich bei Ihnen eine Kaffeemaschine bestellt (Bestellnummer 47110). Das Paket kam gestern an, aber der Karton war kaputt, und die Maschine funktioniert nicht: Sie schaltet sich nicht ein. Fotos schicke ich Ihnen im Anhang. Ich möchte kein neues Gerät, sondern mein Geld zurück. Bitte schicken Sie mir ein Rücksendeetikett. Ich erwarte Ihre Antwort bis zum 15. März.\nMit freundlichen Grüßen\nOlga Petrova',
    rubric: [['I gave the date and the order number.', 'I described the problem exactly.', 'I said clearly what I want (nicht … sondern).', 'I gave a deadline (bis zum …).', 'Formal greeting and closing.'], 'Mention the Widerrufsrecht or the Gewährleistung.'] },
  transfer: { title: 'Returning a jacket that doesn\'t fit', who: 'a sales assistant in a department store',
    sit: 'Last Saturday you bought a winter jacket for your son. At home you saw it is too small, and he doesn\'t like the colour. You go back to the shop to exchange it.',
    goals: ['Explain what you bought and what the problem is', 'Ask for another size or colour (gefallen, passen)', 'React when the receipt is missing and find a solution'],
    open: 'Guten Tag! Was kann ich für Sie tun?',
    twist: 'Ohne Kassenbon kann ich Ihnen leider kein Geld zurückgeben. Ich kann Ihnen aber einen Gutschein geben, oder Sie tauschen die Jacke direkt um.',
    m1: 'Guten Tag. Ich habe am Samstag diese Jacke für meinen Sohn gekauft. Leider passt sie ihm nicht, sie ist zu klein. Und die Farbe gefällt ihm auch nicht.',
    m2: 'Ach so. Dann möchte ich nicht das Geld zurück, sondern die Jacke direkt umtauschen. Haben Sie sie eine Nummer größer, vielleicht in Blau?',
    conv: [[0, 'Guten Tag! Was kann ich für Sie tun?', 'Hello! What can I do for you?'],
      [1, 'Guten Tag. Ich habe am Samstag diese Jacke für meinen Sohn gekauft.', 'Hello. I bought this jacket for my son on Saturday.'],
      [0, 'Ja, und gibt es ein Problem?', 'Yes, and is there a problem?'],
      [1, 'Leider passt sie ihm nicht, sie ist zu klein. Und die Farbe gefällt ihm auch nicht.', 'Unfortunately it doesn\'t fit him, it\'s too small. And he doesn\'t like the colour either.'],
      [0, 'Das kann passieren. Haben Sie den Kassenbon dabei?', 'That can happen. Do you have the receipt with you?'],
      [1, 'Oh nein, den habe ich leider zu Hause vergessen.', 'Oh no, unfortunately I forgot it at home.'],
      [0, 'Ohne Kassenbon kann ich Ihnen leider kein Geld zurückgeben.', 'Without the receipt I can\'t give you money back, unfortunately.'],
      [1, 'Und was kann ich dann machen?', 'And what can I do then?'],
      [0, 'Sie können die Jacke direkt umtauschen oder einen Gutschein bekommen.', 'You can exchange the jacket directly or get a voucher.'],
      [1, 'Dann möchte ich nicht das Geld, sondern eine andere Jacke. Haben Sie sie eine Nummer größer?', 'Then I don\'t want the money, but another jacket. Do you have it one size bigger?'],
      [0, 'Moment … ja, in Größe 152 haben wir sie noch, in Blau und in Grün.', 'One moment … yes, we still have it in size 152, in blue and in green.'],
      [1, 'Blau gefällt ihm bestimmt. Kann ich sie Ihnen kurz zeigen? Das ist ein Foto von ihm in der Jacke.', 'He\'ll definitely like blue. Can I show you briefly? This is a photo of him in the jacket.'],
      [0, 'Ah, ja, dann ist 152 richtig. Hier, bitte. Wenn sie nicht passt, bringen Sie sie einfach wieder.', 'Ah, yes, then 152 is right. Here you are. If it doesn\'t fit, just bring it back.'],
      [1, 'Vielen Dank. Und diesmal hebe ich den Bon gut auf!', 'Thank you very much. And this time I\'ll keep the receipt safe!'],
      [0, 'Sehr gut. Einen schönen Tag noch!', 'Very good. Have a nice day!']] },
  talk: {
    quick: [
      ['Kaufen Sie lieber im Geschäft oder online ein?', 'Do you prefer shopping in a shop or online?', 'Kleidung kaufe ich lieber im Geschäft, weil ich sie anprobieren kann.'],
      ['Haben Sie schon einmal etwas zurückgebracht?', 'Have you ever taken something back?', 'Ja, einmal habe ich Schuhe zurückgebracht, weil sie mir nicht gepasst haben.'],
      ['Was gefällt Ihnen an Ihrer Wohnung oder Ihrer Stadt?', 'What do you like about your flat or your town?', 'Mir gefällt, dass alles in der Nähe ist: die Schule, der Markt und der Park.']],
    twist: { say: 'Moment, ich sehe gerade: Das Gerät ist schon älter als zwei Jahre. Da ist die Gewährleistung leider vorbei.', en: 'Wait, I\'ve just seen: the appliance is already more than two years old. The guarantee has unfortunately expired.', opts: [
      ['Oh, das wusste ich nicht. Können Sie es vielleicht trotzdem reparieren? Was würde das kosten?', true, 'You react and look for a solution.'],
      ['Schade. Haben Sie dann vielleicht ein günstiges neues Modell für mich?', true, 'You accept and change your plan.'],
      ['Gut, dann bekomme ich mein Geld zurück.', false, 'Listen again: the guarantee has expired.']] },
    talk: { who: 'a sales assistant', start: 'a', nodes: {
      a: ['Guten Tag! Kann ich Ihnen helfen?', 'Hello! Can I help you?', 'Ja, mein Wasserkocher funktioniert nicht mehr.',
        [[['funktioniert', 'kaputt', 'problem', 'defekt', 'geht nicht'], 'Oh, das tut mir leid. Haben Sie den Kassenbon dabei?', 'Oh, I\'m sorry. Do you have the receipt?', 'b'],
         [['umtauschen', 'zurückgeben', 'passt', 'gefällt'], 'Kein Problem. Haben Sie den Kassenbon dabei?', 'No problem. Do you have the receipt?', 'b']], 0],
      b: ['Haben Sie den Kassenbon dabei?', 'Do you have the receipt?', 'Ja, hier ist er.',
        [[['ja', 'hier', 'bitte'], 'Danke. Möchten Sie umtauschen oder das Geld zurück?', 'Thank you. Would you like to exchange it or have your money back?', 'c'],
         [['nein', 'vergessen', 'leider', 'zu hause'], 'Ohne Bon kann ich Ihnen nur einen Gutschein geben.', 'Without the receipt I can only give you a voucher.', 'c']], 0],
      c: ['Was möchten Sie?', 'What would you like?', 'Ich möchte kein Geld, sondern ein anderes Modell.',
        [[['modell', 'umtauschen', 'anderes', 'anderen', 'neues', 'neuen'], 'Gern. Der silberne hier ist sehr leise.', 'Gladly. The silver one here is very quiet.', 'd'],
         [['geld', 'zurück', 'gutschein'], 'In Ordnung. Hier ist Ihr Geld.', 'All right. Here is your money.', 'z']], 0],
      d: ['Gefällt Ihnen der silberne?', 'Do you like the silver one?', 'Ja, der gefällt mir. Was kostet er?',
        [[['ja', 'gefällt', 'nehme', 'gut', 'kostet'], 'Zehn Euro mehr. Dann zahlen Sie die Differenz.', 'Ten euros more. Then you pay the difference.', 'z'],
         [['nein', 'nicht', 'zu teuer'], 'Kein Problem, schauen Sie sich in Ruhe um.', 'No problem, take your time to look around.', 'z']], 0],
      z: ['Vielen Dank und einen schönen Tag!', 'Thank you and have a nice day!'] } },
    chunks: [['… funktioniert nicht mehr.', '… doesn\'t work any more.', 'describing a fault'], ['Ich möchte das umtauschen.', 'I\'d like to exchange this.', 'returning'], ['Ich möchte mein Geld zurück.', 'I\'d like my money back.', 'returning'], ['Das gefällt mir (nicht).', 'I (don\'t) like that.', 'opinion'], ['nicht …, sondern …', 'not …, but …', 'correcting'], ['Können Sie mir einen Rabatt geben?', 'Could you give me a discount?', 'negotiating']]
  },
  task: ['write', 'I can complain in writing and say what I want.', 'You ordered trousers online. You received the wrong size (40 instead of 38). Write a short message using the shop\'s contact form.', ['Give your order number and what you ordered', 'Say what is wrong (nicht …, sondern …)', 'Say what you want and ask how to send them back'], 'Guten Tag, ich habe am 10. Mai eine Jeans bestellt (Bestellnummer 88213). Leider haben Sie mir nicht Größe 38, sondern Größe 40 geschickt. Die Hose passt mir nicht. Bitte schicken Sie mir die richtige Größe. Können Sie mir sagen, wie ich die falsche Hose zurückschicken kann? Vielen Dank und freundliche Grüße, Olga Petrova'],
  gloss: { verkäufer: 'salesman', olga: '(name)', 'vor zwei wochen': 'two weeks ago', 'das tut mir leid': 'I\'m sorry', licht: 'light', 'geht an': 'comes on', 'wird nicht warm': 'doesn\'t get hot', 'geld zurück': 'money back', modell: 'model', 'dort drüben': 'over there', silberne: 'silver one', 'das stimmt': 'that\'s right', 'ein bisschen': 'a bit', 'ich frage mal': 'I\'ll just ask', kollegin: 'colleague (f)', 'einen moment': 'one moment', tasche: 'bag', 'stand': 'was (standing)', 'ich hätte sie fast vergessen': 'I nearly forgot it', gleich: 'right away', gewährleistung: 'legal guarantee', bon: 'receipt' },
  dictation: [['Der Wasserkocher funktioniert nicht mehr.', 'The kettle doesn\'t work any more.'], ['Ehrlich gesagt gefällt mir das Modell nicht.', 'To be honest, I don\'t like the model.'], ['Hier ist der Kassenbon. Ich gebe ihn Ihnen.', 'Here is the receipt. I\'ll give it to you.'], ['Ich möchte kein Geld, sondern ein anderes Modell.', 'I don\'t want money, but another model.']]
});

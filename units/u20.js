/* Unit 20 · Reisen und Urlaub (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u20', level: 'A2', title: 'Reisen und Urlaub', en: 'Travel and holidays', boss: '🧳',
  goal: 'Book a room, tell the story of a trip, say where you are going and where you come from (am Meer, ans Meer, vom Meer), and use lassen.',
  culture: "Germans travel a lot: favourite destinations inside Germany are the Baltic and North Sea coasts, Bavaria and the lakes in Brandenburg and Mecklenburg. School holidays are staggered by federal state, so prices and traffic depend on when your state has its summer holidays. The Deutschlandticket (a monthly subscription) lets you use all local and regional trains and buses in the whole country, but not ICE or IC trains. In many tourist areas hotels charge a small Kurtaxe (visitor tax) per night. If you live in Germany with a residence permit, check before travelling abroad that your passport and permit are valid, and how long you may stay outside Germany.",
  dialogue: { id: 'hotel', title: 'Booking a room by phone', who: ['Hotel Seeblick', 'Nadia'], lines: [
    [0, 'Hotel Seeblick, Frau Petersen am Apparat. Was kann ich für Sie tun?'],
    [1, 'Guten Tag. Ich möchte gern ein Zimmer reservieren, vom zwölften bis zum fünfzehnten August.'],
    [0, 'Gern. Für wie viele Personen?'],
    [1, 'Für zwei Erwachsene und ein Kind. Mein Sohn ist sieben.'],
    [0, 'Moment, ich schaue mal nach. Ja, wir haben noch ein Familienzimmer frei, mit Blick auf den See.'],
    [1, 'Oh, wunderbar! Was kostet das Zimmer pro Nacht?'],
    [0, 'Hundertzwanzig Euro pro Nacht, mit Frühstück. Dazu kommt die Kurtaxe von zwei Euro pro Person und Nacht. Für Kinder ist sie kostenlos.'],
    [1, 'Das ist in Ordnung. Wie weit ist es vom Hotel zum Strand?'],
    [0, 'Nur fünf Minuten zu Fuß. Sie gehen einfach am Hafen vorbei, dann sind Sie schon am Wasser.'],
    [1, 'Und gibt es in der Nähe einen Supermarkt?'],
    [0, 'Ja, direkt an der Hauptstraße, neben der Apotheke. Kommen Sie mit dem Auto?'],
    [1, 'Nein, mit dem Zug. Wir fahren von Berlin bis Stralsund und dann mit dem Bus weiter.'],
    [0, 'Dann steigen Sie am besten an der Haltestelle „Marktplatz" aus. Von dort sind es nur zweihundert Meter bis zu uns.'],
    [1, 'Super. Kann man bei Ihnen auch Fahrräder leihen?'],
    [0, 'Ja, das kostet zehn Euro pro Tag. Wir können auch einen Kindersitz montieren lassen, wenn Sie möchten.'],
    [1, 'Das wäre toll. Und kann ich das Zimmer kostenlos stornieren?'],
    [0, 'Bis sieben Tage vor der Anreise ist das kostenlos. Danach berechnen wir eine Nacht.'],
    [1, 'Gut, dann buche ich das Zimmer. Mein Name ist Nadia Benali.'],
    [0, 'Danke, Frau Benali. Ich schicke Ihnen die Bestätigung per E-Mail. Wie ist Ihre Adresse?'],
    [1, 'nadia.benali@mail.de. Vielen Dank und bis August!']],
    qs: [["How many people are travelling?", "Two adults and one child|Two adults|One adult and two children", 0], ["What costs extra?", "The visitor tax (Kurtaxe)|Breakfast|The view", 0],
      ["How is Nadia travelling?", "By train and then by bus|By car|By plane", 0], ["Until when can she cancel for free?", "Up to seven days before arrival|Up to one day before|Never", 0]],
    qsDE: [["Wie viele Personen reisen?", "Zwei Erwachsene und ein Kind|Zwei Erwachsene|Ein Erwachsener und zwei Kinder"], ["Was kostet extra?", "Die Kurtaxe|Das Frühstück|Der Blick auf den See"],
      ["Wie reist Nadia?", "Mit dem Zug und dann mit dem Bus|Mit dem Auto|Mit dem Flugzeug"], ["Bis wann kann sie kostenlos stornieren?", "Bis sieben Tage vor der Anreise|Bis einen Tag vorher|Nie"]] },
  text: { id: 'reise', title: 'Unser Urlaub an der Ostsee', text: `Letzten Sommer fuhren wir zum ersten Mal an die Ostsee. Wir nahmen den Zug von Berlin nach Stralsund, und dort stiegen wir in den Bus nach Zingst um. Die Fahrt dauerte nur vier Stunden, aber mein Sohn fragte trotzdem jede halbe Stunde: „Sind wir bald da?"
Unser Hotel lag direkt am Hafen. Vom Fenster aus konnten wir die Boote sehen. Am ersten Tag regnete es, deshalb gingen wir ins Museum und danach in ein kleines Café. Dort aßen wir den besten Apfelkuchen meines Lebens.
Am nächsten Morgen schien endlich die Sonne. Wir liehen Fahrräder und fuhren am Strand entlang bis zum Leuchtturm. Mein Mann ließ sich von einem Fischer die Gegend erklären, und mein Sohn sammelte Muscheln. Am Nachmittag lagen wir am Strand und gingen schwimmen. Das Wasser war ziemlich kalt, nur achtzehn Grad, aber das war uns egal.
Am letzten Abend passierte etwas Lustiges: Wir warteten am Hafen auf den Sonnenuntergang, und plötzlich kam ein Seehund ganz nah ans Ufer. Alle Leute holten ihre Handys heraus. Leider war er so schnell wieder weg, dass niemand ein Foto machen konnte.
Als wir wieder zu Hause waren, sagte mein Sohn: „Nächstes Jahr fahren wir wieder ans Meer!" Ich glaube, er hat recht.`,
    easy: `Letzten Sommer fuhren wir an die Ostsee. Wir nahmen den Zug von Berlin nach Stralsund und dann den Bus. Die Fahrt dauerte vier Stunden.
Unser Hotel war am Hafen. Am ersten Tag regnete es. Wir gingen ins Museum und in ein Café. Dort aßen wir sehr guten Apfelkuchen.
Am nächsten Tag schien die Sonne. Wir liehen Fahrräder und fuhren zum Leuchtturm. Mein Sohn sammelte Muscheln. Am Nachmittag gingen wir schwimmen. Das Wasser war kalt, nur achtzehn Grad.
Am letzten Abend sahen wir am Hafen einen Seehund. Alle wollten ein Foto machen, aber der Seehund war schnell wieder weg.
Zu Hause sagte mein Sohn: „Nächstes Jahr fahren wir wieder ans Meer!"`,
    gloss: 'letzten:last;fuhren:went (by vehicle);zum ersten mal:for the first time;ostsee:Baltic Sea;nahmen:took;stiegen … um:changed;fahrt:journey;dauerte:lasted;trotzdem:still, anyway;halbe:half;bald:soon;lag:was located;direkt:right;hafen:harbour;boote:boats;regnete:rained;aßen:ate;meines lebens:of my life;schien:shone;endlich:finally;liehen:hired;am strand entlang:along the beach;leuchtturm:lighthouse;ließ sich … erklären:had … explained to him;fischer:fisherman;gegend:area;sammelte:collected;muscheln:shells;lagen:lay;ziemlich:quite;grad:degrees;egal:didn\'t matter;passierte:happened;lustiges:funny;sonnenuntergang:sunset;plötzlich:suddenly;seehund:seal;nah:close;ufer:shore;holten … heraus:took out;niemand:nobody;recht haben:be right',
    qs: [["How did the family travel?", "By train and bus|By car|By plane", 0], ["What did they do on the first, rainy day?", "Went to a museum and a café|Stayed in the hotel|Went swimming", 0],
      ["How warm was the water?", "18 degrees|25 degrees|12 degrees", 0], ["Why is there no photo of the seal?", "It disappeared too quickly|Their phones were empty|It was too dark", 0]],
    qsDE: [["Wie ist die Familie gereist?", "Mit dem Zug und dem Bus|Mit dem Auto|Mit dem Flugzeug"], ["Was machten sie am ersten Tag, als es regnete?", "Sie gingen ins Museum und in ein Café|Sie blieben im Hotel|Sie gingen schwimmen"],
      ["Wie warm war das Wasser?", "Achtzehn Grad|Fünfundzwanzig Grad|Zwölf Grad"], ["Warum gibt es kein Foto vom Seehund?", "Er war zu schnell wieder weg|Die Handys waren leer|Es war zu dunkel"]] },
  words: `am Apparat|speaking (on the phone)|Hotel Seeblick, Frau Petersen [am Apparat].|Hotel Seeblick, Ms Petersen speaking.
reservieren|to reserve, to book|Ich möchte gern ein Zimmer [reservieren], vom zwölften bis zum fünfzehnten August.|I'd like to book a room from the twelfth to the fifteenth of August.
die Person|person|Für wie viele [Personen]?|For how many people?
der Erwachsene|adult|Für zwei [Erwachsene] und ein Kind.|For two adults and one child.
nachschauen|to check, to look up|Moment, ich schaue mal [nach].|One moment, I'll check.
der Blick|view|Ja, wir haben noch ein Familienzimmer frei, mit [Blick] auf den See.|Yes, we still have a family room free, with a view of the lake.
der See|lake|Ja, wir haben noch ein Familienzimmer frei, mit Blick auf den [See].|Yes, we still have a family room free, with a view of the lake.
pro Nacht|per night|Was kostet das Zimmer [pro Nacht]?|How much is the room per night?
das Frühstück|breakfast|Hundertzwanzig Euro pro Nacht, mit [Frühstück].|A hundred and twenty euros per night, with breakfast.
der Strand|beach|Wie weit ist es vom Hotel zum [Strand]?|How far is it from the hotel to the beach?
zu Fuß|on foot|Nur fünf Minuten [zu Fuß].|Only five minutes on foot.
der Hafen|harbour|Sie gehen einfach am [Hafen] vorbei, dann sind Sie schon am Wasser.|You just walk past the harbour, then you're already at the water.
in der Nähe|nearby|Und gibt es [in der Nähe] einen Supermarkt?|And is there a supermarket nearby?
weiterfahren|to continue (a journey)|Wir fahren von Berlin bis Stralsund und dann mit dem Bus [weiter].|We go from Berlin to Stralsund and then on by bus.
aussteigen|to get off|Dann steigen Sie am besten an der Haltestelle „Marktplatz" [aus].|Then it's best to get off at the "Marktplatz" stop.
leihen|to hire, to borrow|Kann man bei Ihnen auch Fahrräder [leihen]?|Can you also hire bikes from you?
lassen|to have (something done)|Wir können auch einen Kindersitz montieren [lassen], wenn Sie möchten.|We can also have a child seat fitted, if you like.
stornieren|to cancel (a booking)|Und kann ich das Zimmer kostenlos [stornieren]?|And can I cancel the room free of charge?
die Anreise|arrival|Bis sieben Tage vor der [Anreise] ist das kostenlos.|Up to seven days before arrival it's free of charge.
berechnen|to charge|Danach [berechnen] wir eine Nacht.|After that we charge one night.
buchen|to book|Gut, dann [buche] ich das Zimmer.|Good, then I'll book the room.
zum ersten Mal|for the first time|Letzten Sommer fuhren wir [zum ersten Mal] an die Ostsee.|Last summer we went to the Baltic Sea for the first time.
umsteigen|to change (trains, buses)|und dort [stiegen] wir in den Bus nach Zingst [um].|and there we changed to the bus to Zingst.
die Fahrt|journey, ride|Die [Fahrt] dauerte nur vier Stunden|The journey only took four hours
liegen|to be located; to lie|Unser Hotel [lag] direkt am Hafen.|Our hotel was right on the harbour.
endlich|finally|Am nächsten Morgen schien [endlich] die Sonne.|The next morning the sun finally shone.
entlang|along|Wir liehen Fahrräder und fuhren am Strand [entlang] bis zum Leuchtturm.|We hired bikes and rode along the beach to the lighthouse.
die Gegend|area, region|Mein Mann ließ sich von einem Fischer die [Gegend] erklären|My husband had a fisherman explain the area to him
sammeln|to collect|und mein Sohn [sammelte] Muscheln.|and my son collected shells.
ziemlich|quite, rather|Das Wasser war [ziemlich] kalt, nur achtzehn Grad|The water was quite cold, only eighteen degrees
passieren|to happen|Am letzten Abend [passierte] etwas Lustiges|On the last evening something funny happened
plötzlich|suddenly|und [plötzlich] kam ein Seehund ganz nah ans Ufer.|and suddenly a seal came very close to the shore.
niemand|nobody|Leider war er so schnell wieder weg, dass [niemand] ein Foto machen konnte.|Unfortunately it was gone again so quickly that nobody could take a photo.
das Meer|sea|„Nächstes Jahr fahren wir wieder ans [Meer]!"|"Next year we're going to the sea again!"
recht haben|to be right|Ich glaube, er hat [recht].|I think he's right.`,
  grammar: [
    { id: 'lokal', short: 'am Meer, ans Meer', ecat: 'Prepositions', title: 'Am Meer, ans Meer, vom Meer: where, where to, where from', goal: 'Choose the right preposition for places: in, an, auf, bei, zu, nach – and aus, von for where from.',
      target: 'am ans an der an die im ins in die beim zum zur nach vom aus dem aus der',
      body: `<h3>1 · Three questions</h3>
<table><tr><th>place</th><th>Wo? (Dat.)</th><th>Wohin? (Akk.)</th><th>Woher?</th></tr>
<tr><td>water, edge: Meer, See, Strand</td><td><b>am</b> Meer</td><td><b>ans</b> Meer</td><td><b>vom</b> Meer</td></tr>
<tr><td>inside: Hotel, Museum, Café</td><td><b>im</b> Museum</td><td><b>ins</b> Museum</td><td><b>aus dem</b> Museum</td></tr>
<tr><td>surfaces, islands, events: Insel, Markt, Party</td><td><b>auf</b> der Insel</td><td><b>auf</b> die Insel</td><td><b>von</b> der Insel</td></tr>
<tr><td>mountains: Berge</td><td><b>in den</b> Bergen</td><td><b>in die</b> Berge</td><td><b>aus den</b> Bergen</td></tr>
<tr><td>towns, most countries</td><td><b>in</b> Berlin</td><td><b>nach</b> Berlin</td><td><b>aus</b> Berlin</td></tr>
<tr><td>countries with article</td><td><b>in der</b> Türkei</td><td><b>in die</b> Türkei</td><td><b>aus der</b> Türkei</td></tr>
<tr><td>people, shops by person</td><td><b>bei</b> Oma, <b>beim</b> Arzt</td><td><b>zu</b> Oma, <b>zum</b> Arzt</td><td><b>von</b> Oma, <b>vom</b> Arzt</td></tr></table>
<h3>2 · Short forms</h3>
<p>an dem → <b>am</b>, an das → <b>ans</b>, in dem → <b>im</b>, in das → <b>ins</b>, von dem → <b>vom</b>, bei dem → <b>beim</b>, zu dem → <b>zum</b>, zu der → <b>zur</b>.</p>
<h3>3 · Moving along: entlang, vorbei, bis</h3>
<p><i>am Strand <b>entlang</b>, am Hafen <b>vorbei</b>, <b>bis zum</b> Leuchtturm</i>.</p>`,
      ex: [
        ['f', 'Letzten Sommer fuhren wir an ___ Ostsee.', 'die', 'Wohin? an + Akk.'],
        ['f', 'Unser Hotel lag direkt ___ Hafen. (an dem)', 'am', 'Wo? an dem → am.'],
        ['f', 'Nächstes Jahr fahren wir wieder ___ Meer. (an das)', 'ans', 'Wohin? an das → ans.'],
        ['f', 'Am ersten Tag gingen wir ___ Museum. (in das)', 'ins', 'Wohin? in das → ins.'],
        ['f', 'Wir fahren ___ Stralsund. (to)', 'nach', 'Towns: nach.'],
        ['f', 'Ich komme gerade ___ Arzt. (from)', 'vom', 'People / doctor: von dem → vom.'],
        ['f', 'Im Urlaub wohnen wir ___ meiner Tante. (at)', 'bei', 'At someone\'s place: bei.'],
        ['m', 'We\'re going to the mountains.', 'Wir fahren in die Berge.|Wir fahren nach den Bergen.|Wir fahren zu den Bergen.', 0, 'in die Berge.'],
        ['m', 'She lives on an island.', 'Sie wohnt auf einer Insel.|Sie wohnt in einer Insel.|Sie wohnt an einer Insel.', 0, 'auf der Insel.'],
        ['m', 'Er kommt … Türkei.', 'aus der|von der|aus', 0, 'Country with article: aus der.'],
        ['o', 'wir|fuhren|am Strand|entlang', 'Wir fuhren am Strand entlang', 'am … entlang.'],
        ['t', 'We\'re going to the seaside.', 'Wir fahren ans Meer', 'ans Meer.']],
      extra: [
        ['f', 'Wir lagen den ganzen Tag ___ Strand. (an dem)', 'am', 'Wo? → am.'],
        ['f', 'Gehst du heute ___ Party? (to the)', 'auf die', 'Events: auf.'],
        ['f', 'Ich muss noch ___ Bank. (zu der)', 'zur', 'zu der → zur.'],
        ['f', 'Wir fahren ___ Schweiz. (to)', 'in die', 'Country with article: in die.'],
        ['f', 'Die Kinder kommen gerade ___ Wasser. (from the)', 'aus dem', 'Out of the water: aus dem.'],
        ['f', 'Sie gehen einfach am Hafen ___. (past)', 'vorbei', 'am … vorbei.'],
        ['m', 'Wo warst du? – …', 'Beim Friseur.|Zum Friseur.|Im Friseur.', 0, 'Wo? + person/shop: beim.'],
        ['m', 'Wohin fährst du? – …', 'Zu meinen Eltern.|Bei meinen Eltern.|Nach meinen Eltern.', 0, 'Wohin? + people: zu.'],
        ['m', 'Wir übernachten … Hotel.', 'im|ins|am', 0, 'Wo? in dem → im.'],
        ['o', 'fahren|wir|bis zum|Leuchtturm', 'Wir fahren bis zum Leuchtturm', 'bis zum.'],
        ['o', 'mein Sohn|spielt|am|See', 'Mein Sohn spielt am See', 'Wo? am See.'],
        ['t', 'We were in the mountains.', 'Wir waren in den Bergen', 'in den Bergen.'],
        ['t', 'I\'m going to my grandma\'s.', 'Ich fahre zu meiner Oma|Ich gehe zu meiner Oma|Ich fahre zur Oma|Ich gehe zur Oma', 'zu + person.'],
        ['t', 'He comes from Syria.', 'Er kommt aus Syrien', 'aus + country.']],
      trans: [['Our hotel was right on the harbour.', 'Unser Hotel lag direkt am Hafen|Unser Hotel war direkt am Hafen'], ['We\'re going to the seaside again.', 'Wir fahren wieder ans Meer'], ['We went to the museum.', 'Wir gingen ins Museum|Wir sind ins Museum gegangen'],
        ['I\'m going to Hamburg.', 'Ich fahre nach Hamburg'], ['We stayed with friends.', 'Wir haben bei Freunden gewohnt|Wir wohnten bei Freunden|Wir haben bei Freunden übernachtet'], ['We cycled along the beach.', 'Wir fuhren am Strand entlang|Wir sind am Strand entlang gefahren|Wir sind am Strand entlanggefahren']] },
    { id: 'lassen', short: 'lassen', ecat: 'Verb forms', title: 'Ich lasse das Fahrrad reparieren: lassen', goal: 'Use lassen for having something done, letting someone do something and leaving something somewhere.',
      target: 'lasse lässt lassen ließ ließen gelassen',
      body: `<h3>1 · Three meanings</h3>
<table><tr><th>meaning</th><th>example</th></tr>
<tr><td>have something done (by someone else)</td><td>Wir <b>lassen</b> einen Kindersitz <b>montieren</b>. Ich <b>lasse</b> mir die Haare <b>schneiden</b>.</td></tr>
<tr><td>let, allow</td><td><b>Lass</b> mich mal <b>sehen</b>! Meine Eltern <b>lassen</b> mich allein <b>reisen</b>.</td></tr>
<tr><td>leave (somewhere)</td><td>Ich habe meinen Koffer im Zug <b>gelassen</b>. <b>Lass</b> das Handy zu Hause!</td></tr></table>
<h3>2 · Forms</h3>
<table class="conj"><tr><th>Pronoun</th><th>Präsens</th><th>Präteritum</th></tr>
<tr><td>ich</td><td>lasse</td><td>ließ</td></tr><tr><td>du</td><td>lässt</td><td>ließt</td></tr><tr><td>er / sie / es</td><td>lässt</td><td>ließ</td></tr>
<tr><td>wir</td><td>lassen</td><td>ließen</td></tr><tr><td>ihr</td><td>lasst</td><td>ließt</td></tr><tr><td>sie / Sie</td><td>lassen</td><td>ließen</td></tr></table>
<p>Like a modal: lassen + <b>infinitive at the end</b>. Perfekt with an infinitive: <i>Ich habe das Auto reparieren <b>lassen</b>.</i></p>
<h3>3 · With mir / sich</h3>
<p><i>Mein Mann <b>ließ sich</b> von einem Fischer die Gegend <b>erklären</b>.</i> = had it explained to him.</p>`,
      ex: [
        ['f', 'Wir können einen Kindersitz montieren ___. (lassen)', 'lassen', 'Infinitive after können.'],
        ['f', 'Ich ___ mein Fahrrad reparieren. (lassen)', 'lasse', 'ich lasse.'],
        ['f', 'Sie ___ sich die Haare schneiden. (lassen)', 'lässt', 'sie lässt (umlaut).'],
        ['f', '___ mich mal sehen! (lassen, du)', 'Lass', 'Imperative: lass.'],
        ['f', 'Mein Mann ___ sich die Gegend erklären. (lassen, Präteritum)', 'ließ', 'Präteritum: ließ.'],
        ['f', 'Ich habe meinen Koffer im Zug ___. (lassen)', 'gelassen', 'leave = gelassen.'],
        ['f', 'Ich lasse das Auto ___. (wash)', 'waschen', 'lassen + infinitive.'],
        ['m', 'I\'m having my hair cut.', 'Ich lasse mir die Haare schneiden.|Ich schneide mir die Haare lassen.|Ich lasse die Haare schneiden mich.', 0, 'lassen … schneiden.'],
        ['m', 'My parents let me travel alone.', 'Meine Eltern lassen mich allein reisen.|Meine Eltern lassen ich allein reisen.|Meine Eltern lassen mich allein zu reisen.', 0, 'No zu after lassen.'],
        ['m', 'Leave your phone at home! (du)', 'Lass dein Handy zu Hause!|Lässt dein Handy zu Hause!|Lassen dein Handy zu Hause!', 0, 'Imperative: lass.'],
        ['o', 'ich|lasse|das Fahrrad|reparieren', 'Ich lasse das Fahrrad reparieren', 'Infinitive last.'],
        ['t', 'I\'m having my bike repaired.', 'Ich lasse mein Fahrrad reparieren|Ich lasse das Fahrrad reparieren', 'lassen + reparieren.']],
      extra: [
        ['f', '___ du dein Auto in der Werkstatt reparieren? (lassen)', 'Lässt', 'du lässt.'],
        ['f', 'Wir ___ die Kinder am Strand spielen. (lassen)', 'lassen', 'wir lassen.'],
        ['f', '___ uns gehen! (lassen, du)', 'Lass', 'Lass uns … = let\'s.'],
        ['f', 'Ich habe meine Jacke im Hotel ___. (lassen)', 'gelassen', 'leave → gelassen.'],
        ['f', 'Sie ___ das Zimmer reinigen. (lassen, Präteritum, plural)', 'ließen', 'sie ließen.'],
        ['f', 'Ihr ___ euch das Essen ins Zimmer bringen. (lassen)', 'lasst', 'ihr lasst.'],
        ['m', 'Let\'s go to the beach! (to a friend)', 'Lass uns an den Strand gehen!|Lassen wir an den Strand!|Lass uns an den Strand zu gehen!', 0, 'Lass uns + infinitive.'],
        ['m', 'Ich habe das Auto reparieren …', 'lassen.|gelassen.|gelasst.', 0, 'With an infinitive: lassen.'],
        ['m', 'She has her bike checked.', 'Sie lässt ihr Fahrrad kontrollieren.|Sie kontrolliert ihr Fahrrad lassen.|Sie lasst ihr Fahrrad kontrollieren.', 0, 'sie lässt … kontrollieren.'],
        ['o', 'lass|mich|bitte|in Ruhe', 'Lass mich bitte in Ruhe', 'Imperative first.'],
        ['o', 'ließ|er|sich|den Weg|erklären', 'Er ließ sich den Weg erklären', 'Infinitive last.'],
        ['t', 'Let\'s go! (to a friend)', 'Lass uns gehen|Lass uns losgehen', 'Lass uns …'],
        ['t', 'I left my suitcase on the train.', 'Ich habe meinen Koffer im Zug gelassen|Ich ließ meinen Koffer im Zug', 'gelassen.'],
        ['t', 'We\'re having the room cleaned.', 'Wir lassen das Zimmer reinigen|Wir lassen das Zimmer putzen|Wir lassen das Zimmer sauber machen', 'lassen + infinitive.']],
      trans: [['We can have a child seat fitted.', 'Wir können einen Kindersitz montieren lassen'], ['I\'m having my bike repaired.', 'Ich lasse mein Fahrrad reparieren|Ich lasse das Fahrrad reparieren'], ['Let me see! (informal)', 'Lass mich sehen|Lass mich mal sehen'],
        ['I left my jacket at the hotel.', 'Ich habe meine Jacke im Hotel gelassen'], ['He had the area explained to him.', 'Er ließ sich die Gegend erklären|Er hat sich die Gegend erklären lassen'], ['Let\'s go to the sea! (informal)', 'Lass uns ans Meer fahren|Lass uns ans Meer gehen']] },
    { id: 'praetstory', short: 'Telling a story', ecat: 'Verb forms', title: 'Wir fuhren, wir nahmen, plötzlich kam …: telling a travel story', goal: 'Tell a short story in the past with Präteritum and time words: zuerst, dann, danach, am nächsten Tag, plötzlich, zum Schluss.',
      target: 'fuhren nahmen gingen aßen schien kam lag liehen sahen dauerte regnete zuerst dann danach plötzlich',
      body: `<h3>1 · Written stories: Präteritum (Units 10 and 15)</h3>
<p>Regular verbs: stem + <b>-te</b>: <i>regnen → es regne<b>te</b>, dauern → es dauer<b>te</b>, sammeln → er sammel<b>te</b></i>.</p>
<h3>2 · Travel verbs you need (irregular)</h3>
<table><tr><th>infinitive</th><th>ich / er</th><th>wir / sie</th></tr>
<tr><td>fahren</td><td>fuhr</td><td>fuhren</td></tr><tr><td>nehmen</td><td>nahm</td><td>nahmen</td></tr>
<tr><td>gehen</td><td>ging</td><td>gingen</td></tr><tr><td>kommen</td><td>kam</td><td>kamen</td></tr>
<tr><td>essen</td><td>aß</td><td>aßen</td></tr><tr><td>sehen</td><td>sah</td><td>sahen</td></tr>
<tr><td>liegen</td><td>lag</td><td>lagen</td></tr><tr><td>scheinen</td><td>schien</td><td>schienen</td></tr>
<tr><td>leihen</td><td>lieh</td><td>liehen</td></tr><tr><td>umsteigen</td><td>stieg … um</td><td>stiegen … um</td></tr></table>
<h3>3 · Structure the story</h3>
<p><b>Zuerst</b> … <b>Dann</b> … <b>Danach</b> … <b>Am nächsten Tag</b> … <b>Plötzlich</b> … <b>Zum Schluss</b> … – the verb comes right after these words: <i>Am nächsten Morgen <b>schien</b> endlich die Sonne.</i></p>
<p>In speech you can use the Perfekt: <i>Wir sind ans Meer gefahren.</i> But <i>war, hatte</i> and modals stay Präteritum.</p>`,
      ex: [
        ['f', 'Letzten Sommer ___ wir an die Ostsee. (fahren)', 'fuhren', 'fahren → fuhren.'],
        ['f', 'Wir ___ den Zug nach Stralsund. (nehmen)', 'nahmen', 'nehmen → nahmen.'],
        ['f', 'Die Fahrt ___ vier Stunden. (dauern)', 'dauerte', 'Regular: dauerte.'],
        ['f', 'Am ersten Tag ___ es. (regnen)', 'regnete', 'regnen → regnete.'],
        ['f', 'Am nächsten Morgen ___ die Sonne. (scheinen)', 'schien', 'scheinen → schien.'],
        ['f', 'Wir ___ den besten Apfelkuchen. (essen)', 'aßen', 'essen → aßen.'],
        ['f', 'Plötzlich ___ ein Seehund. (kommen)', 'kam', 'kommen → kam.'],
        ['m', 'Am nächsten Tag …', 'liehen wir Fahrräder.|wir liehen Fahrräder.|wir Fahrräder liehen.', 0, 'Verb right after the time word.'],
        ['m', 'Präteritum of umsteigen (wir):', 'wir stiegen um|wir umstiegen|wir steigten um', 0, 'Separable, irregular.'],
        ['m', 'Präteritum of sehen (ich):', 'ich sah|ich seh|ich sehte', 0, 'sehen → sah.'],
        ['o', 'danach|gingen|wir|in ein Café', 'Danach gingen wir in ein Café', 'Verb second.'],
        ['t', 'Suddenly a seal came.', 'Plötzlich kam ein Seehund', 'Plötzlich kam …']],
      extra: [
        ['f', 'Unser Hotel ___ direkt am Hafen. (liegen)', 'lag', 'liegen → lag.'],
        ['f', 'Wir ___ einen Seehund. (sehen)', 'sahen', 'sehen → sahen.'],
        ['f', 'Mein Sohn ___ Muscheln. (sammeln)', 'sammelte', 'sammeln → sammelte.'],
        ['f', 'Zuerst ___ wir ins Museum. (gehen)', 'gingen', 'gehen → gingen.'],
        ['f', 'In Stralsund ___ wir in den Bus um. (umsteigen)', 'stiegen', 'stiegen … um.'],
        ['f', 'Das Wasser ___ ziemlich kalt. (sein)', 'war', 'sein → war.'],
        ['m', 'Zum Schluss …', 'fuhren wir nach Hause.|wir fuhren nach Hause.|nach Hause wir fuhren.', 0, 'Verb second.'],
        ['m', 'Präteritum of finden (wir):', 'wir fanden|wir findeten|wir fandten', 0, 'finden → fanden.'],
        ['m', 'In a spoken story you can also say:', 'Wir sind ans Meer gefahren.|Wir haben ans Meer gefahren.|Wir sind ans Meer gefahrt.', 0, 'Perfekt with sein.'],
        ['o', 'am letzten Abend|warteten|wir|am Hafen', 'Am letzten Abend warteten wir am Hafen', 'Verb second.'],
        ['o', 'wir|liehen|Fahrräder|und|fuhren|zum Leuchtturm', 'Wir liehen Fahrräder und fuhren zum Leuchtturm', 'Two verbs, both second.'],
        ['t', 'The next morning the sun shone.', 'Am nächsten Morgen schien die Sonne', 'schien.'],
        ['t', 'We took the train to Stralsund.', 'Wir nahmen den Zug nach Stralsund', 'nahmen.'],
        ['t', 'First we went to the museum.', 'Zuerst gingen wir ins Museum|Zuerst sind wir ins Museum gegangen', 'gingen.']],
      trans: [['Last summer we went to the Baltic Sea.', 'Letzten Sommer fuhren wir an die Ostsee|Letzten Sommer sind wir an die Ostsee gefahren'], ['The journey took four hours.', 'Die Fahrt dauerte vier Stunden|Die Fahrt hat vier Stunden gedauert'], ['On the first day it rained.', 'Am ersten Tag regnete es|Am ersten Tag hat es geregnet'],
        ['The next morning the sun finally shone.', 'Am nächsten Morgen schien endlich die Sonne'], ['Suddenly a seal came.', 'Plötzlich kam ein Seehund'], ['We hired bikes.', 'Wir liehen Fahrräder|Wir haben Fahrräder geliehen']] }
  ],
  roleplay: { title: 'A problem at the hotel reception', role: 'You are Herr Krüger at the reception of a hotel in Garmisch-Partenkirchen. The learner checks in, but there is a problem: their reservation says one night, they booked three. Apologise, check, find a solution (a different room for the second and third night, or a free breakfast). Answer questions about the area (hiking, the cable car, a supermarket). Use Sie.', start: 'Grüß Gott und herzlich willkommen im Hotel Alpenblick! Haben Sie reserviert?' },
  writing: { title: 'A holiday postcard', prompt: 'Sie sind im Urlaub. Schreiben Sie einer Freundin oder einem Freund eine Postkarte oder Nachricht (60–80 Wörter): Wo sind Sie? Wie sind Sie gereist? Was haben Sie schon gemacht? Was ist passiert? Was machen Sie morgen?',
    model: 'Liebe Sara,\nviele Grüße aus Zingst an der Ostsee! Wir sind am Samstag mit dem Zug gekommen. Die Fahrt dauerte nur vier Stunden. Am ersten Tag regnete es, deshalb gingen wir ins Museum. Gestern schien endlich die Sonne: Wir liehen Fahrräder und fuhren am Strand entlang bis zum Leuchtturm. Plötzlich sahen wir einen Seehund! Morgen wollen wir eine Bootstour machen.\nBis bald!\nNadia',
    rubric: [['I said where I am (in, an, am …).', 'I said how I travelled.', 'I told what happened in the past (Präteritum or Perfekt).', 'I used time words (zuerst, dann, plötzlich …).', 'I said what I will do next.'], 'Add something about the weather or the food.'] },
  transfer: { title: 'At the train station: a cancelled train', who: 'a member of staff at the DB service point',
    sit: 'You are at Stralsund station and want to go back to Berlin. Your train has been cancelled. You go to the DB Reisezentrum to find out how you can get home today.',
    goals: ['Explain the problem and show your ticket', 'Ask for the next connection and where to change', 'React to a delay and ask about compensation or a hotel'],
    open: 'Guten Tag, wie kann ich Ihnen helfen?',
    twist: 'Der nächste direkte Zug fährt erst um 21:10 Uhr. Sie können aber um 18:05 Uhr über Rostock fahren. Dort müssen Sie umsteigen, und Sie kommen um 21:40 Uhr in Berlin an.',
    m1: 'Guten Tag. Mein Zug nach Berlin um 17:20 Uhr fällt aus. Hier ist meine Fahrkarte. Wie komme ich heute noch nach Berlin?',
    m2: 'Gut, dann fahre ich um 18:05 Uhr über Rostock. Von welchem Gleis fährt der Zug? Und bekomme ich wegen der Verspätung Geld zurück?',
    conv: [[0, 'Guten Tag, wie kann ich Ihnen helfen?', 'Hello, how can I help you?'],
      [1, 'Guten Tag. Mein Zug nach Berlin um 17:20 Uhr fällt aus. Hier ist meine Fahrkarte.', 'Hello. My train to Berlin at 17:20 is cancelled. Here\'s my ticket.'],
      [0, 'Ja, das tut mir leid. Es gibt eine Störung auf der Strecke.', 'Yes, I\'m sorry. There\'s a fault on the line.'],
      [1, 'Wie komme ich heute noch nach Berlin?', 'How can I still get to Berlin today?'],
      [0, 'Der nächste direkte Zug fährt erst um 21:10 Uhr.', 'The next direct train only leaves at 21:10.'],
      [1, 'Oh, das ist sehr spät. Gibt es keine andere Verbindung?', 'Oh, that\'s very late. Isn\'t there another connection?'],
      [0, 'Sie können um 18:05 Uhr über Rostock fahren. Dort steigen Sie um.', 'You can go via Rostock at 18:05. You change there.'],
      [1, 'Und wann bin ich dann in Berlin?', 'And when will I be in Berlin then?'],
      [0, 'Um 21:40 Uhr. Das ist leider auch nicht viel früher.', 'At 21:40. Unfortunately that\'s not much earlier either.'],
      [1, 'Dann nehme ich lieber den direkten Zug. Kann ich bis dahin in der Lounge warten?', 'Then I\'d rather take the direct train. Can I wait in the lounge until then?'],
      [0, 'Die Lounge ist nur für die erste Klasse. Aber hier ist ein Gutschein für ein Getränk.', 'The lounge is only for first class. But here\'s a voucher for a drink.'],
      [1, 'Danke. Bekomme ich wegen der Verspätung Geld zurück?', 'Thank you. Do I get money back because of the delay?'],
      [0, 'Ab sechzig Minuten Verspätung bekommen Sie fünfundzwanzig Prozent zurück. Das können Sie online beantragen.', 'From sixty minutes\' delay you get twenty-five percent back. You can apply online.'],
      [1, 'Gut zu wissen. Von welchem Gleis fährt der Zug?', 'Good to know. Which platform does the train leave from?'],
      [0, 'Von Gleis drei. Gute Reise!', 'From platform three. Have a good journey!']] },
  talk: {
    quick: [
      ['Wohin sind Sie zuletzt gereist?', 'Where did you last travel to?', 'Letzten Sommer bin ich mit meiner Familie nach Bayern in die Berge gefahren.'],
      ['Was machen Sie im Urlaub am liebsten?', 'What do you like doing best on holiday?', 'Am liebsten liege ich am Strand und lese ein Buch.'],
      ['Reisen Sie lieber mit dem Zug oder mit dem Auto?', 'Do you prefer travelling by train or by car?', 'Ich reise lieber mit dem Zug, weil ich dann lesen kann und nicht im Stau stehe.']],
    twist: { say: 'Oh, Entschuldigung: Das Familienzimmer ist doch schon vergeben. Ich habe nur noch ein Doppelzimmer mit Zustellbett.', en: 'Oh, sorry: the family room has already been taken. I only have a double room with an extra bed.', opts: [
      ['Schade. Ist das Doppelzimmer günstiger? Und hat es auch Blick auf den See?', true, 'You react and ask useful questions.'],
      ['Das ist in Ordnung, wenn das Zustellbett bequem ist.', true, 'You accept with a condition.'],
      ['Super, dann nehme ich das Familienzimmer.', false, 'Listen again: the family room is taken.']] },
    talk: { who: 'Frau Petersen, hotel reception', start: 'a', nodes: {
      a: ['Hotel Seeblick, guten Tag!', 'Hotel Seeblick, hello!', 'Guten Tag. Ich möchte ein Zimmer reservieren.',
        [[['zimmer', 'reservieren', 'buchen', 'übernachten'], 'Gern. Für wann?', 'Gladly. For when?', 'b']], 0],
      b: ['Für wann?', 'For when?', 'Vom zwölften bis zum fünfzehnten August.',
        [[['august', 'juli', 'juni', 'vom', 'bis', 'nächste', 'wochenende'], 'Für wie viele Personen?', 'For how many people?', 'c']], 0],
      c: ['Für wie viele Personen?', 'For how many people?', 'Für zwei Erwachsene und ein Kind.',
        [[['zwei', 'drei', 'eine', 'person', 'erwachsene', 'kind'], 'Wir haben noch ein Zimmer mit Blick auf den See. 120 Euro pro Nacht.', 'We still have a room with a lake view. 120 euros a night.', 'd']], 0],
      d: ['Möchten Sie das Zimmer buchen?', 'Would you like to book the room?', 'Ja, gern. Ist das Frühstück inklusive?',
        [[['ja', 'gern', 'buche', 'nehme', 'frühstück'], 'Ja, mit Frühstück. Wie ist Ihr Name?', 'Yes, with breakfast. What\'s your name?', 'z'],
         [['nein', 'zu teuer', 'teuer', 'überlegen'], 'Kein Problem. Rufen Sie gern wieder an.', 'No problem. Feel free to call again.', 'z']], 0],
      z: ['Vielen Dank und bis bald!', 'Thank you and see you soon!'] } },
    chunks: [['Ich möchte ein Zimmer reservieren.', 'I\'d like to book a room.', 'booking'], ['Was kostet das pro Nacht?', 'How much is it per night?', 'asking about price'], ['Ist das Frühstück inklusive?', 'Is breakfast included?', 'booking'], ['Kann ich kostenlos stornieren?', 'Can I cancel for free?', 'conditions'], ['Wo muss ich umsteigen?', 'Where do I have to change?', 'trains'], ['Zuerst … dann … plötzlich …', 'First … then … suddenly …', 'telling a story']]
  },
  task: ['speak', 'I can tell the story of a trip.', 'A colleague asks: "Na, wie war dein Urlaub?" Tell her about a real or imagined trip in 45–60 seconds.', ['Where you went and how you travelled', 'At least three things you did, in order (zuerst, dann, am nächsten Tag)', 'One surprise or problem (plötzlich …) and how it ended'], 'Danke, der Urlaub war super! Wir sind mit dem Zug an die Ostsee gefahren. Zuerst hat es geregnet, deshalb sind wir ins Museum gegangen. Am nächsten Tag schien endlich die Sonne, und wir haben Fahrräder geliehen. Wir sind am Strand entlang bis zum Leuchtturm gefahren. Plötzlich kam ein Seehund ganz nah ans Ufer! Leider war er zu schnell für ein Foto. Nächstes Jahr fahren wir wieder ans Meer.'],
  gloss: { seeblick: 'lake view', petersen: '(name)', nadia: '(name)', benali: '(name)', zwölften: 'twelfth', fünfzehnten: 'fifteenth', moment: 'one moment', familienzimmer: 'family room', wunderbar: 'wonderful', hundertzwanzig: 'a hundred and twenty', dazu: 'in addition', kurtaxe: 'visitor tax', 'in ordnung': 'fine', 'wie weit': 'how far', vorbei: 'past', wasser: 'water', direkt: 'directly', hauptstraße: 'main street', neben: 'next to', apotheke: 'pharmacy', stralsund: '(town on the Baltic coast)', haltestelle: 'stop', marktplatz: 'market square', meter: 'metres', fahrräder: 'bikes', kindersitz: 'child seat', montieren: 'fit', toll: 'great', bestätigung: 'confirmation' },
  dictation: [['Ich möchte gern ein Zimmer reservieren.', 'I\'d like to book a room.'], ['Unser Hotel lag direkt am Hafen.', 'Our hotel was right on the harbour.'], ['Wir fuhren am Strand entlang bis zum Leuchtturm.', 'We rode along the beach to the lighthouse.'], ['Nächstes Jahr fahren wir wieder ans Meer.', 'Next year we\'re going to the sea again.']]
});

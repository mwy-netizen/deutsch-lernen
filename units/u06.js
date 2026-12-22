/* Unit 6 · Unterwegs (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u6', level: 'A1', title: 'Unterwegs', en: 'Getting around', boss: '🚆',
  goal: 'Buy a ticket, ask about connections and platforms, understand announcements and say how a trip went.',
  culture: "Tickets: buy them before you get on (machine, app or Reisezentrum) and, on regional trains, you don't need to stamp a paper ticket. Riding without a ticket (Schwarzfahren) costs at least 60 euros. The Deutschlandticket (a monthly subscription) covers all local and regional transport in the whole country, but not ICE/IC long-distance trains. Delays (Verspätung) and platform changes (Gleiswechsel) are common: always listen to the announcements (Durchsagen) and check the DB Navigator app.",
  dialogue: { id: 'bahnhof', title: 'At the station', who: ['Bahn', 'Lina'], lines: [
    [0, 'Guten Tag! Kann ich Ihnen helfen?'],
    [1, 'Ja, bitte. Ich möchte nach Dresden fahren. Wann fährt der nächste Zug?'],
    [0, 'Der nächste Zug fährt um 10.15 Uhr. Sie kommen um 11.20 Uhr in Dresden an.'],
    [1, 'Muss ich umsteigen?'],
    [0, 'Nein, der Zug fährt direkt.'],
    [1, 'Super. Was kostet eine Fahrkarte?'],
    [0, 'Einfach oder hin und zurück?'],
    [1, 'Hin und zurück, bitte. Ich fahre am Sonntag zurück.'],
    [0, 'Das kostet 48 Euro. Mit einer BahnCard ist es billiger.'],
    [1, 'Ich habe leider keine BahnCard. Ich zahle mit Karte.'],
    [0, 'Gut. Hier ist Ihre Fahrkarte. Der Zug fährt von Gleis 12.'],
    [1, 'Gleis 12. Danke! Wo ist das?'],
    [0, 'Gehen Sie geradeaus und dann die Treppe hoch.'],
    [0, 'Achtung an Gleis 12: Der Zug nach Dresden hat heute zwanzig Minuten Verspätung.'],
    [1, 'Oh nein! Zwanzig Minuten? Dann trinke ich schnell einen Kaffee.'],
    [0, 'Achtung: Der Zug nach Dresden fährt heute von Gleis 14 ab.'],
    [1, 'Gleis 14? Gut, dass ich zugehört habe!']],
    qs: [["Does Lina have to change trains?", "No, the train goes direct|Yes, in Riesa|Yes, twice", 0],
      ["What kind of ticket does she buy?", "A return ticket|A single ticket|A monthly ticket", 0],
      ["How late is the train?", "Twenty minutes|Ten minutes|One hour", 0],
      ["Which platform does the train leave from in the end?", "Platform 14|Platform 12|Platform 4", 0]] },
  text: { id: 'bahn', title: 'Unterwegs mit Bus und Bahn', text: `In Deutschland fahren viele Menschen mit Bus und Bahn. In großen Städten gibt es U-Bahn, S-Bahn und Straßenbahn. Eine Fahrkarte kauft man am Automaten, im Reisezentrum oder in der App. Viele Leute haben das Deutschlandticket: Damit fährt man einen Monat lang mit allen Bussen und Regionalzügen in ganz Deutschland. Für den ICE, den schnellen Fernzug, braucht man aber eine andere Fahrkarte.
Die Züge sind oft pünktlich, aber nicht immer. Manchmal hat ein Zug Verspätung oder fährt von einem anderen Gleis ab. Dann hört man eine Durchsage am Bahnsteig. Hören Sie also gut zu!
Lina erzählt: „Letzten Samstag bin ich mit dem Zug nach Dresden gefahren. Ich bin um sieben Uhr aufgestanden und zum Bahnhof gegangen. Der Zug ist pünktlich abgefahren, aber kurz vor Dresden hatte er dreißig Minuten Verspätung. Ich bin trotzdem gut angekommen. In Dresden bin ich zuerst zur Frauenkirche gelaufen. Am Abend bin ich bei meiner Freundin geblieben, und am Sonntag bin ich zurückgefahren."`,
    easy: `In Deutschland fahren viele Menschen mit Bus und Bahn. In großen Städten gibt es U-Bahn, S-Bahn und Straßenbahn. Eine Fahrkarte kauft man am Automaten oder in der App. Mit dem Deutschlandticket fährt man einen Monat lang mit allen Bussen und Regionalzügen.
Die Züge sind oft pünktlich, aber nicht immer. Manchmal hat ein Zug Verspätung. Dann hört man eine Durchsage am Bahnsteig.
Lina erzählt: „Am Samstag bin ich nach Dresden gefahren. Ich bin um sieben Uhr aufgestanden. Der Zug hatte dreißig Minuten Verspätung. Aber ich bin gut angekommen. Am Sonntag bin ich zurückgefahren."`,
    gloss: 'u-bahn:underground;s-bahn:suburban train;straßenbahn:tram;reisezentrum:travel centre (ticket office);app:app;damit:with it;einen monat lang:for one month;allen:all;bussen:buses;regionalzügen:regional trains;ganz:the whole of;schnellen:fast;fernzug:long-distance train;andere:other;anderen:other;hört:hears;bahnsteig:platform;also:so;erzählt:tells;letzten:last;sieben:seven;gegangen:gone (gehen);kurz vor:just before;hatte:had;dreißig:thirty;frauenkirche:Church of Our Lady (in Dresden);gelaufen:walked (laufen);geblieben:stayed (bleiben);freundin:(female) friend',
    qs: [["Where can you buy a ticket?", "At a machine, at the travel centre or in the app|Only on the train|Only at a kiosk", 0],
      ["What can you NOT use the Deutschlandticket for?", "The ICE|Buses|Regional trains", 0],
      ["What happened just before Dresden?", "The train was 30 minutes late|The train was cancelled|Lina changed trains", 0],
      ["Where did Lina go first in Dresden?", "To the Frauenkirche|To her friend's flat|To a café", 0]] },
  words: `helfen|to help|Guten Tag! Kann ich Ihnen [helfen]?|Hello! Can I help you?
fahren|to go (by vehicle), to drive|Ich möchte nach Dresden [fahren].|I'd like to go to Dresden.
nächste|next|Wann fährt der [nächste] Zug?|When does the next train leave?
der Zug|train|Wann fährt der nächste [Zug]?|When does the next train leave?
ankommen|to arrive|Sie [kommen] um 11.20 Uhr in Dresden [an].|You arrive in Dresden at 11:20.
umsteigen|to change (trains)|Muss ich [umsteigen]?|Do I have to change?
direkt|direct(ly)|Nein, der Zug fährt [direkt].|No, the train goes direct.
die Fahrkarte|ticket|Was kostet eine [Fahrkarte]?|How much is a ticket?
einfach|single (ticket); simple|[Einfach] oder hin und zurück?|Single or return?
hin und zurück|return (there and back)|Einfach oder [hin und zurück]?|Single or return?
zurückfahren|to go back|Ich [fahre] am Sonntag [zurück].|I'm going back on Sunday.
billig|cheap|Mit einer BahnCard ist es [billiger].|With a BahnCard it's cheaper.
zahlen|to pay|Ich [zahle] mit Karte.|I'm paying by card.
das Gleis|platform, track|Der Zug fährt von [Gleis] 12.|The train leaves from platform 12.
geradeaus|straight on|Gehen Sie [geradeaus] und dann die Treppe hoch.|Go straight on and then up the stairs.
die Treppe|stairs|Gehen Sie geradeaus und dann die [Treppe] hoch.|Go straight on and then up the stairs.
Achtung!|Attention!|[Achtung] an Gleis 12: Der Zug nach Dresden hat heute zwanzig Minuten Verspätung.|Attention at platform 12: the train to Dresden is twenty minutes late today.
die Verspätung|delay|Der Zug nach Dresden hat heute zwanzig Minuten [Verspätung].|The train to Dresden is twenty minutes late today.
abfahren|to leave, depart|Der Zug nach Dresden [fährt] heute von Gleis 14 [ab].|The train to Dresden leaves from platform 14 today.
zuhören|to listen (carefully)|Gut, dass ich [zugehört] habe!|Good thing I was listening!
der Bus|bus|In Deutschland fahren viele Menschen mit [Bus] und Bahn.|In Germany many people travel by bus and train.
die Bahn|train, railway|In Deutschland fahren viele Menschen mit Bus und [Bahn].|In Germany many people travel by bus and train.
der Automat|(ticket) machine|Eine Fahrkarte kauft man am [Automaten], im Reisezentrum oder in der App.|You buy a ticket at the machine, at the travel centre or in the app.
pünktlich|on time|Die Züge sind oft [pünktlich], aber nicht immer.|The trains are often on time, but not always.
manchmal|sometimes|[Manchmal] hat ein Zug Verspätung oder fährt von einem anderen Gleis ab.|Sometimes a train is late or leaves from a different platform.
die Durchsage|announcement|Dann hört man eine [Durchsage] am Bahnsteig.|Then you hear an announcement on the platform.
der Bahnhof|station|Ich bin um sieben Uhr aufgestanden und zum [Bahnhof] gegangen.|I got up at seven and went to the station.
gehen|to go, walk|Ich bin um sieben Uhr aufgestanden und zum Bahnhof [gegangen].|I got up at seven and went to the station.
trotzdem|anyway, nevertheless|Ich bin [trotzdem] gut angekommen.|I arrived safely anyway.
laufen|to walk, run|In Dresden bin ich zuerst zur Frauenkirche [gelaufen].|In Dresden I first walked to the Frauenkirche.
bleiben|to stay|Am Abend bin ich bei meiner Freundin [geblieben], und am Sonntag bin ich zurückgefahren.|In the evening I stayed at my friend's, and on Sunday I went back.
erzählen|to tell|Lina [erzählt]: „Letzten Samstag bin ich mit dem Zug nach Dresden gefahren.|Lina says: "Last Saturday I went to Dresden by train.`,
  grammar: [
    { id: 'perfektsein', short: 'Perfect tense (sein)', ecat: 'Verb forms', title: 'Ich bin gefahren: the perfect tense with sein', goal: 'Use sein in the Perfekt with verbs of movement and change.',
      target: 'bin bist ist sind seid gefahren gegangen gekommen geflogen gelaufen geblieben angekommen abgefahren umgestiegen aufgestanden zurückgefahren gewesen passiert',
      wo: [['Two parts', 'Ich:s bin:v nach_Dresden:p gefahren.:ve'], ['Starting with time', 'Am_Samstag:t bin:v ich:s nach_Dresden:p gefahren.:ve'], 'sein in position 2, the participle at the end – just like haben.'],
      body: `<h3>1 · haben or sein?</h3>
<p>Most verbs use <b>haben</b>. Verbs of <b>movement from A to B</b> and of <b>change</b> use <b>sein</b>: <i>Ich <b>bin</b> nach Dresden <b>gefahren</b>.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>sein</th><th>… participle</th></tr>
<tr><td>ich</td><td>bin</td><td>gefahren</td></tr><tr><td>du</td><td>bist</td><td>gefahren</td></tr><tr><td>er / sie / es</td><td>ist</td><td>gefahren</td></tr>
<tr><td>wir</td><td>sind</td><td>gefahren</td></tr><tr><td>ihr</td><td>seid</td><td>gefahren</td></tr><tr><td>sie / Sie</td><td>sind</td><td>gefahren</td></tr></table>
<h3>2 · The sein verbs to know now</h3>
<table><tr><th>verb</th><th>participle</th></tr>
<tr><td>fahren</td><td>ist gefahren</td></tr><tr><td>gehen</td><td>ist gegangen</td></tr><tr><td>kommen</td><td>ist gekommen</td></tr><tr><td>fliegen</td><td>ist geflogen</td></tr>
<tr><td>laufen</td><td>ist gelaufen</td></tr><tr><td>ankommen</td><td>ist angekommen</td></tr><tr><td>abfahren</td><td>ist abgefahren</td></tr><tr><td>umsteigen</td><td>ist umgestiegen</td></tr>
<tr><td>aufstehen</td><td>ist aufgestanden</td></tr></table>
<h3>3 · Two special ones</h3>
<p><b>bleiben</b> (to stay) and <b>sein</b> (to be) also use sein: <i>Ich <b>bin</b> zu Hause <b>geblieben</b>. Wir <b>sind</b> in Dresden <b>gewesen</b>.</i> And <b>passieren</b>: <i>Was <b>ist</b> passiert?</i></p>`,
      ex: [
        ['f', 'Ich ___ nach Dresden gefahren. (sein)', 'bin', 'Movement → sein: ich bin.'],
        ['f', 'Wann ___ du aufgestanden? (sein)', 'bist', 'aufstehen → sein; du bist.'],
        ['f', 'Der Zug ___ pünktlich abgefahren. (sein)', 'ist', 'er/sie/es ist.'],
        ['f', 'Wir sind zum Bahnhof ___. (gehen)', 'gegangen', 'gehen → gegangen.'],
        ['f', 'Sie ist um elf Uhr ___. (ankommen)', 'angekommen', 'Separable: an-ge-kommen.'],
        ['f', 'Ich bin zu Hause ___. (bleiben)', 'geblieben', 'bleiben → ist geblieben.'],
        ['f', 'Ihr ___ nach Berlin geflogen. (sein)', 'seid', 'ihr seid.'],
        ['m', 'Ich … gestern viel gearbeitet.', 'habe|bin|ist', 0, 'arbeiten is not movement: haben.'],
        ['m', 'Wir … in Leipzig umgestiegen.', 'sind|haben|seid', 0, 'umsteigen → sein; wir sind.'],
        ['m', 'Was … passiert?', 'ist|hat|bin', 0, 'passieren → sein.'],
        ['o', 'ich|bin|um sechs Uhr|aufgestanden', 'Ich bin um sechs Uhr aufgestanden||Um sechs Uhr bin ich aufgestanden', 'sein second, participle last.'],
        ['t', 'I went to the station.', 'Ich bin zum Bahnhof gegangen', 'gehen → bin gegangen.']],
      extra: [
        ['f', 'Er ___ in Riesa umgestiegen. (sein)', 'ist', 'er ist.'],
        ['f', 'Seid ihr mit dem Bus ___? (kommen)', 'gekommen', 'kommen → gekommen.'],
        ['f', 'Ich bin schnell zum Zug ___. (laufen)', 'gelaufen', 'laufen → gelaufen.'],
        ['f', 'Wir ___ letztes Jahr in Spanien gewesen. (sein)', 'sind', 'wir sind … gewesen.'],
        ['f', 'Sie (they) sind nach München ___. (fliegen)', 'geflogen', 'fliegen → geflogen.'],
        ['f', 'Du ___ einen Kaffee getrunken. (haben)', 'hast', 'trinken is not movement: haben.'],
        ['f', 'Ich bin am Sonntag ___. (zurückfahren)', 'zurückgefahren', 'Separable: zurück-ge-fahren.'],
        ['f', 'Der Bus ist schon ___. (abfahren)', 'abgefahren', 'ab-ge-fahren.'],
        ['m', 'Ich … meine Freundin besucht.', 'habe|bin|hat', 0, 'besuchen has an object, no movement: haben.'],
        ['m', 'Lina … in Dresden geblieben.', 'ist|hat|sind', 0, 'bleiben → sein.'],
        ['m', 'Which sentence is right?', 'Wir sind nach Hause gegangen.|Wir haben nach Hause gegangen.|Wir sind nach Hause gehen.', 0, 'gehen → sein + gegangen.'],
        ['o', 'bist|wann|du|angekommen', 'Wann bist du angekommen', 'W-question: question word, verb, subject … participle.'],
        ['o', 'sind|wir|nach Dresden|gefahren|mit dem Zug', 'Wir sind mit dem Zug nach Dresden gefahren', 'sein second, participle last.'],
        ['t', 'The train was late. (Use: Verspätung haben)', 'Der Zug hat Verspätung gehabt|Der Zug hatte Verspätung', 'Verspätung haben → hat … gehabt (or hatte).'],
        ['t', 'What happened?', 'Was ist passiert', 'passieren → ist passiert.'],
        ['t', 'We stayed at home.', 'Wir sind zu Hause geblieben', 'bleiben → sind geblieben.']],
      trans: [['I went to Dresden by train.', 'Ich bin mit dem Zug nach Dresden gefahren'], ['When did you arrive? (informal)', 'Wann bist du angekommen'], ['The train left on time.', 'Der Zug ist pünktlich abgefahren'],
        ['We stayed in Leipzig.', 'Wir sind in Leipzig geblieben'], ['She got up at six.', 'Sie ist um sechs aufgestanden|Sie ist um sechs Uhr aufgestanden'], ['Did you change trains? (formal)', 'Sind Sie umgestiegen']] },
    { id: 'richtung', short: 'nach, zu, in', ecat: 'Prepositions & small words', title: 'Wohin? nach Dresden, zum Bahnhof, in die Stadt', goal: 'Say where you are going with nach, zu and in.',
      target: 'nach zu zum zur in ins hause',
      body: `<h3>1 · nach: cities and countries</h3>
<p><i>Ich fahre <b>nach</b> Dresden / <b>nach</b> Polen / <b>nach</b> Hause.</i> (Countries with an article use in: <i>in die Schweiz, in die Türkei</i>.)</p>
<h3>2 · zu: people and places (dative)</h3>
<table><tr><th></th><th>der / das</th><th>die</th><th>people</th></tr>
<tr><td>zu</td><td>zum Bahnhof, zum Arzt</td><td>zur Arbeit, zur Bank</td><td>zu meiner Freundin, zu Frau Becker</td></tr></table>
<p><b>zum</b> = zu dem, <b>zur</b> = zu der.</p>
<h3>3 · in: into a building or area (accusative)</h3>
<p><i>Ich gehe <b>ins</b> Kino (in das), <b>in die</b> Stadt, <b>in den</b> Park.</i></p>
<h3>4 · nach Hause or zu Hause?</h3>
<p><b>nach Hause</b> = (going) home: <i>Ich gehe nach Hause.</i> <b>zu Hause</b> = at home: <i>Ich bin zu Hause.</i></p>`,
      ex: [
        ['f', 'Ich fahre ___ Dresden.', 'nach', 'City → nach.'],
        ['f', 'Wir gehen ___ Bahnhof. (zu + der)', 'zum', 'zu + dem = zum.'],
        ['f', 'Sie geht ___ Arbeit. (zu + die)', 'zur', 'zu + der = zur.'],
        ['f', 'Gehst du heute ___ Kino? (in + das)', 'ins', 'in + das = ins.'],
        ['f', 'Ich gehe jetzt nach ___.', 'Hause', 'nach Hause = home.'],
        ['f', 'Am Sonntag bin ich zu ___ geblieben.', 'Hause', 'zu Hause = at home.'],
        ['f', 'Er fliegt ___ Spanien.', 'nach', 'Country without article → nach.'],
        ['m', 'Ich gehe … Arzt.', 'zum|zur|nach', 0, 'der Arzt → zum.'],
        ['m', 'Wir fahren … Stadt.', 'in die|nach der|zum', 0, 'into the town: in die Stadt.'],
        ['m', 'Ich gehe heute Abend … meiner Freundin.', 'zu|nach|in', 0, 'People → zu.'],
        ['o', 'zur|ich|Bank|gehe', 'Ich gehe zur Bank', 'zu + der Bank = zur Bank.'],
        ['t', 'I am going home.', 'Ich gehe nach Hause|Ich fahre nach Hause', 'nach Hause.']],
      extra: [
        ['f', 'Wir fahren im Sommer ___ Österreich.', 'nach', 'Country → nach.'],
        ['f', 'Ich bringe das Paket ___ Post. (zu + die)', 'zur', 'die Post → zur.'],
        ['f', 'Geht ihr ___ Park? (in + der)', 'in den', 'in + den (accusative, masculine).'],
        ['f', 'Sie ist heute ___ Hause.', 'zu', 'at home = zu Hause.'],
        ['f', 'Fahrt ihr ___ Schweiz?', 'in die', 'die Schweiz: in die Schweiz.'],
        ['f', 'Ich muss ___ Zahnarzt. (zu + der)', 'zum', 'der Zahnarzt → zum.'],
        ['f', 'Wir gehen ___ Supermarkt. (in + der)', 'in den', 'into the supermarket: in den.'],
        ['m', 'Wohin fährst du? – … Berlin.', 'Nach|Zu|In', 0, 'City → nach.'],
        ['m', 'Ich gehe … Bäckerei.', 'zur|zum|nach', 0, 'die Bäckerei → zur.'],
        ['m', 'Wo bist du? – Ich bin …', 'zu Hause|nach Hause|zum Hause', 0, 'Wo? → zu Hause.'],
        ['o', 'ins|wir|Kino|gehen|heute', 'Wir gehen heute ins Kino||Heute gehen wir ins Kino', 'in + das = ins.'],
        ['o', 'nach|fährt|der Zug|Hamburg', 'Der Zug fährt nach Hamburg', 'City → nach.'],
        ['t', 'I am going to the doctor.', 'Ich gehe zum Arzt|Ich gehe zur Ärztin', 'zu + dem = zum.'],
        ['t', 'Are you at home? (informal)', 'Bist du zu Hause', 'zu Hause = at home.']],
      trans: [['I am going to Berlin.', 'Ich fahre nach Berlin'], ['She is going to work.', 'Sie geht zur Arbeit|Sie fährt zur Arbeit'], ['We are going to the cinema.', 'Wir gehen ins Kino'],
        ['I am going home.', 'Ich gehe nach Hause|Ich fahre nach Hause'], ['He is at home.', 'Er ist zu Hause'], ['I am going to the station.', 'Ich gehe zum Bahnhof|Ich fahre zum Bahnhof']] },
    { id: 'datum', short: 'Dates', ecat: 'Numbers & time', title: 'Am ersten Mai: ordinal numbers and dates', goal: 'Say and understand dates: der erste, am zweiten, vom … bis zum.',
      target: 'erste ersten zweite zweiten dritte dritten vierte vierten siebte siebten zwanzigste zwanzigsten',
      body: `<h3>1 · Ordinal numbers</h3>
<p>1–19: number + <b>-te</b>: zwei<b>te</b>, vier<b>te</b>, zehn<b>te</b>. From 20: + <b>-ste</b>: zwanzig<b>ste</b>, einunddreißig<b>ste</b>.</p>
<p>Special: <b>erste</b> (1.), <b>dritte</b> (3.), <b>siebte</b> (7.), <b>achte</b> (8.).</p>
<h3>2 · Which day?</h3>
<table><tr><th>question</th><th>answer</th><th>written</th></tr>
<tr><td>Der Wievielte ist heute?</td><td>Heute ist der zweite Mai.</td><td>der 2. Mai</td></tr>
<tr><td>Wann?</td><td>am zweiten Mai</td><td>am 2. Mai</td></tr>
<tr><td>Von wann bis wann?</td><td>vom ersten bis zum dritten</td><td>vom 1. bis 3.</td></tr></table>
<p>After <b>am, vom, zum</b> the ending is <b>-en</b>: am erst<b>en</b>, am dritt<b>en</b>, am zwanzigst<b>en</b>.</p>
<h3>3 · Writing dates</h3>
<p>Germans write day.month.year: <b>3.5.2027</b> = the third of May. A dot after a number = ordinal: <i>am 3. Mai</i>.</p>`,
      ex: [
        ['f', 'Heute ist der ___ Mai. (1.)', 'erste', 'der erste.'],
        ['f', 'Ich habe am ___ Juni Geburtstag. (3.)', 'dritten', 'am + -en: am dritten.'],
        ['f', 'Der Kurs beginnt am ___ September. (7.)', 'siebten', 'siebte → am siebten.'],
        ['f', 'Ich bin vom ___ bis zum fünften im Urlaub. (1.)', 'ersten', 'vom ersten.'],
        ['f', 'Heute ist der ___ Oktober. (20.)', 'zwanzigste', 'From 20: -ste.'],
        ['f', 'Wir ziehen am ___ März um. (2.)', 'zweiten', 'am zweiten.'],
        ['m', '3.5. means …', 'the third of May|the fifth of March|March 5th', 0, 'Day first, then month.'],
        ['m', 'Der Wievielte ist heute?', 'Heute ist der vierte April.|Heute ist vier April.|Heute ist am vierten April.', 0, 'Heute ist der + -te.'],
        ['m', 'Wann ist der Termin?', 'Am zehnten Juli.|Der zehnte Juli.|Im zehnten Juli.', 0, 'Wann? → am + -ten.'],
        ['o', 'Geburtstag|habe|ich|am achten Mai', 'Ich habe am achten Mai Geburtstag||Am achten Mai habe ich Geburtstag', 'Verb in position 2.'],
        ['t', 'Today is the first of May.', 'Heute ist der erste Mai|Heute ist der 1. Mai', 'der erste Mai.'],
        ['t', 'On the third of June.', 'Am dritten Juni|Am 3. Juni', 'am dritten.']],
      extra: [
        ['f', 'Mein Termin ist am ___ Januar. (8.)', 'achten', 'achte → am achten.'],
        ['f', 'Heute ist der ___ Februar. (3.)', 'dritte', 'der dritte.'],
        ['f', 'Wir sind vom zehnten bis ___ zwölften in Berlin.', 'zum', 'vom … bis zum.'],
        ['f', 'Weihnachten ist am ___ Dezember. (25.)', 'fünfundzwanzigsten', 'From 20: -sten after am.'],
        ['f', 'Der ___ Mai ist ein Feiertag. (1.)', 'erste', 'der erste Mai.'],
        ['f', 'Ich bin am ___ August geboren. (11.)', 'elften', 'elfte → am elften.'],
        ['m', 'Which is written correctly?', 'am 4. Juli|am 4 Juli|am vierte Juli', 0, 'A dot after the number.'],
        ['m', 'Wann hast du Geburtstag?', 'Am sechsten Juni.|Am sechs Juni.|Der sechste Juni.', 0, 'am + -ten.'],
        ['m', '31. = …', 'einunddreißigste|einunddreißigte|dreißigeinste', 0, 'From 20: -ste.'],
        ['o', 'beginnt|der Kurs|am ersten|September', 'Der Kurs beginnt am ersten September||Am ersten September beginnt der Kurs', 'Verb second.'],
        ['o', 'ist|heute|der zwölfte|Mai', 'Heute ist der zwölfte Mai', 'Heute ist der …'],
        ['t', 'My birthday is on the seventh of March.', 'Mein Geburtstag ist am siebten März|Ich habe am siebten März Geburtstag', 'am siebten.'],
        ['t', 'From the first to the fifth.', 'Vom ersten bis zum fünften', 'vom … bis zum.'],
        ['t', 'What is the date today?', 'Der Wievielte ist heute|Welches Datum ist heute|Welches Datum haben wir heute', 'Der Wievielte ist heute?']],
      trans: [['Today is the second of May.', 'Heute ist der zweite Mai|Heute ist der 2. Mai'], ['My appointment is on the tenth of June.', 'Mein Termin ist am zehnten Juni|Mein Termin ist am 10. Juni'], ['I am on holiday from the first to the third.', 'Ich bin vom ersten bis zum dritten im Urlaub|Vom ersten bis zum dritten bin ich im Urlaub'],
        ['When is your birthday? (informal)', 'Wann hast du Geburtstag|Wann ist dein Geburtstag'], ['On the twentieth of July.', 'Am zwanzigsten Juli|Am 20. Juli'], ['The course starts on the seventh.', 'Der Kurs beginnt am siebten|Der Kurs fängt am siebten an']] }
  ],
  roleplay: { title: 'At the ticket office', role: 'You work at the DB travel centre (Reisezentrum) at Leipzig main station. The learner wants a ticket. Ask where to, when, single or return, and whether they have a BahnCard; give a time, a platform and a price. Halfway through, say that the train is cancelled and offer the next one an hour later. Use Sie.', start: 'Guten Tag, was kann ich für Sie tun?' },
  writing: { title: 'I will be late', prompt: 'Ihr Zug hat Verspätung. Schreiben Sie Ihrer Freundin eine Nachricht: Wo sind Sie? Was ist passiert? Wann kommen Sie an?',
    model: 'Hallo Sara,\nich bin noch im Zug. Leider hat er dreißig Minuten Verspätung. In Riesa sind wir lange stehen geblieben. Ich komme jetzt um 11.50 Uhr in Dresden an, nicht um 11.20 Uhr. Kannst du mich trotzdem am Bahnhof abholen?\nBis gleich!\nLina',
    rubric: [['I said where I am.', 'I said what happened (Verspätung …).', 'I gave the new arrival time.', 'I asked one question.', 'Informal start and end.'], 'Use one sentence in the Perfekt with sein.'] },
  transfer: { title: 'Your train is cancelled', who: 'a DB employee at the service point',
    sit: 'You are at Leipzig main station. You want to go to Berlin, but your train is not on the board. You ask at the service point.',
    goals: ['Say where you want to go and when', 'Understand the new connection: time, platform, change', 'Ask about your ticket and confirm'],
    open: 'Guten Tag, wie kann ich Ihnen helfen?',
    twist: 'Der Zug um 14 Uhr fällt leider aus. Der nächste fährt um 15 Uhr, aber Sie müssen in Halle umsteigen.',
    m1: 'Guten Tag. Ich möchte nach Berlin fahren. Mein Zug fährt um 14 Uhr, aber ich sehe ihn nicht auf der Anzeige.',
    m2: 'Oh, schade. Um 15 Uhr ist okay. Von welchem Gleis fährt der Zug? Und gilt meine Fahrkarte noch?',
    conv: [[0, 'Guten Tag, wie kann ich Ihnen helfen?', 'Hello, how can I help you?'],
      [1, 'Guten Tag. Ich möchte nach Berlin fahren. Mein Zug fährt um 14 Uhr.', 'Hello. I want to go to Berlin. My train leaves at 2 pm.'],
      [0, 'Der Zug um 14 Uhr fällt leider aus.', 'Unfortunately the 2 pm train is cancelled.'],
      [1, 'Oh nein! Wann fährt der nächste Zug?', 'Oh no! When does the next train leave?'],
      [0, 'Der nächste Zug fährt um 15 Uhr.', 'The next train leaves at 3 pm.'],
      [1, 'Fährt er direkt nach Berlin?', 'Does it go direct to Berlin?'],
      [0, 'Nein, Sie müssen in Halle umsteigen.', 'No, you have to change in Halle.'],
      [1, 'Okay. Von welchem Gleis fährt der Zug?', 'Okay. Which platform does the train leave from?'],
      [0, 'Von Gleis 9.', 'From platform 9.'],
      [1, 'Gilt meine Fahrkarte noch?', 'Is my ticket still valid?'],
      [0, 'Ja, Ihre Fahrkarte gilt auch für diesen Zug.', 'Yes, your ticket is also valid for this train.'],
      [1, 'Wann komme ich in Berlin an?', 'When do I arrive in Berlin?'],
      [0, 'Um 16.40 Uhr.', 'At 4:40 pm.'],
      [1, 'Also 15 Uhr, Gleis 9, umsteigen in Halle. Vielen Dank!', 'So 3 pm, platform 9, change in Halle. Thank you very much!'],
      [0, 'Gern geschehen. Gute Reise!', 'You\'re welcome. Have a good trip!']] },
  talk: {
    quick: [
      ['Wie kommen Sie zur Arbeit oder zum Kurs?', 'How do you get to work or to your course?', 'Ich fahre mit der Straßenbahn. Das dauert zwanzig Minuten.'],
      ['Wohin sind Sie zuletzt gefahren?', 'Where did you last travel to?', 'Ich bin im Sommer nach Hamburg gefahren. Ich habe dort Freunde besucht.'],
      ['Wann haben Sie Geburtstag?', 'When is your birthday?', 'Ich habe am zwölften Oktober Geburtstag.']],
    twist: { say: 'Achtung, eine Durchsage: Der Zug nach Dresden fällt heute leider aus.', en: 'Attention, an announcement: unfortunately the train to Dresden is cancelled today.', opts: [
      ['Oh nein! Wann fährt der nächste Zug nach Dresden?', true, 'You react and ask for the next connection.'],
      ['Entschuldigung, gilt meine Fahrkarte auch für den nächsten Zug?', true, 'You ask about your ticket.'],
      ['Super, dann trinke ich noch einen Kaffee.', false, 'The train is cancelled, not just late: you need a new plan.']] },
    talk: { who: 'a DB employee at the service point', start: 'a', nodes: {
      a: ['Guten Tag! Wohin möchten Sie fahren?', 'Hello! Where would you like to go?', 'Ich möchte nach Dresden fahren.',
        [[['nach', 'dresden', 'berlin', 'hamburg', 'münchen', 'leipzig', 'fahren'], 'Gern. Wann möchten Sie fahren?', 'Certainly. When would you like to go?', 'b']], 0],
      b: ['Wann möchten Sie fahren?', 'When would you like to go?', 'Heute, so schnell wie möglich.',
        [[['heute', 'jetzt', 'sofort', 'schnell', 'gleich'], 'Der nächste Zug fährt in zwanzig Minuten. Einfach oder hin und zurück?', 'The next train leaves in twenty minutes. Single or return?', 'c'],
         [['morgen', 'samstag', 'sonntag', 'montag', 'freitag', 'am'], 'Gut. Da gibt es jede Stunde einen Zug. Einfach oder hin und zurück?', 'Good. There\'s a train every hour. Single or return?', 'c']], 0],
      c: ['Einfach oder hin und zurück?', 'Single or return?', 'Hin und zurück, bitte.',
        [[['hin', 'zurück', 'beide'], 'Das kostet 48 Euro. Haben Sie eine BahnCard?', 'That\'s 48 euros. Do you have a BahnCard?', 'd'],
         [['einfach', 'nur hin'], 'Das kostet 24 Euro. Haben Sie eine BahnCard?', 'That\'s 24 euros. Do you have a BahnCard?', 'd']], 0],
      d: ['Haben Sie eine BahnCard?', 'Do you have a BahnCard?', 'Nein, leider nicht.',
        [[['ja'], 'Dann ist es billiger. Der Zug fährt von Gleis 12.', 'Then it\'s cheaper. The train leaves from platform 12.', 'z'],
         [['nein', 'leider', 'keine'], 'Kein Problem. Der Zug fährt von Gleis 12.', 'No problem. The train leaves from platform 12.', 'z']], 1],
      z: ['Gute Reise!', 'Have a good trip!'] } },
    chunks: [['Wann fährt der nächste Zug nach …?', 'When is the next train to …?', 'asking for a connection'], ['Muss ich umsteigen?', 'Do I have to change?', 'asking about changes'], ['Von welchem Gleis?', 'From which platform?', 'asking for the platform'], ['Einmal hin und zurück, bitte.', 'A return ticket, please.', 'buying a ticket'], ['Der Zug hat Verspätung.', 'The train is late.', 'explaining a delay'], ['Gilt meine Fahrkarte noch?', 'Is my ticket still valid?', 'asking about a ticket']]
  },
  task: ['write', 'I can tell someone that I will be late and why.', 'You are on the train to visit a friend. The train is 40 minutes late. Write your friend a message.', ['Say where you are and what happened', 'Give your new arrival time', 'Ask your friend something (pick you up? meet somewhere else?)'], 'Hallo Sara! Ich sitze im Zug nach Dresden. Leider hat der Zug vierzig Minuten Verspätung, weil es eine Baustelle gibt. Ich komme erst um 12 Uhr an. Kannst du mich trotzdem abholen? Oder treffen wir uns direkt im Café? Liebe Grüße, Lina'],
  episode: { title: 'Die Baustelle', text: 'Am Montag will Sam mit der Straßenbahn zur Arbeit fahren. Aber an der Haltestelle wartet niemand. Ein Mann sagt: „Wissen Sie es nicht? Die Straßenbahn fährt diese Woche nicht. Hier ist eine Baustelle."\nSam läuft zwanzig Minuten. Sie kommt zu spät zur Arbeit. Am Abend sagt Frau Becker: „Ach, Sie Arme! Ich bin heute mit dem Bus gefahren. Es hing doch ein Zettel im Treppenhaus." Sam hat den Zettel nicht gesehen. Er hängt neben der Tür, ganz unten: „Achtung! Vom 3. bis zum 9. Mai fährt die Straßenbahn nicht. Bitte nehmen Sie den Bus 74." Grüne Tinte.\nSam fragt sich: Woher weiß der Schreiber das so früh? Die Stadt hat es erst am Sonntag im Internet geschrieben.',
    gloss: { will: 'wants to', haltestelle: 'stop (bus/tram)', wartet: 'waits', niemand: 'nobody', wissen: 'know', baustelle: 'roadworks, building site', 'zu spät': 'too late', arme: 'poor thing', hing: 'hung (hängen)', gesehen: 'seen', unten: 'at the bottom', nehmen: 'take', 'fragt sich': 'wonders', woher: 'how, where from', schreiber: 'writer', früh: 'early', erst: 'only (as late as)', internet: 'internet' },
    qs: [['Why is nobody at the tram stop?', 'There are roadworks and the tram is not running|It is Sunday|There is a strike', 0], ['How did Frau Becker go to town?', 'By bus|By tram|On foot', 0], ['What is strange about the note?', 'It was there before the city announced the roadworks|It is in English|It has no date', 0]] },
  play: { who: 'Tim aus der WG', hint: 'Tim studies engineering and knows the city\'s building plans. He says the roadworks were discussed at a meeting of the residents\' association (Bürgerverein) two weeks ago. Only a few people from the neighbourhood go there – Tim saw Herr Yilmaz there, sitting at the back and taking notes.', clue: 'Der Zettel über die Baustelle hing schon da, bevor die Stadt es im Internet geschrieben hat.', q: 'Wie fährst du diese Woche zur Arbeit?', a: [['Ich nehme den Bus 74.', 'Der Bus ist voll, aber pünktlich. Neben dir sitzt Frau Becker und erzählt dir die ganze Fahrt von ihren Enkeln.'], ['Ich fahre mit dem Fahrrad.', 'Es regnet. Du kommst nass, aber pünktlich an. Am Abend liegt ein Zettel im Briefkasten: „Bei Regen: Bus 74!"']] },
  gloss: { kann: 'can (können)', ihnen: 'you (formal, to you)', dresden: 'Dresden (city)', fährt: 'goes, leaves (fahren)', kommen: 'arrive (ankommen)', kostet: 'costs (kosten)', bahncard: 'BahnCard (DB discount card)', karte: 'card', hoch: 'up', zwanzig: 'twenty', minuten: 'minutes', kaffee: 'coffee', zugehört: 'listened (zuhören)', 'gut, dass': 'good thing that' },
  dictation: [['Wann fährt der nächste Zug nach Berlin?', 'When is the next train to Berlin?'], ['Der Zug hat zwanzig Minuten Verspätung.', 'The train is twenty minutes late.'], ['Ich bin mit dem Bus zur Arbeit gefahren.', 'I went to work by bus.'], ['Mein Termin ist am dritten Mai.', 'My appointment is on the third of May.']]
});

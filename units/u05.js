/* Unit 5 · Mein Alltag (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u5', level: 'A1', title: 'Mein Alltag', en: 'My everyday life', boss: '⏰',
  goal: 'Describe your day and your weekend, say what you did, and talk about what you like doing.',
  culture: "Many Germans start work early: 7 or 8 o'clock is normal, and Feierabend (the end of the working day) is sacred. On Monday colleagues ask \"Wie war dein Wochenende?\" and expect a short answer with one or two things you did. Sunday is a quiet day (Ruhetag): no drilling, no mowing the lawn, and most shops are closed. Clubs (Vereine) are the classic way to meet people: there is one for almost every hobby.",
  dialogue: { id: 'wochenende', title: 'On Monday morning', who: ['Jonas', 'Amira'], lines: [
    [0, 'Guten Morgen, Amira! Wie war dein Wochenende?'],
    [1, 'Hallo Jonas! Es war schön, aber ich habe nicht viel geschlafen.'],
    [0, 'Warum? Was hast du gemacht?'],
    [1, 'Am Samstag habe ich meine Freundin Lina getroffen. Wir haben in der Stadt gefrühstückt.'],
    [0, 'Toll! Und danach?'],
    [1, 'Danach haben wir einen Film im Kino gesehen. Und am Abend haben wir zusammen gekocht.'],
    [0, 'Und am Sonntag? Hast du dich ausgeruht?'],
    [1, 'Nein, am Sonntag habe ich die ganze Wohnung geputzt. Und dann habe ich Deutsch gelernt.'],
    [0, 'Du bist fleißig! Ich habe am Sonntag nur gelesen und Musik gehört.'],
    [1, 'Das klingt gut. Was machst du denn gern in deiner Freizeit?'],
    [0, 'Ich spiele gern Fußball, aber noch lieber fahre ich Fahrrad. Und du?'],
    [1, 'Ich koche gern, aber am liebsten tanze ich.'],
    [0, 'Wirklich? Am Freitag gibt es einen Tanzabend im Kulturzentrum. Kommst du mit?'],
    [1, 'Gern! Wann fängt er an?'],
    [0, 'Um acht Uhr. Wir treffen uns vor dem Eingang.'],
    [1, 'Super, ich freue mich!']],
    qs: [["What did Amira do with Lina on Saturday morning?", "They had breakfast in town|They cleaned the flat|They played football", 0],
      ["What did Amira do on Sunday?", "She cleaned the flat and learned German|She slept all day|She went to the cinema", 0],
      ["What does Jonas like doing most?", "Cycling|Playing football|Cooking", 0],
      ["When does the dance evening start?", "At eight|At six|At ten", 0]] },
  text: { id: 'alltag', title: 'Mein Alltag im Schichtdienst', text: `Ich heiße Daniel und ich bin Krankenpfleger. Mein Alltag ist nicht immer gleich, denn ich arbeite im Schichtdienst. In der Frühschicht stehe ich um fünf Uhr auf. Ich dusche schnell, ziehe mich an und trinke einen Kaffee. Um sechs Uhr beginnt meine Arbeit im Krankenhaus.
Die Arbeit ist anstrengend, aber sie macht mir Spaß. Um 14 Uhr habe ich Feierabend. Dann kaufe ich ein, koche etwas und ruhe mich ein bisschen aus. Abends treffe ich manchmal Freunde oder ich sehe fern.
Letzte Woche hatte ich Spätschicht. Da habe ich lange geschlafen und vormittags Sport gemacht. Am Wochenende habe ich frei. Am Samstag habe ich mit meiner Tochter im Park Fußball gespielt. Am Sonntag haben wir meine Schwiegereltern besucht. Meine Schwiegermutter hat einen Kuchen gebacken.
Was mache ich am liebsten in meiner Freizeit? Ich lese gern Krimis, aber noch lieber bin ich draußen in der Natur. Nach einer langen Woche ist ein Spaziergang am See für mich perfekt.`,
    easy: `Ich heiße Daniel. Ich bin Krankenpfleger. Ich arbeite im Schichtdienst. In der Frühschicht stehe ich um fünf Uhr auf. Ich dusche und trinke einen Kaffee. Um sechs Uhr beginnt meine Arbeit.
Die Arbeit ist anstrengend, aber sie macht mir Spaß. Um 14 Uhr habe ich Feierabend. Dann kaufe ich ein und koche. Abends sehe ich oft fern.
Am Wochenende habe ich frei. Am Samstag habe ich mit meiner Tochter Fußball gespielt. Am Sonntag haben wir meine Schwiegereltern besucht.
Ich lese gern, aber am liebsten bin ich draußen. Ein Spaziergang am See ist für mich perfekt.`,
    gloss: 'denn:because;frühschicht:early shift;fünf:five;schnell:quickly;trinke:drink;kaffee:coffee;beginnt:starts (beginnen);mir:(to) me;kaufe … ein:go shopping (einkaufen);etwas:something;ein bisschen:a little;abends:in the evening;freunde:friends;hatte:had (haben);spätschicht:late shift;lange:for a long time;vormittags:in the morning;sport:sport, exercise;frei:free, off;tochter:daughter;park:park;fußball:football;schwiegereltern:parents-in-law;schwiegermutter:mother-in-law;kuchen:cake;krimis:crime novels;natur:nature;nach:after;langen:long;see:lake;perfekt:perfect',
    qs: [["What is Daniel's job?", "Nurse|Teacher|Cook", 0], ["When does he get up for the early shift?", "At five|At six|At seven", 0],
      ["What did he do with his daughter on Saturday?", "Played football in the park|Baked a cake|Went for a walk by the lake", 0],
      ["What does he like doing most?", "Being outside in nature|Reading crime novels|Watching TV", 0]] },
  words: `das Wochenende|weekend|Wie war dein [Wochenende]?|How was your weekend?
schlafen|to sleep|Es war schön, aber ich habe nicht viel [geschlafen].|It was nice, but I didn't sleep much.
treffen|to meet|Am Samstag habe ich meine Freundin Lina [getroffen].|On Saturday I met my friend Lina.
frühstücken|to have breakfast|Wir haben in der Stadt [gefrühstückt].|We had breakfast in town.
das Kino|cinema|Danach haben wir einen Film im [Kino] gesehen.|After that we saw a film at the cinema.
kochen|to cook|Und am Abend haben wir zusammen [gekocht].|And in the evening we cooked together.
sich ausruhen|to rest|Hast du dich [ausgeruht]?|Did you rest?
putzen|to clean|Nein, am Sonntag habe ich die ganze Wohnung [geputzt].|No, on Sunday I cleaned the whole flat.
ganz|whole, entire|Nein, am Sonntag habe ich die [ganze] Wohnung geputzt.|No, on Sunday I cleaned the whole flat.
fleißig|hard-working|Du bist [fleißig]!|You're hard-working!
lesen|to read|Ich habe am Sonntag nur [gelesen] und Musik gehört.|On Sunday I just read and listened to music.
hören|to listen to, hear|Ich habe am Sonntag nur gelesen und Musik [gehört].|On Sunday I just read and listened to music.
die Freizeit|free time|Was machst du denn gern in deiner [Freizeit]?|What do you like doing in your free time?
lieber|rather, preferably|Ich spiele gern Fußball, aber noch [lieber] fahre ich Fahrrad.|I like playing football, but I like cycling even more.
Fahrrad fahren|to cycle|Ich spiele gern Fußball, aber noch lieber [fahre] ich [Fahrrad].|I like playing football, but I like cycling even more.
am liebsten|most of all|Ich koche gern, aber [am liebsten] tanze ich.|I like cooking, but most of all I like dancing.
tanzen|to dance|Ich koche gern, aber am liebsten [tanze] ich.|I like cooking, but most of all I like dancing.
mitkommen|to come along|[Kommst] du [mit]?|Are you coming along?
anfangen|to start|Wann [fängt] er [an]?|When does it start?
sich treffen|to meet (each other)|Wir [treffen uns] vor dem Eingang.|We'll meet in front of the entrance.
der Eingang|entrance|Wir treffen uns vor dem [Eingang].|We'll meet in front of the entrance.
sich freuen|to be happy, to look forward to it|Super, ich [freue mich]!|Great, I'm looking forward to it!
der Alltag|everyday life, daily routine|Mein [Alltag] ist nicht immer gleich, denn ich arbeite im Schichtdienst.|My daily routine isn't always the same, because I work shifts.
gleich|the same|Mein Alltag ist nicht immer [gleich], denn ich arbeite im Schichtdienst.|My daily routine isn't always the same, because I work shifts.
der Schichtdienst|shift work|Mein Alltag ist nicht immer gleich, denn ich arbeite im [Schichtdienst].|My daily routine isn't always the same, because I work shifts.
aufstehen|to get up|In der Frühschicht [stehe] ich um fünf Uhr [auf].|On the early shift I get up at five.
duschen|to (have a) shower|Ich [dusche] schnell, ziehe mich an und trinke einen Kaffee.|I have a quick shower, get dressed and drink a coffee.
sich anziehen|to get dressed|Ich dusche schnell, [ziehe mich an] und trinke einen Kaffee.|I have a quick shower, get dressed and drink a coffee.
anstrengend|tiring, hard|Die Arbeit ist [anstrengend], aber sie macht mir Spaß.|The work is tiring, but I enjoy it.
Spaß machen|to be fun|Die Arbeit ist anstrengend, aber sie [macht] mir [Spaß].|The work is tiring, but I enjoy it.
der Feierabend|end of the working day|Um 14 Uhr habe ich [Feierabend].|At 2 pm I finish work.
fernsehen|to watch TV|Abends treffe ich manchmal Freunde oder ich [sehe fern].|In the evening I sometimes meet friends or watch TV.
besuchen|to visit|Am Sonntag haben wir meine Schwiegereltern [besucht].|On Sunday we visited my parents-in-law.
backen|to bake|Meine Schwiegermutter hat einen Kuchen [gebacken].|My mother-in-law baked a cake.
draußen|outside|Ich lese gern Krimis, aber noch lieber bin ich [draußen] in der Natur.|I like reading crime novels, but I'd rather be outside in nature.
der Spaziergang|walk|Nach einer langen Woche ist ein [Spaziergang] am See für mich perfekt.|After a long week a walk by the lake is perfect for me.`,
  grammar: [
    { id: 'perfekt', short: 'Perfect tense', ecat: 'Verb forms', title: 'Ich habe gekocht: the perfect tense with haben', goal: 'Say what you did: haben + past participle.',
      target: 'habe hast hat haben habt gemacht gekocht geputzt gelernt gehört gespielt gekauft gearbeitet geschlafen gesehen gelesen getroffen gegessen getrunken gebacken besucht gefrühstückt ferngesehen eingekauft',
      wo: [['Two parts', 'Ich:s habe:v am_Samstag:t Lina:o getroffen.:ve'], ['Starting with time', 'Am_Samstag:t habe:v ich:s Lina:o getroffen.:ve'], 'haben is in position 2, the participle goes to the very end.'],
      body: `<h3>1 · Two parts</h3>
<p>For the past, spoken German mostly uses the <b>Perfekt</b>: <b>haben</b> in position 2 + the <b>participle</b> at the end: <i>Ich <b>habe</b> am Samstag Lina <b>getroffen</b>.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>haben</th><th>… participle</th></tr>
<tr><td>ich</td><td>habe</td><td>gekocht</td></tr><tr><td>du</td><td>hast</td><td>gekocht</td></tr><tr><td>er / sie / es</td><td>hat</td><td>gekocht</td></tr>
<tr><td>wir</td><td>haben</td><td>gekocht</td></tr><tr><td>ihr</td><td>habt</td><td>gekocht</td></tr><tr><td>sie / Sie</td><td>haben</td><td>gekocht</td></tr></table>
<h3>2 · Regular verbs: ge- … -t</h3>
<p><span class="gs">mach</span>en → <b>ge</b>mach<b>t</b>, kochen → gekocht, kaufen → gekauft, lernen → gelernt. Stem on -t or -d: an extra e: arbeiten → gearbeit<b>et</b>.</p>
<h3>3 · Irregular verbs: ge- … -en</h3>
<p>Learn these with the verb: schlafen → ge<b>schlafen</b>, sehen → gesehen, lesen → gelesen, essen → ge<b>gessen</b>, treffen → get<b>ro</b>ffen, trinken → getr<b>u</b>nken, backen → gebacken.</p>
<h3>4 · No ge-</h3>
<p>Verbs on <b>-ieren</b> and verbs starting with <b>be-, ver-, er-</b>: telefonieren → telefoniert, besuchen → besucht, verkaufen → verkauft, erzählen → erzählt.</p>
<h3>5 · Separable verbs: ge- in the middle</h3>
<p>ein<b>ge</b>kauft, fern<b>ge</b>sehen, an<b>ge</b>rufen, auf<b>ge</b>räumt.</p>`,
      ex: [
        ['f', 'Am Samstag habe ich Lina ___. (treffen)', 'getroffen', 'treffen is irregular: getroffen.'],
        ['f', 'Wir haben zusammen ___. (kochen)', 'gekocht', 'Regular: ge- + koch + -t.'],
        ['f', 'Ich ___ die ganze Wohnung geputzt. (haben)', 'habe', 'ich habe.'],
        ['f', '___ du gut geschlafen? (haben)', 'Hast', 'du hast; in a question it comes first.'],
        ['f', 'Er hat gestern lange ___. (arbeiten)', 'gearbeitet', 'Stem ends in -t: ge-arbeit-et.'],
        ['f', 'Sie hat einen Kuchen ___. (backen)', 'gebacken', 'backen → gebacken.'],
        ['f', 'Wir haben meine Eltern ___. (besuchen)', 'besucht', 'be- verbs have no ge-: besucht.'],
        ['f', 'Ich habe am Abend ___. (fernsehen)', 'ferngesehen', 'Separable: fern-ge-sehen.'],
        ['m', 'Which participle is right? Ich habe ein Buch …', 'gelest|gelesen|lesen', 1, 'lesen → gelesen (irregular).'],
        ['m', 'Which sentence is right?', 'Ich habe gestern Pizza gegessen.|Ich habe gegessen gestern Pizza.|Ich gegessen habe gestern Pizza.', 0, 'haben in position 2, participle at the end.'],
        ['o', 'habe|ich|Musik|gehört|am Sonntag', 'Ich habe am Sonntag Musik gehört||Am Sonntag habe ich Musik gehört', 'haben second, participle last.'],
        ['t', 'I cleaned the flat.', 'Ich habe die Wohnung geputzt', 'haben + geputzt.']],
      extra: [
        ['f', 'Du hast viel ___. (lernen)', 'gelernt', 'Regular: gelernt.'],
        ['f', 'Was hast du am Wochenende ___? (machen)', 'gemacht', 'machen → gemacht.'],
        ['f', 'Wir ___ einen Film gesehen. (haben)', 'haben', 'wir haben.'],
        ['f', 'Ihr ___ Fußball gespielt. (haben)', 'habt', 'ihr habt.'],
        ['f', 'Ich habe einen Kaffee ___. (trinken)', 'getrunken', 'trinken → getrunken.'],
        ['f', 'Er hat mit seiner Mutter ___. (telefonieren)', 'telefoniert', '-ieren verbs: no ge-.'],
        ['f', 'Wir haben im Supermarkt ___. (einkaufen)', 'eingekauft', 'Separable: ein-ge-kauft.'],
        ['f', 'Hast du schon ___? (frühstücken)', 'gefrühstückt', 'Regular: ge-frühstück-t.'],
        ['f', 'Sie hat mir eine Geschichte ___. (erzählen)', 'erzählt', 'er- verbs: no ge-.'],
        ['f', 'Ich habe meinen Schlüssel nicht ___. (finden)', 'gefunden', 'finden → gefunden.'],
        ['m', 'Which participle is right? Er hat mich …', 'angerufen|geanrufen|anrufen', 0, 'Separable: an-ge-rufen.'],
        ['m', 'Which participle is right? Wir haben das Auto …', 'geverkauft|verkauft|verkaufen', 1, 'ver- verbs: no ge-.'],
        ['o', 'hast|du|gestern|was|gemacht', 'Was hast du gestern gemacht', 'Question word, haben, subject … participle at the end.'],
        ['o', 'Lina|getroffen|habe|im Kino|ich', 'Ich habe Lina im Kino getroffen||Im Kino habe ich Lina getroffen', 'haben second, participle last.'],
        ['t', 'Did you sleep well? (informal)', 'Hast du gut geschlafen', 'Question: Hast du … geschlafen?'],
        ['t', 'We visited my grandmother.', 'Wir haben meine Oma besucht|Wir haben meine Großmutter besucht', 'besuchen → besucht.']],
      trans: [['I met Lina.', 'Ich habe Lina getroffen'], ['We cooked together.', 'Wir haben zusammen gekocht'], ['What did you do? (informal)', 'Was hast du gemacht'],
        ['She baked a cake.', 'Sie hat einen Kuchen gebacken'], ['I watched TV yesterday.', 'Ich habe gestern ferngesehen|Gestern habe ich ferngesehen'], ['He worked a lot.', 'Er hat viel gearbeitet']] },
    { id: 'reflexiv', short: 'Reflexive verbs', ecat: 'Pronouns', title: 'Ich freue mich: reflexive verbs', goal: 'Use verbs like sich freuen, sich treffen and sich ausruhen with the right pronoun.',
      target: 'mich dich sich uns euch',
      wo: [['Statement', 'Ich:s freue:v mich:o auf_Freitag.:p'], ['Question', 'Treffen:v wir:s uns:o um_acht?:t'], 'The reflexive pronoun comes right after the verb (or after the subject in a question).'],
      body: `<h3>1 · Verbs with a "self" pronoun</h3>
<p>Some German verbs always need a pronoun that points back to the subject: <i>Ich freue <b>mich</b>. Wir treffen <b>uns</b>.</i> In the dictionary they have <b>sich</b>: sich freuen, sich treffen.</p>
<table class="conj"><tr><th>Pronoun</th><th>sich freuen</th><th>pronoun</th></tr>
<tr><td>ich</td><td>freue mich</td><td>mich</td></tr><tr><td>du</td><td>freust dich</td><td>dich</td></tr><tr><td>er / sie / es</td><td>freut sich</td><td>sich</td></tr>
<tr><td>wir</td><td>freuen uns</td><td>uns</td></tr><tr><td>ihr</td><td>freut euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>freuen sich</td><td>sich</td></tr></table>
<h3>2 · Useful verbs</h3>
<ul><li><b>sich freuen</b> (auf) – to be happy, to look forward to: <i>Ich freue mich auf das Wochenende.</i></li>
<li><b>sich treffen</b> – to meet: <i>Wir treffen uns um acht.</i></li>
<li><b>sich ausruhen</b> – to rest; <b>sich anziehen</b> – to get dressed (separable: <i>Ich ziehe mich an.</i>)</li>
<li><b>sich beeilen</b> – to hurry; <b>sich interessieren für</b> – to be interested in.</li></ul>
<h3>3 · Where does it go?</h3>
<p>Right after the verb: <i>Ich ruhe <b>mich</b> aus.</i> In a question, after the subject: <i>Freust du <b>dich</b>?</i> In the Perfekt: <i>Hast du <b>dich</b> ausgeruht?</i></p>`,
      ex: [
        ['f', 'Ich freue ___ auf Freitag.', 'mich', 'ich → mich.'],
        ['f', 'Wir treffen ___ vor dem Eingang.', 'uns', 'wir → uns.'],
        ['f', 'Hast du ___ ausgeruht?', 'dich', 'du → dich.'],
        ['f', 'Er zieht ___ schnell an.', 'sich', 'er → sich.'],
        ['f', 'Freut ihr ___ auf den Urlaub?', 'euch', 'ihr → euch.'],
        ['f', 'Sie (they) treffen ___ jeden Montag.', 'sich', 'sie (they) → sich.'],
        ['f', 'Ich ___ mich für Musik. (interessieren)', 'interessiere', 'ich interessiere mich.'],
        ['f', '___ dich! Der Bus kommt. (beeilen)', 'Beeil|Beeile', 'du-imperative: Beeil dich!'],
        ['m', 'Which sentence is right?', 'Ich ziehe mich an.|Ich ziehe an mich.|Ich mich ziehe an.', 0, 'The pronoun comes right after the verb; an goes to the end.'],
        ['m', 'Wir treffen … um acht.', 'uns|euch|sich', 0, 'wir → uns.'],
        ['o', 'freue|mich|ich|auf das Wochenende', 'Ich freue mich auf das Wochenende', 'Subject, verb, pronoun, rest.'],
        ['t', 'We are meeting at eight.', 'Wir treffen uns um acht|Wir treffen uns um acht Uhr', 'sich treffen → wir treffen uns.']],
      extra: [
        ['f', 'Du freust ___ sehr.', 'dich', 'du → dich.'],
        ['f', 'Frau Becker ruht ___ am Nachmittag aus.', 'sich', 'she → sich.'],
        ['f', 'Ich ___ mich jeden Morgen an. (anziehen)', 'ziehe', 'ich ziehe mich an.'],
        ['f', 'Wir ___ uns am Wochenende aus. (ausruhen)', 'ruhen', 'wir ruhen uns aus.'],
        ['f', 'Treffen wir ___ morgen?', 'uns', 'wir → uns.'],
        ['f', 'Interessieren Sie ___ für Fußball?', 'sich', 'Sie → sich.'],
        ['f', 'Ihr müsst ___ beeilen!', 'euch', 'ihr → euch.'],
        ['m', 'Which sentence is right?', 'Freust du dich?|Freust dich du?|Du dich freust?', 0, 'Question: verb, subject, pronoun.'],
        ['m', 'Sie (formal) … auf Ihren Urlaub.', 'freuen sich|freuen Sie|freut sich', 0, 'Sie freuen sich.'],
        ['m', 'Er … für Kunst.', 'interessiert sich|interessiert ihn|interessiere mich', 0, 'er interessiert sich.'],
        ['o', 'uns|wir|vor dem Kino|treffen', 'Wir treffen uns vor dem Kino||Vor dem Kino treffen wir uns', 'Verb second, pronoun right after.'],
        ['o', 'hast|ausgeruht|dich|du', 'Hast du dich ausgeruht', 'Perfekt question: Hast du dich … ausgeruht?'],
        ['t', 'Hurry up! (informal)', 'Beeil dich|Beeile dich', 'du-imperative + dich.'],
        ['t', 'I am interested in music.', 'Ich interessiere mich für Musik', 'sich interessieren für.']],
      trans: [['I am looking forward to the weekend.', 'Ich freue mich auf das Wochenende|Ich freue mich aufs Wochenende'], ['We meet in front of the cinema.', 'Wir treffen uns vor dem Kino'],
        ['Did you rest? (informal)', 'Hast du dich ausgeruht'], ['He gets dressed quickly.', 'Er zieht sich schnell an'], ['Hurry up! (informal)', 'Beeil dich|Beeile dich'], ['Are you interested in football? (formal)', 'Interessieren Sie sich für Fußball']] },
    { id: 'lieber', short: 'gern – lieber – am liebsten', ecat: 'Word order', title: 'gern, lieber, am liebsten', goal: 'Say what you like doing, what you prefer and what you like most.',
      target: 'gern gerne lieber liebsten',
      wo: [['gern after the verb', 'Ich:s koche:v gern.:n'], ['lieber … als', 'Ich:s trinke:v lieber:n Tee:o als_Kaffee.:p'], ['am liebsten first', 'Am_liebsten:n tanze:v ich.:s'], 'gern, lieber and am liebsten stand right after the verb – or am liebsten goes to position 1.'],
      body: `<h3>1 · gern = like doing</h3>
<p>Verb + <b>gern</b>: <i>Ich koche <b>gern</b>.</i> = I like cooking. Not: <i>nicht gern</i> = don't like: <i>Ich putze nicht gern.</i></p>
<h3>2 · lieber = prefer</h3>
<p><i>Ich spiele gern Fußball, aber ich fahre <b>lieber</b> Fahrrad.</i> With a comparison: <i>Ich trinke lieber Tee <b>als</b> Kaffee.</i></p>
<h3>3 · am liebsten = like most</h3>
<p><i>Am liebsten tanze ich.</i> / <i>Ich tanze am liebsten.</i></p>
<table><tr><th></th><th>like</th><th>prefer</th><th>like most</th></tr><tr><td>with a verb</td><td>gern</td><td>lieber</td><td>am liebsten</td></tr></table>
<h3>4 · gern or mögen?</h3>
<p><b>gern</b> goes with a verb (doing something). <b>mögen</b> goes with a noun: <i>Ich mag Krimis.</i> But: <i>Ich lese gern Krimis.</i></p>`,
      ex: [
        ['f', 'Ich koche ___. (like)', 'gern|gerne', 'verb + gern.'],
        ['f', 'Ich spiele gern Fußball, aber ich fahre ___ Fahrrad. (prefer)', 'lieber', 'prefer = lieber.'],
        ['f', 'Am ___ tanze ich.', 'liebsten', 'am liebsten = like most.'],
        ['f', 'Ich trinke lieber Tee ___ Kaffee.', 'als', 'lieber … als.'],
        ['f', 'Ich putze ___ gern.', 'nicht', 'nicht gern = don\'t like.'],
        ['m', 'I like reading.', 'Ich lese gern.|Ich gern lese.|Ich mag lesen gern.', 0, 'verb + gern.'],
        ['m', 'I like crime novels. (noun)', 'Ich mag Krimis.|Ich gern Krimis.|Ich lieber Krimis.', 0, 'With a noun: mögen.'],
        ['m', 'What do you like doing most?', 'Was machst du am liebsten?|Was machst du lieber?|Was magst du gern?', 0, 'most = am liebsten.'],
        ['o', 'gern|ich|Musik|höre', 'Ich höre gern Musik', 'gern right after the verb.'],
        ['o', 'liebsten|am|ich|schlafe|am Sonntag', 'Am Sonntag schlafe ich am liebsten||Am liebsten schlafe ich am Sonntag', 'Verb in position 2.'],
        ['t', 'I like dancing.', 'Ich tanze gern|Ich tanze gerne', 'verb + gern.'],
        ['t', 'I prefer tea.', 'Ich trinke lieber Tee', 'lieber.']],
      extra: [
        ['f', 'Was machst du ___ in deiner Freizeit? (like)', 'gern|gerne', 'Was machst du gern?'],
        ['f', 'Er schwimmt gern, aber er läuft ___. (prefer)', 'lieber', 'prefer = lieber.'],
        ['f', 'Wir fahren ___ Bus als Auto.', 'lieber', 'lieber … als.'],
        ['f', '___ liebsten lese ich Krimis.', 'Am', 'Am liebsten.'],
        ['f', 'Sie arbeitet nicht ___ am Wochenende.', 'gern|gerne', 'nicht gern.'],
        ['m', 'Ich … Kaffee. (I like coffee: noun)', 'mag|gern|lieber', 0, 'With a noun: mögen → ich mag.'],
        ['m', 'Ich koche gern, aber ich esse … im Restaurant.', 'lieber|am liebsten|gern', 0, 'A comparison of two things: lieber.'],
        ['m', 'Which sentence is right?', 'Ich gehe gern spazieren.|Ich gern gehe spazieren.|Gern ich gehe spazieren.', 0, 'gern after the verb.'],
        ['o', 'lieber|Tee|ich|trinke|als Kaffee', 'Ich trinke lieber Tee als Kaffee', 'lieber after the verb, als + the other thing.'],
        ['o', 'gern|du|kochst', 'Kochst du gern', 'Yes/no question: verb first.'],
        ['t', 'I don\'t like cleaning.', 'Ich putze nicht gern|Ich putze nicht gerne', 'nicht gern.'],
        ['t', 'Most of all I like sleeping.', 'Am liebsten schlafe ich|Ich schlafe am liebsten', 'am liebsten.'],
        ['t', 'Do you like cooking? (informal)', 'Kochst du gern|Kochst du gerne', 'Kochst du gern?']],
      trans: [['I like cooking.', 'Ich koche gern|Ich koche gerne'], ['I prefer cycling.', 'Ich fahre lieber Fahrrad'], ['Most of all I like dancing.', 'Am liebsten tanze ich|Ich tanze am liebsten'],
        ['I prefer tea to coffee.', 'Ich trinke lieber Tee als Kaffee'], ['I don\'t like working at the weekend.', 'Ich arbeite nicht gern am Wochenende|Am Wochenende arbeite ich nicht gern'], ['What do you like doing in your free time? (informal)', 'Was machst du gern in deiner Freizeit']] }
  ],
  roleplay: { title: 'Small talk about the weekend', role: 'You are Jonas, 31, a friendly colleague of the learner in Leipzig. It is Monday morning. Ask what the learner did at the weekend and what they like doing in their free time; tell them about your own weekend (you went cycling and watched football). Invite them to a dance evening on Friday. Use du and the Perfekt.', start: 'Guten Morgen! Na, wie war dein Wochenende?' },
  writing: { title: 'My weekend', prompt: 'Schreiben Sie einer Freundin eine Nachricht (5–6 Sätze): Was haben Sie am Wochenende gemacht? Was hat Ihnen Spaß gemacht? Was machen Sie am nächsten Wochenende?',
    model: 'Hallo Lina,\nwie geht es dir? Mein Wochenende war toll! Am Samstag habe ich lange geschlafen und dann einen Kuchen gebacken. Am Abend habe ich Freunde getroffen und wir haben zusammen gekocht. Am Sonntag habe ich die Wohnung geputzt. Am nächsten Wochenende möchte ich tanzen gehen. Kommst du mit?\nLiebe Grüße\nAmira',
    rubric: [['I said at least three things I did (Perfekt).', 'haben in position 2, the participle at the end.', 'I used am Samstag / am Sonntag.', 'I said what I want to do next weekend.', 'Informal: Hallo …, du, Liebe Grüße.'], 'Use gern or am liebsten once.'] },
  transfer: { title: 'Monday small talk at work', who: 'Jonas, a colleague',
    sit: 'It is Monday morning at work. Your colleague Jonas asks about your weekend over coffee.',
    goals: ['Say two things you did at the weekend', 'Say what you like doing in your free time', 'React to an invitation and agree on a time'],
    open: 'Na, wie war dein Wochenende? Was hast du gemacht?',
    twist: 'Wir gehen am Mittwoch nach der Arbeit klettern. Hast du Lust?',
    m1: 'Es war schön! Am Samstag habe ich Freunde getroffen und am Sonntag habe ich lange geschlafen.',
    m2: 'Klettern? Das habe ich noch nie gemacht, aber ich komme gern mit. Wann treffen wir uns?',
    conv: [[0, 'Na, wie war dein Wochenende?', 'So, how was your weekend?'],
      [1, 'Es war schön, danke! Und deins?', 'It was nice, thanks! And yours?'],
      [0, 'Auch gut. Was hast du denn gemacht?', 'Good too. What did you do?'],
      [1, 'Am Samstag habe ich Freunde getroffen. Wir haben zusammen gekocht.', 'On Saturday I met friends. We cooked together.'],
      [0, 'Lecker! Und am Sonntag?', 'Yummy! And on Sunday?'],
      [1, 'Am Sonntag habe ich lange geschlafen und dann einen Spaziergang gemacht.', 'On Sunday I slept for a long time and then went for a walk.'],
      [0, 'Das klingt entspannt. Ich habe am Sonntag gearbeitet.', 'That sounds relaxed. I worked on Sunday.'],
      [1, 'Oh nein! Was machst du denn gern in deiner Freizeit?', 'Oh no! What do you like doing in your free time?'],
      [0, 'Ich klettere gern. Und du?', 'I like climbing. And you?'],
      [1, 'Ich koche gern, aber am liebsten fahre ich Fahrrad.', 'I like cooking, but most of all I like cycling.'],
      [0, 'Wir gehen am Mittwoch nach der Arbeit klettern. Hast du Lust?', 'We\'re going climbing on Wednesday after work. Do you fancy it?'],
      [1, 'Klettern? Das habe ich noch nie gemacht, aber ich komme gern mit.', 'Climbing? I\'ve never done that, but I\'d like to come.'],
      [0, 'Super! Wir fahren um halb sechs los.', 'Great! We\'ll leave at half past five.'],
      [1, 'Halb sechs passt. Wo treffen wir uns?', 'Half past five suits me. Where shall we meet?'],
      [0, 'Vor dem Eingang. Ich freue mich!', 'In front of the entrance. I\'m looking forward to it!']] },
  talk: {
    quick: [
      ['Was haben Sie gestern Abend gemacht?', 'What did you do yesterday evening?', 'Gestern Abend habe ich gekocht und dann ferngesehen.'],
      ['Wann stehen Sie normalerweise auf?', 'When do you usually get up?', 'Ich stehe normalerweise um halb sieben auf.'],
      ['Was machen Sie am liebsten am Wochenende?', 'What do you like doing most at the weekend?', 'Am liebsten schlafe ich lange und treffe dann Freunde.']],
    twist: { say: 'Ach, übrigens: Der Tanzabend ist nicht am Freitag, sondern schon morgen!', en: 'Oh, by the way: the dance evening isn\'t on Friday, it\'s tomorrow already!', opts: [
      ['Morgen? Kein Problem, ich komme trotzdem.', true, 'You react to the change and still come.'],
      ['Schade, morgen habe ich Spätschicht. Vielleicht nächstes Mal!', true, 'You say no politely and give a reason.'],
      ['Super, dann bis Freitag!', false, 'Friday is no longer the day: react to the change.']] },
    talk: { who: 'Jonas, your colleague', start: 'a', nodes: {
      a: ['Guten Morgen! Wie war dein Wochenende?', 'Good morning! How was your weekend?', 'Es war schön. Ich habe Freunde getroffen.',
        [[['schön', 'gut', 'toll', 'super', 'prima'], 'Schön! Was hast du denn gemacht?', 'Nice! What did you do?', 'b'],
         [['schlecht', 'nicht gut', 'langweilig', 'krank', 'anstrengend'], 'Oh, schade. Was ist passiert?', 'Oh, what a pity. What happened?', 'b']], 0],
      b: ['Und was hast du gemacht?', 'And what did you do?', 'Ich habe gekocht und einen Film gesehen.',
        [[['gekocht', 'gegessen', 'gebacken', 'restaurant'], 'Lecker! Kochst du gern?', 'Yummy! Do you like cooking?', 'c'],
         [['gesehen', 'film', 'kino', 'ferngesehen', 'gelesen'], 'Ah, schön entspannt! Was machst du sonst gern?', 'Ah, nice and relaxed! What else do you like doing?', 'c'],
         [['geputzt', 'gearbeitet', 'gelernt', 'aufgeräumt'], 'Du bist fleißig! Und was machst du gern in deiner Freizeit?', 'You\'re hard-working! And what do you like doing in your free time?', 'c']], 1],
      c: ['Was machst du am liebsten?', 'What do you like doing most?', 'Am liebsten tanze ich.',
        [[['tanze', 'tanzen', 'musik'], 'Wirklich? Am Freitag gibt es einen Tanzabend. Kommst du mit?', 'Really? There\'s a dance evening on Friday. Are you coming?', 'd'],
         [[], 'Cool! Am Freitag gehen wir tanzen. Kommst du mit?', 'Cool! On Friday we\'re going dancing. Are you coming?', 'd']], 1],
      d: ['Hast du am Freitag Zeit?', 'Are you free on Friday?', 'Ja, gern! Wann treffen wir uns?',
        [[['nein', 'leider', 'keine zeit', 'kann nicht', 'arbeite'], 'Schade! Vielleicht nächstes Mal.', 'What a pity! Maybe next time.', 'z'],
         [['ja', 'gern', 'super', 'wann', 'treffen'], 'Super! Wir treffen uns um acht vor dem Eingang.', 'Great! We\'ll meet at eight in front of the entrance.', 'z']], 1],
      z: ['Bis dann! Ich freue mich.', 'See you then! I\'m looking forward to it.'] } },
    chunks: [['Wie war dein Wochenende?', 'How was your weekend?', 'starting small talk'], ['Es war schön, danke. Und deins?', 'It was nice, thanks. And yours?', 'answering and asking back'], ['Am Samstag habe ich …', 'On Saturday I …', 'telling what you did'], ['Das klingt gut!', 'That sounds good!', 'reacting'], ['Hast du Lust?', 'Do you fancy it?', 'inviting'], ['Wann treffen wir uns?', 'When shall we meet?', 'arranging a time']]
  },
  task: ['speak', 'I can talk about my weekend.', 'A friend has sent you a voice message: "Na, was hast du am Wochenende gemacht?" Answer with a voice message.', ['Say two or three things you did (Perfekt)', 'Say what you liked most', 'Ask your friend about their weekend or suggest meeting'], 'Hallo Lina! Mein Wochenende war schön. Am Samstag habe ich lange geschlafen und dann habe ich mit Jonas gefrühstückt. Am Abend haben wir einen Film gesehen. Am Sonntag habe ich gekocht. Am besten war das Frühstück! Und du? Was hast du gemacht? Treffen wir uns am Freitag?'],
  episode: { title: 'Ein Tag im Haus', text: 'Sam hat diese Woche frei. Sie sitzt am Fenster und beobachtet das Haus. Um sechs Uhr kommt Herr Yilmaz. Er putzt das Treppenhaus und bringt die Mülltonnen in den Hof. Um acht Uhr geht Frau Becker zum Bäcker. Um neun Uhr gehen Lena und Tim zur Uni. Aylin schläft noch lange.\nUm elf Uhr kommt die Post. Danach ist es ruhig. Am Nachmittag sieht Sam Herrn Yilmaz im Hof. Er sitzt auf einer Bank und schreibt etwas in ein kleines Heft. Dann steht er auf und geht ins Haus.\nAm Abend findet Sam einen neuen Zettel: „Morgen kommt der Schornsteinfeger. Bitte die Tür offen lassen." Grüne Tinte. Sam hat den ganzen Tag am Fenster gesessen. Wer hat den Zettel gebracht?',
    gloss: { sitzt: 'sits', fenster: 'window', beobachtet: 'watches', bringt: 'takes, brings', bäcker: 'baker\'s', uni: 'university', schläft: 'sleeps', ruhig: 'quiet', nachmittag: 'afternoon', bank: 'bench', heft: 'notebook', schornsteinfeger: 'chimney sweep', offen: 'open', lassen: 'leave', gesessen: 'sat (sitzen)', gebracht: 'brought (bringen)' },
    qs: [['What does Herr Yilmaz do at six?', 'He cleans the stairwell and takes the bins out|He goes to the bakery|He reads the post', 0], ['What does he do in the courtyard in the afternoon?', 'He writes something in a small notebook|He sleeps on a bench|He phones Frau Becker', 0], ['What does the new note say?', 'The chimney sweep is coming tomorrow|There is a party|The heating is broken', 0]] },
  play: { who: 'Aylin aus der WG', hint: 'Aylin sleeps late and works in a café in the evening. When she comes home at night she often sees a light in the caretaker\'s little room in the cellar. Once she saw a pot of green ink on his desk.', clue: 'Herr Yilmaz schreibt am Nachmittag etwas in ein kleines Heft.', q: 'Was machst du, als du Herrn Yilmaz im Hof siehst?', a: [['Ich gehe hinunter und sage Hallo.', 'Herr Yilmaz klappt schnell sein Heft zu. „Guten Tag! Schönes Wetter heute, oder?"'], ['Ich bleibe am Fenster und beobachte weiter.', 'Er schreibt noch zehn Minuten. Dann lächelt er und steckt das Heft in die Jacke.']] },
  gloss: { jonas: '(name)', lina: '(name)', kulturzentrum: 'arts centre', tanzabend: 'dance evening', klingt: 'sounds (klingen)', warum: 'why', film: 'film', musik: 'music', wirklich: 'really', fußball: 'football', gekocht: 'cooked (kochen)', gemacht: 'done (machen)', gesehen: 'seen (sehen)', gelernt: 'learned (lernen)', geputzt: 'cleaned (putzen)', getroffen: 'met (treffen)', geschlafen: 'slept (schlafen)', gelesen: 'read (lesen)', gehört: 'listened to (hören)', gefrühstückt: 'had breakfast (frühstücken)', ausgeruht: 'rested (sich ausruhen)', fängt: 'starts (anfangen)', deiner: 'your', freue: 'am happy (sich freuen)' },
  dictation: [['Am Samstag habe ich meine Freundin getroffen.', 'On Saturday I met my friend.'], ['Ich stehe um sechs Uhr auf.', 'I get up at six.'], ['Am liebsten tanze ich.', 'Most of all I like dancing.'], ['Wir treffen uns vor dem Eingang.', 'We meet in front of the entrance.']]
});

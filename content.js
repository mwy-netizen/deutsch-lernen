// Course content: vocabulary, grammar, listening, speaking, reading, writing, resources. All German is original, written for this course.
window.NL = (() => {
// Find where a word sits in its context sentence. A [bracketed] span in the sentence marks it explicitly.
const nrm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function locate(nl, ex) {
  const L = nrm(ex), esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const alt of nl.split(' / ')) {
    const a = nrm(alt).replace(/[?!.…]$/, '').trim(); if (!a) continue;
    const m = new RegExp('(^|[^\\p{L}])(' + esc(a) + ')(?![\\p{L}])', 'u').exec(L);
    if (m) return { s: m.index + m[1].length, e: m.index + m[1].length + a.length };
  }
  const am = /^(der|die|das) (.+)$/.exec(nl), b = nrm((am ? am[2] : nl.split(' / ')[0]).split(' ')[0]);
  let best = null, bs = 0;
  for (const t of ex.matchAll(/[\p{L}'’-]+/gu)) {
    const x = nrm(t[0]); let cp = 0; while (cp < x.length && cp < b.length && x[cp] === b[cp]) cp++;
    const ok = x === b || (cp >= 3 && cp >= Math.min(x.length, b.length) - 1) || (x.length >= 3 && b.startsWith(x));
    if (ok && cp > bs) { bs = cp; best = t; }
  }
  if (!best) return null;
  let st = best.index; const pre = /(^|\s)(der|die|das) $/i.exec(ex.slice(0, st));
  if (am && pre && pre[2].toLowerCase() === am[1]) st -= pre[2].length + 1;
  return { s: st, e: best.index + best[0].length };
}
function word(l, extra) {
  const [nl, en, raw = '', exEn = ''] = l.split('|');
  let ex = raw, cz = null, cz2 = null; const b = raw.indexOf('[');
  if (b >= 0) {
    const e = raw.indexOf(']', b); ex = raw.slice(0, b) + raw.slice(b + 1, e) + raw.slice(e + 1); cz = { s: b, e: e - 1 };
    const b2 = ex.indexOf('['); // optional second part, e.g. a separable verb: Ich [ziehe] am Montag [ein].
    if (b2 >= 0) { const e2 = ex.indexOf(']', b2); ex = ex.slice(0, b2) + ex.slice(b2 + 1, e2) + ex.slice(e2 + 1); cz2 = { s: b2, e: e2 - 1 }; }
  }
  else if (raw) cz = locate(nl.trim(), raw);
  return { nl: nl.trim(), en, ex, exEn, cz, ...(cz2 ? { cz2 } : {}), ...extra };
}
const deck = (id, name, level, src) => ({ id, name, level, core: true, words: src.trim().split('\n').map(l => word(l)) });

const decks = [
deck('basics', 'Greetings & politeness', 'A1', `
hallo|hello|Hallo, ich bin Sam.|Hello, I'm Sam.
guten Morgen|good morning|Guten Morgen, Frau Becker!|Good morning, Mrs Becker!
guten Tag|hello, good day (formal)|Guten Tag, ich habe einen Termin.|Hello, I have an appointment.
guten Abend|good evening|Guten Abend! Schön, Sie zu sehen.|Good evening! Nice to see you.
tschüss|bye|Tschüss, bis morgen!|Bye, see you tomorrow!
auf Wiedersehen|goodbye (formal)|Vielen Dank und auf Wiedersehen.|Thank you very much and goodbye.
bitte|please; you're welcome|Ein Brötchen, bitte.|A bread roll, please.
danke|thank you|Danke für die Hilfe!|Thanks for the help!
vielen Dank|thank you very much|Vielen Dank für die Information.|Thank you very much for the information.
Entschuldigung|excuse me; sorry|Entschuldigung, wo ist der Bahnhof?|Excuse me, where is the station?
Wie geht's?|How are you? (informal)|Hallo Lina! Wie geht's?|Hi Lina! How are you?
Wie geht es Ihnen?|How are you? (formal)|Guten Morgen, Herr Wagner. Wie geht es Ihnen?|Good morning, Mr Wagner. How are you?
gut|good, well|Danke, mir geht es gut.|Thanks, I'm fine.
ja|yes|Ja, das ist richtig.|Yes, that's right.
nein|no|Nein, das ist nicht mein Pass.|No, that's not my passport.
doch|yes (after a negative question)|Hast du keine Zeit? – Doch!|Haven't you got time? – Yes, I have!
Herr|Mr|Das ist Herr Schulz, mein Lehrer.|That's Mr Schulz, my teacher.
Frau|Mrs, Ms; woman|Frau Roth arbeitet in der Praxis.|Ms Roth works at the practice.
Wie bitte?|Pardon?|Wie bitte? Können Sie das wiederholen?|Pardon? Could you repeat that?
kein Problem|no problem|Das ist kein Problem.|That's no problem.
`),
deck('numbers', 'Numbers & prices', 'A1', `
null|zero|Meine Nummer beginnt mit null.|My number starts with zero.
eins|one|Eins, zwei, drei – los!|One, two, three – go!
zwei|two|Ich hätte gern zwei Brötchen.|I'd like two bread rolls.
drei|three|Der Kurs dauert drei Monate.|The course lasts three months.
vier|four|Wir sind vier Personen.|There are four of us.
fünf|five|Das kostet fünf Euro.|That costs five euros.
zehn|ten|Ich lerne jeden Tag zehn Wörter.|I learn ten words every day.
zwölf|twelve|Die Praxis schließt um zwölf.|The practice closes at twelve.
zwanzig|twenty|Ich bin zwanzig Minuten zu spät.|I'm twenty minutes late.
hundert|(a) hundred|Die Kaution ist hundert Euro höher.|The deposit is a hundred euros higher.
der Euro|euro|Ein Kilo kostet zwei Euro.|One kilo costs two euros.
der Cent|cent|Das Pfand ist 25 Cent.|The deposit is 25 cents.
die Nummer|number|Wie ist Ihre Nummer?|What's your number?
die Hausnummer|house number|Meine Hausnummer ist zwölf.|My house number is twelve.
die Telefonnummer|phone number|Haben Sie eine Telefonnummer?|Do you have a phone number?
wie viel|how much|Wie viel kostet das?|How much does that cost?
billig|cheap|Das Brot ist hier sehr billig.|The bread is very cheap here.
teuer|expensive|Die Wohnung ist zu teuer.|The flat is too expensive.
die Hälfte|half|Die Hälfte der Miete zahle ich.|I pay half the rent.
das Mal|time (occasion)|Ich nehme die Tabletten drei Mal am Tag.|I take the tablets three times a day.
`)
];

// Frequency path: the core decks plus the frequency decks (freq.js), in course order.
for (const [id, name, level, src] of (window.NL_FREQ || [])) decks.push(deck(id, name, level, src));
const PATH = ['basics', 'f-a1-small', 'f-a1-q', 'numbers', 'f-a1-verbs1', 'f-a1-time', 'f-a1-food', 'f-a1-home', 'f-a1-town', 'f-a1-adj', 'f-a1-verbs2', 'f-a1-body', 'f-a1-work'];
decks.sort((a, b) => (PATH.indexOf(a.id) + 1 || 999) - (PATH.indexOf(b.id) + 1 || 999));


// Exercises: ['f', question with ___, answers a|b, why]  ['m', question, opts a|b|c, correctIndex, why]
//            ['o', tiles a|b|c, answers (alternatives separated by ||), why]  ['t', English, answers a|b, why]
const L = (id, level, title, goal, body, ex) => ({ id, level, title, goal, body, ex });
const grammar = [
L('praesens', 'A1', 'I am, you live: the present tense', 'Use sein, haben and regular verbs with every pronoun.', `
<p class="gleg"><span class="gp">pronoun</span> <span class="gs">stem</span><span class="ge">ending</span></p>
<h3>1 · du or Sie?</h3>
<p><b>Sie</b> for strangers, officials and at work; <b>du</b> for friends, family and children. Formal <i>Sie</i> has a capital S and uses the same verb form as <i>wir</i>.</p>
<h3>2 · Find the stem</h3>
<p>Take the infinitive and remove <b>-en</b>: <span class="gs">wohn</span><s>en</s> → <span class="gs">wohn-</span>, <span class="gs">lern</span><s>en</s> → <span class="gs">lern-</span>, <span class="gs">komm</span><s>en</s> → <span class="gs">komm-</span>.</p>
<h3>3 · Add the ending</h3>
<p>The same six endings for almost every verb:</p>
<table class="conj"><tr><th>Pronoun</th><th>wohnen</th><th>lernen</th><th>ending</th></tr>
<tr><td>ich</td><td>wohn<b>e</b></td><td>lern<b>e</b></td><td><b>-e</b></td></tr>
<tr><td>du</td><td>wohn<b>st</b></td><td>lern<b>st</b></td><td><b>-st</b></td></tr>
<tr><td>er / sie / es</td><td>wohn<b>t</b></td><td>lern<b>t</b></td><td><b>-t</b></td></tr>
<tr><td>wir</td><td>wohn<b>en</b></td><td>lern<b>en</b></td><td><b>-en</b></td></tr>
<tr><td>ihr</td><td>wohn<b>t</b></td><td>lern<b>t</b></td><td><b>-t</b></td></tr>
<tr><td>sie / Sie</td><td>wohn<b>en</b></td><td>lern<b>en</b></td><td><b>-en</b></td></tr></table>
<h3>4 · Two spelling rules</h3>
<ul><li>Stem ends in <b>-t</b> or <b>-d</b>? Add an extra e: du <span class="gs">arbeit</span><b>est</b>, er <span class="gs">find</span><b>et</b>, ihr <span class="gs">arbeit</span><b>et</b>.</li>
<li>Stem ends in <b>-s, -ß, -z</b>? du gets only -t: du <span class="gs">heiß</span><b>t</b>, du <span class="gs">tanz</span><b>t</b>.</li></ul>
<h3>5 · The two irregular verbs you need now: sein and haben</h3>
<table class="conj"><tr><th>Pronoun</th><th>sein (be)</th><th>haben (have)</th></tr>
<tr><td>ich</td><td>bin</td><td>habe</td></tr>
<tr><td>du</td><td>bist</td><td>hast</td></tr>
<tr><td>er / sie / es</td><td>ist</td><td>hat</td></tr>
<tr><td>wir</td><td>sind</td><td>haben</td></tr>
<tr><td>ihr</td><td>seid</td><td>habt</td></tr>
<tr><td>sie / Sie</td><td>sind</td><td>haben</td></tr></table>
<details class="later"><summary>Later: verbs that change their vowel</summary><p>A few common verbs change their vowel with <b>du</b> and <b>er/sie/es</b> only: sprechen → du spr<b>i</b>chst, er spr<b>i</b>cht; nehmen → du n<b>i</b>mmst; fahren → du f<b>ä</b>hrst. You will meet them one by one in the next units.</p></details>
<h3>6 · The verb is in position 2</h3>
<p>In a statement the verb is always second: <i>Seit März <b>wohne</b> ich in Leipzig.</i> The German present also covers "I am working" and often the future: <i>Morgen <b>arbeite</b> ich.</i></p>`, [
['f', 'Ich ___ in Leipzig. (wohnen)', 'wohne', 'ich → -e.'],
['f', 'Du ___ aus Portugal. (kommen)', 'kommst', 'du → -st.'],
['f', 'Er ___ im Krankenhaus. (arbeiten)', 'arbeitet', 'The stem ends in -t, so add -e- before the ending: er arbeitet.'],
['f', 'Wir ___ Deutsch. (lernen)', 'lernen', 'wir → the infinitive form.'],
['f', 'Ihr ___ sehr nett. (sein)', 'seid', 'ihr seid. (seit with t means "since".)'],
['f', 'Sie (she) ___ zwei Kinder. (haben)', 'hat', 'er/sie/es hat: irregular.'],
['f', 'Wie ___ du? (heißen)', 'heißt', 'The stem ends in ß, so du gets only -t: du heißt.'],
['f', '___ Sie Frau Becker? (sein)', 'Sind', 'Formal Sie uses the same form as wir: sind.'],
['m', 'You meet an official at the Bürgeramt. Which question fits?', 'Wie heißt du?|Wie heißen Sie?|Wie heißt ihr?', 1, 'Strangers and officials: Sie + -en.'],
['t', 'She has a cat.', 'Sie hat eine Katze', 'sie (she) → hat.'],
['o', 'in Leipzig|seit März|wohne|ich', 'Ich wohne seit März in Leipzig||Seit März wohne ich in Leipzig', 'The verb is in position 2, whatever comes first.']]),

L('wfragen', 'A1', 'Asking questions: wo, woher, wie …', 'Ask W-questions and yes/no questions with the verb in the right place.', `
<p><b>W-questions</b>: the question word comes first, then the verb, then the subject.</p>
<table><tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
<tr><td>wer</td><td>who</td><td>Wer ist das?</td></tr><tr><td>was</td><td>what</td><td>Was machen Sie beruflich?</td></tr>
<tr><td>wo</td><td>where (place)</td><td>Wo wohnen Sie?</td></tr><tr><td>woher</td><td>where from</td><td>Woher kommst du?</td></tr>
<tr><td>wohin</td><td>where to</td><td>Wohin gehst du?</td></tr><tr><td>wie</td><td>how</td><td>Wie heißen Sie?</td></tr>
<tr><td>wann</td><td>when</td><td>Wann ist der Termin?</td></tr><tr><td>warum</td><td>why</td><td>Warum lernst du Deutsch?</td></tr>
<tr><td>wie viel</td><td>how much</td><td>Wie viel kostet das?</td></tr><tr><td>welche(r/s)</td><td>which</td><td>Welche Sprachen sprechen Sie?</td></tr></table>
<p><b>Yes/no questions</b> start with the verb: <i>Wohnen Sie in Leipzig?</i> – <i>Ja.</i> / <i>Nein.</i></p>
<p>To say <b>yes</b> to a negative question, say <b>doch</b>: <i>Hast du keine Zeit? – Doch!</i> (Yes, I do.)</p>`, [
['f', '___ wohnen Sie? – In Leipzig.', 'Wo', 'wo = where (a place).'],
['f', '___ kommen Sie? – Aus Portugal.', 'Woher', 'woher = where from.'],
['f', '___ heißt du? – Daniel.', 'Wie', 'Wie heißt du? = What\'s your name?'],
['f', '___ ist das? – Das ist Frau Becker.', 'Wer', 'wer = who.'],
['f', '___ ist der Termin? – Am Donnerstag.', 'Wann', 'wann = when.'],
['f', '___ machst du beruflich? – Ich bin Lehrer.', 'Was', 'was = what.'],
['f', '___ kostet das? – Drei Euro.', 'Wie viel|Wieviel', 'wie viel = how much.'],
['f', '___ lernst du Deutsch? – Für meine Arbeit.', 'Warum', 'warum = why.'],
['m', 'Which question is correct?', 'Wo du wohnst?|Wo wohnst du?|Wohnst wo du?', 1, 'Question word, then the verb, then the subject.'],
['o', 'Sie|neu hier|sind', 'Sind Sie neu hier', 'A yes/no question starts with the verb.'],
['t', 'Where do you work? (informal)', 'Wo arbeitest du', 'Question word + verb + subject.'],
['m', '"Wohnst du nicht in Leipzig?" – Yes, I do. You say:', 'Ja.|Doch.|Nein.', 1, 'Yes to a negative question = doch.']]),

L('artikel', 'A1', 'der, die, das – ein, kein, nicht', 'Learn every noun with its article and say "not" in the right way.', `
<p>Every German noun has a gender: <span class="der">der</span> (masculine), <span class="die">die</span> (feminine) or <span class="das">das</span> (neuter). In this course the colours always show it. Learn each noun <b>with</b> its article: not <i>Wohnung</i>, but <i>die Wohnung</i>. All nouns start with a <b>capital letter</b>.</p>
<ul><li>Always <span class="die">die</span>: -ung, -heit, -keit, -ion, -tät, -in (female persons): die Wohnung, die Information, die Ärztin. Most nouns in -e: die Tomate.</li>
<li>Always <span class="das">das</span>: -chen, -lein: das Brötchen, das Mädchen (yes, a girl is <i>das</i>).</li>
<li>Usually <span class="der">der</span>: male persons, days, months, seasons: der Lehrer, der Montag, der Mai.</li>
<li>Compound nouns take the article of the <b>last</b> part: das Haus → das Krankenhaus.</li>
<li>Every plural takes <span class="die">die</span>: die Kinder.</li></ul>
<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>a / an</td><td>ein</td><td>eine</td><td>ein</td><td>–</td></tr>
<tr><td>not a / no</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr></table>
<p><b>kein</b> goes before a noun (Das ist kein Problem. Ich habe keine Zeit.). <b>nicht</b> negates everything else: verbs, adjectives, places, whole sentences (Die Wohnung ist nicht groß. Ich arbeite heute nicht.).</p>`, [
['m', '___ Wohnung', 'der|die|das', 1, 'Nouns in -ung are always die.'],
['m', '___ Mädchen', 'der|die|das', 2, '-chen is always das, even for a girl.'],
['m', '___ Lehrer', 'der|die|das', 0, 'Male persons: der.'],
['m', '___ Krankenhaus', 'der|die|das', 2, 'das Haus → das Krankenhaus: the last part decides.'],
['f', 'Das ist ___ Wohnung. (a)', 'eine', 'die → eine.'],
['f', 'Das ist ___ Haus. (a)', 'ein', 'das → ein.'],
['f', 'Das ist ___ Pass. (a)', 'ein', 'der → ein.'],
['f', 'Das ist ___ Problem. (not a)', 'kein', 'kein = not a / no, before a noun.'],
['f', 'Die Wohnung ist ___ groß. (not)', 'nicht', 'nicht before an adjective.'],
['f', 'Ich habe ___ Zeit. (no)', 'keine', 'die Zeit → keine Zeit.'],
['m', 'Plural: ___ Kinder', 'der|die|das', 1, 'Every plural takes die.'],
['t', 'That is not a problem.', 'Das ist kein Problem', 'kein + noun.']]),

L('akkusativ', 'A1', 'Ich kaufe einen Apfel: the accusative', 'Use den, einen and keinen for the object of a sentence.', `
<p>The <b>subject</b> does the action; the <b>object</b> is what you buy, need, have or take. For the object, German uses the <b>accusative</b>. Good news: only <span class="der">der</span>-words change.</p>
<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>subject</td><td>der / ein / kein Apfel</td><td>die / eine Tüte</td><td>das / ein Brot</td><td>die Äpfel</td></tr>
<tr><td>object</td><td><b>den / einen / keinen</b> Apfel</td><td>die / eine Tüte</td><td>das / ein Brot</td><td>die Äpfel</td></tr></table>
<p>Verbs that take an object: haben, brauchen, kaufen, nehmen, möchten, suchen, sehen, bezahlen. Also <b>es gibt</b>: <i>Es gibt einen Wochenmarkt.</i></p>
<p>Because the ending shows the object, the order can change: <i>Den Kuchen kaufe ich.</i> = <i>Ich kaufe den Kuchen.</i></p>`, [
['f', 'Ich kaufe ___ Apfel. (a)', 'einen', 'der Apfel → einen Apfel.'],
['f', 'Ich nehme ___ Tüte. (a)', 'eine', 'die stays eine.'],
['f', 'Wir brauchen ___ Brot. (a)', 'ein', 'das stays ein.'],
['f', 'Hast du ___ Korb? (a)', 'einen', 'der Korb → einen.'],
['f', 'Ich sehe ___ Bus. (the)', 'den', 'der → den.'],
['f', 'Ich habe ___ Bargeld. (no)', 'kein', 'das Bargeld → kein.'],
['f', 'Es gibt heute ___ Erdbeeren. (no)', 'keine', 'Plural → keine.'],
['f', 'Wir haben ___ Kühlschrank. (no)', 'keinen', 'der → keinen.'],
['m', 'Which is correct?', 'Ich brauche ein Termin.|Ich brauche einen Termin.|Ich brauche eine Termin.', 1, 'der Termin → einen.'],
['t', 'I need a basket.', 'Ich brauche einen Korb', 'der Korb → einen.'],
['o', 'einen Kaffee|ich|möchte', 'Ich möchte einen Kaffee', 'der Kaffee → einen.']]),

L('moechte', 'A1', 'Ich möchte, ich hätte gern, ich mag', 'Order politely and say what you like.', `
<p>In shops and cafés, say <b>Ich möchte …</b> or <b>Ich hätte gern …</b> (I would like). <i>Ich will</i> sounds demanding.</p>
<table class="conj"><tr><th></th><th>möchten (would like)</th><th>mögen (like)</th></tr>
<tr><td>ich</td><td>möchte</td><td>mag</td></tr><tr><td>du</td><td>möchtest</td><td>magst</td></tr>
<tr><td>er / sie / es</td><td>möchte</td><td>mag</td></tr><tr><td>wir</td><td>möchten</td><td>mögen</td></tr>
<tr><td>ihr</td><td>möchtet</td><td>mögt</td></tr><tr><td>sie / Sie</td><td>möchten</td><td>mögen</td></tr></table>
<ul><li>möchte + noun: <i>Ich möchte einen Kaffee.</i> möchte + verb: the verb goes to the end: <i>Ich möchte mit Karte zahlen.</i></li>
<li><b>mögen</b> = like in general: <i>Ich mag Äpfel.</i></li>
<li>verb + <b>gern</b> = like doing: <i>Ich koche gern.</i> <b>lieber</b> = prefer: <i>Ich trinke lieber Tee.</i></li></ul>`, [
['f', 'Ich ___ ein Kilo Tomaten. (möchten)', 'möchte', 'ich möchte.'],
['f', '___ du einen Kaffee? (möchten)', 'Möchtest', 'du möchtest.'],
['f', 'Er ___ zwei Brötchen. (möchten)', 'möchte', 'er möchte (no -t).'],
['f', 'Wir ___ zahlen. (möchten)', 'möchten', 'wir möchten; the second verb goes to the end.'],
['f', 'Ich ___ gern ein Brot. (polite: would have)', 'hätte', 'Ich hätte gern … = I would like …'],
['f', 'Ich ___ Äpfel. (mögen)', 'mag', 'ich mag.'],
['f', 'Du ___ Kaffee. (mögen)', 'magst', 'du magst.'],
['f', 'Ich koche ___. (like to)', 'gern|gerne', 'verb + gern = like doing.'],
['o', 'möchte|ich|mit Karte|zahlen', 'Ich möchte mit Karte zahlen', 'möchte in position 2, the infinitive at the end.'],
['m', 'In a bakery, which is most polite?', 'Ich will ein Brot.|Ich hätte gern ein Brot.|Brot!', 1, 'Ich hätte gern / ich möchte are polite.'],
['t', 'I would like a coffee.', 'Ich möchte einen Kaffee|Ich hätte gern einen Kaffee|Ich hätte gerne einen Kaffee', 'der Kaffee → einen.']]),

L('plural', 'A1', 'Plurals: Äpfel, Kinder, Tomaten', 'Recognise and form the common German plurals.', `
<p>German has several plural endings. Learn the plural with the noun, but these patterns help:</p>
<table><tr><th>Pattern</th><th>Typical for</th><th>Examples</th></tr>
<tr><td>-(e)n</td><td>most die-words</td><td>die Tomate → Tomaten, die Frau → Frauen, die Wohnung → Wohnungen</td></tr>
<tr><td>-e (often ¨)</td><td>many der-words</td><td>der Tag → Tage, der Markt → Märkte</td></tr>
<tr><td>-er (with ¨)</td><td>many das-words</td><td>das Kind → Kinder, das Haus → Häuser</td></tr>
<tr><td>– (sometimes ¨)</td><td>-er, -el, -en, -chen</td><td>der Lehrer → Lehrer, der Apfel → Äpfel, das Brötchen → Brötchen</td></tr>
<tr><td>-s</td><td>words from other languages, -a, -o, -y</td><td>das Auto → Autos, das Handy → Handys</td></tr></table>
<p>The plural article is always <span class="die">die</span>. With prices you say <i>fünf Euro</i> (no plural).</p>`, [
['f', 'eine Tomate, zwei ___', 'Tomaten', 'die-words in -e: add -n.'],
['f', 'ein Apfel, drei ___', 'Äpfel', 'der Apfel → die Äpfel: only an umlaut.'],
['f', 'ein Kind, zwei ___', 'Kinder', 'das Kind → die Kinder.'],
['f', 'ein Auto, zwei ___', 'Autos', 'Words from other languages often take -s.'],
['f', 'eine Flasche, sechs ___', 'Flaschen', '-e → -en.'],
['f', 'ein Haus, zwei ___', 'Häuser', 'das Haus → die Häuser (-er + umlaut).'],
['f', 'ein Brötchen, vier ___', 'Brötchen', '-chen: no change.'],
['f', 'ein Tag, sieben ___', 'Tage', 'der Tag → die Tage.'],
['m', 'Plural article: ___ Kartoffeln', 'der|die|das', 1, 'Every plural takes die.'],
['t', 'The apples are fresh.', 'Die Äpfel sind frisch', 'die Äpfel + sind.'],
['f', 'eine Frau, zwei ___', 'Frauen', 'die Frau → die Frauen.']]),

L('possessiv', 'A1', 'mein, dein, Ihr: possessives', 'Say whose something is, with the right ending.', `
<table><tr><th>Person</th><th>Possessive</th><th>Example</th></tr>
<tr><td>ich</td><td>mein</td><td>mein Pass, meine Wohnung</td></tr><tr><td>du</td><td>dein</td><td>dein Zimmer</td></tr>
<tr><td>er / es</td><td>sein</td><td>sein Vermieter</td></tr><tr><td>sie (she)</td><td>ihr</td><td>ihre Katze</td></tr>
<tr><td>wir</td><td>unser</td><td>unser Balkon</td></tr><tr><td>ihr</td><td>euer</td><td>eure Küche (the e drops)</td></tr>
<tr><td>sie (they)</td><td>ihr</td><td>ihre Kinder</td></tr><tr><td>Sie (formal)</td><td><b>Ihr</b></td><td>Ihre Versichertenkarte</td></tr></table>
<p>The endings are the same as for <b>ein</b>: no ending for der- and das-words, <b>-e</b> for die-words and plurals. As the object, der-words take <b>-en</b>: <i>Ich suche meinen Schlüssel.</i></p>`, [
['f', 'Das ist ___ Wohnung. (my)', 'meine', 'die Wohnung → meine.'],
['f', 'Ist das ___ Pass? (your, informal)', 'dein', 'der Pass → dein.'],
['f', 'Wie ist ___ Name? (your, formal)', 'Ihr', 'Formal: Ihr, with a capital I.'],
['f', 'Lina und ___ Katze wohnen im ersten Stock. (her)', 'ihre', 'her = ihr; die Katze → ihre.'],
['f', 'Daniel und ___ Vermieter. (his)', 'sein', 'his = sein; der Vermieter → sein.'],
['f', 'Das ist ___ Haus. (our)', 'unser', 'wir → unser.'],
['f', 'Wo sind ___ Kinder? (your, plural informal)', 'eure', 'euer → eure (the e drops).'],
['f', 'Ich suche ___ Schlüssel. (my)', 'meinen', 'Object, der-word: meinen.'],
['m', 'Frau Becker hat eine Katze. Das ist ___ Katze.', 'seine|ihre|deine', 1, 'her = ihr(e).'],
['t', 'My flat is small.', 'Meine Wohnung ist klein', 'die Wohnung → meine.'],
['t', 'Is that your cat? (informal)', 'Ist das deine Katze', 'die Katze → deine.']]),

L('trennbar', 'A1', 'Separable verbs: Ich ziehe am Montag ein', 'Use verbs like einziehen, anrufen and aufstehen in a sentence.', `
<p>Many verbs have a <b>prefix</b> that splits off: <i>einziehen</i> (move in), <i>anrufen</i> (call), <i>aufstehen</i> (get up), <i>einkaufen</i> (shop), <i>mitbringen</i> (bring along), <i>ankommen</i> (arrive), <i>aufräumen</i> (tidy up), <i>zurückbringen</i> (bring back).</p>
<p>The verb goes to <b>position 2</b>, the prefix to the <b>very end</b>:</p>
<p><i>Ich <b>ziehe</b> am Montag <b>ein</b>. Wann <b>rufst</b> du den Vermieter <b>an</b>? <b>Bringen</b> Sie Ihren Pass <b>mit</b>!</i></p>
<p>With a second verb (möchte, kann, muss) the verb stays in <b>one piece</b> at the end: <i>Ich möchte am Montag <b>einziehen</b>.</i></p>
<p>The stress is always on the prefix: <b>EIN</b>ziehen, <b>AN</b>rufen.</p>`, [
['f', 'Ich ___ am Montag ein. (einziehen)', 'ziehe', 'The prefix ein goes to the end.'],
['f', 'Wann ___ du auf? (aufstehen)', 'stehst', 'stehst … auf.'],
['f', 'Er ___ im Supermarkt ein. (einkaufen)', 'kauft', 'kauft … ein.'],
['f', 'Ich rufe morgen den Vermieter ___. (anrufen)', 'an', 'The prefix goes to the end.'],
['f', 'Der Zug ___ um acht Uhr an. (ankommen)', 'kommt', 'kommt … an.'],
['f', 'Bringen Sie bitte den Pass ___. (mitbringen)', 'mit', 'Imperative: the prefix goes to the end too.'],
['f', 'Ich möchte am Montag ___. (einziehen)', 'einziehen', 'With möchte, the verb stays in one piece at the end.'],
['f', 'Wir ___ im Juli aus. (ausziehen)', 'ziehen', 'ziehen … aus.'],
['o', 'auf|um sechs Uhr|stehe|ich', 'Ich stehe um sechs Uhr auf||Um sechs Uhr stehe ich auf', 'The prefix at the end.'],
['m', 'Which is correct?', 'Ich anrufe dich morgen.|Ich rufe dich morgen an.|Ich rufe an dich morgen.', 1, 'The prefix goes to the very end.'],
['t', 'I\'m moving in on Saturday.', 'Ich ziehe am Samstag ein|Am Samstag ziehe ich ein', 'ziehe … ein.']]),

L('wo', 'A1', 'Where is it? im, in der, neben dem', 'Say where something is with in, auf, neben and other place words.', `
<p>To answer <b>Wo?</b> (where?), use a place word + the <b>dative</b>:</p>
<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>the</td><td>dem</td><td>der</td><td>dem</td><td>den (+n)</td></tr>
<tr><td>a</td><td>einem</td><td>einer</td><td>einem</td><td>–</td></tr></table>
<p>Place words: <b>in</b> (in), <b>an</b> (at, on a wall), <b>auf</b> (on top of), <b>neben</b> (next to), <b>unter</b> (under), <b>über</b> (above), <b>vor</b> (in front of), <b>hinter</b> (behind), <b>zwischen</b> (between).</p>
<p>Short forms: in dem → <b>im</b>, an dem → <b>am</b>. <i>Ich wohne im dritten Stock. Die Katze ist in der Küche. Der Balkon ist neben dem Schlafzimmer.</i></p>
<p>Wohin? (where to?) with the accusative comes in Unit 6.</p>`, [
['f', 'Die Katze ist ___ Bad. (in the)', 'im', 'das Bad: in dem → im.'],
['f', 'Der Kühlschrank steht in ___ Küche. (the)', 'der', 'die Küche → in der Küche.'],
['f', 'Der Balkon ist neben ___ Schlafzimmer. (the)', 'dem', 'das → dem.'],
['f', 'Das Buch liegt auf ___ Tisch. (the)', 'dem', 'der Tisch → dem.'],
['f', 'Die Tasche ist unter ___ Bett. (the)', 'dem', 'das Bett → dem.'],
['f', 'Das Bild hängt an ___ Wand. (the)', 'der', 'die Wand → der.'],
['f', 'Ich wohne ___ dritten Stock. (in the)', 'im', 'der Stock: in dem → im.'],
['f', 'Die Praxis ist neben ___ Apotheke. (the)', 'der', 'die → der.'],
['m', 'Wo ist das Fahrrad?', 'Im Keller.|In den Keller.|In der Keller.', 0, 'der Keller: in dem → im.'],
['t', 'The cat is in the kitchen.', 'Die Katze ist in der Küche', 'die → der.'],
['o', 'im Flur|steht|das Fahrrad', 'Das Fahrrad steht im Flur||Im Flur steht das Fahrrad', 'The verb in position 2.']]),

L('modal', 'A1', 'Modal verbs: können, müssen, dürfen …', 'Say what you can, must, may, want and should do.', `
<table class="conj"><tr><th></th><th>können (can)</th><th>müssen (must)</th><th>dürfen (may)</th><th>wollen (want)</th><th>sollen (should)</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>darf</td><td>will</td><td>soll</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>darfst</td><td>willst</td><td>sollst</td></tr>
<tr><td>er / sie / es</td><td>kann</td><td>muss</td><td>darf</td><td>will</td><td>soll</td></tr>
<tr><td>wir / sie / Sie</td><td>können</td><td>müssen</td><td>dürfen</td><td>wollen</td><td>sollen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>dürft</td><td>wollt</td><td>sollt</td></tr></table>
<p><b>ich</b> and <b>er/sie/es</b> have the same form, with no -t. The modal verb is in position 2, the second verb goes <b>to the end</b> (infinitive): <i>Ich muss morgen zum Arzt gehen.</i></p>
<p>Careful: <b>nicht müssen</b> = don't have to; <b>nicht dürfen</b> = mustn't. <i>Du musst nicht kommen</i> (it's not necessary) ≠ <i>Du darfst nicht kommen</i> (you're not allowed). <b>sollen</b> = someone else says so: <i>Der Arzt sagt, ich soll viel trinken.</i></p>`, [
['f', 'Ich ___ heute nicht arbeiten. (können)', 'kann', 'ich kann.'],
['f', 'Du ___ zum Arzt gehen. (müssen)', 'musst', 'du musst.'],
['f', 'Er ___ morgen kommen. (können)', 'kann', 'er kann (the same as ich).'],
['f', 'Hier ___ man nicht rauchen. (dürfen)', 'darf', 'man darf nicht = it is not allowed.'],
['f', 'Wir ___ einen Termin machen. (wollen)', 'wollen', 'wir wollen.'],
['f', 'Ich soll die Tabletten dreimal täglich ___. (nehmen)', 'nehmen', 'The infinitive goes to the end.'],
['f', '___ Sie heute um halb elf kommen? (können)', 'Können', 'Question: the modal verb first.'],
['f', 'Ihr ___ viel Wasser trinken. (sollen)', 'sollt', 'ihr sollt.'],
['m', '"Du musst nicht kommen" means…', 'You must not come.|You don\'t have to come.', 1, 'nicht müssen = not necessary. Not allowed = nicht dürfen.'],
['o', 'muss|zum Arzt|ich|gehen', 'Ich muss zum Arzt gehen', 'The modal verb second, the infinitive at the end.'],
['t', 'I can\'t come today.', 'Ich kann heute nicht kommen|Heute kann ich nicht kommen', 'kann … kommen.'],
['t', 'Can I have an appointment?', 'Kann ich einen Termin haben|Kann ich einen Termin bekommen', 'The modal verb first in a question.']]),

L('zeit', 'A1', 'Times and days: um, am, im', 'Tell the time the German way and use um, am, im, von … bis.', `
<p><b>Wie spät ist es?</b> / <b>Wie viel Uhr ist es?</b></p>
<ul><li>Es ist <b>Viertel nach</b> drei (3:15), <b>Viertel vor</b> vier (3:45), <b>zehn nach</b> fünf (5:10).</li>
<li><b>halb</b> looks forward: <b>halb elf</b> = 10:30 (half an hour to eleven), not 11:30!</li>
<li>Official times (stations, letters): 10.30 Uhr = zehn Uhr dreißig, 17.45 Uhr = siebzehn Uhr fünfundvierzig.</li></ul>
<table><tr><th>Word</th><th>Use</th><th>Example</th></tr>
<tr><td>um</td><td>clock times</td><td>um neun Uhr, um halb elf</td></tr>
<tr><td>am</td><td>days, dates, parts of the day</td><td>am Montag, am ersten Mai, am Abend, am Wochenende</td></tr>
<tr><td>im</td><td>months, seasons</td><td>im Mai, im Winter</td></tr>
<tr><td>von … bis</td><td>from … to</td><td>von acht bis zwölf Uhr</td></tr>
<tr><td>ab</td><td>from (then on)</td><td>ab dem ersten Mai, ab Montag</td></tr></table>`, [
['f', 'Der Termin ist ___ Montag.', 'am', 'Days: am.'],
['f', 'Der Kurs beginnt ___ neun Uhr.', 'um', 'Clock times: um.'],
['f', 'Ich ziehe ___ Mai ein.', 'im', 'Months: im.'],
['f', 'Die Praxis ist von acht ___ zwölf Uhr geöffnet.', 'bis', 'von … bis.'],
['m', '"halb elf" is…', '11:30|10:30|10:50', 1, 'halb elf = half an hour to eleven = 10:30.'],
['m', '"Viertel nach drei" is…', '3:15|2:45|3:45', 0, 'Viertel nach = quarter past.'],
['m', '"Viertel vor acht" is…', '8:15|7:45|8:45', 1, 'Viertel vor = quarter to.'],
['f', 'Wir essen ___ Abend.', 'am', 'am Abend, am Morgen, am Wochenende.'],
['f', '___ Winter ist es kalt.', 'Im', 'Seasons: im.'],
['f', 'Die Wohnung ist ___ dem ersten Mai frei.', 'ab', 'ab = from (then on).'],
['t', 'The appointment is at half past ten.', 'Der Termin ist um halb elf|Der Termin ist um zehn Uhr dreißig', 'um halb elf.'],
['o', 'am Donnerstag|ich|einen Termin|habe', 'Ich habe am Donnerstag einen Termin||Am Donnerstag habe ich einen Termin', 'Time can go first; the verb stays second.']]),

L('imperativ', 'A1', 'Do this! The imperative', 'Understand and give instructions, politely and informally.', `
<table><tr><th>Form</th><th>How</th><th>Examples</th></tr>
<tr><td>Sie</td><td>infinitive + Sie</td><td>Nehmen Sie Platz! Warten Sie bitte hier!</td></tr>
<tr><td>du</td><td>stem, no -st, no du</td><td>Komm rein! Trink viel Wasser! Warte!</td></tr>
<tr><td>ihr</td><td>ihr-form without ihr</td><td>Kommt rein! Bleibt zu Hause!</td></tr></table>
<ul><li>Verbs with e → i keep the i in the du-form: nehmen → <b>Nimm</b>!, sprechen → <b>Sprich</b>!, helfen → <b>Hilf</b>!, lesen → <b>Lies</b>! But fahren → <b>Fahr</b>! (no umlaut).</li>
<li>sein: <b>Seien Sie</b> / <b>Sei</b> / <b>Seid</b> ruhig!</li>
<li>Separable verbs: the prefix goes to the end: <i>Bringen Sie Ihre Versichertenkarte mit!</i></li>
<li>Add <b>bitte</b> to sound friendly: <i>Rufen Sie bitte morgen an.</i></li></ul>`, [
['f', '___ Sie bitte Platz! (nehmen)', 'Nehmen', 'Sie-form: infinitive + Sie.'],
['f', '___ viel Wasser! (trinken, du)', 'Trink|Trinke', 'du-form: the stem (trink).'],
['f', '___ Sie morgen wieder! (kommen)', 'Kommen', 'Sie-form.'],
['f', '___ die Tabletten! (nehmen, du)', 'Nimm', 'nehmen → du nimmst → Nimm!'],
['f', '___ langsam, bitte! (sprechen, du)', 'Sprich', 'sprechen → du sprichst → Sprich!'],
['f', 'Bringen Sie bitte die Karte ___! (mitbringen)', 'mit', 'The prefix goes to the end.'],
['f', '___ ruhig! (sein, du)', 'Sei', 'sein → Sei! (du), Seien Sie! (Sie).'],
['f', '___ zu Hause! (bleiben, ihr)', 'Bleibt', 'ihr-form = the ihr-verb without ihr.'],
['m', 'The doctor speaks to a patient:', 'Bleib im Bett!|Bleiben Sie im Bett!|Bleibt im Bett!', 1, 'Doctor → patient: Sie.'],
['t', 'Please call the doctor! (formal)', 'Rufen Sie bitte den Arzt an|Bitte rufen Sie den Arzt an|Rufen Sie den Arzt an', 'rufen … an.'],
['t', 'Come in! (informal, one person)', 'Komm rein|Komm herein', 'du-form: komm.']])
];

const dictation = {
A1: `Ich wohne seit Montag in Leipzig.|I've lived in Leipzig since Monday.
Wie heißen Sie?|What's your name?
Ich komme aus Portugal.|I come from Portugal.
Mein Termin ist am Donnerstag um neun Uhr.|My appointment is on Thursday at nine.
Ich hätte gern ein Kilo Tomaten.|I'd like a kilo of tomatoes.
Was kostet das?|How much is that?
Kann ich mit Karte zahlen?|Can I pay by card?
Die Geschäfte sind am Sonntag geschlossen.|The shops are closed on Sunday.
Die Küche ist klein, aber hell.|The kitchen is small but bright.
Die Kaltmiete ist fünfhundert Euro.|The basic rent is five hundred euros.
Ich ziehe am ersten Mai ein.|I'm moving in on the first of May.
Der Balkon ist neben dem Schlafzimmer.|The balcony is next to the bedroom.
Ich habe seit gestern Fieber.|I've had a temperature since yesterday.
Können Sie heute um halb elf kommen?|Can you come at half past ten today?
Bringen Sie bitte Ihre Versichertenkarte mit.|Please bring your health insurance card.
Ich brauche eine Krankschreibung.|I need a sick note.
Gute Besserung!|Get well soon!
Meine Nachbarin heißt Helga.|My neighbour is called Helga.
Wir lernen jeden Tag zehn Wörter.|We learn ten words every day.
Haben Sie eine Tüte?|Do you have a bag?`,
A2: `Gestern bin ich mit dem Zug nach Berlin gefahren.|Yesterday I went to Berlin by train.
Ich habe am Wochenende meine Wohnung aufgeräumt.|I tidied my flat at the weekend.
Weil ich krank war, bin ich zu Hause geblieben.|Because I was ill, I stayed at home.
Der Zug hat leider zwanzig Minuten Verspätung.|Unfortunately the train is twenty minutes late.
Könnten Sie mir bitte helfen?|Could you help me, please?
Ich interessiere mich für die Wohnung in der Goethestraße.|I'm interested in the flat on Goethestraße.
Am Samstag feiern wir den Geburtstag meiner Mutter.|On Saturday we're celebrating my mother's birthday.
Ich suche eine Arbeit als Krankenpfleger.|I'm looking for a job as a nurse.
Wir treffen uns um sieben vor dem Kino.|We're meeting at seven in front of the cinema.
Die Heizung funktioniert seit Montag nicht.|The heating hasn't worked since Monday.`,
B1: `Obwohl es geregnet hat, sind wir spazieren gegangen.|Although it rained, we went for a walk.
Ich würde gern einen Termin für nächste Woche vereinbaren.|I would like to make an appointment for next week.
Seit ich in Deutschland lebe, habe ich viele neue Freunde gefunden.|Since I have lived in Germany, I have found lots of new friends.
Die Stelle, für die ich mich bewerbe, ist in Dresden.|The job I'm applying for is in Dresden.
Wenn ich mehr Zeit hätte, würde ich einen Sprachkurs machen.|If I had more time, I would take a language course.
Es ist wichtig, die Mülltrennung ernst zu nehmen.|It is important to take waste separation seriously.
Meiner Meinung nach sollten die Geschäfte länger geöffnet sein.|In my opinion the shops should be open longer.
Nachdem ich die E-Mail gelesen hatte, rief ich sofort an.|After I had read the e-mail, I called immediately.
Ich bin mit der Reparatur leider nicht zufrieden.|Unfortunately I'm not satisfied with the repair.
Der Vertrag wurde letzte Woche unterschrieben.|The contract was signed last week.`
};
for (const k in dictation) dictation[k] = dictation[k].split('\n').map(l => { const [nl, en] = l.split('|'); return { nl, en }; });

const dialogues = [
{ id: 'treppenhaus', level: 'A1', title: 'In the stairwell', who: ['Frau Becker', 'Daniel'], lines: [
[0, 'Guten Tag! Sind Sie neu hier?'], [1, 'Ja, ich wohne seit Montag im dritten Stock. Ich heiße Daniel Costa.'],
[0, 'Freut mich! Ich bin Helga Becker. Ich wohne direkt unter Ihnen.'], [1, 'Freut mich auch, Frau Becker.'],
[0, 'Woher kommen Sie, Herr Costa?'], [1, 'Ich komme aus Portugal, aus Porto. Und Sie? Sind Sie aus Leipzig?'],
[0, 'Ja, ich wohne schon vierzig Jahre in diesem Haus. Was machen Sie beruflich?'], [1, 'Ich bin Krankenpfleger. Ich arbeite im Krankenhaus hier in der Nähe.'],
[0, 'Ach, schön! Und Sie sprechen schon gut Deutsch.'], [1, 'Danke, aber ich lerne noch. Ich mache einen Deutschkurs.'],
[0, 'Sagen wir doch du! Ich bin Helga.'], [1, 'Gern! Ich bin Daniel.'],
[0, 'Hast du schon einen Termin beim Bürgeramt? Die Anmeldung ist wichtig.'], [1, 'Ja, am Donnerstag um neun Uhr. Was brauche ich dafür?'],
[0, 'Deinen Pass und die Wohnungsgeberbestätigung vom Vermieter.'], [1, 'Super, danke für die Hilfe!'],
[0, 'Gern geschehen. Bis bald, Daniel!'], [1, 'Tschüss, Helga!']],
qs: [['Where does Daniel live?', 'On the third floor|On the ground floor|Next door to the house', 0], ['What is Daniel\'s job?', 'Teacher|Nurse|Doctor', 1], ['When is his appointment at the Bürgeramt?', 'Monday at nine|Thursday at nine|Thursday at ten', 1], ['What does he need for the registration?', 'His passport and a form from the landlord|Only his passport|A photo and money', 0]] },
{ id: 'markt', level: 'A1', title: 'At the market', who: ['Verkäuferin', 'Amira'], lines: [
[0, 'Guten Morgen! Was darf es sein?'], [1, 'Guten Morgen. Ich hätte gern ein Kilo Tomaten.'],
[0, 'Gern. Sonst noch etwas?'], [1, 'Ja, ich brauche auch Kartoffeln. Was kosten die Kartoffeln?'],
[0, 'Zwei Euro das Kilo. Die sind ganz frisch, aus der Region.'], [1, 'Dann nehme ich zwei Kilo. Haben Sie auch Erdbeeren?'],
[0, 'Nein, leider nicht. Die Erdbeeren sind heute schon aus. Aber die Äpfel sind sehr gut.'], [1, 'Gut, dann nehme ich sechs Äpfel.'],
[0, 'Möchten Sie eine Tüte?'], [1, 'Nein danke, ich habe einen Korb dabei.'],
[0, 'Prima. Das macht zusammen neun Euro achtzig.'], [1, 'Kann ich mit Karte zahlen?'],
[0, 'Tut mir leid, nur bar.'], [1, 'Kein Problem. Hier sind zehn Euro.'],
[0, 'Und zwanzig Cent zurück. Vielen Dank und ein schönes Wochenende!'], [1, 'Danke, Ihnen auch!']],
qs: [['How many kilos of potatoes does Amira buy?', 'One|Two|Six', 1], ['Why doesn\'t she buy strawberries?', 'They are too expensive|They are sold out|They are not fresh', 1], ['How does she pay?', 'By card|In cash|With her phone', 1], ['How much change does she get?', '20 cents|80 cents|2 euros', 0]] },
{ id: 'besichtigung', level: 'A1', title: 'The flat viewing', who: ['Herr Wagner', 'Lina'], lines: [
[0, 'Guten Tag! Sie sind Frau Nowak, richtig?'], [1, 'Ja, genau. Guten Tag, Herr Wagner.'],
[0, 'Kommen Sie rein. Hier ist der Flur. Links ist das Bad, rechts ist die Küche.'], [1, 'Oh, die Küche ist schön! Ist der Herd neu?'],
[0, 'Ja, der Herd und der Kühlschrank sind neu. Und hier ist das Wohnzimmer.'], [1, 'Das Wohnzimmer ist schön hell. Hat die Wohnung einen Balkon?'],
[0, 'Ja, der Balkon ist neben dem Schlafzimmer.'], [1, 'Wie hoch ist die Miete?'],
[0, 'Die Kaltmiete ist 520 Euro. Dazu kommen 130 Euro Nebenkosten.'], [1, 'Und die Kaution?'],
[0, 'Drei Monatsmieten, also 1560 Euro.'], [1, 'Ab wann ist die Wohnung frei?'],
[0, 'Ab dem ersten Mai. Sie können am ersten Mai einziehen.'], [1, 'Super. Darf ich ein Haustier haben? Ich habe eine Katze.'],
[0, 'Eine Katze ist kein Problem.'], [1, 'Toll! Ich möchte die Wohnung gern nehmen.'],
[0, 'Schön! Dann schicke ich Ihnen den Mietvertrag per E-Mail.']],
qs: [['Where is the bathroom?', 'On the left|On the right|Next to the bedroom', 0], ['What is new in the kitchen?', 'The cooker and the fridge|The table|The window', 0], ['How much are the Nebenkosten?', '130 euros|520 euros|1560 euros', 0], ['When can Lina move in?', 'On 1 March|On 1 May|Today', 1]] },
{ id: 'praxis', level: 'A1', title: 'An appointment at the practice', who: ['Praxis', 'Amira'], lines: [
[0, 'Praxis Dr. Klein, Sie sprechen mit Frau Roth. Was kann ich für Sie tun?'], [1, 'Guten Morgen, hier ist Amira Haddad. Ich bin krank und brauche einen Termin.'],
[0, 'Was haben Sie denn?'], [1, 'Ich habe seit gestern Fieber und starke Halsschmerzen.'],
[0, 'Sind Sie schon Patientin bei uns?'], [1, 'Ja, ich bin seit März Patientin bei Dr. Klein.'],
[0, 'Gut. Können Sie heute um halb elf kommen?'], [1, 'Um halb elf? Ja, das passt.'],
[0, 'Bringen Sie bitte Ihre Versichertenkarte mit.'], [1, 'Natürlich. Ich brauche auch eine Krankschreibung für meinen Arbeitgeber.'],
[0, 'Das ist kein Problem. Das macht Dr. Klein.'], [1, 'Wo ist die Praxis genau?'],
[0, 'In der Bahnhofstraße 12, im zweiten Stock. Neben der Apotheke.'], [1, 'Vielen Dank. Bis später!'],
[0, 'Bis später, Frau Haddad. Gute Besserung!']],
qs: [['What is wrong with Amira?', 'A headache|A temperature and a sore throat|Stomach ache', 1], ['When is the appointment?', '10:30|11:30|10:00', 0], ['What must she bring?', 'Her health insurance card|Her passport|Money', 0], ['Where is the practice?', 'Next to the pharmacy|Next to the station|Above a bakery', 0]] },
{ id: 'baeckerei', level: 'A1', title: 'At the bakery', who: ['Bäcker', 'Kundin'], lines: [
[0, 'Guten Morgen! Bitte schön?'], [1, 'Guten Morgen. Vier Brötchen, bitte.'], [0, 'Normale oder Vollkorn?'],
[1, 'Zwei normale und zwei Vollkorn. Und ein Stück Apfelkuchen.'], [0, 'Gern. Sonst noch etwas?'], [1, 'Nein, das ist alles. Was macht das?'],
[0, 'Das macht fünf Euro vierzig.'], [1, 'Hier, bitte. Mit Karte geht das?'], [0, 'Ja, natürlich. Halten Sie die Karte einfach hier dran.'], [1, 'Danke. Schönen Tag noch!']],
qs: [['How many bread rolls does the customer buy?', 'Two|Four|Six', 1], ['What else does she buy?', 'A piece of apple cake|A loaf of bread|Coffee', 0], ['How does she pay?', 'By card|In cash|She doesn\'t pay', 0]] },
{ id: 'weg', level: 'A1', title: 'Asking the way', who: ['Passant', 'Daniel'], lines: [
[1, 'Entschuldigung, wo ist hier das Bürgeramt?'], [0, 'Das Bürgeramt? Das ist nicht weit. Gehen Sie hier geradeaus bis zur Ampel.'],
[1, 'Bis zur Ampel, gut.'], [0, 'Dann gehen Sie links in die Goethestraße. Das Bürgeramt ist auf der rechten Seite, neben der Post.'],
[1, 'Ist es weit zu Fuß?'], [0, 'Nein, nur fünf Minuten.'], [1, 'Vielen Dank!'], [0, 'Gern geschehen. Einen schönen Tag noch!']],
qs: [['Where does Daniel want to go?', 'To the post office|To the Bürgeramt|To the station', 1], ['Where must he turn left?', 'At the traffic lights|At the church|At the post office', 0], ['How far is it?', 'Five minutes on foot|Fifteen minutes|Too far to walk', 0]] }
];

const pairs = [
['Miete', 'Mitte', 'long ie vs short i'], ['Staat', 'Stadt', 'long a vs short a'], ['Ofen', 'offen', 'long o vs short o'], ['schon', 'schön', 'o vs ö'],
['Mutter', 'Mütter', 'u vs ü'], ['Bruder', 'Brüder', 'u vs ü'], ['Apfel', 'Äpfel', 'a vs ä'], ['Wein', 'Wien', 'ei vs ie'],
['Kirche', 'Kirsche', 'ch vs sch'], ['Zoo', 'so', 'z vs s'], ['wir', 'vier', 'w vs v (= f)'], ['bitte', 'bitter', '-e vs -er'],
['lesen', 'lösen', 'e vs ö'], ['Tier', 'Tür', 'ie vs ü'], ['Kuchen', 'Küchen', 'u vs ü'], ['Bach', 'Bauch', 'a vs au']
];

const sounds = [
{ s: 'ü', tip: 'Say "ee" as in "see" and round your lips tightly as for "oo", without moving your tongue.', w: 'über|Tür|müde|Küche|fünf|Brüder' },
{ s: 'ö', tip: 'Say "e" as in "bed" (or "ay") and round your lips. Like French "peu".', w: 'schön|hören|Brötchen|möchte|zwölf|Köln' },
{ s: 'ä', tip: 'Like the e in "bed". Long ä (Käse) is like a long, open "eh".', w: 'Äpfel|Käse|Mädchen|spät|Bäckerei' },
{ s: 'ch (ich)', tip: 'After i, e, ä, ö, ü, ei, eu and consonants: a soft hiss at the front of the mouth, like a whispered "h" in "huge". Never "k", never "sh".', w: 'ich|nicht|Milch|Küche|sprechen|München' },
{ s: 'ch (ach)', tip: 'After a, o, u, au: a rough sound at the back of the throat, like Scottish "loch".', w: 'acht|Buch|noch|auch|machen|Woche' },
{ s: 'r', tip: 'At the start of a syllable: a soft gargle at the back of the throat. After a vowel it becomes a vowel-like "a": Bier sounds like "bee-a".', w: 'rot|Reise|Brot|hier|Uhr|Termin' },
{ s: 'z / tz', tip: 'Always "ts", as in "cats". Also at the start of a word.', w: 'zehn|Zimmer|Zeit|Platz|jetzt|Arzt' },
{ s: 'w', tip: 'German w is English "v".', w: 'wohnen|Wasser|was|wie|Wohnung|Wein' },
{ s: 'v', tip: 'Usually like English "f": vier, Vater. In some loan words like English "v": Vase, Klavier.', w: 'vier|viel|Vater|vorne|Vermieter' },
{ s: 'ei / ie', tip: 'Read the second letter: ei sounds like "eye", ie like "ee".', w: 'ein|Zeit|drei|Miete|Brief|wie' },
{ s: 'eu / äu', tip: 'Both sound like "oy" in "boy".', w: 'neu|heute|Leute|Deutsch|Häuser|Bäume' },
{ s: 'sch, sp, st', tip: 'sch = English "sh". At the start of a word, sp and st are said "shp" and "sht".', w: 'Schule|schön|sprechen|Straße|Stadt|Stock' },
{ s: '-er / -e', tip: 'A final -er sounds like a short, dark "a" (Lehrer: "lay-ra"). A final -e is a short, weak "uh" (bitte). Don\'t drop it.', w: 'Lehrer|Vater|Zimmer|bitte|Miete|heute' },
{ s: 'b d g at the end', tip: 'At the end of a syllable b, d and g sound like p, t and k: Tag ("tak"), und ("unt"), halb ("halp"). -ig at the end sounds like "ich".', w: 'Tag|und|halb|Abend|Bad|richtig' }
];

// Reading texts. Gloss: word:meaning; separated by ;
const T = (id, level, title, text, gloss, qs) => ({ id, level, title, text, gloss: Object.fromEntries(gloss.split(';').map(p => p.split(':').map(s => s.trim())).filter(p => p[0])), qs });
const texts = [
T('leipzig', 'A1', 'Mein erster Monat in Leipzig', `Ich heiße Amira und ich komme aus Syrien. Seit einem Monat wohne ich in Leipzig. Ich wohne in einer kleinen Wohnung im Osten der Stadt. Die Wohnung ist nicht groß, aber hell und ruhig.
In der ersten Woche hatte ich viele Termine. Zuerst war ich beim Bürgeramt. Dort habe ich mich angemeldet. Danach habe ich ein Konto bei der Bank eröffnet. Für die Arbeit brauche ich auch eine Steuer-ID. Sie kommt mit der Post.
Jetzt mache ich jeden Vormittag einen Deutschkurs. Mein Lehrer heißt Herr Schulz. Er ist sehr nett und spricht langsam. In meinem Kurs sind Menschen aus zwölf Ländern. Nachmittags lerne ich zu Hause oder ich gehe in die Bibliothek. Deutsch ist schwer, aber ich lerne jeden Tag zehn neue Wörter.`,
`heiße:am called (heißen);syrien:Syria;einem:one, a;monat:month;osten:east;stadt:town, city;ersten:first;woche:week;hatte:had (haben);viele:many;war:was (sein);beim:at the;dort:there;habe … angemeldet:registered (sich anmelden);angemeldet:registered (sich anmelden);mich:myself;danach:after that;bank:bank;eröffnet:opened (eröffnen);arbeit:work, job;jetzt:now;vormittag:morning (until noon);sehr:very;spricht:speaks (sprechen);menschen:people;ländern:countries (das Land);nachmittags:in the afternoon;zu hause:at home;bibliothek:library;neue:new;wörter:words`,
[['Where is Amira from?', 'Syria|Portugal|Poland', 0], ['What is her flat like?', 'Big and quiet|Small, bright and quiet|Small and dark', 1], ['How does the Steuer-ID arrive?', 'By post|By e-mail|At the bank', 0], ['How many countries are the people in her course from?', 'Ten|Twelve|Twenty', 1]]),
T('einkaufen', 'A1', 'Einkaufen in Deutschland', `In Deutschland sind die Geschäfte am Sonntag geschlossen. Nur Bäckereien, Tankstellen und Geschäfte im Bahnhof sind manchmal geöffnet. Am Samstag sind die Supermärkte deshalb oft sehr voll.
Viele Deutsche kaufen im Discounter ein. Dort ist das Essen meistens günstig. Frisches Obst und Gemüse gibt es auch auf dem Wochenmarkt.
Für viele Flaschen und Dosen bezahlt man Pfand: meistens 25 Cent. Die leeren Flaschen bringt man zurück in den Supermarkt. Dort gibt es einen Automaten. Er druckt einen Bon, und an der Kasse bekommt man das Geld zurück.
Wichtig: Bringen Sie eine Tasche mit! Plastiktüten kosten Geld. Und nicht überall kann man mit Karte bezahlen. Haben Sie also immer ein bisschen Bargeld dabei.`,
`nur:only;bäckereien:bakeries (die Bäckerei);tankstellen:petrol stations;bahnhof:station;supermärkte:supermarkets;deshalb:that's why;oft:often;deutsche:Germans;kaufen … ein:shop (einkaufen);discounter:discount supermarket;essen:food;meistens:mostly;frisches:fresh;wochenmarkt:weekly market;dosen:cans;bezahlt:pays (bezahlen);man:you, one (people in general);bringt:brings;automaten:machine;druckt:prints;bon:receipt, slip;geld:money;bringen … mit:bring along (mitbringen);plastiktüten:plastic bags;überall:everywhere;also:so;dabei:with you`,
[['When are most shops closed?', 'On Saturday|On Sunday|On Monday morning', 1], ['How much is the Pfand on many bottles?', '15 cents|25 cents|1 euro', 1], ['Where do you get your money back?', 'At the till|At the machine|At the Bürgeramt', 0], ['What should you always have with you?', 'A bag and a little cash|A credit card|A plastic bag', 0]]),
T('wohnung', 'A1', 'Eine Wohnung finden', `In großen Städten wie Berlin, München oder Leipzig ist es schwer, eine Wohnung zu finden. Viele Menschen suchen im Internet. Für eine schöne Wohnung kommen oft zwanzig oder dreißig Leute zur Besichtigung.
In einer Wohnungsanzeige stehen viele Abkürzungen. „3 ZKB" bedeutet: drei Zimmer, Küche, Bad. Die Kaltmiete ist die Miete ohne Heizung und Wasser. Diese Kosten heißen Nebenkosten. Kaltmiete und Nebenkosten zusammen sind die Warmmiete.
Viele junge Leute wohnen in einer WG, einer Wohngemeinschaft. Jeder hat ein eigenes Zimmer, aber die Küche und das Bad teilt man.
In jedem Haus gibt es eine Hausordnung. Dort steht zum Beispiel: Von 22 bis 6 Uhr ist Nachtruhe. Auch die Mülltrennung ist wichtig: Papier kommt in die blaue Tonne, Verpackungen in die gelbe Tonne und Bioabfall in die braune Tonne.`,
`großen:big;städten:towns, cities (die Stadt);zu finden:to find;internet:internet;schöne:nice, beautiful;leute:people;wohnungsanzeige:flat advert;stehen:are (written);abkürzungen:abbreviations;bedeutet:means;wasser:water;diese:these;kosten:costs;heißen:are called;warmmiete:total rent incl. heating;junge:young;wohngemeinschaft:shared flat;jeder:everyone;jedem:every;steht:it says;zum beispiel:for example;papier:paper;blaue:blue;verpackungen:packaging;gelbe:yellow;bioabfall:organic waste;braune:brown`,
[['How many people often come to a viewing?', 'Two or three|Twenty or thirty|Two hundred', 1], ['What does "3 ZKB" mean?', 'Three rooms, kitchen, bathroom|Three bathrooms|Third floor, kitchen, balcony', 0], ['What is shared in a WG?', 'The bedrooms|The kitchen and the bathroom|Nothing', 1], ['Where does paper go?', 'In the blue bin|In the yellow bin|In the brown bin', 0]]),
T('krank', 'A1', 'Krank in Deutschland', `In Deutschland hat fast jeder Mensch einen Hausarzt. Wenn man krank ist, geht man zuerst zum Hausarzt. Für einen Termin ruft man in der Praxis an. Manche Praxen haben auch eine offene Sprechstunde: Dann kann man ohne Termin kommen, muss aber oft lange warten.
Zum Arzt muss man immer die Versichertenkarte von der Krankenkasse mitbringen. Ist man krank und kann nicht arbeiten, bekommt man eine Krankschreibung. Ab dem vierten Tag braucht der Arbeitgeber dieses Papier, manche Firmen schon ab dem ersten Tag. Heute schickt die Praxis die Krankschreibung meistens direkt an die Krankenkasse.
Medikamente bekommt man in der Apotheke. Für manche Medikamente braucht man ein Rezept vom Arzt.
Am Abend und am Wochenende sind die Praxen geschlossen. Dann hilft der ärztliche Bereitschaftsdienst unter der Nummer 116 117. Im Notfall, zum Beispiel bei einem Unfall, ruft man sofort die 112 an.`,
`jeder:every;mensch:person;wenn:when, if;geht:goes;zum:to the;manche:some;praxen:practices (die Praxis);offene:open;lange:a long time;immer:always;von der:from the;vierten:fourth;firmen:companies;ersten:first;direkt:directly;ärztliche:medical;bereitschaftsdienst:on-call service;unter der nummer:on the number;nummer:number;bei:in case of`,
[['Who do you usually see first when you are ill?', 'Your GP (Hausarzt)|The hospital|The pharmacy', 0], ['What must you always bring to the doctor?', 'Your health insurance card|Your passport|Your rental contract', 0], ['What do you call at night or at the weekend?', '112|116 117|110', 1], ['When do you call 112?', 'In an emergency|For an appointment|For a sick note', 0]])
];

const writing = [
{ level: 'A1', title: 'Introduce yourself', prompt: 'Schreiben Sie 5–6 Sätze über sich: Name, Land, seit wann Sie wo wohnen, Arbeit, Familie oder Hobbys.', model: 'Hallo! Ich heiße Daniel Costa und ich komme aus Portugal. Seit März wohne ich in Leipzig. Ich bin Krankenpfleger und arbeite im Krankenhaus. Ich bin verheiratet und habe eine Tochter. In meiner Freizeit spiele ich gern Fußball.' },
{ level: 'A1', title: 'A shopping message', prompt: 'Sie gehen heute einkaufen. Schreiben Sie Ihrer Mitbewohnerin eine Nachricht: Was brauchen Sie? Wie viel? Fragen Sie, ob sie auch etwas braucht.', model: 'Hallo Sara,\nich gehe gleich einkaufen. Wir brauchen Milch, ein Brot, sechs Eier und ein Kilo Kartoffeln. Ich kaufe auch einen Käse. Brauchst du noch etwas?\nLiebe Grüße\nAmira' },
{ level: 'A1', title: 'Answering a flat advert', prompt: 'Sie lesen eine Anzeige: „2-Zimmer-Wohnung, 55 m², Balkon, Kaltmiete 480 €, ab 1. Juni frei." Schreiben Sie dem Vermieter eine E-Mail: Stellen Sie sich vor, fragen Sie nach den Nebenkosten und bitten Sie um einen Besichtigungstermin.', model: 'Sehr geehrter Herr Wagner,\nich interessiere mich für Ihre Wohnung. Ich heiße Lina Nowak, ich bin 29 Jahre alt und arbeite als Grafikerin. Wie hoch sind die Nebenkosten? Darf ich die Wohnung besichtigen? Ich habe am Montag und am Mittwoch Zeit.\nMit freundlichen Grüßen\nLina Nowak' },
{ level: 'A1', title: 'Calling in sick by message', prompt: 'Sie sind krank. Schreiben Sie Ihrem Chef eine kurze Nachricht: Was haben Sie? Sie können heute nicht kommen. Sie gehen zum Arzt.', model: 'Guten Morgen Herr Lang,\nleider bin ich krank. Ich habe Fieber und Halsschmerzen. Ich kann heute nicht zur Arbeit kommen. Um halb elf habe ich einen Termin beim Arzt. Die Krankschreibung schicke ich Ihnen später.\nViele Grüße\nAmira Haddad' },
{ level: 'A1', title: 'A postcard from a trip', prompt: 'Sie sind ein Wochenende in Dresden. Schreiben Sie einer Freundin eine Karte: Wo sind Sie? Was machen Sie? Wie ist es?', model: 'Liebe Helga,\nviele Grüße aus Dresden! Die Stadt ist wunderschön. Heute besichtige ich die Frauenkirche und am Abend esse ich in einem kleinen Restaurant. Das Wetter ist leider kalt, aber sonnig. Am Sonntag fahre ich zurück.\nBis bald!\nDaniel' },
{ level: 'A1', title: 'An invitation', prompt: 'Sie machen am Samstag eine kleine Party. Schreiben Sie Ihren Nachbarn eine Einladung: Was? Wann? Wo? Bitten Sie um eine Antwort.', model: 'Liebe Nachbarn,\nam Samstag mache ich eine kleine Einweihungsparty. Sie beginnt um 19 Uhr in meiner Wohnung im dritten Stock. Es gibt Essen und Getränke. Ich freue mich auf euch! Bitte sagt mir bis Donnerstag Bescheid.\nViele Grüße\nDaniel (3. Stock)' }
];

const roleplays = [
{ id: 'treppenhaus', level: 'A1', title: 'Meeting a neighbour', role: 'You are Helga Becker, 68, a friendly retired teacher who lives in a block of flats in Leipzig. You meet the learner, who has just moved in, in the stairwell. Use Sie at first; after a few turns offer du ("Sagen wir doch du!"). Ask where they come from, what they do and if they have registered at the Bürgeramt.', start: 'Guten Tag! Sind Sie neu hier im Haus?' },
{ id: 'markt', level: 'A1', title: 'At the market', role: 'You are a friendly market seller at the Saturday market in Leipzig selling fruit and vegetables. Take the learner\'s order, ask how much they want, say that the strawberries are sold out, and handle payment: cash only.', start: 'Guten Morgen! Was darf es sein?' },
{ id: 'besichtigung', level: 'A1', title: 'A flat viewing', role: 'You are Herr Wagner, a landlord showing a two-room flat in Leipzig (Kaltmiete 520 €, Nebenkosten 130 €, Kaution three months\' rent, free from 1 May, balcony, new kitchen). Answer the learner\'s questions and ask about them: job, pets, when they want to move in. Use Sie.', start: 'Guten Tag! Kommen Sie rein. Haben Sie die Wohnung gut gefunden?' },
{ id: 'praxis', level: 'A1', title: 'Calling the doctor\'s practice', role: 'You are Frau Roth, the receptionist at Dr. Klein\'s GP practice in Leipzig. The learner calls for an appointment. Ask what the problem is, since when, whether they are already a patient, offer a time today, and remind them to bring their Versichertenkarte. Use Sie.', start: 'Praxis Dr. Klein, guten Morgen. Was kann ich für Sie tun?' },
{ id: 'frei', level: 'all', title: 'Free conversation', role: 'You are a friendly German conversation partner from Leipzig. Talk about the learner\'s day, interests and plans, and share small things about yourself. Use du.', start: 'Hallo! Erzähl mal, was hast du heute gemacht?' }
];

const resources = [
{ g: 'Grammar & dictionaries', items: [
['Duden', 'https://www.duden.de/', 'The standard German dictionary: spelling, articles (der/die/das), plurals and pronunciation. Settle any article doubt here.'],
['DWDS', 'https://www.dwds.de/', 'Free German dictionary with example sentences from real texts and word frequency.'],
['dict.cc', 'https://www.dict.cc/', 'Quick German–English dictionary with many phrases.'],
['Forvo – German', 'https://forvo.com/languages/de/', 'Native speakers pronouncing individual words.'],
['Wiktionary', 'https://en.wiktionary.org/wiki/Category:German_language', 'Free, with full conjugation and declension tables.']]},
{ g: 'Free courses', items: [
['DW Learn German', 'https://learngerman.dw.com/', 'Deutsche Welle\'s free courses from A1 to C1, including the video series "Nicos Weg". Excellent alongside this app.'],
['VHS-Lernportal', 'https://www.vhs-lernportal.de/', 'Free online German courses from the adult education centres (Volkshochschulen), A1–B1, built for people living in Germany.']]},
{ g: 'Listening & reading', items: [
['nachrichtenleicht', 'https://www.nachrichtenleicht.de/', 'News in easy German from Deutschlandfunk, with audio. Ideal from late A2.'],
['ARD Mediathek', 'https://www.ardmediathek.de/', 'German public TV on demand. Switch on German subtitles from B1.'],
['Deutsch perfekt', 'https://www.deutsch-perfekt.com/', 'Magazine for German learners, with texts at different levels.']]},
{ g: 'Integration & exams', items: [
['BAMF – Integration courses', 'https://www.bamf.de/', 'Federal Office for Migration and Refugees: information about integration courses (Integrationskurs), the DTZ and the "Leben in Deutschland" test.'],
['Leben in Deutschland: online test', 'https://oet.bamf.de/', 'The official practice tool with all questions of the "Leben in Deutschland" test and the Einbürgerungstest.'],
['Goethe-Zertifikat B1', 'https://www.goethe.de/de/spr/prf/prf/gzb1.html', 'Information and free practice material for the Goethe B1 exam.'],
['telc', 'https://www.telc.net/', 'telc Deutsch B1 and the DTZ (Deutsch-Test für Zuwanderer): information and practice tests.']]},
{ g: 'Speaking practice', items: [
['Your Volkshochschule (VHS)', 'https://www.volkshochschule.de/', 'Many VHS and libraries run free or cheap conversation groups (Sprachcafé). Nothing beats regular real conversation.'],
['italki', 'https://www.italki.com/', 'Paid one-to-one tutors and cheaper community tutors.'],
['Anki', 'https://apps.ankiweb.net/', 'If you outgrow this app\'s word lists, build your own decks from what you read.']]}
];


// The course spine: each unit = one dialogue + one text; its words come from them, in the sentences where they appear.
const U = (id, level, title, en, goal, dlg, text, gram, rp, write, culture, src) => ({ id, level, title, en, goal, dlg, text, gram, rp, write, culture,
  words: src.trim().split('\n').map(l => word(l, { deck: id })) });
const units = [
U('u1', 'A1', 'Ankommen', 'Arriving', 'Introduce yourself, say where you come from, live and work, and ask others the same.', 'treppenhaus', 'leipzig', ['praesens', 'wfragen', 'artikel'], 'treppenhaus', 0,
'Germans shake hands when they meet someone new and say their surname at work ("Becker"). Neighbours, colleagues and officials use Sie and Herr/Frau + surname. Switching to du is usually offered by the older person or the one higher up: "Sagen wir doch du!" Within 14 days of moving in you must register your address at the Bürgeramt (Anmeldung), with your passport and the Wohnungsgeberbestätigung from your landlord.', `
neu|new|Guten Tag! Sind Sie [neu] hier?|Hello! Are you new here?
wohnen|to live (somewhere)|Ja, ich [wohne] seit Montag im dritten Stock.|Yes, I've lived on the third floor since Monday.
der Stock|floor, storey|Ja, ich wohne seit Montag im dritten [Stock].|Yes, I've lived on the third floor since Monday.
heißen|to be called|Ich [heiße] Daniel Costa.|My name is Daniel Costa.
Freut mich!|Nice to meet you!|[Freut mich]! Ich bin Helga Becker.|Nice to meet you! I'm Helga Becker.
unter|under, below|Ich wohne direkt [unter] Ihnen.|I live right below you.
woher|where from|[Woher] kommen Sie, Herr Costa?|Where are you from, Mr Costa?
kommen aus|to come from|Ich [komme aus] Portugal, aus Porto.|I come from Portugal, from Porto.
schon|already; (for) as long as|Ja, ich wohne [schon] vierzig Jahre in diesem Haus.|Yes, I've lived in this building for forty years.
das Haus|house, building|Ja, ich wohne schon vierzig Jahre in diesem [Haus].|Yes, I've lived in this building for forty years.
das Jahr|year|Ja, ich wohne schon vierzig [Jahre] in diesem Haus.|Yes, I've lived in this building for forty years.
beruflich|for work, professionally|Was machen Sie [beruflich]?|What do you do for a living?
der Krankenpfleger|nurse (male)|Ich bin [Krankenpfleger].|I'm a nurse.
arbeiten|to work|Ich [arbeite] im Krankenhaus hier in der Nähe.|I work at the hospital near here.
das Krankenhaus|hospital|Ich arbeite im [Krankenhaus] hier in der Nähe.|I work at the hospital near here.
in der Nähe|nearby|Ich arbeite im Krankenhaus hier [in der Nähe].|I work at the hospital near here.
sprechen|to speak|Und Sie [sprechen] schon gut Deutsch.|And you already speak good German.
lernen|to learn|Danke, aber ich [lerne] noch.|Thanks, but I'm still learning.
der Deutschkurs|German course|Ich mache einen [Deutschkurs].|I'm doing a German course.
Sagen wir doch du!|Let's use du! (first names)|[Sagen wir doch du]! Ich bin Helga.|Let's use du! I'm Helga.
der Termin|appointment|Hast du schon einen [Termin] beim Bürgeramt?|Have you got an appointment at the Bürgeramt yet?
das Bürgeramt|citizens' office (address registration)|Hast du schon einen Termin beim [Bürgeramt]?|Have you got an appointment at the Bürgeramt yet?
die Anmeldung|registration (of your address)|Die [Anmeldung] ist wichtig.|The registration is important.
wichtig|important|Die Anmeldung ist [wichtig].|The registration is important.
brauchen|to need|Was [brauche] ich dafür?|What do I need for it?
der Pass|passport|Deinen [Pass] und die Wohnungsgeberbestätigung vom Vermieter.|Your passport and the confirmation form from the landlord.
der Vermieter|landlord|Deinen Pass und die Wohnungsgeberbestätigung vom [Vermieter].|Your passport and the confirmation form from the landlord.
Gern geschehen.|You're welcome.|[Gern geschehen]. Bis bald, Daniel!|You're welcome. See you soon, Daniel!
Bis bald!|See you soon!|Gern geschehen. [Bis bald], Daniel!|You're welcome. See you soon, Daniel!
seit|since; for (time)|[Seit] einem Monat wohne ich in Leipzig.|I've lived in Leipzig for a month.
die Wohnung|flat, apartment|Ich wohne in einer kleinen [Wohnung] im Osten der Stadt.|I live in a small flat in the east of the city.
klein|small|Ich wohne in einer [kleinen] Wohnung im Osten der Stadt.|I live in a small flat in the east of the city.
groß|big|Die Wohnung ist nicht [groß], aber hell und ruhig.|The flat isn't big, but it's bright and quiet.
hell|bright, light|Die Wohnung ist nicht groß, aber [hell] und ruhig.|The flat isn't big, but it's bright and quiet.
ruhig|quiet, calm|Die Wohnung ist nicht groß, aber hell und [ruhig].|The flat isn't big, but it's bright and quiet.
das Konto|bank account|Danach habe ich ein [Konto] bei der Bank eröffnet.|After that I opened an account at the bank.
die Steuer-ID|tax ID number|Für die Arbeit brauche ich auch eine [Steuer-ID].|For work I also need a tax ID.
die Post|post, mail; post office|Sie kommt mit der [Post].|It comes by post.
der Lehrer|teacher (male)|Mein [Lehrer] heißt Herr Schulz.|My teacher is called Mr Schulz.
nett|nice, kind|Er ist sehr [nett] und spricht langsam.|He is very nice and speaks slowly.
langsam|slow(ly)|Er ist sehr nett und spricht [langsam].|He is very nice and speaks slowly.
das Land|country|In meinem Kurs sind Menschen aus zwölf [Ländern].|In my course there are people from twelve countries.
schwer|difficult; heavy|Deutsch ist [schwer], aber ich lerne jeden Tag zehn neue Wörter.|German is difficult, but I learn ten new words every day.
jeden Tag|every day|Deutsch ist schwer, aber ich lerne [jeden Tag] zehn neue Wörter.|German is difficult, but I learn ten new words every day.`),

U('u2', 'A1', 'Einkaufen', 'Shopping', 'Buy food at the market and in shops, ask for prices and amounts, and pay.', 'markt', 'einkaufen', ['akkusativ', 'moechte', 'plural'], 'markt', 1,
'Most shops are closed on Sundays and public holidays (the Ladenschluss). Many places, especially markets, bakeries and small cafés, still prefer cash, so always carry some. Bring your own bag: plastic bags cost money. Bottles with a Pfand logo (25 cents for most single-use bottles and cans) go back into the machine in the supermarket.', `
Was darf es sein?|What would you like? (in a shop)|Guten Morgen! [Was darf es sein]?|Good morning! What would you like?
ich hätte gern|I'd like|[Ich hätte gern] ein Kilo Tomaten.|I'd like a kilo of tomatoes.
das Kilo|kilo|Ich hätte gern ein [Kilo] Tomaten.|I'd like a kilo of tomatoes.
die Tomate|tomato|Ich hätte gern ein Kilo [Tomaten].|I'd like a kilo of tomatoes.
Sonst noch etwas?|Anything else?|Gern. [Sonst noch etwas]?|Certainly. Anything else?
die Kartoffel|potato|Ja, ich brauche auch [Kartoffeln].|Yes, I need potatoes too.
kosten|to cost|Was [kosten] die Kartoffeln?|How much are the potatoes?
frisch|fresh|Die sind ganz [frisch], aus der Region.|They're very fresh, from the region.
nehmen|to take|Dann [nehme] ich zwei Kilo.|Then I'll take two kilos.
die Erdbeere|strawberry|Haben Sie auch [Erdbeeren]?|Do you have strawberries too?
leider|unfortunately|Nein, [leider] nicht.|No, unfortunately not.
aus sein|to be sold out|Die Erdbeeren sind heute schon [aus].|The strawberries are already sold out today.
der Apfel|apple|Aber die [Äpfel] sind sehr gut.|But the apples are very good.
die Tüte|bag (paper or plastic)|Möchten Sie eine [Tüte]?|Would you like a bag?
der Korb|basket|Nein danke, ich habe einen [Korb] dabei.|No thanks, I've got a basket with me.
dabeihaben|to have with you|Nein danke, ich [habe] einen Korb [dabei].|No thanks, I've got a basket with me.
zusammen|together, altogether|Prima. Das macht [zusammen] neun Euro achtzig.|Great. That comes to nine euros eighty altogether.
zahlen|to pay|Kann ich mit Karte [zahlen]?|Can I pay by card?
die Karte|card|Kann ich mit [Karte] zahlen?|Can I pay by card?
Tut mir leid.|I'm sorry.|[Tut mir leid], nur bar.|I'm sorry, cash only.
bar|in cash|Tut mir leid, nur [bar].|I'm sorry, cash only.
zurück|back|Und zwanzig Cent [zurück].|And twenty cents change.
Schönes Wochenende!|Have a nice weekend!|Vielen Dank und ein [schönes Wochenende]!|Thank you very much and have a nice weekend!
Ihnen auch!|You too! (formal)|Danke, [Ihnen auch]!|Thanks, you too!
das Geschäft|shop|In Deutschland sind die [Geschäfte] am Sonntag geschlossen.|In Germany the shops are closed on Sunday.
geschlossen|closed|In Deutschland sind die Geschäfte am Sonntag [geschlossen].|In Germany the shops are closed on Sunday.
geöffnet|open|Nur Bäckereien, Tankstellen und Geschäfte im Bahnhof sind manchmal [geöffnet].|Only bakeries, petrol stations and shops in the station are sometimes open.
manchmal|sometimes|Nur Bäckereien, Tankstellen und Geschäfte im Bahnhof sind [manchmal] geöffnet.|Only bakeries, petrol stations and shops in the station are sometimes open.
voll|full, crowded|Am Samstag sind die Supermärkte deshalb oft sehr [voll].|That's why the supermarkets are often very crowded on Saturday.
günstig|cheap, good value|Dort ist das Essen meistens [günstig].|The food there is mostly cheap.
das Obst|fruit|Frisches [Obst] und Gemüse gibt es auch auf dem Wochenmarkt.|There is also fresh fruit and veg at the weekly market.
das Gemüse|vegetables|Frisches Obst und [Gemüse] gibt es auch auf dem Wochenmarkt.|There is also fresh fruit and veg at the weekly market.
es gibt|there is, there are|Frisches Obst und Gemüse [gibt es] auch auf dem Wochenmarkt.|There is also fresh fruit and veg at the weekly market.
die Flasche|bottle|Für viele [Flaschen] und Dosen bezahlt man Pfand: meistens 25 Cent.|For many bottles and cans you pay a deposit: usually 25 cents.
das Pfand|deposit (on bottles)|Für viele Flaschen und Dosen bezahlt man [Pfand]: meistens 25 Cent.|For many bottles and cans you pay a deposit: usually 25 cents.
leer|empty|Die [leeren] Flaschen bringt man zurück in den Supermarkt.|You take the empty bottles back to the supermarket.
die Kasse|till, checkout|Er druckt einen Bon, und an der [Kasse] bekommt man das Geld zurück.|It prints a slip, and you get the money back at the till.
bekommen|to get, receive|Er druckt einen Bon, und an der Kasse [bekommt] man das Geld zurück.|It prints a slip, and you get the money back at the till.
die Tasche|bag|Wichtig: Bringen Sie eine [Tasche] mit!|Important: bring a bag!
das Bargeld|cash|Haben Sie also immer ein bisschen [Bargeld] dabei.|So always have a little cash with you.
ein bisschen|a little, a bit|Haben Sie also immer [ein bisschen] Bargeld dabei.|So always have a little cash with you.`),

U('u3', 'A1', 'Wohnen', 'Home', 'View a flat, ask about rent and costs, and describe your home.', 'besichtigung', 'wohnung', ['possessiv', 'trennbar', 'wo'], 'besichtigung', 2,
'The Kaltmiete (basic rent) does not include heating and water: those come on top as Nebenkosten. The Kaution (deposit) can be up to three months\' Kaltmiete. Every building has a Hausordnung with quiet hours (often 22–6 h and all Sunday) and rules for the bins: paper, packaging, organic waste and the rest are separated.', `
richtig|right, correct|Sie sind Frau Nowak, [richtig]?|You're Ms Nowak, aren't you?
genau|exactly|Ja, [genau].|Yes, exactly.
reinkommen|to come in|[Kommen] Sie [rein].|Come in.
der Flur|hallway|Hier ist der [Flur].|Here's the hallway.
links|(on the) left|[Links] ist das Bad, rechts ist die Küche.|On the left is the bathroom, on the right is the kitchen.
rechts|(on the) right|Links ist das Bad, [rechts] ist die Küche.|On the left is the bathroom, on the right is the kitchen.
das Bad|bathroom|Links ist das [Bad], rechts ist die Küche.|On the left is the bathroom, on the right is the kitchen.
die Küche|kitchen|Oh, die [Küche] ist schön!|Oh, the kitchen is nice!
schön|nice, beautiful|Oh, die Küche ist [schön]!|Oh, the kitchen is nice!
der Herd|cooker, stove|Ist der [Herd] neu?|Is the cooker new?
der Kühlschrank|fridge|Ja, der Herd und der [Kühlschrank] sind neu.|Yes, the cooker and the fridge are new.
das Wohnzimmer|living room|Und hier ist das [Wohnzimmer].|And here is the living room.
der Balkon|balcony|Hat die Wohnung einen [Balkon]?|Does the flat have a balcony?
neben|next to|Ja, der Balkon ist [neben] dem Schlafzimmer.|Yes, the balcony is next to the bedroom.
das Schlafzimmer|bedroom|Ja, der Balkon ist neben dem [Schlafzimmer].|Yes, the balcony is next to the bedroom.
die Miete|rent|Wie hoch ist die [Miete]?|How high is the rent?
die Kaltmiete|basic rent (without heating and water)|Die [Kaltmiete] ist 520 Euro.|The basic rent is 520 euros.
die Nebenkosten|additional costs: heating, water … (plural)|Dazu kommen 130 Euro [Nebenkosten].|On top of that there are 130 euros of additional costs.
die Kaution|deposit (for a flat)|Und die [Kaution]?|And the deposit?
frei|free, available|Ab wann ist die Wohnung [frei]?|From when is the flat available?
ab|from (a time on)|[Ab] wann ist die Wohnung frei?|From when is the flat available?
einziehen|to move in|Sie können am ersten Mai [einziehen].|You can move in on the first of May.
das Haustier|pet|Darf ich ein [Haustier] haben?|Am I allowed to have a pet?
die Katze|cat|Ich habe eine [Katze].|I have a cat.
der Mietvertrag|tenancy agreement|Dann schicke ich Ihnen den [Mietvertrag] per E-Mail.|Then I'll send you the tenancy agreement by e-mail.
schicken|to send|Dann [schicke] ich Ihnen den Mietvertrag per E-Mail.|Then I'll send you the tenancy agreement by e-mail.
suchen|to look for|Viele Menschen [suchen] im Internet.|Many people search on the internet.
die Besichtigung|viewing|Für eine schöne Wohnung kommen oft zwanzig oder dreißig Leute zur [Besichtigung].|For a nice flat, twenty or thirty people often come to the viewing.
das Zimmer|room|„3 ZKB" bedeutet: drei [Zimmer], Küche, Bad.|"3 ZKB" means: three rooms, kitchen, bathroom.
die Heizung|heating|Die Kaltmiete ist die Miete ohne [Heizung] und Wasser.|The basic rent is the rent without heating and water.
ohne|without|Die Kaltmiete ist die Miete [ohne] Heizung und Wasser.|The basic rent is the rent without heating and water.
die WG|shared flat|Viele junge Leute wohnen in einer [WG], einer Wohngemeinschaft.|Many young people live in a shared flat.
eigen|own|Jeder hat ein [eigenes] Zimmer, aber die Küche und das Bad teilt man.|Everyone has their own room, but you share the kitchen and the bathroom.
teilen|to share|Jeder hat ein eigenes Zimmer, aber die Küche und das Bad [teilt] man.|Everyone has their own room, but you share the kitchen and the bathroom.
die Hausordnung|house rules|In jedem Haus gibt es eine [Hausordnung].|Every building has house rules.
die Nachtruhe|quiet hours (at night)|Von 22 bis 6 Uhr ist [Nachtruhe].|From 10 pm to 6 am are quiet hours.
die Mülltrennung|waste separation|Auch die [Mülltrennung] ist wichtig: Papier kommt in die blaue Tonne, Verpackungen in die gelbe Tonne und Bioabfall in die braune Tonne.|Separating your rubbish is important too: paper goes in the blue bin, packaging in the yellow bin and organic waste in the brown bin.
die Tonne|(wheelie) bin|Papier kommt in die blaue [Tonne], Verpackungen in die gelbe Tonne und Bioabfall in die braune Tonne.|Paper goes in the blue bin, packaging in the yellow bin and organic waste in the brown bin.`),

U('u4', 'A1', 'Beim Arzt', 'At the doctor\'s', 'Make a doctor\'s appointment by phone, say what is wrong, and understand instructions.', 'praxis', 'krank', ['modal', 'zeit', 'imperativ'], 'praxis', 3,
'You choose your own Hausarzt (GP) and register there; for most specialists you need an appointment, often weeks ahead. Always bring your Versichertenkarte (health insurance card). If you are ill and can\'t work, tell your employer on the first day, before work starts. At night and at weekends call 116 117 (medical on-call service); in an emergency call 112.', `
Was kann ich für Sie tun?|What can I do for you?|Praxis Dr. Klein, Sie sprechen mit Frau Roth. [Was kann ich für Sie tun]?|Dr Klein's practice, you're speaking to Ms Roth. What can I do for you?
krank|ill, sick|Ich bin [krank] und brauche einen Termin.|I'm ill and need an appointment.
Was haben Sie denn?|What's wrong? (lit. What have you got?)|[Was haben Sie denn]?|What's wrong?
gestern|yesterday|Ich habe seit [gestern] Fieber und starke Halsschmerzen.|I've had a temperature and a bad sore throat since yesterday.
das Fieber|fever, temperature|Ich habe seit gestern [Fieber] und starke Halsschmerzen.|I've had a temperature and a bad sore throat since yesterday.
die Halsschmerzen|sore throat (plural in German)|Ich habe seit gestern Fieber und starke [Halsschmerzen].|I've had a temperature and a bad sore throat since yesterday.
stark|strong; bad (pain)|Ich habe seit gestern Fieber und [starke] Halsschmerzen.|I've had a temperature and a bad sore throat since yesterday.
die Patientin|patient (female)|Ja, ich bin seit März [Patientin] bei Dr. Klein.|Yes, I've been a patient of Dr Klein's since March.
können|can, to be able to|[Können] Sie heute um halb elf kommen?|Can you come at half past ten today?
heute|today|Können Sie [heute] um halb elf kommen?|Can you come at half past ten today?
halb elf|half past ten (10:30)|Können Sie heute um [halb elf] kommen?|Can you come at half past ten today?
Das passt.|That works for me.|Um halb elf? Ja, [das passt].|At half past ten? Yes, that works.
mitbringen|to bring along|[Bringen] Sie bitte Ihre Versichertenkarte [mit].|Please bring your health insurance card.
die Versichertenkarte|health insurance card|Bringen Sie bitte Ihre [Versichertenkarte] mit.|Please bring your health insurance card.
natürlich|of course|[Natürlich].|Of course.
die Krankschreibung|sick note|Ich brauche auch eine [Krankschreibung] für meinen Arbeitgeber.|I also need a sick note for my employer.
der Arbeitgeber|employer|Ich brauche auch eine Krankschreibung für meinen [Arbeitgeber].|I also need a sick note for my employer.
die Praxis|(doctor's) practice|Wo ist die [Praxis] genau?|Where exactly is the practice?
die Apotheke|pharmacy|Neben der [Apotheke].|Next to the pharmacy.
Bis später!|See you later!|Vielen Dank. [Bis später]!|Thank you very much. See you later!
Gute Besserung!|Get well soon!|Bis später, Frau Haddad. [Gute Besserung]!|See you later, Ms Haddad. Get well soon!
fast|almost|In Deutschland hat [fast] jeder Mensch einen Hausarzt.|In Germany almost everybody has a GP.
der Hausarzt|GP, family doctor|In Deutschland hat fast jeder Mensch einen [Hausarzt].|In Germany almost everybody has a GP.
zuerst|first (of all)|Wenn man krank ist, geht man [zuerst] zum Hausarzt.|When you're ill, you first go to your GP.
anrufen|to call (on the phone)|Für einen Termin [ruft] man in der Praxis [an].|For an appointment you call the practice.
die Sprechstunde|consultation hours|Manche Praxen haben auch eine offene [Sprechstunde]: Dann kann man ohne Termin kommen, muss aber oft lange warten.|Some practices also have open consultation hours: then you can come without an appointment, but you often have to wait a long time.
warten|to wait|Dann kann man ohne Termin kommen, muss aber oft lange [warten].|Then you can come without an appointment, but you often have to wait a long time.
müssen|must, to have to|Zum Arzt [muss] man immer die Versichertenkarte von der Krankenkasse mitbringen.|You must always bring your health insurance card to the doctor.
die Krankenkasse|health insurance (fund)|Zum Arzt muss man immer die Versichertenkarte von der [Krankenkasse] mitbringen.|You must always bring your health insurance card to the doctor.
das Medikament|medicine, medication|[Medikamente] bekommt man in der Apotheke.|You get medicines at the pharmacy.
das Rezept|prescription|Für manche Medikamente braucht man ein [Rezept] vom Arzt.|For some medicines you need a prescription from the doctor.
der Arzt|doctor (male)|Für manche Medikamente braucht man ein Rezept vom [Arzt].|For some medicines you need a prescription from the doctor.
helfen|to help|Dann [hilft] der ärztliche Bereitschaftsdienst unter der Nummer 116 117.|Then the medical on-call service helps, on the number 116 117.
der Notfall|emergency|Im [Notfall], zum Beispiel bei einem Unfall, ruft man sofort die 112 an.|In an emergency, for example an accident, you call 112 immediately.
der Unfall|accident|Im Notfall, zum Beispiel bei einem [Unfall], ruft man sofort die 112 an.|In an emergency, for example an accident, you call 112 immediately.
sofort|immediately|Im Notfall, zum Beispiel bei einem Unfall, ruft man [sofort] die 112 an.|In an emergency, for example an accident, you call 112 immediately.`)
];

return { units, decks, grammar, dictation, dialogues, pairs, sounds, texts, writing, roleplays, resources, _word: word };
})();

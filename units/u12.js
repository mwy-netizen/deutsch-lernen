/* Unit 12 · Mein Leben in Deutschland – A1+ finale (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u12', level: 'A1', title: 'Mein Leben in Deutschland', en: 'My life in Germany (A1+ review)', boss: '🏆',
  goal: 'Introduce yourself fully, talk about your past, present and plans, and pass the A1+ final test.',
  culture: "In the DTZ (Deutsch-Test für Zuwanderer) speaking exam you first introduce yourself to the examiners: name, origin, where you live, family, work or training, language learning – then you talk about a picture and plan something together with another candidate. Speak in full sentences, ask back, and don't panic if you make mistakes: what counts is that you can be understood and keep the conversation going. The integration course (Integrationskurs) ends with this exam and the \"Leben in Deutschland\" test.",
  dialogue: { id: 'pruefung', title: 'Introducing yourself in the exam', who: ['Prüferin', 'Daniel'], lines: [
    [0, 'Guten Morgen! Bitte stellen Sie sich kurz vor.'],
    [1, 'Guten Morgen! Mein Name ist Daniel Costa. Ich komme aus Portugal, aus Porto.'],
    [0, 'Seit wann leben Sie in Deutschland?'],
    [1, 'Ich bin vor drei Jahren nach Deutschland gekommen. Seitdem wohne ich in Leipzig.'],
    [0, 'Und wie wohnen Sie?'],
    [1, 'Ich wohne mit meiner Frau und meiner Tochter in einer Dreizimmerwohnung im Osten der Stadt.'],
    [0, 'Was machen Sie beruflich?'],
    [1, 'Ich bin Krankenpfleger. Ich arbeite im Schichtdienst in einem großen Krankenhaus.'],
    [0, 'Gefällt Ihnen die Arbeit?'],
    [1, 'Ja, sehr. Sie ist anstrengend, aber meine Kollegen sind sehr nett.'],
    [0, 'Wie haben Sie Deutsch gelernt?'],
    [1, 'Zuerst habe ich einen Integrationskurs gemacht. Jetzt lerne ich jeden Tag mit einer App, und ich spreche viel mit meinen Nachbarn.'],
    [0, 'Was machen Sie gern in Ihrer Freizeit?'],
    [1, 'Ich spiele gern Fußball, aber am liebsten bin ich mit meiner Familie am See.'],
    [0, 'Und was sind Ihre Pläne für die Zukunft?'],
    [1, 'Ich möchte die B1-Prüfung machen, weil ich später Stationsleiter werden möchte.'],
    [0, 'Vielen Dank, Herr Costa. Das war sehr gut.']],
    qs: [["When did Daniel come to Germany?", "Three years ago|One year ago|Ten years ago", 0], ["Who does he live with?", "His wife and daughter|His parents|Alone", 0],
      ["How did he learn German first?", "In an integration course|Only with an app|At university", 0], ["Why does he want to take the B1 exam?", "He wants to become a ward manager|He wants to study|He needs it for his visa", 0]] },
  text: { id: 'leben', title: 'Ein Jahr in Leipzig', text: `Amira schreibt in ihrem Blog: Vor einem Jahr bin ich nach Leipzig gekommen. Am Anfang war alles fremd. Ich konnte kaum Deutsch, und ich kannte niemanden. In der ersten Woche musste ich so viele Formulare ausfüllen! Zum Glück hat mir meine Nachbarin Helga geholfen.
Heute ist vieles anders. Ich mache einen Deutschkurs und habe dort viele Freundinnen gefunden. Seit drei Monaten arbeite ich in Teilzeit bei einer Steuerkanzlei, weil ich in Syrien Buchhalterin war. Meine Kollegen sind freundlich, und ich lerne jeden Tag neue Wörter.
Natürlich ist nicht alles leicht. Ich vermisse meine Familie, und manchmal verstehe ich die Briefe vom Amt immer noch nicht. Das Wetter ist im Winter kälter als in Damaskus, und die Leute sind am Anfang oft ein bisschen distanziert. Aber wenn man sie besser kennt, sind sie sehr herzlich.
Was mir gefällt? Die Parks, die Fahrräder überall, die Bäckereien am Sonntagmorgen und die Ruhe am Sonntag. Mein Plan für das nächste Jahr: Ich möchte die B1-Prüfung machen und in Vollzeit arbeiten. Und ich möchte endlich Fahrrad fahren lernen!`,
    easy: `Amira schreibt: Vor einem Jahr bin ich nach Leipzig gekommen. Am Anfang war alles fremd. Ich konnte kaum Deutsch und kannte niemanden. Meine Nachbarin Helga hat mir geholfen.
Heute ist vieles anders. Ich mache einen Deutschkurs und habe viele Freundinnen. Seit drei Monaten arbeite ich in Teilzeit, weil ich in Syrien Buchhalterin war.
Nicht alles ist leicht. Ich vermisse meine Familie. Der Winter ist kälter als in Damaskus. Aber die Leute sind herzlich, wenn man sie kennt.
Mein Plan: Ich möchte die B1-Prüfung machen und in Vollzeit arbeiten. Und ich möchte Fahrrad fahren lernen!`,
    gloss: 'blog:blog;am anfang:at the beginning;kaum:hardly;kannte:knew (kennen);niemanden:nobody;ersten:first;so viele:so many;formulare:forms;zum glück:luckily;geholfen:helped;vieles:a lot;anders:different;freundinnen:(female) friends;gefunden:found;steuerkanzlei:tax adviser\'s office;buchhalterin:accountant (f);neue:new;wörter:words;natürlich:of course;vermisse:miss;immer noch:still;kälter:colder;damaskus:Damascus;distanziert:distant, reserved;kennt:knows;überall:everywhere;bäckereien:bakeries;sonntagmorgen:Sunday morning;plan:plan;nächste:next;vollzeit:full time;endlich:finally',
    qs: [["What was difficult at the beginning?", "She hardly spoke German and knew nobody|She had no flat|She had no work permit", 0], ["Why does she work at a tax adviser's office?", "She was an accountant in Syria|Helga works there|It is near her flat", 0],
      ["What does she say about Germans?", "They are reserved at first but warm when you know them|They are always loud|They never help", 0], ["What does she want to learn next year?", "To ride a bike|To drive a car|To cook German food", 0]] },
  words: `sich vorstellen|to introduce oneself|Bitte [stellen] Sie sich kurz [vor].|Please introduce yourself briefly.
leben|to live|Seit wann [leben] Sie in Deutschland?|Since when have you been living in Germany?
seitdem|since then|[Seitdem] wohne ich in Leipzig.|Since then I've been living in Leipzig.
die Frau|wife; woman|Ich wohne mit meiner [Frau] und meiner Tochter in einer Dreizimmerwohnung im Osten der Stadt.|I live with my wife and my daughter in a three-room flat in the east of the city.
die Tochter|daughter|Ich wohne mit meiner Frau und meiner [Tochter] in einer Dreizimmerwohnung im Osten der Stadt.|I live with my wife and my daughter in a three-room flat in the east of the city.
der Integrationskurs|integration course|Zuerst habe ich einen [Integrationskurs] gemacht.|First I did an integration course.
der Nachbar|neighbour|Jetzt lerne ich jeden Tag mit einer App, und ich spreche viel mit meinen [Nachbarn].|Now I learn every day with an app, and I talk a lot with my neighbours.
der Plan|plan|Und was sind Ihre [Pläne] für die Zukunft?|And what are your plans for the future?
die Zukunft|future|Und was sind Ihre Pläne für die [Zukunft]?|And what are your plans for the future?
die Prüfung|exam|Ich möchte die B1-[Prüfung] machen, weil ich später Stationsleiter werden möchte.|I want to take the B1 exam because I'd like to become a ward manager later.
später|later|Ich möchte die B1-Prüfung machen, weil ich [später] Stationsleiter werden möchte.|I want to take the B1 exam because I'd like to become a ward manager later.
fremd|strange, foreign|Am Anfang war alles [fremd].|At the beginning everything was strange.
kaum|hardly|Ich konnte [kaum] Deutsch, und ich kannte niemanden.|I hardly spoke any German, and I didn't know anybody.
kennen|to know (a person, a place)|Ich konnte kaum Deutsch, und ich [kannte] niemanden.|I hardly spoke any German, and I didn't know anybody.
zum Glück|luckily|[Zum Glück] hat mir meine Nachbarin Helga geholfen.|Luckily my neighbour Helga helped me.
anders|different(ly)|Heute ist vieles [anders].|Today a lot is different.
finden|to find|Ich mache einen Deutschkurs und habe dort viele Freundinnen [gefunden].|I'm doing a German course and have found lots of friends there.
freundlich|friendly|Meine Kollegen sind [freundlich], und ich lerne jeden Tag neue Wörter.|My colleagues are friendly, and I learn new words every day.
leicht|easy|Natürlich ist nicht alles [leicht].|Of course not everything is easy.
immer noch|still|Ich vermisse meine Familie, und manchmal verstehe ich die Briefe vom Amt [immer noch] nicht.|I miss my family, and sometimes I still don't understand the letters from the authorities.
wenn|if, when|Aber [wenn] man sie besser kennt, sind sie sehr herzlich.|But when you know them better, they're very warm.
herzlich|warm, cordial|Aber wenn man sie besser kennt, sind sie sehr [herzlich].|But when you know them better, they're very warm.
die Ruhe|peace and quiet|Die Parks, die Fahrräder überall, die Bäckereien am Sonntagmorgen und die [Ruhe] am Sonntag.|The parks, the bikes everywhere, the bakeries on Sunday morning and the peace and quiet on Sundays.
das Fahrrad|bicycle|Die Parks, die [Fahrräder] überall, die Bäckereien am Sonntagmorgen und die Ruhe am Sonntag.|The parks, the bikes everywhere, the bakeries on Sunday morning and the peace and quiet on Sundays.
endlich|finally, at last|Und ich möchte [endlich] Fahrrad fahren lernen!|And I finally want to learn to ride a bike!`,
  grammar: [
    { id: 'revverb', short: 'Review: verbs', ecat: 'Verb forms', title: 'Review: verb forms – present, Perfekt, war/hatte, modal verbs', goal: 'Choose the right verb form for now, the past and plans.',
      target: 'bin habe war hatte konnte musste möchte will gekommen gemacht gelernt',
      body: `<h3>1 · Now: present tense</h3>
<p><i>Ich <b>wohne</b> in Leipzig. Er <b>arbeitet</b> im Schichtdienst. Sie <b>spricht</b> gut Deutsch.</i> With seit: <i>Ich <b>lerne</b> seit einem Jahr Deutsch.</i></p>
<h3>2 · The past: Perfekt – and war, hatte, modal verbs</h3>
<table><tr><th>verb</th><th>past in speaking</th></tr><tr><td>most verbs</td><td>habe gemacht, bin gekommen</td></tr><tr><td>sein, haben</td><td>war, hatte</td></tr><tr><td>können, müssen, wollen</td><td>konnte, musste, wollte</td></tr></table>
<h3>3 · Plans and wishes</h3>
<p><i>Ich <b>möchte</b> die Prüfung machen. Ich <b>will</b> Fahrrad fahren lernen. Nächstes Jahr <b>mache</b> ich die Prüfung.</i> (The present tense + a time word can mean the future.)</p>
<h3>4 · Polite: hätte, würde, könnte</h3>
<p><i>Ich <b>hätte</b> gern einen Termin. <b>Könnten</b> Sie mir helfen?</i></p>`,
      ex: [
        ['f', 'Ich ___ seit drei Jahren in Leipzig. (wohnen)', 'wohne', 'seit + present.'],
        ['f', 'Vor einem Jahr ___ ich nach Leipzig gekommen. (sein)', 'bin', 'kommen → sein.'],
        ['f', 'Am Anfang ___ alles fremd. (sein, past)', 'war', 'sein → war.'],
        ['f', 'Ich ___ kaum Deutsch. (können, past)', 'konnte', 'können → konnte.'],
        ['f', 'Helga hat mir ___. (helfen)', 'geholfen', 'helfen → geholfen.'],
        ['f', 'Ich ___ die B1-Prüfung machen. (möchten)', 'möchte', 'ich möchte.'],
        ['f', 'Er ___ gut Deutsch. (sprechen)', 'spricht', 'e → i.'],
        ['f', '___ Sie mir bitte helfen? (könnten)', 'Könnten', 'Polite: Könnten Sie …?'],
        ['m', 'Last week I had a lot of work.', 'Letzte Woche hatte ich viel Arbeit.|Letzte Woche habe ich viel Arbeit.|Letzte Woche bin ich viel Arbeit.', 0, 'haben → hatte.'],
        ['m', 'Ich … einen Integrationskurs gemacht.', 'habe|bin|hatte', 0, 'machen → haben.'],
        ['o', 'ich|musste|viele Formulare|ausfüllen', 'Ich musste viele Formulare ausfüllen', 'Modal second, infinitive last.'],
        ['t', 'I came to Germany a year ago.', 'Ich bin vor einem Jahr nach Deutschland gekommen|Vor einem Jahr bin ich nach Deutschland gekommen', 'bin … gekommen.']],
      extra: [
        ['f', 'Gestern ___ ich keine Zeit. (haben, past)', 'hatte', 'haben → hatte.'],
        ['f', 'Wir haben viele Freunde ___. (finden)', 'gefunden', 'finden → gefunden.'],
        ['f', 'Sie ___ jeden Tag mit dem Bus. (fahren)', 'fährt', 'a → ä.'],
        ['f', 'Ich ___ zuerst Deutsch lernen. (müssen, past)', 'musste', 'müssen → musste.'],
        ['f', 'Wann ___ du aufgestanden? (sein)', 'bist', 'aufstehen → sein.'],
        ['f', 'Ich ___ gern einen Kaffee. (hätte)', 'hätte', 'Ich hätte gern …'],
        ['f', 'Er ___ Stationsleiter werden. (wollen)', 'will', 'er will.'],
        ['m', 'Since when have you been learning German?', 'Seit wann lernst du Deutsch?|Seit wann hast du Deutsch gelernt?|Seit wann lernst du Deutsch gelernt?', 0, 'seit + present.'],
        ['m', 'Wir … am Wochenende in Dresden.', 'waren|sind gewesen sind|hatten', 0, 'sein → waren.'],
        ['m', 'Hast du gut …?', 'geschlafen|schlafen|geschlaft', 0, 'schlafen → geschlafen.'],
        ['o', 'habe|ich|in Syrien|als Buchhalterin|gearbeitet', 'Ich habe in Syrien als Buchhalterin gearbeitet||In Syrien habe ich als Buchhalterin gearbeitet', 'Helper second, participle last.'],
        ['o', 'möchte|ich|nächstes Jahr|in Vollzeit|arbeiten', 'Ich möchte nächstes Jahr in Vollzeit arbeiten||Nächstes Jahr möchte ich in Vollzeit arbeiten', 'möchte second, infinitive last.'],
        ['t', 'At the beginning I didn\'t know anybody.', 'Am Anfang kannte ich niemanden|Am Anfang habe ich niemanden gekannt', 'kennen → kannte.'],
        ['t', 'I would like to work full time.', 'Ich möchte in Vollzeit arbeiten|Ich würde gern in Vollzeit arbeiten|Ich möchte Vollzeit arbeiten', 'möchte + infinitive.']],
      trans: [['I have been living in Leipzig for three years.', 'Ich wohne seit drei Jahren in Leipzig|Ich lebe seit drei Jahren in Leipzig'], ['At the beginning everything was strange.', 'Am Anfang war alles fremd'], ['I had to fill in many forms.', 'Ich musste viele Formulare ausfüllen'],
        ['My neighbour helped me.', 'Meine Nachbarin hat mir geholfen|Mein Nachbar hat mir geholfen'], ['I would like to take the exam.', 'Ich möchte die Prüfung machen|Ich würde gern die Prüfung machen'], ['We went to Dresden.', 'Wir sind nach Dresden gefahren']] },
    { id: 'revfall', short: 'Review: cases', ecat: 'Articles & cases', title: 'Review: der, den, dem – who does what to whom?', goal: 'Choose nominative, accusative or dative for articles, pronouns and after prepositions.',
      target: 'der den dem die das einen einem einer mir dir ihm ihr ihn mit bei zu nach seit vor für',
      body: `<h3>1 · The three cases at A1+</h3>
<table class="conj"><tr><th>case</th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>nominative (subject)</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>accusative (object)</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td>dative (to whom, after mit …)</td><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>den …n</td></tr></table>
<h3>2 · Which case after which word?</h3>
<table><tr><th>always accusative</th><th>always dative</th></tr><tr><td>für, ohne, gegen, durch, um</td><td>mit, bei, von, zu, nach, aus, seit, vor (time)</td></tr></table>
<p>Verbs with the dative: helfen, danken, gefallen, gehören, schmecken. <i>Das Fahrrad gehört <b>meinem</b> Bruder.</i></p>
<h3>3 · Pronouns</h3>
<p>ich – mich – mir · du – dich – dir · er – ihn – ihm · sie – sie – ihr · wir – uns – uns · Sie – Sie – Ihnen</p>`,
      ex: [
        ['f', 'Ich habe ___ Termin beim Amt. (ein, der Termin)', 'einen', 'Object, masculine → einen.'],
        ['f', 'Ich wohne mit ___ Frau in Leipzig. (mein)', 'meiner', 'mit + dative, die Frau → meiner.'],
        ['f', 'Das Geschenk ist für ___ Mutter. (mein)', 'meine', 'für + accusative, die → meine.'],
        ['f', 'Kannst du ___ helfen? (ich)', 'mir', 'helfen + dative.'],
        ['f', 'Seit ___ Jahr lerne ich Deutsch. (ein)', 'einem', 'seit + dative.'],
        ['f', 'Ich fahre mit ___ Bus. (der)', 'dem', 'mit + dative.'],
        ['f', 'Ich kenne ___ nicht. (er)', 'ihn', 'Object → ihn.'],
        ['f', 'Die Jacke gefällt ___ . (sie, she)', 'ihr', 'gefallen + dative.'],
        ['m', 'Ich gehe ohne … Mann ins Kino.', 'meinen|meinem|mein', 0, 'ohne + accusative.'],
        ['m', 'Das Fahrrad gehört … Bruder.', 'meinem|meinen|mein', 0, 'gehören + dative.'],
        ['o', 'ich|meiner Nachbarin|danke', 'Ich danke meiner Nachbarin', 'danken + dative.'],
        ['t', 'I am going to the doctor with my son.', 'Ich gehe mit meinem Sohn zum Arzt', 'mit meinem, zum.']],
      extra: [
        ['f', 'Ich brauche ___ Pass. (der)', 'den', 'Object, masculine → den.'],
        ['f', 'Wir wohnen bei ___ Eltern. (unser)', 'unseren', 'bei + dative plural.'],
        ['f', 'Ich habe ___ Brief bekommen. (ein)', 'einen', 'Object → einen.'],
        ['f', 'Er kommt aus ___ Türkei. (die)', 'der', 'aus + dative, die → der.'],
        ['f', 'Wie geht es ___? (du)', 'dir', 'Wie geht es dir?'],
        ['f', 'Ich schenke ___ Tochter ein Fahrrad. (mein)', 'meiner', 'To whom → dative.'],
        ['f', 'Hast du ___ gesehen? (sie, she)', 'sie', 'Accusative of sie = sie.'],
        ['m', 'Der Kuchen schmeckt …', 'mir|mich|ich', 0, 'schmecken + dative.'],
        ['m', 'Wir fahren … Freunden.', 'zu|nach|für', 0, 'People → zu.'],
        ['m', 'Ist das … Fahrrad? (your, formal)', 'Ihr|Ihre|Ihren', 0, 'das Fahrrad → Ihr.'],
        ['o', 'ich|für meinen Sohn|einen Pullover|kaufe', 'Ich kaufe einen Pullover für meinen Sohn||Ich kaufe für meinen Sohn einen Pullover', 'für + accusative.'],
        ['o', 'mit|fährst|wem|du', 'Mit wem fährst du', 'mit + wem (dative).'],
        ['t', 'Thank you for your help. (formal)', 'Vielen Dank für Ihre Hilfe|Danke für Ihre Hilfe|Ich danke Ihnen für Ihre Hilfe', 'für + accusative.'],
        ['t', 'The flat belongs to my landlord.', 'Die Wohnung gehört meinem Vermieter', 'gehören + dative.']],
      trans: [['I live with my family.', 'Ich wohne mit meiner Familie|Ich lebe mit meiner Familie'], ['I need a new passport.', 'Ich brauche einen neuen Pass'], ['Can you help me? (informal)', 'Kannst du mir helfen'],
        ['The present is for my daughter.', 'Das Geschenk ist für meine Tochter'], ['I go to work by bus.', 'Ich fahre mit dem Bus zur Arbeit'], ['I don\'t know him.', 'Ich kenne ihn nicht']] },
    { id: 'revsatz', short: 'Review: word order', ecat: 'Word order', title: 'Review: where does the verb go?', goal: 'Put the verb in the right place: position 2, first, or at the end.',
      target: 'weil dass wann wo wie warum',
      wo: [['Statement', 'Seit_drei_Jahren:t wohne:v ich:s in_Leipzig.:p'], ['Question', 'Wohnen:v Sie:s in_Leipzig?:p'], ['weil', 'weil:q ich:s die_Prüfung:o machen:ve möchte.:ve'], 'Statement: verb second. Yes/no question and imperative: verb first. After weil/dass: verb last.'],
      body: `<h3>1 · Position 2 in statements</h3>
<p>Whatever comes first, the verb is second: <i>Ich <b>wohne</b> seit drei Jahren hier. Seit drei Jahren <b>wohne</b> ich hier.</i></p>
<h3>2 · Position 1: yes/no questions and imperatives</h3>
<p><i><b>Wohnen</b> Sie in Leipzig? <b>Bringen</b> Sie bitte Ihren Pass mit.</i></p>
<h3>3 · The end: the second part</h3>
<table><tr><th>type</th><th>example</th></tr><tr><td>Perfekt</td><td>Ich habe einen Kurs <b>gemacht</b>.</td></tr><tr><td>modal</td><td>Ich möchte die Prüfung <b>machen</b>.</td></tr><tr><td>separable</td><td>Ich stehe um sechs <b>auf</b>.</td></tr></table>
<h3>4 · After weil, dass: the conjugated verb at the very end</h3>
<p><i>…, weil ich Stationsleiter werden <b>möchte</b>. Ich glaube, dass er heute <b>kommt</b>.</i></p>`,
      ex: [
        ['f', 'Seit drei Jahren ___ ich in Leipzig. (wohnen)', 'wohne', 'Verb second.'],
        ['f', 'Ich bin vor drei Jahren nach Deutschland ___. (kommen)', 'gekommen', 'Participle at the end.'],
        ['f', '___ Sie bitte Ihren Pass mit! (bringen)', 'Bringen', 'Imperative: verb first.'],
        ['f', 'Ich möchte die Prüfung machen, weil ich Stationsleiter werden ___. (möchten)', 'möchte', 'weil → verb last.'],
        ['f', 'Ich stehe jeden Tag um sechs Uhr ___. (aufstehen)', 'auf', 'Separable prefix at the end.'],
        ['f', '___ Sie gern Fußball? (spielen)', 'Spielen', 'Yes/no question: verb first.'],
        ['m', 'Which is right?', 'Am Wochenende spiele ich Fußball.|Am Wochenende ich spiele Fußball.|Am Wochenende Fußball spiele ich.', 0, 'Verb second.'],
        ['m', 'Which is right?', 'Ich glaube, dass sie heute kommt.|Ich glaube, dass sie kommt heute.|Ich glaube, dass kommt sie heute.', 0, 'dass → verb last.'],
        ['m', 'Which is right?', 'Ich muss heute lange arbeiten.|Ich muss arbeiten heute lange.|Ich heute muss lange arbeiten.', 0, 'Modal second, infinitive last.'],
        ['o', 'seit|lerne|ich|einem Jahr|Deutsch', 'Ich lerne seit einem Jahr Deutsch||Seit einem Jahr lerne ich Deutsch', 'Verb second.'],
        ['o', 'weil|ich|krank|war', 'weil ich krank war', 'weil → verb last.'],
        ['t', 'Do you live in Leipzig? (formal)', 'Wohnen Sie in Leipzig|Leben Sie in Leipzig', 'Verb first.']],
      extra: [
        ['f', 'Gestern ___ ich lange gearbeitet. (haben)', 'habe', 'Verb second.'],
        ['f', 'Wann ___ der Kurs an? (fangen)', 'fängt', 'W-question: verb second.'],
        ['f', 'Ich weiß nicht, ob er heute ___. (kommen)', 'kommt', 'ob → verb last.'],
        ['f', '___ mir bitte! (helfen, du)', 'Hilf', 'du-imperative: Hilf!'],
        ['f', 'Morgen ___ ich meine Schwester. (besuchen)', 'besuche', 'Verb second.'],
        ['f', 'Er sagt, dass er keine Zeit ___. (haben)', 'hat', 'dass → verb last.'],
        ['m', 'Which is right?', 'Warum lernst du Deutsch?|Warum du lernst Deutsch?|Warum Deutsch lernst du?', 0, 'W-question: verb second.'],
        ['m', 'Which is right?', 'Ich rufe dich morgen an.|Ich anrufe dich morgen.|Ich rufe an dich morgen.', 0, 'Prefix at the end.'],
        ['m', 'Which is right?', 'Weil ich krank bin, bleibe ich zu Hause.|Weil ich bin krank, bleibe ich zu Hause.|Weil ich krank bin, ich bleibe zu Hause.', 0, 'weil-clause first → main verb right after the comma.'],
        ['o', 'hast|was|du|am Wochenende|gemacht', 'Was hast du am Wochenende gemacht', 'Question word, helper, subject … participle.'],
        ['o', 'kann|ich|leider|nicht|kommen', 'Ich kann leider nicht kommen||Leider kann ich nicht kommen', 'Modal second, infinitive last.'],
        ['t', 'Tomorrow I am visiting my parents.', 'Morgen besuche ich meine Eltern|Ich besuche morgen meine Eltern', 'Verb second.'],
        ['t', 'Please call me! (formal)', 'Rufen Sie mich bitte an|Bitte rufen Sie mich an', 'Imperative: verb first, an at the end.'],
        ['t', 'I am learning German because I want to work here.', 'Ich lerne Deutsch, weil ich hier arbeiten will|Ich lerne Deutsch, weil ich hier arbeiten möchte', 'weil … will (last).']],
      trans: [['Since then I have lived in Leipzig.', 'Seitdem wohne ich in Leipzig|Seitdem lebe ich in Leipzig'], ['Do you like your job? (formal)', 'Gefällt Ihnen Ihre Arbeit|Gefällt Ihnen die Arbeit'], ['I would like to take the B1 exam.', 'Ich möchte die B1-Prüfung machen'],
        ['I can\'t come because I have to work.', 'Ich kann nicht kommen, weil ich arbeiten muss'], ['What did you do at the weekend? (informal)', 'Was hast du am Wochenende gemacht'], ['I get up at six.', 'Ich stehe um sechs auf|Ich stehe um sechs Uhr auf']] }
  ],
  roleplay: { title: 'Speaking exam, part 1', role: 'You are a friendly examiner in the DTZ speaking exam. Ask the learner to introduce themselves, then ask follow-up questions one at a time: where they come from, since when they live in Germany, where and how they live, family, work or training, how they learn German, hobbies, plans for the future. Use Sie, speak clearly, and at the end say "Vielen Dank". Do not correct them during the exam.', start: 'Guten Tag! Bitte stellen Sie sich kurz vor.' },
  writing: { title: 'My first year in Germany', prompt: 'Schreiben Sie einen Text für den Blog Ihres Deutschkurses (8–10 Sätze): Wann sind Sie nach Deutschland gekommen? Wie war es am Anfang? Was machen Sie heute? Was gefällt Ihnen, was ist schwer? Was sind Ihre Pläne?',
    model: 'Vor zwei Jahren bin ich mit meiner Familie nach Leipzig gekommen. Am Anfang war alles neu und ein bisschen schwer, weil ich kaum Deutsch konnte. Ich musste viele Formulare ausfüllen, und ich habe oft nichts verstanden. Zum Glück hat mir mein Nachbar geholfen. Heute arbeite ich als Krankenpfleger, und meine Kollegen sind sehr nett. In meiner Freizeit spiele ich Fußball oder fahre mit meiner Tochter Fahrrad. Mir gefällt, dass es hier so viele Parks gibt. Schwer finde ich das Wetter im Winter. Nächstes Jahr möchte ich die B1-Prüfung machen.',
    rubric: [['I wrote about the past (Perfekt, war, hatte, konnte).', 'I wrote about now (present, seit).', 'I used weil or dass once (verb at the end).', 'I said what I like and what is hard.', 'I wrote about my plans (möchte …).'], 'Use one comparison (kälter als, besser als …).'] },
  transfer: { title: 'Getting to know someone at a courtyard party', who: 'a new neighbour at the summer party',
    sit: 'There is a summer party in the courtyard of your building. A neighbour you don\'t know yet starts talking to you.',
    goals: ['Introduce yourself and ask back', 'Talk about your past and your present life', 'Make a small plan together'],
    open: 'Hallo! Ich glaube, wir kennen uns noch nicht. Ich wohne im fünften Stock.',
    twist: 'Oh, es fängt an zu regnen! Sollen wir mit den anderen ins Treppenhaus gehen?',
    m1: 'Hallo! Nein, wir kennen uns noch nicht. Ich heiße Amira, ich wohne im dritten Stock. Ich komme aus Syrien und wohne seit einem Jahr hier.',
    m2: 'Ja, gute Idee! Ich nehme den Salat mit. Und nächste Woche könnten wir zusammen einen Kaffee trinken.',
    conv: [[0, 'Hallo! Ich glaube, wir kennen uns noch nicht. Ich bin Jan, ich wohne im fünften Stock.', 'Hello! I don\'t think we know each other yet. I\'m Jan, I live on the fifth floor.'],
      [1, 'Hallo Jan! Ich heiße Amira, ich wohne im dritten Stock.', 'Hello Jan! My name is Amira, I live on the third floor.'],
      [0, 'Freut mich! Wohnst du schon lange hier?', 'Nice to meet you! Have you lived here long?'],
      [1, 'Seit einem Jahr. Ich bin aus Syrien nach Leipzig gekommen.', 'For a year. I came to Leipzig from Syria.'],
      [0, 'Und wie gefällt dir Leipzig?', 'And how do you like Leipzig?'],
      [1, 'Sehr gut! Am Anfang war es schwer, aber jetzt fühle ich mich wohl.', 'Very much! At the beginning it was hard, but now I feel at home.'],
      [0, 'Das freut mich. Was machst du beruflich?', 'I\'m glad. What do you do for a living?'],
      [1, 'Ich arbeite als Buchhalterin in Teilzeit. Und du?', 'I work part time as an accountant. And you?'],
      [0, 'Ich bin Lehrer an einer Grundschule. Du sprichst schon sehr gut Deutsch!', 'I\'m a teacher at a primary school. You already speak very good German!'],
      [1, 'Danke! Ich mache einen Kurs, und ich spreche viel mit meinen Nachbarn.', 'Thanks! I\'m doing a course, and I talk a lot with my neighbours.'],
      [0, 'Oh, es fängt an zu regnen! Sollen wir ins Treppenhaus gehen?', 'Oh, it\'s starting to rain! Shall we go into the stairwell?'],
      [1, 'Ja, gute Idee! Ich nehme den Salat mit.', 'Yes, good idea! I\'ll take the salad.'],
      [0, 'Super. Sag mal, gehst du gern spazieren? Am Sonntag gehe ich an den See.', 'Great. Tell me, do you like going for walks? On Sunday I\'m going to the lake.'],
      [1, 'Gern! Wann treffen wir uns?', 'I\'d love to! When shall we meet?'],
      [0, 'Um elf Uhr unten vor der Tür. Ich freue mich!', 'At eleven downstairs in front of the door. I\'m looking forward to it!']] },
  talk: {
    quick: [
      ['Wie war Ihr erster Tag in Deutschland?', 'What was your first day in Germany like?', 'Mein erster Tag war kalt und lang. Ich war müde, aber ich habe mich gefreut.'],
      ['Was ist heute anders als am Anfang?', 'What is different today from the beginning?', 'Heute verstehe ich viel mehr, und ich habe Freunde gefunden.'],
      ['Was möchten Sie in einem Jahr können?', 'What would you like to be able to do in a year?', 'In einem Jahr möchte ich die B1-Prüfung machen und in Vollzeit arbeiten.']],
    twist: { say: 'Und jetzt eine Frage zum Schluss: Was würden Sie einer Person sagen, die neu in Deutschland ist?', en: 'And now one last question: what would you say to someone who is new in Germany?', opts: [
      ['Ich würde sagen: Haben Sie Geduld und sprechen Sie so viel wie möglich Deutsch.', true, 'You give advice in a full sentence.'],
      ['Lernen Sie die Nachbarn kennen und machen Sie einen Integrationskurs.', true, 'You give two practical tips.'],
      ['Ich komme aus Portugal.', false, 'That doesn\'t answer the question.']] },
    talk: { who: 'an examiner in the DTZ speaking exam', start: 'a', nodes: {
      a: ['Guten Tag! Bitte stellen Sie sich vor.', 'Hello! Please introduce yourself.', 'Guten Tag! Ich heiße Daniel Costa und komme aus Portugal.',
        [[['heiße', 'name', 'bin', 'komme'], 'Danke. Seit wann leben Sie in Deutschland?', 'Thank you. Since when have you been living in Germany?', 'b']], 0],
      b: ['Seit wann leben Sie in Deutschland?', 'Since when have you been living in Germany?', 'Seit drei Jahren.',
        [[['seit', 'vor', 'jahr', 'jahren', 'monat', 'monaten'], 'Und was machen Sie beruflich?', 'And what do you do for a living?', 'c']], 0],
      c: ['Was machen Sie beruflich?', 'What do you do for a living?', 'Ich bin Krankenpfleger.',
        [[['bin', 'arbeite', 'als', 'beruf'], 'Interessant. Und wie haben Sie Deutsch gelernt?', 'Interesting. And how did you learn German?', 'd'],
         [['suche', 'keine', 'kurs', 'lerne', 'schule'], 'Verstehe. Wie lernen Sie Deutsch?', 'I see. How do you learn German?', 'd']], 0],
      d: ['Wie haben Sie Deutsch gelernt?', 'How did you learn German?', 'Ich habe einen Integrationskurs gemacht.',
        [[['kurs', 'app', 'nachbarn', 'freunde', 'gelernt', 'gemacht'], 'Sehr gut. Was sind Ihre Pläne für die Zukunft?', 'Very good. What are your plans for the future?', 'e']], 0],
      e: ['Was sind Ihre Pläne?', 'What are your plans?', 'Ich möchte die B1-Prüfung machen.',
        [[['möchte', 'will', 'plan', 'werden', 'machen'], 'Vielen Dank. Das war sehr gut!', 'Thank you very much. That was very good!', 'z']], 0],
      z: ['Viel Erfolg weiterhin!', 'Good luck for the future!'] } },
    chunks: [['Mein Name ist … Ich komme aus …', 'My name is … I come from …', 'introducing yourself'], ['Ich lebe seit … in …', 'I\'ve been living in … for …', 'saying how long'], ['Am Anfang war es schwer, aber …', 'At the beginning it was hard, but …', 'talking about the past'], ['Ich möchte später …', 'Later I\'d like to …', 'talking about plans'], ['Wie bitte? Können Sie die Frage wiederholen?', 'Pardon? Can you repeat the question?', 'asking in the exam'], ['Und Sie? / Und du?', 'And you?', 'asking back']]
  },
  task: ['speak', 'I can introduce myself in detail (DTZ speaking, part 1).', 'You are in the DTZ speaking exam. The examiner says: "Bitte stellen Sie sich vor." Talk for about one minute.', ['Name, origin, since when in Germany, where you live', 'Family and work or training', 'How you learn German and one plan for the future'], 'Mein Name ist Amira Haddad. Ich komme aus Syrien, aus Damaskus. Ich lebe seit einem Jahr in Deutschland, in Leipzig. Ich wohne in einer kleinen Wohnung im Osten der Stadt. Meine Eltern und meine Brüder leben noch in Syrien, aber meine Schwester wohnt in Hamburg. In Syrien war ich Buchhalterin, und jetzt arbeite ich in Teilzeit bei einer Steuerkanzlei. Ich lerne Deutsch im Kurs und mit meinen Nachbarn. Nächstes Jahr möchte ich die B1-Prüfung machen.'],
  episode: { title: 'Grüne Zettel für Herrn Yilmaz', text: 'Es ist Dezember. Im Hof stehen Tische mit Glühwein, Tee und Plätzchen. Alle Nachbarn sind da: Frau Becker, die WG, Jonas aus der Bäckerei und auch der Vermieter, Herr Wagner. Nur Herr Yilmaz weiß nichts.\nUm sechs Uhr kommt er mit seinen Mülltonnen in den Hof. „Überraschung!", rufen alle. An einem Baum hängen viele kleine Zettel, alle in grüner Tinte: „Danke für die Fahrräder!" – „Danke für den Tee, als ich krank war!" – „Danke, dass Sie immer an uns denken!"\nHerr Yilmaz steht ganz still. Dann liest er jeden Zettel. Sam gibt ihm einen Umschlag. Darin ist ein Formular: ein Antrag auf Anerkennung als Lehrer. „Wir helfen Ihnen", sagt Sam. Herr Yilmaz lächelt. Zum ersten Mal spricht er laut vor allen: „Ich danke Ihnen. Sie sind meine Familie hier."\nAm nächsten Morgen hängt ein neuer Zettel im Treppenhaus: „Deutschkurs für Nachbarn, jeden Dienstag um 18 Uhr. Lehrer: M. Yilmaz."',
    gloss: { dezember: 'December', hof: 'courtyard', glühwein: 'mulled wine', plätzchen: 'Christmas biscuits', vermieter: 'landlord', mülltonnen: 'bins', überraschung: 'surprise', rufen: 'shout', baum: 'tree', hängen: 'hang', denken: 'think', still: 'still, quiet', liest: 'reads', umschlag: 'envelope', darin: 'in it', antrag: 'application', anerkennung: 'recognition', laut: 'aloud', allen: 'everybody', dienstag: 'Tuesday' },
    qs: [['What hangs on the tree?', 'Many small notes in green ink|Christmas decorations|Photos', 0], ['What is in the envelope?', 'An application for recognition as a teacher|Money|A train ticket', 0], ['What does the new note say?', 'There is a German course for neighbours|The party is over|The bins are full', 0]] },
  play: { who: 'Alle Nachbarn', hint: 'Everyone knows now. Frau Becker baked, the WG organised music, Jonas brought Stollen, and Herr Wagner, the landlord, promised to write a reference for Herr Yilmaz\'s application. The mystery is solved – and the notes keep coming, now with a name.', clue: 'Herr Yilmaz macht einen Deutschkurs für die Nachbarn – jeden Dienstag um 18 Uhr.', q: 'Was schreibst du auf deinen grünen Zettel?', a: [['„Danke, dass Sie mich willkommen geheißen haben!"', 'Herr Yilmaz liest deinen Zettel zweimal. Dann steckt er ihn in sein Heft, ganz vorne.'], ['„Ich komme am Dienstag in Ihren Kurs!"', 'Am Dienstag sitzt du in der ersten Reihe. Herr Yilmaz schreibt an die Tafel – natürlich mit grüner Kreide.']] },
  gloss: { prüferin: 'examiner (f)', 'stellen sie sich vor': 'introduce yourself', kurz: 'briefly', porto: 'Porto', drei: 'three', jahren: 'years', dreizimmerwohnung: 'three-room flat', osten: 'east', stadt: 'city', beruflich: 'for a living', schichtdienst: 'shift work', großen: 'big', gefällt: 'like (gefallen)', anstrengend: 'tiring', kollegen: 'colleagues', app: 'app', freizeit: 'free time', see: 'lake', stationsleiter: 'ward manager' },
  dictation: [['Ich lebe seit drei Jahren in Deutschland.', 'I have been living in Germany for three years.'], ['Am Anfang war alles fremd.', 'At the beginning everything was strange.'], ['Zum Glück hat mir meine Nachbarin geholfen.', 'Luckily my neighbour helped me.'], ['Ich möchte die B1-Prüfung machen, weil ich hier arbeiten möchte.', 'I want to take the B1 exam because I want to work here.']]
});

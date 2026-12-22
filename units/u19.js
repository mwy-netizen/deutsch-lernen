/* Unit 19 · Freizeit und Verein (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u19', level: 'A2', title: 'Freizeit und Verein', en: 'Free time and clubs', boss: '⚽',
  goal: 'Talk about hobbies, join a club, compare options with als, wie and the superlative, and describe things with ein neuer, mein bester …',
  culture: "Germany has around 600,000 registered clubs (Vereine): sports clubs, choirs, allotment gardens, volunteer fire brigades, carnival clubs and many more. A sports club is often much cheaper than a commercial gym – adults pay maybe 10 to 25 euros a month, children less. Many clubs let you try a few sessions for free (Probetraining). Members are expected to help sometimes, for example at the summer party. Clubs are one of the best ways to meet people and practise German. Low-income families can get support for their children's club fees through the Bildung-und-Teilhabe package (15 euros a month).",
  dialogue: { id: 'verein', title: 'Joining a sports club', who: ['Jonas', 'Mehmet'], lines: [
    [0, 'Hallo! Bist du neu hier? Ich habe dich noch nie beim Training gesehen.'],
    [1, 'Hallo! Ja, heute ist mein erstes Probetraining. Ich heiße Mehmet.'],
    [0, 'Freut mich, ich bin Jonas. Ich bin der Trainer der zweiten Mannschaft. Hast du früher schon Fußball gespielt?'],
    [1, 'Ja, in der Türkei habe ich in einem kleinen Verein gespielt. Aber das ist schon fünf Jahre her.'],
    [0, 'Kein Problem. Wir sind keine Profis. Bei uns geht es vor allem um Spaß.'],
    [1, 'Das ist gut. Ich suche einen netten Verein, wo ich Leute kennenlernen kann.'],
    [0, 'Da bist du hier richtig. Nach dem Training sitzen wir oft noch im Vereinsheim zusammen.'],
    [1, 'Super. Wie oft trainiert ihr denn?'],
    [0, 'Zweimal pro Woche, dienstags und donnerstags von sieben bis halb neun. Am Wochenende haben wir meistens ein Spiel.'],
    [1, 'Und was kostet die Mitgliedschaft?'],
    [0, 'Zwölf Euro im Monat. Das ist viel billiger als ein Fitnessstudio, und du bekommst ein neues Trikot.'],
    [1, 'Das klingt gut. Ich habe auch über den Tennisverein nachgedacht, aber der ist so teuer wie zwei Fitnessstudios.'],
    [0, 'Ja, Tennis ist am teuersten. Und hier ist das Wetter egal: Wir spielen bei Regen und Schnee.'],
    [1, 'Was muss ich mitbringen?'],
    [0, 'Nur Fußballschuhe und eine Trinkflasche. Hast du deine Schuhe dabei?'],
    [1, 'Ja, aber das sind meine alten Schuhe. Ich glaube, ich brauche bald ein neues Paar.'],
    [0, 'Unser Torwart arbeitet in einem Sportgeschäft. Er kann dir bestimmt einen guten Tipp geben.'],
    [1, 'Perfekt. Muss ich mich irgendwo anmelden?'],
    [0, 'Ja, nach dem Probetraining gebe ich dir das Formular. Aber jetzt komm, wir fangen mit dem Aufwärmen an!'],
    [1, 'Ich bin bereit!']],
    qs: [["Why is Mehmet at the club today?", "It's his first trial training|He wants to watch a match|He works there", 0], ["What does Mehmet look for in a club?", "A nice club where he can meet people|A professional team|A cheap gym", 0],
      ["How much is the membership?", "12 euros a month|20 euros a month|It's free", 0], ["Who can help Mehmet with new shoes?", "The goalkeeper, who works in a sports shop|The trainer|His brother", 0]],
    qsDE: [["Warum ist Mehmet heute im Verein?", "Es ist sein erstes Probetraining|Er möchte ein Spiel sehen|Er arbeitet dort"], ["Was für einen Verein sucht Mehmet?", "Einen netten Verein, wo er Leute kennenlernen kann|Eine Profimannschaft|Ein billiges Fitnessstudio"],
      ["Was kostet die Mitgliedschaft?", "Zwölf Euro im Monat|Zwanzig Euro im Monat|Nichts"], ["Wer kann Mehmet bei neuen Schuhen helfen?", "Der Torwart, er arbeitet in einem Sportgeschäft|Der Trainer|Sein Bruder"]] },
  text: { id: 'vereine', title: 'Vereine in Deutschland', text: `„Wo drei Deutsche sind, gründen sie einen Verein", sagt ein altes Sprichwort. Das ist natürlich ein Witz, aber es gibt wirklich sehr viele Vereine in Deutschland. Fast jeder zweite Erwachsene ist Mitglied in mindestens einem Verein.
Die größte Gruppe sind die Sportvereine. Der beliebteste Sport ist Fußball, danach kommen Turnen, Tennis und Schwimmen. Aber es gibt auch Chöre, Musikvereine, Kleingartenvereine, Schachclubs und Vereine für Menschen aus einem bestimmten Land.
Warum sind Vereine so beliebt? Ein wichtiger Grund ist der Preis: Ein Sportverein ist oft viel günstiger als ein privates Studio. Ein zweiter Grund ist die Gemeinschaft. Im Verein trifft man regelmäßig dieselben Leute, man feiert zusammen und hilft sich gegenseitig. Für viele Zugewanderte ist ein Verein deshalb der beste Weg, um Freunde zu finden und Deutsch zu sprechen.
Ein Verein lebt vom Engagement seiner Mitglieder. Viele Trainer arbeiten ehrenamtlich, das heißt, sie bekommen kein Geld. Auch beim Sommerfest oder beim Kuchenverkauf helfen die Mitglieder mit.
Wer einen Verein sucht, findet Informationen auf der Webseite der Stadt oder im Gemeindeblatt. Am einfachsten ist es aber, einfach vorbeizugehen und nach einem Probetraining zu fragen.`,
    easy: `In Deutschland gibt es sehr viele Vereine. Fast jeder zweite Erwachsene ist Mitglied in einem Verein.
Die meisten Vereine sind Sportvereine. Der beliebteste Sport ist Fußball. Es gibt auch Chöre, Musikvereine und Schachclubs.
Warum sind Vereine so beliebt? Ein Sportverein ist oft billiger als ein Fitnessstudio. Und man trifft regelmäßig dieselben Leute. Für viele Zugewanderte ist ein Verein der beste Weg, um Freunde zu finden.
Viele Trainer bekommen kein Geld. Sie arbeiten ehrenamtlich. Beim Sommerfest helfen alle Mitglieder.
Informationen über Vereine findet man auf der Webseite der Stadt. Oder man geht einfach hin und fragt nach einem Probetraining.`,
    gloss: 'gründen:found, start;sprichwort:saying;witz:joke;fast:almost;jeder zweite:every second;erwachsene:adult;mitglied:member;mindestens:at least;größte:biggest;beliebteste:most popular;turnen:gymnastics;chöre:choirs;kleingartenvereine:allotment clubs;schachclubs:chess clubs;bestimmten:particular;beliebt:popular;grund:reason;günstiger:cheaper;privates:private;gemeinschaft:community;regelmäßig:regularly;dieselben:the same;gegenseitig:each other;zugewanderte:immigrants;weg:way;engagement:commitment;ehrenamtlich:as a volunteer;sommerfest:summer party;kuchenverkauf:cake sale;gemeindeblatt:local newsletter;vorbeizugehen:to drop by',
    qs: [["How many adults are members of a club?", "Almost one in two|One in ten|Almost all", 0], ["What is the most popular sport?", "Football|Tennis|Swimming", 0],
      ["What does ehrenamtlich mean?", "Working without pay|Working part-time|Working at the weekend", 0], ["What is the easiest way to find a club, according to the text?", "Just drop by and ask for a trial session|Read the newspaper|Call the town hall", 0]],
    qsDE: [["Wie viele Erwachsene sind Mitglied in einem Verein?", "Fast jeder zweite|Jeder zehnte|Fast alle"], ["Was ist der beliebteste Sport?", "Fußball|Tennis|Schwimmen"],
      ["Was bedeutet ehrenamtlich?", "Ohne Geld arbeiten|Teilzeit arbeiten|Am Wochenende arbeiten"], ["Wie findet man am einfachsten einen Verein?", "Einfach vorbeigehen und nach einem Probetraining fragen|Die Zeitung lesen|Im Rathaus anrufen"]] },
  words: `das Training|training (session)|Ich habe dich noch nie beim [Training] gesehen.|I've never seen you at training.
das Probetraining|trial session|Ja, heute ist mein erstes [Probetraining].|Yes, today is my first trial session.
der Trainer|coach|Ich bin der [Trainer] der zweiten Mannschaft.|I'm the coach of the second team.
die Mannschaft|team|Ich bin der Trainer der zweiten [Mannschaft].|I'm the coach of the second team.
früher|before, in the past|Hast du [früher] schon Fußball gespielt?|Have you played football before?
der Verein|club|Ja, in der Türkei habe ich in einem kleinen [Verein] gespielt.|Yes, in Turkey I played in a small club.
her sein|to be (time) ago|Aber das ist schon fünf Jahre [her].|But that was five years ago.
es geht um|it's about|Bei uns [geht es] vor allem [um] Spaß.|With us it's mainly about fun.
kennenlernen|to get to know|Ich suche einen netten Verein, wo ich Leute [kennenlernen] kann.|I'm looking for a nice club where I can get to know people.
richtig sein|to be in the right place|Da bist du hier [richtig].|Then you've come to the right place.
trainieren|to train|Wie oft [trainiert] ihr denn?|How often do you train?
zweimal|twice|[Zweimal] pro Woche, dienstags und donnerstags von sieben bis halb neun.|Twice a week, on Tuesdays and Thursdays from seven to half past eight.
das Spiel|game, match|Am Wochenende haben wir meistens ein [Spiel].|At the weekend we usually have a match.
die Mitgliedschaft|membership|Und was kostet die [Mitgliedschaft]?|And how much is the membership?
billiger als|cheaper than|Das ist viel [billiger als] ein Fitnessstudio, und du bekommst ein neues Trikot.|That's much cheaper than a gym, and you get a new shirt.
nachdenken über|to think about|Ich habe auch über den Tennisverein [nachgedacht]|I've also thought about the tennis club
so … wie|as … as|aber der ist [so] teuer [wie] zwei Fitnessstudios.|but it's as expensive as two gyms.
am teuersten|the most expensive|Ja, Tennis ist [am teuersten].|Yes, tennis is the most expensive.
egal|doesn't matter|Und hier ist das Wetter [egal]: Wir spielen bei Regen und Schnee.|And here the weather doesn't matter: we play in rain and snow.
das Paar|pair|Ich glaube, ich brauche bald ein neues [Paar].|I think I'll need a new pair soon.
der Torwart|goalkeeper|Unser [Torwart] arbeitet in einem Sportgeschäft.|Our goalkeeper works in a sports shop.
bestimmt|certainly|Er kann dir [bestimmt] einen guten Tipp geben.|He can certainly give you a good tip.
anfangen mit|to start with|Aber jetzt komm, wir [fangen] mit dem Aufwärmen [an]!|But now come on, we're starting with the warm-up!
bereit|ready|Ich bin [bereit]!|I'm ready!
das Mitglied|member|Fast jeder zweite Erwachsene ist [Mitglied] in mindestens einem Verein.|Almost every second adult is a member of at least one club.
beliebt|popular|Der [beliebteste] Sport ist Fußball, danach kommen Turnen, Tennis und Schwimmen.|The most popular sport is football, followed by gymnastics, tennis and swimming.
der Grund|reason|Ein wichtiger [Grund] ist der Preis|An important reason is the price
günstig|cheap, good value|Ein Sportverein ist oft viel [günstiger] als ein privates Studio.|A sports club is often much cheaper than a private gym.
die Gemeinschaft|community|Ein zweiter Grund ist die [Gemeinschaft].|A second reason is the community.
regelmäßig|regularly|Im Verein trifft man [regelmäßig] dieselben Leute|In a club you regularly meet the same people
feiern|to celebrate, to party|man [feiert] zusammen und hilft sich gegenseitig.|people celebrate together and help each other.
gegenseitig|each other, mutually|man feiert zusammen und hilft sich [gegenseitig].|people celebrate together and help each other.
ehrenamtlich|voluntary, unpaid|Viele Trainer arbeiten [ehrenamtlich], das heißt, sie bekommen kein Geld.|Many coaches work as volunteers, that means they get no money.`,
  grammar: [
    { id: 'adjunbest', short: 'ein neues Trikot', ecat: 'Cases', title: 'Ein netter Verein, mein neues Trikot: adjectives after ein, kein, mein', goal: 'Use the right adjective ending after ein, kein, mein, dein … in nominative, accusative and dative.',
      target: 'netter netten neues neue guten alten kleinen bester',
      body: `<h3>1 · The adjective shows the gender when ein can't</h3>
<p><i>ein</i> doesn't show der or das in the nominative – so the adjective does: <i>ein nett<b>er</b> Trainer</i> (der), <i>ein neu<b>es</b> Trikot</i> (das), <i>eine gut<b>e</b> Idee</i> (die).</p>
<h3>2 · The table</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th><th>plural (meine, keine)</th></tr>
<tr><td>Nom.</td><td>ein nett<b>er</b> Verein</td><td>ein neu<b>es</b> Trikot</td><td>eine gut<b>e</b> Idee</td><td>meine alt<b>en</b> Schuhe</td></tr>
<tr><td>Akk.</td><td>einen nett<b>en</b> Verein</td><td>ein neu<b>es</b> Trikot</td><td>eine gut<b>e</b> Idee</td><td>meine alt<b>en</b> Schuhe</td></tr>
<tr><td>Dat.</td><td>einem nett<b>en</b> Verein</td><td>einem neu<b>en</b> Trikot</td><td>einer gut<b>en</b> Idee</td><td>meinen alt<b>en</b> Schuhen</td></tr></table>
<h3>3 · Shortcut</h3>
<p>Only five forms are <b>not</b> -en: <i>-er</i> (der, Nom.), <i>-es</i> (das, Nom./Akk.), <i>-e</i> (die, Nom./Akk.). Everything else is <b>-en</b>.</p>
<p>Compare with der/die/das (Unit 9): <i>der neu<b>e</b> Trainer – ein neu<b>er</b> Trainer</i>.</p>`,
      ex: [
        ['f', 'Ich suche einen nett___ Verein.', 'en', 'der, Akk. → -en.'],
        ['f', 'Du bekommst ein neu___ Trikot.', 'es', 'das, Akk. → -es.'],
        ['f', 'Das ist eine gut___ Idee.', 'e', 'die → -e.'],
        ['f', 'Ich habe in einem klein___ Verein gespielt.', 'en', 'Dative → -en.'],
        ['f', 'Das sind meine alt___ Schuhe.', 'en', 'Plural after mein → -en.'],
        ['f', 'Er ist ein gut___ Trainer.', 'er', 'der, Nom. → -er.'],
        ['f', 'Er kann dir einen gut___ Tipp geben.', 'en', 'der, Akk. → -en.'],
        ['m', 'Wir haben kein … Vereinsheim.', 'großes|großer|großen', 0, 'das, Akk. → -es.'],
        ['m', 'Sie spielt in einer … Mannschaft.', 'starken|starke|starker', 0, 'Dative → -en.'],
        ['m', 'Mein … Freund heißt Ali.', 'bester|beste|besten', 0, 'der, Nom. → -er.'],
        ['o', 'ich|brauche|ein neues Paar|Schuhe', 'Ich brauche ein neues Paar Schuhe', 'ein neues Paar.'],
        ['t', 'I\'m looking for a nice club.', 'Ich suche einen netten Verein', 'einen netten.']],
      extra: [
        ['f', 'Das ist ein toll___ Spiel!', 'es', 'das, Nom. → -es.'],
        ['f', 'Wir haben keine gut___ Spieler.', 'en', 'Plural → -en.'],
        ['f', 'Ich trainiere mit meinem neu___ Trainer.', 'en', 'Dative → -en.'],
        ['f', 'Sie hat eine schön___ Stimme.', 'e', 'die, Akk. → -e.'],
        ['f', 'Er wohnt in einem klein___ Dorf.', 'en', 'Dative → -en.'],
        ['f', 'Das ist ein wichtig___ Grund.', 'er', 'der, Nom. → -er.'],
        ['m', 'Hast du ein … Hobby?', 'interessantes|interessanter|interessanten', 0, 'das → -es.'],
        ['m', 'Ich gehe mit meiner … Freundin schwimmen.', 'besten|beste|bester', 0, 'Dative → -en.'],
        ['m', 'Unser Verein hat einen … Platz.', 'neuen|neuer|neues', 0, 'der, Akk. → -en.'],
        ['o', 'wir|suchen|einen neuen|Torwart', 'Wir suchen einen neuen Torwart', 'einen neuen.'],
        ['o', 'sie|singt|in einem großen|Chor', 'Sie singt in einem großen Chor', 'Dative -en.'],
        ['t', 'That\'s a good idea!', 'Das ist eine gute Idee', 'eine gute.'],
        ['t', 'He is a nice coach.', 'Er ist ein netter Trainer', 'ein netter.'],
        ['t', 'I need new shoes.', 'Ich brauche neue Schuhe', 'No article, plural: neue.']],
      trans: [['I\'m looking for a nice club.', 'Ich suche einen netten Verein'], ['You get a new shirt. (informal)', 'Du bekommst ein neues Trikot'], ['I played in a small club.', 'Ich habe in einem kleinen Verein gespielt'],
        ['These are my old shoes.', 'Das sind meine alten Schuhe'], ['He can give you a good tip. (informal)', 'Er kann dir einen guten Tipp geben'], ['My best friend plays tennis.', 'Mein bester Freund spielt Tennis|Meine beste Freundin spielt Tennis']] },
    { id: 'superlativ', short: 'am teuersten, so … wie', ecat: 'Comparison', title: 'Tennis ist am teuersten: superlative, als and so … wie', goal: 'Compare things with als and so … wie, and say what is the best, cheapest or most popular.',
      target: 'am teuersten am besten am liebsten beliebteste größte als so wie billiger',
      body: `<h3>1 · Three steps (Unit 8: comparative)</h3>
<table><tr><th>base</th><th>comparative</th><th>superlative</th></tr>
<tr><td>billig</td><td>billiger</td><td>am billigsten</td></tr>
<tr><td>teuer</td><td>teurer</td><td>am teuersten</td></tr>
<tr><td>groß</td><td>größer</td><td>am größten</td></tr>
<tr><td>gut</td><td>besser</td><td>am besten</td></tr>
<tr><td>viel</td><td>mehr</td><td>am meisten</td></tr>
<tr><td>gern</td><td>lieber</td><td>am liebsten</td></tr></table>
<p>After -t, -d, -s, -z, -ß add <b>-est</b>: am teuer<b>sten</b>, but am heiß<b>esten</b>, am kält<b>esten</b>.</p>
<h3>2 · als and so … wie</h3>
<p>Different: comparative + <b>als</b>: <i>Der Verein ist billig<b>er als</b> ein Fitnessstudio.</i><br>The same: <b>so</b> + base + <b>wie</b>: <i>Der Tennisverein ist <b>so</b> teuer <b>wie</b> zwei Fitnessstudios.</i> Not the same: <i>nicht so … wie</i>.</p>
<h3>3 · Before a noun</h3>
<p><i>der beliebt<b>este</b> Sport, die größ<b>te</b> Gruppe, der best<b>e</b> Weg</i> – with the normal adjective endings.</p>`,
      ex: [
        ['f', 'Das ist viel billiger ___ ein Fitnessstudio.', 'als', 'Comparative + als.'],
        ['f', 'Der Tennisverein ist so teuer ___ zwei Fitnessstudios.', 'wie', 'so … wie.'],
        ['f', 'Tennis ist am ___. (teuer)', 'teuersten', 'teuer → am teuersten.'],
        ['f', 'Ich spiele am ___ Fußball. (gern)', 'liebsten', 'gern → am liebsten.'],
        ['f', 'Wer spielt am ___? (gut)', 'besten', 'gut → am besten.'],
        ['f', 'Der ___ Sport ist Fußball. (beliebt)', 'beliebteste', 'der + superlative + -e.'],
        ['f', 'Im Januar ist es am ___. (kalt)', 'kältesten', 'kalt → am kältesten.'],
        ['m', 'Mehmet ist … groß wie Jonas.', 'so|als|wie', 0, 'Same: so … wie.'],
        ['m', 'Schwimmen ist gesünder … Fernsehen.', 'als|wie|so', 0, 'Comparative + als.'],
        ['m', 'Die … Gruppe sind die Sportvereine.', 'größte|größten|am größten', 0, 'die + -e.'],
        ['o', 'ist|der Verein|billiger|als|das Studio', 'Der Verein ist billiger als das Studio', 'als after the comparative.'],
        ['t', 'Football is the most popular sport.', 'Fußball ist der beliebteste Sport|Der beliebteste Sport ist Fußball', 'der beliebteste.']],
      extra: [
        ['f', 'Ich trinke am ___ Kaffee. (viel)', 'meisten', 'viel → am meisten.'],
        ['f', 'Mein Bruder ist nicht so sportlich ___ ich.', 'wie', 'nicht so … wie.'],
        ['f', 'Im Juli ist es am ___. (heiß)', 'heißesten', 'heiß → am heißesten.'],
        ['f', 'Das ist der ___ Weg. (gut)', 'beste', 'der beste.'],
        ['f', 'Der Bus ist langsamer ___ die U-Bahn.', 'als', 'als.'],
        ['f', 'Das ___ Problem ist die Zeit. (groß)', 'größte', 'das größte.'],
        ['m', 'Which is right?', 'Ich bin älter als mein Bruder.|Ich bin älter wie mein Bruder.|Ich bin so älter als mein Bruder.', 0, 'Comparative + als.'],
        ['m', 'Welcher Sport ist am …?', 'gesündesten|gesundsten|gesündsten', 0, 'gesund → am gesündesten.'],
        ['m', 'Meine Schwester spielt … als ich.', 'besser|gut|am besten', 0, 'Comparative: besser.'],
        ['o', 'ist|Tennis|nicht so beliebt|wie|Fußball', 'Tennis ist nicht so beliebt wie Fußball', 'nicht so … wie.'],
        ['o', 'am liebsten|ich|schwimme|im Sommer', 'Im Sommer schwimme ich am liebsten||Am liebsten schwimme ich im Sommer', 'Verb second.'],
        ['t', 'The club is cheaper than the gym.', 'Der Verein ist billiger als das Fitnessstudio|Der Verein ist günstiger als das Fitnessstudio', 'als.'],
        ['t', 'He plays as well as his brother.', 'Er spielt so gut wie sein Bruder', 'so … wie.'],
        ['t', 'What do you like doing most? (informal)', 'Was machst du am liebsten', 'am liebsten.']],
      trans: [['That is much cheaper than a gym.', 'Das ist viel billiger als ein Fitnessstudio|Das ist viel günstiger als ein Fitnessstudio'], ['It is as expensive as two gyms.', 'Er ist so teuer wie zwei Fitnessstudios|Es ist so teuer wie zwei Fitnessstudios'], ['Tennis is the most expensive.', 'Tennis ist am teuersten'],
        ['Football is the most popular sport.', 'Fußball ist der beliebteste Sport|Der beliebteste Sport ist Fußball'], ['I like swimming best.', 'Ich schwimme am liebsten'], ['She isn\'t as tall as her brother.', 'Sie ist nicht so groß wie ihr Bruder']] },
    { id: 'jeder', short: 'jeder, alle, viele', ecat: 'Words', title: 'Jeder zweite, alle Mitglieder, viele Vereine: quantity words', goal: 'Use jeder, alle, viele, einige, manche, wenige correctly with the noun and the verb.',
      target: 'jeder jede jedes jeden alle viele einige manche wenige beide',
      body: `<h3>1 · jeder + singular, like der</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th></tr>
<tr><td>Nom.</td><td>jed<b>er</b> Spieler</td><td>jed<b>es</b> Kind</td><td>jed<b>e</b> Woche</td></tr>
<tr><td>Akk.</td><td>jed<b>en</b> Tag</td><td>jed<b>es</b> Jahr</td><td>jed<b>e</b> Woche</td></tr>
<tr><td>Dat.</td><td>mit jed<b>em</b> Spieler</td><td>mit jed<b>em</b> Kind</td><td>in jed<b>er</b> Stadt</td></tr></table>
<p>The verb is singular: <i>Jeder <b>ist</b> willkommen.</i></p>
<h3>2 · alle, viele, einige, manche, wenige, beide + plural</h3>
<p><i><b>Alle</b> Mitglieder helfen mit. <b>Viele</b> Trainer arbeiten ehrenamtlich. <b>Einige</b> Spieler kommen zu spät. <b>Manche</b> Vereine sind teuer. <b>Wenige</b> Leute spielen Schach. <b>Beide</b> Mannschaften haben gewonnen.</i></p>
<h3>3 · Useful</h3>
<p><i>jeden Tag</i> (every day, Akk.), <i>jeder zweite</i> (every second, one in two), <i>alle zwei Wochen</i> (every two weeks), <i>alles</i> (everything), <i>alle</i> (everybody).</p>`,
      ex: [
        ['f', 'Fast ___ zweite Erwachsene ist Mitglied. (jeder)', 'jeder', 'der Erwachsene, Nom.'],
        ['f', 'Ich trainiere ___ Tag. (jeder)', 'jeden', 'Time, Akk.: jeden Tag.'],
        ['f', '___ Woche spielen wir zweimal. (jeder)', 'Jede', 'die Woche.'],
        ['f', '___ Mitglieder helfen beim Sommerfest. (all)', 'Alle', 'alle + plural.'],
        ['f', '___ Trainer arbeiten ehrenamtlich. (many)', 'Viele', 'viele + plural.'],
        ['f', 'Jeder ___ willkommen. (sein)', 'ist', 'jeder + singular verb.'],
        ['f', 'Wir spielen ___ zwei Wochen. (every)', 'alle', 'alle zwei Wochen.'],
        ['m', 'Jedes … bekommt ein Trikot.', 'Kind|Kinder|Kindern', 0, 'jedes + singular.'],
        ['m', 'Alle … sind nett.', 'Spieler|Spielers|Spielern', 0, 'alle + plural (der Spieler, die Spieler).'],
        ['m', 'Ich spreche mit … Spieler.', 'jedem|jeden|jeder', 0, 'mit + Dat.: jedem.'],
        ['o', 'beide|Mannschaften|haben|gewonnen', 'Beide Mannschaften haben gewonnen', 'beide + plural.'],
        ['t', 'Everyone is welcome.', 'Jeder ist willkommen|Alle sind willkommen', 'jeder ist / alle sind.']],
      extra: [
        ['f', '___ Jahr gibt es ein Sommerfest. (jeder)', 'Jedes', 'das Jahr.'],
        ['f', 'In ___ Stadt gibt es Vereine. (jeder)', 'jeder', 'in + Dat., die Stadt.'],
        ['f', '___ Leute spielen Schach. (few)', 'Wenige', 'wenige.'],
        ['f', '___ Spieler kommen immer zu spät. (some)', 'Einige', 'einige.'],
        ['f', 'Ich habe ___ verstanden. (everything)', 'alles', 'alles = everything.'],
        ['f', '___ Vereine sind sehr teuer. (some, certain)', 'Manche', 'manche.'],
        ['m', 'Jeder Spieler … ein Trikot.', 'bekommt|bekommen|bekommst', 0, 'Singular verb.'],
        ['m', 'Every Monday:', 'jeden Montag|jeder Montag|jedem Montag', 0, 'Time, Akk.'],
        ['m', 'Alle … dürfen mitmachen.', 'Kinder|Kind|Kindes', 0, 'alle + plural.'],
        ['o', 'jeden Samstag|haben|wir|ein Spiel', 'Jeden Samstag haben wir ein Spiel||Wir haben jeden Samstag ein Spiel', 'Verb second.'],
        ['o', 'viele|Zugewanderte|finden|im Verein|Freunde', 'Viele Zugewanderte finden im Verein Freunde', 'Verb second.'],
        ['t', 'I train every day.', 'Ich trainiere jeden Tag', 'jeden Tag.'],
        ['t', 'All members help.', 'Alle Mitglieder helfen|Alle Mitglieder helfen mit', 'alle.'],
        ['t', 'Many coaches work as volunteers.', 'Viele Trainer arbeiten ehrenamtlich', 'viele.']],
      trans: [['Almost one in two adults is a member.', 'Fast jeder zweite Erwachsene ist Mitglied'], ['We train twice every week.', 'Wir trainieren jede Woche zweimal|Wir trainieren zweimal jede Woche'], ['All members help at the summer party.', 'Alle Mitglieder helfen beim Sommerfest|Alle Mitglieder helfen beim Sommerfest mit'],
        ['Many coaches get no money.', 'Viele Trainer bekommen kein Geld'], ['Everyone is welcome.', 'Jeder ist willkommen|Alle sind willkommen'], ['We play every two weeks.', 'Wir spielen alle zwei Wochen']] }
  ],
  roleplay: { title: 'Asking about a club', role: 'You are Frau Lehmann, the chair of the choir "Liederkranz" in a small town near Stuttgart. The learner calls or visits because they want to join. Tell them: rehearsals every Wednesday 19:30–21:00 in the community hall, 8 euros a month, no previous experience needed, a concert at Christmas. Ask what kind of music they like and whether they have sung before. Invite them to a free trial rehearsal. Use Sie at first, but offer du at the end because everyone in the choir says du.', start: 'Lehmann, Liederkranz. Guten Abend!' },
  writing: { title: 'Writing to a club', prompt: 'Sie möchten in einem Verein mitmachen (Sport, Musik, Garten …). Schreiben Sie eine E-Mail an den Verein (60–80 Wörter): Stellen Sie sich kurz vor. Was haben Sie früher gemacht? Fragen Sie nach Trainingszeiten, Kosten und einem Probetraining.',
    model: 'Liebe Mitglieder vom Schwimmverein Delfin,\nmein Name ist Mehmet Yıldız, ich bin 34 Jahre alt und wohne seit einem Jahr in Kassel. In der Türkei bin ich oft geschwommen, aber jetzt suche ich einen netten Verein, wo ich regelmäßig trainieren kann. Können Sie mir sagen, wann das Training für Erwachsene ist und was die Mitgliedschaft kostet? Kann ich vielleicht einmal zum Probetraining kommen?\nViele Grüße\nMehmet Yıldız',
    rubric: [['I introduced myself.', 'I said what I did before (Perfekt).', 'I asked about times and costs.', 'I asked for a trial session.', 'I used an adjective after ein/einen (einen netten Verein).'], 'Compare the club with another option (billiger als …).'] },
  transfer: { title: 'Signing up at the community centre', who: 'Herr Ahmadi, at the community centre (Bürgerhaus)',
    sit: 'You want to do a course or activity in your free time. You go to the Bürgerhaus to ask about the programme for adults: a cooking evening, a hiking group and a sewing course.',
    goals: ['Ask about the options and compare them', 'Choose one and say why', 'React when your favourite is full'],
    open: 'Hallo! Willkommen im Bürgerhaus. Interessieren Sie sich für unser Programm?',
    twist: 'Oh, der Nähkurs ist leider schon voll. Aber nächsten Monat beginnt ein neuer Kurs. Soll ich Sie auf die Liste setzen?',
    m1: 'Ja, ich suche ein Hobby für den Abend. Welcher Kurs ist am günstigsten? Und welcher ist am beliebtesten?',
    m2: 'Schade, aber das ist kein Problem. Bitte setzen Sie mich auf die Liste. Bis dahin komme ich gern zur Wandergruppe, die ist ja kostenlos.',
    conv: [[0, 'Hallo! Willkommen im Bürgerhaus. Interessieren Sie sich für unser Programm?', 'Hello! Welcome to the community centre. Are you interested in our programme?'],
      [1, 'Ja, ich suche ein Hobby für den Abend. Was gibt es denn?', 'Yes, I\'m looking for an evening hobby. What is there?'],
      [0, 'Wir haben einen Kochabend, eine Wandergruppe und einen Nähkurs.', 'We have a cooking evening, a hiking group and a sewing course.'],
      [1, 'Welcher Kurs ist am günstigsten?', 'Which course is the cheapest?'],
      [0, 'Die Wandergruppe ist kostenlos. Der Kochabend kostet acht Euro, der Nähkurs vierzig Euro für sechs Termine.', 'The hiking group is free. The cooking evening costs eight euros, the sewing course forty euros for six sessions.'],
      [1, 'Und welcher ist am beliebtesten?', 'And which is the most popular?'],
      [0, 'Der Nähkurs. Die Leiterin ist eine sehr nette Frau.', 'The sewing course. The leader is a very nice woman.'],
      [1, 'Ich nähe sehr gern. Dann möchte ich mich für den Nähkurs anmelden.', 'I love sewing. Then I\'d like to sign up for the sewing course.'],
      [0, 'Oh, der ist leider schon voll. Nächsten Monat beginnt aber ein neuer Kurs.', 'Oh, unfortunately it\'s already full. But a new course starts next month.'],
      [1, 'Schade. Können Sie mich auf die Liste setzen?', 'What a pity. Can you put me on the list?'],
      [0, 'Gern. Wie ist Ihr Name, und wie kann ich Sie erreichen?', 'Gladly. What\'s your name and how can I reach you?'],
      [1, 'Leyla Demir. Am besten per E-Mail. Und bis dahin komme ich zur Wandergruppe.', 'Leyla Demir. Best by email. And until then I\'ll come to the hiking group.'],
      [0, 'Prima! Die Gruppe trifft sich jeden Sonntag um zehn hier vor dem Haus.', 'Great! The group meets every Sunday at ten here in front of the building.'],
      [1, 'Was muss ich mitbringen?', 'What do I have to bring?'],
      [0, 'Nur gute Schuhe, etwas zu trinken und gute Laune!', 'Just good shoes, something to drink and a good mood!']] },
  talk: {
    quick: [
      ['Was machen Sie in Ihrer Freizeit am liebsten?', 'What do you like doing best in your free time?', 'Am liebsten gehe ich mit meinen Kindern in den Park oder ich koche für Freunde.'],
      ['Sind Sie Mitglied in einem Verein?', 'Are you a member of a club?', 'Nein, noch nicht, aber ich möchte gern in einen Laufverein gehen.'],
      ['Was ist besser: allein Sport machen oder in einer Gruppe?', 'What is better: doing sport alone or in a group?', 'In einer Gruppe macht es mehr Spaß, und man lernt neue Leute kennen.']],
    twist: { say: 'Ach, ich habe vergessen zu sagen: Jedes Mitglied muss zweimal im Jahr beim Vereinsfest helfen.', en: 'Oh, I forgot to say: every member has to help at the club party twice a year.', opts: [
      ['Kein Problem, das mache ich gern. Was muss man da machen?', true, 'You accept and ask a question.'],
      ['Hm, das ist schwierig für mich. Ich arbeite oft am Wochenende. Geht das auch anders?', true, 'You react honestly and ask for an alternative.'],
      ['Super, dann brauche ich nicht zu helfen.', false, 'Listen again: every member has to help.']] },
    talk: { who: 'Jonas, the football coach', start: 'a', nodes: {
      a: ['Hallo! Bist du neu hier?', 'Hi! Are you new here?', 'Ja, heute ist mein erstes Probetraining.',
        [[['ja', 'neu', 'probetraining', 'erstes', 'erste'], 'Willkommen! Hast du früher schon gespielt?', 'Welcome! Have you played before?', 'b']], 0],
      b: ['Hast du früher schon gespielt?', 'Have you played before?', 'Ja, in der Türkei habe ich in einem kleinen Verein gespielt.',
        [[['ja', 'gespielt', 'verein', 'früher'], 'Super! Dann zeig mal, was du kannst.', 'Great! Then show us what you can do.', 'c'],
         [['nein', 'nie', 'noch nicht'], 'Kein Problem, bei uns geht es um Spaß.', 'No problem, for us it\'s about fun.', 'c']], 0],
      c: ['Hast du noch Fragen?', 'Do you have any questions?', 'Was kostet die Mitgliedschaft?',
        [[['kostet', 'kosten', 'preis', 'mitgliedschaft', 'euro', 'geld'], 'Zwölf Euro im Monat. Das ist billiger als ein Fitnessstudio.', 'Twelve euros a month. That\'s cheaper than a gym.', 'd'],
         [['wann', 'wie oft', 'training', 'zeit', 'tage'], 'Dienstags und donnerstags um sieben.', 'Tuesdays and Thursdays at seven.', 'd']], 0],
      d: ['Möchtest du Mitglied werden?', 'Would you like to become a member?', 'Ja, sehr gern!',
        [[['ja', 'gern', 'gerne', 'klar', 'natürlich'], 'Toll! Ich gebe dir nach dem Training das Formular.', 'Great! I\'ll give you the form after training.', 'z'],
         [['nein', 'überlegen', 'weiß nicht', 'vielleicht'], 'Klar, überleg es dir in Ruhe.', 'Sure, think about it.', 'z']], 0],
      z: ['Bis Donnerstag!', 'See you on Thursday!'] } },
    chunks: [['Ich interessiere mich für …', 'I\'m interested in …', 'hobbies'], ['Am liebsten … ich …', 'Most of all I like to …', 'preferences'], ['… ist billiger als …', '… is cheaper than …', 'comparing'], ['… ist so … wie …', '… is as … as …', 'comparing'], ['Kann ich zum Probetraining kommen?', 'Can I come to a trial session?', 'joining'], ['Was kostet die Mitgliedschaft?', 'How much is the membership?', 'asking about costs']]
  },
  task: ['speak', 'I can compare free-time options and choose one.', 'A friend asks you for advice: should she join the football club (12 €/month, twice a week), the gym (35 €/month, any time) or the choir (8 €/month, Wednesdays)? Record a voice message (45–60 seconds).', ['Compare at least two options (billiger als, so … wie)', 'Say which is the best for her and why (am besten, am günstigsten)', 'Use at least one adjective with ein/einen'], 'Hallo Sara! Also, ich finde, der Chor ist am günstigsten. Er kostet nur acht Euro im Monat. Das Fitnessstudio ist viel teurer als der Fußballverein, aber du kannst jederzeit trainieren. Ich glaube, für dich ist der Fußballverein am besten: Du bekommst ein neues Trikot und lernst nette Leute kennen. Und er ist fast so flexibel wie das Fitnessstudio. Probier es doch mal aus!'],
  gloss: { jonas: '(name)', mehmet: '(name)', 'noch nie': 'never', 'freut mich': 'nice to meet you', fußball: 'football', türkei: 'Turkey', profis: 'professionals', spaß: 'fun', netten: 'nice', vereinsheim: 'clubhouse', 'sitzen … zusammen': 'sit together', 'pro woche': 'a week', 'halb neun': 'half past eight', fitnessstudio: 'gym', trikot: 'team shirt', 'das klingt gut': 'that sounds good', tennisverein: 'tennis club', regen: 'rain', schnee: 'snow', fußballschuhe: 'football boots', trinkflasche: 'water bottle', sportgeschäft: 'sports shop', tipp: 'tip', irgendwo: 'anywhere', formular: 'form', aufwärmen: 'warm-up' },
  dictation: [['Ich suche einen netten Verein.', 'I\'m looking for a nice club.'], ['Das ist viel billiger als ein Fitnessstudio.', 'That\'s much cheaper than a gym.'], ['Tennis ist am teuersten.', 'Tennis is the most expensive.'], ['Fast jeder zweite Erwachsene ist Mitglied in einem Verein.', 'Almost one in two adults is a member of a club.']]
});

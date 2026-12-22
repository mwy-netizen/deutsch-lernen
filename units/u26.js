/* Unit 26 · Leben in Deutschland: Staat und Gesellschaft (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u26', level: 'B1', title: 'Staat und Gesellschaft', en: 'State and society', boss: '🏛️',
  goal: 'Explain how things work in Germany (elections, laws, the federal states), understand Leben-in-Deutschland topics, and use the passive (wird gewählt), the genitive (des Landes) and compound nouns.',
  culture: "Germany is a federal republic with 16 federal states (Bundesländer). Each state has its own parliament and government and is responsible for schools, police and universities. The Bundestag, the national parliament, is elected every four years; it elects the Chancellor (Bundeskanzler/in). The Bundesrat represents the states. The head of state is the Federal President (Bundespräsident/in), who has mainly a representative role. The Basic Law (Grundgesetz) of 1949 guarantees basic rights such as human dignity, freedom of religion, freedom of opinion and equality of men and women. To become a German citizen you usually need B1 German, the 'Leben in Deutschland' test (33 questions, at least 17 correct) and a few years of legal residence. Since 2024 dual citizenship is generally allowed.",
  dialogue: { id: 'lid', title: 'Preparing for the Leben-in-Deutschland test', who: ['Elena', 'Yusuf'], lines: [
    [0, 'Yusuf, hast du Zeit? Ich möchte für den Einbürgerungstest üben. Kannst du mich abfragen?'],
    [1, 'Klar. Erste Frage: Wie oft wird der Bundestag gewählt?'],
    [0, 'Alle vier Jahre. Und gewählt wird er von allen deutschen Staatsangehörigen ab achtzehn.'],
    [1, 'Richtig. Zweite Frage: Von wem wird der Bundeskanzler gewählt? Vom Volk?'],
    [0, 'Nein, das ist eine Falle! Der Bundeskanzler wird vom Bundestag gewählt, nicht direkt von den Bürgern.'],
    [1, 'Sehr gut. Und welche Aufgabe hat der Bundespräsident?'],
    [0, 'Er ist das Staatsoberhaupt. Er unterschreibt die Gesetze und vertritt Deutschland im Ausland. Aber die Politik wird vor allem von der Regierung gemacht.'],
    [1, 'Genau. Jetzt etwas Schwierigeres: Was ist der Unterschied zwischen Bundestag und Bundesrat?'],
    [0, 'Im Bundestag sitzen die Abgeordneten, die vom Volk gewählt werden. Im Bundesrat sitzen Vertreter der Regierungen der Bundesländer.'],
    [1, 'Perfekt. Und wer ist für die Schulen zuständig?'],
    [0, 'Die Bundesländer. Deshalb sind die Schulsysteme auch so unterschiedlich. In Bayern wird zum Beispiel anders gelernt als in Berlin.'],
    [1, 'Das kann ich bestätigen. Meine Cousins wohnen in München, und sie haben ganz andere Ferien als wir.'],
    [0, 'Und jetzt frag mich bitte etwas über das Grundgesetz. Das finde ich am schwierigsten.'],
    [1, 'Okay: Was steht im ersten Artikel des Grundgesetzes?'],
    [0, 'Die Würde des Menschen ist unantastbar. Das bedeutet, dass jeder Mensch respektiert werden muss, egal woher er kommt.'],
    [1, 'Toll. Letzte Frage: Wann wurde das Grundgesetz beschlossen?'],
    [0, 'Hm … 1949? Im Mai, glaube ich.'],
    [1, 'Richtig, am 23. Mai 1949. Du bist wirklich gut vorbereitet!'],
    [0, 'Danke. Der Test wird nächsten Monat in der Volkshochschule geschrieben. Ich bin trotzdem ein bisschen nervös.'],
    [1, 'Das musst du nicht sein. Bei dreiunddreißig Fragen brauchst du nur siebzehn richtige Antworten.']],
    qs: [["Who elects the Chancellor?", "The Bundestag|The people directly|The Federal President", 0], ["What does the Federal President do?", "Signs laws and represents Germany abroad|Makes most of the policies|Leads the army", 0],
      ["Who is responsible for schools?", "The federal states|The Bundestag|The cities", 0], ["How many correct answers do you need in the test?", "17 out of 33|30 out of 33|All of them", 0]],
    qsDE: [["Wer wählt den Bundeskanzler?", "Der Bundestag|Das Volk direkt|Der Bundespräsident"], ["Was macht der Bundespräsident?", "Er unterschreibt Gesetze und vertritt Deutschland im Ausland|Er macht die meiste Politik|Er führt die Armee"],
      ["Wer ist für die Schulen zuständig?", "Die Bundesländer|Der Bundestag|Die Städte"], ["Wie viele richtige Antworten braucht man im Test?", "17 von 33|30 von 33|Alle"]] },
  text: { id: 'wahl', title: 'Wie wird in Deutschland gewählt?', text: `Wahlen sind ein zentraler Teil der Demokratie. In Deutschland wird auf verschiedenen Ebenen gewählt: in der Gemeinde, im Bundesland, im Bund und für das Europäische Parlament. Die Wahlen sind allgemein, unmittelbar, frei, gleich und geheim. Das bedeutet zum Beispiel, dass niemand sehen darf, wen man wählt, und dass jede Stimme gleich viel zählt.
Bei der Bundestagswahl hat jede Wählerin und jeder Wähler zwei Stimmen. Mit der Erststimme wird eine Person aus dem eigenen Wahlkreis gewählt. Mit der Zweitstimme wählt man eine Partei. Die Zweitstimme ist besonders wichtig, weil von ihr abhängt, wie viele Sitze eine Partei im Bundestag bekommt. Eine Partei muss mindestens fünf Prozent der Zweitstimmen bekommen, sonst zieht sie nicht in den Bundestag ein.
Einige Wochen vor der Wahl bekommt man eine Wahlbenachrichtigung per Post. Darauf steht, in welchem Wahllokal man wählen kann – meistens ist das eine Schule in der Nähe. Wer am Wahltag keine Zeit hat, kann vorher per Briefwahl wählen. Die Unterlagen werden dann nach Hause geschickt.
Und was ist mit Menschen ohne deutschen Pass? Bürgerinnen und Bürger der Europäischen Union dürfen bei Kommunalwahlen und bei der Europawahl wählen. In vielen Städten gibt es außerdem einen Integrationsbeirat, der von allen ausländischen Einwohnern gewählt wird. Er berät den Stadtrat in Fragen, die Zugewanderte betreffen.
Die Wahlbeteiligung bei Bundestagswahlen liegt meistens zwischen 70 und 80 Prozent. Viele Politikerinnen und Politiker wünschen sich, dass mehr junge Menschen wählen gehen.`,
    easy: `In Deutschland wählt man in der Stadt, im Bundesland, im Bund und für Europa. Die Wahlen sind frei und geheim: Niemand darf sehen, wen man wählt.
Bei der Bundestagswahl hat man zwei Stimmen. Mit der Erststimme wählt man eine Person. Mit der Zweitstimme wählt man eine Partei. Eine Partei braucht mindestens fünf Prozent, sonst kommt sie nicht in den Bundestag.
Vor der Wahl bekommt man einen Brief. Darauf steht, wo man wählen kann. Man kann auch per Brief wählen.
Menschen aus der EU dürfen in der Stadt und für Europa wählen. In vielen Städten gibt es einen Integrationsbeirat. Ihn wählen alle ausländischen Einwohner.
Ungefähr 70 bis 80 Prozent der Menschen gehen zur Bundestagswahl.`,
    gloss: 'wahlen:elections;zentraler:central;demokratie:democracy;verschiedenen:different;ebenen:levels;gemeinde:municipality;bund:federation;allgemein:universal;unmittelbar:direct;geheim:secret;stimme:vote;zählt:counts;wählerin:voter (f);erststimme:first vote;eigenen:own;wahlkreis:constituency;zweitstimme:second vote;partei:party;abhängt:depends;sitze:seats;mindestens:at least;sonst:otherwise;zieht … ein:enters;wahlbenachrichtigung:polling card;wahllokal:polling station;wahltag:election day;briefwahl:postal vote;unterlagen:documents;pass:passport;kommunalwahlen:local elections;europawahl:European election;integrationsbeirat:integration council;einwohnern:residents;berät:advises;stadtrat:city council;betreffen:concern;wahlbeteiligung:turnout;liegt:is;wünschen sich:wish',
    qs: [["What does the second vote (Zweitstimme) decide?", "How many seats a party gets|Who becomes mayor|The Federal President", 0], ["What happens to a party with less than 5%?", "It doesn't enter the Bundestag|It gets one seat|The election is repeated", 0],
      ["What can you do if you have no time on election day?", "Vote by post beforehand|Vote by phone|Nothing", 0], ["Who elects the integration council?", "All foreign residents|Only German citizens|The city council", 0]],
    qsDE: [["Was entscheidet die Zweitstimme?", "Wie viele Sitze eine Partei bekommt|Wer Bürgermeister wird|Den Bundespräsidenten"], ["Was passiert mit einer Partei unter fünf Prozent?", "Sie kommt nicht in den Bundestag|Sie bekommt einen Sitz|Die Wahl wird wiederholt"],
      ["Was kann man machen, wenn man am Wahltag keine Zeit hat?", "Vorher per Briefwahl wählen|Per Telefon wählen|Nichts"], ["Wer wählt den Integrationsbeirat?", "Alle ausländischen Einwohner|Nur deutsche Staatsbürger|Der Stadtrat"]] },
  words: `der Einbürgerungstest|citizenship test|Ich möchte für den [Einbürgerungstest] üben.|I'd like to practise for the citizenship test.
abfragen|to test (someone) orally|Kannst du mich [abfragen]?|Can you test me?
wählen|to elect, to vote|Wie oft wird der Bundestag [gewählt]?|How often is the Bundestag elected?
der Staatsangehörige|citizen, national|Und gewählt wird er von allen deutschen [Staatsangehörigen] ab achtzehn.|And it is elected by all German citizens aged eighteen and over.
die Falle|trap|Nein, das ist eine [Falle]!|No, that's a trap!
der Bürger|citizen|nicht direkt von den [Bürgern].|not directly by the citizens.
die Aufgabe|task, role|Und welche [Aufgabe] hat der Bundespräsident?|And what role does the Federal President have?
das Staatsoberhaupt|head of state|Er ist das [Staatsoberhaupt].|He is the head of state.
das Gesetz|law|Er unterschreibt die [Gesetze] und vertritt Deutschland im Ausland.|He signs the laws and represents Germany abroad.
im Ausland|abroad|Er unterschreibt die Gesetze und vertritt Deutschland [im Ausland].|He signs the laws and represents Germany abroad.
die Regierung|government|Aber die Politik wird vor allem von der [Regierung] gemacht.|But policy is mainly made by the government.
der Unterschied|difference|Was ist der [Unterschied] zwischen Bundestag und Bundesrat?|What's the difference between the Bundestag and the Bundesrat?
der Abgeordnete|member of parliament|Im Bundestag sitzen die [Abgeordneten], die vom Volk gewählt werden.|The members of parliament, who are elected by the people, sit in the Bundestag.
der Vertreter|representative|Im Bundesrat sitzen [Vertreter] der Regierungen der Bundesländer.|Representatives of the governments of the federal states sit in the Bundesrat.
das Bundesland|federal state|Im Bundesrat sitzen Vertreter der Regierungen der [Bundesländer].|Representatives of the governments of the federal states sit in the Bundesrat.
zuständig|responsible|Und wer ist für die Schulen [zuständig]?|And who is responsible for schools?
unterschiedlich|different, varied|Deshalb sind die Schulsysteme auch so [unterschiedlich].|That's why the school systems are so different.
bestätigen|to confirm|Das kann ich [bestätigen].|I can confirm that.
das Grundgesetz|Basic Law (constitution)|Und jetzt frag mich bitte etwas über das [Grundgesetz].|And now please ask me something about the Basic Law.
die Würde|dignity|Die [Würde] des Menschen ist unantastbar.|Human dignity is inviolable.
respektieren|to respect|Das bedeutet, dass jeder Mensch [respektiert] werden muss, egal woher er kommt.|That means that every person must be respected, no matter where they come from.
beschließen|to pass (a law), to decide|Wann wurde das Grundgesetz [beschlossen]?|When was the Basic Law passed?
vorbereitet|prepared|Du bist wirklich gut [vorbereitet]!|You're really well prepared!
nervös|nervous|Ich bin trotzdem ein bisschen [nervös].|I'm still a bit nervous.
die Demokratie|democracy|Wahlen sind ein zentraler Teil der [Demokratie].|Elections are a central part of democracy.
geheim|secret|Die Wahlen sind allgemein, unmittelbar, frei, gleich und [geheim].|The elections are universal, direct, free, equal and secret.
die Stimme|vote; voice|dass jede [Stimme] gleich viel zählt.|that every vote counts equally.
die Partei|(political) party|Mit der Zweitstimme wählt man eine [Partei].|With the second vote you vote for a party.
abhängen von|to depend on|weil von ihr [abhängt], wie viele Sitze eine Partei im Bundestag bekommt.|because how many seats a party gets in the Bundestag depends on it.
das Wahllokal|polling station|Darauf steht, in welchem [Wahllokal] man wählen kann|It says on it at which polling station you can vote
die Briefwahl|postal vote|Wer am Wahltag keine Zeit hat, kann vorher per [Briefwahl] wählen.|Anyone who has no time on election day can vote by post beforehand.
der Einwohner|resident, inhabitant|der von allen ausländischen [Einwohnern] gewählt wird.|which is elected by all foreign residents.
betreffen|to concern, to affect|Er berät den Stadtrat in Fragen, die Zugewanderte [betreffen].|It advises the city council on questions that concern immigrants.
die Wahlbeteiligung|(voter) turnout|Die [Wahlbeteiligung] bei Bundestagswahlen liegt meistens zwischen 70 und 80 Prozent.|Turnout at federal elections is usually between 70 and 80 percent.`,
  grammar: [
    { id: 'passiv', short: 'wird gewählt', ecat: 'Verb forms', title: 'Der Bundestag wird gewählt: the passive (present)', goal: 'Say what is done – when the action matters more than who does it – with werden + participle, and add the agent with von.',
      target: 'wird gewählt werden gewählt wird gemacht wird geschrieben werden geschickt von vom',
      body: `<h3>1 · Active or passive?</h3>
<p>Active – who does it: <i>Die Bürger <b>wählen</b> den Bundestag.</i><br>Passive – what happens: <i>Der Bundestag <b>wird</b> alle vier Jahre <b>gewählt</b>.</i></p>
<h3>2 · Form: werden + Partizip II (at the end)</h3>
<table class="conj"><tr><th>Pronoun</th><th>werden</th><th>+ participle</th></tr>
<tr><td>ich</td><td>werde</td><td rowspan="6">gewählt / gefragt / informiert …</td></tr><tr><td>du</td><td>wirst</td></tr><tr><td>er / sie / es</td><td>wird</td></tr>
<tr><td>wir</td><td>werden</td></tr><tr><td>ihr</td><td>werdet</td></tr><tr><td>sie / Sie</td><td>werden</td></tr></table>
<h3>3 · Who did it? von + Dativ</h3>
<p><i>Der Bundeskanzler wird <b>vom</b> Bundestag gewählt. Die Politik wird <b>von der</b> Regierung gemacht.</i> Often the agent is left out – that is the point of the passive.</p>
<h3>4 · Passive with modal verbs and in clauses</h3>
<p><i>Jeder Mensch <b>muss</b> respektiert <b>werden</b>.</i> (modal + participle + werden)<br><i>…, die vom Volk gewählt <b>werden</b>.</i> (werden at the end)</p>
<p>Don\'t confuse: werden + infinitive = future (Unit 24), werden + participle = passive.</p>`,
      ex: [
        ['f', 'Der Bundestag ___ alle vier Jahre gewählt. (werden)', 'wird', 'Singular: wird.'],
        ['f', 'Der Bundeskanzler wird vom Bundestag ___. (wählen)', 'gewählt', 'Participle at the end.'],
        ['f', 'Die Politik wird vor allem ___ der Regierung gemacht.', 'von', 'Agent: von + Dat.'],
        ['f', 'Die Unterlagen ___ nach Hause geschickt. (werden)', 'werden', 'Plural: werden.'],
        ['f', 'Der Test wird in der Volkshochschule ___. (schreiben)', 'geschrieben', 'schreiben → geschrieben.'],
        ['f', 'Jeder Mensch muss respektiert ___.', 'werden', 'Modal + participle + werden.'],
        ['f', 'Im Bundestag sitzen Abgeordnete, die vom Volk gewählt ___.', 'werden', 'Clause: werden last.'],
        ['m', 'Passive of: Die Bürger wählen den Bürgermeister.', 'Der Bürgermeister wird von den Bürgern gewählt.|Der Bürgermeister wird die Bürger gewählt.|Der Bürgermeister wählt von den Bürgern.', 0, 'Object → subject; von + Dat.'],
        ['m', 'In Deutschland … viel Brot gegessen.', 'wird|werden|ist', 0, 'Brot = singular.'],
        ['m', 'Ich werde morgen operiert means:', 'I\'m being operated on tomorrow.|I will operate tomorrow.|I was operated on.', 0, 'Passive.'],
        ['o', 'die Gesetze|werden|vom Bundestag|beschlossen', 'Die Gesetze werden vom Bundestag beschlossen', 'werden second, participle last.'],
        ['t', 'The Bundestag is elected every four years.', 'Der Bundestag wird alle vier Jahre gewählt', 'wird gewählt.']],
      extra: [
        ['f', 'Die Wahlbenachrichtigung ___ per Post geschickt. (werden)', 'wird', 'wird.'],
        ['f', 'In Bayern wird anders ___. (lernen)', 'gelernt', 'Impersonal passive.'],
        ['f', 'Hier ___ Deutsch gesprochen. (werden)', 'wird', 'wird gesprochen.'],
        ['f', 'Die Briefe werden ___ der Post gebracht.', 'von', 'von + Dat.'],
        ['f', 'Der Integrationsbeirat wird von allen ausländischen Einwohnern ___. (wählen)', 'gewählt', 'Participle.'],
        ['f', 'Das Formular kann online ausgefüllt ___.', 'werden', 'Modal passive.'],
        ['m', 'Who signs the laws? – Die Gesetze werden … unterschrieben.', 'vom Bundespräsidenten|von den Bundespräsident|durch Bundespräsident', 0, 'von dem → vom.'],
        ['m', 'Which is passive?', 'Die Kinder werden um acht abgeholt.|Die Kinder werden um acht abholen.|Die Kinder holen um acht ab.', 0, 'werden + participle.'],
        ['m', 'Wir … zur Wahl eingeladen.', 'werden|wird|werdet', 0, 'wir werden.'],
        ['o', 'muss|der Antrag|bis Freitag|abgegeben|werden', 'Der Antrag muss bis Freitag abgegeben werden', 'Modal second, participle + werden last.'],
        ['o', 'wird|die Miete|am Monatsanfang|überwiesen', 'Die Miete wird am Monatsanfang überwiesen', 'Passive.'],
        ['t', 'The laws are signed by the President.', 'Die Gesetze werden vom Bundespräsidenten unterschrieben|Die Gesetze werden vom Präsidenten unterschrieben', 'vom.'],
        ['t', 'German is spoken here.', 'Hier wird Deutsch gesprochen', 'wird gesprochen.'],
        ['t', 'The documents are sent home.', 'Die Unterlagen werden nach Hause geschickt', 'werden geschickt.']],
      trans: [['The Chancellor is elected by the Bundestag.', 'Der Bundeskanzler wird vom Bundestag gewählt|Die Bundeskanzlerin wird vom Bundestag gewählt'], ['Policy is mainly made by the government.', 'Die Politik wird vor allem von der Regierung gemacht'], ['The test is written at the adult education centre.', 'Der Test wird in der Volkshochschule geschrieben'],
        ['Every person must be respected.', 'Jeder Mensch muss respektiert werden'], ['The documents are sent home.', 'Die Unterlagen werden nach Hause geschickt'], ['How often is the Bundestag elected?', 'Wie oft wird der Bundestag gewählt']] },
    { id: 'genitiv', short: 'des Landes, der Stadt', ecat: 'Cases', title: 'Die Würde des Menschen: the genitive', goal: 'Show belonging with the genitive (des, der, eines, meines …) in written German, and know when von + Dativ is used instead.',
      target: 'des der eines einer meines meiner Menschen Landes Grundgesetzes',
      body: `<h3>1 · The genitive = "of"</h3>
<p><i>die Würde <b>des</b> Mensch<b>en</b>, der erste Artikel <b>des</b> Grundgesetz<b>es</b>, die Regierungen <b>der</b> Bundesländer, die Interessen <b>der</b> Mitarbeiter</i>.</p>
<h3>2 · Forms</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th><th>plural</th></tr>
<tr><td>definite</td><td><b>des</b> Staat<b>es</b></td><td><b>des</b> Land<b>es</b></td><td><b>der</b> Stadt</td><td><b>der</b> Bürger</td></tr>
<tr><td>indefinite / mein</td><td><b>eines / meines</b> Freund<b>es</b></td><td><b>eines</b> Kind<b>es</b></td><td><b>einer / meiner</b> Kollegin</td><td><b>meiner</b> Eltern</td></tr></table>
<p>Masculine and neuter nouns add <b>-s</b> or <b>-es</b> (one syllable: usually -es). Some masculine nouns add <b>-n</b>: des Mensch<b>en</b>, des Kollege<b>n</b> (Unit 32).</p>
<h3>3 · Spoken German: von + Dativ</h3>
<p>Writing: <i>das Auto <b>meines Bruders</b></i>. Speaking: <i>das Auto <b>von meinem Bruder</b></i>. Names: <i>Lisas Auto</i> (Unit 7). Question: <b>wessen?</b> (whose?)</p>
<h3>4 · Adjectives in the genitive: -en</h3>
<p><i>der Rat <b>der</b> ausländisch<b>en</b> Einwohner, das Ende <b>des</b> zweit<b>en</b> Weltkriegs</i>.</p>`,
      ex: [
        ['f', 'Die Würde ___ Menschen ist unantastbar. (der)', 'des', 'der Mensch → des Menschen.'],
        ['f', 'Was steht im ersten Artikel des ___? (Grundgesetz)', 'Grundgesetzes', 'das → des …es.'],
        ['f', 'Im Bundesrat sitzen Vertreter ___ Bundesländer. (die, pl.)', 'der', 'Plural → der.'],
        ['f', 'Der Bürgermeister ___ Stadt heißt Herr Kühn. (die)', 'der', 'die Stadt → der Stadt.'],
        ['f', 'Das ist das Auto meines ___. (Bruder)', 'Bruders', 'der → -s.'],
        ['f', 'Die Interessen ___ Mitarbeiter werden vertreten. (die, pl.)', 'der', 'Plural.'],
        ['f', 'Die Hauptstadt des ___ ist Berlin. (Land)', 'Landes', 'das Land → des Landes.'],
        ['m', 'Spoken alternative to: das Haus meiner Eltern', 'das Haus von meinen Eltern|das Haus von meine Eltern|das Haus meinen Eltern', 0, 'von + Dat.'],
        ['m', '… Tasche ist das? – Die von Anna.', 'Wessen|Wem|Wen', 0, 'whose = wessen.'],
        ['m', 'Das Ende … Krieges', 'des zweiten|der zweiten|des zweites', 0, 'Genitive adjective: -en.'],
        ['o', 'das ist|die Wohnung|meiner|Tante', 'Das ist die Wohnung meiner Tante', 'die Tante → meiner.'],
        ['t', 'the parliament of the state', 'das Parlament des Landes|das Parlament des Bundeslandes', 'des Landes.']],
      extra: [
        ['f', 'Die Farbe ___ Autos ist rot. (das)', 'des', 'das → des.'],
        ['f', 'Die Kinder ___ Nachbarin spielen im Hof. (meine)', 'meiner', 'die → meiner.'],
        ['f', 'Am Anfang ___ Jahres gibt es viele Termine. (das)', 'des', 'des Jahres.'],
        ['f', 'Das Büro ___ Chefs ist im zweiten Stock. (der)', 'des', 'der → des …s.'],
        ['f', 'Die Meinung ___ Bürger ist wichtig. (die, pl.)', 'der', 'Plural.'],
        ['f', 'Der Name ___ Kollegen ist Tim. (mein)', 'meines', 'meines Kollegen (n-noun).'],
        ['m', 'die Rechte … Frau', 'der|des|die', 0, 'die Frau → der.'],
        ['m', 'die Geschichte … Stadt', 'dieser|diesen|dieses', 0, 'die → dieser.'],
        ['m', 'The president\'s task:', 'die Aufgabe des Präsidenten|die Aufgabe der Präsident|die Aufgabe des Präsident', 0, 'n-noun: des Präsidenten.'],
        ['o', 'die Sitzung|des Stadtrats|beginnt|um 18 Uhr', 'Die Sitzung des Stadtrats beginnt um 18 Uhr', 'des Stadtrats.'],
        ['o', 'das|Fahrrad|meines Sohnes|ist kaputt', 'Das Fahrrad meines Sohnes ist kaputt', 'meines Sohnes.'],
        ['t', 'my sister\'s flat (written style)', 'die Wohnung meiner Schwester', 'meiner Schwester.'],
        ['t', 'Whose bag is that?', 'Wessen Tasche ist das', 'Wessen.'],
        ['t', 'the end of the year', 'das Ende des Jahres|Ende des Jahres', 'des Jahres.']],
      trans: [['Human dignity is inviolable.', 'Die Würde des Menschen ist unantastbar'], ['the first article of the Basic Law', 'der erste Artikel des Grundgesetzes'], ['the governments of the federal states', 'die Regierungen der Bundesländer'],
        ['my brother\'s car (written style)', 'das Auto meines Bruders'], ['the mayor of the city', 'der Bürgermeister der Stadt|die Bürgermeisterin der Stadt'], ['the interests of the employees', 'die Interessen der Mitarbeiter|die Interessen der Arbeitnehmer']] },
    { id: 'komposita', short: 'Bundes|tags|wahl', ecat: 'Words', title: 'Bundestagswahl, Wahlbeteiligung: compound nouns', goal: 'Understand and build long compound nouns: the last part decides the meaning and the article.',
      target: 'Bundestag Bundestagswahl Wahllokal Wahlbeteiligung Einbürgerungstest Staatsangehörigkeit',
      body: `<h3>1 · The last word is the main word</h3>
<p><i>die Wahl + das Lokal = <b>das</b> Wahllokal</i> (a place for the election). <i>der Bund + der Tag + die Wahl = <b>die</b> Bundestagswahl</i>. The article always comes from the <b>last</b> part.</p>
<h3>2 · Read them backwards</h3>
<table><tr><th>compound</th><th>backwards</th><th>meaning</th></tr>
<tr><td>die Wahl|benachrichtigung</td><td>a notification – for the election</td><td>polling card</td></tr>
<tr><td>der Einbürgerung|s|test</td><td>a test – for naturalisation</td><td>citizenship test</td></tr>
<tr><td>das Staats|ober|haupt</td><td>a head – the top one – of the state</td><td>head of state</td></tr>
<tr><td>die Kommunal|wahl</td><td>an election – local</td><td>local election</td></tr></table>
<h3>3 · Linking letters: -s-, -n-, -es-, -e-</h3>
<p>After <b>-ung, -heit, -keit, -schaft, -ion, -tät</b> there is always an <b>-s-</b>: Einbürgerung<b>s</b>test, Regierung<b>s</b>chef, Gesundheit<b>s</b>system. Others: Bürger<b>meister</b>, Straße<b>n</b>bahn, Kind<b>er</b>garten.</p>
<h3>4 · Short forms</h3>
<p><i>der Bundestag → die Bundestagswahl → die Bundestagswahlbeteiligung</i>. Don't panic: break the word into parts.</p>`,
      ex: [
        ['m', 'Article of: Wahl + Lokal', 'das Wahllokal|die Wahllokal|der Wahllokal', 0, 'das Lokal → das.'],
        ['m', 'Article of: Stadt + Rat', 'der Stadtrat|die Stadtrat|das Stadtrat', 0, 'der Rat → der.'],
        ['m', 'Wahlbeteiligung means:', 'turnout (participation in the election)|election day|election poster', 0, 'Beteiligung = participation.'],
        ['m', 'Staatsangehörigkeit means:', 'nationality, citizenship|state government|national holiday', 0, 'belonging to a state.'],
        ['f', 'Regierung + Chef = Regierung___chef', 's', 'After -ung: -s-.'],
        ['f', 'Einbürgerung + Test = der Einbürgerung___test', 's', 'After -ung: -s-.'],
        ['f', 'Gesundheit + System = das Gesundheit___system', 's', 'After -heit: -s-.'],
        ['f', 'Bundestag + Wahl = die ___', 'Bundestagswahl', 'One word.'],
        ['m', 'Article of: Brief + Wahl', 'die Briefwahl|der Briefwahl|das Briefwahl', 0, 'die Wahl → die.'],
        ['m', 'Ausländerbehörde: what is it?', 'an office (authority) for foreigners|a foreign country|a foreign shop', 0, 'Behörde = authority.'],
        ['f', 'Wohnung + Suche = die Wohnung___suche', 's', 'After -ung: -s-.'],
        ['t', 'local election', 'die Kommunalwahl|Kommunalwahl', 'Kommunal + Wahl.']],
      extra: [
        ['m', 'Article of: Arbeit + Vertrag', 'der Arbeitsvertrag|die Arbeitsvertrag|das Arbeitsvertrag', 0, 'der Vertrag.'],
        ['m', 'Article of: Kinder + Garten', 'der Kindergarten|die Kindergarten|das Kindergarten', 0, 'der Garten.'],
        ['m', 'Article of: Haus + Tür', 'die Haustür|der Haustür|das Haustür', 0, 'die Tür.'],
        ['f', 'Bewerbung + Gespräch = das Bewerbung___gespräch', 's', 'After -ung: -s-.'],
        ['f', 'Freiheit + Recht = das Freiheit___recht', 's', 'After -heit.'],
        ['f', 'Religion + Freiheit = die Religion___freiheit', 's', 'After -ion.'],
        ['m', 'Meinungsfreiheit means:', 'freedom of opinion|opinion poll|free time', 0, 'Meinung + Freiheit.'],
        ['m', 'Gleichberechtigung means:', 'equal rights|equal pay|same weight', 0, 'gleich + Berechtigung.'],
        ['m', 'Wahlplakat means:', 'election poster|election result|polling card', 0, 'Plakat = poster.'],
        ['f', 'Stadt + Verwaltung = die ___', 'Stadtverwaltung', 'One word.'],
        ['f', 'Einwohner + Meldeamt = das ___', 'Einwohnermeldeamt', 'One word.'],
        ['t', 'freedom of religion', 'die Religionsfreiheit|Religionsfreiheit', 'Religion + s + Freiheit.'],
        ['t', 'citizenship test', 'der Einbürgerungstest|Einbürgerungstest', 'Einbürgerung + s + Test.'],
        ['t', 'city council', 'der Stadtrat|Stadtrat', 'Stadt + Rat.']],
      trans: [['the federal election', 'die Bundestagswahl'], ['the polling station', 'das Wahllokal'], ['the citizenship test', 'der Einbürgerungstest'],
        ['the head of state', 'das Staatsoberhaupt'], ['freedom of opinion', 'die Meinungsfreiheit'], ['the turnout', 'die Wahlbeteiligung']] }
  ],
  roleplay: { title: 'Explaining the German system', role: 'You are Frau Lindner, a volunteer at a "Café International" who helps newcomers. The learner has been in Germany for a few years. Ask them to explain things to you as if you were a newcomer from abroad: how elections work, who is responsible for schools, what the Basic Law is. Ask follow-up questions ("Und wer wählt den Bundeskanzler?", "Darf man als Ausländer wählen?"). Correct gently if something is wrong. Use Sie.', start: 'Stellen Sie sich vor, ich bin gerade erst nach Deutschland gekommen. Können Sie mir erklären, wie hier eigentlich gewählt wird?' },
  writing: { title: 'Explaining something in a forum', prompt: 'In einem Forum für Neuankömmlinge fragt jemand: „Ich verstehe das politische System in Deutschland nicht. Wer macht hier eigentlich was?" Schreiben Sie eine Antwort (90–110 Wörter): Erklären Sie Bundestag, Bundeskanzler und Bundesländer. Benutzen Sie das Passiv. Geben Sie einen Tipp, wo man mehr Informationen bekommt.',
    model: 'Hallo! Ich erkläre es dir gern kurz. Der Bundestag ist das Parlament. Er wird alle vier Jahre von allen deutschen Staatsangehörigen ab 18 gewählt. Die Gesetze werden im Bundestag beschlossen. Der Bundeskanzler oder die Bundeskanzlerin wird nicht direkt vom Volk, sondern vom Bundestag gewählt und leitet die Regierung. Außerdem gibt es 16 Bundesländer. Sie haben eigene Regierungen und sind zum Beispiel für die Schulen und die Polizei zuständig. Deshalb wird in Bayern anders gelernt als in Hamburg. Mein Tipp: Die Bundeszentrale für politische Bildung hat viele Informationen in einfacher Sprache, auch auf Englisch und Arabisch. Viel Erfolg!',
    rubric: [['I explained at least three parts of the system.', 'I used the passive at least three times (wird gewählt …).', 'I used von + agent or the genitive.', 'I gave a tip with a source.', 'Clear structure: greeting – explanation – tip.'], 'Compare with the system in your country (Im Gegensatz zu …).'] },
  transfer: { title: 'At the naturalisation office', who: 'Herr Bauer, at the naturalisation office (Einbürgerungsbehörde)',
    sit: 'You want to apply for German citizenship. You have an appointment to find out what you need. You live in Germany legally, work full-time and have a B1 certificate.',
    goals: ['Explain why you are there and your situation', 'Ask which documents are needed and how the process works (passive)', 'React when a document is missing'],
    open: 'Guten Tag, nehmen Sie Platz. Sie interessieren sich für die Einbürgerung?',
    twist: 'Ihr B1-Zertifikat ist gut. Aber den Einbürgerungstest haben Sie noch nicht gemacht. Ohne den Test kann der Antrag nicht bearbeitet werden.',
    m1: 'Guten Tag. Ja, ich lebe seit sechs Jahren in Deutschland und möchte gern die deutsche Staatsangehörigkeit beantragen. Können Sie mir sagen, welche Unterlagen gebraucht werden?',
    m2: 'Ach so, das wusste ich nicht. Wo kann der Test gemacht werden, und wie lange dauert es, bis das Ergebnis geschickt wird? Dann melde ich mich sofort an.',
    conv: [[0, 'Guten Tag, nehmen Sie Platz. Sie interessieren sich für die Einbürgerung?', 'Hello, have a seat. You\'re interested in naturalisation?'],
      [1, 'Ja, ich lebe seit sechs Jahren in Deutschland und möchte die deutsche Staatsangehörigkeit beantragen.', 'Yes, I\'ve lived in Germany for six years and would like to apply for German citizenship.'],
      [0, 'Gut. Arbeiten Sie?', 'Good. Do you work?'],
      [1, 'Ja, Vollzeit, als Pflegefachkraft. Welche Unterlagen werden gebraucht?', 'Yes, full-time, as a nurse. Which documents are needed?'],
      [0, 'Ihr Pass, die Aufenthaltserlaubnis, Gehaltsnachweise, das Sprachzertifikat und das Ergebnis des Einbürgerungstests.', 'Your passport, residence permit, proof of salary, the language certificate and the result of the citizenship test.'],
      [1, 'Das B1-Zertifikat habe ich hier. Aber den Test habe ich noch nicht gemacht.', 'I have the B1 certificate here. But I haven\'t done the test yet.'],
      [0, 'Ohne den Test kann der Antrag leider nicht bearbeitet werden.', 'Without the test the application unfortunately can\'t be processed.'],
      [1, 'Wo wird der Test angeboten?', 'Where is the test offered?'],
      [0, 'An der Volkshochschule. Die Termine werden auf der Webseite veröffentlicht.', 'At the adult education centre. The dates are published on the website.'],
      [1, 'Und wie lange dauert es, bis das Ergebnis geschickt wird?', 'And how long does it take until the result is sent?'],
      [0, 'Ungefähr vier bis sechs Wochen. Danach können Sie den Antrag stellen.', 'About four to six weeks. Then you can submit the application.'],
      [1, 'Darf ich meine alte Staatsangehörigkeit behalten?', 'Can I keep my old citizenship?'],
      [0, 'Ja, seit 2024 ist die doppelte Staatsangehörigkeit grundsätzlich erlaubt.', 'Yes, since 2024 dual citizenship has generally been allowed.'],
      [1, 'Das ist eine gute Nachricht. Dann melde ich mich sofort für den Test an.', 'That\'s good news. Then I\'ll register for the test straight away.'],
      [0, 'Sehr gut. Hier ist ein Merkblatt mit allen Informationen. Viel Erfolg!', 'Very good. Here\'s an information sheet with everything. Good luck!']] },
  talk: {
    quick: [
      ['Wie wird in Ihrem Herkunftsland gewählt?', 'How are elections held in your country of origin?', 'In meinem Land wird der Präsident direkt vom Volk gewählt, alle fünf Jahre.'],
      ['Welches Grundrecht finden Sie am wichtigsten?', 'Which basic right do you find most important?', 'Ich finde die Meinungsfreiheit am wichtigsten, weil man ohne sie keine echte Demokratie hat.'],
      ['Möchten Sie die deutsche Staatsangehörigkeit? Warum (nicht)?', 'Would you like German citizenship? Why (not)?', 'Ja, weil ich dann auch bei der Bundestagswahl wählen kann und hier meine Zukunft sehe.']],
    twist: { say: 'Moment, ich glaube, da hast du dich geirrt: Der Bundespräsident wird nicht vom Bundestag allein gewählt, sondern von der Bundesversammlung.', en: 'Wait, I think you\'ve made a mistake there: the Federal President isn\'t elected by the Bundestag alone, but by the Federal Convention.', opts: [
      ['Oh, stimmt! Danke. Was ist denn die Bundesversammlung genau?', true, 'You accept the correction and ask.'],
      ['Wirklich? Das muss ich noch mal nachlesen. Weißt du, wer dazugehört?', true, 'You react and ask for more information.'],
      ['Nein, der Bundespräsident wird vom Volk gewählt.', false, 'That\'s not right: he\'s elected by the Federal Convention.']] },
    talk: { who: 'Yusuf, your study partner', start: 'a', nodes: {
      a: ['Wie oft wird der Bundestag gewählt?', 'How often is the Bundestag elected?', 'Alle vier Jahre.',
        [[['vier', 'jahre', 'alle'], 'Richtig! Und von wem wird der Bundeskanzler gewählt?', 'Right! And who elects the Chancellor?', 'b'],
         [['fünf', 'zwei', 'jedes jahr'], 'Leider falsch: alle vier Jahre. Von wem wird der Bundeskanzler gewählt?', 'Wrong, unfortunately: every four years. Who elects the Chancellor?', 'b']], 0],
      b: ['Von wem wird der Bundeskanzler gewählt?', 'Who elects the Chancellor?', 'Vom Bundestag.',
        [[['bundestag', 'parlament', 'abgeordneten'], 'Sehr gut! Wer ist für die Schulen zuständig?', 'Very good! Who is responsible for schools?', 'c'],
         [['volk', 'bürger', 'menschen'], 'Nein, das ist die Falle: vom Bundestag! Wer ist für die Schulen zuständig?', 'No, that\'s the trap: by the Bundestag! Who is responsible for schools?', 'c']], 0],
      c: ['Wer ist für die Schulen zuständig?', 'Who is responsible for schools?', 'Die Bundesländer.',
        [[['bundesländer', 'länder', 'land', 'bundesland'], 'Perfekt! Was steht im ersten Artikel des Grundgesetzes?', 'Perfect! What does the first article of the Basic Law say?', 'd'],
         [['bund', 'regierung', 'stadt', 'kanzler'], 'Nicht ganz: die Bundesländer. Was steht im ersten Artikel des Grundgesetzes?', 'Not quite: the federal states. What does the first article of the Basic Law say?', 'd']], 0],
      d: ['Was steht im ersten Artikel?', 'What does the first article say?', 'Die Würde des Menschen ist unantastbar.',
        [[['würde', 'mensch', 'unantastbar'], 'Toll, du bist super vorbereitet!', 'Great, you\'re really well prepared!', 'z']], 0],
      z: ['Viel Erfolg beim Test!', 'Good luck in the test!'] } },
    chunks: [['… wird von … gewählt.', '… is elected by …', 'explaining'], ['… ist für … zuständig.', '… is responsible for …', 'explaining'], ['Der Unterschied zwischen … und … ist, dass …', 'The difference between … and … is that …', 'comparing'], ['Das bedeutet, dass …', 'That means that …', 'explaining'], ['Im Gegensatz zu meinem Land …', 'In contrast to my country …', 'comparing'], ['Da hast du dich geirrt.', 'You\'ve made a mistake there.', 'correcting politely']]
  },
  task: ['speak', 'I can explain how something works in Germany.', 'A new colleague from Spain asks you: "Wie funktioniert das mit den Wahlen hier?" Explain in 60–90 seconds.', ['Who is elected, how often and by whom (Passiv)', 'The two votes (Erststimme, Zweitstimme) or postal voting', 'Who may vote (Staatsangehörige, EU-Bürger) and one personal comment'], 'Also, der Bundestag wird alle vier Jahre gewählt. Jeder Wähler hat zwei Stimmen: Mit der Erststimme wird eine Person aus dem Wahlkreis gewählt, mit der Zweitstimme eine Partei. Der Bundeskanzler wird dann vom Bundestag gewählt, nicht direkt vom Volk. Wählen dürfen alle deutschen Staatsangehörigen ab achtzehn. Du als EU-Bürger darfst aber bei der Kommunalwahl und bei der Europawahl wählen. Wenn du am Wahltag keine Zeit hast, kannst du per Briefwahl wählen. Ich finde es wichtig, dass man wählen geht, weil jede Stimme zählt.'],
  gloss: { elena: '(name)', yusuf: '(name)', üben: 'practise', bundestag: 'federal parliament', richtig: 'right', bundeskanzler: 'Federal Chancellor', volk: 'people', direkt: 'directly', bundespräsident: 'Federal President', vertritt: 'represents', 'vor allem': 'mainly', schwierigeres: 'more difficult', bundesrat: 'Federal Council', schulsysteme: 'school systems', bayern: 'Bavaria', cousins: 'cousins', münchen: 'Munich', ferien: 'holidays', artikel: 'article', unantastbar: 'inviolable', egal: 'no matter', volkshochschule: 'adult education centre', 'trotzdem': 'still' },
  dictation: [['Der Bundestag wird alle vier Jahre gewählt.', 'The Bundestag is elected every four years.'], ['Der Bundeskanzler wird vom Bundestag gewählt.', 'The Chancellor is elected by the Bundestag.'], ['Die Würde des Menschen ist unantastbar.', 'Human dignity is inviolable.'], ['Die Bundesländer sind für die Schulen zuständig.', 'The federal states are responsible for schools.']]
});

/* Unit 7 · Familie und Feste (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u7', level: 'A1', title: 'Familie und Feste', en: 'Family and celebrations', boss: '🎂',
  goal: 'Talk about your family, invite people and accept or decline an invitation, and congratulate someone.',
  culture: "Never wish someone a happy birthday before the day: it is thought to bring bad luck. At work the birthday person often brings the cake. When you are invited to someone's home, be on time (or at most 10–15 minutes late) and bring a small present: flowers, chocolates or a bottle of wine. Christmas Eve (Heiligabend, 24 December) is the big family evening with presents; New Year's Eve (Silvester) is for friends and fireworks.",
  dialogue: { id: 'geburtstag', title: 'A birthday invitation', who: ['Helga', 'Amira'], lines: [
    [0, 'Hallo Amira! Du siehst glücklich aus. Gibt es etwas Neues?'],
    [1, 'Hallo Helga! Ja, am Samstag habe ich Geburtstag.'],
    [0, 'Oh, wie schön! Wie alt wirst du denn?'],
    [1, 'Ich werde dreißig. Ich mache eine kleine Feier. Möchtest du auch kommen?'],
    [0, 'Sehr gern! Wann beginnt die Feier?'],
    [1, 'Um sieben Uhr. Meine Schwester kommt auch, sie wohnt in Hamburg.'],
    [0, 'Hast du viele Geschwister?'],
    [1, 'Ja, ich habe eine Schwester und zwei Brüder. Meine Brüder wohnen noch bei meinen Eltern in Syrien.'],
    [0, 'Du vermisst sie bestimmt sehr.'],
    [1, 'Ja, sehr. Aber wir telefonieren jeden Sonntag. Hast du Kinder?'],
    [0, 'Ja, einen Sohn. Er ist verheiratet und hat zwei Kinder. Schau mal, das sind meine Enkel.'],
    [1, 'Wie süß! Wie heißen sie?'],
    [0, 'Paul und Mia. Paul ist sechs und Mia ist vier. Sag mal, was wünschst du dir zum Geburtstag?'],
    [1, 'Ach, nichts Besonderes. Bring einfach gute Laune mit!'],
    [0, 'Das kann ich. Ich backe dir einen Kuchen!'],
    [1, 'Danke, das ist lieb von dir!']],
    qs: [["How old will Amira be?", "Thirty|Twenty|Forty", 0], ["Where does her sister live?", "In Hamburg|In Syria|In Leipzig", 0],
      ["How often does Amira phone her family?", "Every Sunday|Every day|Once a month", 0], ["What will Helga bring?", "A cake|Flowers|A book", 0]] },
  text: { id: 'feste', title: 'Feste in Deutschland', text: `In Deutschland feiert man Geburtstage gern. Aber Achtung: Man gratuliert nie vor dem Geburtstag, das bringt Unglück. Am Geburtstag sagt man „Herzlichen Glückwunsch!" oder „Alles Gute!". Bei der Arbeit bringt das Geburtstagskind oft selbst einen Kuchen für die Kollegen mit.
Das wichtigste Fest im Jahr ist Weihnachten. Am 24. Dezember, dem Heiligabend, schmückt man den Weihnachtsbaum und gibt sich Geschenke. Viele Familien essen zusammen und gehen in die Kirche. Am 31. Dezember feiert man Silvester mit Freunden und Feuerwerk. Um Mitternacht wünscht man sich „Ein gutes neues Jahr!".
Amira erzählt: „Letztes Jahr hat mich meine Kollegin zu Weihnachten eingeladen. Ich habe mit ihrer Familie gefeiert. Ihre Mutter hat mir Plätzchen geschenkt, und ihr Vater hat uns Geschichten erzählt. Ich habe ihnen Baklava mitgebracht. Das hat allen geschmeckt. Für mich war es ein schöner Abend, denn meine Familie ist weit weg."`,
    easy: `In Deutschland feiert man gern Geburtstag. Aber man gratuliert nie vor dem Geburtstag. Am Geburtstag sagt man „Herzlichen Glückwunsch!". Bei der Arbeit bringt das Geburtstagskind oft einen Kuchen mit.
Das wichtigste Fest ist Weihnachten. Am 24. Dezember gibt es einen Weihnachtsbaum und Geschenke. Viele Familien essen zusammen. Am 31. Dezember ist Silvester. Man feiert mit Freunden und Feuerwerk.
Amira erzählt: „Meine Kollegin hat mich zu Weihnachten eingeladen. Ich habe mit ihrer Familie gefeiert. Ihre Mutter hat mir Plätzchen geschenkt. Ich habe Baklava mitgebracht. Das hat allen geschmeckt."`,
    gloss: 'feiert:celebrates (feiern);geburtstage:birthdays;nie:never;vor:before;bringt:brings;unglück:bad luck;herzlichen glückwunsch:happy birthday, congratulations;alles gute:all the best;geburtstagskind:birthday girl/boy;selbst:himself, herself;kollegen:colleagues;wichtigste:most important;fest:festival, party;weihnachten:Christmas;heiligabend:Christmas Eve;schmückt:decorates;weihnachtsbaum:Christmas tree;gibt sich:give each other;kirche:church;silvester:New Year\'s Eve;feuerwerk:fireworks;mitternacht:midnight;letztes jahr:last year;kollegin:colleague (f);gefeiert:celebrated;plätzchen:Christmas biscuits;geschichten:stories;erzählt:told;baklava:baklava;mitgebracht:brought along;allen:everybody;weit weg:far away',
    qs: [["When should you NOT congratulate someone?", "Before their birthday|On their birthday|After their birthday", 0], ["What does the birthday person often bring to work?", "A cake|Flowers|Wine", 0],
      ["What happens at midnight on New Year's Eve?", "People wish each other a happy new year|People go to church|People open presents", 0], ["What did Amira bring?", "Baklava|Biscuits|A Christmas tree", 0]] },
  words: `glücklich|happy|Du siehst [glücklich] aus.|You look happy.
aussehen|to look (+ adjective)|Du [siehst] glücklich [aus].|You look happy.
der Geburtstag|birthday|Ja, am Samstag habe ich [Geburtstag].|Yes, on Saturday it's my birthday.
alt|old|Wie [alt] wirst du denn?|How old will you be?
werden|to become; will be (age)|Ich [werde] dreißig.|I'll be thirty.
die Feier|party, celebration|Ich mache eine kleine [Feier].|I'm having a small party.
beginnen|to begin|Wann [beginnt] die Feier?|When does the party start?
die Schwester|sister|Meine [Schwester] kommt auch, sie wohnt in Hamburg.|My sister is coming too, she lives in Hamburg.
die Geschwister|brothers and sisters|Hast du viele [Geschwister]?|Do you have many brothers and sisters?
der Bruder|brother|Ja, ich habe eine Schwester und zwei [Brüder].|Yes, I have a sister and two brothers.
die Eltern|parents|Meine Brüder wohnen noch bei meinen [Eltern] in Syrien.|My brothers still live with my parents in Syria.
vermissen|to miss (someone)|Du [vermisst] sie bestimmt sehr.|You must miss them a lot.
bestimmt|surely, certainly|Du vermisst sie [bestimmt] sehr.|You must miss them a lot.
telefonieren|to talk on the phone|Aber wir [telefonieren] jeden Sonntag.|But we talk on the phone every Sunday.
das Kind|child|Hast du [Kinder]?|Do you have children?
der Sohn|son|Ja, einen [Sohn].|Yes, a son.
verheiratet|married|Er ist [verheiratet] und hat zwei Kinder.|He is married and has two children.
der Enkel|grandchild (grandson)|Schau mal, das sind meine [Enkel].|Look, these are my grandchildren.
süß|sweet, cute|Wie [süß]!|How sweet!
sich wünschen|to wish for, want (as a present)|Sag mal, was [wünschst] du [dir] zum Geburtstag?|Tell me, what would you like for your birthday?
die Laune|mood|Bring einfach gute [Laune] mit!|Just bring a good mood!
lieb|kind, nice|Danke, das ist [lieb] von dir!|Thanks, that's kind of you!
feiern|to celebrate|In Deutschland [feiert] man Geburtstage gern.|In Germany people like celebrating birthdays.
gratulieren|to congratulate|Man [gratuliert] nie vor dem Geburtstag, das bringt Unglück.|You never congratulate before the birthday, it brings bad luck.
Herzlichen Glückwunsch!|Congratulations! Happy birthday!|Am Geburtstag sagt man „[Herzlichen Glückwunsch]!" oder „Alles Gute!".|On the birthday you say "Happy birthday!" or "All the best!".
Weihnachten|Christmas|Das wichtigste Fest im Jahr ist [Weihnachten].|The most important festival of the year is Christmas.
das Geschenk|present, gift|Am 24. Dezember, dem Heiligabend, schmückt man den Weihnachtsbaum und gibt sich [Geschenke].|On 24 December, Christmas Eve, people decorate the Christmas tree and give each other presents.
die Familie|family|Viele [Familien] essen zusammen und gehen in die Kirche.|Many families eat together and go to church.
einladen|to invite|Letztes Jahr hat mich meine Kollegin zu Weihnachten [eingeladen].|Last year my colleague invited me for Christmas.
schenken|to give (as a present)|Ihre Mutter hat mir Plätzchen [geschenkt], und ihr Vater hat uns Geschichten erzählt.|Her mother gave me Christmas biscuits, and her father told us stories.
die Mutter|mother|Ihre [Mutter] hat mir Plätzchen geschenkt, und ihr Vater hat uns Geschichten erzählt.|Her mother gave me Christmas biscuits, and her father told us stories.
der Vater|father|Ihre Mutter hat mir Plätzchen geschenkt, und ihr [Vater] hat uns Geschichten erzählt.|Her mother gave me Christmas biscuits, and her father told us stories.
schmecken|to taste (good)|Das hat allen [geschmeckt].|Everybody liked it.`,
  grammar: [
    { id: 'dativpron', short: 'mir, dir, ihm', ecat: 'Pronouns', title: 'mir, dir, ihm: pronouns in the dative', goal: 'Use mir, dir, ihm, ihr, uns, euch, ihnen and Ihnen – to me, to you, to him …',
      target: 'mir dir ihm ihr uns euch ihnen Ihnen',
      wo: [['Person before thing', 'Ich:s schenke:v dir:o einen_Kuchen.:p'], ['With gefallen', 'Das_Kleid:s gefällt:v mir.:o'], 'The person (dative) usually comes before the thing.'],
      body: `<h3>1 · To whom? (dative)</h3>
<p>When you give, show, tell or help <i>someone</i>, that person is in the <b>dative</b>: <i>Ich backe <b>dir</b> einen Kuchen.</i> = I'll bake <b>you</b> a cake.</p>
<table class="conj"><tr><th>Pronoun</th><th>accusative</th><th>dative</th></tr>
<tr><td>ich</td><td>mich</td><td><b>mir</b></td></tr><tr><td>du</td><td>dich</td><td><b>dir</b></td></tr><tr><td>er</td><td>ihn</td><td><b>ihm</b></td></tr><tr><td>sie</td><td>sie</td><td><b>ihr</b></td></tr>
<tr><td>wir</td><td>uns</td><td><b>uns</b></td></tr><tr><td>ihr</td><td>euch</td><td><b>euch</b></td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td><b>ihnen / Ihnen</b></td></tr></table>
<h3>2 · Verbs that always take the dative</h3>
<p><b>helfen</b> (Kannst du mir helfen?), <b>danken</b> (Ich danke Ihnen), <b>gefallen</b> (Das gefällt mir = I like it), <b>schmecken</b> (Schmeckt es dir?), <b>gratulieren</b> (Ich gratuliere dir!), <b>gehören</b> (Das gehört mir).</p>
<h3>3 · Fixed phrases</h3>
<p><i>Wie geht es <b>dir</b>? – Es geht <b>mir</b> gut.</i> <i>Das ist lieb von <b>dir</b>.</i></p>`,
      ex: [
        ['f', 'Ich backe ___ einen Kuchen. (du)', 'dir', 'du → dir.'],
        ['f', 'Kannst du ___ helfen? (ich)', 'mir', 'helfen + dative: mir.'],
        ['f', 'Wie geht es ___? (Sie)', 'Ihnen', 'Formal: Ihnen.'],
        ['f', 'Das Geschenk gefällt ___. (er)', 'ihm', 'er → ihm.'],
        ['f', 'Ihre Mutter hat ___ Plätzchen geschenkt. (ich)', 'mir', 'ich → mir.'],
        ['f', 'Ihr Vater hat ___ Geschichten erzählt. (wir)', 'uns', 'wir → uns.'],
        ['f', 'Ich habe ___ Baklava mitgebracht. (sie, plural)', 'ihnen', 'they → ihnen.'],
        ['f', 'Schmeckt es ___? (du)', 'dir', 'schmecken + dative.'],
        ['m', 'I thank you. (formal)', 'Ich danke Ihnen.|Ich danke Sie.|Ich danke dich.', 0, 'danken + dative: Ihnen.'],
        ['m', 'Das Buch gehört …', 'mir|mich|ich', 0, 'gehören + dative.'],
        ['o', 'dir|ich|gratuliere', 'Ich gratuliere dir', 'gratulieren + dative.'],
        ['t', 'I like the flat. (Use gefallen)', 'Die Wohnung gefällt mir', 'gefallen: the thing is the subject, the person is dative.']],
      extra: [
        ['f', 'Es geht ___ gut, danke. (ich)', 'mir', 'Es geht mir gut.'],
        ['f', 'Kannst du ___ das Salz geben? (wir)', 'uns', 'wir → uns.'],
        ['f', 'Ich schreibe ___ eine Nachricht. (sie, she)', 'ihr', 'sie (she) → ihr.'],
        ['f', 'Wir helfen ___ beim Umzug. (ihr)', 'euch', 'ihr → euch.'],
        ['f', 'Gefällt ___ die Musik? (du)', 'dir', 'gefallen + dir.'],
        ['f', 'Der Kuchen schmeckt ___. (er)', 'ihm', 'er → ihm.'],
        ['f', 'Ich zeige ___ die Fotos. (Sie)', 'Ihnen', 'Formal: Ihnen.'],
        ['m', 'Herzlichen Glückwunsch! Ich gratuliere …', 'dir|dich|du', 0, 'gratulieren + dative.'],
        ['m', 'Wem gehört das Handy? – Es gehört …', 'ihr|sie|ihre', 0, 'she → ihr (dative).'],
        ['m', 'Can you help us?', 'Können Sie uns helfen?|Können Sie wir helfen?|Können Sie unser helfen?', 0, 'helfen + dative: uns.'],
        ['o', 'mir|gefällt|das Kleid', 'Das Kleid gefällt mir', 'The thing is the subject.'],
        ['o', 'schenke|ich|ihm|ein Buch', 'Ich schenke ihm ein Buch', 'Person (dative) before thing.'],
        ['t', 'How are you? (informal)', 'Wie geht es dir|Wie geht\'s dir', 'Wie geht es dir?'],
        ['t', 'Thank you very much! (formal)', 'Vielen Dank|Ich danke Ihnen|Danke schön', 'Ich danke Ihnen.']],
      trans: [['Can you help me? (informal)', 'Kannst du mir helfen'], ['I like the cake. (gefallen)', 'Der Kuchen gefällt mir'], ['I am giving him a book.', 'Ich schenke ihm ein Buch'],
        ['How are you? (formal)', 'Wie geht es Ihnen'], ['That is kind of you. (informal)', 'Das ist lieb von dir|Das ist nett von dir'], ['Does it taste good? (informal)', 'Schmeckt es dir|Schmeckt\'s dir']] },
    { id: 'possdativ', short: 'mit meiner Familie', ecat: 'Articles & cases', title: 'mit meiner Familie: possessives in the dative', goal: 'Use mein, dein, sein … after mit, bei, von, zu: meinem, meiner, meinen.',
      target: 'meinem meiner meinen deinem deiner deinen seinem seiner seinen ihrem ihrer ihren unserem unserer unseren',
      body: `<h3>1 · After mit, bei, von, zu, aus, nach, seit: dative</h3>
<table class="conj"><tr><th></th><th>der / das</th><th>die</th><th>plural</th></tr>
<tr><td>the</td><td>dem</td><td>der</td><td>den …n</td></tr>
<tr><td>my</td><td>mein<b>em</b></td><td>mein<b>er</b></td><td>mein<b>en</b> …n</td></tr>
<tr><td>your</td><td>dein<b>em</b></td><td>dein<b>er</b></td><td>dein<b>en</b> …n</td></tr></table>
<p>The endings are the same as the article: <b>-em</b> (dem), <b>-er</b> (der), <b>-en</b> (den).</p>
<h3>2 · Examples</h3>
<ul><li>mit mein<b>em</b> Bruder, mit mein<b>em</b> Kind</li><li>bei mein<b>er</b> Schwester, mit ihr<b>er</b> Familie</li><li>bei mein<b>en</b> Eltern, mit unser<b>en</b> Kinder<b>n</b> (plural: -n on the noun too)</li></ul>
<h3>3 · Which possessive?</h3>
<p>ich → mein, du → dein, er → sein, sie → ihr, wir → unser, ihr → euer (eur-), sie → ihr, Sie → Ihr.</p>`,
      ex: [
        ['f', 'Meine Brüder wohnen bei ___ Eltern. (my)', 'meinen', 'plural → meinen.'],
        ['f', 'Ich habe mit ___ Familie gefeiert. (her)', 'ihrer', 'die Familie → ihrer.'],
        ['f', 'Am Sonntag telefoniere ich mit ___ Mutter. (my)', 'meiner', 'die Mutter → meiner.'],
        ['f', 'Er spielt mit ___ Sohn Fußball. (his)', 'seinem', 'der Sohn → seinem.'],
        ['f', 'Wir wohnen bei ___ Großvater. (our)', 'unserem', 'der Großvater → unserem.'],
        ['f', 'Kommst du mit ___ Schwester? (your)', 'deiner', 'die Schwester → deiner.'],
        ['f', 'Sie fährt zu ___ Kindern. (her)', 'ihren', 'plural → ihren + -n.'],
        ['m', 'Ich gehe mit … Freund ins Kino.', 'meinem|meiner|meinen', 0, 'der Freund → meinem.'],
        ['m', 'Das Geschenk ist von … Tante.', 'meiner|meinem|meine', 0, 'die Tante → meiner.'],
        ['m', 'Ich wohne noch bei … Eltern.', 'meinen|meiner|meine', 0, 'plural → meinen.'],
        ['o', 'mit|ich|meinem|Bruder|telefoniere', 'Ich telefoniere mit meinem Bruder', 'mit + meinem.'],
        ['t', 'I live with my sister.', 'Ich wohne bei meiner Schwester|Ich wohne mit meiner Schwester', 'bei + meiner.']],
      extra: [
        ['f', 'Das ist ein Foto von ___ Enkeln. (my)', 'meinen', 'plural → meinen.'],
        ['f', 'Er wohnt bei ___ Tante. (his)', 'seiner', 'die Tante → seiner.'],
        ['f', 'Ich gratuliere ___ Vater. (my)', 'meinem', 'gratulieren + dative: der Vater → meinem.'],
        ['f', 'Wir feiern mit ___ Freunden. (our)', 'unseren', 'plural → unseren.'],
        ['f', 'Sie kommt aus ___ Zimmer. (her)', 'ihrem', 'das Zimmer → ihrem.'],
        ['f', 'Gehst du zu ___ Party? (your)', 'deiner', 'die Party → deiner.'],
        ['f', 'Ich schreibe ___ Oma eine Karte. (my)', 'meiner', 'die Oma → meiner.'],
        ['m', 'Seit … Geburtstag habe ich ein Fahrrad.', 'meinem|meiner|meinen', 0, 'der Geburtstag → meinem.'],
        ['m', 'Wohnt Paul bei … Eltern? (his)', 'seinen|seiner|seinem', 0, 'plural → seinen.'],
        ['m', 'Danke für die Einladung zu … Feier!', 'deiner|deinem|deinen', 0, 'die Feier → deiner.'],
        ['o', 'bei|wir|unseren|Eltern|essen', 'Wir essen bei unseren Eltern', 'bei + unseren (plural).'],
        ['o', 'mit|fährt|sie|ihrer|Familie|nach Hamburg', 'Sie fährt mit ihrer Familie nach Hamburg', 'mit + ihrer.'],
        ['t', 'I am celebrating with my family.', 'Ich feiere mit meiner Familie', 'mit + meiner.'],
        ['t', 'He plays with his children.', 'Er spielt mit seinen Kindern', 'plural: seinen Kindern.']],
      trans: [['I phone my mother every Sunday.', 'Ich telefoniere jeden Sonntag mit meiner Mutter|Jeden Sonntag telefoniere ich mit meiner Mutter'], ['My brothers live with my parents.', 'Meine Brüder wohnen bei meinen Eltern'],
        ['She celebrated with her family.', 'Sie hat mit ihrer Familie gefeiert'], ['He goes to the cinema with his son.', 'Er geht mit seinem Sohn ins Kino'], ['The present is from my sister.', 'Das Geschenk ist von meiner Schwester'], ['We live with our grandmother.', 'Wir wohnen bei unserer Oma|Wir wohnen bei unserer Großmutter']] },
    { id: 'genitivs', short: 'Linas Bruder', ecat: 'Articles & cases', title: 'Linas Bruder: whose is it?', goal: 'Say whose something is: Pauls Fahrrad, die Mutter von Lina, wessen?',
      target: 'linas pauls amiras helgas wessen von',
      body: `<h3>1 · Names + s</h3>
<p>With names, add <b>-s</b> (no apostrophe): <i><b>Linas</b> Bruder, <b>Pauls</b> Fahrrad, <b>Amiras</b> Geburtstag.</i></p>
<p>Names ending in -s, -ß, -z, -x get an apostrophe: <i>Hans' Auto, Max' Schwester</i>.</p>
<h3>2 · In speaking: von + dative</h3>
<p><i>der Bruder <b>von</b> Lina, das Fahrrad <b>von</b> Paul, die Tochter <b>von</b> meiner Kollegin.</i></p>
<h3>3 · Asking: Wessen? or Wem gehört …?</h3>
<p><i><b>Wessen</b> Jacke ist das? – Das ist <b>Mias</b> Jacke.</i> <i><b>Wem gehört</b> die Jacke? – Sie gehört Mia.</i></p>
<h3>4 · Family words</h3>
<table><tr><th></th><th>male</th><th>female</th></tr><tr><td>parents</td><td>der Vater</td><td>die Mutter</td></tr><tr><td>children</td><td>der Sohn</td><td>die Tochter</td></tr>
<tr><td>siblings</td><td>der Bruder</td><td>die Schwester</td></tr><tr><td>grandparents</td><td>der Opa</td><td>die Oma</td></tr><tr><td>grandchildren</td><td>der Enkel</td><td>die Enkelin</td></tr></table>`,
      ex: [
        ['f', 'Das ist ___ Bruder. (Lina)', 'Linas', 'Name + s.'],
        ['f', '___ Fahrrad ist neu. (Paul)', 'Pauls', 'Name + s, no apostrophe.'],
        ['f', 'Die Mutter ___ Daniel ist Lehrerin.', 'von', 'von + name.'],
        ['f', '___ Jacke ist das? – Mias Jacke.', 'Wessen', 'whose = wessen.'],
        ['f', 'Die Schwester von meiner Mutter ist meine ___.', 'Tante', 'mother\'s sister = Tante.'],
        ['f', 'Der Vater von meinem Vater ist mein ___.', 'Opa|Großvater', 'grandfather = Opa / Großvater.'],
        ['m', 'Which is right?', 'Amiras Geburtstag|Amira\'s Geburtstag|Geburtstag Amiras', 0, 'No apostrophe in German.'],
        ['m', 'Max … Schwester', 'Max\'|Maxs|Maxes', 0, 'Name ending in x: apostrophe.'],
        ['m', 'Wem gehört das Handy?', 'Es gehört Lina.|Es gehört Linas.|Es gehört von Lina.', 0, 'gehören + person (dative).'],
        ['o', 'ist|das|Helgas|Enkel', 'Das ist Helgas Enkel', 'Name + s before the noun.'],
        ['t', 'This is Paul\'s bike.', 'Das ist Pauls Fahrrad|Das ist das Fahrrad von Paul', 'Pauls Fahrrad.'],
        ['t', 'Whose bag is that?', 'Wessen Tasche ist das', 'Wessen …?']],
      extra: [
        ['f', '___ Kinder heißen Paul und Mia. (Helga\'s son: Thomas)', 'Thomas\'', 'Name on -s: apostrophe.'],
        ['f', 'Das ist das Auto ___ meinem Nachbarn.', 'von', 'von + dative.'],
        ['f', 'Die Tochter von meinem Bruder ist meine ___.', 'Nichte', 'niece = Nichte.'],
        ['f', 'Der Sohn von meiner Schwester ist mein ___.', 'Neffe', 'nephew = Neffe.'],
        ['f', 'Die Mutter von meiner Mutter ist meine ___.', 'Oma|Großmutter', 'grandmother.'],
        ['f', '___ gehört der Schlüssel? – Herrn Yilmaz.', 'Wem', 'Wem gehört …?'],
        ['m', 'Whose birthday is it?', 'Wessen Geburtstag ist es?|Wer Geburtstag ist es?|Wem Geburtstag ist es?', 0, 'Wessen …?'],
        ['m', 'Danielas Mann', 'Daniela\'s husband|Daniela\'s brother|Daniela\'s son', 0, 'der Mann = husband (also man).'],
        ['m', 'Meine Geschwister sind …', 'mein Bruder und meine Schwester|meine Eltern|meine Kinder', 0, 'Geschwister = brothers and sisters.'],
        ['o', 'von|ist|das|Lina|der Bruder', 'Das ist der Bruder von Lina', 'von + name.'],
        ['o', 'Pauls|wo|Jacke|ist', 'Wo ist Pauls Jacke', 'Pauls Jacke.'],
        ['t', 'Lina\'s sister lives in Hamburg.', 'Linas Schwester wohnt in Hamburg|Die Schwester von Lina wohnt in Hamburg', 'Linas Schwester.'],
        ['t', 'Who does the bike belong to?', 'Wem gehört das Fahrrad', 'Wem gehört …?'],
        ['t', 'My grandparents live in Syria.', 'Meine Großeltern wohnen in Syrien|Meine Großeltern leben in Syrien', 'Großeltern.']],
      trans: [['This is Lina\'s brother.', 'Das ist Linas Bruder|Das ist der Bruder von Lina'], ['Whose jacket is that?', 'Wessen Jacke ist das'], ['The bag belongs to Mia.', 'Die Tasche gehört Mia'],
        ['Amira\'s birthday is on Saturday.', 'Amiras Geburtstag ist am Samstag'], ['My sister\'s son is called Paul.', 'Der Sohn von meiner Schwester heißt Paul|Der Sohn meiner Schwester heißt Paul'], ['My parents have three grandchildren.', 'Meine Eltern haben drei Enkel|Meine Eltern haben drei Enkelkinder']] }
  ],
  roleplay: { title: 'Talking about family', role: 'You are Helga Becker, 68, the friendly neighbour. Over coffee you ask the learner about their family (brothers and sisters, parents, children, where they live) and tell them about your son Thomas and your grandchildren Paul (6) and Mia (4). Then invite the learner to Mia\'s birthday party next Sunday at 3 pm. Use du.', start: 'Komm rein, der Kaffee ist fertig! Erzähl mal: Hast du eine große Familie?' },
  writing: { title: 'Replying to an invitation', prompt: 'Ihre Kollegin Jana lädt Sie zu ihrer Geburtstagsfeier am Samstag um 19 Uhr ein. Antworten Sie: Bedanken Sie sich, sagen Sie zu oder ab, und fragen Sie, was Sie mitbringen können.',
    model: 'Liebe Jana,\nvielen Dank für deine Einladung! Ich komme sehr gern zu deiner Feier. Leider kann ich erst um halb acht kommen, weil ich bis sieben arbeite. Soll ich etwas mitbringen? Ich kann einen Salat machen.\nBis Samstag!\nAmira',
    rubric: [['I thanked Jana for the invitation.', 'I said clearly if I am coming.', 'I asked what I can bring (or offered something).', 'Dative after zu: zu deiner Feier.', 'Informal start and end: Liebe …, Bis Samstag!'], 'Add when you will arrive.'] },
  transfer: { title: 'An invitation from your neighbour', who: 'Helga, your neighbour',
    sit: 'Helga meets you in the stairwell and invites you to her granddaughter\'s birthday party.',
    goals: ['Thank her and accept the invitation', 'Ask about time and what to bring', 'React when the date changes'],
    open: 'Hallo! Am Sonntag hat meine Enkelin Mia Geburtstag. Möchtest du auch kommen?',
    twist: 'Ach, Entschuldigung, ich habe mich vertan: Die Feier ist am Samstag, nicht am Sonntag.',
    m1: 'Oh, vielen Dank für die Einladung! Ich komme sehr gern. Um wie viel Uhr beginnt die Feier?',
    m2: 'Am Samstag? Das ist kein Problem, da habe ich auch Zeit. Soll ich etwas mitbringen?',
    conv: [[0, 'Hallo! Am Sonntag hat meine Enkelin Mia Geburtstag. Möchtest du auch kommen?', 'Hello! On Sunday it\'s my granddaughter Mia\'s birthday. Would you like to come too?'],
      [1, 'Oh, vielen Dank für die Einladung! Ich komme sehr gern.', 'Oh, thank you very much for the invitation! I\'d love to come.'],
      [0, 'Schön! Mia freut sich bestimmt.', 'Lovely! Mia will certainly be pleased.'],
      [1, 'Wie alt wird sie denn?', 'How old will she be?'],
      [0, 'Sie wird fünf.', 'She\'ll be five.'],
      [1, 'Um wie viel Uhr beginnt die Feier?', 'What time does the party start?'],
      [0, 'Um drei Uhr, bei meinem Sohn Thomas.', 'At three o\'clock, at my son Thomas\'s place.'],
      [1, 'Soll ich etwas mitbringen?', 'Should I bring something?'],
      [0, 'Vielleicht einen Salat? Mia isst gern Obst.', 'Maybe a salad? Mia likes eating fruit.'],
      [1, 'Gern, dann mache ich einen Obstsalat. Was wünscht sie sich zum Geburtstag?', 'Sure, then I\'ll make a fruit salad. What would she like for her birthday?'],
      [0, 'Sie malt sehr gern. Ach, und Entschuldigung: Die Feier ist am Samstag, nicht am Sonntag.', 'She loves painting. Oh, and sorry: the party is on Saturday, not on Sunday.'],
      [1, 'Am Samstag? Kein Problem, da habe ich auch Zeit.', 'On Saturday? No problem, I\'m free then too.'],
      [0, 'Prima! Thomas wohnt in der Lindenstraße 5.', 'Great! Thomas lives at Lindenstraße 5.'],
      [1, 'Lindenstraße 5, Samstag um drei. Dann schenke ich ihr Farbstifte.', 'Lindenstraße 5, Saturday at three. Then I\'ll give her coloured pencils.'],
      [0, 'Das ist lieb von dir! Bis Samstag!', 'That\'s kind of you! See you on Saturday!']] },
  talk: {
    quick: [
      ['Haben Sie Geschwister?', 'Do you have brothers and sisters?', 'Ja, ich habe einen Bruder. Er wohnt in Polen und ist verheiratet.'],
      ['Was haben Sie zum letzten Geburtstag bekommen?', 'What did you get for your last birthday?', 'Meine Freundin hat mir ein Buch geschenkt.'],
      ['Wie feiern Sie Geburtstag?', 'How do you celebrate your birthday?', 'Ich koche für meine Freunde und wir essen zusammen.']],
    twist: { say: 'Oh, ich sehe gerade: Am Samstag habe ich schon einen Termin. Kann ich auch später kommen, so um neun?', en: 'Oh, I\'ve just seen: on Saturday I already have an appointment. Can I come later, around nine?', opts: [
      ['Natürlich, komm einfach später. Wir feiern lange!', true, 'You agree and make it easy.'],
      ['Schade! Aber um neun ist auch gut. Bis dann!', true, 'You react and accept the new time.'],
      ['Gut, dann bis sieben!', false, 'Helga can\'t come at seven: react to the change.']] },
    talk: { who: 'Helga, your neighbour', start: 'a', nodes: {
      a: ['Hallo! Wie geht es dir?', 'Hello! How are you?', 'Gut, danke! Am Samstag habe ich Geburtstag.',
        [[['geburtstag', 'feier', 'party'], 'Oh, wie schön! Wie alt wirst du?', 'Oh, how lovely! How old will you be?', 'b'],
         [['gut', 'prima', 'super', 'danke'], 'Schön! Gibt es etwas Neues?', 'Nice! Is there anything new?', 'b']], 0],
      b: ['Und was machst du am Wochenende?', 'And what are you doing at the weekend?', 'Ich mache eine kleine Feier. Möchtest du kommen?',
        [[['feier', 'party', 'kommen', 'einladen', 'lade'], 'Sehr gern! Wann beginnt die Feier?', 'I\'d love to! When does the party start?', 'c'],
         [[], 'Ach so. Feierst du deinen Geburtstag?', 'I see. Are you celebrating your birthday?', 'c']], 1],
      c: ['Wann und wo?', 'When and where?', 'Am Samstag um sieben, bei mir.',
        [[['uhr', 'um', 'samstag', 'abend', 'bei mir', 'wohnung'], 'Gut. Wer kommt denn alles?', 'Good. Who is coming?', 'd']], 0],
      d: ['Kommt deine Familie auch?', 'Is your family coming too?', 'Meine Schwester kommt aus Hamburg.',
        [[['schwester', 'bruder', 'eltern', 'mutter', 'vater', 'familie'], 'Schön! Ich backe dir einen Kuchen.', 'Lovely! I\'ll bake you a cake.', 'z'],
         [['nein', 'leider', 'weit', 'syrien', 'ausland'], 'Schade. Aber dann sind wir deine Familie hier! Ich backe dir einen Kuchen.', 'What a pity. But then we\'ll be your family here! I\'ll bake you a cake.', 'z']], 0],
      z: ['Bis Samstag!', 'See you on Saturday!'] } },
    chunks: [['Herzlichen Glückwunsch zum Geburtstag!', 'Happy birthday!', 'congratulating'], ['Vielen Dank für die Einladung!', 'Thank you for the invitation!', 'thanking'], ['Ich komme gern.', 'I\'d be happy to come.', 'accepting'], ['Leider kann ich nicht kommen.', 'Unfortunately I can\'t come.', 'declining'], ['Soll ich etwas mitbringen?', 'Should I bring something?', 'offering'], ['Das ist lieb von dir!', 'That\'s kind of you!', 'thanking']]
  },
  task: ['write', 'I can reply to an invitation.', 'Your neighbours invite everyone in the building to a summer party in the courtyard on Saturday at 4 pm. Reply with a short note for their letterbox.', ['Thank them for the invitation', 'Say if you are coming (and with whom, or why not)', 'Offer to bring something or ask a question'], 'Liebe Nachbarn, vielen Dank für die Einladung zum Sommerfest! Ich komme sehr gern mit meinem Mann. Leider können wir erst um fünf Uhr kommen. Sollen wir etwas mitbringen? Wir können einen Kuchen backen. Viele Grüße, Amira Haddad (3. Stock)'],
  episode: { title: 'Alles Gute!', text: 'Am Mittwoch hat Sam Geburtstag. Sie ist allein in Leipzig, ihre Familie ist in Irland. Am Morgen telefoniert sie mit ihrer Mutter. „Herzlichen Glückwunsch, mein Schatz!" Sam ist ein bisschen traurig.\nAm Nachmittag klingelt es. Vor der Tür steht niemand, aber auf der Fußmatte liegt eine Karte: „Alles Gute zum Geburtstag, Frau Murphy! Ihre Nachbarn." Die Schrift ist grün. In der Karte steckt ein Gutschein für das Café an der Ecke.\nSam geht zu Frau Becker. „Woher weiß jemand im Haus meinen Geburtstag?" Frau Becker überlegt. „Hm. Der Vermieter schickt dem Hausmeister jedes Jahr eine Liste mit allen Mietern. Da stehen auch die Geburtstage. Ich bekomme von Herrn Yilmaz auch immer eine Karte."',
    gloss: { allein: 'alone', irland: 'Ireland', schatz: 'darling (lit. treasure)', traurig: 'sad', 'klingelt es': 'the doorbell rings', niemand: 'nobody', fußmatte: 'doormat', karte: 'card', murphy: '(name)', steckt: 'is (tucked) inside', gutschein: 'voucher', ecke: 'corner', jemand: 'someone', überlegt: 'thinks', liste: 'list', mietern: 'tenants', stehen: 'are (written)' },
    qs: [['Where is Sam\'s family?', 'In Ireland|In Leipzig|In Hamburg', 0], ['What is on the doormat?', 'A card with a voucher|A cake|Flowers', 0], ['Who gets a list with the tenants\' birthdays?', 'The caretaker|Frau Becker|The post office', 0]] },
  play: { who: 'Jonas aus der Bäckerei', hint: 'Jonas says that on Tuesday Herr Yilmaz bought a voucher for the café on the corner and asked for "a nice card, not too expensive". He also asked Jonas if Irish people like Streuselkuchen.', clue: 'Der Hausmeister bekommt jedes Jahr eine Liste mit allen Mietern – mit Geburtstagen.', q: 'Was machst du mit dem Gutschein?', a: [['Ich lade Frau Becker ins Café ein.', 'Ihr trinkt Kaffee und esst Kuchen. Frau Becker erzählt dir von ihrem Mann. Er ist vor fünf Jahren gestorben. Seitdem ist Herr Yilmaz ihr bester Freund im Haus.'], ['Ich gehe allein ins Café und lese ein Buch.', 'Im Café sitzt Herr Yilmaz am Fenster. Er sieht dich und wird ein bisschen rot.']] },
  gloss: { helga: '(name)', amira: '(name)', siehst: 'look (aussehen)', 'etwas neues': 'something new', wirst: 'will be (werden)', dreißig: 'thirty', hamburg: 'Hamburg (city)', syrien: 'Syria', 'schau mal': 'look', paul: '(name)', mia: '(name)', sechs: 'six', vier: 'four', 'sag mal': 'tell me', 'nichts besonderes': 'nothing special', bring: 'bring (imperative)', backe: 'bake (backen)', dir: '(for) you' },
  dictation: [['Am Samstag habe ich Geburtstag.', 'On Saturday it\'s my birthday.'], ['Vielen Dank für die Einladung!', 'Thank you for the invitation!'], ['Ich wohne bei meinen Eltern.', 'I live with my parents.'], ['Kannst du mir helfen?', 'Can you help me?']]
});

/* Unit 9 · Kleidung und Wetter (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u9', level: 'A1', title: 'Kleidung und Wetter', en: 'Clothes and weather', boss: '🧥',
  goal: 'Buy clothes (size, colour, price), say what you like, and talk about the weather.',
  culture: "Germans have a saying: \"Es gibt kein schlechtes Wetter, nur falsche Kleidung\" – there is no bad weather, only the wrong clothes. Dress in layers (Zwiebelprinzip, the onion principle). Clothes sizes are European (36, 38, 40 …) and shoes too (39, 42 …). You can usually exchange clothes with the receipt (Kassenbon) within 14 or 30 days, but shops don't have to take them back unless something is faulty – online orders, on the other hand, can be returned within 14 days. Sales are called Sale or Schlussverkauf.",
  dialogue: { id: 'jacke', title: 'Buying a jacket', who: ['Verkäufer', 'Lina'], lines: [
    [0, 'Guten Tag! Kann ich Ihnen helfen?'],
    [1, 'Ja, gern. Ich suche eine warme Jacke für den Winter.'],
    [0, 'Welche Größe haben Sie?'],
    [1, 'Ich habe Größe 38.'],
    [0, 'Wie gefällt Ihnen diese Jacke hier? Sie ist wasserdicht und sehr warm.'],
    [1, 'Die blaue Jacke gefällt mir gut. Kann ich sie anprobieren?'],
    [0, 'Natürlich. Die Umkleidekabine ist dort hinten.'],
    [1, 'Hm, die Jacke ist ein bisschen zu groß. Haben Sie sie auch in Größe 36?'],
    [0, 'Moment … In Blau leider nicht mehr. Aber in Grün haben wir sie noch.'],
    [1, 'Die grüne Jacke? Ja, die passt perfekt!'],
    [0, 'Die Farbe steht Ihnen sehr gut.'],
    [1, 'Danke! Was kostet sie?'],
    [0, 'Sie kostet 129 Euro. Aber diese Woche ist alles zwanzig Prozent billiger.'],
    [1, 'Super! Dann nehme ich die grüne Jacke. Und welchen Schal empfehlen Sie dazu?'],
    [0, 'Vielleicht den grauen Schal hier? Er ist aus Wolle.'],
    [1, 'Der graue Schal ist schön. Den nehme ich auch.'],
    [0, 'Gute Wahl! Draußen regnet es übrigens schon wieder. Möchten Sie die Jacke gleich anziehen?'],
    [1, 'Ja, gern! Bei diesem Wetter brauche ich sie sofort.']],
    qs: [["What is Lina looking for?", "A warm jacket for the winter|A summer dress|Shoes", 0], ["Why does she not take the blue jacket?", "It is too big and there is no smaller size in blue|It is too expensive|She doesn't like the colour", 0],
      ["How much cheaper is everything this week?", "20 per cent|10 per cent|50 per cent", 0], ["What is the weather like outside?", "It is raining|It is snowing|It is sunny", 0]] },
  text: { id: 'wetter', title: 'Das Wetter in Deutschland', text: `In Deutschland gibt es vier Jahreszeiten. Im Frühling wird es langsam wärmer, aber das Wetter ändert sich oft: Am Morgen scheint die Sonne, am Nachmittag regnet es. Im Sommer ist es meistens warm, manchmal auch heiß, mit dreißig Grad oder mehr. Dann gehen viele Leute an den See oder in den Biergarten.
Im Herbst werden die Blätter gelb und rot. Es ist oft windig und neblig. Im Winter ist es kalt und dunkel. Manchmal schneit es, besonders in den Bergen im Süden. Im Norden, an der Küste, ist der Winter meistens milder, aber es regnet viel.
Die Deutschen sagen: „Es gibt kein schlechtes Wetter, nur falsche Kleidung." Im Winter braucht man also einen warmen Mantel, eine dicke Mütze, einen Schal und gute Schuhe. Im April trägt man am besten mehrere Schichten: ein T-Shirt, einen dünnen Pullover und eine leichte Jacke. Wird es warm, zieht man die Jacke einfach aus. Und den Regenschirm sollte man fast immer dabeihaben!`,
    easy: `In Deutschland gibt es vier Jahreszeiten. Im Frühling wird es wärmer, aber das Wetter ändert sich oft. Im Sommer ist es meistens warm, manchmal heiß. Dann gehen viele Leute an den See.
Im Herbst ist es oft windig. Im Winter ist es kalt und dunkel. Manchmal schneit es.
Die Deutschen sagen: „Es gibt kein schlechtes Wetter, nur falsche Kleidung." Im Winter braucht man einen warmen Mantel, eine Mütze, einen Schal und gute Schuhe. Und einen Regenschirm braucht man fast immer!`,
    gloss: 'jahreszeiten:seasons;frühling:spring;langsam:slowly;wärmer:warmer;ändert sich:changes;scheint:shines;sonne:sun;sommer:summer;heiß:hot;dreißig:thirty;grad:degrees;biergarten:beer garden;herbst:autumn;blätter:leaves;gelb:yellow;rot:red;windig:windy;neblig:foggy;dunkel:dark;besonders:especially;bergen:mountains;süden:south;norden:north;küste:coast;milder:milder;sagen:say;schlechtes:bad;falsche:wrong;also:so;dicke:thick;april:April;am besten:best;mehrere:several;schichten:layers;t-shirt:T-shirt;dünnen:thin;leichte:light;zieht … aus:takes off (ausziehen);einfach:simply;sollte:should;dabeihaben:have with you',
    qs: [["What is the weather often like in spring?", "It changes a lot|It is always sunny|It snows every day", 0], ["Where is the winter usually milder?", "In the north, on the coast|In the mountains|In the south", 0],
      ["What does the German saying mean?", "There is no bad weather, only the wrong clothes|The weather is always bad|Germans don't like the weather", 0], ["What should you wear in April?", "Several layers|Only a T-shirt|A thick coat", 0]] },
  words: `suchen|to look for|Ich [suche] eine warme Jacke für den Winter.|I'm looking for a warm jacket for the winter.
die Jacke|jacket|Ich suche eine warme [Jacke] für den Winter.|I'm looking for a warm jacket for the winter.
der Winter|winter|Ich suche eine warme Jacke für den [Winter].|I'm looking for a warm jacket for the winter.
welche|which|[Welche] Größe haben Sie?|What size are you?
die Größe|size|Welche [Größe] haben Sie?|What size are you?
gefallen|to like (lit. to please)|Wie [gefällt] Ihnen diese Jacke hier?|How do you like this jacket?
diese|this|Wie gefällt Ihnen [diese] Jacke hier?|How do you like this jacket?
blau|blue|Die [blaue] Jacke gefällt mir gut.|I like the blue jacket.
anprobieren|to try on|Kann ich sie [anprobieren]?|Can I try it on?
die Umkleidekabine|changing room|Die [Umkleidekabine] ist dort hinten.|The changing room is over there at the back.
hinten|at the back|Die Umkleidekabine ist dort [hinten].|The changing room is over there at the back.
grün|green|Aber in [Grün] haben wir sie noch.|But we still have it in green.
passen|to fit|Ja, die [passt] perfekt!|Yes, it fits perfectly!
die Farbe|colour|Die [Farbe] steht Ihnen sehr gut.|The colour suits you very well.
stehen|to suit (someone)|Die Farbe [steht] Ihnen sehr gut.|The colour suits you very well.
der Schal|scarf|Und welchen [Schal] empfehlen Sie dazu?|And which scarf do you recommend with it?
grau|grey|Vielleicht den [grauen] Schal hier?|Maybe the grey scarf here?
die Wolle|wool|Er ist aus [Wolle].|It's made of wool.
regnen|to rain|Draußen [regnet] es übrigens schon wieder.|By the way, it's raining again outside.
das Wetter|weather|Bei diesem [Wetter] brauche ich sie sofort.|In this weather I need it right away.
die Jahreszeit|season|In Deutschland gibt es vier [Jahreszeiten].|In Germany there are four seasons.
die Sonne|sun|Am Morgen scheint die [Sonne], am Nachmittag regnet es.|In the morning the sun shines, in the afternoon it rains.
heiß|hot|Im Sommer ist es meistens warm, manchmal auch [heiß], mit dreißig Grad oder mehr.|In summer it's mostly warm, sometimes hot too, with thirty degrees or more.
das Grad|degree|Im Sommer ist es meistens warm, manchmal auch heiß, mit dreißig [Grad] oder mehr.|In summer it's mostly warm, sometimes hot too, with thirty degrees or more.
windig|windy|Es ist oft [windig] und neblig.|It's often windy and foggy.
schneien|to snow|Manchmal [schneit] es, besonders in den Bergen im Süden.|Sometimes it snows, especially in the mountains in the south.
die Kleidung|clothes|Es gibt kein schlechtes Wetter, nur falsche [Kleidung].|There's no bad weather, only the wrong clothes.
der Mantel|coat|Im Winter braucht man also einen warmen [Mantel], eine dicke Mütze, einen Schal und gute Schuhe.|So in winter you need a warm coat, a thick hat, a scarf and good shoes.
die Mütze|(woolly) hat|Im Winter braucht man also einen warmen Mantel, eine dicke [Mütze], einen Schal und gute Schuhe.|So in winter you need a warm coat, a thick hat, a scarf and good shoes.
der Schuh|shoe|Im Winter braucht man also einen warmen Mantel, eine dicke Mütze, einen Schal und gute [Schuhe].|So in winter you need a warm coat, a thick hat, a scarf and good shoes.
tragen|to wear; to carry|Im April [trägt] man am besten mehrere Schichten: ein T-Shirt, einen dünnen Pullover und eine leichte Jacke.|In April it's best to wear several layers: a T-shirt, a thin jumper and a light jacket.
der Pullover|jumper, sweater|Im April trägt man am besten mehrere Schichten: ein T-Shirt, einen dünnen [Pullover] und eine leichte Jacke.|In April it's best to wear several layers: a T-shirt, a thin jumper and a light jacket.
ausziehen|to take off (clothes)|Wird es warm, [zieht] man die Jacke einfach [aus].|If it gets warm, you simply take the jacket off.
der Regenschirm|umbrella|Und den [Regenschirm] sollte man fast immer dabeihaben!|And you should almost always have your umbrella with you!`,
  grammar: [
    { id: 'adjdef', short: 'die blaue Jacke', ecat: 'Spelling & endings', title: 'die blaue Jacke: adjective endings after der, die, das', goal: 'Put the right ending on an adjective after der, die, das: -e or -en.',
      target: 'blaue grüne graue warme warmen grauen blauen roten rote neue neuen',
      body: `<h3>1 · Before a noun, an adjective needs an ending</h3>
<p><i>Die Jacke ist blau.</i> (no ending) – but: <i>die blau<b>e</b> Jacke</i>.</p>
<h3>2 · After der, die, das: only -e or -en</h3>
<table class="conj"><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>nominative</td><td>der warm<b>e</b> Mantel</td><td>die blau<b>e</b> Jacke</td><td>das rot<b>e</b> Kleid</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>accusative</td><td>den warm<b>en</b> Mantel</td><td>die blau<b>e</b> Jacke</td><td>das rot<b>e</b> Kleid</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>dative</td><td>dem warm<b>en</b> Mantel</td><td>der blau<b>en</b> Jacke</td><td>dem rot<b>en</b> Kleid</td><td>den neu<b>en</b> Schuhen</td></tr></table>
<h3>3 · The rule of thumb</h3>
<p><b>-e</b> in the five "easy" places (der/die/das in the nominative, die/das in the accusative). Everywhere else: <b>-en</b>. Watch out for masculine accusative: <i>Ich nehme <b>den</b> grau<b>en</b> Schal.</i></p>
<h3>4 · Same after dieser, welcher, jeder</h3>
<p><i>diese grün<b>e</b> Jacke, welchen warm<b>en</b> Mantel, bei diesem schlecht<b>en</b> Wetter.</i></p>`,
      ex: [
        ['f', 'Die ___ Jacke gefällt mir gut. (blau)', 'blaue', 'die + -e.'],
        ['f', 'Ich nehme den ___ Schal. (grau)', 'grauen', 'Masculine accusative: -en.'],
        ['f', 'Der ___ Schal ist schön. (grau)', 'graue', 'der (nominative) + -e.'],
        ['f', 'Das ___ Kleid ist teuer. (rot)', 'rote', 'das + -e.'],
        ['f', 'Die ___ Schuhe passen nicht. (neu)', 'neuen', 'Plural: -en.'],
        ['f', 'Ich brauche den ___ Mantel. (warm)', 'warmen', 'Masculine accusative: -en.'],
        ['f', 'Bei dem ___ Wetter bleibe ich zu Hause. (schlecht)', 'schlechten', 'Dative: -en.'],
        ['m', 'Ich kaufe die …', 'grüne Jacke|grünen Jacke|grün Jacke', 0, 'die (accusative) + -e.'],
        ['m', 'Wie findest du den … Pullover?', 'schwarzen|schwarze|schwarz', 0, 'den + -en.'],
        ['m', 'Das … T-Shirt ist zu klein.', 'weiße|weißen|weiß', 0, 'das + -e.'],
        ['o', 'nehme|ich|den|roten|Pullover', 'Ich nehme den roten Pullover', 'den + -en.'],
        ['t', 'I like the blue jacket. (gefallen)', 'Die blaue Jacke gefällt mir', 'die blaue Jacke.']],
      extra: [
        ['f', 'Die ___ Mütze ist aus Wolle. (dick)', 'dicke', 'die + -e.'],
        ['f', 'Wo ist der ___ Regenschirm? (groß)', 'große', 'der + -e.'],
        ['f', 'Ich ziehe das ___ T-Shirt an. (weiß)', 'weiße', 'das + -e.'],
        ['f', 'Sie trägt die ___ Stiefel. (braun)', 'braunen', 'Plural: -en.'],
        ['f', 'Mit dem ___ Pullover ist mir warm. (dick)', 'dicken', 'Dative: -en.'],
        ['f', 'Hast du den ___ Mantel gesehen? (schwarz)', 'schwarzen', 'Masculine accusative: -en.'],
        ['f', 'Die ___ Hose passt perfekt. (grau)', 'graue', 'die + -e.'],
        ['m', 'Ich suche die … Schuhe.', 'billigen|billige|billig', 0, 'Plural: -en.'],
        ['m', 'Der … Rock gefällt mir.', 'kurze|kurzen|kurz', 0, 'der (nominative) + -e.'],
        ['m', 'Ich nehme das … Hemd.', 'blaue|blauen|blau', 0, 'das + -e.'],
        ['o', 'gefällt|mir|der|neue|Mantel', 'Der neue Mantel gefällt mir', 'der + -e.'],
        ['o', 'ziehe|ich|die|warmen|Socken|an', 'Ich ziehe die warmen Socken an', 'Plural: -en.'],
        ['t', 'I am taking the grey scarf.', 'Ich nehme den grauen Schal', 'den grauen.'],
        ['t', 'The new shoes are too small.', 'Die neuen Schuhe sind zu klein', 'Plural: neuen.']],
      trans: [['I like the green jacket. (gefallen)', 'Die grüne Jacke gefällt mir'], ['I am taking the warm coat.', 'Ich nehme den warmen Mantel'], ['The red dress is expensive.', 'Das rote Kleid ist teuer'],
        ['Where are the new shoes?', 'Wo sind die neuen Schuhe'], ['The black jumper fits.', 'Der schwarze Pullover passt'], ['In this bad weather I stay at home.', 'Bei diesem schlechten Wetter bleibe ich zu Hause']] },
    { id: 'welcher', short: 'welcher? dieser!', ecat: 'Articles & cases', title: 'Welcher? – Dieser! asking which one', goal: 'Ask which one with welcher, welche, welches and answer with dieser, diese, dieses.',
      target: 'welcher welche welches welchen dieser diese dieses diesen diesem',
      body: `<h3>1 · Endings like der, die, das</h3>
<table class="conj"><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr>
<tr><td>nominative</td><td>welch<b>er</b> / dies<b>er</b></td><td>welch<b>e</b> / dies<b>e</b></td><td>welch<b>es</b> / dies<b>es</b></td><td>welch<b>e</b> / dies<b>e</b></td></tr>
<tr><td>accusative</td><td>welch<b>en</b> / dies<b>en</b></td><td>welch<b>e</b> / dies<b>e</b></td><td>welch<b>es</b> / dies<b>es</b></td><td>welch<b>e</b> / dies<b>e</b></td></tr>
<tr><td>dative</td><td>welch<b>em</b> / dies<b>em</b></td><td>welch<b>er</b> / dies<b>er</b></td><td>welch<b>em</b> / dies<b>em</b></td><td>welch<b>en</b> / dies<b>en</b></td></tr></table>
<h3>2 · In a shop</h3>
<p><i>Welchen Schal möchten Sie? – <b>Diesen</b> hier.</i> <i>Welche Größe haben Sie?</i> <i>Welches Kleid gefällt dir?</i></p>
<h3>3 · Short answers: der, die, das as pronouns</h3>
<p><i>Welche Jacke nimmst du? – <b>Die</b> grüne. / <b>Die</b> hier.</i> <i>Der Schal ist schön. <b>Den</b> nehme ich.</i></p>`,
      ex: [
        ['f', '___ Größe haben Sie?', 'Welche', 'die Größe → welche.'],
        ['f', '___ Schal empfehlen Sie? (accusative)', 'Welchen', 'der Schal, accusative → welchen.'],
        ['f', 'Wie gefällt Ihnen ___ Jacke?', 'diese', 'die Jacke → diese.'],
        ['f', '___ Kleid gefällt dir besser?', 'Welches', 'das Kleid → welches.'],
        ['f', 'Ich nehme ___ Mantel hier. (this)', 'diesen', 'der Mantel, accusative → diesen.'],
        ['f', 'Bei ___ Wetter bleibe ich zu Hause. (this)', 'diesem', 'Dative: diesem.'],
        ['m', 'Welche Schuhe nimmst du? – …', 'Die schwarzen.|Der schwarze.|Den schwarzen.', 0, 'Plural: die.'],
        ['m', 'Der Schal ist schön. … nehme ich.', 'Den|Der|Dem', 0, 'Accusative: den.'],
        ['m', '… Pullover ist billiger? (nominative)', 'Welcher|Welchen|Welches', 0, 'der Pullover, subject → welcher.'],
        ['o', 'diese|möchte|ich|Hose|anprobieren', 'Ich möchte diese Hose anprobieren', 'die Hose → diese.'],
        ['t', 'Which colour do you like? (informal, gefallen)', 'Welche Farbe gefällt dir', 'die Farbe → welche.'],
        ['t', 'I am taking this jumper.', 'Ich nehme diesen Pullover', 'Accusative: diesen.']],
      extra: [
        ['f', '___ Schuhe gefallen dir?', 'Welche', 'Plural → welche.'],
        ['f', '___ T-Shirt ist im Angebot?', 'Welches', 'das T-Shirt → welches.'],
        ['f', 'Mit ___ Bus fährst du? (which)', 'welchem', 'Dative: welchem.'],
        ['f', '___ Hose ist zu lang. (this)', 'Diese', 'die Hose → diese.'],
        ['f', 'Kaufst du ___ Rock? (this)', 'diesen', 'der Rock, accusative → diesen.'],
        ['f', 'In ___ Geschäft gibt es Sale? (which)', 'welchem', 'Dative: welchem.'],
        ['m', 'Welcher Mantel ist wärmer? – …', 'Dieser hier.|Diesen hier.|Dieses hier.', 0, 'Nominative: dieser.'],
        ['m', 'Welches Hemd nimmst du? – …', 'Das blaue.|Den blauen.|Die blaue.', 0, 'das Hemd → das.'],
        ['m', 'Die Mütze ist toll. … kaufe ich.', 'Die|Den|Der', 0, 'die Mütze, accusative → die.'],
        ['o', 'welchen|du|Schal|nimmst', 'Welchen Schal nimmst du', 'Accusative: welchen.'],
        ['o', 'dieses|mir|Kleid|gefällt', 'Dieses Kleid gefällt mir', 'das Kleid → dieses.'],
        ['t', 'Which size do you need? (formal)', 'Welche Größe brauchen Sie', 'welche Größe.'],
        ['t', 'This coat is too expensive.', 'Dieser Mantel ist zu teuer', 'Nominative: dieser.'],
        ['t', 'Which shoes are cheaper?', 'Welche Schuhe sind billiger|Welche Schuhe sind günstiger', 'Plural → welche.']],
      trans: [['Which size are you? (formal)', 'Welche Größe haben Sie'], ['Which scarf do you recommend? (formal)', 'Welchen Schal empfehlen Sie'], ['I like this jacket. (gefallen)', 'Diese Jacke gefällt mir'],
        ['Which dress is cheaper?', 'Welches Kleid ist billiger|Welches Kleid ist günstiger'], ['I am taking this one. (the coat)', 'Ich nehme diesen|Ich nehme diesen hier|Den nehme ich'], ['In this weather I need a coat.', 'Bei diesem Wetter brauche ich einen Mantel']] },
    { id: 'wetter', short: 'Es regnet', ecat: 'Verb forms', title: 'Es regnet: talking about the weather', goal: 'Talk about the weather with es: es regnet, es ist kalt, es gibt …',
      target: 'es regnet schneit ist kalt warm heiß windig sonnig gibt grad',
      body: `<h3>1 · Weather verbs always have es</h3>
<p><i><b>Es</b> regnet. <b>Es</b> schneit. <b>Es</b> donnert.</i> In the Perfekt: <i>Gestern hat es geregnet.</i></p>
<h3>2 · es ist + adjective</h3>
<p><i>Es ist kalt / warm / heiß / sonnig / windig / bewölkt / neblig.</i> And for people: <i>Mir ist kalt.</i> (I'm cold – not "Ich bin kalt"!)</p>
<h3>3 · Temperatures</h3>
<p><i>Es sind zwanzig Grad.</i> <i>Es ist minus fünf Grad.</i> <i>Wie viel Grad sind es?</i></p>
<h3>4 · Seasons and months: im</h3>
<table><tr><th>season</th><th>example</th></tr><tr><td>im Frühling</td><td>Im Frühling wird es wärmer.</td></tr><tr><td>im Sommer</td><td>Im Sommer ist es heiß.</td></tr><tr><td>im Herbst</td><td>Im Herbst ist es windig.</td></tr><tr><td>im Winter</td><td>Im Winter schneit es.</td></tr></table>
<p>es is the subject: when something else comes first, es goes after the verb: <i>Draußen regnet <b>es</b>.</i></p>`,
      ex: [
        ['f', 'Draußen ___ es. (regnen)', 'regnet', 'es regnet.'],
        ['f', 'Im Winter ___ es oft. (schneien)', 'schneit', 'es schneit.'],
        ['f', '___ ist heute sehr windig.', 'Es', 'Weather: es.'],
        ['f', 'Gestern hat es ___. (regnen)', 'geregnet', 'Perfekt: hat geregnet.'],
        ['f', 'Mach das Fenster zu, ___ ist kalt! (to me)', 'mir', 'Mir ist kalt.'],
        ['f', 'Im Sommer sind es oft dreißig ___.', 'Grad', 'dreißig Grad.'],
        ['f', '___ Herbst sind die Blätter gelb.', 'Im', 'im Herbst.'],
        ['m', 'I\'m cold.', 'Mir ist kalt.|Ich bin kalt.|Es ist mich kalt.', 0, 'Mir ist kalt.'],
        ['m', 'Heute … es sonnig.', 'ist|hat|gibt', 0, 'es ist sonnig.'],
        ['m', 'Wie ist das Wetter? – …', 'Es regnet.|Er regnet.|Regnet.', 0, 'es regnet.'],
        ['o', 'regnet|es|schon wieder|heute', 'Heute regnet es schon wieder||Es regnet heute schon wieder', 'es after the verb when something else comes first.'],
        ['t', 'It is snowing.', 'Es schneit', 'es schneit.']],
      extra: [
        ['f', 'Morgen ___ es warm. (werden)', 'wird', 'es wird warm.'],
        ['f', 'Im Frühling ___ die Sonne oft. (scheinen)', 'scheint', 'die Sonne scheint.'],
        ['f', 'Heute sind es minus fünf ___.', 'Grad', 'minus fünf Grad.'],
        ['f', '___ Sommer gehen wir an den See.', 'Im', 'im Sommer.'],
        ['f', 'Letzte Woche hat es viel ___. (schneien)', 'geschneit', 'Perfekt: hat geschneit.'],
        ['f', 'Ist ___ warm? Hier ist ein Pullover. (to you, informal)', 'dir', 'Ist dir warm? – dative.'],
        ['m', 'Es ist neblig = …', 'It\'s foggy.|It\'s windy.|It\'s cloudy.', 0, 'der Nebel = fog.'],
        ['m', 'Wie viel Grad sind es?', 'Es sind fünfzehn Grad.|Es ist fünfzehn.|Er hat fünfzehn Grad.', 0, 'Es sind … Grad.'],
        ['m', 'Heute ist es …', 'bewölkt|bewölken|Wolke', 0, 'es ist + adjective.'],
        ['o', 'es|im Winter|schneit|oft', 'Im Winter schneit es oft||Es schneit im Winter oft', 'Verb second, es right after it.'],
        ['o', 'ist|mir|heiß', 'Mir ist heiß', 'Mir ist heiß.'],
        ['t', 'It is very hot today.', 'Heute ist es sehr heiß|Es ist heute sehr heiß', 'es ist heiß.'],
        ['t', 'It rained yesterday.', 'Gestern hat es geregnet|Es hat gestern geregnet', 'hat geregnet.'],
        ['t', 'It is twenty degrees.', 'Es sind zwanzig Grad|Es ist zwanzig Grad', 'Es sind zwanzig Grad.']],
      trans: [['It is raining again.', 'Es regnet schon wieder|Es regnet wieder'], ['I\'m cold.', 'Mir ist kalt'], ['In winter it often snows.', 'Im Winter schneit es oft|Es schneit im Winter oft'],
        ['It is windy today.', 'Heute ist es windig|Es ist heute windig'], ['It is thirty degrees.', 'Es sind dreißig Grad|Es ist dreißig Grad'], ['It snowed yesterday.', 'Gestern hat es geschneit|Es hat gestern geschneit']] }
  ],
  roleplay: { title: 'In a clothes shop', role: 'You are a shop assistant in a clothes shop in Leipzig. Help the learner find what they need: ask what they are looking for, which size and colour, offer two options with prices, send them to the changing room, and react when something doesn\'t fit. Mention that there is a 20 % sale this week. Use Sie.', start: 'Guten Tag! Suchen Sie etwas Bestimmtes?' },
  writing: { title: 'What to pack', prompt: 'Ein Freund besucht Sie nächste Woche. Schreiben Sie ihm eine Nachricht: Wie ist das Wetter bei Ihnen? Was soll er mitbringen (Kleidung)? Was machen Sie zusammen?',
    model: 'Hallo Tom,\nich freue mich auf deinen Besuch! Hier in Leipzig ist es gerade ziemlich kalt, nur fünf Grad, und es regnet oft. Bring also eine warme Jacke, einen dicken Pullover und gute Schuhe mit. Vergiss den Regenschirm nicht! Am Samstag gehen wir in die Stadt, und am Sonntag machen wir einen Spaziergang am See, wenn die Sonne scheint.\nBis bald!\nDaniel',
    rubric: [['I described the weather (es regnet, es ist kalt …).', 'I said which clothes to bring.', 'I used at least one adjective before a noun (eine warme Jacke).', 'I said what we will do together.', 'Informal start and end.'], 'Give the temperature (… Grad).'] },
  transfer: { title: 'Buying shoes for a hike', who: 'a shop assistant in a shoe shop',
    sit: 'You are going hiking in the mountains next weekend. You go to a shoe shop to buy hiking boots.',
    goals: ['Say what you need and your shoe size', 'Say what is wrong when the first pair doesn\'t fit', 'Ask about the price and decide'],
    open: 'Guten Tag! Was kann ich für Sie tun?',
    twist: 'Diese Schuhe haben wir in Größe 42 leider nur noch in Gelb.',
    m1: 'Guten Tag! Ich suche Wanderschuhe. Ich fahre nächstes Wochenende in die Berge. Ich habe Größe 42.',
    m2: 'In Gelb? Hm, die Farbe gefällt mir nicht so gut. Haben Sie andere Schuhe in Größe 42, vielleicht in Braun oder Grau?',
    conv: [[0, 'Guten Tag! Was kann ich für Sie tun?', 'Hello! What can I do for you?'],
      [1, 'Guten Tag! Ich suche Wanderschuhe. Ich fahre nächstes Wochenende in die Berge.', 'Hello! I\'m looking for hiking boots. I\'m going to the mountains next weekend.'],
      [0, 'Schön! Welche Größe haben Sie?', 'Lovely! What size are you?'],
      [1, 'Ich habe Größe 42.', 'I\'m a size 42.'],
      [0, 'Wie gefallen Ihnen diese hier? Sie sind wasserdicht.', 'How do you like these? They\'re waterproof.'],
      [1, 'Die sind schön. Kann ich sie anprobieren?', 'They\'re nice. Can I try them on?'],
      [0, 'Natürlich. Bitte setzen Sie sich.', 'Of course. Please sit down.'],
      [1, 'Hm, die Schuhe sind ein bisschen zu klein.', 'Hmm, the shoes are a bit too small.'],
      [0, 'Dann nehmen wir Größe 43. Die haben wir aber nur noch in Gelb.', 'Then let\'s take size 43. But we only have them in yellow.'],
      [1, 'In Gelb? Die Farbe gefällt mir nicht so gut. Haben Sie andere Schuhe in Braun?', 'In yellow? I don\'t like the colour much. Do you have other shoes in brown?'],
      [0, 'Ja, diese braunen hier. Sie sind auch sehr bequem.', 'Yes, these brown ones here. They\'re very comfortable too.'],
      [1, 'Die passen perfekt! Was kosten sie?', 'They fit perfectly! How much are they?'],
      [0, 'Sie kosten 140 Euro. Im Moment sind sie zehn Prozent billiger.', 'They cost 140 euros. At the moment they\'re ten per cent cheaper.'],
      [1, 'Das ist gut. Dann nehme ich die braunen Schuhe.', 'That\'s good. Then I\'ll take the brown shoes.'],
      [0, 'Gute Wahl! Und viel Spaß in den Bergen. Hoffentlich regnet es nicht!', 'Good choice! And have fun in the mountains. Hopefully it won\'t rain!']] },
  talk: {
    quick: [
      ['Wie ist das Wetter heute?', 'What is the weather like today?', 'Heute ist es kalt und bewölkt. Vielleicht regnet es später.'],
      ['Was tragen Sie gern?', 'What do you like wearing?', 'Ich trage gern Jeans und einen bequemen Pullover.'],
      ['Welche Jahreszeit mögen Sie am liebsten?', 'Which season do you like most?', 'Am liebsten mag ich den Sommer, denn ich gehe gern schwimmen.']],
    twist: { say: 'Oh, Moment: Die grüne Jacke kostet doch nicht 129 Euro, sondern 159 Euro. Das ist eine neue Kollektion.', en: 'Oh, one moment: the green jacket doesn\'t cost 129 euros but 159. It\'s a new collection.', opts: [
      ['Das ist mir zu teuer. Haben Sie eine billigere Jacke?', true, 'You react to the price and ask for an alternative.'],
      ['Hm, ist die Jacke trotzdem zwanzig Prozent billiger?', true, 'You ask about the discount.'],
      ['Super, dann bezahle ich 129 Euro.', false, 'The price has changed: react to the new price.']] },
    talk: { who: 'a shop assistant', start: 'a', nodes: {
      a: ['Guten Tag! Suchen Sie etwas Bestimmtes?', 'Hello! Are you looking for something in particular?', 'Ja, ich suche eine warme Jacke.',
        [[['jacke', 'mantel', 'pullover', 'schal', 'mütze', 'schuhe', 'hose', 'kleid', 'suche'], 'Gern. Welche Größe haben Sie?', 'Certainly. What size are you?', 'b'],
         [['nein', 'schaue', 'gucke', 'nur'], 'Kein Problem. Sagen Sie Bescheid, wenn Sie Hilfe brauchen.', 'No problem. Let me know if you need help.', 'b']], 0],
      b: ['Welche Größe haben Sie?', 'What size are you?', 'Ich habe Größe 38.',
        [[['größe', '36', '38', '40', '42', '44', 's', 'm', 'l'], 'Und welche Farbe mögen Sie?', 'And which colour do you like?', 'c']], 0],
      c: ['Welche Farbe mögen Sie?', 'Which colour do you like?', 'Ich mag Blau oder Grün.',
        [[['blau', 'grün', 'rot', 'schwarz', 'grau', 'braun', 'weiß', 'gelb'], 'Wie gefällt Ihnen diese hier? Möchten Sie sie anprobieren?', 'How do you like this one? Would you like to try it on?', 'd']], 0],
      d: ['Passt sie?', 'Does it fit?', 'Sie ist ein bisschen zu groß.',
        [[['groß', 'klein', 'lang', 'kurz', 'eng', 'weit', 'nicht'], 'Moment, ich bringe Ihnen eine andere Größe.', 'One moment, I\'ll bring you a different size.', 'e'],
         [['perfekt', 'gut', 'ja', 'passt'], 'Sehr schön! Die Farbe steht Ihnen gut.', 'Very nice! The colour suits you.', 'e']], 1],
      e: ['Möchten Sie die Jacke nehmen?', 'Would you like to take the jacket?', 'Ja, was kostet sie?',
        [[['kostet', 'preis', 'teuer', 'wie viel'], 'Sie kostet 99 Euro, diese Woche zwanzig Prozent billiger.', 'It costs 99 euros, twenty per cent cheaper this week.', 'z'],
         [['ja', 'nehme', 'gern'], 'Wunderbar! Die Kasse ist vorne.', 'Wonderful! The till is at the front.', 'z']], 1],
      z: ['Vielen Dank und einen schönen Tag!', 'Thank you and have a nice day!'] } },
    chunks: [['Ich suche …', 'I\'m looking for …', 'saying what you want'], ['Kann ich das anprobieren?', 'Can I try it on?', 'asking to try'], ['Haben Sie das eine Nummer größer?', 'Do you have it one size bigger?', 'asking for another size'], ['Das passt nicht.', 'It doesn\'t fit.', 'saying there is a problem'], ['Das nehme ich.', 'I\'ll take it.', 'deciding'], ['Wie wird das Wetter morgen?', 'What will the weather be like tomorrow?', 'talking about the weather']]
  },
  task: ['write', 'I can describe the weather and give advice about clothes.', 'Your friend Tom from England is coming to Leipzig in November. He asks: "What clothes should I bring?" Write him a message.', ['Describe the weather in November', 'Say which clothes he needs (at least three)', 'Suggest something you can do together, inside or outside'], 'Hallo Tom! Im November ist es in Leipzig kalt und oft grau. Es regnet viel und es sind nur fünf bis zehn Grad. Bring eine warme Jacke, einen dicken Pullover, einen Schal und wasserdichte Schuhe mit. Bei schlechtem Wetter gehen wir ins Museum, und wenn die Sonne scheint, machen wir einen Spaziergang im Park. Liebe Grüße, Daniel'],
  episode: { title: 'Der Sturm', text: 'Im Herbst gibt es eine Sturmwarnung. Am Abend ist es sehr windig, und es regnet stark. Um zehn Uhr hört Sam einen lauten Knall im Hof. Ein Ast ist vom Baum gefallen – direkt auf den Platz für die Fahrräder. Aber der Platz ist leer! Wo sind die Fahrräder?\nAm nächsten Morgen findet Sam ihr Fahrrad im Keller. Alle Fahrräder stehen dort, trocken und sicher. An der Kellertür hängt ein Zettel: „Sturmwarnung! Ich habe die Fahrräder in den Keller gebracht. Ihre Räder sind hier sicher." Grüne Tinte.\nSam erzählt es Lena. Lena lacht. „Gestern um fünf Uhr morgens habe ich Herrn Yilmaz gesehen. Er hat im Hof Radio gehört – den Wetterbericht."',
    gloss: { sturmwarnung: 'storm warning', stark: 'heavily', lauten: 'loud', knall: 'bang', ast: 'branch', gefallen: 'fallen (fallen)', baum: 'tree', platz: 'place, spot', leer: 'empty', keller: 'cellar', trocken: 'dry', sicher: 'safe', kellertür: 'cellar door', gebracht: 'brought (bringen)', räder: 'bikes (das Rad)', lacht: 'laughs', radio: 'radio', wetterbericht: 'weather forecast' },
    qs: [['What falls into the courtyard?', 'A branch|A bicycle|A sign', 0], ['Where are the bikes the next morning?', 'In the cellar|In the street|In the stairwell', 0], ['What did Lena see at five in the morning?', 'Herr Yilmaz listening to the weather forecast|Herr Yilmaz writing a note|Frau Becker in the courtyard', 0]] },
  play: { who: 'Lena aus der WG', hint: 'Lena noticed that Herr Yilmaz always knows things first: the weather, the roadworks, the chimney sweep. She is now quite sure he writes the notes – the handwriting on his cleaning plan and on the notes is the same, – and he once wrote "Mültonnen" on his plan, the same spelling mistake as in the very first note. But she thinks you should let him tell you himself.', clue: 'Herr Yilmaz hört um fünf Uhr morgens den Wetterbericht – und dann sind die Fahrräder im Keller.', q: 'Wie bedankst du dich für dein Fahrrad?', a: [['Ich schreibe einen Zettel: „Danke für mein Fahrrad!"', 'Du hängst den Zettel an die Kellertür. Am nächsten Tag steht darunter in grüner Schrift: „Gern geschehen."'], ['Ich bringe Herrn Yilmaz Kekse.', 'Herr Yilmaz nimmt die Kekse und sagt leise: „Danke. Aber wofür?" Er lächelt.']] },
  gloss: { verkäufer: 'shop assistant (m)', '38': 'thirty-eight', wasserdicht: 'waterproof', moment: 'one moment', blau: 'blue', perfekt: 'perfectly', kostet: 'costs', '129': 'a hundred and twenty-nine', zwanzig: 'twenty', prozent: 'per cent', billiger: 'cheaper', dazu: 'with it', vielleicht: 'maybe', schön: 'nice, beautiful', wahl: 'choice', übrigens: 'by the way', wieder: 'again', gleich: 'right away', anziehen: 'put on (clothes)', diesem: 'this' },
  dictation: [['Welche Größe haben Sie?', 'What size are you?'], ['Kann ich die Jacke anprobieren?', 'Can I try the jacket on?'], ['Draußen regnet es schon wieder.', 'It\'s raining again outside.'], ['Ich nehme den grauen Schal.', 'I\'ll take the grey scarf.']]
});

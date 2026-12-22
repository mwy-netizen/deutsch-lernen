/* Unit 14 · Gesundheit und Körper (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u14', level: 'A2', title: 'Gesundheit und Körper', en: 'Health and the body', boss: '💊',
  goal: 'Explain what hurts and how it happened, understand the doctor\'s advice, and talk about a healthy lifestyle.',
  culture: "Public health insurance (gesetzliche Krankenversicherung) pays for doctor's visits, most medicines (you pay a small co-payment of 5–10 euros per prescription) and regular check-ups (Vorsorge). Dentists: go once or twice a year and get a stamp in your Bonusheft – later the insurance pays more towards fillings or crowns. For physiotherapy (Physiotherapie, Krankengymnastik) you need a prescription (Rezept) from your doctor. If you are on sick leave, rest: doctors take Bettruhe (bed rest) seriously.",
  dialogue: { id: 'ruecken', title: 'Back pain', who: ['Dr. Klein', 'Jonas'], lines: [
    [0, 'Guten Tag, Herr Weber. Setzen Sie sich bitte. Was fehlt Ihnen denn?'],
    [1, 'Guten Tag, Frau Doktor. Mir tut der Rücken seit drei Tagen sehr weh.'],
    [0, 'Wo genau tut es weh? Zeigen Sie mal.'],
    [1, 'Hier unten, auf der linken Seite. Ich kann mich kaum bücken.'],
    [0, 'Ist etwas passiert? Hatten Sie einen Unfall?'],
    [1, 'Ja, am Samstag habe ich Fußball gespielt. Ich bin gefallen und habe mir den Rücken verletzt.'],
    [0, 'Ich verstehe. Haben Sie auch Schmerzen im Bein?'],
    [1, 'Nein, das Bein ist in Ordnung. Aber nachts kann ich nicht gut schlafen, deshalb bin ich sehr müde.'],
    [0, 'Legen Sie sich bitte auf die Liege. Ich untersuche Sie kurz.'],
    [0, 'So, Sie können sich wieder anziehen. Zum Glück ist nichts gebrochen. Der Muskel ist gezerrt.'],
    [1, 'Was soll ich jetzt machen?'],
    [0, 'Sie bekommen ein Schmerzmittel. Nehmen Sie dreimal am Tag eine Tablette nach dem Essen.'],
    [1, 'Darf ich arbeiten? Ich arbeite in einer Bäckerei und muss viel stehen.'],
    [0, 'Nein, diese Woche nicht. Ich schreibe Sie bis Freitag krank.'],
    [1, 'Und darf ich Sport machen?'],
    [0, 'Bitte keinen Fußball in den nächsten zwei Wochen. Aber bewegen Sie sich trotzdem jeden Tag ein bisschen, zum Beispiel beim Spazierengehen.'],
    [1, 'Brauche ich auch Physiotherapie?'],
    [0, 'Wenn es nächste Woche nicht besser ist, verschreibe ich Ihnen Krankengymnastik. Dann kommen Sie bitte wieder.'],
    [1, 'Gut. Vielen Dank, Frau Doktor.'],
    [0, 'Gute Besserung, Herr Weber!']],
    qs: [["Where does Jonas have pain?", "In his lower back, on the left|In his leg|In his head", 0], ["How did it happen?", "He fell while playing football|He lifted something heavy|At work in the bakery", 0],
      ["How often should he take the tablets?", "Three times a day after meals|Once a day|Only at night", 0], ["What must he not do for two weeks?", "Play football|Go for walks|Work at all", 0]],
    qsDE: [["Wo hat Jonas Schmerzen?", "Unten im Rücken, links|Im Bein|Im Kopf"], ["Wie ist es passiert?", "Er ist beim Fußball gefallen|Er hat etwas Schweres gehoben|Bei der Arbeit in der Bäckerei"],
      ["Wie oft soll er die Tabletten nehmen?", "Dreimal am Tag nach dem Essen|Einmal am Tag|Nur nachts"], ["Was darf er zwei Wochen lang nicht machen?", "Fußball spielen|Spazieren gehen|Überhaupt arbeiten"]] },
  text: { id: 'gesund', title: 'Gesund bleiben', text: `Viele Menschen denken erst an ihre Gesundheit, wenn sie krank sind. Dabei kann man viel tun, um gesund zu bleiben. Ärztinnen und Ärzte geben meistens die gleichen Tipps.
Erstens: Bewegen Sie sich! Sie müssen keinen Marathon laufen. Schon dreißig Minuten Bewegung am Tag sind gut für das Herz und den Rücken. Viele Deutsche fahren mit dem Fahrrad zur Arbeit oder nehmen die Treppe statt den Aufzug. Wer im Büro sitzt, sollte jede Stunde kurz aufstehen.
Zweitens: Essen Sie gesund. Viel Obst und Gemüse, wenig Zucker und Fett – das wissen eigentlich alle. Trotzdem ist es im Alltag oft schwer. Ein Tipp: Kochen Sie lieber selbst, statt Fertiggerichte zu kaufen. Und trinken Sie genug Wasser, mindestens anderthalb Liter am Tag.
Drittens: Schlafen Sie genug. Erwachsene brauchen sieben bis acht Stunden Schlaf. Wer zu wenig schläft, wird öfter krank und kann sich schlecht konzentrieren. Handy und Fernseher sollte man deshalb eine Stunde vor dem Schlafengehen ausschalten.
Viertens: Gehen Sie zur Vorsorge. Die Krankenkasse bezahlt regelmäßige Untersuchungen, zum Beispiel den Gesundheits-Check-up ab 35 Jahren. Auch zum Zahnarzt sollte man ein- oder zweimal im Jahr gehen. Wer regelmäßig geht, bekommt einen Stempel ins Bonusheft und muss später weniger bezahlen, wenn er eine Krone braucht.
Und zuletzt: Achten Sie auf Ihre Seele. Stress macht krank. Deshalb sind Pausen, Freunde und Hobbys genauso wichtig wie Sport und gutes Essen.`,
    easy: `Viele Menschen denken erst an ihre Gesundheit, wenn sie krank sind. Aber man kann viel tun, um gesund zu bleiben.
Erstens: Bewegen Sie sich! Schon dreißig Minuten am Tag sind gut für das Herz und den Rücken. Nehmen Sie die Treppe statt den Aufzug.
Zweitens: Essen Sie gesund: viel Obst und Gemüse, wenig Zucker. Trinken Sie genug Wasser.
Drittens: Schlafen Sie genug, sieben bis acht Stunden. Wer zu wenig schläft, wird öfter krank.
Viertens: Gehen Sie zur Vorsorge. Die Krankenkasse bezahlt regelmäßige Untersuchungen. Gehen Sie auch zweimal im Jahr zum Zahnarzt.
Und: Stress macht krank. Deshalb sind Pausen und Freunde genauso wichtig wie Sport.`,
    gloss: 'denken:think;erst:only;dabei:yet, in fact;tun:do;tipps:tips;erstens:firstly;marathon:marathon;laufen:run;bewegung:exercise, movement;herz:heart;statt:instead of;aufzug:lift;büro:office;zweitens:secondly;obst:fruit;gemüse:vegetables;zucker:sugar;fett:fat;eigentlich:actually;fertiggerichte:ready meals;mindestens:at least;anderthalb:one and a half;liter:litres;drittens:thirdly;erwachsene:adults;schlaf:sleep;öfter:more often;sich konzentrieren:concentrate;ausschalten:switch off;viertens:fourthly;regelmäßige:regular;gesundheits-check-up:health check-up;stempel:stamp;bonusheft:dental bonus booklet;weniger:less;krone:crown (tooth);zuletzt:finally;achten auf:pay attention to;seele:soul, mind;stress:stress;pausen:breaks;hobbys:hobbies;genauso:just as',
    qs: [["How much exercise a day is already good?", "30 minutes|3 hours|10 minutes a week", 0], ["What should you do an hour before going to bed?", "Switch off your phone and TV|Eat a big meal|Do sport", 0],
      ["What is the Bonusheft for?", "You pay less for dental work later|You get free tablets|You get a sick note", 0], ["Why are breaks and hobbies important?", "Stress makes you ill|They are cheap|The doctor says you need them for work", 0]],
    qsDE: [["Wie viel Bewegung am Tag ist schon gut?", "30 Minuten|3 Stunden|10 Minuten pro Woche"], ["Was soll man eine Stunde vor dem Schlafengehen machen?", "Handy und Fernseher ausschalten|Viel essen|Sport machen"],
      ["Wofür ist das Bonusheft?", "Später zahlt man weniger beim Zahnarzt|Man bekommt kostenlose Tabletten|Man bekommt eine Krankschreibung"], ["Warum sind Pausen und Hobbys wichtig?", "Stress macht krank|Sie sind billig|Der Arzt braucht sie für die Arbeit"]] },
  words: `Was fehlt Ihnen?|What's the matter? (doctor)|Setzen Sie sich bitte. [Was fehlt Ihnen] denn?|Please sit down. What's the matter?
der Rücken|back|Mir tut der [Rücken] seit drei Tagen sehr weh.|My back has been hurting a lot for three days.
wehtun|to hurt|Mir [tut] der Rücken seit drei Tagen sehr [weh].|My back has been hurting a lot for three days.
genau|exactly|Wo [genau] tut es weh?|Where exactly does it hurt?
die Seite|side|Hier unten, auf der linken [Seite].|Down here, on the left side.
sich bücken|to bend down|Ich kann mich kaum [bücken].|I can hardly bend down.
der Unfall|accident|Hatten Sie einen [Unfall]?|Did you have an accident?
fallen|to fall|Ich bin [gefallen] und habe mir den Rücken verletzt.|I fell and hurt my back.
sich verletzen|to injure oneself|Ich bin gefallen und habe [mir] den Rücken [verletzt].|I fell and hurt my back.
der Schmerz|pain|Haben Sie auch [Schmerzen] im Bein?|Do you also have pain in your leg?
das Bein|leg|Haben Sie auch Schmerzen im [Bein]?|Do you also have pain in your leg?
deshalb|that's why, so|Aber nachts kann ich nicht gut schlafen, [deshalb] bin ich sehr müde.|But I can't sleep well at night, so I'm very tired.
müde|tired|Aber nachts kann ich nicht gut schlafen, deshalb bin ich sehr [müde].|But I can't sleep well at night, so I'm very tired.
untersuchen|to examine|Ich [untersuche] Sie kurz.|I'll examine you briefly.
gebrochen|broken (bone)|Zum Glück ist nichts [gebrochen].|Luckily nothing is broken.
der Muskel|muscle|Der [Muskel] ist gezerrt.|The muscle is strained.
das Schmerzmittel|painkiller|Sie bekommen ein [Schmerzmittel].|You'll get a painkiller.
die Tablette|tablet, pill|Nehmen Sie dreimal am Tag eine [Tablette] nach dem Essen.|Take one tablet three times a day after meals.
krankschreiben|to give a sick note|Ich [schreibe] Sie bis Freitag [krank].|I'm signing you off sick until Friday.
sich bewegen|to move, exercise|Aber [bewegen] Sie [sich] trotzdem jeden Tag ein bisschen, zum Beispiel beim Spazierengehen.|But still move a little every day, for example by going for walks.
verschreiben|to prescribe|Wenn es nächste Woche nicht besser ist, [verschreibe] ich Ihnen Krankengymnastik.|If it isn't better next week, I'll prescribe you physiotherapy.
die Gesundheit|health|Viele Menschen denken erst an ihre [Gesundheit], wenn sie krank sind.|Many people only think about their health when they're ill.
gesund|healthy|Dabei kann man viel tun, um [gesund] zu bleiben.|And yet you can do a lot to stay healthy.
das Herz|heart|Schon dreißig Minuten Bewegung am Tag sind gut für das [Herz] und den Rücken.|Just thirty minutes of exercise a day is good for the heart and the back.
das Obst|fruit|Viel [Obst] und Gemüse, wenig Zucker und Fett – das wissen eigentlich alle.|Lots of fruit and vegetables, little sugar and fat – actually everyone knows that.
das Gemüse|vegetables|Viel Obst und [Gemüse], wenig Zucker und Fett – das wissen eigentlich alle.|Lots of fruit and vegetables, little sugar and fat – actually everyone knows that.
trotzdem|nevertheless, still|[Trotzdem] ist es im Alltag oft schwer.|Still, it's often hard in everyday life.
der Schlaf|sleep|Erwachsene brauchen sieben bis acht Stunden [Schlaf].|Adults need seven to eight hours' sleep.
die Vorsorge|check-up, prevention|Viertens: Gehen Sie zur [Vorsorge].|Fourthly: go for check-ups.
regelmäßig|regular(ly)|Die Krankenkasse bezahlt [regelmäßige] Untersuchungen, zum Beispiel den Gesundheits-Check-up ab 35 Jahren.|The health insurance pays for regular examinations, for example the health check-up from age 35.
die Untersuchung|examination|Die Krankenkasse bezahlt regelmäßige [Untersuchungen], zum Beispiel den Gesundheits-Check-up ab 35 Jahren.|The health insurance pays for regular examinations, for example the health check-up from age 35.
der Zahnarzt|dentist|Auch zum [Zahnarzt] sollte man ein- oder zweimal im Jahr gehen.|You should also go to the dentist once or twice a year.
der Stress|stress|[Stress] macht krank.|Stress makes you ill.
die Pause|break|Deshalb sind [Pausen], Freunde und Hobbys genauso wichtig wie Sport und gutes Essen.|That's why breaks, friends and hobbies are just as important as sport and good food.`,
  grammar: [
    { id: 'weh', short: 'Mir tut … weh', ecat: 'Pronouns', title: 'Mir tut der Kopf weh: saying what hurts', goal: 'Say what hurts with wehtun and Schmerzen, and name the parts of the body.',
      target: 'mir dir ihm ihr tut tun weh schmerzen kopfschmerzen bauchschmerzen rückenschmerzen halsschmerzen',
      body: `<h3>1 · wehtun: the body part is the subject, the person is dative</h3>
<p><i><b>Mir</b> tut <b>der Kopf</b> weh.</i> (lit. "To me the head hurts.") Plural: <i>Mir tun <b>die Füße</b> weh.</i></p>
<table class="conj"><tr><th>person</th><th>one part</th><th>more parts</th></tr>
<tr><td>ich</td><td>Mir tut der Arm weh.</td><td>Mir tun die Augen weh.</td></tr>
<tr><td>du</td><td>Tut dir der Bauch weh?</td><td>Tun dir die Beine weh?</td></tr>
<tr><td>er / sie</td><td>Ihm / Ihr tut das Knie weh.</td><td>Ihm / Ihr tun die Ohren weh.</td></tr></table>
<h3>2 · … + -schmerzen</h3>
<p><i>Ich habe Kopf<b>schmerzen</b> / Bauch<b>schmerzen</b> / Rücken<b>schmerzen</b> / Hals<b>schmerzen</b> / Zahn<b>schmerzen</b>.</i> Or: <i>Ich habe Schmerzen im Bein.</i></p>
<h3>3 · The body</h3>
<table><tr><th>der</th><th>die</th><th>das</th></tr>
<tr><td>der Kopf, der Hals, der Arm, der Bauch, der Rücken, der Fuß (Füße), der Zahn (Zähne)</td><td>die Hand (Hände), die Nase, die Schulter</td><td>das Auge (Augen), das Ohr (Ohren), das Bein, das Knie, das Herz</td></tr></table>`,
      ex: [
        ['f', '___ tut der Rücken weh. (ich)', 'Mir', 'Dative: mir.'],
        ['f', 'Mir ___ die Füße weh. (plural)', 'tun', 'Plural subject → tun.'],
        ['f', 'Tut ___ der Kopf weh? (du)', 'dir', 'Dative: dir.'],
        ['f', 'Ich habe ___ im Bein. (pain)', 'Schmerzen', 'Schmerzen im …'],
        ['f', 'Er hat ___. (head + pain)', 'Kopfschmerzen', 'Kopf + Schmerzen.'],
        ['f', '___ tut das Knie weh. (sie, she)', 'Ihr', 'Dative of sie: ihr.'],
        ['f', 'Mein Kind hat ___. (stomach + pain)', 'Bauchschmerzen', 'Bauch + Schmerzen.'],
        ['m', 'My eyes hurt.', 'Mir tun die Augen weh.|Mir tut die Augen weh.|Ich tun die Augen weh.', 0, 'Plural: tun; person: mir.'],
        ['m', 'Welcher Artikel? … Hand', 'die|der|das', 0, 'die Hand.'],
        ['m', 'Wo haben Sie Schmerzen? – …', 'Im Rücken.|Am Rücken weh.|Rücken tut.', 0, 'Schmerzen im Rücken.'],
        ['o', 'mir|tut|der Hals|weh', 'Mir tut der Hals weh||Der Hals tut mir weh', 'wehtun: weh at the end.'],
        ['t', 'My back hurts.', 'Mir tut der Rücken weh|Der Rücken tut mir weh|Ich habe Rückenschmerzen', 'Mir tut … weh.']],
      extra: [
        ['f', '___ tut der Arm weh. (er)', 'Ihm', 'Dative of er: ihm.'],
        ['f', 'Tun ___ die Zähne weh? (Sie, formal)', 'Ihnen', 'Formal dative: Ihnen.'],
        ['f', 'Ich habe ___. (throat + pain)', 'Halsschmerzen', 'Hals + Schmerzen.'],
        ['f', 'Mir tut ___ Bauch weh. (der)', 'der', 'Subject: der Bauch.'],
        ['f', 'Uns ___ die Beine weh. (plural)', 'tun', 'tun (plural subject).'],
        ['f', 'Das Kind hat Schmerzen ___ Ohr. (in + dem)', 'im', 'im Ohr.'],
        ['m', 'Welcher Artikel? … Knie', 'das|der|die', 0, 'das Knie.'],
        ['m', 'Plural of der Fuß:', 'die Füße|die Fuße|die Füsse', 0, 'Fuß → Füße.'],
        ['m', 'Does your head hurt? (informal)', 'Tut dir der Kopf weh?|Tust du der Kopf weh?|Tut du der Kopf weh?', 0, 'Tut dir … weh?'],
        ['o', 'tun|die Augen|mir|weh', 'Mir tun die Augen weh||Die Augen tun mir weh', 'Plural: tun.'],
        ['o', 'hat|Zahnschmerzen|sie|seit gestern', 'Sie hat seit gestern Zahnschmerzen||Seit gestern hat sie Zahnschmerzen', 'haben + …schmerzen.'],
        ['t', 'I have a headache.', 'Ich habe Kopfschmerzen|Mir tut der Kopf weh', 'Kopfschmerzen.'],
        ['t', 'His knee hurts.', 'Ihm tut das Knie weh|Sein Knie tut ihm weh|Sein Knie tut weh', 'Ihm tut das Knie weh.']],
      trans: [['My back has been hurting for three days.', 'Mir tut der Rücken seit drei Tagen weh|Seit drei Tagen tut mir der Rücken weh|Ich habe seit drei Tagen Rückenschmerzen'], ['Does your stomach hurt? (informal)', 'Tut dir der Bauch weh|Hast du Bauchschmerzen'],
        ['My feet hurt.', 'Mir tun die Füße weh|Die Füße tun mir weh'], ['She has a sore throat.', 'Sie hat Halsschmerzen|Ihr tut der Hals weh'], ['I have pain in my leg.', 'Ich habe Schmerzen im Bein'], ['Where does it hurt? (formal)', 'Wo tut es weh|Wo tut es Ihnen weh']] },
    { id: 'reflexdat', short: 'Ich wasche mir die Hände', ecat: 'Pronouns', title: 'Ich wasche mir die Hände: reflexive pronouns in the dative', goal: 'Use mir, dir, sich … when the sentence already has an object: sich die Hände waschen, sich etwas brechen.',
      target: 'mir dir sich uns euch',
      body: `<h3>1 · Accusative or dative reflexive?</h3>
<p>Without another object: accusative – <i>Ich wasche <b>mich</b>.</i> With another object (a body part, a thing): dative – <i>Ich wasche <b>mir</b> die Hände.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>accusative</th><th>dative</th></tr>
<tr><td>ich</td><td>mich</td><td><b>mir</b></td></tr><tr><td>du</td><td>dich</td><td><b>dir</b></td></tr><tr><td>er / sie / es</td><td>sich</td><td>sich</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sich</td><td>sich</td></tr></table>
<p>Only <b>ich</b> and <b>du</b> change!</p>
<h3>2 · Typical expressions</h3>
<ul><li>sich die Zähne putzen, sich die Haare kämmen, sich die Hände waschen</li>
<li>sich das Bein brechen, sich den Rücken verletzen, sich den Arm verstauchen</li>
<li>sich etwas wünschen, sich etwas ansehen, sich etwas überlegen</li></ul>
<p>German uses the <b>article</b>, not "my": <i>Ich putze mir <b>die</b> Zähne.</i> (not: meine Zähne)</p>`,
      ex: [
        ['f', 'Ich habe ___ den Rücken verletzt.', 'mir', 'With an object → dative: mir.'],
        ['f', 'Ich wasche ___. (no other object)', 'mich', 'Without an object → accusative: mich.'],
        ['f', 'Putz ___ bitte die Zähne! (du)', 'dir', 'du + object → dir.'],
        ['f', 'Er hat ___ das Bein gebrochen.', 'sich', 'er → sich.'],
        ['f', 'Wir waschen ___ die Hände.', 'uns', 'wir → uns.'],
        ['f', 'Hast du ___ wehgetan?', 'dir', 'jemandem wehtun → dative: dir.'],
        ['f', 'Ich kämme ___ die Haare.', 'mir', 'ich + object → mir.'],
        ['m', 'I am brushing my teeth.', 'Ich putze mir die Zähne.|Ich putze meine Zähne mich.|Ich putze mich die Zähne.', 0, 'mir + die Zähne.'],
        ['m', 'Du hast … den Arm verletzt.', 'dir|dich|du', 0, 'With an object: dir.'],
        ['m', 'Sie (she) wünscht … ein Fahrrad.', 'sich|ihr|sie', 0, 'er/sie: sich.'],
        ['o', 'mir|ich|die Hände|wasche', 'Ich wasche mir die Hände', 'Dative reflexive + object.'],
        ['t', 'I broke my arm.', 'Ich habe mir den Arm gebrochen', 'mir + den Arm.']],
      extra: [
        ['f', 'Ich ziehe ___ einen Pullover an.', 'mir', 'Object (Pullover) → mir.'],
        ['f', 'Ich ziehe ___ an. (no object)', 'mich', 'No object → mich.'],
        ['f', 'Was wünschst du ___ zum Geburtstag?', 'dir', 'sich etwas wünschen → dir.'],
        ['f', 'Habt ihr ___ die Hände gewaschen?', 'euch', 'ihr → euch.'],
        ['f', 'Sie haben ___ das Haus angesehen. (they)', 'sich', 'sie → sich.'],
        ['f', 'Ich muss ___ das überlegen.', 'mir', 'sich etwas überlegen → mir.'],
        ['m', 'Ich habe … wehgetan.', 'mir|mich|ich', 0, 'jemandem wehtun → mir.'],
        ['m', 'Which is right?', 'Er putzt sich die Zähne.|Er putzt seine Zähne sich.|Er putzt ihm die Zähne.', 0, 'sich + die Zähne.'],
        ['m', 'Kämm … bitte die Haare!', 'dir|dich|du', 0, 'Object → dir.'],
        ['o', 'hat|sich|er|das Knie|verletzt', 'Er hat sich das Knie verletzt', 'Helper second, sich, object, participle.'],
        ['o', 'dir|putz|die Zähne', 'Putz dir die Zähne', 'Imperative + dir.'],
        ['t', 'Wash your hands! (informal)', 'Wasch dir die Hände|Wasche dir die Hände', 'dir + die Hände.'],
        ['t', 'She hurt her foot.', 'Sie hat sich den Fuß verletzt|Sie hat sich am Fuß verletzt', 'sich + den Fuß.'],
        ['t', 'I want a bike. (sich wünschen)', 'Ich wünsche mir ein Fahrrad', 'mir + object.']],
      trans: [['I hurt my back.', 'Ich habe mir den Rücken verletzt|Ich habe mir am Rücken wehgetan'], ['Brush your teeth! (informal)', 'Putz dir die Zähne|Putze dir die Zähne'], ['He broke his leg.', 'Er hat sich das Bein gebrochen'],
        ['We wash our hands.', 'Wir waschen uns die Hände'], ['What do you want for your birthday? (informal)', 'Was wünschst du dir zum Geburtstag'], ['I have to think about it.', 'Ich muss mir das überlegen|Das muss ich mir überlegen']] },
    { id: 'deshalb', short: 'deshalb, trotzdem', ecat: 'Word order', title: 'deshalb, trotzdem, dann: connectors in position 1', goal: 'Join ideas with deshalb (so), trotzdem (still) and dann/danach (then) – with the verb right after them.',
      target: 'deshalb darum trotzdem dann danach außerdem sonst',
      wo: [['deshalb + verb', 'Ich:s schlafe:v schlecht,:n deshalb:q bin:v ich:s müde.:p'], ['trotzdem + verb', 'Es:s regnet,:v trotzdem:q gehe:v ich:s spazieren.:ve'], 'These words take position 1 – the verb comes right after them, then the subject.'],
      body: `<h3>1 · Connectors in position 1</h3>
<p><b>deshalb / darum</b> (that's why, so), <b>trotzdem</b> (still, anyway), <b>dann / danach</b> (then, after that), <b>außerdem</b> (also, besides), <b>sonst</b> (otherwise) count as position 1. The <b>verb follows immediately</b>, then the subject.</p>
<table><tr><th>connector</th><th>example</th></tr>
<tr><td>deshalb</td><td>Ich schlafe schlecht, <b>deshalb bin ich</b> müde.</td></tr>
<tr><td>trotzdem</td><td>Mir tut der Rücken weh, <b>trotzdem gehe ich</b> spazieren.</td></tr>
<tr><td>dann</td><td>Ich gehe zum Arzt, <b>dann gehe ich</b> zur Apotheke.</td></tr>
<tr><td>sonst</td><td>Nimm die Tabletten, <b>sonst wird es</b> nicht besser.</td></tr></table>
<h3>2 · Compare: weil and deshalb</h3>
<p><i>Ich bin müde, <b>weil</b> ich schlecht schlafe.</i> (reason, verb last) – <i>Ich schlafe schlecht, <b>deshalb</b> bin ich müde.</i> (result, verb second)</p>
<h3>3 · They can also stand later</h3>
<p><i>Ich bin <b>deshalb</b> müde.</i> <i>Ich gehe <b>trotzdem</b> spazieren.</i></p>`,
      ex: [
        ['f', 'Ich schlafe schlecht, deshalb ___ ich müde. (sein)', 'bin', 'deshalb + verb + subject.'],
        ['f', 'Mir tut der Rücken weh, ___ gehe ich spazieren. (still)', 'trotzdem', 'still = trotzdem.'],
        ['f', 'Ich habe Fieber, ___ bleibe ich zu Hause. (so)', 'deshalb|darum', 'so = deshalb.'],
        ['f', 'Nimm die Tabletten, ___ wird es nicht besser. (otherwise)', 'sonst', 'otherwise = sonst.'],
        ['f', 'Zuerst gehe ich zum Arzt, ___ gehe ich zur Apotheke. (then)', 'dann|danach', 'then = dann.'],
        ['f', 'Es regnet. Trotzdem ___ wir Fahrrad. (fahren)', 'fahren', 'trotzdem + verb.'],
        ['m', 'Which is right?', 'Ich bin krank, deshalb gehe ich nicht zur Arbeit.|Ich bin krank, deshalb ich gehe nicht zur Arbeit.|Ich bin krank, deshalb gehe nicht ich zur Arbeit.', 0, 'deshalb + verb + subject.'],
        ['m', 'Which is right?', 'Ich bin müde, weil ich schlecht schlafe.|Ich bin müde, weil schlafe ich schlecht.|Ich bin müde, deshalb ich schlecht schlafe.', 0, 'weil → verb last.'],
        ['m', 'Das Wetter ist schlecht. … machen wir einen Ausflug.', 'Trotzdem|Deshalb|Weil', 0, 'Contrast → trotzdem.'],
        ['o', 'deshalb|ich|nehme|ein Schmerzmittel', 'Deshalb nehme ich ein Schmerzmittel', 'deshalb + verb + subject.'],
        ['o', 'trotzdem|er|arbeitet', 'Trotzdem arbeitet er', 'trotzdem + verb + subject.'],
        ['t', 'I have a cold, so I am staying at home.', 'Ich bin erkältet, deshalb bleibe ich zu Hause|Ich habe eine Erkältung, deshalb bleibe ich zu Hause', 'deshalb + bleibe ich.']],
      extra: [
        ['f', 'Ich habe zu wenig geschlafen, deshalb ___ ich Kopfschmerzen. (haben)', 'habe', 'deshalb + verb.'],
        ['f', 'Er ist krank. Trotzdem ___ er Fußball. (spielen)', 'spielt', 'trotzdem + verb.'],
        ['f', 'Trink viel Wasser, ___ bekommst du Kopfschmerzen. (otherwise)', 'sonst', 'sonst + verb.'],
        ['f', 'Ich mache Sport. ___ esse ich viel Gemüse. (also, besides)', 'Außerdem', 'besides = außerdem.'],
        ['f', 'Die Praxis ist geschlossen, ___ rufe ich die 116 117 an. (so)', 'deshalb|darum', 'so = deshalb.'],
        ['f', 'Zuerst frühstücke ich, ___ nehme ich die Tablette. (after that)', 'danach|dann', 'danach.'],
        ['m', 'Ich habe keine Zeit. … gehe ich nicht ins Fitnessstudio.', 'Deshalb|Trotzdem|Außerdem', 0, 'Result → deshalb.'],
        ['m', 'Which is right?', 'Mir ist kalt, trotzdem ziehe ich keine Jacke an.|Mir ist kalt, trotzdem ich ziehe keine Jacke an.|Mir ist kalt, trotzdem keine Jacke ziehe ich an.', 0, 'trotzdem + verb + subject.'],
        ['m', 'Ich bin … müde.', 'deshalb|weil|dass', 0, 'deshalb can stand after the verb.'],
        ['o', 'sonst|wird|es|nicht besser', 'Sonst wird es nicht besser', 'sonst + verb.'],
        ['o', 'dann|wir|gehen|nach Hause', 'Dann gehen wir nach Hause', 'dann + verb + subject.'],
        ['t', 'It is raining, but I am still going for a walk.', 'Es regnet, trotzdem gehe ich spazieren|Es regnet, aber ich gehe trotzdem spazieren', 'trotzdem + gehe ich.'],
        ['t', 'Take the medicine, otherwise it won\'t get better. (informal)', 'Nimm das Medikament, sonst wird es nicht besser|Nimm die Medizin, sonst wird es nicht besser', 'sonst + wird es.'],
        ['t', 'I sleep badly, that\'s why I am tired.', 'Ich schlafe schlecht, deshalb bin ich müde|Ich schlafe schlecht, darum bin ich müde', 'deshalb + bin ich.']],
      trans: [['I can\'t sleep, so I am tired.', 'Ich kann nicht schlafen, deshalb bin ich müde|Ich kann nicht schlafen, darum bin ich müde'], ['My back hurts, but I am still going to work.', 'Mir tut der Rücken weh, trotzdem gehe ich zur Arbeit|Mir tut der Rücken weh, aber ich gehe trotzdem zur Arbeit'],
        ['First I go to the doctor, then to the pharmacy.', 'Zuerst gehe ich zum Arzt, dann zur Apotheke|Zuerst gehe ich zum Arzt, dann gehe ich zur Apotheke'], ['Drink enough water, otherwise you will get a headache. (informal)', 'Trink genug Wasser, sonst bekommst du Kopfschmerzen'], ['I have a temperature, so I am staying in bed.', 'Ich habe Fieber, deshalb bleibe ich im Bett'], ['Besides, I eat a lot of fruit.', 'Außerdem esse ich viel Obst']] }
  ],
  roleplay: { title: 'At the doctor\'s', role: 'You are Dr. Klein, a calm GP in Leipzig. The learner is your patient. Ask what the problem is, where exactly it hurts, since when, how it happened, whether they have other symptoms, then give a short diagnosis, explain how to take a medicine, whether they may work or do sport, and when to come back. Use Sie and A2-level German.', start: 'Guten Tag! Setzen Sie sich bitte. Was fehlt Ihnen denn?' },
  writing: { title: 'Cancelling an appointment', prompt: 'Sie haben morgen einen Termin bei der Physiotherapie, aber Sie können nicht kommen. Schreiben Sie eine E-Mail (60–80 Wörter): Sagen Sie den Termin ab, nennen Sie den Grund, und bitten Sie um einen neuen Termin.',
    model: 'Sehr geehrte Damen und Herren,\nich habe morgen, am Donnerstag, um 10 Uhr einen Termin bei Frau Schulz. Leider kann ich nicht kommen, weil mein Sohn krank ist und ich zu Hause bleiben muss. Deshalb möchte ich den Termin absagen. Können Sie mir bitte einen neuen Termin geben? Nächste Woche habe ich vormittags immer Zeit, außer am Montag.\nMit freundlichen Grüßen\nJonas Weber',
    rubric: [['I named the appointment (day, time, with whom).', 'I gave a reason (weil …).', 'I asked for a new appointment and said when I have time.', 'I used deshalb or trotzdem once.', 'Formal start and end.'], 'Apologise for the late cancellation.'] },
  transfer: { title: 'At the emergency practice', who: 'a doctor at the weekend emergency practice',
    sit: 'It is Sunday. Your child has had a high temperature since last night. You go to the emergency practice (Bereitschaftspraxis).',
    goals: ['Explain the symptoms: what, since when, how high the temperature is', 'Answer the doctor\'s questions about medicines and allergies', 'Understand the instructions and ask what to do if it gets worse'],
    open: 'Guten Tag. Was ist denn mit Ihrem Kind los?',
    twist: 'Ich verschreibe Ihnen einen Saft. Aber die Apotheke hier hat heute geschlossen. Sie müssen zur Notdienst-Apotheke am Bahnhof fahren.',
    m1: 'Guten Tag. Meine Tochter hat seit gestern Abend hohes Fieber, fast 39 Grad. Außerdem tun ihr die Ohren weh.',
    m2: 'Zum Bahnhof? Gut, das ist nicht weit. Und wie oft soll sie den Saft nehmen? Was mache ich, wenn das Fieber steigt?',
    conv: [[0, 'Guten Tag. Was ist denn mit Ihrem Kind los?', 'Hello. What\'s the matter with your child?'],
      [1, 'Guten Tag. Meine Tochter hat seit gestern Abend hohes Fieber.', 'Hello. My daughter has had a high temperature since last night.'],
      [0, 'Wie hoch ist das Fieber?', 'How high is the temperature?'],
      [1, 'Heute Morgen waren es fast 39 Grad. Außerdem tun ihr die Ohren weh.', 'This morning it was almost 39 degrees. Her ears also hurt.'],
      [0, 'Hat sie schon ein Medikament bekommen?', 'Has she already had any medicine?'],
      [1, 'Ja, ich habe ihr gestern ein Zäpfchen gegen Fieber gegeben.', 'Yes, I gave her a suppository for the fever yesterday.'],
      [0, 'Hat sie Allergien?', 'Does she have any allergies?'],
      [1, 'Nein, sie hat keine Allergien.', 'No, she doesn\'t have any allergies.'],
      [0, 'Ich schaue mir die Ohren an. … Sie hat eine Mittelohrentzündung.', 'I\'ll have a look at her ears. … She has a middle ear infection.'],
      [1, 'Oh je. Ist das schlimm?', 'Oh dear. Is it serious?'],
      [0, 'Nein, aber sie braucht einen Saft. Die Apotheke hier hat heute geschlossen. Fahren Sie bitte zur Notdienst-Apotheke am Bahnhof.', 'No, but she needs a syrup. The pharmacy here is closed today. Please go to the emergency pharmacy at the station.'],
      [1, 'Gut, das ist nicht weit. Wie oft soll sie den Saft nehmen?', 'OK, that\'s not far. How often should she take the syrup?'],
      [0, 'Dreimal am Tag fünf Milliliter, sieben Tage lang.', 'Five millilitres three times a day, for seven days.'],
      [1, 'Und was mache ich, wenn das Fieber steigt?', 'And what do I do if the temperature goes up?'],
      [0, 'Wenn es über 40 Grad geht, rufen Sie die 112 an. Gute Besserung!', 'If it goes above 40 degrees, call 112. Get well soon!']] },
  talk: {
    quick: [
      ['Was machen Sie, um gesund zu bleiben?', 'What do you do to stay healthy?', 'Ich fahre jeden Tag mit dem Fahrrad zur Arbeit und esse viel Gemüse.'],
      ['Wann waren Sie zuletzt beim Arzt, und warum?', 'When were you last at the doctor\'s, and why?', 'Vor zwei Monaten. Ich hatte starke Halsschmerzen, deshalb bin ich zum Hausarzt gegangen.'],
      ['Was ist für Sie ungesund?', 'What is unhealthy for you?', 'Zu viel Stress und zu wenig Schlaf. Außerdem esse ich manchmal zu viel Schokolade.']],
    twist: { say: 'Ach, und noch etwas: Diese Tabletten dürfen Sie nicht mit Alkohol nehmen. Und Sie dürfen kein Auto fahren.', en: 'Oh, and one more thing: you must not take these tablets with alcohol. And you must not drive.', opts: [
      ['Gut, dann fahre ich mit dem Bus. Darf ich trotzdem zur Arbeit?', true, 'You accept and ask a follow-up question.'],
      ['Ich fahre jeden Tag mit dem Auto zur Arbeit. Gibt es auch andere Tabletten?', true, 'You explain your problem and ask for an alternative.'],
      ['Super, dann trinke ich heute Abend ein Bier.', false, 'No alcohol with these tablets: listen to the doctor.']] },
    talk: { who: 'Dr. Klein, your GP', start: 'a', nodes: {
      a: ['Guten Tag! Was fehlt Ihnen denn?', 'Hello! What\'s the matter?', 'Mir tut der Rücken weh.',
        [[['rücken', 'kopf', 'bauch', 'hals', 'bein', 'arm', 'knie', 'fuß', 'weh', 'schmerzen'], 'Oh. Seit wann haben Sie die Schmerzen?', 'Oh. Since when have you had the pain?', 'b'],
         [['fieber', 'husten', 'erkältet', 'schnupfen', 'grippe', 'übel', 'schlecht'], 'Oh, das klingt nach einer Erkältung. Seit wann haben Sie das?', 'Oh, that sounds like a cold. Since when have you had it?', 'b']], 0],
      b: ['Seit wann?', 'Since when?', 'Seit drei Tagen.',
        [[['seit', 'tagen', 'gestern', 'woche', 'heute'], 'Ist etwas passiert?', 'Did something happen?', 'c']], 0],
      c: ['Ist etwas passiert?', 'Did something happen?', 'Ich bin beim Fußball gefallen.',
        [[['gefallen', 'unfall', 'sport', 'fußball', 'gehoben', 'verletzt'], 'Ich verstehe. Ich untersuche Sie kurz. – Zum Glück ist nichts gebrochen.', 'I see. I\'ll examine you briefly. – Luckily nothing is broken.', 'd'],
         [['nein', 'nichts', 'weiß nicht', 'einfach so'], 'Gut. Ich untersuche Sie kurz. – Es ist nichts Schlimmes.', 'Good. I\'ll examine you briefly. – It\'s nothing serious.', 'd']], 1],
      d: ['Sie bekommen ein Schmerzmittel. Haben Sie noch Fragen?', 'You\'ll get a painkiller. Do you have any questions?', 'Darf ich arbeiten?',
        [[['arbeiten', 'arbeit', 'krankschreibung', 'krank'], 'Nein, ich schreibe Sie bis Freitag krank.', 'No, I\'m signing you off sick until Friday.', 'z'],
         [['sport', 'fußball', 'laufen', 'schwimmen'], 'Bitte zwei Wochen keinen Sport.', 'Please no sport for two weeks.', 'z'],
         [['wie oft', 'tabletten', 'nehmen'], 'Dreimal am Tag eine Tablette nach dem Essen.', 'One tablet three times a day after meals.', 'z']], 0],
      z: ['Gute Besserung!', 'Get well soon!'] } },
    chunks: [['Mir tut … weh.', 'My … hurts.', 'saying what hurts'], ['Ich habe seit … Schmerzen.', 'I\'ve had pain since …', 'saying since when'], ['Wie oft muss ich das nehmen?', 'How often do I have to take it?', 'asking about medicine'], ['Darf ich arbeiten / Sport machen?', 'May I work / do sport?', 'asking for permission'], ['Brauche ich eine Krankschreibung?', 'Do I need a sick note?', 'asking for a document'], ['Was mache ich, wenn es schlimmer wird?', 'What do I do if it gets worse?', 'asking for advice']]
  },
  task: ['speak', 'I can explain my symptoms and ask about treatment.', 'You call your GP\'s practice. The receptionist is busy, so you leave a message on the answering machine.', ['Say who you are and what is wrong (since when, how it happened)', 'Ask for an appointment today or tomorrow', 'Ask one question (sick note? medicine?) and give your number'], 'Guten Morgen, hier ist Jonas Weber, geboren am 3. Mai 1994. Ich habe seit drei Tagen starke Rückenschmerzen. Ich bin beim Fußball gefallen, und jetzt kann ich mich kaum bewegen. Deshalb brauche ich heute oder morgen einen Termin. Außerdem brauche ich eine Krankschreibung für meinen Arbeitgeber. Bitte rufen Sie mich zurück: 0176 345 678. Vielen Dank!'],
  gloss: { weber: '(name)', doktor: 'doctor', 'zeigen sie mal': 'show me', unten: 'down', linken: 'left', kaum: 'hardly', nachts: 'at night', liege: 'examination couch', gezerrt: 'strained', 'zum glück': 'luckily', stehen: 'stand', 'in den nächsten zwei wochen': 'in the next two weeks', spazierengehen: 'going for walks', physiotherapie: 'physiotherapy', krankengymnastik: 'physiotherapy', 'gute besserung': 'get well soon' },
  dictation: [['Mir tut der Rücken seit drei Tagen weh.', 'My back has been hurting for three days.'], ['Ich habe mir das Bein verletzt.', 'I hurt my leg.'], ['Ich schlafe schlecht, deshalb bin ich müde.', 'I sleep badly, so I\'m tired.'], ['Nehmen Sie dreimal am Tag eine Tablette.', 'Take one tablet three times a day.']]
});

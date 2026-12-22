/* Unit 15 · Bewerbung (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u15', level: 'A2', title: 'Bewerbung und Vorstellungsgespräch', en: 'Applying for a job', boss: '📄',
  goal: 'Write a short application, talk about your CV in an interview and ask polite questions about a job.',
  culture: "A German application (Bewerbung) usually consists of a cover letter (Anschreiben), a CV in table form (tabellarischer Lebenslauf) and copies of certificates and references (Zeugnisse). A photo is common but not required. Gaps in your CV are fine – explain them briefly (for example a language course). In the interview (Vorstellungsgespräch) be punctual, shake hands, and prepare questions about the team and the tasks. You may be asked about your salary expectations (Gehaltsvorstellung): find out the typical salary beforehand, for example on the website of the Agentur für Arbeit.",
  dialogue: { id: 'interview', title: 'The job interview', who: ['Herr Vogel', 'Lina'], lines: [
    [0, 'Guten Tag, Frau Nowak. Schön, dass Sie da sind. Haben Sie uns gut gefunden?'],
    [1, 'Guten Tag, Herr Vogel. Ja, danke, ich bin mit der Straßenbahn gekommen.'],
    [0, 'Bitte erzählen Sie uns zuerst etwas über sich.'],
    [1, 'Gern. Ich bin Grafikerin. Ich habe in Krakau Grafikdesign studiert und danach fünf Jahre bei einer Werbeagentur gearbeitet.'],
    [0, 'Was haben Sie dort genau gemacht?'],
    [1, 'Ich habe vor allem Plakate und Webseiten gestaltet. Außerdem war ich für zwei große Kunden verantwortlich.'],
    [0, 'Warum haben Sie sich bei uns beworben?'],
    [1, 'Ich finde Ihre Projekte für Kultur und Umwelt sehr spannend. Und ich möchte gern in einem kleinen Team arbeiten.'],
    [0, 'In Ihrem Lebenslauf sehe ich eine Lücke von einem Jahr. Was haben Sie in dieser Zeit gemacht?'],
    [1, 'Als ich nach Leipzig kam, habe ich zuerst einen Intensivkurs Deutsch gemacht. Ich wollte schnell gut Deutsch sprechen.'],
    [0, 'Das merkt man! Welche Programme können Sie benutzen?'],
    [1, 'Ich arbeite seit Jahren mit allen gängigen Grafikprogrammen. Ich lerne aber gern Neues dazu.'],
    [0, 'Was sind Ihre Stärken?'],
    [1, 'Ich bin kreativ und zuverlässig, und ich kann gut unter Zeitdruck arbeiten.'],
    [0, 'Und Ihre Schwächen?'],
    [1, 'Manchmal bin ich zu perfektionistisch. Aber ich habe gelernt, Prioritäten zu setzen.'],
    [0, 'Haben Sie noch Fragen an uns?'],
    [1, 'Ja. Können Sie mir sagen, wie groß das Team ist? Und ich würde gern wissen, ob man auch im Homeoffice arbeiten kann.'],
    [0, 'Das Team hat sechs Personen. Zwei Tage pro Woche können Sie von zu Hause arbeiten.'],
    [1, 'Das klingt sehr gut. Wann bekomme ich eine Antwort?'],
    [0, 'Wir melden uns bis Ende nächster Woche bei Ihnen. Vielen Dank für das Gespräch!'],
    [1, 'Ich danke Ihnen. Auf Wiedersehen!']],
    qs: [["What did Lina study?", "Graphic design|Marketing|German", 0], ["Why is there a one-year gap in her CV?", "She did an intensive German course|She was ill|She travelled", 0],
      ["What is her weakness?", "She is sometimes too perfectionist|She is often late|She can't work in a team", 0], ["How many days can she work from home?", "Two days a week|Every day|Never", 0]],
    qsDE: [["Was hat Lina studiert?", "Grafikdesign|Marketing|Deutsch"], ["Warum gibt es in ihrem Lebenslauf eine Lücke von einem Jahr?", "Sie hat einen Intensivkurs Deutsch gemacht|Sie war krank|Sie ist gereist"],
      ["Was ist ihre Schwäche?", "Sie ist manchmal zu perfektionistisch|Sie kommt oft zu spät|Sie kann nicht im Team arbeiten"], ["Wie viele Tage kann sie von zu Hause arbeiten?", "Zwei Tage pro Woche|Jeden Tag|Nie"]] },
  text: { id: 'bewerbung', title: 'So bewirbt man sich in Deutschland', text: `Wer in Deutschland eine Stelle sucht, findet die meisten Angebote im Internet: auf Jobportalen, auf den Webseiten der Firmen oder in der Jobbörse der Agentur für Arbeit. Manche Leute schicken auch eine Initiativbewerbung, also eine Bewerbung ohne Stellenanzeige.
Eine vollständige Bewerbung besteht aus drei Teilen. Im Anschreiben erklärt man auf einer Seite, warum man sich für die Stelle interessiert und warum man gut passt. Der Lebenslauf ist meistens eine Tabelle: Er zeigt die Schulbildung, die Ausbildung oder das Studium, die Berufserfahrung und die Sprachkenntnisse. Dazu kommen Kopien von Zeugnissen und Zertifikaten.
Ein Beispiel: Amira bewarb sich im Frühling bei drei Steuerkanzleien. Sie schrieb jedes Anschreiben neu, denn jede Firma suchte etwas anderes. Ihren Lebenslauf ließ sie von einer Freundin korrigieren. Nach zwei Wochen bekam sie eine Einladung zum Vorstellungsgespräch.
Im Gespräch fragen die Firmen oft nach Stärken und Schwächen. Man sollte ehrlich antworten und Beispiele geben. Am Ende darf man selbst Fragen stellen, zum Beispiel, wie die Einarbeitung funktioniert oder ob es Weiterbildungen gibt. Das zeigt Interesse.
Und wenn es nicht klappt? Dann darf man nach den Gründen fragen. Viele Bewerberinnen und Bewerber schreiben zehn oder zwanzig Bewerbungen, bis sie eine Zusage bekommen. Wichtig ist, dass man nicht aufgibt.`,
    easy: `Wer in Deutschland eine Stelle sucht, findet die meisten Angebote im Internet, zum Beispiel bei der Agentur für Arbeit.
Eine Bewerbung hat drei Teile: das Anschreiben, den Lebenslauf und Kopien von Zeugnissen. Im Anschreiben erklärt man, warum man die Stelle möchte. Der Lebenslauf ist meistens eine Tabelle.
Ein Beispiel: Amira bewarb sich bei drei Steuerkanzleien. Sie schrieb jedes Anschreiben neu. Nach zwei Wochen bekam sie eine Einladung zum Vorstellungsgespräch.
Im Gespräch fragen die Firmen oft nach Stärken und Schwächen. Am Ende darf man selbst Fragen stellen.
Viele Leute schreiben zehn oder zwanzig Bewerbungen, bis sie eine Zusage bekommen. Wichtig ist: nicht aufgeben!`,
    gloss: 'angebote:offers;jobportalen:job sites;webseiten:websites;jobbörse:job board;manche:some;initiativbewerbung:speculative application;stellenanzeige:job advert;vollständige:complete;besteht aus:consists of;teilen:parts;erklärt:explains;seite:page;passt:fits;tabelle:table;zeigt:shows;schulbildung:schooling;ausbildung:vocational training;studium:university studies;berufserfahrung:work experience;sprachkenntnisse:language skills;dazu:in addition;zertifikaten:certificates;bewarb sich:applied (sich bewerben);steuerkanzleien:tax advisers\' offices;schrieb:wrote (schreiben);suchte:looked for;ließ … korrigieren:had … corrected;bekam:got (bekommen);einladung:invitation;ehrlich:honestly;beispiele:examples;stellen:ask (Fragen stellen);einarbeitung:induction, training;weiterbildungen:further training;interesse:interest;klappt:works out;gründen:reasons;bewerber:applicants;zusage:acceptance;aufgibt:gives up',
    qs: [["What is an Initiativbewerbung?", "An application without a job advert|An application by phone|An internal application", 0], ["What does the CV show?", "Education, work experience and language skills|Only your hobbies|Your salary", 0],
      ["What did Amira do with each cover letter?", "She wrote each one new|She used the same one|A friend wrote them", 0], ["What should you do if it doesn't work out?", "Ask for the reasons and not give up|Stop applying|Complain", 0]],
    qsDE: [["Was ist eine Initiativbewerbung?", "Eine Bewerbung ohne Stellenanzeige|Eine Bewerbung am Telefon|Eine interne Bewerbung"], ["Was zeigt der Lebenslauf?", "Ausbildung, Berufserfahrung und Sprachkenntnisse|Nur die Hobbys|Das Gehalt"],
      ["Was machte Amira mit jedem Anschreiben?", "Sie schrieb jedes neu|Sie benutzte immer dasselbe|Eine Freundin schrieb sie"], ["Was soll man machen, wenn es nicht klappt?", "Nach den Gründen fragen und nicht aufgeben|Keine Bewerbungen mehr schreiben|Sich beschweren"]] },
  words: `studieren|to study (at university)|Ich habe in Krakau Grafikdesign [studiert] und danach fünf Jahre bei einer Werbeagentur gearbeitet.|I studied graphic design in Krakow and then worked at an advertising agency for five years.
die Werbeagentur|advertising agency|Ich habe in Krakau Grafikdesign studiert und danach fünf Jahre bei einer [Werbeagentur] gearbeitet.|I studied graphic design in Krakow and then worked at an advertising agency for five years.
vor allem|above all, mainly|Ich habe [vor allem] Plakate und Webseiten gestaltet.|I mainly designed posters and websites.
gestalten|to design|Ich habe vor allem Plakate und Webseiten [gestaltet].|I mainly designed posters and websites.
der Kunde|customer, client|Außerdem war ich für zwei große [Kunden] verantwortlich.|I was also responsible for two big clients.
verantwortlich|responsible|Außerdem war ich für zwei große Kunden [verantwortlich].|I was also responsible for two big clients.
spannend|exciting|Ich finde Ihre Projekte für Kultur und Umwelt sehr [spannend].|I find your projects for culture and the environment very exciting.
das Team|team|Und ich möchte gern in einem kleinen [Team] arbeiten.|And I'd like to work in a small team.
die Lücke|gap|In Ihrem Lebenslauf sehe ich eine [Lücke] von einem Jahr.|I can see a gap of one year in your CV.
als|when (once in the past)|[Als] ich nach Leipzig kam, habe ich zuerst einen Intensivkurs Deutsch gemacht.|When I came to Leipzig, I first did an intensive German course.
merken|to notice|Das [merkt] man!|You can tell!
benutzen|to use|Welche Programme können Sie [benutzen]?|Which programs can you use?
die Stärke|strength|Was sind Ihre [Stärken]?|What are your strengths?
zuverlässig|reliable|Ich bin kreativ und [zuverlässig], und ich kann gut unter Zeitdruck arbeiten.|I'm creative and reliable, and I can work well under time pressure.
der Zeitdruck|time pressure|Ich bin kreativ und zuverlässig, und ich kann gut unter [Zeitdruck] arbeiten.|I'm creative and reliable, and I can work well under time pressure.
die Schwäche|weakness|Und Ihre [Schwächen]?|And your weaknesses?
ob|whether, if|Und ich würde gern wissen, [ob] man auch im Homeoffice arbeiten kann.|And I'd like to know whether you can also work from home.
das Homeoffice|working from home|Und ich würde gern wissen, ob man auch im [Homeoffice] arbeiten kann.|And I'd like to know whether you can also work from home.
die Antwort|answer|Wann bekomme ich eine [Antwort]?|When will I get an answer?
sich melden|to get in touch|Wir [melden uns] bis Ende nächster Woche bei Ihnen.|We'll get in touch with you by the end of next week.
das Gespräch|conversation, interview|Vielen Dank für das [Gespräch]!|Thank you very much for the interview!
das Angebot|offer|Wer in Deutschland eine Stelle sucht, findet die meisten [Angebote] im Internet|Anyone looking for a job in Germany finds most offers on the internet.
die Bewerbung|application|Manche Leute schicken auch eine Initiativbewerbung, also eine [Bewerbung] ohne Stellenanzeige.|Some people also send a speculative application, i.e. an application without a job advert.
die Stellenanzeige|job advert|Manche Leute schicken auch eine Initiativbewerbung, also eine Bewerbung ohne [Stellenanzeige].|Some people also send a speculative application, i.e. an application without a job advert.
erklären|to explain|Im Anschreiben [erklärt] man auf einer Seite, warum man sich für die Stelle interessiert und warum man gut passt.|In the cover letter you explain on one page why you're interested in the job and why you're a good fit.
sich interessieren für|to be interested in|Im Anschreiben erklärt man auf einer Seite, warum man [sich] für die Stelle [interessiert] und warum man gut passt.|In the cover letter you explain on one page why you're interested in the job and why you're a good fit.
die Ausbildung|vocational training|Er zeigt die Schulbildung, die [Ausbildung] oder das Studium, die Berufserfahrung und die Sprachkenntnisse.|It shows your schooling, your vocational training or studies, your work experience and your language skills.
die Berufserfahrung|work experience|Er zeigt die Schulbildung, die Ausbildung oder das Studium, die [Berufserfahrung] und die Sprachkenntnisse.|It shows your schooling, your vocational training or studies, your work experience and your language skills.
die Einladung|invitation|Nach zwei Wochen bekam sie eine [Einladung] zum Vorstellungsgespräch.|After two weeks she got an invitation to an interview.
das Vorstellungsgespräch|job interview|Nach zwei Wochen bekam sie eine Einladung zum [Vorstellungsgespräch].|After two weeks she got an invitation to an interview.
ehrlich|honest(ly)|Man sollte [ehrlich] antworten und Beispiele geben.|You should answer honestly and give examples.
die Weiterbildung|further training|Am Ende darf man selbst Fragen stellen, zum Beispiel, wie die Einarbeitung funktioniert oder ob es [Weiterbildungen] gibt.|At the end you may ask questions yourself, for example how the induction works or whether there is further training.
klappen|to work out|Und wenn es nicht [klappt]?|And if it doesn't work out?
die Zusage|acceptance, job offer|Viele Bewerberinnen und Bewerber schreiben zehn oder zwanzig Bewerbungen, bis sie eine [Zusage] bekommen.|Many applicants write ten or twenty applications before they get an offer.
aufgeben|to give up|Wichtig ist, dass man nicht [aufgibt].|The important thing is not to give up.`,
  grammar: [
    { id: 'praet2', short: 'Simple past', ecat: 'Verb forms', title: 'arbeitete, schrieb, bekam: the simple past in written texts', goal: 'Recognise and use the Präteritum of regular and common irregular verbs in written stories and reports.',
      target: 'arbeitete machte suchte lernte schrieb bekam ging kam fand las sah gab bewarb wusste dachte brachte',
      body: `<h3>1 · Speaking vs writing</h3>
<p>In speaking you mostly use the Perfekt. In written texts (reports, stories, CVs, news) the <b>Präteritum</b> is common: <i>Amira <b>bewarb</b> sich bei drei Firmen. Sie <b>schrieb</b> jedes Anschreiben neu.</i></p>
<h3>2 · Regular verbs: stem + -te</h3>
<table class="conj"><tr><th>Pronoun</th><th>arbeiten</th><th>suchen</th></tr>
<tr><td>ich</td><td>arbeit<b>ete</b></td><td>such<b>te</b></td></tr><tr><td>du</td><td>arbeit<b>etest</b></td><td>such<b>test</b></td></tr><tr><td>er / sie / es</td><td>arbeit<b>ete</b></td><td>such<b>te</b></td></tr>
<tr><td>wir</td><td>arbeit<b>eten</b></td><td>such<b>ten</b></td></tr><tr><td>ihr</td><td>arbeit<b>etet</b></td><td>such<b>tet</b></td></tr><tr><td>sie / Sie</td><td>arbeit<b>eten</b></td><td>such<b>ten</b></td></tr></table>
<h3>3 · Irregular verbs: a new stem, no -te</h3>
<table><tr><th>infinitive</th><th>Präteritum (ich/er)</th><th>infinitive</th><th>Präteritum (ich/er)</th></tr>
<tr><td>gehen</td><td>ging</td><td>kommen</td><td>kam</td></tr><tr><td>schreiben</td><td>schrieb</td><td>bekommen</td><td>bekam</td></tr>
<tr><td>finden</td><td>fand</td><td>lesen</td><td>las</td></tr><tr><td>geben</td><td>gab</td><td>sehen</td><td>sah</td></tr>
<tr><td>sich bewerben</td><td>bewarb sich</td><td>fahren</td><td>fuhr</td></tr></table>
<p>Mixed verbs: denken → dachte, bringen → brachte, wissen → wusste, kennen → kannte.</p>
<p>ich and er/sie/es always have the same form: <i>ich ging, er ging</i>.</p>`,
      ex: [
        ['f', 'Amira ___ sich bei drei Firmen. (sich bewerben)', 'bewarb', 'bewerben → bewarb.'],
        ['f', 'Sie ___ jedes Anschreiben neu. (schreiben)', 'schrieb', 'schreiben → schrieb.'],
        ['f', 'Jede Firma ___ etwas anderes. (suchen)', 'suchte', 'Regular: such-te.'],
        ['f', 'Nach zwei Wochen ___ sie eine Einladung. (bekommen)', 'bekam', 'bekommen → bekam.'],
        ['f', 'Als ich nach Leipzig ___, habe ich einen Kurs gemacht. (kommen)', 'kam', 'kommen → kam.'],
        ['f', 'Er ___ fünf Jahre bei einer Agentur. (arbeiten)', 'arbeitete', 'Stem on -t: arbeit-ete.'],
        ['f', 'Wir ___ die Anzeige im Internet. (finden)', 'fanden', 'finden → fanden.'],
        ['f', 'Ich ___ nicht, was ich sagen sollte. (wissen)', 'wusste', 'wissen → wusste.'],
        ['m', 'Präteritum of gehen (er):', 'ging|gehte|gang', 0, 'gehen → ging.'],
        ['m', 'Präteritum of machen (wir):', 'machten|machen|gemacht', 0, 'Regular: mach-ten.'],
        ['o', 'las|sie|die Stellenanzeige|zweimal', 'Sie las die Stellenanzeige zweimal', 'Verb in position 2.'],
        ['t', 'She found a job.', 'Sie fand eine Stelle|Sie fand eine Arbeit|Sie hat eine Stelle gefunden', 'finden → fand.']],
      extra: [
        ['f', 'Ich ___ das Gespräch sehr gut. (finden)', 'fand', 'finden → fand.'],
        ['f', 'Er ___ mit dem Zug nach Berlin. (fahren)', 'fuhr', 'fahren → fuhr.'],
        ['f', 'Wir ___ an die Arbeit. (denken)', 'dachten', 'denken → dachten.'],
        ['f', 'Sie ___ mir ihren Lebenslauf. (geben)', 'gab', 'geben → gab.'],
        ['f', 'Die Firma ___ zwei neue Mitarbeiter. (suchen)', 'suchte', 'Regular.'],
        ['f', 'Ich ___ den Chef schon. (kennen)', 'kannte', 'kennen → kannte.'],
        ['f', 'Ihr ___ lange. (warten)', 'wartetet', 'Stem on -t: wart-etet.'],
        ['f', 'Sie ___ die Unterlagen mit. (bringen)', 'brachte', 'bringen → brachte.'],
        ['m', 'Präteritum of sehen (ich):', 'sah|sehte|seh', 0, 'sehen → sah.'],
        ['m', 'Präteritum of lernen (sie, they):', 'lernten|lerneten|gelernt', 0, 'Regular: lern-ten.'],
        ['m', 'Which is typical in a written report?', 'Er bewarb sich bei der Firma.|Er hat sich bei der Firma beworben gehabt.|Er bewerbt sich bei der Firma.', 0, 'Written: Präteritum.'],
        ['o', 'bekam|er|eine Zusage|nach einer Woche', 'Nach einer Woche bekam er eine Zusage||Er bekam nach einer Woche eine Zusage', 'Verb second.'],
        ['o', 'arbeitete|sie|als Buchhalterin|in Damaskus', 'Sie arbeitete in Damaskus als Buchhalterin||In Damaskus arbeitete sie als Buchhalterin', 'Verb second.'],
        ['t', 'He wrote five applications.', 'Er schrieb fünf Bewerbungen|Er hat fünf Bewerbungen geschrieben', 'schreiben → schrieb.'],
        ['t', 'We went to the interview.', 'Wir gingen zum Vorstellungsgespräch|Wir sind zum Vorstellungsgespräch gegangen', 'gehen → gingen.']],
      trans: [['She applied to three companies.', 'Sie bewarb sich bei drei Firmen|Sie hat sich bei drei Firmen beworben'], ['He worked at an agency for five years.', 'Er arbeitete fünf Jahre bei einer Agentur|Er hat fünf Jahre bei einer Agentur gearbeitet'], ['I got an invitation.', 'Ich bekam eine Einladung|Ich habe eine Einladung bekommen'],
        ['We found the advert on the internet.', 'Wir fanden die Anzeige im Internet|Wir haben die Anzeige im Internet gefunden'], ['She wrote every letter new.', 'Sie schrieb jeden Brief neu|Sie schrieb jedes Anschreiben neu'], ['I didn\'t know that.', 'Das wusste ich nicht|Ich wusste das nicht']] },
    { id: 'ob', short: 'Können Sie mir sagen, ob …?', ecat: 'Word order', title: 'Können Sie mir sagen, ob …? indirect questions', goal: 'Ask politely with indirect questions: ob for yes/no questions, a question word for W-questions – verb at the end.',
      target: 'ob wann wie wo was warum wer welche wie viel',
      wo: [['Direct', 'Kann:v man:s im_Homeoffice:p arbeiten?:ve'], ['Indirect', 'Ich:s möchte:v wissen,:ve ob:q man:s im_Homeoffice:p arbeiten:ve kann.:ve'], 'In an indirect question the conjugated verb goes to the end.'],
      body: `<h3>1 · More polite: wrap the question</h3>
<p>Direct: <i>Wie groß ist das Team?</i> → Indirect: <i>Können Sie mir sagen, wie groß das Team <b>ist</b>?</i></p>
<h3>2 · Yes/no questions → ob</h3>
<p><i>Gibt es Weiterbildungen?</i> → <i>Ich würde gern wissen, <b>ob</b> es Weiterbildungen <b>gibt</b>.</i></p>
<h3>3 · W-questions → keep the question word</h3>
<p><i>Wann beginnt die Arbeit?</i> → <i>Wissen Sie, <b>wann</b> die Arbeit <b>beginnt</b>?</i></p>
<h3>4 · Useful starters</h3>
<table><tr><th>starter</th></tr><tr><td>Können Sie mir sagen, …?</td></tr><tr><td>Ich würde gern wissen, …</td></tr><tr><td>Wissen Sie, …?</td></tr><tr><td>Ich weiß nicht, …</td></tr><tr><td>Darf ich fragen, …?</td></tr></table>
<p>The verb always goes to the end, and there is a comma before ob / the question word.</p>`,
      ex: [
        ['f', 'Können Sie mir sagen, wie groß das Team ___? (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Ich würde gern wissen, ___ man im Homeoffice arbeiten kann.', 'ob', 'Yes/no question → ob.'],
        ['f', 'Wissen Sie, ___ die Arbeit beginnt? (when)', 'wann', 'Keep the question word.'],
        ['f', 'Darf ich fragen, ob es Weiterbildungen ___? (geben)', 'gibt', 'Verb at the end.'],
        ['f', 'Ich weiß nicht, ___ ich die Stelle bekomme. (whether)', 'ob', 'whether = ob.'],
        ['f', 'Können Sie mir sagen, wo das Büro ___? (sein)', 'ist', 'Verb at the end.'],
        ['m', 'Polite form of "Wann bekomme ich eine Antwort?":', 'Können Sie mir sagen, wann ich eine Antwort bekomme?|Können Sie mir sagen, wann bekomme ich eine Antwort?|Können Sie mir sagen, ob wann ich eine Antwort bekomme?', 0, 'Question word + verb last.'],
        ['m', 'Polite form of "Gibt es eine Kantine?":', 'Wissen Sie, ob es eine Kantine gibt?|Wissen Sie, gibt es eine Kantine?|Wissen Sie, dass es eine Kantine gibt?', 0, 'Yes/no → ob.'],
        ['m', 'Ich möchte wissen, … viel ich verdiene.', 'wie|ob|was', 0, 'Wie viel …?'],
        ['o', 'ob|ich|morgen|kommen|kann', 'ob ich morgen kommen kann', 'ob … modal last.'],
        ['o', 'wann|das Gespräch|beginnt', 'wann das Gespräch beginnt', 'Question word, subject … verb.'],
        ['t', 'Can you tell me how big the team is?', 'Können Sie mir sagen, wie groß das Team ist', 'Indirect W-question.']],
      extra: [
        ['f', 'Ich würde gern wissen, ___ ich verdiene. (how much)', 'wie viel', 'Wie viel …?'],
        ['f', 'Wissen Sie, ob der Chef heute ___? (kommen)', 'kommt', 'Verb at the end.'],
        ['f', 'Können Sie mir sagen, ___ ich mich melden soll? (with whom = bei wem)', 'bei wem', 'Keep the question words.'],
        ['f', 'Ich frage mich, ___ ich genug Erfahrung habe. (whether)', 'ob', 'ob.'],
        ['f', 'Darf ich fragen, warum Sie gekündigt ___? (haben)', 'haben', 'Helper verb at the end.'],
        ['f', 'Wissen Sie, welche Unterlagen ich mitbringen ___? (muss)', 'muss', 'Modal verb at the end.'],
        ['m', 'Direct: "Ist die Stelle noch frei?" – Indirect:', 'Ich wollte fragen, ob die Stelle noch frei ist.|Ich wollte fragen, ist die Stelle noch frei.|Ich wollte fragen, dass die Stelle noch frei ist.', 0, 'ob + verb last.'],
        ['m', 'Which is right?', 'Ich weiß nicht, wo er arbeitet.|Ich weiß nicht, wo arbeitet er.|Ich weiß nicht, ob wo er arbeitet.', 0, 'Verb last.'],
        ['m', 'Können Sie mir sagen, wie lange die Probezeit …?', 'dauert|dauern|dauerte er', 0, 'Verb last, agreeing with the subject.'],
        ['o', 'ob|es|eine Kantine|gibt', 'ob es eine Kantine gibt', 'ob … gibt.'],
        ['o', 'wie|ich|zur Firma|komme', 'wie ich zur Firma komme', 'Question word … verb last.'],
        ['t', 'I would like to know whether I can work part time.', 'Ich würde gern wissen, ob ich in Teilzeit arbeiten kann|Ich möchte wissen, ob ich Teilzeit arbeiten kann', 'ob … kann.'],
        ['t', 'Do you know when the interview is?', 'Wissen Sie, wann das Vorstellungsgespräch ist|Wissen Sie, wann das Gespräch ist', 'wann … ist.'],
        ['t', 'May I ask how much I would earn?', 'Darf ich fragen, wie viel ich verdienen würde|Darf ich fragen, wie viel ich verdiene', 'wie viel … verdiene.']],
      trans: [['Can you tell me when the work starts?', 'Können Sie mir sagen, wann die Arbeit beginnt|Können Sie mir sagen, wann die Arbeit anfängt'], ['I would like to know whether there is further training.', 'Ich würde gern wissen, ob es Weiterbildungen gibt|Ich möchte wissen, ob es Weiterbildungen gibt'],
        ['Do you know where the office is?', 'Wissen Sie, wo das Büro ist'], ['I don\'t know whether I will get the job.', 'Ich weiß nicht, ob ich die Stelle bekomme'], ['May I ask how big the team is?', 'Darf ich fragen, wie groß das Team ist'], ['Can you tell me whether I can work from home?', 'Können Sie mir sagen, ob ich im Homeoffice arbeiten kann|Können Sie mir sagen, ob ich von zu Hause arbeiten kann']] },
    { id: 'als', short: 'als', ecat: 'Prepositions & small words', title: 'als: as (a job) and when (once in the past)', goal: 'Use als for your job or role, and als ("when") for one event or period in the past – with the verb at the end.',
      target: 'als wenn',
      wo: [['als + job', 'Ich:s arbeite:v als_Grafikerin.:p'], ['als-clause first', 'Als:q ich:s nach_Leipzig:p kam,:ve habe:v ich:s einen_Kurs:o gemacht.:ve'], 'An als-clause sends its verb to the end; if it comes first, the main verb follows right after the comma.'],
      body: `<h3>1 · als + job or role (no article)</h3>
<p><i>Ich arbeite <b>als</b> Grafikerin. Er hat sich <b>als</b> Koch beworben. <b>Als</b> Mutter habe ich wenig Zeit.</i></p>
<h3>2 · als = when (one time or one period in the past)</h3>
<p><i><b>Als</b> ich nach Leipzig <b>kam</b>, habe ich zuerst einen Deutschkurs gemacht.</i> <i><b>Als</b> ich ein Kind <b>war</b>, wohnte ich in Krakau.</i> The verb goes to the end.</p>
<h3>3 · als or wenn?</h3>
<table><tr><th>als</th><th>wenn</th></tr><tr><td>one time / one period in the past</td><td>repeated (immer wenn), the present or the future</td></tr>
<tr><td>Als ich zum ersten Mal im Büro war, war ich nervös.</td><td>Wenn ich ins Büro komme, trinke ich zuerst einen Kaffee.</td></tr></table>
<h3>4 · als in comparisons</h3>
<p>You already know it: <i>Das Gehalt ist besser <b>als</b> in Portugal.</i></p>`,
      ex: [
        ['f', 'Ich arbeite ___ Grafikerin.', 'als', 'Job → als.'],
        ['f', '___ ich nach Leipzig kam, habe ich einen Kurs gemacht.', 'Als', 'One time in the past → als.'],
        ['f', '___ ich ins Büro komme, trinke ich zuerst einen Kaffee. (every time)', 'Wenn', 'Repeated → wenn.'],
        ['f', 'Als ich ein Kind ___, wohnte ich in Krakau. (sein)', 'war', 'als → verb at the end.'],
        ['f', 'Er hat sich ___ Koch beworben.', 'als', 'Role → als.'],
        ['f', 'Als ich das Gespräch hatte, ___ ich sehr nervös. (sein)', 'war', 'Main verb right after the comma.'],
        ['m', '… ich jung war, wollte ich Ärztin werden.', 'Als|Wenn|Wann', 0, 'One period in the past → als.'],
        ['m', 'Immer … ich Zeit habe, lese ich.', 'wenn|als|wann', 0, 'Repeated → wenn.'],
        ['m', 'She works as a nurse.', 'Sie arbeitet als Krankenschwester.|Sie arbeitet wie Krankenschwester.|Sie arbeitet als eine Krankenschwester.', 0, 'als + job, no article.'],
        ['o', 'als|ich|die Zusage|bekam', 'als ich die Zusage bekam', 'als → verb last.'],
        ['o', 'habe|ich|mich|gefreut|sehr', 'Ich habe mich sehr gefreut', 'Perfekt: helper second.'],
        ['t', 'I work as an accountant.', 'Ich arbeite als Buchhalterin|Ich arbeite als Buchhalter', 'als + job.']],
      extra: [
        ['f', '___ ich gestern nach Hause kam, war niemand da.', 'Als', 'One time in the past.'],
        ['f', 'Ich bewerbe mich ___ Erzieherin.', 'als', 'Role → als.'],
        ['f', '___ es regnet, fahre ich mit dem Bus. (whenever)', 'Wenn', 'Repeated → wenn.'],
        ['f', 'Als wir in Polen ___, hatten wir einen Hund. (wohnen)', 'wohnten', 'als → verb at the end.'],
        ['f', 'Als ich die Stelle bekam, ___ ich meine Mutter an. (anrufen, Präteritum)', 'rief', 'Main verb right after the comma.'],
        ['f', '___ Chefin muss sie viele Entscheidungen treffen.', 'Als', 'Role → als.'],
        ['m', '… du morgen kommst, bring bitte den Vertrag mit.', 'Wenn|Als|Wann', 0, 'Future → wenn.'],
        ['m', '… ich 2023 nach Deutschland kam, sprach ich kein Deutsch.', 'Als|Wenn|Ob', 0, 'One time in the past → als.'],
        ['m', 'Er arbeitet … Fahrer.', 'als|wie|wenn', 0, 'Job → als.'],
        ['o', 'als|sie|in Krakau|studierte', 'als sie in Krakau studierte', 'als → verb last.'],
        ['o', 'wenn|ich|müde|bin', 'wenn ich müde bin', 'wenn → verb last.'],
        ['t', 'When I was a child, I lived in Porto.', 'Als ich ein Kind war, wohnte ich in Porto|Als ich ein Kind war, habe ich in Porto gewohnt', 'als … war.'],
        ['t', 'He applied as a driver.', 'Er hat sich als Fahrer beworben|Er bewarb sich als Fahrer', 'als + job.'],
        ['t', 'When I get home, I cook. (every day)', 'Wenn ich nach Hause komme, koche ich', 'Repeated → wenn.']],
      trans: [['I work as a graphic designer.', 'Ich arbeite als Grafikerin|Ich arbeite als Grafiker'], ['When I came to Leipzig, I did a German course.', 'Als ich nach Leipzig kam, habe ich einen Deutschkurs gemacht|Als ich nach Leipzig kam, machte ich einen Deutschkurs'],
        ['When I was a child, I wanted to be a doctor.', 'Als ich ein Kind war, wollte ich Arzt werden|Als ich ein Kind war, wollte ich Ärztin werden'], ['Whenever I have time, I read.', 'Wenn ich Zeit habe, lese ich|Immer wenn ich Zeit habe, lese ich'], ['She applied as a nurse.', 'Sie hat sich als Krankenschwester beworben|Sie bewarb sich als Krankenschwester|Sie hat sich als Pflegekraft beworben'], ['When I got the offer, I was very happy.', 'Als ich die Zusage bekam, war ich sehr glücklich|Als ich die Zusage bekommen habe, war ich sehr glücklich']] }
  ],
  roleplay: { title: 'A job interview', role: 'You are Herr Vogel, head of a small company in Leipzig, interviewing the learner for a job they choose. Ask them to introduce themselves, about their training and work experience (where, how long, what exactly), why they want this job, their strengths and weaknesses, any gaps in their CV, and when they could start. At the end ask "Haben Sie noch Fragen an uns?" and answer their questions. Use Sie.', start: 'Guten Tag! Schön, dass Sie da sind. Bitte erzählen Sie uns zuerst etwas über sich.' },
  writing: { title: 'A cover letter', prompt: 'Sie haben eine Stellenanzeige gelesen (zum Beispiel: „Kita Sonnenschein sucht Erzieher/in in Teilzeit"). Schreiben Sie ein kurzes Anschreiben (80–100 Wörter): Warum interessieren Sie sich für die Stelle? Was haben Sie früher gemacht? Was können Sie gut? Ab wann können Sie anfangen?',
    model: 'Sehr geehrte Frau Hoffmann,\nmit großem Interesse habe ich Ihre Anzeige gelesen. Ich bewerbe mich um die Stelle als Erzieherin in Teilzeit.\nIn der Türkei habe ich sechs Jahre als Erzieherin in einem Kindergarten gearbeitet. Als ich nach Leipzig kam, habe ich einen Deutschkurs gemacht und ein Praktikum in einer Kita absolviert. Ich bin geduldig, kreativ und arbeite gern im Team. Meine Anerkennung als Erzieherin habe ich im März bekommen.\nIch kann ab dem 1. September anfangen. Über eine Einladung zum Vorstellungsgespräch freue ich mich sehr.\nMit freundlichen Grüßen\nAylin Demir',
    rubric: [['I named the job and where I saw it.', 'I described my experience (where, how long).', 'I named two or three strengths.', 'I said when I can start and asked for an interview.', 'Formal letter, at least one als-sentence.'], 'Add one sentence about your German level.'] },
  transfer: { title: 'Calling about a job offer', who: 'Frau Hoffmann, head of a day-care centre',
    sit: 'You applied for a job at a day-care centre (Kita). The head calls you back to arrange an interview.',
    goals: ['Thank her and confirm your interest', 'Answer questions about your experience', 'Agree on a date and ask indirect questions about the job'],
    open: 'Guten Tag, hier ist Hoffmann von der Kita Sonnenschein. Sie haben sich bei uns beworben?',
    twist: 'Am Donnerstag geht es leider doch nicht. Könnten Sie stattdessen schon morgen um acht kommen?',
    m1: 'Guten Tag, Frau Hoffmann! Ja, genau. Vielen Dank für Ihren Anruf. Ich interessiere mich sehr für die Stelle.',
    m2: 'Morgen um acht? Das geht, ich verschiebe meinen Deutschkurs. Können Sie mir sagen, wie lange das Gespräch dauert?',
    conv: [[0, 'Guten Tag, hier ist Hoffmann von der Kita Sonnenschein. Sie haben sich bei uns beworben?', 'Hello, this is Hoffmann from Kita Sonnenschein. You applied to us?'],
      [1, 'Guten Tag, Frau Hoffmann! Ja, genau. Vielen Dank für Ihren Anruf.', 'Hello, Ms Hoffmann! Yes, exactly. Thank you very much for calling.'],
      [0, 'Ihre Bewerbung hat uns gefallen. Sie haben schon als Erzieherin gearbeitet?', 'We liked your application. You\'ve already worked as a childcare worker?'],
      [1, 'Ja, sechs Jahre in einem Kindergarten in Izmir.', 'Yes, six years in a kindergarten in Izmir.'],
      [0, 'Und seit wann sind Sie in Deutschland?', 'And since when have you been in Germany?'],
      [1, 'Seit zwei Jahren. Als ich nach Leipzig kam, habe ich zuerst Deutsch gelernt.', 'For two years. When I came to Leipzig, I first learned German.'],
      [0, 'Möchten Sie zu einem Gespräch kommen? Vielleicht am Donnerstag um zehn?', 'Would you like to come for an interview? Maybe on Thursday at ten?'],
      [1, 'Ja, sehr gern. Donnerstag um zehn passt gut.', 'Yes, I\'d love to. Thursday at ten suits me well.'],
      [0, 'Oh, Moment … Am Donnerstag geht es leider doch nicht. Könnten Sie schon morgen um acht kommen?', 'Oh, one moment … unfortunately Thursday doesn\'t work after all. Could you come tomorrow at eight?'],
      [1, 'Morgen um acht? Ja, das geht.', 'Tomorrow at eight? Yes, that\'s possible.'],
      [0, 'Prima. Bringen Sie bitte Ihre Zeugnisse mit.', 'Great. Please bring your references.'],
      [1, 'Natürlich. Können Sie mir sagen, wie lange das Gespräch dauert?', 'Of course. Can you tell me how long the interview will take?'],
      [0, 'Etwa eine Stunde. Wir zeigen Ihnen auch die Kita.', 'About an hour. We\'ll also show you the day-care centre.'],
      [1, 'Und ich würde gern wissen, ob ich auch mit den Kindern sprechen kann.', 'And I\'d like to know whether I can also talk to the children.'],
      [0, 'Gern, die Kinder freuen sich bestimmt. Bis morgen!', 'Sure, the children will certainly be pleased. See you tomorrow!']] },
  talk: {
    quick: [
      ['Was haben Sie gelernt oder studiert?', 'What did you train in or study?', 'Ich habe eine Ausbildung als Elektriker gemacht. Danach habe ich acht Jahre in einer Firma gearbeitet.'],
      ['Was sind Ihre Stärken?', 'What are your strengths?', 'Ich bin zuverlässig und pünktlich, und ich arbeite gern im Team.'],
      ['Was möchten Sie in einem Vorstellungsgespräch fragen?', 'What would you like to ask in a job interview?', 'Ich würde gern wissen, wie groß das Team ist und ob es Weiterbildungen gibt.']],
    twist: { say: 'Eine letzte Frage: Wie hoch ist Ihre Gehaltsvorstellung?', en: 'One last question: what are your salary expectations?', opts: [
      ['Ich habe mich informiert. Für die Stelle sind etwa 3200 Euro brutto üblich, das wäre auch meine Vorstellung.', true, 'You give a realistic figure and explain it.'],
      ['Darf ich zuerst fragen, welches Gehalt für die Stelle geplant ist?', true, 'You politely ask back.'],
      ['Ich bin kreativ und zuverlässig.', false, 'That doesn\'t answer the question about salary.']] },
    talk: { who: 'Herr Vogel in a job interview', start: 'a', nodes: {
      a: ['Erzählen Sie uns etwas über sich.', 'Tell us something about yourself.', 'Ich bin Grafikerin und habe fünf Jahre bei einer Agentur gearbeitet.',
        [[['bin', 'arbeite', 'gearbeitet', 'als', 'studiert', 'ausbildung'], 'Interessant. Warum haben Sie sich bei uns beworben?', 'Interesting. Why did you apply to us?', 'b']], 0],
      b: ['Warum möchten Sie bei uns arbeiten?', 'Why do you want to work for us?', 'Ich finde Ihre Projekte spannend.',
        [[['spannend', 'interessant', 'team', 'projekte', 'firma', 'gefällt'], 'Das freut mich. Was sind Ihre Stärken?', 'I\'m glad. What are your strengths?', 'c'],
         [['geld', 'gehalt', 'nah', 'weg', 'wohne'], 'Verstehe. Und was sind Ihre Stärken?', 'I see. And what are your strengths?', 'c']], 0],
      c: ['Was sind Ihre Stärken?', 'What are your strengths?', 'Ich bin zuverlässig und kreativ.',
        [[['zuverlässig', 'kreativ', 'pünktlich', 'team', 'ruhig', 'freundlich', 'fleißig'], 'Gut. Ab wann könnten Sie anfangen?', 'Good. When could you start?', 'd']], 0],
      d: ['Ab wann könnten Sie anfangen?', 'When could you start?', 'Ab dem ersten Juni.',
        [[['ab', 'sofort', 'monat', 'juni', 'juli', 'ersten', 'nächsten'], 'Prima. Haben Sie noch Fragen an uns?', 'Great. Do you have any questions for us?', 'e']], 0],
      e: ['Haben Sie noch Fragen?', 'Do you have any questions?', 'Ja, ich würde gern wissen, wie groß das Team ist.',
        [[['ob', 'wie', 'wann', 'wissen', 'fragen', 'team', 'homeoffice'], 'Gute Frage! Das Team hat sechs Personen, und Sie können zwei Tage im Homeoffice arbeiten.', 'Good question! The team has six people, and you can work from home two days a week.', 'z'],
         [['nein', 'keine'], 'Gut, dann melden wir uns bei Ihnen.', 'Good, then we\'ll be in touch.', 'z']], 0],
      z: ['Vielen Dank für das Gespräch!', 'Thank you very much for the interview!'] } },
    chunks: [['Ich habe … Jahre als … gearbeitet.', 'I worked as … for … years.', 'talking about experience'], ['Ich interessiere mich für die Stelle, weil …', 'I\'m interested in the job because …', 'motivation'], ['Meine Stärken sind …', 'My strengths are …', 'presenting yourself'], ['Können Sie mir sagen, …?', 'Can you tell me …?', 'asking politely'], ['Ich würde gern wissen, ob …', 'I\'d like to know whether …', 'asking politely'], ['Wann kann ich mit einer Antwort rechnen?', 'When can I expect an answer?', 'ending the interview']]
  },
  task: ['write', 'I can write a short application e-mail.', 'You see an advert: "Supermarkt sucht Mitarbeiter/in für die Kasse, 25 Std./Woche." Write a short application e-mail.', ['Say which job you apply for and where you saw the advert', 'Describe your experience and strengths', 'Say when you can work and ask an indirect question about the job'], 'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige im Supermarkt gelesen und bewerbe mich als Kassiererin. In Syrien habe ich drei Jahre in einem Geschäft gearbeitet. Ich bin freundlich, zuverlässig und kann gut rechnen. Ich kann vormittags und am Samstag arbeiten. Ich würde gern wissen, ob man auch nur vier Tage pro Woche arbeiten kann.\nMit freundlichen Grüßen\nAmira Haddad'],
  gloss: { vogel: '(name)', straßenbahn: 'tram', krakau: 'Krakow', grafikerin: 'graphic designer (f)', grafikdesign: 'graphic design', plakate: 'posters', webseiten: 'websites', projekte: 'projects', kultur: 'culture', umwelt: 'environment', intensivkurs: 'intensive course', programme: 'programs', gängigen: 'common', grafikprogrammen: 'graphics programs', neues: 'new things', kreativ: 'creative', perfektionistisch: 'perfectionist', prioritäten: 'priorities', setzen: 'set', personen: 'people', 'ende nächster woche': 'the end of next week' },
  dictation: [['Ich habe fünf Jahre bei einer Werbeagentur gearbeitet.', 'I worked at an advertising agency for five years.'], ['Können Sie mir sagen, wie groß das Team ist?', 'Can you tell me how big the team is?'], ['Als ich nach Leipzig kam, habe ich einen Kurs gemacht.', 'When I came to Leipzig, I did a course.'], ['Sie bewarb sich bei drei Firmen.', 'She applied to three companies.']]
});

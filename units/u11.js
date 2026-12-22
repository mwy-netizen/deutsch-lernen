/* Unit 11 · Behörden und Formulare (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u11', level: 'A1', title: 'Behörden und Formulare', en: 'Offices and forms', boss: '📋',
  goal: 'Deal with an office: make an appointment, bring the right documents, fill in a form and give reasons with weil.',
  culture: "German offices (Ämter, Behörden) work by appointment (Termin), often booked online. Bring originals and copies of everything: passport, rental contract, employment contract, payslips (Gehaltsabrechnungen), a biometric photo. Letters from offices are formal and often have a deadline (Frist) – never ignore them. If you don't agree with a decision you can object in writing (Widerspruch), usually within one month. Every household pays the broadcasting fee (Rundfunkbeitrag) – the letter is real, not a scam. Migration advice centres (Migrationsberatung) help free of charge.",
  dialogue: { id: 'behoerde', title: 'At the immigration office', who: ['Frau Lehmann', 'Daniel'], lines: [
    [0, 'Guten Morgen. Ihre Wartenummer, bitte?'],
    [1, 'Guten Morgen. Ich habe die Nummer 47. Ich habe um neun Uhr einen Termin.'],
    [0, 'Richtig. Worum geht es?'],
    [1, 'Mein Aufenthaltstitel läuft im März ab. Ich möchte ihn verlängern.'],
    [0, 'Haben Sie den Antrag schon ausgefüllt?'],
    [1, 'Ja, hier ist das Formular. Aber eine Frage habe ich nicht verstanden.'],
    [0, 'Zeigen Sie mal. Ah, hier müssen Sie Ihren Arbeitgeber eintragen.'],
    [1, 'Ach so. Ich habe das leer gelassen, weil ich die Adresse nicht wusste.'],
    [0, 'Kein Problem, das können Sie jetzt ergänzen. Haben Sie auch ein biometrisches Foto dabei?'],
    [1, 'Ja, hier. Und hier sind mein Pass, mein Arbeitsvertrag und meine Gehaltsabrechnungen.'],
    [0, 'Sehr gut. Ich sehe, dass Sie seit zwei Jahren im Krankenhaus arbeiten.'],
    [1, 'Ja, genau. Wie lange dauert es, bis ich den neuen Titel bekomme?'],
    [0, 'Etwa sechs bis acht Wochen. Sie bekommen eine Fiktionsbescheinigung, weil Ihr alter Titel bald abläuft.'],
    [1, 'Was ist eine Fiktionsbescheinigung?'],
    [0, 'Das ist ein Papier. Es zeigt, dass Sie bis zur Entscheidung in Deutschland bleiben und arbeiten dürfen.'],
    [1, 'Gut. Und was kostet das?'],
    [0, 'Die Gebühr beträgt 93 Euro. Sie können hier mit Karte zahlen.'],
    [1, 'Vielen Dank. Sie haben mir sehr geholfen.']],
    qs: [["Why is Daniel at the office?", "To extend his residence permit|To register his address|To get a new passport", 0], ["Why did he leave a question empty?", "He didn't know his employer's address|He didn't understand German|He forgot", 0],
      ["How long will it take?", "Six to eight weeks|Two days|Six months", 0], ["What does the Fiktionsbescheinigung show?", "That he may stay and work until the decision|That he has paid|That his passport is valid", 0]] },
  text: { id: 'aemter', title: 'Ämter und Briefe', text: `In Deutschland gibt es viele Ämter. Beim Bürgeramt meldet man seine Adresse an. Die Ausländerbehörde ist für den Aufenthaltstitel zuständig. Das Finanzamt kümmert sich um die Steuern, und bei der Familienkasse beantragt man das Kindergeld.
Für fast alles braucht man einen Termin. Viele Ämter vergeben Termine online, weil es sonst lange Wartezeiten gibt. Wichtig ist, dass man alle Unterlagen mitbringt: den Pass, den Mietvertrag, den Arbeitsvertrag und oft auch ein biometrisches Foto. Am besten macht man vorher Kopien.
Die Ämter schreiben viele Briefe. Die Sprache in diesen Briefen ist oft kompliziert. Lesen Sie den Brief trotzdem genau, denn oft gibt es eine Frist. Das bedeutet, dass Sie bis zu einem bestimmten Datum antworten oder etwas schicken müssen. Sind Sie mit einer Entscheidung nicht einverstanden? Dann können Sie Widerspruch einlegen, meistens innerhalb von einem Monat.
Sie verstehen einen Brief nicht? Das ist normal! Die Migrationsberatung hilft kostenlos. Auch Freunde oder Kollegen helfen oft gern. Und keine Angst: Ein Brief vom Amt ist meistens keine schlechte Nachricht.`,
    easy: `In Deutschland gibt es viele Ämter. Beim Bürgeramt meldet man seine Adresse an. Die Ausländerbehörde ist für den Aufenthaltstitel zuständig.
Für fast alles braucht man einen Termin. Wichtig ist, dass man alle Unterlagen mitbringt: den Pass, den Mietvertrag und oft ein Foto.
Die Ämter schreiben viele Briefe. Lesen Sie den Brief genau, denn oft gibt es eine Frist. Das bedeutet: Sie müssen bis zu einem Datum antworten.
Sie verstehen einen Brief nicht? Die Migrationsberatung hilft kostenlos. Keine Angst: Ein Brief vom Amt ist meistens keine schlechte Nachricht.`,
    gloss: 'ämter:offices (das Amt);meldet … an:registers (anmelden);ausländerbehörde:immigration office;aufenthaltstitel:residence permit;finanzamt:tax office;kümmert sich um:takes care of;steuern:taxes;familienkasse:family benefits office;beantragt:applies for;kindergeld:child benefit;vergeben:give out;sonst:otherwise;wartezeiten:waiting times;kopien:copies;sprache:language;kompliziert:complicated;genau:carefully;bedeutet:means;bestimmten:certain;datum:date;antworten:answer;einverstanden:in agreement;widerspruch einlegen:object formally;innerhalb von:within;monat:month;normal:normal;migrationsberatung:migration advice centre;kostenlos:free of charge;angst:fear;schlechte:bad;nachricht:news',
    qs: [["What is the Finanzamt responsible for?", "Taxes|Residence permits|Child benefit", 0], ["Why do many offices give appointments online?", "Otherwise there are long waiting times|It is cheaper|The law says so", 0],
      ["What is a Frist?", "A date by which you must answer|A free appointment|A copy of a document", 0], ["Who helps you free of charge with letters?", "The migration advice centre|The Finanzamt|The bank", 0]] },
  words: `die Wartenummer|(queue) number|Ihre [Wartenummer], bitte?|Your number, please?
Worum geht es?|What is it about?|Richtig. [Worum geht es]?|Right. What is it about?
der Aufenthaltstitel|residence permit|Mein [Aufenthaltstitel] läuft im März ab.|My residence permit expires in March.
ablaufen|to expire|Mein Aufenthaltstitel [läuft] im März [ab].|My residence permit expires in March.
verlängern|to extend|Ich möchte ihn [verlängern].|I'd like to extend it.
der Antrag|application (form)|Haben Sie den [Antrag] schon ausgefüllt?|Have you already filled in the application?
ausfüllen|to fill in|Haben Sie den Antrag schon [ausgefüllt]?|Have you already filled in the application?
das Formular|form|Ja, hier ist das [Formular].|Yes, here is the form.
verstehen|to understand|Aber eine Frage habe ich nicht [verstanden].|But I didn't understand one question.
eintragen|to enter (on a form)|Ah, hier müssen Sie Ihren Arbeitgeber [eintragen].|Ah, here you have to enter your employer.
leer|empty, blank|Ich habe das [leer] gelassen, weil ich die Adresse nicht wusste.|I left it blank because I didn't know the address.
weil|because|Ich habe das leer gelassen, [weil] ich die Adresse nicht wusste.|I left it blank because I didn't know the address.
ergänzen|to add, complete|Kein Problem, das können Sie jetzt [ergänzen].|No problem, you can add it now.
das Foto|photo|Haben Sie auch ein biometrisches [Foto] dabei?|Have you also got a biometric photo with you?
die Gehaltsabrechnung|payslip|Und hier sind mein Pass, mein Arbeitsvertrag und meine [Gehaltsabrechnungen].|And here are my passport, my employment contract and my payslips.
dass|that|Ich sehe, [dass] Sie seit zwei Jahren im Krankenhaus arbeiten.|I see that you have been working at the hospital for two years.
etwa|about, approximately|[Etwa] sechs bis acht Wochen.|About six to eight weeks.
bald|soon|Sie bekommen eine Fiktionsbescheinigung, weil Ihr alter Titel [bald] abläuft.|You'll get a provisional certificate because your old permit expires soon.
die Entscheidung|decision|Es zeigt, dass Sie bis zur [Entscheidung] in Deutschland bleiben und arbeiten dürfen.|It shows that you may stay and work in Germany until the decision.
die Gebühr|fee|Die [Gebühr] beträgt 93 Euro.|The fee is 93 euros.
das Amt|(public) office|In Deutschland gibt es viele [Ämter].|In Germany there are many offices.
zuständig|responsible (for)|Die Ausländerbehörde ist für den Aufenthaltstitel [zuständig].|The immigration office is responsible for the residence permit.
sich kümmern um|to take care of|Das Finanzamt [kümmert sich um] die Steuern, und bei der Familienkasse beantragt man das Kindergeld.|The tax office takes care of taxes, and you apply for child benefit at the family benefits office.
beantragen|to apply for|Das Finanzamt kümmert sich um die Steuern, und bei der Familienkasse [beantragt] man das Kindergeld.|The tax office takes care of taxes, and you apply for child benefit at the family benefits office.
die Unterlagen|documents|Wichtig ist, dass man alle [Unterlagen] mitbringt: den Pass, den Mietvertrag, den Arbeitsvertrag und oft auch ein biometrisches Foto.|It's important that you bring all the documents: your passport, rental contract, employment contract and often a biometric photo too.
der Mietvertrag|rental contract|Wichtig ist, dass man alle Unterlagen mitbringt: den Pass, den [Mietvertrag], den Arbeitsvertrag und oft auch ein biometrisches Foto.|It's important that you bring all the documents: your passport, rental contract, employment contract and often a biometric photo too.
die Kopie|copy|Am besten macht man vorher [Kopien].|It's best to make copies beforehand.
der Brief|letter|Die Ämter schreiben viele [Briefe].|The offices write a lot of letters.
die Frist|deadline|Lesen Sie den Brief trotzdem genau, denn oft gibt es eine [Frist].|Read the letter carefully anyway, because there is often a deadline.
antworten|to answer, reply|Das bedeutet, dass Sie bis zu einem bestimmten Datum [antworten] oder etwas schicken müssen.|That means that you have to reply or send something by a certain date.
der Widerspruch|(formal) objection|Dann können Sie [Widerspruch] einlegen, meistens innerhalb von einem Monat.|Then you can lodge an objection, usually within one month.
kostenlos|free (of charge)|Die Migrationsberatung hilft [kostenlos].|The migration advice centre helps free of charge.
die Nachricht|news; message|Und keine Angst: Ein Brief vom Amt ist meistens keine schlechte [Nachricht].|And don't worry: a letter from an office is usually not bad news.`,
  grammar: [
    { id: 'weildass', short: 'weil and dass', ecat: 'Word order', title: 'weil and dass: the verb goes to the end', goal: 'Give reasons with weil and report facts with dass – with the verb at the end.',
      target: 'weil dass denn wusste',
      wo: [['Main clause', 'Ich:s habe:v das_leer:o gelassen.:ve'], ['weil-clause', 'weil:q ich:s die_Adresse:o nicht:n wusste.:ve'], ['dass-clause', 'Ich:s sehe,:v dass:q Sie:s im_Krankenhaus:p arbeiten.:ve'], 'After weil and dass the conjugated verb jumps to the very end.'],
      body: `<h3>1 · weil = because (verb at the end)</h3>
<p><i>Ich komme nicht. Ich bin krank.</i> → <i>Ich komme nicht, <b>weil</b> ich krank <b>bin</b>.</i></p>
<h3>2 · dass = that (verb at the end)</h3>
<p><i>Ich sehe, <b>dass</b> Sie seit zwei Jahren hier <b>arbeiten</b>.</i> Typical: <i>Ich glaube, dass … / Ich weiß, dass … / Es ist wichtig, dass …</i></p>
<h3>3 · Always a comma</h3>
<p>Before weil and dass there is always a comma.</p>
<h3>4 · With two verbs</h3>
<p>The conjugated verb is last: <i>…, weil ich Deutsch lernen <b>muss</b>. …, dass ich den Antrag ausgefüllt <b>habe</b>.</i> Separable verbs stay together: <i>…, weil mein Titel <b>abläuft</b>.</i></p>
<h3>5 · denn = because (normal word order)</h3>
<p><i>Ich komme nicht, <b>denn</b> ich <b>bin</b> krank.</i> – denn doesn't change the order. weil is more common in speaking.</p>`,
      ex: [
        ['f', 'Ich komme nicht, weil ich krank ___. (sein)', 'bin', 'weil → verb at the end.'],
        ['f', 'Ich sehe, ___ Sie hier arbeiten.', 'dass', 'that = dass.'],
        ['f', 'Er ist zu Hause, ___ er Fieber hat.', 'weil', 'because = weil.'],
        ['f', 'Ich weiß, dass der Termin um neun ___. (sein)', 'ist', 'dass → verb at the end.'],
        ['f', 'Ich brauche einen Termin, weil mein Titel bald ___. (ablaufen)', 'abläuft', 'Separable verb stays together at the end.'],
        ['f', 'Es ist wichtig, dass man alle Unterlagen ___. (mitbringen)', 'mitbringt', 'Together at the end.'],
        ['f', 'Ich lerne Deutsch, weil ich hier arbeiten ___. (wollen)', 'will', 'Modal at the very end.'],
        ['m', 'Which is right?', 'Ich bleibe zu Hause, weil ich krank bin.|Ich bleibe zu Hause, weil ich bin krank.|Ich bleibe zu Hause weil bin ich krank.', 0, 'weil → verb last, with a comma.'],
        ['m', 'Ich glaube, … der Brief wichtig ist.', 'dass|weil|denn', 0, 'Ich glaube, dass …'],
        ['m', 'Which is right?', 'Ich komme nicht, denn ich bin krank.|Ich komme nicht, denn ich krank bin.|Ich komme nicht denn bin ich krank.', 0, 'denn: normal order.'],
        ['o', 'weil|ich|die Adresse|nicht|wusste', 'weil ich die Adresse nicht wusste', 'weil … verb last.'],
        ['t', 'I am late because the bus didn\'t come.', 'Ich komme zu spät, weil der Bus nicht gekommen ist|Ich bin zu spät, weil der Bus nicht gekommen ist|Ich komme zu spät, weil der Bus nicht kam', 'weil … ist (last).']],
      extra: [
        ['f', 'Ich rufe an, weil ich einen Termin ___. (brauchen)', 'brauche', 'Verb at the end.'],
        ['f', 'Wir wissen, dass die Frist morgen ___. (enden)', 'endet', 'Verb at the end.'],
        ['f', 'Sie ist müde, weil sie lange gearbeitet ___. (haben)', 'hat', 'Helper verb last.'],
        ['f', 'Ich hoffe, ___ alles klappt.', 'dass', 'Ich hoffe, dass …'],
        ['f', 'Er kann nicht kommen, ___ er arbeiten muss.', 'weil', 'because + verb last.'],
        ['f', 'Ich habe gehört, dass das Amt heute geschlossen ___. (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Ich bringe Kopien mit, weil das Amt sie ___. (brauchen)', 'braucht', 'Verb at the end.'],
        ['m', 'Warum lernst du Deutsch? – …', 'Weil ich in Deutschland arbeite.|Weil ich arbeite in Deutschland.|Weil arbeite ich in Deutschland.', 0, 'weil … verb last.'],
        ['m', 'Es ist wichtig, dass Sie …', 'pünktlich sind.|sind pünktlich.|pünktlich seid.', 0, 'dass … verb last; Sie sind.'],
        ['m', 'Ich weiß nicht, … er heute kommt. (if / whether)', 'ob|dass|weil', 0, 'whether = ob (also verb last).'],
        ['o', 'dass|ich|den Antrag|ausgefüllt|habe', 'dass ich den Antrag ausgefüllt habe', 'Participle, then the helper last.'],
        ['o', 'weil|mein Titel|bald|abläuft', 'weil mein Titel bald abläuft', 'Separable verb together at the end.'],
        ['t', 'I think that the letter is important.', 'Ich glaube, dass der Brief wichtig ist|Ich denke, dass der Brief wichtig ist', 'dass … ist.'],
        ['t', 'I need a photo because the form needs one.', 'Ich brauche ein Foto, weil das Formular eins braucht|Ich brauche ein Foto, weil man für das Formular eins braucht', 'weil … braucht.']],
      trans: [['I am staying at home because I am ill.', 'Ich bleibe zu Hause, weil ich krank bin'], ['I know that the appointment is at nine.', 'Ich weiß, dass der Termin um neun ist|Ich weiß, dass der Termin um neun Uhr ist'],
        ['I am calling because I need an appointment.', 'Ich rufe an, weil ich einen Termin brauche'], ['It is important that you bring the documents. (formal)', 'Es ist wichtig, dass Sie die Unterlagen mitbringen'], ['I left it empty because I didn\'t know the address.', 'Ich habe es leer gelassen, weil ich die Adresse nicht wusste|Ich habe das leer gelassen, weil ich die Adresse nicht wusste'], ['I hope that everything works out.', 'Ich hoffe, dass alles klappt']] },
    { id: 'wfragen2', short: 'More questions', ecat: 'Word order', title: 'Wie lange? Was für …? Worum? more question words', goal: 'Ask exactly what you need: wie lange, wie oft, was für ein, welche, worum, wofür.',
      target: 'wie lange oft was für welche welchen worum wofür womit wo',
      body: `<h3>1 · Question phrases</h3>
<table><tr><th>question</th><th>meaning</th><th>example</th></tr>
<tr><td>Wie lange?</td><td>how long</td><td>Wie lange dauert das?</td></tr>
<tr><td>Wie oft?</td><td>how often</td><td>Wie oft muss ich kommen?</td></tr>
<tr><td>Wie viel / wie viele?</td><td>how much / many</td><td>Wie viele Fotos brauche ich?</td></tr>
<tr><td>Was für ein …?</td><td>what kind of</td><td>Was für ein Formular ist das?</td></tr>
<tr><td>Welche …?</td><td>which</td><td>Welche Unterlagen brauche ich?</td></tr>
<tr><td>Bis wann?</td><td>by when</td><td>Bis wann muss ich antworten?</td></tr></table>
<h3>2 · wo(r) + preposition</h3>
<p>For things, German joins wo- and the preposition: <i><b>Worum</b> geht es?</i> (um), <i><b>Wofür</b> brauche ich das?</i> (für), <i><b>Womit</b> kann ich zahlen?</i> (mit). Before a vowel: wo<b>r</b>-: worauf, worum.</p>
<h3>3 · Word order</h3>
<p>Question word(s) first, verb second: <i>Wie lange <b>dauert</b> es?</i> With two verbs, the second goes to the end: <i>Bis wann <b>muss</b> ich den Antrag <b>abgeben</b>?</i></p>`,
      ex: [
        ['f', 'Wie ___ dauert es? – Sechs Wochen.', 'lange', 'how long = wie lange.'],
        ['f', '___ geht es? – Um meinen Aufenthaltstitel.', 'Worum', 'um → worum.'],
        ['f', 'Wie ___ Fotos brauche ich? – Zwei.', 'viele', 'how many = wie viele.'],
        ['f', '___ Unterlagen brauche ich?', 'Welche', 'which = welche.'],
        ['f', 'Bis ___ muss ich antworten? – Bis zum 15. Mai.', 'wann', 'by when = bis wann.'],
        ['f', '___ kann ich zahlen? – Mit Karte.', 'Womit', 'mit → womit.'],
        ['m', 'Wie oft …', 'muss ich kommen?|ich muss kommen?|kommen muss ich?', 0, 'Verb second.'],
        ['m', 'Was für ein Formular ist das? – …', 'Ein Antrag auf Kindergeld.|Das blaue.|Zwei Seiten.', 0, 'what kind of → describe the kind.'],
        ['m', 'Wofür brauche ich das Foto?', 'Für den Ausweis.|Mit dem Ausweis.|Um den Ausweis.', 0, 'wofür → für.'],
        ['o', 'wie lange|dauert|es', 'Wie lange dauert es', 'Question word, verb, subject.'],
        ['o', 'bis wann|muss|ich|den Antrag|abgeben', 'Bis wann muss ich den Antrag abgeben', 'Modal second, infinitive last.'],
        ['t', 'How long does it take?', 'Wie lange dauert es|Wie lange dauert das', 'Wie lange …?']],
      extra: [
        ['f', 'Wie ___ kostet die Gebühr?', 'viel', 'how much = wie viel.'],
        ['f', '___ brauchen Sie die Kopie? – Für Ihre Akte.', 'Wofür', 'für → wofür.'],
        ['f', 'Was ___ ein Brief ist das? – Ein Brief vom Finanzamt.', 'für', 'Was für ein …?'],
        ['f', 'Wie ___ muss ich das Formular unterschreiben? – Zweimal.', 'oft', 'how often.'],
        ['f', '___ Zimmer muss ich gehen? – In Zimmer 104.', 'In welches', 'in + welches (accusative).'],
        ['f', '___ warten Sie? – Auf meinen Termin.', 'Worauf', 'auf → worauf.'],
        ['m', 'Wie lange …', 'ist das Amt geöffnet?|das Amt ist geöffnet?|geöffnet das Amt ist?', 0, 'Verb second.'],
        ['m', 'Worum geht es in dem Brief?', 'Um die Steuern.|Für die Steuern.|Mit den Steuern.', 0, 'worum → um.'],
        ['m', 'Welche Nummer haben Sie?', 'Die 47.|Wie 47.|Was 47.', 0, 'welche → die …'],
        ['o', 'was für|ein Termin|das|ist', 'Was für ein Termin ist das', 'Was für ein …?'],
        ['o', 'wie viele|brauche|Kopien|ich', 'Wie viele Kopien brauche ich', 'Wie viele + noun + verb.'],
        ['t', 'Which documents do I need?', 'Welche Unterlagen brauche ich', 'Welche …?'],
        ['t', 'What is it about?', 'Worum geht es', 'Worum geht es?'],
        ['t', 'By when do I have to answer?', 'Bis wann muss ich antworten', 'Bis wann …?']],
      trans: [['How long does it take?', 'Wie lange dauert es|Wie lange dauert das'], ['Which documents do I need?', 'Welche Unterlagen brauche ich'], ['What is it about?', 'Worum geht es'],
        ['By when must I send the form?', 'Bis wann muss ich das Formular schicken'], ['How much is the fee?', 'Wie hoch ist die Gebühr|Wie viel kostet die Gebühr|Was kostet die Gebühr'], ['What kind of letter is that?', 'Was für ein Brief ist das']] },
    { id: 'sieform', short: 'Formal German', ecat: 'Pronouns', title: 'Sie, Ihr, Ihnen: formal German and formal letters', goal: 'Use Sie, Ihr and Ihnen correctly and write a short formal e-mail.',
      target: 'sie ihr ihre ihren ihnen sehr geehrte geehrter freundlichen grüßen',
      body: `<h3>1 · Sie forms – always with a capital letter</h3>
<table class="conj"><tr><th></th><th>formal</th><th>informal</th></tr>
<tr><td>you (subject)</td><td>Sie</td><td>du</td></tr><tr><td>you (object)</td><td>Sie</td><td>dich</td></tr>
<tr><td>(to) you</td><td>Ihnen</td><td>dir</td></tr><tr><td>your</td><td>Ihr, Ihre, Ihren</td><td>dein, deine</td></tr></table>
<p><i>Können <b>Sie</b> mir helfen? Ich danke <b>Ihnen</b>. Ist das <b>Ihr</b> Pass?</i></p>
<h3>2 · Imperative with Sie</h3>
<p>Verb first, then Sie: <i>Füllen <b>Sie</b> bitte das Formular aus. Bringen <b>Sie</b> Ihren Pass mit.</i></p>
<h3>3 · A formal e-mail</h3>
<table><tr><th>part</th><th>example</th></tr>
<tr><td>start (name unknown)</td><td>Sehr geehrte Damen und Herren,</td></tr>
<tr><td>start (name known)</td><td>Sehr geehrte Frau Lehmann, / Sehr geehrter Herr Klein,</td></tr>
<tr><td>first line</td><td>small letter after the comma: ich schreibe Ihnen, weil …</td></tr>
<tr><td>end</td><td>Mit freundlichen Grüßen + your full name</td></tr></table>`,
      ex: [
        ['f', 'Können ___ mir bitte helfen? (you, formal)', 'Sie', 'Formal: Sie.'],
        ['f', 'Ich danke ___ für Ihre Hilfe. (you, formal)', 'Ihnen', 'danken + dative: Ihnen.'],
        ['f', 'Ist das ___ Pass? (your, formal)', 'Ihr', 'der Pass → Ihr.'],
        ['f', 'Bitte bringen Sie ___ Mietvertrag mit. (your, formal)', 'Ihren', 'der Mietvertrag, accusative → Ihren.'],
        ['f', 'Sehr ___ Frau Lehmann,', 'geehrte', 'Sehr geehrte Frau …'],
        ['f', 'Sehr ___ Herr Klein,', 'geehrter', 'Sehr geehrter Herr …'],
        ['f', 'Mit ___ Grüßen', 'freundlichen', 'Mit freundlichen Grüßen.'],
        ['m', 'Formal: "Fill in the form, please."', 'Füllen Sie bitte das Formular aus.|Füll bitte das Formular aus.|Sie füllen bitte aus das Formular.', 0, 'Verb first, then Sie.'],
        ['m', 'Start of a formal e-mail (name unknown):', 'Sehr geehrte Damen und Herren,|Hallo zusammen,|Liebe Damen und Herren,', 0, 'Sehr geehrte Damen und Herren.'],
        ['m', 'Wie ist … Name? (formal)', 'Ihr|dein|Sie', 0, 'your (formal) = Ihr.'],
        ['o', 'Sie|bitte|Ihren Pass|zeigen|mir', 'Zeigen Sie mir bitte Ihren Pass', 'Imperative: verb first, then Sie.'],
        ['t', 'Thank you for your help. (formal)', 'Vielen Dank für Ihre Hilfe|Danke für Ihre Hilfe|Ich danke Ihnen für Ihre Hilfe', 'Ihre Hilfe.']],
      extra: [
        ['f', 'Wann haben ___ Zeit? (you, formal)', 'Sie', 'Formal: Sie.'],
        ['f', 'Ich schicke ___ die Unterlagen. (to you, formal)', 'Ihnen', 'dative: Ihnen.'],
        ['f', 'Wie ist ___ Adresse? (your, formal)', 'Ihre', 'die Adresse → Ihre.'],
        ['f', '___ Sie bitte hier. (unterschreiben)', 'Unterschreiben', 'Imperative: verb first.'],
        ['f', 'Sehr geehrte Damen und ___,', 'Herren', 'Sehr geehrte Damen und Herren.'],
        ['f', 'Wie geht es ___? (you, formal)', 'Ihnen', 'Wie geht es Ihnen?'],
        ['m', 'After "Sehr geehrte Frau Lehmann," the next word …', 'starts with a small letter|starts with a capital letter|is always "Hallo"', 0, 'Small letter after the comma (except nouns and Sie).'],
        ['m', 'Formal end of an e-mail:', 'Mit freundlichen Grüßen|Liebe Grüße|Tschüss', 0, 'Mit freundlichen Grüßen.'],
        ['m', 'Haben Sie … Termin? (your, formal)', 'Ihren|ihren|deinen', 0, 'Capital I: Ihren.'],
        ['o', 'Sie|mich|bitte|an|rufen', 'Rufen Sie mich bitte an', 'Separable imperative: an at the end.'],
        ['o', 'ich|Ihnen|schreibe|weil|ich einen Termin brauche', 'Ich schreibe Ihnen, weil ich einen Termin brauche', 'Main clause + weil.'],
        ['t', 'Could you send me the form? (formal)', 'Könnten Sie mir das Formular schicken|Können Sie mir das Formular schicken', 'Könnten Sie …?'],
        ['t', 'Is this your passport? (formal)', 'Ist das Ihr Pass', 'Ihr Pass.'],
        ['t', 'Please fill in the application. (formal)', 'Füllen Sie bitte den Antrag aus|Bitte füllen Sie den Antrag aus', 'Füllen Sie … aus.']],
      trans: [['Can you help me? (formal)', 'Können Sie mir helfen|Könnten Sie mir helfen'], ['Please bring your passport. (formal)', 'Bringen Sie bitte Ihren Pass mit|Bitte bringen Sie Ihren Pass mit'], ['I am writing to you because I need an appointment. (formal)', 'Ich schreibe Ihnen, weil ich einen Termin brauche'],
        ['Thank you for your help. (formal)', 'Vielen Dank für Ihre Hilfe|Danke für Ihre Hilfe'], ['Dear Sir or Madam,', 'Sehr geehrte Damen und Herren'], ['Yours sincerely', 'Mit freundlichen Grüßen']] }
  ],
  roleplay: { title: 'At the Bürgeramt counter', role: 'You are a clerk at the Bürgeramt in Leipzig. The learner wants to apply for something (a new ID, a certificate of registration, or to register a child). Ask what it is about, which documents they have, notice that one document is missing, explain what they must bring and by when, and tell them the fee. Use formal Sie and short sentences.', start: 'Guten Morgen. Ihre Wartenummer, bitte? Worum geht es?' },
  writing: { title: 'A formal e-mail to an office', prompt: 'Sie brauchen einen Termin bei der Ausländerbehörde, weil Ihr Aufenthaltstitel bald abläuft. Schreiben Sie eine kurze E-Mail: Wer sind Sie? Was brauchen Sie? Wann haben Sie Zeit? Fragen Sie, welche Unterlagen Sie mitbringen müssen.',
    model: 'Sehr geehrte Damen und Herren,\nich heiße Daniel Costa und wohne in der Kastanienstraße 8 in Leipzig. Ich schreibe Ihnen, weil mein Aufenthaltstitel am 31. März abläuft. Ich möchte ihn verlängern und brauche deshalb einen Termin. Ich habe montags und mittwochs vormittags Zeit. Welche Unterlagen muss ich mitbringen?\nMit freundlichen Grüßen\nDaniel Costa',
    rubric: [['Formal start: Sehr geehrte Damen und Herren,', 'I said who I am.', 'I gave the reason with weil (verb at the end).', 'I said when I have time and asked about documents.', 'Formal end: Mit freundlichen Grüßen + full name; Sie/Ihnen with a capital letter.'], 'Add your date of birth or your file number (Aktenzeichen).'] },
  transfer: { title: 'A document is missing', who: 'a clerk at the Bürgeramt',
    sit: 'You have an appointment at the Bürgeramt to apply for a new ID card for your child. You bring the documents you think you need.',
    goals: ['Say what you need and show your documents', 'React when a document is missing and ask what to do', 'Find out the fee, the time it takes and how you get the ID'],
    open: 'Guten Morgen. Worum geht es?',
    twist: 'Ich brauche leider auch die Geburtsurkunde von Ihrem Kind. Die fehlt.',
    m1: 'Guten Morgen. Ich möchte einen Kinderausweis für meine Tochter beantragen. Hier sind ihr Foto und mein Pass.',
    m2: 'Oh, die habe ich zu Hause. Muss ich einen neuen Termin machen, oder kann ich sie heute noch bringen?',
    conv: [[0, 'Guten Morgen. Worum geht es?', 'Good morning. What is it about?'],
      [1, 'Guten Morgen. Ich möchte einen Ausweis für meine Tochter beantragen.', 'Good morning. I\'d like to apply for an ID card for my daughter.'],
      [0, 'Gut. Haben Sie die Unterlagen dabei?', 'Good. Have you got the documents with you?'],
      [1, 'Ja, hier sind mein Pass und ein biometrisches Foto von ihr.', 'Yes, here are my passport and a biometric photo of her.'],
      [0, 'Ich brauche leider auch die Geburtsurkunde von Ihrem Kind. Die fehlt.', 'Unfortunately I also need your child\'s birth certificate. It\'s missing.'],
      [1, 'Oh nein, die habe ich zu Hause. Was kann ich jetzt machen?', 'Oh no, I have it at home. What can I do now?'],
      [0, 'Sie können sie heute bis zwölf Uhr bringen.', 'You can bring it by twelve o\'clock today.'],
      [1, 'Gut, ich wohne nicht weit. Muss ich dann wieder eine Nummer ziehen?', 'Good, I don\'t live far. Do I have to take a number again then?'],
      [0, 'Nein, kommen Sie einfach direkt in Zimmer 104.', 'No, just come directly to room 104.'],
      [1, 'Danke. Wie lange dauert es, bis der Ausweis fertig ist?', 'Thank you. How long does it take until the ID is ready?'],
      [0, 'Etwa drei bis vier Wochen. Wir schicken Ihnen einen Brief.', 'About three to four weeks. We\'ll send you a letter.'],
      [1, 'Und was kostet der Ausweis?', 'And how much is the ID?'],
      [0, 'Die Gebühr beträgt 22,80 Euro.', 'The fee is 22.80 euros.'],
      [1, 'Gut. Dann bin ich in einer halben Stunde wieder da.', 'Good. Then I\'ll be back in half an hour.'],
      [0, 'In Ordnung. Bis gleich!', 'All right. See you soon!']] },
  talk: {
    quick: [
      ['Bei welchem Amt waren Sie zuletzt?', 'Which office were you at last?', 'Ich war beim Bürgeramt, weil ich meine Adresse ändern musste.'],
      ['Warum lernen Sie Deutsch?', 'Why are you learning German?', 'Ich lerne Deutsch, weil ich hier arbeiten und Freunde finden möchte.'],
      ['Was ist für Sie in Deutschland schwer?', 'What is difficult for you in Germany?', 'Ich finde, dass die Briefe vom Amt sehr kompliziert sind.']],
    twist: { say: 'Oh, Moment: Mein Computer zeigt, dass Ihr Pass im Mai abläuft. Den müssen Sie zuerst verlängern.', en: 'Oh, one moment: my computer shows that your passport expires in May. You have to renew it first.', opts: [
      ['Das wusste ich nicht. Wo kann ich meinen Pass verlängern?', true, 'You react and ask what to do.'],
      ['Ach so. Kann ich den Antrag trotzdem heute abgeben?', true, 'You ask if you can still go on today.'],
      ['Gut, dann bezahle ich jetzt die 93 Euro.', false, 'There is a problem with the passport first: react to it.']] },
    talk: { who: 'a clerk at the immigration office', start: 'a', nodes: {
      a: ['Guten Morgen. Worum geht es?', 'Good morning. What is it about?', 'Ich möchte meinen Aufenthaltstitel verlängern.',
        [[['verlängern', 'aufenthalt', 'titel', 'visum', 'erlaubnis'], 'Gut. Haben Sie das Formular ausgefüllt?', 'Good. Have you filled in the form?', 'b'],
         [['termin', 'frage', 'brief'], 'Gern. Haben Sie Ihre Unterlagen dabei?', 'Certainly. Have you got your documents with you?', 'b']], 0],
      b: ['Haben Sie die Unterlagen dabei?', 'Have you got the documents with you?', 'Ja, hier sind mein Pass, ein Foto und mein Arbeitsvertrag.',
        [[['ja', 'hier', 'pass', 'foto', 'vertrag'], 'Sehr gut. Seit wann arbeiten Sie bei Ihrer Firma?', 'Very good. Since when have you been working at your company?', 'c'],
         [['nein', 'leider', 'vergessen', 'zu hause'], 'Das ist ein Problem. Ohne Unterlagen geht es nicht. Seit wann arbeiten Sie?', 'That\'s a problem. It doesn\'t work without documents. Since when have you been working?', 'c']], 0],
      c: ['Seit wann arbeiten Sie dort?', 'Since when have you been working there?', 'Ich arbeite seit zwei Jahren dort.',
        [[['seit', 'jahr', 'jahren', 'monat', 'monaten'], 'Gut. Warum möchten Sie in Deutschland bleiben?', 'Good. Why do you want to stay in Germany?', 'd']], 0],
      d: ['Warum möchten Sie in Deutschland bleiben?', 'Why do you want to stay in Germany?', 'Weil ich hier arbeite und meine Familie hier lebt.',
        [[['weil', 'denn', 'arbeit', 'familie', 'gefällt'], 'Verstehe. Die Gebühr beträgt 93 Euro.', 'I see. The fee is 93 euros.', 'z']], 0],
      z: ['Sie bekommen in sechs Wochen Post. Auf Wiedersehen!', 'You\'ll get a letter in six weeks. Goodbye!'] } },
    chunks: [['Worum geht es?', 'What is it about?', 'understanding the clerk'], ['Ich möchte … beantragen.', 'I\'d like to apply for …', 'saying what you need'], ['Welche Unterlagen brauche ich?', 'Which documents do I need?', 'asking about documents'], ['Diese Frage verstehe ich nicht.', 'I don\'t understand this question.', 'asking for help'], ['Wie lange dauert das?', 'How long does that take?', 'asking about time'], ['Bis wann muss ich das schicken?', 'By when do I have to send it?', 'asking about a deadline']]
  },
  task: ['write', 'I can write a short formal e-mail to an office.', 'You received a letter from the Familienkasse: they need a copy of your child\'s birth certificate within two weeks. You can only send it next week because you are on a trip. Write a short e-mail.', ['Say who you are and which letter you mean', 'Say why you can only send it later (weil …)', 'Say when you will send it and ask if that is OK'], 'Sehr geehrte Damen und Herren,\nich habe am 3. Mai Ihren Brief bekommen. Sie brauchen eine Kopie der Geburtsurkunde von meiner Tochter Mia. Ich kann sie leider erst nächste Woche schicken, weil ich bis Sonntag in Hamburg bin. Ich schicke die Kopie am Montag. Ist das in Ordnung?\nMit freundlichen Grüßen\nAmira Haddad'],
  episode: { title: 'Ein Brief vom Amt', text: 'Sam bekommt einen Brief vom „Beitragsservice". Sie soll jeden Monat 18,36 Euro zahlen. Sam versteht den Brief nicht. Ist das Betrug? Sie hat keinen Fernseher!\nAm nächsten Morgen liegt ein Zettel im Briefkasten: „Liebe Frau Murphy, keine Angst. Den Rundfunkbeitrag muss jede Wohnung in Deutschland zahlen, auch ohne Fernseher. Das ist kein Betrug. Füllen Sie das Formular aus und schicken Sie es bis zum 30. zurück. Wenn Sie Fragen haben: Ich helfe gern. Ihr Hausmeister, Mehmet Yilmaz."\nZum ersten Mal steht ein Name unter dem Zettel! Sam geht sofort ins Erdgeschoss. Herr Yilmaz öffnet die Tür. „Ich dachte, dass Sie es jetzt sowieso wissen", sagt er leise. „Und dieser Brief macht allen Angst. Ich wollte nicht, dass Sie sich Sorgen machen."',
    gloss: { beitragsservice: 'broadcasting fee service', soll: 'is supposed to', betrug: 'fraud, scam', fernseher: 'TV set', angst: 'fear', rundfunkbeitrag: 'broadcasting fee', jede: 'every', zurück: 'back', wenn: 'if', mehmet: '(name)', 'zum ersten mal': 'for the first time', name: 'name', unter: 'under', erdgeschoss: 'ground floor', öffnet: 'opens', dachte: 'thought (denken)', sowieso: 'anyway', allen: 'everyone', sorgen: 'worries' },
    qs: [['How much should Sam pay every month?', '18.36 euros|36 euros|nothing', 0], ['What is new about this note?', 'It has a name under it|It is in English|It is typed', 0], ['Why did Herr Yilmaz write it?', 'He didn\'t want Sam to worry|He wanted money|The landlord asked him', 0]] },
  play: { who: 'Frau Becker', hint: 'Frau Becker already guessed long ago that Herr Yilmaz writes the notes – and she is glad Sam knows now. She suggests a surprise: for the end of the year, everyone in the building could write Herr Yilmaz a note, in green ink, and give them to him at a little party in the courtyard.', clue: 'Unter dem Zettel steht zum ersten Mal ein Name: Mehmet Yilmaz.', q: 'Was machst du mit dem Formular vom Beitragsservice?', a: [['Ich fülle es sofort aus und schicke es zurück.', 'Erledigt! Zwei Wochen später kommt eine Bestätigung. Herr Yilmaz nickt zufrieden.'], ['Ich bitte Herrn Yilmaz um Hilfe.', 'Ihr füllt das Formular zusammen aus. Er erklärt dir jedes Wort – wie ein richtiger Lehrer.']] },
  gloss: { lehmann: '(name)', siebenundvierzig: 'forty-seven', '47': 'forty-seven', richtig: 'right', 'läuft … ab': 'expires', schon: 'already', frage: 'question', 'zeigen sie mal': 'show me', arbeitgeber: 'employer', gelassen: 'left (lassen)', wusste: 'knew (wissen)', biometrisches: 'biometric', dabei: 'with you', pass: 'passport', arbeitsvertrag: 'employment contract', sehe: 'see', titel: 'permit', fiktionsbescheinigung: 'provisional residence certificate', papier: 'paper, document', zeigt: 'shows', dürfen: 'may, are allowed to', beträgt: 'amounts to', geholfen: 'helped (helfen)' },
  dictation: [['Ich habe um neun Uhr einen Termin.', 'I have an appointment at nine.'], ['Ich komme nicht, weil ich krank bin.', 'I\'m not coming because I\'m ill.'], ['Welche Unterlagen brauche ich?', 'Which documents do I need?'], ['Bitte füllen Sie das Formular aus.', 'Please fill in the form.']]
});

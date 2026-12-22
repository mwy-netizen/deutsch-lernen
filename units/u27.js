/* Unit 27 · Arbeitswelt und Rechte (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u27', level: 'B1', title: 'Arbeitswelt und Rechte', en: 'Work and workers\' rights', boss: '📄',
  goal: 'Understand an employment contract, talk about your rights at work, report what was decided (wurde beschlossen, ist geregelt) and express contrast with obwohl.',
  culture: "An employment contract (Arbeitsvertrag) should state working hours, salary, holidays, notice period and probation period (Probezeit, usually up to six months). The statutory minimum wage applies to almost all employees. Every employee has a right to paid holiday, sick pay for up to six weeks and a written payslip (Lohnabrechnung). Mini-jobs (up to a monthly limit) have the same basic rights. Dismissal must be in writing; after six months in a company with more than ten employees, there is protection against unfair dismissal (Kündigungsschutz). If you are dismissed, register as a job seeker with the employment agency within three days. Free advice is available from trade unions (Gewerkschaften), the works council and advice centres such as 'Faire Integration'.",
  dialogue: { id: 'vertrag', title: 'Questions about an employment contract', who: ['Frau Arslan', 'Piotr'], lines: [
    [0, 'Guten Tag, Herr Nowak. Sie haben einen Termin bei unserer Beratungsstelle gemacht. Worum geht es?'],
    [1, 'Guten Tag. Ich habe ein Jobangebot von einer Logistikfirma bekommen. Mir wurde gestern der Arbeitsvertrag geschickt, und ich verstehe einige Punkte nicht.'],
    [0, 'Gern sehen wir uns das zusammen an. Was ist Ihnen denn unklar?'],
    [1, 'Hier steht „Probezeit: sechs Monate". Was bedeutet das genau?'],
    [0, 'In der Probezeit kann der Vertrag von beiden Seiten mit einer Frist von zwei Wochen gekündigt werden. Danach gilt eine längere Kündigungsfrist.'],
    [1, 'Ach so. Und hier: „Die Arbeitszeit ist in der Betriebsvereinbarung geregelt." Was heißt das?'],
    [0, 'Das heißt, die Arbeitszeiten wurden zwischen dem Chef und dem Betriebsrat vereinbart. Sie haben das Recht, diese Vereinbarung zu lesen. Fragen Sie danach.'],
    [1, 'Gut. Obwohl mir im Vorstellungsgespräch vierzig Stunden gesagt wurden, stehen hier zweiundvierzig. Ist das normal?'],
    [0, 'Das sollten Sie unbedingt klären. Was im Gespräch gesagt wurde, zählt nicht. Nur der Vertrag ist verbindlich.'],
    [1, 'Und wie ist es mit Überstunden? Hier steht, sie sind mit dem Gehalt abgegolten.'],
    [0, 'Das ist ein wichtiger Punkt. So eine Klausel ist oft nicht wirksam, wenn nicht genau steht, wie viele Überstunden gemeint sind. Ich würde nachfragen.'],
    [1, 'Okay. Beim Urlaub steht „24 Werktage". Ist das genug?'],
    [0, 'Ja, das ist der gesetzliche Mindesturlaub bei einer Sechstagewoche. Bei fünf Arbeitstagen sind es zwanzig Tage. Viele Firmen geben mehr, aber es ist korrekt.'],
    [1, 'Und das Gehalt? Es liegt nur knapp über dem Mindestlohn, obwohl ich schon Erfahrung als Lagerist habe.'],
    [0, 'Das können Sie verhandeln. Fragen Sie auch, ob es einen Tarifvertrag gibt. In vielen Branchen wurden höhere Löhne mit den Gewerkschaften vereinbart.'],
    [1, 'Das wusste ich nicht. Muss ich den Vertrag sofort unterschreiben?'],
    [0, 'Nein. Lassen Sie sich Zeit und unterschreiben Sie nichts, was Sie nicht verstehen. Ein guter Arbeitgeber wird Ihre Fragen beantworten.'],
    [1, 'Vielen Dank. Ich schreibe die Fragen auf und rufe morgen in der Personalabteilung an.'],
    [0, 'Sehr gut. Und wenn es später Probleme gibt, kommen Sie gern wieder. Die Beratung ist kostenlos.'],
    [1, 'Das ist wirklich hilfreich. Auf Wiedersehen!']],
    qs: [["What is the probation period?", "Six months, with two weeks' notice|Two weeks|One year without notice", 0], ["What is the problem with the working hours?", "The contract says 42 hours, but 40 were mentioned in the interview|There are no working hours in the contract|He has to work nights", 0],
      ["What does the adviser say about the overtime clause?", "It is often not valid if it isn't precise|It is always valid|It is illegal", 0], ["What should Piotr ask about the salary?", "Whether there is a collective agreement|Whether he can be paid in cash|Whether he gets a car", 0]],
    qsDE: [["Was bedeutet die Probezeit hier?", "Sechs Monate mit zwei Wochen Kündigungsfrist|Zwei Wochen|Ein Jahr ohne Kündigungsfrist"], ["Was ist das Problem mit der Arbeitszeit?", "Im Vertrag stehen 42 Stunden, im Gespräch wurden 40 gesagt|Im Vertrag steht keine Arbeitszeit|Er muss nachts arbeiten"],
      ["Was sagt die Beraterin zur Klausel über Überstunden?", "Sie ist oft nicht wirksam, wenn sie nicht genau ist|Sie ist immer wirksam|Sie ist verboten"], ["Wonach soll Piotr beim Gehalt fragen?", "Ob es einen Tarifvertrag gibt|Ob er bar bezahlt werden kann|Ob er ein Auto bekommt"]] },
  text: { id: 'mindestlohn', title: 'Eine kurze Geschichte des Mindestlohns', text: `Lange Zeit gab es in Deutschland keinen gesetzlichen Mindestlohn. Die Löhne wurden zwischen Arbeitgebern und Gewerkschaften in Tarifverträgen ausgehandelt. Für viele Beschäftigte funktionierte das gut. Aber in Branchen, in denen es kaum Tarifverträge gab, zum Beispiel in der Gastronomie oder bei Reinigungsfirmen, wurden manchmal sehr niedrige Löhne gezahlt.
Nach jahrelangen Diskussionen wurde 2015 der Mindestlohn eingeführt. Am Anfang lag er bei 8,50 Euro pro Stunde. Obwohl viele Wirtschaftsexperten vor dem Verlust von Arbeitsplätzen gewarnt hatten, ist die Zahl der Beschäftigten danach weiter gestiegen. Der Mindestlohn wird regelmäßig von einer Kommission überprüft, in der Arbeitgeber und Gewerkschaften vertreten sind. 2022 wurde er durch ein Gesetz auf zwölf Euro erhöht, seitdem steigt er weiter in kleineren Schritten.
Der Mindestlohn gilt für fast alle Arbeitnehmerinnen und Arbeitnehmer ab achtzehn Jahren, auch für Minijobber und für Menschen aus dem Ausland. Ausnahmen gibt es zum Beispiel für Auszubildende und für Pflichtpraktika.
Trotzdem wird der Mindestlohn nicht immer bezahlt. Manche Arbeitgeber lassen ihre Angestellten unbezahlte Überstunden machen oder rechnen die Arbeitszeit falsch ab. Deshalb ist es wichtig, die eigenen Arbeitsstunden aufzuschreiben. Wer zu wenig Geld bekommt, kann sich an den Zoll wenden. Er ist in Deutschland für die Kontrolle des Mindestlohns zuständig. Auch Gewerkschaften und Beratungsstellen helfen kostenlos – auch dann, wenn man kein Mitglied ist.`,
    easy: `Früher gab es in Deutschland keinen Mindestlohn. Die Löhne wurden in Tarifverträgen festgelegt. In manchen Branchen, zum Beispiel in Restaurants, waren die Löhne sehr niedrig.
2015 wurde der Mindestlohn eingeführt. Am Anfang waren es 8,50 Euro pro Stunde. Viele hatten Angst, dass Arbeitsplätze verloren gehen. Aber das ist nicht passiert. 2022 wurde der Mindestlohn auf zwölf Euro erhöht. Heute ist er noch etwas höher.
Der Mindestlohn gilt für fast alle Arbeitnehmer ab achtzehn, auch für Minijobs. Für Auszubildende gilt er nicht.
Manchmal bezahlen Arbeitgeber den Mindestlohn nicht. Schreiben Sie Ihre Arbeitsstunden auf! Bei Problemen hilft der Zoll. Auch Gewerkschaften und Beratungsstellen helfen kostenlos.`,
    gloss: 'gesetzlichen:statutory;mindestlohn:minimum wage;löhne:wages;arbeitgebern:employers;gewerkschaften:trade unions;tarifverträgen:collective agreements;ausgehandelt:negotiated;beschäftigte:employees;branchen:sectors;kaum:hardly;gastronomie:catering;reinigungsfirmen:cleaning companies;niedrige:low;gezahlt:paid;jahrelangen:years of;eingeführt:introduced;lag … bei:was at;wirtschaftsexperten:economic experts;verlust:loss;arbeitsplätzen:jobs;gewarnt hatten:had warned;gestiegen:risen;regelmäßig:regularly;kommission:commission;überprüft:reviewed;vertreten:represented;erhöht:raised;schritten:steps;ausnahmen:exceptions;auszubildende:apprentices;pflichtpraktika:compulsory internships;angestellten:employees;unbezahlte:unpaid;rechnen … ab:calculate;zoll:customs;kontrolle:monitoring;mitglied:member',
    qs: [["How were wages set before 2015?", "In collective agreements between employers and unions|By the government|By each employee", 0], ["What happened to employment after the minimum wage was introduced?", "It kept rising|It fell sharply|It stayed the same", 0],
      ["Who does NOT get the minimum wage?", "Apprentices|Mini-jobbers|People from abroad", 0], ["Who checks that the minimum wage is paid?", "Customs (Zoll)|The police|The tax office", 0]],
    qsDE: [["Wie wurden die Löhne vor 2015 festgelegt?", "In Tarifverträgen zwischen Arbeitgebern und Gewerkschaften|Von der Regierung|Von jedem Arbeitnehmer selbst"], ["Was passierte mit der Zahl der Beschäftigten nach der Einführung?", "Sie ist weiter gestiegen|Sie ist stark gefallen|Sie blieb gleich"],
      ["Wer bekommt den Mindestlohn NICHT?", "Auszubildende|Minijobber|Menschen aus dem Ausland"], ["Wer kontrolliert den Mindestlohn?", "Der Zoll|Die Polizei|Das Finanzamt"]] },
  words: `die Beratungsstelle|advice centre|Sie haben einen Termin bei unserer [Beratungsstelle] gemacht.|You've made an appointment at our advice centre.
das Jobangebot|job offer|Ich habe ein [Jobangebot] von einer Logistikfirma bekommen.|I've received a job offer from a logistics company.
der Arbeitsvertrag|employment contract|Mir wurde gestern der [Arbeitsvertrag] geschickt|The employment contract was sent to me yesterday
unklar|unclear|Was ist Ihnen denn [unklar]?|What is unclear to you?
die Probezeit|probation period|Hier steht „[Probezeit]: sechs Monate".|It says here "probation period: six months".
die Seite|side; page|In der Probezeit kann der Vertrag von beiden [Seiten] mit einer Frist von zwei Wochen gekündigt werden.|During the probation period the contract can be terminated by either side with two weeks' notice.
gelten|to apply, to be valid|Danach [gilt] eine längere Kündigungsfrist.|After that a longer notice period applies.
regeln|to regulate, to settle|„Die Arbeitszeit ist in der Betriebsvereinbarung [geregelt]."|"Working hours are regulated in the company agreement."
vereinbaren|to agree (on)|die Arbeitszeiten wurden zwischen dem Chef und dem Betriebsrat [vereinbart].|the working hours were agreed between the boss and the works council.
das Recht|right|Sie haben das [Recht], diese Vereinbarung zu lesen.|You have the right to read this agreement.
obwohl|although|[Obwohl] mir im Vorstellungsgespräch vierzig Stunden gesagt wurden, stehen hier zweiundvierzig.|Although I was told forty hours in the interview, it says forty-two here.
unbedingt|definitely, absolutely|Das sollten Sie [unbedingt] klären.|You should definitely clarify that.
klären|to clarify|Das sollten Sie unbedingt [klären].|You should definitely clarify that.
verbindlich|binding|Nur der Vertrag ist [verbindlich].|Only the contract is binding.
das Gehalt|salary|Hier steht, sie sind mit dem [Gehalt] abgegolten.|It says here they are covered by the salary.
die Klausel|clause|So eine [Klausel] ist oft nicht wirksam|A clause like that is often not valid
wirksam|valid, effective|So eine Klausel ist oft nicht [wirksam]|A clause like that is often not valid
nachfragen|to ask, to enquire|Ich würde [nachfragen].|I would ask about it.
gesetzlich|statutory, legal|Ja, das ist der [gesetzliche] Mindesturlaub bei einer Sechstagewoche.|Yes, that's the statutory minimum holiday for a six-day week.
knapp|just, barely|Es liegt nur [knapp] über dem Mindestlohn|It's only just above the minimum wage
der Mindestlohn|minimum wage|Es liegt nur knapp über dem [Mindestlohn]|It's only just above the minimum wage
verhandeln|to negotiate|Das können Sie [verhandeln].|You can negotiate that.
der Tarifvertrag|collective (wage) agreement|Fragen Sie auch, ob es einen [Tarifvertrag] gibt.|Also ask whether there is a collective agreement.
die Branche|sector, industry|In vielen [Branchen] wurden höhere Löhne mit den Gewerkschaften vereinbart.|In many sectors higher wages were agreed with the unions.
die Gewerkschaft|trade union|In vielen Branchen wurden höhere Löhne mit den [Gewerkschaften] vereinbart.|In many sectors higher wages were agreed with the unions.
sich Zeit lassen|to take one's time|[Lassen] Sie [sich] Zeit und unterschreiben Sie nichts, was Sie nicht verstehen.|Take your time and don't sign anything you don't understand.
die Personalabteilung|HR department|Ich schreibe die Fragen auf und rufe morgen in der [Personalabteilung] an.|I'll write down the questions and call the HR department tomorrow.
hilfreich|helpful|Das ist wirklich [hilfreich].|That's really helpful.
aushandeln|to negotiate|Die Löhne wurden zwischen Arbeitgebern und Gewerkschaften in Tarifverträgen [ausgehandelt].|Wages were negotiated between employers and unions in collective agreements.
einführen|to introduce|Nach jahrelangen Diskussionen wurde 2015 der Mindestlohn [eingeführt].|After years of discussion the minimum wage was introduced in 2015.
warnen vor|to warn about|Obwohl viele Wirtschaftsexperten vor dem Verlust von Arbeitsplätzen [gewarnt] hatten|Although many economic experts had warned about the loss of jobs
steigen|to rise|ist die Zahl der Beschäftigten danach weiter [gestiegen].|the number of employees continued to rise afterwards.
erhöhen|to raise, to increase|2022 wurde er durch ein Gesetz auf zwölf Euro [erhöht]|In 2022 it was raised to twelve euros by law
die Ausnahme|exception|[Ausnahmen] gibt es zum Beispiel für Auszubildende und für Pflichtpraktika.|There are exceptions, for example for apprentices and compulsory internships.`,
  grammar: [
    { id: 'passivvg', short: 'wurde gemacht, ist gemacht worden', ecat: 'Verb forms', title: 'Der Mindestlohn wurde 2015 eingeführt: passive in the past', goal: 'Report past events and decisions in the passive with wurde + participle (and ist … worden).',
      target: 'wurde wurden eingeführt erhöht vereinbart ist worden sind worden',
      body: `<h3>1 · Präteritum passive: wurde + participle (written, reports, news)</h3>
<p><i>2015 <b>wurde</b> der Mindestlohn <b>eingeführt</b>. Höhere Löhne <b>wurden</b> mit den Gewerkschaften <b>vereinbart</b>.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>ich</td><td>wurde gefragt</td><td>bin gefragt worden</td></tr><tr><td>du</td><td>wurdest gefragt</td><td>bist gefragt worden</td></tr>
<tr><td>er / sie / es</td><td>wurde gefragt</td><td>ist gefragt worden</td></tr><tr><td>wir</td><td>wurden gefragt</td><td>sind gefragt worden</td></tr>
<tr><td>ihr</td><td>wurdet gefragt</td><td>seid gefragt worden</td></tr><tr><td>sie / Sie</td><td>wurden gefragt</td><td>sind gefragt worden</td></tr></table>
<h3>2 · Perfekt passive: sein + participle + worden</h3>
<p><i>Mir <b>ist</b> der Vertrag <b>geschickt worden</b>.</i> Note: <b>worden</b>, not geworden.</p>
<h3>3 · With modal verbs (past)</h3>
<p><i>Der Vertrag <b>musste</b> bis Freitag <b>unterschrieben werden</b>.</i></p>
<h3>4 · Persons in the dative stay dative</h3>
<p><i>Man schickte <b>mir</b> den Vertrag. → <b>Mir</b> wurde der Vertrag geschickt.</i></p>`,
      ex: [
        ['f', '2015 ___ der Mindestlohn eingeführt. (werden, Präteritum)', 'wurde', 'Singular: wurde.'],
        ['f', 'Höhere Löhne ___ mit den Gewerkschaften vereinbart. (werden, Präteritum)', 'wurden', 'Plural: wurden.'],
        ['f', 'Mir wurde gestern der Vertrag ___. (schicken)', 'geschickt', 'Participle.'],
        ['f', '2022 wurde der Mindestlohn auf zwölf Euro ___. (erhöhen)', 'erhöht', 'erhöhen → erhöht (no ge-).'],
        ['f', 'Die Arbeitszeiten ___ zwischen dem Chef und dem Betriebsrat vereinbart. (werden, Präteritum)', 'wurden', 'Plural.'],
        ['f', 'Mir ist der Vertrag geschickt ___.', 'worden', 'Perfekt passive: worden.'],
        ['f', 'Der Vertrag musste bis Freitag unterschrieben ___.', 'werden', 'Modal passive.'],
        ['m', 'Passive (past) of: Die Firma kündigte ihn.', 'Er wurde von der Firma gekündigt.|Er wird von der Firma gekündigt.|Er wurde die Firma gekündigt.', 0, 'wurde + participle.'],
        ['m', 'Perfekt passive:', 'Das Gesetz ist 2022 beschlossen worden.|Das Gesetz ist 2022 beschlossen geworden.|Das Gesetz hat 2022 beschlossen worden.', 0, 'sein … worden.'],
        ['m', 'Which tense? „Die Löhne wurden erhöht."', 'passive past|active past|future', 0, 'wurde + participle.'],
        ['o', 'wurde|der Mindestlohn|2015|eingeführt', 'Der Mindestlohn wurde 2015 eingeführt||2015 wurde der Mindestlohn eingeführt', 'Participle last.'],
        ['t', 'The minimum wage was introduced in 2015.', 'Der Mindestlohn wurde 2015 eingeführt|2015 wurde der Mindestlohn eingeführt', 'wurde eingeführt.']],
      extra: [
        ['f', 'Ich ___ im Vorstellungsgespräch nach meiner Erfahrung gefragt. (werden, Präteritum)', 'wurde', 'ich wurde.'],
        ['f', 'Die Stelle wurde in der Zeitung ___. (ausschreiben)', 'ausgeschrieben', 'Separable participle.'],
        ['f', 'Wir sind nicht informiert ___.', 'worden', 'Perfekt passive.'],
        ['f', 'Wann ___ die Firma gegründet? (werden, Präteritum)', 'wurde', 'wurde gegründet.'],
        ['f', 'Die Überstunden wurden nicht ___. (bezahlen)', 'bezahlt', 'bezahlen → bezahlt.'],
        ['f', 'Der Betriebsrat ___ letztes Jahr gewählt. (werden, Präteritum)', 'wurde', 'wurde.'],
        ['m', 'I was dismissed.', 'Mir wurde gekündigt.|Ich wurde gekündigt mir.|Mich wurde gekündigt.', 0, 'kündigen + Dat.: mir wurde gekündigt.'],
        ['m', 'The documents had to be signed.', 'Die Unterlagen mussten unterschrieben werden.|Die Unterlagen mussten unterschrieben worden.|Die Unterlagen wurden unterschreiben müssen.', 0, 'Modal + participle + werden.'],
        ['m', 'Ich bin gestern angerufen …', 'worden.|geworden.|werden.', 0, 'Perfekt passive: worden.'],
        ['o', 'die Löhne|wurden|in Tarifverträgen|ausgehandelt', 'Die Löhne wurden in Tarifverträgen ausgehandelt', 'Participle last.'],
        ['o', 'mir|ist|der Vertrag|geschickt worden', 'Mir ist der Vertrag geschickt worden||Der Vertrag ist mir geschickt worden', 'sein … worden.'],
        ['t', 'The wages were raised.', 'Die Löhne wurden erhöht|Die Löhne sind erhöht worden', 'wurden erhöht.'],
        ['t', 'I was asked about my experience.', 'Ich wurde nach meiner Erfahrung gefragt', 'wurde gefragt.'],
        ['t', 'The contract was sent to me yesterday.', 'Mir wurde gestern der Vertrag geschickt|Der Vertrag wurde mir gestern geschickt|Mir ist gestern der Vertrag geschickt worden', 'Mir wurde …']],
      trans: [['The minimum wage was introduced in 2015.', 'Der Mindestlohn wurde 2015 eingeführt|2015 wurde der Mindestlohn eingeführt'], ['The contract was sent to me yesterday.', 'Mir wurde gestern der Vertrag geschickt|Der Vertrag wurde mir gestern geschickt'], ['Higher wages were agreed with the unions.', 'Höhere Löhne wurden mit den Gewerkschaften vereinbart'],
        ['In 2022 it was raised to twelve euros.', '2022 wurde er auf zwölf Euro erhöht'], ['I was told forty hours.', 'Mir wurden vierzig Stunden gesagt'], ['We weren\'t informed.', 'Wir wurden nicht informiert|Wir sind nicht informiert worden']] },
    { id: 'obwohl', short: 'obwohl', ecat: 'Word order', title: 'Obwohl ich Erfahrung habe …: obwohl and trotzdem', goal: 'Express an unexpected contrast with obwohl (verb at the end) and trotzdem (verb in position 2).',
      target: 'obwohl trotzdem trotz',
      wo: [['obwohl', 'Das_Gehalt:s ist:v niedrig,:o obwohl:q ich:s Erfahrung:o habe.:ve'], ['trotzdem', 'Ich:s habe:v Erfahrung.:o Trotzdem:q ist:v das_Gehalt:s niedrig.:o'], 'obwohl → verb last; trotzdem → verb second.'],
      body: `<h3>1 · Something happens, although you'd expect the opposite</h3>
<p><i>Das Gehalt liegt knapp über dem Mindestlohn, <b>obwohl</b> ich Erfahrung <b>habe</b>.</i><br>= <i>Ich habe Erfahrung. <b>Trotzdem liegt</b> das Gehalt knapp über dem Mindestlohn.</i></p>
<h3>2 · Word order</h3>
<table><tr><th>word</th><th>type</th><th>verb</th></tr>
<tr><td><b>obwohl</b></td><td>conjunction (clause)</td><td>at the end</td></tr>
<tr><td><b>trotzdem</b></td><td>adverb (Unit 14)</td><td>position 2</td></tr>
<tr><td><b>trotz</b> + Genitiv</td><td>preposition</td><td>– (trotz des Regens)</td></tr></table>
<h3>3 · obwohl-clause first</h3>
<p><i><b>Obwohl</b> mir vierzig Stunden gesagt <b>wurden</b>, <b>stehen</b> hier zweiundvierzig.</i> (verb, verb)</p>
<h3>4 · weil vs obwohl</h3>
<p><b>weil</b> = expected result: <i>Ich bin müde, weil ich viel gearbeitet habe.</i><br><b>obwohl</b> = unexpected: <i>Ich bin müde, obwohl ich lange geschlafen habe.</i></p>`,
      ex: [
        ['f', 'Das Gehalt ist niedrig, ___ ich Erfahrung habe.', 'obwohl', 'Unexpected → obwohl.'],
        ['f', 'Ich habe Erfahrung. ___ ist das Gehalt niedrig.', 'Trotzdem', 'Verb second → trotzdem.'],
        ['f', 'Obwohl mir vierzig Stunden gesagt wurden, ___ hier zweiundvierzig. (stehen)', 'stehen', 'verb, verb.'],
        ['f', 'Er geht zur Arbeit, obwohl er krank ___. (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Ich bin müde, ___ ich viel gearbeitet habe. (because)', 'weil', 'Expected → weil.'],
        ['f', 'Ich bin müde, ___ ich lange geschlafen habe. (although)', 'obwohl', 'Unexpected → obwohl.'],
        ['f', '___ des Regens fahren wir mit dem Rad. (despite)', 'Trotz', 'trotz + Gen.'],
        ['m', 'Which is right?', 'Obwohl es spät ist, arbeitet sie noch.|Obwohl es ist spät, arbeitet sie noch.|Obwohl es spät ist, sie arbeitet noch.', 0, 'Verb last; verb, verb.'],
        ['m', 'Es regnet. … gehen wir spazieren.', 'Trotzdem|Obwohl|Weil', 0, 'Verb second → trotzdem.'],
        ['m', 'Sie bekommt den Job, … sie wenig Erfahrung hat.', 'obwohl|trotzdem|deshalb', 0, 'Verb last → obwohl.'],
        ['o', 'obwohl|er|viel|arbeitet|verdient|er|wenig', 'Obwohl er viel arbeitet, verdient er wenig', 'verb, verb.'],
        ['t', 'Although I have experience, the salary is low.', 'Obwohl ich Erfahrung habe, ist das Gehalt niedrig', 'obwohl.']],
      extra: [
        ['f', 'Viele Experten hatten gewarnt. ___ sind mehr Leute beschäftigt.', 'Trotzdem', 'trotzdem.'],
        ['f', 'Sie unterschreibt den Vertrag, obwohl sie ihn nicht ___. (verstehen)', 'versteht', 'Verb at the end.'],
        ['f', '___ der Probezeit hat er einen Kredit bekommen. (despite)', 'Trotz', 'trotz + Gen.'],
        ['f', 'Obwohl der Chef nett ___, ist die Arbeit stressig. (sein)', 'ist', 'Verb at the end.'],
        ['f', 'Er hat keine Ausbildung, ___ hat er eine gute Stelle.', 'trotzdem', 'trotzdem.'],
        ['f', 'Wir arbeiten weiter, ___ es schon sechs Uhr ist.', 'obwohl', 'obwohl.'],
        ['m', 'He works although he is ill.', 'Er arbeitet, obwohl er krank ist.|Er arbeitet, trotzdem er krank ist.|Er arbeitet, obwohl er ist krank.', 0, 'obwohl + verb last.'],
        ['m', 'trotz …', 'des schlechten Wetters|dem schlechten Wetter das|das schlechte Wetter', 0, 'Genitive (written).'],
        ['m', 'Expected or unexpected? „Ich habe gespart, … kann ich jetzt in Urlaub fahren."', 'deshalb|trotzdem|obwohl', 0, 'Expected result → deshalb.'],
        ['o', 'er|ist|pünktlich|obwohl|der Bus|Verspätung|hatte', 'Er ist pünktlich, obwohl der Bus Verspätung hatte', 'obwohl → verb last.'],
        ['o', 'das Gehalt|ist|niedrig|trotzdem|nehme|ich|die Stelle', 'Das Gehalt ist niedrig, trotzdem nehme ich die Stelle', 'trotzdem → verb second.'],
        ['t', 'Although she is ill, she goes to work.', 'Obwohl sie krank ist, geht sie zur Arbeit|Obwohl sie krank ist, geht sie arbeiten', 'obwohl.'],
        ['t', 'It\'s raining. Nevertheless we\'re going for a walk.', 'Es regnet. Trotzdem gehen wir spazieren|Es regnet, trotzdem gehen wir spazieren', 'trotzdem.'],
        ['t', 'He signed although he didn\'t understand it.', 'Er hat unterschrieben, obwohl er es nicht verstanden hat|Er unterschrieb, obwohl er es nicht verstand', 'obwohl.']],
      trans: [['Although I have experience, the salary is low.', 'Obwohl ich Erfahrung habe, ist das Gehalt niedrig'], ['Although I was told forty hours, it says forty-two here.', 'Obwohl mir vierzig Stunden gesagt wurden, stehen hier zweiundvierzig'], ['Experts had warned. Nevertheless more people are employed.', 'Experten hatten gewarnt. Trotzdem sind mehr Menschen beschäftigt'],
        ['She works although she is ill.', 'Sie arbeitet, obwohl sie krank ist'], ['Despite the rain we go by bike.', 'Trotz des Regens fahren wir mit dem Rad|Trotz des Regens fahren wir Rad'], ['I\'m tired although I slept a lot.', 'Ich bin müde, obwohl ich viel geschlafen habe']] },
    { id: 'zustand', short: 'ist geregelt', ecat: 'Verb forms', title: 'Die Arbeitszeit ist geregelt: state passive (sein + participle)', goal: 'Describe a result or state with sein + participle (ist geregelt, ist geöffnet) and compare it with the process (wird geregelt).',
      target: 'ist geregelt ist geöffnet ist geschlossen sind abgegolten ist erlaubt ist verboten',
      body: `<h3>1 · Process or result?</h3>
<table><tr><th>process (werden)</th><th>state / result (sein)</th></tr>
<tr><td>Die Tür <b>wird</b> um acht <b>geöffnet</b>. (someone opens it)</td><td>Die Tür <b>ist</b> von acht bis zwölf <b>geöffnet</b>. (it is open)</td></tr>
<tr><td>Die Arbeitszeit <b>wird</b> im Vertrag <b>geregelt</b>.</td><td>Die Arbeitszeit <b>ist</b> in der Betriebsvereinbarung <b>geregelt</b>.</td></tr>
<tr><td>Der Antrag <b>wird</b> bearbeitet. (in progress)</td><td>Der Antrag <b>ist</b> bearbeitet. (done)</td></tr></table>
<h3>2 · Very common in contracts, signs and rules</h3>
<p><i>Rauchen <b>ist verboten</b>. Haustiere <b>sind erlaubt</b>. Überstunden <b>sind</b> mit dem Gehalt <b>abgegolten</b>. Das Büro <b>ist</b> heute <b>geschlossen</b>. Der Vertrag <b>ist</b> befristet.</i></p>
<h3>3 · Past: war + participle</h3>
<p><i>Gestern <b>war</b> die Kantine <b>geschlossen</b>.</i></p>`,
      ex: [
        ['f', 'Die Arbeitszeit ___ in der Betriebsvereinbarung geregelt. (state)', 'ist', 'State → ist.'],
        ['f', 'Die Bibliothek ___ montags geschlossen. (state)', 'ist', 'State.'],
        ['f', 'Rauchen ist hier ___. (verbieten)', 'verboten', 'ist verboten.'],
        ['f', 'Überstunden ___ mit dem Gehalt abgegolten. (state, plural)', 'sind', 'Plural state.'],
        ['f', 'Die Tür ___ jeden Morgen um acht geöffnet. (process)', 'wird', 'Process → wird.'],
        ['f', 'Gestern ___ die Kantine geschlossen. (state, past)', 'war', 'Past state → war.'],
        ['f', 'Haustiere sind in der Wohnung ___. (erlauben)', 'erlaubt', 'sind erlaubt.'],
        ['m', 'The shop is open (now).', 'Der Laden ist geöffnet.|Der Laden wird geöffnet.|Der Laden hat geöffnet worden.', 0, 'State → ist.'],
        ['m', 'Your application is being processed.', 'Ihr Antrag wird bearbeitet.|Ihr Antrag ist bearbeitet.|Ihr Antrag hat bearbeitet.', 0, 'In progress → wird.'],
        ['m', 'Der Vertrag ist befristet means:', 'The contract is fixed-term.|The contract is being written.|The contract was cancelled.', 0, 'befristet = fixed-term.'],
        ['o', 'die Pausen|sind|im Vertrag|geregelt', 'Die Pausen sind im Vertrag geregelt', 'State passive.'],
        ['t', 'Smoking is forbidden.', 'Rauchen ist verboten|Das Rauchen ist verboten', 'ist verboten.']],
      extra: [
        ['f', 'Das Formular ___ schon ausgefüllt. (state)', 'ist', 'Done → ist.'],
        ['f', 'Die Fenster ___ gerade geputzt. (process, plural)', 'werden', 'In progress.'],
        ['f', 'Der Parkplatz ist nur für Mitarbeiter ___. (reservieren)', 'reserviert', 'ist reserviert.'],
        ['f', 'Mein Vertrag ist auf ein Jahr ___. (befristen)', 'befristet', 'ist befristet.'],
        ['f', 'Die Praxis ___ am Mittwochnachmittag geschlossen. (state)', 'ist', 'State.'],
        ['f', 'Alles ___ vorbereitet. Wir können anfangen. (state)', 'ist', 'Result.'],
        ['m', 'The meeting room is booked.', 'Der Besprechungsraum ist gebucht.|Der Besprechungsraum wird gebucht.|Der Besprechungsraum hat gebucht.', 0, 'State.'],
        ['m', 'Which describes a process?', 'Das Haus wird renoviert.|Das Haus ist renoviert.|Das Haus war renoviert.', 0, 'werden = process.'],
        ['m', 'Im Vertrag … geregelt, wie viel Urlaub man hat.', 'ist|wird worden|hat', 0, 'State: ist geregelt.'],
        ['o', 'die Kantine|ist|heute|geschlossen', 'Die Kantine ist heute geschlossen||Heute ist die Kantine geschlossen', 'State.'],
        ['o', 'der Antrag|wird|gerade|bearbeitet', 'Der Antrag wird gerade bearbeitet', 'Process.'],
        ['t', 'The office is closed today.', 'Das Büro ist heute geschlossen|Heute ist das Büro geschlossen', 'ist geschlossen.'],
        ['t', 'Pets are allowed.', 'Haustiere sind erlaubt', 'sind erlaubt.'],
        ['t', 'My contract is fixed-term.', 'Mein Vertrag ist befristet', 'ist befristet.']],
      trans: [['Working hours are regulated in the company agreement.', 'Die Arbeitszeit ist in der Betriebsvereinbarung geregelt|Die Arbeitszeiten sind in der Betriebsvereinbarung geregelt'], ['Overtime is covered by the salary.', 'Überstunden sind mit dem Gehalt abgegolten|Die Überstunden sind mit dem Gehalt abgegolten'], ['Smoking is forbidden here.', 'Rauchen ist hier verboten|Hier ist Rauchen verboten'],
        ['The office is closed on Fridays.', 'Das Büro ist freitags geschlossen|Freitags ist das Büro geschlossen'], ['Your application is being processed.', 'Ihr Antrag wird bearbeitet'], ['My contract is fixed-term.', 'Mein Vertrag ist befristet']] }
  ],
  roleplay: { title: 'Talking to the boss about overtime', role: 'You are Herr Schäfer, the learner\'s team leader in a logistics company. The learner comes to you because they have done 25 hours of overtime in the last two months, which were neither paid nor recorded. At first say that overtime is normal in busy times. Then, when the learner refers to the contract or their rights, become more cooperative: offer time off in lieu (Freizeitausgleich) or payment, and promise that overtime will be recorded from now on. Use Sie.', start: 'Ja, kommen Sie rein. Sie wollten mit mir sprechen? Ich habe zehn Minuten.' },
  writing: { title: 'An email to HR about your contract', prompt: 'Sie haben einen Arbeitsvertrag bekommen, aber Sie haben noch Fragen. Schreiben Sie eine E-Mail an die Personalabteilung (100–120 Wörter): Bedanken Sie sich für den Vertrag. Fragen Sie nach (1) den Arbeitsstunden (im Gespräch wurde etwas anderes gesagt), (2) den Überstunden, (3) einem Tarifvertrag. Bitten Sie um einen Termin oder eine Antwort.',
    model: 'Sehr geehrte Frau Weber,\nvielen Dank für die Zusendung meines Arbeitsvertrags. Ich freue mich sehr auf die Arbeit bei Ihnen. Bevor ich unterschreibe, habe ich noch einige Fragen.\nIm Vorstellungsgespräch wurde mir eine Arbeitszeit von 40 Stunden pro Woche genannt. Im Vertrag stehen jedoch 42 Stunden. Könnten Sie mir bitte sagen, welche Angabe richtig ist?\nAußerdem steht im Vertrag, dass Überstunden mit dem Gehalt abgegolten sind. Wie viele Überstunden sind damit gemeint?\nZuletzt möchte ich fragen, ob für unsere Firma ein Tarifvertrag gilt.\nÜber eine kurze Antwort oder einen Termin für ein Gespräch würde ich mich freuen.\nMit freundlichen Grüßen\nPiotr Nowak',
    rubric: [['I asked all three questions clearly.', 'I used the passive at least once (wurde mir gesagt, ist geregelt …).', 'I used a contrast word (jedoch, obwohl, aber).', 'I asked politely (Könnten Sie …?).', 'Formal style and structure.'], 'Mention when you could start or when you would like to sign.'] },
  transfer: { title: 'Calling in sick and a problem with sick pay', who: 'Frau Becker from HR',
    sit: 'You were ill for a week and sent your sick note (Krankschreibung). On your payslip, the sick days are missing – you were paid less. You call HR to clarify.',
    goals: ['Explain the problem (wurde nicht bezahlt …)', 'Refer to your rights (Lohnfortzahlung bis zu sechs Wochen)', 'Agree on what will happen and by when'],
    open: 'Personalabteilung, Becker. Guten Tag!',
    twist: 'Hm, ich sehe hier: Ihre Krankmeldung ist bei uns erst am Freitag angekommen. Deshalb wurden die Tage als unentschuldigt eingetragen.',
    m1: 'Guten Tag, Frau Becker. Hier ist Piotr Nowak aus dem Lager. Ich war vom 3. bis zum 7. März krank und habe eine Krankschreibung geschickt. Auf meiner Lohnabrechnung wurden diese Tage aber nicht bezahlt.',
    m2: 'Das verstehe ich nicht. Die Krankmeldung wurde am Montag elektronisch von meiner Ärztin an die Krankenkasse geschickt, und ich habe meinen Chef am ersten Tag angerufen. Ich habe das Recht auf Lohnfortzahlung. Könnten Sie das bitte korrigieren?',
    conv: [[0, 'Personalabteilung, Becker. Guten Tag!', 'HR, Becker speaking. Hello!'],
      [1, 'Guten Tag, Frau Becker. Hier ist Piotr Nowak aus dem Lager.', 'Hello, Ms Becker. This is Piotr Nowak from the warehouse.'],
      [0, 'Hallo, Herr Nowak. Was kann ich für Sie tun?', 'Hello, Mr Nowak. What can I do for you?'],
      [1, 'Ich war vom 3. bis zum 7. März krank. Auf meiner Lohnabrechnung wurden diese Tage nicht bezahlt.', 'I was ill from 3 to 7 March. On my payslip those days weren\'t paid.'],
      [0, 'Moment, ich schaue nach. Ihre Krankmeldung ist bei uns erst am Freitag angekommen.', 'One moment, I\'ll check. Your sick note only reached us on Friday.'],
      [1, 'Das verstehe ich nicht. Sie wurde am Montag elektronisch an die Krankenkasse geschickt.', 'I don\'t understand. It was sent electronically to the health insurance on Monday.'],
      [0, 'Haben Sie Ihren Vorgesetzten am ersten Tag informiert?', 'Did you inform your supervisor on the first day?'],
      [1, 'Ja, ich habe Herrn Schäfer um sechs Uhr morgens angerufen.', 'Yes, I called Mr Schäfer at six in the morning.'],
      [0, 'Dann wurden die Tage bei uns falsch eingetragen. Das tut mir leid.', 'Then the days were entered wrongly on our side. I\'m sorry.'],
      [1, 'Obwohl ich alles richtig gemacht habe, fehlen jetzt fast dreihundert Euro.', 'Although I did everything correctly, almost three hundred euros are missing now.'],
      [0, 'Das verstehe ich. Sie haben natürlich ein Recht auf Lohnfortzahlung.', 'I understand. Of course you have a right to continued pay.'],
      [1, 'Wann wird das Geld überwiesen?', 'When will the money be transferred?'],
      [0, 'Ich korrigiere das heute. Das Geld wird mit einer Sonderzahlung bis Ende der Woche überwiesen.', 'I\'ll correct it today. The money will be transferred as a special payment by the end of the week.'],
      [1, 'Vielen Dank. Bekomme ich auch eine neue Lohnabrechnung?', 'Thank you very much. Will I get a new payslip too?'],
      [0, 'Ja, die wird Ihnen per Post zugeschickt. Gute Besserung noch!', 'Yes, it will be sent to you by post. Get well soon!']] },
  talk: {
    quick: [
      ['Was ist Ihnen bei einer Arbeitsstelle besonders wichtig?', 'What is especially important to you in a job?', 'Mir ist wichtig, dass die Kollegen nett sind und dass Überstunden bezahlt werden.'],
      ['Wie war Ihr erster Arbeitstag in Deutschland?', 'What was your first working day in Germany like?', 'Am ersten Tag wurde ich allen Kollegen vorgestellt, und mir wurde alles gezeigt. Obwohl ich nervös war, war es ein schöner Tag.'],
      ['Wo kann man sich informieren, wenn es Probleme bei der Arbeit gibt?', 'Where can you get information if there are problems at work?', 'Man kann zum Betriebsrat gehen oder sich bei einer Gewerkschaft oder Beratungsstelle beraten lassen.']],
    twist: { say: 'Ach, übrigens: Der Vertrag ist erst mal auf ein Jahr befristet. Danach sehen wir weiter.', en: 'Oh, by the way: the contract is initially fixed-term for one year. After that we\'ll see.', opts: [
      ['Das habe ich nicht gewusst. Unter welchen Bedingungen wird der Vertrag danach verlängert?', true, 'You react and ask about conditions.'],
      ['Okay. Gibt es eine Chance auf einen unbefristeten Vertrag, wenn ich gute Arbeit mache?', true, 'You react and ask about the future.'],
      ['Super, dann ist der Vertrag unbefristet.', false, 'Listen again: it is fixed-term for one year.']] },
    talk: { who: 'Frau Arslan, an adviser', start: 'a', nodes: {
      a: ['Worum geht es?', 'What\'s it about?', 'Ich habe einen Arbeitsvertrag bekommen und habe Fragen.',
        [[['vertrag', 'arbeitsvertrag', 'fragen', 'frage', 'job', 'stelle'], 'Gern. Was ist Ihnen unklar?', 'Gladly. What is unclear to you?', 'b']], 0],
      b: ['Was ist Ihnen unklar?', 'What is unclear?', 'Was bedeutet Probezeit?',
        [[['probezeit'], 'In der Probezeit kann der Vertrag mit zwei Wochen Frist gekündigt werden.', 'During probation the contract can be terminated with two weeks\' notice.', 'c'],
         [['überstunden', 'stunden', 'arbeitszeit'], 'Das sollten Sie unbedingt mit dem Arbeitgeber klären.', 'You should definitely clarify that with the employer.', 'c'],
         [['gehalt', 'lohn', 'geld', 'mindestlohn'], 'Fragen Sie, ob es einen Tarifvertrag gibt.', 'Ask whether there is a collective agreement.', 'c']], 0],
      c: ['Haben Sie noch eine Frage?', 'Do you have another question?', 'Muss ich sofort unterschreiben?',
        [[['unterschreiben', 'sofort', 'muss'], 'Nein, lassen Sie sich Zeit.', 'No, take your time.', 'z'],
         [['nein', 'danke', 'alles klar'], 'Gut. Kommen Sie gern wieder.', 'Good. Feel free to come back.', 'z']], 0],
      z: ['Viel Erfolg!', 'Good luck!'] } },
    chunks: [['Mir wurde gesagt, dass …', 'I was told that …', 'reporting'], ['Im Vertrag steht / ist geregelt, dass …', 'The contract says / regulates that …', 'contracts'], ['Ich habe das Recht auf …', 'I have the right to …', 'rights'], ['Obwohl …, …', 'Although …, …', 'contrast'], ['Könnten Sie das bitte klären?', 'Could you please clarify that?', 'asking for action'], ['Bis wann wird das erledigt?', 'By when will that be done?', 'deadlines']]
  },
  task: ['write', 'I can report a problem at work in writing and refer to my rights.', 'Your last two salaries were paid ten days late. Write an email to your boss (90–110 words).', ['Describe what happened (wurde … überwiesen)', 'Explain why it is a problem for you (obwohl …)', 'Ask what will be done and refer to the contract'], 'Sehr geehrter Herr Schäfer,\nich möchte Sie auf ein Problem aufmerksam machen. Mein Gehalt für Januar und Februar wurde jeweils erst zehn Tage zu spät überwiesen. Im Arbeitsvertrag ist geregelt, dass das Gehalt bis zum letzten Arbeitstag des Monats gezahlt wird. Obwohl ich meine Miete pünktlich zahlen muss, war mein Konto deshalb zweimal im Minus, und mir wurden Gebühren berechnet. Könnten Sie mir bitte sagen, warum es zu der Verspätung gekommen ist und was getan wird, damit das nicht wieder passiert?\nMit freundlichen Grüßen\nPiotr Nowak'],
  gloss: { arslan: '(name)', piotr: '(name)', nowak: '(name)', 'worum geht es': 'what\'s it about', logistikfirma: 'logistics company', punkte: 'points', 'sehen wir uns das an': 'let\'s have a look at it', 'was bedeutet das genau': 'what exactly does that mean', frist: 'notice period', kündigungsfrist: 'notice period', betriebsvereinbarung: 'company agreement', betriebsrat: 'works council', vereinbarung: 'agreement', vorstellungsgespräch: 'job interview', zählt: 'counts', abgegolten: 'covered', 'gemeint': 'meant', werktage: 'working days', mindesturlaub: 'minimum holiday', sechstagewoche: 'six-day week', korrekt: 'correct', lagerist: 'warehouse worker', löhne: 'wages', arbeitgeber: 'employer', beratung: 'advice', kostenlos: 'free' },
  dictation: [['Mir wurde gestern der Arbeitsvertrag geschickt.', 'The employment contract was sent to me yesterday.'], ['Die Arbeitszeit ist in der Betriebsvereinbarung geregelt.', 'Working hours are regulated in the company agreement.'], ['Obwohl ich Erfahrung habe, ist das Gehalt niedrig.', 'Although I have experience, the salary is low.'], ['Der Mindestlohn wurde 2015 eingeführt.', 'The minimum wage was introduced in 2015.']]
});

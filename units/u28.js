/* Unit 28 · Das Gesundheitssystem (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u28', level: 'B1', title: 'Das Gesundheitssystem', en: 'The health system', boss: '🏥',
  goal: 'Compare health insurance options, understand how the health system works, describe things precisely with relative clauses (die Ärztin, zu der ich gehe; alles, was …) and use während, wegen and trotz.',
  culture: "Health insurance is compulsory in Germany. About 90% of people are in a statutory health insurance fund (gesetzliche Krankenkasse); you can choose your fund freely, and the basic benefits are almost the same everywhere, but extras differ (e.g. osteopathy, dental cleaning, bonus programmes). Contributions depend on income, and children and non-working spouses are usually insured for free. People with a high income, civil servants and the self-employed can choose private insurance instead. Your first stop is normally the family doctor (Hausarzt), who refers you to specialists if needed. In an emergency at night or at the weekend, call 116 117 (on-call medical service) or 112 for life-threatening situations. Prescriptions cost a co-payment of 5 to 10 euros; children are exempt.",
  dialogue: { id: 'krankenkasse', title: 'Choosing a health insurance fund', who: ['Herr Krüger', 'Amal'], lines: [
    [0, 'Guten Tag, Frau Saleh. Sie überlegen, zu unserer Krankenkasse zu wechseln?'],
    [1, 'Ja, genau. Ich bin mit meiner jetzigen Kasse nicht ganz zufrieden. Wegen der langen Wartezeiten am Telefon habe ich mich schon oft geärgert.'],
    [0, 'Das tut mir leid. Darf ich fragen, was Ihnen besonders wichtig ist?'],
    [1, 'Ich habe zwei Kinder, für die ich Vorsorgeuntersuchungen und Zahnreinigungen brauche. Und ich möchte eine Kasse, bei der ich auch auf Arabisch beraten werden kann.'],
    [0, 'Da sind Sie bei uns richtig. Wir haben eine Kollegin, mit der Sie auf Arabisch sprechen können. Und die professionelle Zahnreinigung bezahlen wir einmal im Jahr bis zu achtzig Euro.'],
    [1, 'Das klingt gut. Und wie ist es mit den Kindern? Sind sie automatisch mitversichert?'],
    [0, 'Ja, Kinder sind in der Familienversicherung kostenlos versichert, solange sie zur Schule gehen oder studieren, maximal bis fünfundzwanzig.'],
    [1, 'Sehr gut. Mein Hausarzt hat mir außerdem Physiotherapie empfohlen. Wird das bezahlt?'],
    [0, 'Ja, mit einem Rezept vom Arzt wird die Physiotherapie bezahlt. Sie zahlen nur eine kleine Zuzahlung von zehn Prozent.'],
    [1, 'Und was ist mit Osteopathie? Das ist etwas, was mir eine Freundin empfohlen hat.'],
    [0, 'Osteopathie gehört nicht zu den Standardleistungen, aber wir erstatten bis zu dreihundert Euro im Jahr, wenn sie von einem Arzt verordnet wird.'],
    [1, 'Wie hoch ist denn Ihr Zusatzbeitrag? Das ist der Punkt, über den ich mir die meisten Gedanken mache.'],
    [0, 'Unser Zusatzbeitrag liegt im Moment etwas unter dem Durchschnitt. Während andere Kassen ihn dieses Jahr erhöht haben, ist er bei uns gleich geblieben.'],
    [1, 'Das ist gut zu wissen. Wie funktioniert der Wechsel? Muss ich meiner alten Kasse kündigen?'],
    [0, 'Nein, das machen wir für Sie. Sie füllen nur den Antrag aus, den ich Ihnen gleich gebe. Ihr Arbeitgeber wird automatisch informiert.'],
    [1, 'Und ab wann bin ich dann bei Ihnen versichert?'],
    [0, 'Die Kündigungsfrist beträgt zwei Monate zum Monatsende. Wenn Sie heute unterschreiben, sind Sie ab dem ersten Juni bei uns.'],
    [1, 'Trotz der vielen Informationen ist das gar nicht so kompliziert. Ich nehme den Antrag mit nach Hause und lese alles in Ruhe.'],
    [0, 'Gern. Hier ist auch eine Broschüre, in der alle Zusatzleistungen erklärt werden.'],
    [1, 'Vielen Dank für die ausführliche Beratung!']],
    qs: [["Why is Amal unhappy with her current health insurance?", "Long waiting times on the phone|It's too expensive|It doesn't cover her children", 0], ["What does the new fund offer?", "Advice in Arabic and up to 80 € for dental cleaning|Free private hospital rooms|No co-payments at all", 0],
      ["What happened to the additional contribution?", "It stayed the same while other funds raised theirs|It went up a lot|It was abolished", 0], ["Who cancels the old insurance?", "The new fund does it|Amal must cancel herself|Her employer", 0]],
    qsDE: [["Warum ist Amal mit ihrer Krankenkasse unzufrieden?", "Wegen der langen Wartezeiten am Telefon|Sie ist zu teuer|Die Kinder sind nicht versichert"], ["Was bietet die neue Kasse?", "Beratung auf Arabisch und bis zu 80 Euro für die Zahnreinigung|Kostenlose Einzelzimmer im Krankenhaus|Keine Zuzahlungen"],
      ["Was ist mit dem Zusatzbeitrag passiert?", "Er ist gleich geblieben, während andere Kassen ihn erhöht haben|Er ist stark gestiegen|Er wurde abgeschafft"], ["Wer kündigt die alte Krankenkasse?", "Die neue Kasse macht das|Amal muss selbst kündigen|Ihr Arbeitgeber"]] },
  text: { id: 'notfall', title: 'Wohin, wenn man krank ist?', text: `Wer in Deutschland krank wird, geht normalerweise zuerst zum Hausarzt oder zur Hausärztin. Das ist die Ärztin, die einen am besten kennt und die entscheidet, ob man zu einem Facharzt muss. Für manche Fachärzte, zum Beispiel für Frauenärzte, Augenärzte oder Zahnärzte, braucht man keine Überweisung. Trotzdem ist es sinnvoll, den Hausarzt über alles zu informieren, was bei anderen Ärzten passiert.
Ein großes Problem sind die Wartezeiten. Während man beim Hausarzt meistens innerhalb weniger Tage einen Termin bekommt, wartet man bei manchen Fachärzten mehrere Monate. Hier hilft die Terminservicestelle der Kassenärztlichen Vereinigung. Unter der Telefonnummer 116 117 oder online vermittelt sie innerhalb von vier Wochen einen Termin bei einem Facharzt, wenn man eine dringende Überweisung hat.
Was macht man aber, wenn man nachts oder am Wochenende krank wird? Viele Menschen gehen dann direkt in die Notaufnahme des Krankenhauses. Das ist aber nur bei echten Notfällen richtig, zum Beispiel bei starken Schmerzen in der Brust, schweren Unfällen oder Atemnot. In solchen Fällen ruft man sofort die 112.
Für alles, was nicht lebensgefährlich ist, aber nicht bis zum nächsten Tag warten kann, gibt es den ärztlichen Bereitschaftsdienst. Auch er ist unter der Nummer 116 117 erreichbar. Man bekommt dort eine telefonische Beratung, oder man wird an eine Bereitschaftspraxis geschickt, in der Ärzte auch abends und am Wochenende arbeiten. Wegen der vielen Patienten, die ohne Notfall in die Notaufnahme kommen, müssen echte Notfälle dort manchmal länger warten. Deshalb ist es wichtig, die richtige Nummer zu kennen.`,
    easy: `Wenn man krank ist, geht man zuerst zum Hausarzt. Der Hausarzt entscheidet, ob man zu einem Facharzt muss. Zum Frauenarzt, Augenarzt oder Zahnarzt kann man auch ohne Überweisung gehen.
Bei manchen Fachärzten muss man lange auf einen Termin warten. Die Nummer 116 117 hilft: Dort bekommt man mit einer dringenden Überweisung innerhalb von vier Wochen einen Termin.
Nachts oder am Wochenende: Bei einem echten Notfall, zum Beispiel bei starken Schmerzen in der Brust oder einem schweren Unfall, ruft man die 112.
Wenn es nicht lebensgefährlich ist, ruft man die 116 117 an. Dort bekommt man Hilfe am Telefon, oder man geht in eine Bereitschaftspraxis. In der Notaufnahme müssen echte Notfälle sonst oft lange warten.`,
    gloss: 'normalerweise:normally;hausarzt:family doctor;entscheidet:decides;facharzt:specialist;frauenärzte:gynaecologists;augenärzte:eye doctors;überweisung:referral;sinnvoll:sensible;wartezeiten:waiting times;innerhalb:within;mehrere:several;terminservicestelle:appointment service;kassenärztlichen vereinigung:association of statutory health insurance doctors;vermittelt:arranges;dringende:urgent;notaufnahme:emergency department;echten:real;notfällen:emergencies;brust:chest;unfällen:accidents;atemnot:shortness of breath;lebensgefährlich:life-threatening;ärztlichen bereitschaftsdienst:on-call medical service;erreichbar:reachable;telefonische:by phone;bereitschaftspraxis:out-of-hours practice;patienten:patients',
    qs: [["Who do you usually go to first?", "The family doctor|The hospital|The pharmacy", 0], ["What does 116 117 help with?", "Specialist appointments and the on-call medical service|Only fire emergencies|Health insurance questions", 0],
      ["When should you call 112?", "In life-threatening emergencies|For a cold|To make an appointment", 0], ["Why do real emergencies sometimes wait longer in the emergency department?", "Because many patients come without an emergency|Because there are no doctors|Because it's closed at night", 0]],
    qsDE: [["Zu wem geht man normalerweise zuerst?", "Zum Hausarzt|Ins Krankenhaus|In die Apotheke"], ["Wobei hilft die 116 117?", "Bei Facharztterminen und beim Bereitschaftsdienst|Nur bei Feuer|Bei Fragen zur Krankenkasse"],
      ["Wann ruft man die 112?", "Bei lebensgefährlichen Notfällen|Bei einer Erkältung|Um einen Termin zu machen"], ["Warum müssen echte Notfälle in der Notaufnahme manchmal länger warten?", "Weil viele Patienten ohne Notfall kommen|Weil es keine Ärzte gibt|Weil sie nachts geschlossen ist"]] },
  words: `die Krankenkasse|health insurance fund|Sie überlegen, zu unserer [Krankenkasse] zu wechseln?|You're considering switching to our health insurance fund?
wechseln|to switch, to change|Sie überlegen, zu unserer Krankenkasse zu [wechseln]?|You're considering switching to our health insurance fund?
zufrieden|satisfied|Ich bin mit meiner jetzigen Kasse nicht ganz [zufrieden].|I'm not entirely satisfied with my current fund.
die Wartezeit|waiting time|Wegen der langen [Wartezeiten] am Telefon habe ich mich schon oft geärgert.|I've often been annoyed because of the long waiting times on the phone.
die Vorsorgeuntersuchung|check-up, screening|Ich habe zwei Kinder, für die ich [Vorsorgeuntersuchungen] und Zahnreinigungen brauche.|I have two children for whom I need check-ups and dental cleanings.
beraten|to advise|bei der ich auch auf Arabisch [beraten] werden kann.|where I can also be advised in Arabic.
mitversichert|covered (on someone's insurance)|Sind sie automatisch [mitversichert]?|Are they automatically covered?
versichert|insured|Ja, Kinder sind in der Familienversicherung kostenlos [versichert]|Yes, children are insured free of charge in the family insurance
solange|as long as|[solange] sie zur Schule gehen oder studieren|as long as they go to school or study
empfehlen|to recommend|Mein Hausarzt hat mir außerdem Physiotherapie [empfohlen].|My family doctor has also recommended physiotherapy to me.
das Rezept|prescription|Ja, mit einem [Rezept] vom Arzt wird die Physiotherapie bezahlt.|Yes, with a prescription from the doctor physiotherapy is paid for.
die Zuzahlung|co-payment|Sie zahlen nur eine kleine [Zuzahlung] von zehn Prozent.|You only pay a small co-payment of ten percent.
die Standardleistung|standard benefit|Osteopathie gehört nicht zu den [Standardleistungen]|Osteopathy isn't one of the standard benefits
erstatten|to reimburse|aber wir [erstatten] bis zu dreihundert Euro im Jahr|but we reimburse up to three hundred euros a year
verordnen|to prescribe|wenn sie von einem Arzt [verordnet] wird.|if it is prescribed by a doctor.
der Zusatzbeitrag|additional contribution|Wie hoch ist denn Ihr [Zusatzbeitrag]?|How high is your additional contribution?
sich Gedanken machen|to think about, to worry|Das ist der Punkt, über den ich mir die meisten [Gedanken] mache.|That's the point I think about the most.
der Durchschnitt|average|Unser Zusatzbeitrag liegt im Moment etwas unter dem [Durchschnitt].|Our additional contribution is currently a little below average.
während|while; during|[Während] andere Kassen ihn dieses Jahr erhöht haben, ist er bei uns gleich geblieben.|While other funds raised it this year, ours has stayed the same.
der Wechsel|switch, change|Wie funktioniert der [Wechsel]?|How does the switch work?
der Antrag|application (form)|Sie füllen nur den [Antrag] aus, den ich Ihnen gleich gebe.|You just fill in the application form that I'll give you in a moment.
betragen|to amount to|Die Kündigungsfrist [beträgt] zwei Monate zum Monatsende.|The notice period is two months to the end of the month.
trotz|despite|[Trotz] der vielen Informationen ist das gar nicht so kompliziert.|Despite all the information, it isn't that complicated.
ausführlich|detailed, thorough|Vielen Dank für die [ausführliche] Beratung!|Thank you very much for the detailed advice!
der Facharzt|specialist (doctor)|die entscheidet, ob man zu einem [Facharzt] muss.|who decides whether you need to see a specialist.
die Überweisung|referral; bank transfer|braucht man keine [Überweisung].|you don't need a referral.
sinnvoll|sensible, useful|Trotzdem ist es [sinnvoll], den Hausarzt über alles zu informieren|Nevertheless it's sensible to inform your family doctor about everything
innerhalb|within|Während man beim Hausarzt meistens [innerhalb] weniger Tage einen Termin bekommt|While you usually get an appointment with the family doctor within a few days
dringend|urgent|wenn man eine [dringende] Überweisung hat.|if you have an urgent referral.
die Notaufnahme|emergency department, A&E|Viele Menschen gehen dann direkt in die [Notaufnahme] des Krankenhauses.|Many people then go straight to the hospital's emergency department.
der Notfall|emergency|Das ist aber nur bei echten [Notfällen] richtig|But that's only right for real emergencies
der Unfall|accident|zum Beispiel bei starken Schmerzen in der Brust, schweren [Unfällen] oder Atemnot.|for example with severe chest pain, serious accidents or shortness of breath.
lebensgefährlich|life-threatening|Für alles, was nicht [lebensgefährlich] ist, aber nicht bis zum nächsten Tag warten kann|For everything that isn't life-threatening but can't wait until the next day
erreichbar|reachable, available|Auch er ist unter der Nummer 116 117 [erreichbar].|It can also be reached on 116 117.`,
  grammar: [
    { id: 'relprep', short: 'mit der, für die …', ecat: 'Word order', title: 'Die Kollegin, mit der Sie sprechen können: relative clauses with prepositions and the dative', goal: 'Build relative clauses with a preposition (mit der, für die, bei dem, über den) and in the dative (dem, der, denen).',
      target: 'mit der für die bei der über den in der in dem dem denen',
      body: `<h3>1 · The preposition comes first</h3>
<p><i>Wir haben eine Kollegin. Sie können <b>mit ihr</b> auf Arabisch sprechen.</i> → <i>eine Kollegin, <b>mit der</b> Sie auf Arabisch sprechen können</i>.</p>
<h3>2 · The relative pronoun takes the case of the preposition</h3>
<table><tr><th></th><th>der</th><th>das</th><th>die</th><th>plural</th></tr>
<tr><td>Nom.</td><td>der</td><td>das</td><td>die</td><td>die</td></tr>
<tr><td>Akk.</td><td>den</td><td>das</td><td>die</td><td>die</td></tr>
<tr><td>Dat.</td><td><b>dem</b></td><td><b>dem</b></td><td><b>der</b></td><td><b>denen</b></td></tr></table>
<p>Akk.: <i>der Punkt, <b>über den</b> ich nachdenke · zwei Kinder, <b>für die</b> ich Termine brauche</i><br>Dat.: <i>eine Kasse, <b>bei der</b> ich beraten werde · die Ärzte, <b>denen</b> ich vertraue · eine Praxis, <b>in der</b> Ärzte abends arbeiten</i></p>
<h3>3 · Order</h3>
<p>Preposition + relative pronoun + … + verb at the end: <i>…, <b>zu der</b> ich seit Jahren <b>gehe</b>.</i></p>`,
      ex: [
        ['f', 'Wir haben eine Kollegin, mit ___ Sie auf Arabisch sprechen können.', 'der', 'mit + Dat., die Kollegin → der.'],
        ['f', 'Ich habe zwei Kinder, für ___ ich Vorsorgeuntersuchungen brauche.', 'die', 'für + Akk., plural → die.'],
        ['f', 'Ich möchte eine Kasse, bei ___ ich auf Arabisch beraten werde.', 'der', 'bei + Dat., die Kasse → der.'],
        ['f', 'Das ist der Punkt, über ___ ich mir Gedanken mache.', 'den', 'über + Akk., der Punkt → den.'],
        ['f', 'Hier ist eine Broschüre, in ___ alle Leistungen erklärt werden.', 'der', 'in + Dat. (wo?), die Broschüre.'],
        ['f', 'Die Ärzte, ___ ich vertraue, arbeiten in dieser Praxis. (vertrauen + Dat.)', 'denen', 'Dative plural → denen.'],
        ['f', 'Der Arzt, zu ___ ich gehe, ist sehr nett.', 'dem', 'zu + Dat., der Arzt → dem.'],
        ['m', 'Das ist die Ärztin, … ich seit Jahren gehe.', 'zu der|zu die|zu dem', 0, 'zu + Dat., die → der.'],
        ['m', 'Das Krankenhaus, … ich geboren bin, ist in Damaskus.', 'in dem|in das|in den', 0, 'Wo? in + Dat., das → dem.'],
        ['m', 'Die Leute, mit … ich arbeite, sind nett.', 'denen|den|die', 0, 'Dative plural → denen.'],
        ['o', 'das ist|der Kollege|mit dem|ich|telefoniert habe', 'Das ist der Kollege, mit dem ich telefoniert habe', 'Verb last.'],
        ['t', 'That\'s the doctor I go to.', 'Das ist der Arzt, zu dem ich gehe|Das ist die Ärztin, zu der ich gehe', 'zu dem / zu der.']],
      extra: [
        ['f', 'Die Praxis, in ___ ich arbeite, ist modern. (die)', 'der', 'in + Dat.'],
        ['f', 'Das ist das Medikament, von ___ ich dir erzählt habe.', 'dem', 'von + Dat., das → dem.'],
        ['f', 'Der Kurs, für ___ ich mich angemeldet habe, beginnt morgen.', 'den', 'für + Akk., der → den.'],
        ['f', 'Die Kinder, ___ ich helfe, sind sehr jung. (helfen + Dat.)', 'denen', 'Dative plural.'],
        ['f', 'Die Freundin, ___ ich das Buch geschenkt habe, liest gern. (Dat.)', 'der', 'Dative, die → der.'],
        ['f', 'Das Thema, über ___ wir sprechen, ist wichtig.', 'das', 'über + Akk., das → das.'],
        ['m', 'Die Kasse, … ich versichert bin, ist gut.', 'bei der|bei die|bei dem', 0, 'bei + Dat.'],
        ['m', 'Der Mann, … ich geholfen habe, war dankbar.', 'dem|den|der', 0, 'helfen + Dat., der → dem.'],
        ['m', 'Das ist die Stadt, … ich viele Jahre gelebt habe.', 'in der|in die|in dem', 0, 'Wo? in + Dat.'],
        ['o', 'die Ärztin|zu der|ich|gehe|spricht|Arabisch', 'Die Ärztin, zu der ich gehe, spricht Arabisch', 'Relative clause in the middle.'],
        ['o', 'ich suche|eine Wohnung|in der|Haustiere|erlaubt sind', 'Ich suche eine Wohnung, in der Haustiere erlaubt sind', 'Verb last.'],
        ['t', 'The colleague I work with is from Syria.', 'Der Kollege, mit dem ich arbeite, kommt aus Syrien|Die Kollegin, mit der ich arbeite, kommt aus Syrien', 'mit dem / mit der.'],
        ['t', 'the people I trust', 'die Leute, denen ich vertraue|die Menschen, denen ich vertraue', 'denen.'],
        ['t', 'That\'s the problem I\'m thinking about.', 'Das ist das Problem, über das ich nachdenke', 'über das.']],
      trans: [['We have a colleague you can speak Arabic with.', 'Wir haben eine Kollegin, mit der Sie Arabisch sprechen können|Wir haben eine Kollegin, mit der Sie auf Arabisch sprechen können'], ['I have two children for whom I need check-ups.', 'Ich habe zwei Kinder, für die ich Vorsorgeuntersuchungen brauche'], ['a fund where I can be advised in Arabic', 'eine Kasse, bei der ich auf Arabisch beraten werden kann'],
        ['That\'s the point I think about most.', 'Das ist der Punkt, über den ich mir die meisten Gedanken mache|Das ist der Punkt, über den ich am meisten nachdenke'], ['a brochure in which everything is explained', 'eine Broschüre, in der alles erklärt wird'], ['the doctors I trust', 'die Ärzte, denen ich vertraue']] },
    { id: 'waehrend', short: 'während, wegen, trotz', ecat: 'Prepositions', title: 'Wegen der Wartezeiten, trotz der Informationen: genitive prepositions and während', goal: 'Use wegen, trotz and während + genitive, and während as a conjunction (while).',
      target: 'wegen trotz während innerhalb außerhalb statt',
      body: `<h3>1 · Prepositions with the genitive (written / formal)</h3>
<table><tr><th>preposition</th><th>meaning</th><th>example</th></tr>
<tr><td>wegen</td><td>because of</td><td><b>Wegen der</b> langen Wartezeiten habe ich mich geärgert.</td></tr>
<tr><td>trotz</td><td>despite</td><td><b>Trotz der</b> vielen Informationen ist es nicht kompliziert.</td></tr>
<tr><td>während</td><td>during</td><td><b>Während der</b> Behandlung darf man nicht essen.</td></tr>
<tr><td>innerhalb / außerhalb</td><td>within / outside</td><td><b>innerhalb</b> weniger Tage, <b>außerhalb der</b> Sprechzeiten</td></tr>
<tr><td>statt</td><td>instead of</td><td><b>statt eines</b> Termins eine Videosprechstunde</td></tr></table>
<p>In everyday speech you often hear the dative: <i>wegen dem Wetter</i> – in writing and exams use the genitive.</p>
<h3>2 · während as a conjunction: "while" (verb at the end)</h3>
<p><i><b>Während</b> andere Kassen den Beitrag erhöht <b>haben</b>, ist er bei uns gleich geblieben.</i> (contrast or same time)</p>
<h3>3 · Compare</h3>
<p><i>wegen</i> + noun = <i>weil</i> + clause: <i>Wegen der Wartezeiten … = Weil die Wartezeiten so lang sind, …</i><br><i>trotz</i> + noun = <i>obwohl</i> + clause (Unit 27).</p>`,
      ex: [
        ['f', '___ der langen Wartezeiten habe ich mich geärgert. (because of)', 'Wegen', 'wegen + Gen.'],
        ['f', '___ der vielen Informationen ist es nicht kompliziert. (despite)', 'Trotz', 'trotz + Gen.'],
        ['f', '___ andere Kassen ihn erhöht haben, ist er gleich geblieben. (while)', 'Während', 'Conjunction.'],
        ['f', 'Während ___ Behandlung darf man nicht sprechen. (die)', 'der', 'die → der (Gen.).'],
        ['f', 'Man bekommt ___ weniger Tage einen Termin. (within)', 'innerhalb', 'innerhalb + Gen.'],
        ['f', 'Wegen ___ Streiks fährt kein Bus. (der)', 'des', 'der Streik → des Streiks.'],
        ['f', '___ einer Tablette trinke ich lieber Tee. (instead of)', 'Statt', 'statt + Gen.'],
        ['m', 'Because of the rain we stay at home.', 'Wegen des Regens bleiben wir zu Hause.|Wegen der Regen bleiben wir zu Hause.|Weil des Regens bleiben wir zu Hause.', 0, 'wegen + Gen.'],
        ['m', 'Während ich koche, …', 'hört mein Mann Musik.|mein Mann hört Musik.|mein Mann Musik hört.', 0, 'verb, verb.'],
        ['m', '… des Fiebers ging sie zur Arbeit.', 'Trotz|Wegen|Während', 0, 'despite → trotz.'],
        ['o', 'wegen|einer Erkältung|kann|ich|nicht kommen', 'Wegen einer Erkältung kann ich nicht kommen', 'wegen + Gen.'],
        ['t', 'Despite the pain he went to work.', 'Trotz der Schmerzen ging er zur Arbeit|Trotz der Schmerzen ist er zur Arbeit gegangen', 'trotz + Gen.']],
      extra: [
        ['f', '___ des Wochenendes ist die Praxis geschlossen. (during)', 'Während', 'während + Gen.'],
        ['f', 'Wegen ___ Krankheit konnte sie nicht kommen. (ihre)', 'ihrer', 'die → ihrer.'],
        ['f', '___ der Sprechzeiten ruft man die 116 117 an. (outside)', 'Außerhalb', 'außerhalb + Gen.'],
        ['f', 'Trotz ___ Medikaments hatte er Schmerzen. (das)', 'des', 'das → des.'],
        ['f', '___ meine Frau arbeitet, bringe ich die Kinder zum Arzt. (while)', 'Während', 'Conjunction.'],
        ['f', 'Die Überweisung ist ___ eines Quartals gültig. (within)', 'innerhalb', 'innerhalb.'],
        ['m', 'Weil das Wetter schlecht ist, … = Wegen …', 'des schlechten Wetters|dem schlechten Wetter das|das schlechte Wetter', 0, 'Genitive.'],
        ['m', 'While I was waiting, I read a magazine.', 'Während ich wartete, las ich eine Zeitschrift.|Während ich wartete, ich las eine Zeitschrift.|Während wartete ich, las ich eine Zeitschrift.', 0, 'Clause: verb last; verb, verb.'],
        ['m', 'Obwohl es regnet, … = Trotz …', 'des Regens|dem Regen|den Regen', 0, 'trotz + Gen.'],
        ['o', 'während|der Schwangerschaft|sollte man|keinen Alkohol trinken', 'Während der Schwangerschaft sollte man keinen Alkohol trinken', 'während + Gen.'],
        ['o', 'trotz|der Wartezeit|war|ich|zufrieden', 'Trotz der Wartezeit war ich zufrieden', 'trotz + Gen.'],
        ['t', 'Because of an illness I can\'t come.', 'Wegen einer Krankheit kann ich nicht kommen', 'wegen + Gen.'],
        ['t', 'during the treatment', 'während der Behandlung', 'während + Gen.'],
        ['t', 'While I was working, my children were at school.', 'Während ich gearbeitet habe, waren meine Kinder in der Schule|Während ich arbeitete, waren meine Kinder in der Schule', 'während + clause.']],
      trans: [['I\'ve often been annoyed because of the long waiting times.', 'Wegen der langen Wartezeiten habe ich mich oft geärgert'], ['Despite all the information it isn\'t complicated.', 'Trotz der vielen Informationen ist es nicht kompliziert|Trotz der vielen Informationen ist das nicht kompliziert'], ['While other funds raised it, ours stayed the same.', 'Während andere Kassen ihn erhöht haben, ist er bei uns gleich geblieben'],
        ['within a few days', 'innerhalb weniger Tage'], ['outside office hours', 'außerhalb der Sprechzeiten|außerhalb der Öffnungszeiten'], ['during the treatment', 'während der Behandlung']] },
    { id: 'relwas', short: 'alles, was …; wo', ecat: 'Word order', title: 'Alles, was nicht lebensgefährlich ist: relative clauses with was and wo', goal: 'Use was after alles, etwas, nichts, das and superlatives, and wo after places.',
      target: 'was alles was etwas was nichts was das Beste was wo',
      body: `<h3>1 · was after "indefinite" words</h3>
<table><tr><th>word</th><th>example</th></tr>
<tr><td>alles</td><td>Für <b>alles, was</b> nicht lebensgefährlich ist, …</td></tr>
<tr><td>etwas</td><td>Das ist <b>etwas, was</b> mir eine Freundin empfohlen hat.</td></tr>
<tr><td>nichts</td><td>Unterschreiben Sie <b>nichts, was</b> Sie nicht verstehen.</td></tr>
<tr><td>das (demonstrative)</td><td><b>Das, was</b> der Arzt gesagt hat, war wichtig.</td></tr>
<tr><td>superlative (neuter)</td><td>Das ist <b>das Beste, was</b> du machen kannst.</td></tr></table>
<h3>2 · was referring to a whole sentence</h3>
<p><i>Die Kasse bezahlt die Zahnreinigung, <b>was</b> ich sehr gut finde.</i> (= and I find that very good)</p>
<h3>3 · wo after places (instead of in dem / in der)</h3>
<p><i>die Praxis, <b>wo</b> Ärzte abends arbeiten = die Praxis, <b>in der</b> …</i><br><i>Ich gehe dorthin, <b>wo</b> es keine Wartezeiten gibt.</i></p>`,
      ex: [
        ['f', 'Für alles, ___ nicht lebensgefährlich ist, gibt es den Bereitschaftsdienst.', 'was', 'alles → was.'],
        ['f', 'Das ist etwas, ___ mir eine Freundin empfohlen hat.', 'was', 'etwas → was.'],
        ['f', 'Unterschreiben Sie nichts, ___ Sie nicht verstehen.', 'was', 'nichts → was.'],
        ['f', 'Das ist das Beste, ___ du machen kannst.', 'was', 'Superlative → was.'],
        ['f', 'Sie hat mir alles erklärt, ___ wichtig ist.', 'was', 'alles → was.'],
        ['f', 'Die Kasse zahlt die Reinigung, ___ ich super finde.', 'was', 'Whole sentence → was.'],
        ['f', 'Das ist die Praxis, ___ ich immer hingehe. (where)', 'wo', 'Place → wo.'],
        ['m', 'Is there anything I can do?', 'Gibt es etwas, was ich tun kann?|Gibt es etwas, das ich tun kann was?|Gibt es etwas, wo ich tun kann?', 0, 'etwas, was.'],
        ['m', 'Das Krankenhaus, … ich geboren bin, …', 'wo|was|wer', 0, 'Place → wo (or in dem).'],
        ['m', 'Ich habe nicht verstanden, … sie gesagt hat.', 'was|das|wo', 0, 'Object clause → was.'],
        ['o', 'das|ist|alles|was|ich|weiß', 'Das ist alles, was ich weiß', 'alles, was.'],
        ['t', 'Everything that is important is in the brochure.', 'Alles, was wichtig ist, steht in der Broschüre', 'Alles, was.']],
      extra: [
        ['f', 'Es gibt vieles, ___ ich an Deutschland mag.', 'was', 'vieles → was.'],
        ['f', 'Das Einzige, ___ hilft, ist Ruhe.', 'was', 'das Einzige → was.'],
        ['f', 'Er kam zu spät, ___ den Arzt geärgert hat.', 'was', 'Whole sentence.'],
        ['f', 'In der Stadt, ___ ich wohne, gibt es drei Krankenhäuser. (where)', 'wo', 'Place → wo.'],
        ['f', 'Ich mache alles, ___ der Arzt sagt.', 'was', 'alles → was.'],
        ['f', 'Das ist das Schönste, ___ ich je gesehen habe.', 'was', 'Superlative.'],
        ['m', 'Nothing he said was true.', 'Nichts, was er gesagt hat, war wahr.|Nichts, das er gesagt hat was, war wahr.|Nichts, wo er gesagt hat, war wahr.', 0, 'nichts, was.'],
        ['m', 'Sie hat die Prüfung bestanden, … mich sehr freut.', 'was|das|die', 0, 'Whole sentence → was.'],
        ['m', 'Wir fahren dorthin, … es warm ist.', 'wo|was|wohin', 0, 'Place → wo.'],
        ['o', 'es gibt|nichts|was|man|nicht lernen kann', 'Es gibt nichts, was man nicht lernen kann', 'nichts, was.'],
        ['o', 'das|was|du|brauchst|ist|Ruhe', 'Das, was du brauchst, ist Ruhe', 'das, was.'],
        ['t', 'That\'s something my friend recommended to me.', 'Das ist etwas, was mir meine Freundin empfohlen hat|Das ist etwas, was meine Freundin mir empfohlen hat', 'etwas, was.'],
        ['t', 'Don\'t sign anything you don\'t understand. (formal)', 'Unterschreiben Sie nichts, was Sie nicht verstehen', 'nichts, was.'],
        ['t', 'the town where I live', 'die Stadt, wo ich wohne|die Stadt, in der ich wohne', 'wo / in der.']],
      trans: [['for everything that isn\'t life-threatening', 'für alles, was nicht lebensgefährlich ist'], ['That\'s something a friend recommended to me.', 'Das ist etwas, was mir eine Freundin empfohlen hat'], ['Don\'t sign anything you don\'t understand. (formal)', 'Unterschreiben Sie nichts, was Sie nicht verstehen'],
        ['That\'s the best thing you can do. (informal)', 'Das ist das Beste, was du machen kannst|Das ist das Beste, was du tun kannst'], ['The fund pays for it, which I find great.', 'Die Kasse bezahlt das, was ich super finde|Die Kasse zahlt das, was ich toll finde|Die Kasse bezahlt es, was ich super finde'], ['a practice where doctors work in the evening', 'eine Praxis, wo Ärzte abends arbeiten|eine Praxis, in der Ärzte abends arbeiten']] }
  ],
  roleplay: { title: 'Calling the on-call medical service', role: 'You are a calm, friendly nurse at the medical on-call service 116 117. It is Saturday evening. The learner calls because their child (or they themselves) has a high fever and earache. Ask: who is ill, age, symptoms, since when, temperature, medication taken, allergies. Decide that it is not life-threatening, give advice (fever-reducing medicine, fluids) and the address of the nearest out-of-hours practice (Bereitschaftspraxis am Klinikum, open until 22:00). Explain when they should call 112 instead. Use Sie.', start: 'Ärztlicher Bereitschaftsdienst, guten Abend. Was kann ich für Sie tun?' },
  writing: { title: 'Comparing two insurance offers', prompt: 'Eine Freundin möchte die Krankenkasse wechseln und fragt Sie um Rat. Sie haben zwei Angebote verglichen. Schreiben Sie ihr eine E-Mail (100–120 Wörter): Vergleichen Sie die beiden Kassen (Zusatzbeitrag, Zusatzleistungen, Service). Benutzen Sie Relativsätze und wegen / trotz / während. Geben Sie eine Empfehlung.',
    model: 'Liebe Nour,\nich habe mir die beiden Krankenkassen angesehen, über die wir gesprochen haben. Die Kasse A hat einen Zusatzbeitrag, der etwas niedriger ist. Während die Kasse B die Zahnreinigung mit 80 Euro im Jahr bezahlt, gibt es bei Kasse A nur 40 Euro. Kasse B hat außerdem eine Beraterin, mit der man auf Arabisch sprechen kann, was für deine Eltern wichtig ist. Trotz des etwas höheren Beitrags würde ich dir deshalb Kasse B empfehlen. Wegen der zwei Kinder lohnt sich die Zahnreinigung für euch besonders. Das ist alles, was ich herausgefunden habe. Wenn du willst, gehen wir zusammen zur Beratung.\nLiebe Grüße\nAmal',
    rubric: [['I compared at least three points.', 'I used at least two relative clauses (mit der, die, was …).', 'I used wegen, trotz or während.', 'I gave a clear recommendation with a reason.', 'Friendly e-mail format.'], 'Offer to help with the application.'] },
  transfer: { title: 'At the pharmacy without a prescription', who: 'the pharmacist',
    sit: 'It is Sunday. Your doctor\'s practice is closed. You have a bad cough and a sore throat, and you need something quickly. You go to the emergency pharmacy (Notdienstapotheke).',
    goals: ['Describe your symptoms and since when', 'Ask for medicine and whether you need a prescription', 'React when the pharmacist recommends seeing a doctor'],
    open: 'Guten Tag. Was kann ich für Sie tun?',
    twist: 'Wenn Sie auch Fieber über 39 Grad haben und Schmerzen beim Atmen, sollten Sie heute noch zum Bereitschaftsdienst gehen. Das ist etwas, was wir hier nicht behandeln können.',
    m1: 'Guten Tag. Ich habe seit drei Tagen einen starken Husten und Halsschmerzen. Wegen des Hustens kann ich nachts kaum schlafen. Haben Sie etwas, was ohne Rezept hilft?',
    m2: 'Fieber habe ich zum Glück nicht, nur 37,5. Aber wenn es schlimmer wird, rufe ich die 116 117 an. Wo ist denn die nächste Bereitschaftspraxis?',
    conv: [[0, 'Guten Tag. Was kann ich für Sie tun?', 'Hello. What can I do for you?'],
      [1, 'Guten Tag. Ich habe seit drei Tagen einen starken Husten und Halsschmerzen.', 'Hello. I\'ve had a bad cough and a sore throat for three days.'],
      [0, 'Ist der Husten trocken, oder haben Sie Schleim?', 'Is the cough dry, or do you have phlegm?'],
      [1, 'Eher trocken. Wegen des Hustens kann ich nachts kaum schlafen.', 'Rather dry. Because of the cough I can hardly sleep at night.'],
      [0, 'Haben Sie auch Fieber?', 'Do you have a fever too?'],
      [1, 'Ein bisschen, 37,5. Haben Sie etwas, was ohne Rezept hilft?', 'A little, 37.5. Do you have something that helps without a prescription?'],
      [0, 'Ja, ich gebe Ihnen einen Hustensaft für die Nacht und Lutschtabletten für den Hals.', 'Yes, I\'ll give you a cough syrup for the night and lozenges for your throat.'],
      [1, 'Darf ich den Hustensaft nehmen, während ich andere Medikamente nehme?', 'Can I take the cough syrup while I\'m taking other medicine?'],
      [0, 'Welche Medikamente nehmen Sie denn?', 'Which medicines are you taking?'],
      [1, 'Nur ein Mittel gegen Bluthochdruck.', 'Only something for high blood pressure.'],
      [0, 'Das ist kein Problem. Aber wenn das Fieber über 39 Grad steigt oder Sie Schmerzen beim Atmen haben, gehen Sie bitte heute noch zum Bereitschaftsdienst.', 'That\'s no problem. But if your fever rises above 39 degrees or you have pain when breathing, please go to the on-call service today.'],
      [1, 'Wo ist denn die nächste Bereitschaftspraxis?', 'Where is the nearest out-of-hours practice?'],
      [0, 'Am Klinikum, in der Parkstraße. Sie ist bis zweiundzwanzig Uhr geöffnet.', 'At the hospital, on Parkstraße. It\'s open until ten pm.'],
      [1, 'Vielen Dank. Was muss ich bezahlen?', 'Thank you very much. What do I have to pay?'],
      [0, 'Zusammen 14,80 Euro, plus 2,50 Euro Notdienstgebühr. Gute Besserung!', '14.80 euros together, plus a 2.50 euro emergency fee. Get well soon!']] },
  talk: {
    quick: [
      ['Was ist Ihnen bei einer Krankenkasse wichtig?', 'What is important to you in a health insurance fund?', 'Mir ist wichtig, dass ich schnell jemanden erreiche, mit dem ich meine Fragen klären kann.'],
      ['Wie ist das Gesundheitssystem in Ihrem Herkunftsland?', 'What is the health system like in your country of origin?', 'In meinem Land muss man viel selbst bezahlen, während hier fast alles von der Krankenkasse übernommen wird.'],
      ['Was machen Sie, wenn Sie am Wochenende krank werden?', 'What do you do if you get ill at the weekend?', 'Ich rufe die 116 117 an. Nur bei einem echten Notfall rufe ich die 112.']],
    twist: { say: 'Moment, das habe ich falsch gesagt: Die Osteopathie wird nur bezahlt, wenn sie von einem Arzt verordnet wird, nicht vom Heilpraktiker.', en: 'Wait, I said that wrong: osteopathy is only paid for if it\'s prescribed by a doctor, not by a naturopath.', opts: [
      ['Ah, gut, dass Sie das sagen. Dann frage ich zuerst meinen Hausarzt nach einer Verordnung.', true, 'You react and plan the next step.'],
      ['Verstehe. Und wie viele Behandlungen werden dann bezahlt?', true, 'You react and ask a follow-up question.'],
      ['Super, dann gehe ich direkt zum Heilpraktiker.', false, 'Listen again: it must be prescribed by a doctor.']] },
    talk: { who: 'Herr Krüger, health insurance adviser', start: 'a', nodes: {
      a: ['Was ist Ihnen bei einer Krankenkasse wichtig?', 'What is important to you in a health insurance fund?', 'Ich brauche eine Kasse, bei der ich schnell Hilfe bekomme.',
        [[['schnell', 'hilfe', 'service', 'telefon', 'erreichen', 'beratung'], 'Wir haben eine Hotline, die rund um die Uhr erreichbar ist.', 'We have a hotline that can be reached around the clock.', 'b'],
         [['zahnreinigung', 'zahn', 'kinder', 'leistungen', 'zusatz'], 'Wir zahlen die Zahnreinigung bis achtzig Euro.', 'We pay for dental cleaning up to 80 euros.', 'b'],
         [['billig', 'beitrag', 'kosten', 'günstig', 'preis'], 'Unser Zusatzbeitrag liegt unter dem Durchschnitt.', 'Our additional contribution is below average.', 'b']], 0],
      b: ['Haben Sie noch Fragen?', 'Do you have any more questions?', 'Sind meine Kinder mitversichert?',
        [[['kinder', 'mitversichert', 'familie', 'tochter', 'sohn'], 'Ja, Kinder sind kostenlos mitversichert.', 'Yes, children are covered for free.', 'c'],
         [['wechsel', 'kündigen', 'wie', 'funktioniert'], 'Den Wechsel machen wir für Sie.', 'We do the switch for you.', 'c']], 0],
      c: ['Möchten Sie den Antrag mitnehmen?', 'Would you like to take the application with you?', 'Ja, ich lese alles in Ruhe zu Hause.',
        [[['ja', 'gern', 'mitnehmen', 'zu hause', 'lese'], 'Gern. Hier ist auch eine Broschüre.', 'Gladly. Here\'s a brochure too.', 'z'],
         [['unterschreiben', 'sofort', 'jetzt'], 'Sehr gut, dann füllen wir ihn zusammen aus.', 'Very good, then we\'ll fill it in together.', 'z']], 0],
      z: ['Vielen Dank und auf Wiedersehen!', 'Thank you and goodbye!'] } },
    chunks: [['Mir ist wichtig, dass …', 'It\'s important to me that …', 'priorities'], ['eine Kasse, bei der …', 'a fund where …', 'describing'], ['Wird das von der Kasse bezahlt?', 'Is that paid for by the fund?', 'asking about costs'], ['Wegen … / Trotz …', 'Because of … / Despite …', 'reasons, contrast'], ['Während …, …', 'While …, …', 'comparing'], ['Das ist alles, was …', 'That\'s everything that …', 'summarising']]
  },
  task: ['speak', 'I can compare options in the health system and give advice.', 'A new neighbour asks you: "Ich bin neu in Deutschland. Wohin gehe ich, wenn ich krank bin?" Explain in 60–90 seconds.', ['Family doctor, specialists and referrals (relative clauses)', 'What to do at night or at the weekend (116 117, 112)', 'One personal tip (wegen / trotz / während)'], 'Also, zuerst gehst du zum Hausarzt. Das ist der Arzt, der dich am besten kennt und der entscheidet, ob du zu einem Facharzt musst. Zum Zahnarzt oder Frauenarzt kannst du auch ohne Überweisung gehen. Wenn du nachts oder am Wochenende krank wirst, rufst du die 116 117 an. Das ist der Bereitschaftsdienst, der dir sagt, wohin du gehen sollst. Die 112 ist nur für alles, was lebensgefährlich ist. Mein Tipp: Wegen der langen Wartezeiten bei Fachärzten solltest du früh einen Termin machen. Trotz der vielen Regeln ist das System eigentlich gut.'],
  gloss: { krüger: '(name)', amal: '(name)', saleh: '(name)', überlegen: 'consider', jetzigen: 'current', 'mich … geärgert': 'been annoyed', zahnreinigungen: 'dental cleanings', arabisch: 'Arabic', 'da sind sie bei uns richtig': 'you\'ve come to the right place', professionelle: 'professional', automatisch: 'automatically', familienversicherung: 'family insurance', maximal: 'at most', physiotherapie: 'physiotherapy', osteopathie: 'osteopathy', 'im moment': 'at the moment', 'gleich geblieben': 'stayed the same', 'füllen … aus': 'fill in', arbeitgeber: 'employer', kündigungsfrist: 'notice period', monatsende: 'end of the month', kompliziert: 'complicated', broschüre: 'brochure', zusatzleistungen: 'extra benefits' },
  dictation: [['Wir haben eine Kollegin, mit der Sie auf Arabisch sprechen können.', 'We have a colleague you can speak Arabic with.'], ['Wegen der langen Wartezeiten habe ich mich geärgert.', 'I was annoyed because of the long waiting times.'], ['Für alles, was nicht lebensgefährlich ist, ruft man die 116 117.', 'For everything that isn\'t life-threatening, you call 116 117.'], ['Trotz der vielen Informationen ist das nicht kompliziert.', 'Despite all the information, it isn\'t complicated.']]
});

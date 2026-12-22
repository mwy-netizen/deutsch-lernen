/* Unit 10 · Arbeit (A1+). All German is original, written for this course. */
NL.addUnit({
  id: 'u10', level: 'A1', title: 'Arbeit', en: 'Work', boss: '💼',
  goal: 'Talk about your work experience, say how long and since when, and talk to a job adviser.',
  culture: "The Agentur für Arbeit (employment agency) helps you find work and pays unemployment benefit (Arbeitslosengeld) if you have worked and paid in. The Jobcenter supports people with little or no income (Bürgergeld). If you have a foreign degree or vocational qualification, ask about recognition (Anerkennung) – for many jobs, such as nurse or teacher, you need it. A job application (Bewerbung) usually has a CV (Lebenslauf), a cover letter (Anschreiben) and your references (Zeugnisse). New jobs usually start with a probation period (Probezeit) of up to six months.",
  dialogue: { id: 'agentur', title: 'At the employment agency', who: ['Frau Schröder', 'Amira'], lines: [
    [0, 'Guten Tag, Frau Haddad. Bitte nehmen Sie Platz. Sie suchen eine Arbeit?'],
    [1, 'Ja, genau. Ich suche eine Stelle als Buchhalterin.'],
    [0, 'Was haben Sie denn bis jetzt gemacht?'],
    [1, 'In Syrien war ich acht Jahre Buchhalterin bei einer großen Firma.'],
    [0, 'Das ist eine gute Erfahrung. Haben Sie Ihre Zeugnisse dabei?'],
    [1, 'Ja, hier sind meine Zeugnisse. Sie sind schon auf Deutsch übersetzt.'],
    [0, 'Sehr gut. Seit wann sind Sie in Deutschland?'],
    [1, 'Ich bin vor einem Jahr nach Deutschland gekommen. Seit sechs Monaten mache ich einen Deutschkurs.'],
    [0, 'Und vorher? Konnten Sie in Deutschland schon arbeiten?'],
    [1, 'Nein, das war leider nicht möglich. Ich musste zuerst Deutsch lernen.'],
    [0, 'Ihr Deutsch ist schon sehr gut. Möchten Sie Vollzeit oder Teilzeit arbeiten?'],
    [1, 'Am liebsten Vollzeit. Ich hatte früher auch viel Verantwortung.'],
    [0, 'Ich habe hier eine Stelle bei einer Steuerkanzlei in Leipzig. Sie suchen eine Buchhalterin in Teilzeit, mit dreißig Stunden pro Woche.'],
    [1, 'Das klingt interessant. Was muss ich tun?'],
    [0, 'Schicken Sie bitte bis Freitag Ihren Lebenslauf und ein Anschreiben.'],
    [1, 'Gut, das mache ich. Vielen Dank für Ihre Hilfe!']],
    qs: [["What job is Amira looking for?", "Accountant|Nurse|Teacher", 0], ["How long did she work in Syria?", "Eight years|One year|Six months", 0],
      ["When did she come to Germany?", "A year ago|Six months ago|Eight years ago", 0], ["What must she send by Friday?", "Her CV and a cover letter|Her passport|Her German certificate", 0]] },
  text: { id: 'arbeit', title: 'Arbeiten in Deutschland', text: `Daniel erzählt: „Vor drei Jahren war ich noch Krankenpfleger in Porto. Die Arbeit war schön, aber ich hatte wenig Geld. Dann hat ein Krankenhaus in Leipzig Pflegekräfte gesucht. Ich habe mich beworben und eine Zusage bekommen.
Am Anfang war es schwer. Ich konnte nicht gut Deutsch, und ich musste viele Formulare ausfüllen. Mein Abschluss aus Portugal war in Deutschland nicht sofort gültig. Ich brauchte eine Anerkennung. Das hat sechs Monate gedauert. In dieser Zeit durfte ich nur als Pflegehelfer arbeiten.
Seit zwei Jahren arbeite ich jetzt als Krankenpfleger auf einer Station mit vierzig Patienten. Ich habe einen unbefristeten Arbeitsvertrag. Die Probezeit war sechs Monate lang. Ich arbeite vierzig Stunden pro Woche und habe dreißig Tage Urlaub im Jahr. Das Gehalt ist besser als in Portugal, aber die Miete ist auch teurer.
Meine Kollegen sind nett und helfen mir viel. Manchmal sind die Schichten anstrengend, aber ich mag meinen Beruf. Mein Tipp: Haben Sie Geduld! Am Anfang ist alles neu, aber es wird besser."`,
    easy: `Daniel erzählt: „Vor drei Jahren war ich Krankenpfleger in Porto. Ich hatte wenig Geld. Dann hat ein Krankenhaus in Leipzig Pflegekräfte gesucht. Ich habe mich beworben.
Am Anfang war es schwer. Ich konnte nicht gut Deutsch. Ich brauchte auch eine Anerkennung für meinen Abschluss. Das hat sechs Monate gedauert.
Seit zwei Jahren arbeite ich jetzt als Krankenpfleger. Ich habe einen guten Arbeitsvertrag und dreißig Tage Urlaub im Jahr. Meine Kollegen sind nett. Mein Tipp: Haben Sie Geduld! Es wird besser."`,
    gloss: 'erzählt:tells;porto:Porto (city in Portugal);wenig:little;geld:money;pflegekräfte:care workers, nurses;gesucht:looked for;habe … beworben:applied (sich bewerben);beworben:applied (sich bewerben);zusage:acceptance, job offer;am anfang:at the beginning;schwer:hard, difficult;formulare:forms;ausfüllen:fill in;gültig:valid;brauchte:needed;gedauert:lasted, taken (dauern);durfte:was allowed to;pflegehelfer:nursing assistant;station:ward;vierzig:forty;patienten:patients;unbefristeten:permanent;probezeit:probation period;lang:long;gehalt:salary;miete:rent;teurer:more expensive;kollegen:colleagues;schichten:shifts;anstrengend:tiring;beruf:job, profession;tipp:tip;geduld:patience;neu:new',
    qs: [["Why did Daniel leave Porto?", "He had little money|He didn't like his job|His family lived in Leipzig", 0], ["What did he need for his qualification?", "Recognition (Anerkennung)|A new passport|A driving licence", 0],
      ["How long has he worked as a nurse in Leipzig?", "Two years|Three years|Six months", 0], ["What is his tip?", "Be patient|Learn fast|Don't work too much", 0]] },
  words: `die Stelle|job, position|Ich suche eine [Stelle] als Buchhalterin.|I'm looking for a job as an accountant.
die Buchhalterin|accountant (f)|Ich suche eine Stelle als [Buchhalterin].|I'm looking for a job as an accountant.
bis jetzt|until now|Was haben Sie denn [bis jetzt] gemacht?|What have you done until now?
die Firma|company|In Syrien war ich acht Jahre Buchhalterin bei einer großen [Firma].|In Syria I was an accountant at a big company for eight years.
die Erfahrung|experience|Das ist eine gute [Erfahrung].|That's good experience.
das Zeugnis|reference, certificate|Haben Sie Ihre [Zeugnisse] dabei?|Have you got your references with you?
übersetzen|to translate|Sie sind schon auf Deutsch [übersetzt].|They're already translated into German.
seit|since, for|[Seit] wann sind Sie in Deutschland?|Since when have you been in Germany?
vor|ago|Ich bin [vor] einem Jahr nach Deutschland gekommen.|I came to Germany a year ago.
vorher|before (that)|Und [vorher]?|And before that?
möglich|possible|Nein, das war leider nicht [möglich].|No, unfortunately that wasn't possible.
die Vollzeit|full time|Möchten Sie [Vollzeit] oder Teilzeit arbeiten?|Would you like to work full time or part time?
die Teilzeit|part time|Möchten Sie Vollzeit oder [Teilzeit] arbeiten?|Would you like to work full time or part time?
früher|in the past, before|Ich hatte [früher] auch viel Verantwortung.|I also had a lot of responsibility in the past.
die Verantwortung|responsibility|Ich hatte früher auch viel [Verantwortung].|I also had a lot of responsibility in the past.
die Stunde|hour|Sie suchen eine Buchhalterin in Teilzeit, mit dreißig [Stunden] pro Woche.|They're looking for a part-time accountant, thirty hours a week.
interessant|interesting|Das klingt [interessant].|That sounds interesting.
schicken|to send|[Schicken] Sie bitte bis Freitag Ihren Lebenslauf und ein Anschreiben.|Please send your CV and a cover letter by Friday.
der Lebenslauf|CV|Schicken Sie bitte bis Freitag Ihren [Lebenslauf] und ein Anschreiben.|Please send your CV and a cover letter by Friday.
das Anschreiben|cover letter|Schicken Sie bitte bis Freitag Ihren Lebenslauf und ein [Anschreiben].|Please send your CV and a cover letter by Friday.
die Hilfe|help|Vielen Dank für Ihre [Hilfe]!|Thank you very much for your help!
sich bewerben|to apply|Ich habe [mich beworben] und eine Zusage bekommen.|I applied and got a job offer.
bekommen|to get, receive|Ich habe mich beworben und eine Zusage [bekommen].|I applied and got a job offer.
der Abschluss|qualification, degree|Mein [Abschluss] aus Portugal war in Deutschland nicht sofort gültig.|My qualification from Portugal wasn't immediately valid in Germany.
die Anerkennung|recognition (of a qualification)|Ich brauchte eine [Anerkennung].|I needed recognition.
dauern|to take (time), to last|Das hat sechs Monate [gedauert].|That took six months.
der Arbeitsvertrag|employment contract|Ich habe einen unbefristeten [Arbeitsvertrag].|I have a permanent employment contract.
die Probezeit|probation period|Die [Probezeit] war sechs Monate lang.|The probation period was six months long.
der Urlaub|holiday, leave|Ich arbeite vierzig Stunden pro Woche und habe dreißig Tage [Urlaub] im Jahr.|I work forty hours a week and have thirty days' holiday a year.
das Gehalt|salary|Das [Gehalt] ist besser als in Portugal, aber die Miete ist auch teurer.|The salary is better than in Portugal, but the rent is more expensive too.
der Kollege|colleague (m)|Meine [Kollegen] sind nett und helfen mir viel.|My colleagues are nice and help me a lot.
der Beruf|profession, job|Manchmal sind die Schichten anstrengend, aber ich mag meinen [Beruf].|Sometimes the shifts are tiring, but I like my job.
die Geduld|patience|Mein Tipp: Haben Sie [Geduld]!|My tip: be patient!`,
  grammar: [
    { id: 'praeteritum', short: 'war, hatte, konnte', ecat: 'Verb forms', title: 'war, hatte, konnte: the simple past of sein, haben and modal verbs', goal: 'Use war, hatte and the modal verbs in the past: konnte, musste, durfte, wollte.',
      target: 'war warst waren wart hatte hattest hatten hattet konnte konntest konnten musste musstest mussten durfte durften wollte wollten sollte',
      wo: [['Past of sein', 'Früher:t war:v ich:s Krankenpfleger.:p'], ['Modal in the past', 'Ich:s musste:v zuerst:t Deutsch:o lernen.:ve'], 'Like in the present: the modal is in position 2, the second verb at the end.'],
      body: `<h3>1 · sein and haben: use war and hatte</h3>
<p>For <b>sein</b>, <b>haben</b> and the modal verbs, German usually uses the simple past (Präteritum), not the Perfekt: <i>Ich <b>war</b> Buchhalterin. Ich <b>hatte</b> viel Verantwortung.</i></p>
<table class="conj"><tr><th>Pronoun</th><th>sein</th><th>haben</th><th>können</th><th>müssen</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td></tr>
<tr><td>er / sie / es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td></tr>
<tr><td>sie / Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td></tr></table>
<h3>2 · The pattern</h3>
<p>ich and er/sie/es have the <b>same form</b> (no -t): ich war, er war; ich konnte, sie konnte. Modal verbs lose the umlaut: können → k<b>o</b>nnte, müssen → m<b>u</b>sste, dürfen → d<b>u</b>rfte. wollen → wollte, sollen → sollte.</p>
<h3>3 · Other verbs: Perfekt</h3>
<p>For most other verbs, use the Perfekt in speaking: <i>Ich <b>habe</b> mich <b>beworben</b>.</i> Mixing is normal: <i>Ich <b>war</b> müde und <b>bin</b> früh ins Bett <b>gegangen</b>.</i></p>`,
      ex: [
        ['f', 'In Syrien ___ ich Buchhalterin. (sein)', 'war', 'ich war.'],
        ['f', 'Ich ___ früher viel Verantwortung. (haben)', 'hatte', 'ich hatte.'],
        ['f', 'Ich ___ zuerst Deutsch lernen. (müssen)', 'musste', 'müssen → musste (no umlaut).'],
        ['f', '___ Sie in Deutschland schon arbeiten? (können)', 'Konnten', 'Sie konnten.'],
        ['f', 'Wir ___ gestern im Kino. (sein)', 'waren', 'wir waren.'],
        ['f', '___ du gestern keine Zeit? (haben)', 'Hattest', 'du hattest.'],
        ['f', 'Er ___ nur als Pflegehelfer arbeiten. (dürfen)', 'durfte', 'dürfen → durfte.'],
        ['f', 'Ihr ___ sehr nett. (sein)', 'wart', 'ihr wart.'],
        ['m', 'Yesterday I was ill.', 'Gestern war ich krank.|Gestern bin ich krank.|Gestern hatte ich krank.', 0, 'sein → war.'],
        ['m', 'Ich … nicht kommen. Ich war krank.', 'konnte|könnte|kann', 0, 'Past: konnte.'],
        ['o', 'musste|ich|viele Formulare|ausfüllen', 'Ich musste viele Formulare ausfüllen', 'Modal second, infinitive at the end.'],
        ['t', 'I had little money.', 'Ich hatte wenig Geld', 'haben → hatte.']],
      extra: [
        ['f', 'Sie (they) ___ keine Erfahrung. (haben)', 'hatten', 'sie hatten.'],
        ['f', 'Wo ___ du am Wochenende? (sein)', 'warst', 'du warst.'],
        ['f', 'Wir ___ lange warten. (müssen)', 'mussten', 'wir mussten.'],
        ['f', 'Ich ___ eigentlich Ärztin werden. (wollen)', 'wollte', 'wollen → wollte.'],
        ['f', 'Die Arbeit ___ anstrengend. (sein)', 'war', 'sie war.'],
        ['f', '___ ihr gestern Urlaub? (haben)', 'Hattet', 'ihr hattet.'],
        ['f', 'Er ___ am Montag nicht arbeiten. Er war krank. (können)', 'konnte', 'er konnte.'],
        ['f', 'Du ___ den Lebenslauf bis Freitag schicken. (sollen)', 'solltest', 'du solltest.'],
        ['m', 'Last year we were in Berlin.', 'Letztes Jahr waren wir in Berlin.|Letztes Jahr sind wir in Berlin.|Letztes Jahr hatten wir in Berlin.', 0, 'sein → waren.'],
        ['m', 'Ich … keine Zeit.', 'hatte|hattet|habte', 0, 'ich hatte.'],
        ['m', 'Wir … nicht rauchen. (were not allowed)', 'durften|dürften|darften', 0, 'dürfen → durften.'],
        ['o', 'war|es|am Anfang|schwer', 'Am Anfang war es schwer||Es war am Anfang schwer', 'Verb second.'],
        ['o', 'konnte|nicht|ich|gut Deutsch', 'Ich konnte nicht gut Deutsch', 'konnte in position 2.'],
        ['t', 'We had to wait.', 'Wir mussten warten', 'müssen → mussten.'],
        ['t', 'Where were you? (informal)', 'Wo warst du', 'du warst.']],
      trans: [['I was an accountant.', 'Ich war Buchhalterin|Ich war Buchhalter'], ['I had a lot of work.', 'Ich hatte viel Arbeit'], ['I had to learn German first.', 'Ich musste zuerst Deutsch lernen'],
        ['We couldn\'t come.', 'Wir konnten nicht kommen'], ['Were you ill? (informal)', 'Warst du krank'], ['He wanted to work in Leipzig.', 'Er wollte in Leipzig arbeiten']] },
    { id: 'perfektrev', short: 'Perfect: review', ecat: 'Verb forms', title: 'Perfekt review: haben or sein, ge- or no ge-?', goal: 'Bring it together: choose haben or sein and build the right participle.',
      target: 'habe hat haben bin ist sind gemacht gearbeitet beworben bekommen gesucht gegangen gekommen gefahren geblieben gedauert übersetzt',
      body: `<h3>1 · Choose the helper</h3>
<table><tr><th>sein</th><th>haben</th></tr><tr><td>movement A → B: gehen, fahren, kommen, fliegen</td><td>almost everything else</td></tr>
<tr><td>change: aufstehen, einschlafen, werden</td><td>verbs with an object: Ich habe den Brief geschrieben.</td></tr>
<tr><td>bleiben, sein, passieren</td><td>reflexive verbs: Ich habe mich beworben.</td></tr></table>
<h3>2 · Build the participle</h3>
<table><tr><th>type</th><th>example</th></tr>
<tr><td>regular: ge- … -t</td><td>suchen → gesucht, arbeiten → gearbeitet</td></tr>
<tr><td>irregular: ge- … -en</td><td>schreiben → geschrieben, kommen → gekommen</td></tr>
<tr><td>separable: ge in the middle</td><td>ausfüllen → ausgefüllt, anfangen → angefangen</td></tr>
<tr><td>no ge-: be-, ver-, er-, ent-, -ieren</td><td>bekommen, sich bewerben → beworben, übersetzen → übersetzt, studieren → studiert</td></tr></table>
<h3>3 · Word order</h3>
<p>Helper in position 2, participle at the end: <i>Ich <b>habe</b> mich bei einer Firma in Leipzig <b>beworben</b>.</i> In a question: <i>Wann <b>bist</b> du nach Deutschland <b>gekommen</b>?</i></p>`,
      ex: [
        ['f', 'Ich ___ mich bei einer Steuerkanzlei beworben. (haben/sein)', 'habe', 'Reflexive verbs: haben.'],
        ['f', 'Sie ___ vor einem Jahr nach Deutschland gekommen. (haben/sein)', 'ist', 'kommen: movement → sein.'],
        ['f', 'Ich habe eine Zusage ___. (bekommen)', 'bekommen', 'be-: no ge-.'],
        ['f', 'Das hat sechs Monate ___. (dauern)', 'gedauert', 'Regular: gedauert.'],
        ['f', 'Wir haben das Formular ___. (ausfüllen)', 'ausgefüllt', 'Separable: aus-ge-füllt.'],
        ['f', 'Er hat Informatik ___. (studieren)', 'studiert', '-ieren: no ge-.'],
        ['f', 'Ich ___ gestern lange im Büro geblieben. (haben/sein)', 'bin', 'bleiben → sein.'],
        ['f', 'Hast du den Lebenslauf schon ___? (schreiben)', 'geschrieben', 'schreiben → geschrieben.'],
        ['m', 'Wann … die Arbeit angefangen?', 'hat|ist|haben', 0, 'anfangen (an activity) → haben.'],
        ['m', 'Meine Zeugnisse sind …', 'übersetzt|geübersetzt|übergesetzt', 0, 'über- (inseparable): no ge-.'],
        ['o', 'bin|ich|nach Leipzig|gezogen|2024', 'Ich bin 2024 nach Leipzig gezogen||2024 bin ich nach Leipzig gezogen', 'ziehen (move house) → sein.'],
        ['t', 'I applied for a job.', 'Ich habe mich um eine Stelle beworben|Ich habe mich für eine Stelle beworben|Ich habe mich auf eine Stelle beworben', 'sich bewerben → habe mich beworben.']],
      extra: [
        ['f', 'Er ___ um sieben Uhr ins Büro gefahren. (haben/sein)', 'ist', 'fahren → sein.'],
        ['f', 'Wir ___ viel gearbeitet. (haben/sein)', 'haben', 'arbeiten → haben.'],
        ['f', 'Die Firma hat eine Buchhalterin ___. (suchen)', 'gesucht', 'Regular: gesucht.'],
        ['f', 'Ich habe meine Kollegin ___. (anrufen)', 'angerufen', 'Separable: an-ge-rufen.'],
        ['f', 'Was ist ___? (passieren)', 'passiert', 'passieren → ist passiert.'],
        ['f', 'Sie hat den Brief ___. (verstehen)', 'verstanden', 'ver-: no ge-; irregular -en.'],
        ['f', 'Ich bin früh ___. (aufstehen)', 'aufgestanden', 'auf-ge-standen.'],
        ['m', 'Wie lange … du in Syrien gearbeitet?', 'hast|bist|hat', 0, 'arbeiten → haben.'],
        ['m', 'Das Treffen … gut gelaufen.', 'ist|hat|haben', 0, 'laufen → sein (also: it went well).'],
        ['m', 'Ich habe die E-Mail …', 'bekommen|gebekommen|bekommt', 0, 'be-: no ge-.'],
        ['o', 'hast|du|das Formular|ausgefüllt', 'Hast du das Formular ausgefüllt', 'Yes/no question: helper first.'],
        ['o', 'ist|wann|er|angekommen', 'Wann ist er angekommen', 'ankommen → sein.'],
        ['t', 'I got a job offer.', 'Ich habe eine Zusage bekommen', 'bekommen.'],
        ['t', 'We stayed in the office.', 'Wir sind im Büro geblieben', 'bleiben → sein.'],
        ['t', 'Did you translate the references? (formal)', 'Haben Sie die Zeugnisse übersetzt', 'übersetzen → übersetzt.']],
      trans: [['I applied to a company.', 'Ich habe mich bei einer Firma beworben'], ['She came to Germany a year ago.', 'Sie ist vor einem Jahr nach Deutschland gekommen'], ['That took six months.', 'Das hat sechs Monate gedauert'],
        ['Did you fill in the form? (informal)', 'Hast du das Formular ausgefüllt'], ['We worked a lot.', 'Wir haben viel gearbeitet'], ['He stayed at home.', 'Er ist zu Hause geblieben']] },
    { id: 'seitvor', short: 'seit and vor', ecat: 'Numbers & time', title: 'seit einem Jahr, vor einem Jahr: since and ago', goal: 'Say how long something has been going on (seit + present) and when it happened (vor + past).',
      target: 'seit vor einem einer drei zwei jahren monaten wochen tagen',
      body: `<h3>1 · seit + present tense: it is still true</h3>
<p><i>Ich wohne <b>seit</b> einem Jahr in Leipzig.</i> = I have lived in Leipzig for a year (and still do). English uses "have been"; German uses the <b>present</b>.</p>
<h3>2 · vor + past: it happened then</h3>
<p><i>Ich bin <b>vor</b> einem Jahr nach Leipzig gekommen.</i> = I came to Leipzig a year ago.</p>
<h3>3 · Both take the dative</h3>
<table class="conj"><tr><th></th><th>one</th><th>plural</th></tr>
<tr><td>das Jahr</td><td>seit / vor einem Jahr</td><td>seit / vor drei Jahr<b>en</b></td></tr>
<tr><td>der Monat</td><td>seit / vor einem Monat</td><td>seit / vor zwei Monat<b>en</b></td></tr>
<tr><td>die Woche</td><td>seit / vor einer Woche</td><td>seit / vor vier Woche<b>n</b></td></tr>
<tr><td>der Tag</td><td>seit / vor einem Tag</td><td>seit / vor fünf Tage<b>n</b></td></tr></table>
<h3>4 · Questions</h3>
<p><i><b>Seit wann</b> / <b>Wie lange</b> arbeiten Sie hier? – Seit März. / Seit drei Monaten.</i> <i><b>Wann</b> sind Sie gekommen? – Vor zwei Jahren.</i></p>`,
      ex: [
        ['f', 'Ich bin ___ einem Jahr nach Deutschland gekommen. (ago)', 'vor', 'Past event → vor.'],
        ['f', '___ sechs Monaten mache ich einen Deutschkurs. (for)', 'Seit', 'Still going on → seit.'],
        ['f', 'Ich arbeite seit zwei ___ als Krankenpfleger. (Jahr)', 'Jahren', 'Dative plural: Jahren.'],
        ['f', 'Wir wohnen seit drei ___ hier. (Woche)', 'Wochen', 'Dative plural: Wochen.'],
        ['f', 'Vor ___ Woche habe ich mich beworben. (eine)', 'einer', 'die Woche → einer (dative).'],
        ['f', '___ wann sind Sie in Deutschland?', 'Seit', 'Seit wann …?'],
        ['f', 'Ich lerne seit einem ___ Deutsch. (Monat)', 'Monat', 'Singular: einem Monat.'],
        ['m', 'I have lived here for two years.', 'Ich wohne seit zwei Jahren hier.|Ich habe seit zwei Jahren hier gewohnt.|Ich wohne vor zwei Jahren hier.', 0, 'seit + present.'],
        ['m', 'I came here two years ago.', 'Ich bin vor zwei Jahren hierher gekommen.|Ich komme seit zwei Jahren.|Ich bin seit zwei Jahren gekommen.', 0, 'vor + past.'],
        ['m', 'Wie lange arbeiten Sie schon hier?', 'Seit fünf Monaten.|Vor fünf Monaten.|Fünf Monaten.', 0, 'Wie lange …? → seit.'],
        ['o', 'seit|wohne|ich|einem Jahr|in Leipzig', 'Ich wohne seit einem Jahr in Leipzig||Seit einem Jahr wohne ich in Leipzig', 'seit + present.'],
        ['t', 'I have been working here for three months.', 'Ich arbeite seit drei Monaten hier|Seit drei Monaten arbeite ich hier', 'seit + present.']],
      extra: [
        ['f', 'Er hat ___ drei Tagen angerufen. (ago)', 'vor', 'Past → vor.'],
        ['f', 'Sie ist ___ Montag krank. (since)', 'seit', 'seit Montag.'],
        ['f', 'Vor zehn ___ war ich in Berlin. (Tag)', 'Tagen', 'Dative plural: Tagen.'],
        ['f', 'Ich kenne ihn seit ___ Jahr. (ein)', 'einem', 'das Jahr → einem.'],
        ['f', 'Wann hast du die Prüfung gemacht? – ___ einem Monat.', 'Vor', 'Wann? → vor.'],
        ['f', 'Wie ___ wohnst du schon hier?', 'lange', 'Wie lange …?'],
        ['m', 'Seit wann hast du Fieber?', 'Seit gestern.|Vor gestern.|Gestern seit.', 0, 'seit gestern.'],
        ['m', 'Wir haben … zwei Wochen geheiratet.', 'vor|seit|in', 0, 'Past event → vor.'],
        ['m', 'Ich habe … einer Woche Urlaub. (still on holiday)', 'seit|vor|bis', 0, 'Still going on → seit.'],
        ['o', 'vor|habe|ich|zwei Jahren|angefangen', 'Ich habe vor zwei Jahren angefangen||Vor zwei Jahren habe ich angefangen', 'vor + past.'],
        ['o', 'seit|lernst|wann|du|Deutsch', 'Seit wann lernst du Deutsch', 'Seit wann …?'],
        ['t', 'I have known her for a year.', 'Ich kenne sie seit einem Jahr', 'seit + present.'],
        ['t', 'He called an hour ago.', 'Er hat vor einer Stunde angerufen', 'vor + past.'],
        ['t', 'How long have you lived here? (informal)', 'Wie lange wohnst du schon hier|Seit wann wohnst du hier|Wie lange wohnst du hier', 'present tense.']],
      trans: [['I have lived in Leipzig for a year.', 'Ich wohne seit einem Jahr in Leipzig|Seit einem Jahr wohne ich in Leipzig'], ['I came to Germany two years ago.', 'Ich bin vor zwei Jahren nach Deutschland gekommen|Vor zwei Jahren bin ich nach Deutschland gekommen'],
        ['Since when have you been in Germany? (formal)', 'Seit wann sind Sie in Deutschland'], ['She has been ill since Monday.', 'Sie ist seit Montag krank'], ['I applied a week ago.', 'Ich habe mich vor einer Woche beworben'], ['We have been learning German for six months.', 'Wir lernen seit sechs Monaten Deutsch']] }
  ],
  roleplay: { title: 'A meeting at the employment agency', role: 'You are Frau Schröder, an adviser at the Agentur für Arbeit in Leipzig. Ask the learner what job they are looking for, what they did before (and where, and for how long), since when they have been in Germany, whether their qualifications are recognised, and if they want full or part time. Suggest one job and tell them what documents to send. Use Sie.', start: 'Guten Tag! Bitte nehmen Sie Platz. Was kann ich für Sie tun?' },
  writing: { title: 'My working life', prompt: 'Schreiben Sie einen kurzen Text über Ihre Arbeit (6–7 Sätze): Was waren Sie früher? Wo und wie lange haben Sie gearbeitet? Was machen Sie jetzt, seit wann? Was möchten Sie in Zukunft machen?',
    model: 'Früher war ich Buchhalterin in Damaskus. Ich habe acht Jahre bei einer großen Firma gearbeitet und hatte viel Verantwortung. Vor einem Jahr bin ich nach Deutschland gekommen. Am Anfang konnte ich nicht arbeiten, ich musste zuerst Deutsch lernen. Seit sechs Monaten mache ich einen Deutschkurs. Jetzt suche ich eine Stelle in Teilzeit. In Zukunft möchte ich wieder als Buchhalterin arbeiten.',
    rubric: [['I said what I was before (war, hatte).', 'I said how long I worked (… Jahre).', 'I used vor correctly once (vor einem Jahr …).', 'I used seit + present once (seit … lerne/arbeite ich).', 'I said what I want to do in the future.'], 'Use konnte or musste once.'] },
  transfer: { title: 'Calling about a job advert', who: 'Herr Meier, the owner of a café',
    sit: 'You saw an advert: a café in Leipzig is looking for staff, part time, also at the weekend. You call the number in the advert.',
    goals: ['Say who you are and why you are calling', 'Talk about your experience (what, where, how long)', 'Agree on a day and time for an interview'],
    open: 'Café am Markt, Meier, guten Tag.',
    twist: 'Können Sie vielleicht schon morgen um zehn zu einem Gespräch kommen?',
    m1: 'Guten Tag, Herr Meier. Mein Name ist Amira Haddad. Ich rufe wegen Ihrer Anzeige an. Sie suchen eine Aushilfe, richtig?',
    m2: 'Morgen um zehn habe ich leider Deutschkurs. Ginge es auch um 14 Uhr? Was soll ich mitbringen?',
    conv: [[0, 'Café am Markt, Meier, guten Tag.', 'Café am Markt, Meier speaking, hello.'],
      [1, 'Guten Tag, Herr Meier. Mein Name ist Amira Haddad. Ich rufe wegen Ihrer Anzeige an.', 'Hello, Mr Meier. My name is Amira Haddad. I\'m calling about your advert.'],
      [0, 'Ah ja, wir suchen eine Aushilfe. Haben Sie schon in einem Café gearbeitet?', 'Ah yes, we\'re looking for a temporary worker. Have you worked in a café before?'],
      [1, 'Ja, in Syrien habe ich zwei Jahre in einem Restaurant gearbeitet.', 'Yes, in Syria I worked in a restaurant for two years.'],
      [0, 'Sehr gut. Und seit wann sind Sie in Leipzig?', 'Very good. And since when have you been in Leipzig?'],
      [1, 'Ich wohne seit einem Jahr in Leipzig.', 'I\'ve lived in Leipzig for a year.'],
      [0, 'Können Sie auch am Wochenende arbeiten?', 'Can you also work at the weekend?'],
      [1, 'Ja, am Wochenende habe ich Zeit. Wie viele Stunden sind es pro Woche?', 'Yes, I\'m free at the weekend. How many hours a week is it?'],
      [0, 'Etwa fünfzehn Stunden. Wir zahlen 13,50 Euro pro Stunde.', 'About fifteen hours. We pay 13.50 euros an hour.'],
      [1, 'Das passt gut. Wann kann ich mich vorstellen?', 'That suits me well. When can I come for an interview?'],
      [0, 'Können Sie vielleicht schon morgen um zehn kommen?', 'Could you maybe come tomorrow at ten?'],
      [1, 'Morgen um zehn habe ich leider Deutschkurs. Geht es auch um 14 Uhr?', 'Unfortunately I have my German course tomorrow at ten. Is 2 pm possible too?'],
      [0, 'Ja, 14 Uhr ist auch gut.', 'Yes, 2 pm is fine too.'],
      [1, 'Super! Soll ich etwas mitbringen?', 'Great! Should I bring anything?'],
      [0, 'Bringen Sie bitte Ihren Lebenslauf mit. Bis morgen, Frau Haddad!', 'Please bring your CV. See you tomorrow, Ms Haddad!']] },
  talk: {
    quick: [
      ['Was waren Sie von Beruf in Ihrem Land?', 'What was your job in your country?', 'Ich war Lehrerin. Ich habe zehn Jahre an einer Grundschule gearbeitet.'],
      ['Seit wann lernen Sie Deutsch?', 'Since when have you been learning German?', 'Ich lerne seit einem Jahr Deutsch, seit drei Monaten jeden Tag.'],
      ['Was möchten Sie in Deutschland arbeiten?', 'What would you like to work as in Germany?', 'Ich möchte als Erzieherin in einer Kita arbeiten.']],
    twist: { say: 'Oh, Entschuldigung, ich sehe gerade: Die Stelle bei der Steuerkanzlei ist schon weg. Aber es gibt eine Stelle als Bürokraft in Vollzeit.', en: 'Oh, sorry, I\'ve just seen: the job at the tax office is already gone. But there is a full-time job as an office worker.', opts: [
      ['Vollzeit ist sogar besser für mich. Was muss ich da machen?', true, 'You react positively and ask a question.'],
      ['Schade. Gibt es vielleicht auch eine Stelle als Buchhalterin bei einer anderen Firma?', true, 'You ask for an alternative.'],
      ['Gut, dann schicke ich meinen Lebenslauf an die Steuerkanzlei.', false, 'That job is gone: react to the change.']] },
    talk: { who: 'Frau Schröder from the employment agency', start: 'a', nodes: {
      a: ['Guten Tag! Was für eine Arbeit suchen Sie?', 'Hello! What kind of work are you looking for?', 'Ich suche eine Stelle als Buchhalterin.',
        [[['stelle', 'arbeit', 'job', 'als', 'suche'], 'Gut. Was haben Sie früher gemacht?', 'Good. What did you do before?', 'b']], 0],
      b: ['Was haben Sie früher gemacht?', 'What did you do before?', 'Ich war acht Jahre Buchhalterin in Syrien.',
        [[['war', 'habe', 'gearbeitet', 'jahre', 'firma'], 'Das ist eine gute Erfahrung. Seit wann sind Sie in Deutschland?', 'That\'s good experience. Since when have you been in Germany?', 'c'],
         [['nichts', 'keine', 'studiert', 'schule', 'student'], 'Kein Problem. Seit wann sind Sie in Deutschland?', 'No problem. Since when have you been in Germany?', 'c']], 0],
      c: ['Seit wann sind Sie in Deutschland?', 'Since when have you been in Germany?', 'Ich bin seit einem Jahr in Deutschland.',
        [[['seit', 'vor', 'jahr', 'jahren', 'monat', 'monaten'], 'Und Ihr Deutsch ist schon gut! Möchten Sie Vollzeit oder Teilzeit arbeiten?', 'And your German is already good! Would you like to work full time or part time?', 'd']], 0],
      d: ['Vollzeit oder Teilzeit?', 'Full time or part time?', 'Am liebsten Vollzeit.',
        [[['vollzeit', 'ganz', 'vierzig'], 'Gut, ich habe hier eine Stelle in Vollzeit. Schicken Sie bitte Ihren Lebenslauf.', 'Good, I have a full-time job here. Please send your CV.', 'z'],
         [['teilzeit', 'halb', 'kinder', 'kurs'], 'Gut, ich habe hier eine Stelle in Teilzeit. Schicken Sie bitte Ihren Lebenslauf.', 'Good, I have a part-time job here. Please send your CV.', 'z']], 0],
      z: ['Viel Erfolg!', 'Good luck!'] } },
    chunks: [['Ich suche eine Stelle als …', 'I\'m looking for a job as …', 'saying what you want'], ['Ich habe … Jahre als … gearbeitet.', 'I worked as … for … years.', 'talking about experience'], ['Ich rufe wegen Ihrer Anzeige an.', 'I\'m calling about your advert.', 'starting a call'], ['Seit wann …? / Wie lange …?', 'Since when …? / How long …?', 'asking about time'], ['Wann kann ich mich vorstellen?', 'When can I come for an interview?', 'arranging an interview'], ['Was soll ich mitbringen?', 'What should I bring?', 'asking for documents']]
  },
  task: ['write', 'I can reply to a job advert with a short e-mail.', 'You read an advert: "Bäckerei Schmidt sucht Verkäufer/in, 20 Std./Woche, auch Samstag." Write a short e-mail.', ['Say who you are and which job you are writing about', 'Say what experience you have (where, how long)', 'Say when you can work and ask for an interview'], 'Sehr geehrte Damen und Herren, ich interessiere mich für die Stelle als Verkäuferin in Ihrer Bäckerei. Ich heiße Amira Haddad und wohne seit einem Jahr in Leipzig. In Syrien habe ich zwei Jahre in einem Geschäft gearbeitet. Ich kann vormittags und auch am Samstag arbeiten. Ich freue mich auf ein Gespräch. Mit freundlichen Grüßen, Amira Haddad'],
  episode: { title: 'Ein Lehrer im Keller', text: 'Sam bringt Herrn Yilmaz den grünen Füller zurück. Er wohnt im Erdgeschoss, neben dem Keller. Die Tür ist offen. Im Zimmer stehen viele Bücher: deutsche Romane, Wörterbücher und Grammatikbücher.\n„Lesen Sie das alles?", fragt Sam. Herr Yilmaz lächelt. „Ich war früher Deutschlehrer in Izmir. Zwanzig Jahre lang. Ich hatte immer große Klassen." „Und warum sind Sie jetzt Hausmeister?" „Vor zehn Jahren bin ich nach Leipzig gekommen. Mein Abschluss war hier nicht gültig. Ich konnte nicht als Lehrer arbeiten. Und ich spreche nicht gern. Ich bin zu schüchtern."\nAuf dem Tisch liegt ein Heft. Sam sieht einen Satz in grüner Tinte: „Für Frau Murphy: Der Hof ist im Winter glatt."',
    gloss: { 'bringt … zurück': 'brings back', erdgeschoss: 'ground floor', offen: 'open', zimmer: 'room', bücher: 'books', romane: 'novels', wörterbücher: 'dictionaries', grammatikbücher: 'grammar books', deutschlehrer: 'German teacher', izmir: 'Izmir (city in Turkey)', klassen: 'classes', hausmeister: 'caretaker', gültig: 'valid', schüchtern: 'shy', satz: 'sentence', glatt: 'slippery, icy' },
    qs: [['What was Herr Yilmaz\'s job in Izmir?', 'German teacher|Caretaker|Bookseller', 0], ['Why couldn\'t he work as a teacher in Germany?', 'His qualification was not valid here|He didn\'t want to|He was too old', 0], ['What is written in his notebook?', 'A note for Sam about the icy courtyard|His shopping list|A letter to Frau Becker', 0]] },
  play: { who: 'Herr Yilmaz', hint: 'Herr Yilmaz talks a little about Izmir: the sea, his students, his father who gave him the green fountain pen on his first day as a teacher. When Sam asks about the notes he says only: "Ein Lehrer hört nie auf zu lehren." (A teacher never stops teaching.)', clue: 'Herr Yilmaz war zwanzig Jahre Deutschlehrer. In seinem Heft steht ein Satz für Frau Murphy – in grüner Tinte.', q: 'Was sagst du zu Herrn Yilmaz?', a: [['„Sie haben die Zettel geschrieben, oder?"', 'Herr Yilmaz wird rot. Er sagt nichts, aber er nickt ganz leicht. Dann bittet er dich: „Bitte sagen Sie es noch niemandem."'], ['„Sie könnten wieder Lehrer sein. Haben Sie es mit einer Anerkennung versucht?"', 'Herr Yilmaz schüttelt den Kopf. „Vor zehn Jahren war das zu schwer." Er sieht nachdenklich aus.']] },
  gloss: { haddad: '(name)', schröder: '(name)', 'nehmen sie platz': 'take a seat', genau: 'exactly', syrien: 'Syria', acht: 'eight', großen: 'big', dabei: 'with you', deutsch: 'German', konnten: 'could (können)', musste: 'had to (müssen)', hatte: 'had (haben)', steuerkanzlei: 'tax adviser\'s office', dreißig: 'thirty', 'pro woche': 'per week', klingt: 'sounds', freitag: 'Friday' },
  dictation: [['Ich suche eine Stelle als Buchhalterin.', 'I\'m looking for a job as an accountant.'], ['Früher war ich Krankenpfleger in Porto.', 'I used to be a nurse in Porto.'], ['Ich wohne seit einem Jahr in Leipzig.', 'I have lived in Leipzig for a year.'], ['Ich musste zuerst Deutsch lernen.', 'I had to learn German first.']]
});

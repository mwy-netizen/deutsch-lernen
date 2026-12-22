/* Unit 31 · Mietrecht und Beschwerden (B1). All German is original, written for this course. */
NL.addUnit({
  id: 'u31', level: 'B1', title: 'Mietrecht und Beschwerden', en: 'Tenancy law and complaints', boss: '✉️',
  goal: 'Write a formal complaint letter, talk about what should have happened (hätte … sollen) and what would have been different (wenn ich … gewusst hätte), and understand basic tenants\' rights.',
  culture: "German tenancy law protects tenants quite strongly. The landlord must repair defects (Mängel) such as broken heating, mould caused by the building or a leaking roof. You must report the defect in writing and give a reasonable deadline. If nothing happens, you may in some cases reduce the rent (Mietminderung) – but get advice first, because a wrong reduction can lead to problems. A rent increase must be justified and is limited. The deposit (Kaution) is at most three months' basic rent and must be paid back after you move out, minus justified costs. Tenants' associations (Mietervereine) give legal advice for a small annual fee. Important letters should be sent so that you can prove they arrived – by registered post (Einschreiben) or delivered in person with a witness.",
  dialogue: { id: 'schimmel', title: 'At the tenants\' association: a mould problem', who: ['Herr Brandt', 'Nadia'], lines: [
    [0, 'Guten Tag, Frau Benali. Sie sind seit letzter Woche Mitglied bei uns im Mieterverein. Worum geht es?'],
    [1, 'Guten Tag. In meinem Schlafzimmer ist seit dem Winter Schimmel an der Wand. Er wird immer größer, und mein Sohn hustet ständig.'],
    [0, 'Das klingt ernst. Haben Sie den Vermieter schon informiert?'],
    [1, 'Ja, ich habe ihn im Januar angerufen. Er hat gesagt, dass ich falsch lüfte und dass es meine Schuld ist.'],
    [0, 'Haben Sie ihm auch schriftlich Bescheid gegeben?'],
    [1, 'Nein, nur am Telefon. Ich wusste nicht, dass das wichtig ist.'],
    [0, 'Das hätten Sie besser schriftlich machen sollen. Ein Anruf lässt sich später nicht beweisen. Aber das können wir jetzt nachholen.'],
    [1, 'Wenn ich das früher gewusst hätte, hätte ich sofort einen Brief geschrieben.'],
    [0, 'Machen Sie sich keine Vorwürfe. Wie lüften Sie denn? Und wie heizen Sie?'],
    [1, 'Ich mache dreimal am Tag die Fenster ganz auf, jeweils zehn Minuten. Und die Heizung steht immer auf drei.'],
    [0, 'Das klingt richtig. Liegt das Schlafzimmer an einer Außenwand?'],
    [1, 'Ja, und die Wand ist im Winter immer ganz kalt. Der Nachbar unter mir hat das gleiche Problem.'],
    [0, 'Das ist ein wichtiger Hinweis. Dann liegt es wahrscheinlich an einer schlechten Dämmung, und das wäre ein Mangel der Wohnung, nicht Ihre Schuld.'],
    [1, 'Was soll ich jetzt machen?'],
    [0, 'Sie schreiben dem Vermieter eine Mängelanzeige: Sie beschreiben das Problem genau, schicken Fotos mit und setzen eine Frist von drei Wochen. Den Brief schicken Sie per Einschreiben.'],
    [1, 'Und wenn er wieder nichts macht?'],
    [0, 'Dann prüfen wir, ob Sie die Miete mindern können. Aber bitte mindern Sie nicht einfach selbst. Das sollten Sie nur nach einer Beratung tun.'],
    [1, 'Verstanden. Ich hätte nicht gedacht, dass man als Mieterin so viele Rechte hat.'],
    [0, 'Viele wissen das nicht. Hier ist ein Musterbrief. Wenn Sie ihn ausgefüllt haben, schauen wir ihn zusammen an, bevor Sie ihn abschicken.'],
    [1, 'Vielen Dank. Das hätte ich ohne Ihre Hilfe nicht geschafft.']],
    qs: [["What is the problem in Nadia's flat?", "Mould on the bedroom wall|A broken heater|Noise from the neighbours", 0], ["What mistake did Nadia make?", "She only told the landlord by phone|She didn't air the room|She reduced the rent", 0],
      ["Why is it probably not Nadia's fault?", "The outer wall is badly insulated and the neighbour has the same problem|She heats too much|The landlord said so", 0], ["What should she NOT do on her own?", "Reduce the rent|Take photos|Write a letter", 0]],
    qsDE: [["Was ist das Problem in Nadias Wohnung?", "Schimmel an der Wand im Schlafzimmer|Eine kaputte Heizung|Lärm von den Nachbarn"], ["Welchen Fehler hat Nadia gemacht?", "Sie hat den Vermieter nur angerufen|Sie hat nicht gelüftet|Sie hat die Miete gemindert"],
      ["Warum ist es wahrscheinlich nicht Nadias Schuld?", "Die Außenwand ist schlecht gedämmt, und der Nachbar hat das gleiche Problem|Sie heizt zu viel|Der Vermieter hat es gesagt"], ["Was soll sie NICHT allein machen?", "Die Miete mindern|Fotos machen|Einen Brief schreiben"]] },
  text: { id: 'maengelanzeige', title: 'Musterbrief: Mängelanzeige', text: `Nadia Benali
Lindenweg 7, 34117 Kassel
Herrn Klaus Meier
Hausverwaltung Meier
Wilhelmstraße 20, 34117 Kassel
Kassel, 12. Februar 2026
Mängelanzeige für die Wohnung Lindenweg 7, 2. OG links
Sehr geehrter Herr Meier,
hiermit teile ich Ihnen mit, dass in meiner Wohnung ein erheblicher Mangel besteht. Seit Dezember 2025 bildet sich im Schlafzimmer an der Außenwand Schimmel. Die betroffene Fläche ist inzwischen etwa einen Quadratmeter groß. Fotos lege ich diesem Schreiben bei.
Bereits am 15. Januar habe ich Sie telefonisch über das Problem informiert. Leider ist seitdem nichts passiert. Ich lüfte und heize regelmäßig und richtig. Da der Mieter in der Wohnung unter mir das gleiche Problem hat, gehe ich davon aus, dass die Ursache in der Bausubstanz liegt.
Der Schimmel stellt eine Gefahr für die Gesundheit dar. Mein Sohn leidet seit Wochen unter Husten.
Ich fordere Sie daher auf, den Mangel bis zum 5. März 2026 fachgerecht zu beseitigen. Bitte teilen Sie mir einen Termin mit, an dem ein Handwerker die Wand begutachten kann.
Sollte der Mangel bis zu diesem Datum nicht beseitigt sein, behalte ich mir weitere rechtliche Schritte vor, insbesondere eine Minderung der Miete.
Mit freundlichen Grüßen
Nadia Benali
Anlage: 6 Fotos`,
    easy: `Sehr geehrter Herr Meier,
in meiner Wohnung gibt es ein großes Problem. Seit Dezember ist im Schlafzimmer Schimmel an der Wand. Er ist jetzt etwa einen Quadratmeter groß. Ich schicke Ihnen Fotos.
Ich habe Sie schon am 15. Januar angerufen, aber es ist nichts passiert. Ich lüfte und heize richtig. Mein Nachbar unter mir hat das gleiche Problem. Ich glaube, das Haus hat einen Fehler.
Der Schimmel ist schlecht für die Gesundheit. Mein Sohn hustet seit Wochen.
Bitte reparieren Sie die Wand bis zum 5. März. Bitte nennen Sie mir einen Termin für einen Handwerker.
Wenn die Wand bis dahin nicht repariert ist, mache ich weitere Schritte, zum Beispiel eine Mietminderung.
Mit freundlichen Grüßen
Nadia Benali`,
    gloss: 'mängelanzeige:notice of defects;og:upper floor;hiermit:hereby;teile … mit:inform;erheblicher:considerable;mangel:defect;besteht:exists;bildet sich:is forming;schimmel:mould;außenwand:outer wall;betroffene:affected;fläche:area;inzwischen:meanwhile;quadratmeter:square metre;lege … bei:enclose;schreiben:letter;bereits:already;telefonisch:by phone;da:since, as;gehe … davon aus:assume;ursache:cause;bausubstanz:building fabric;stellt … dar:represents;gefahr:danger;leidet unter:suffers from;fordere … auf:request;daher:therefore;fachgerecht:professionally;beseitigen:remove, fix;begutachten:inspect;sollte:should (if);behalte mir … vor:reserve the right to;rechtliche:legal;insbesondere:in particular;minderung:reduction;anlage:enclosure',
    qs: [["When did the mould start?", "In December 2025|In January 2026|In March 2026", 0], ["What does Nadia enclose with the letter?", "Six photos|A doctor's note|A rent cheque", 0],
      ["What deadline does she set?", "5 March 2026|15 January 2026|End of the year", 0], ["What will she possibly do if nothing happens?", "Reduce the rent|Move out immediately|Call the police", 0]],
    qsDE: [["Seit wann gibt es den Schimmel?", "Seit Dezember 2025|Seit Januar 2026|Seit März 2026"], ["Was legt Nadia dem Brief bei?", "Sechs Fotos|Ein Attest|Einen Scheck"],
      ["Welche Frist setzt sie?", "Den 5. März 2026|Den 15. Januar 2026|Das Jahresende"], ["Was macht sie vielleicht, wenn nichts passiert?", "Die Miete mindern|Sofort ausziehen|Die Polizei rufen"]] },
  words: `der Mieterverein|tenants' association|Sie sind seit letzter Woche Mitglied bei uns im [Mieterverein].|You've been a member of our tenants' association since last week.
der Schimmel|mould|In meinem Schlafzimmer ist seit dem Winter [Schimmel] an der Wand.|There's been mould on the wall in my bedroom since the winter.
ernst|serious|Das klingt [ernst].|That sounds serious.
der Vermieter|landlord|Haben Sie den [Vermieter] schon informiert?|Have you already informed the landlord?
lüften|to air, to ventilate|Er hat gesagt, dass ich falsch [lüfte] und dass es meine Schuld ist.|He said that I air the room wrongly and that it's my fault.
die Schuld|fault, guilt|Er hat gesagt, dass ich falsch lüfte und dass es meine [Schuld] ist.|He said that I air the room wrongly and that it's my fault.
schriftlich|in writing|Haben Sie ihm auch [schriftlich] Bescheid gegeben?|Did you also let him know in writing?
beweisen|to prove|Ein Anruf lässt sich später nicht [beweisen].|A phone call can't be proved later.
nachholen|to catch up on, to do later|Aber das können wir jetzt [nachholen].|But we can do that now.
sich Vorwürfe machen|to blame oneself|[Machen] Sie sich keine [Vorwürfe].|Don't blame yourself.
heizen|to heat|Und wie [heizen] Sie?|And how do you heat?
jeweils|each time|Ich mache dreimal am Tag die Fenster ganz auf, [jeweils] zehn Minuten.|I open the windows wide three times a day, ten minutes each time.
die Außenwand|outer wall|Liegt das Schlafzimmer an einer [Außenwand]?|Is the bedroom on an outer wall?
der Hinweis|clue, hint, note|Das ist ein wichtiger [Hinweis].|That's an important clue.
liegen an|to be due to|Dann [liegt] es wahrscheinlich [an] einer schlechten Dämmung|Then it's probably due to poor insulation
die Dämmung|insulation|Dann liegt es wahrscheinlich an einer schlechten [Dämmung]|Then it's probably due to poor insulation
der Mangel|defect|und das wäre ein [Mangel] der Wohnung, nicht Ihre Schuld.|and that would be a defect of the flat, not your fault.
eine Frist setzen|to set a deadline|und [setzen] eine [Frist] von drei Wochen.|and set a deadline of three weeks.
die Miete mindern|to reduce the rent|Dann prüfen wir, ob Sie die [Miete] [mindern] können.|Then we'll check whether you can reduce the rent.
der Musterbrief|template letter|Hier ist ein [Musterbrief].|Here's a template letter.
mitteilen|to inform, to notify|hiermit [teile] ich Ihnen [mit], dass in meiner Wohnung ein erheblicher Mangel besteht.|I hereby inform you that there is a considerable defect in my flat.
erheblich|considerable|dass in meiner Wohnung ein [erheblicher] Mangel besteht.|that there is a considerable defect in my flat.
betroffen|affected|Die [betroffene] Fläche ist inzwischen etwa einen Quadratmeter groß.|The affected area is now about one square metre.
inzwischen|meanwhile, by now|Die betroffene Fläche ist [inzwischen] etwa einen Quadratmeter groß.|The affected area is now about one square metre.
beilegen|to enclose|Fotos [lege] ich diesem Schreiben [bei].|I enclose photos with this letter.
bereits|already|[Bereits] am 15. Januar habe ich Sie telefonisch über das Problem informiert.|I already informed you of the problem by phone on 15 January.
davon ausgehen|to assume|gehe ich [davon] [aus], dass die Ursache in der Bausubstanz liegt.|I assume that the cause lies in the building fabric.
die Ursache|cause|dass die [Ursache] in der Bausubstanz liegt.|that the cause lies in the building fabric.
die Gefahr|danger|Der Schimmel stellt eine [Gefahr] für die Gesundheit dar.|The mould represents a danger to health.
leiden unter|to suffer from|Mein Sohn [leidet] seit Wochen [unter] Husten.|My son has been suffering from a cough for weeks.
auffordern|to request, to call on|Ich [fordere] Sie daher [auf], den Mangel bis zum 5. März 2026 fachgerecht zu beseitigen.|I therefore request that you professionally remedy the defect by 5 March 2026.
beseitigen|to remove, to remedy|den Mangel bis zum 5. März 2026 fachgerecht zu [beseitigen].|to professionally remedy the defect by 5 March 2026.
rechtlich|legal|behalte ich mir weitere [rechtliche] Schritte vor|I reserve the right to take further legal steps`,
  grammar: [
    { id: 'konj2vg', short: 'hätte gemacht, wäre gewesen', ecat: 'Verb forms', title: 'Wenn ich das gewusst hätte …: Konjunktiv II in the past', goal: 'Talk about unreal situations in the past – regrets and what would have been different – with hätte / wäre + participle.',
      target: 'hätte gewusst hätte geschrieben wäre gewesen wäre gekommen hätten',
      body: `<h3>1 · Unreal past = hätte / wäre + participle</h3>
<p>It didn't happen: <i>Wenn ich das früher <b>gewusst hätte</b>, <b>hätte</b> ich sofort einen Brief <b>geschrieben</b>.</i> (But I didn't know, so I didn't write.)</p>
<h3>2 · hätte or wäre? Same as Perfekt: haben → hätte, sein → wäre</h3>
<table><tr><th>Perfekt</th><th>Konjunktiv II past</th></tr>
<tr><td>Ich habe es gewusst.</td><td>Ich <b>hätte</b> es <b>gewusst</b>.</td></tr>
<tr><td>Er ist gekommen.</td><td>Er <b>wäre</b> gekommen.</td></tr>
<tr><td>Es ist besser gewesen.</td><td>Es <b>wäre</b> besser gewesen.</td></tr></table>
<h3>3 · Typical uses</h3>
<p>Regret: <i>Ich <b>hätte</b> nicht <b>gedacht</b>, dass …</i><br>Unreal condition: <i>Wenn der Vermieter reagiert <b>hätte</b>, <b>wäre</b> das nicht passiert.</i><br>Gratitude: <i>Das <b>hätte</b> ich ohne Ihre Hilfe nicht <b>geschafft</b>.</i><br>Wish: <i>Hätte ich das doch früher gewusst!</i></p>
<h3>4 · Word order</h3>
<p>Wenn-clause: participle + hätte/wäre at the end. Main clause: hätte/wäre second, participle at the end.</p>`,
      ex: [
        ['f', 'Wenn ich das früher gewusst ___, hätte ich einen Brief geschrieben.', 'hätte', 'wissen → haben → hätte.'],
        ['f', 'Wenn ich das früher gewusst hätte, ___ ich sofort einen Brief geschrieben.', 'hätte', 'schreiben → hätte.'],
        ['f', 'Ich hätte nicht ___, dass man so viele Rechte hat. (denken)', 'gedacht', 'Participle.'],
        ['f', 'Das hätte ich ohne Ihre Hilfe nicht ___. (schaffen)', 'geschafft', 'Participle.'],
        ['f', 'Wenn der Vermieter reagiert hätte, ___ das nicht passiert. (sein)', 'wäre', 'passieren → sein → wäre.'],
        ['f', 'Es ___ besser gewesen, schriftlich zu informieren. (sein)', 'wäre', 'wäre gewesen.'],
        ['f', 'Wenn wir früher losgefahren ___, wären wir pünktlich gewesen.', 'wären', 'losfahren → sein → wären.'],
        ['m', 'If I had had time, I would have come.', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.|Wenn ich Zeit hatte, würde ich kommen.|Wenn ich Zeit gehabt wäre, hätte ich gekommen.', 0, 'haben → hätte; kommen → wäre.'],
        ['m', 'I would have called you.', 'Ich hätte dich angerufen.|Ich wäre dich angerufen.|Ich hätte dich anrufen.', 0, 'hätte + participle.'],
        ['m', 'Hätte ich das doch … !', 'gewusst|wissen|gewissen', 0, 'Wish: hätte … gewusst.'],
        ['o', 'wenn|ich|das|gewusst hätte|hätte|ich|angerufen', 'Wenn ich das gewusst hätte, hätte ich angerufen', 'verb, verb.'],
        ['t', 'If I had known that, I would have written immediately.', 'Wenn ich das gewusst hätte, hätte ich sofort geschrieben|Wenn ich das gewusst hätte, hätte ich sofort einen Brief geschrieben', 'hätte … hätte.']],
      extra: [
        ['f', 'Ohne dich ___ ich den Termin vergessen.', 'hätte', 'vergessen → hätte.'],
        ['f', 'Wenn es nicht geregnet hätte, ___ wir spazieren gegangen.', 'wären', 'gehen → wären.'],
        ['f', 'Ich wäre gern ___. (mitkommen)', 'mitgekommen', 'mitkommen → mitgekommen.'],
        ['f', 'Wenn du mich gefragt ___, hätte ich dir geholfen.', 'hättest', 'du hättest.'],
        ['f', 'Das ___ nicht nötig gewesen.', 'wäre', 'wäre gewesen.'],
        ['f', 'Wir hätten den Brief per Einschreiben ___. (schicken)', 'geschickt', 'Participle.'],
        ['m', 'If the bus had come on time, I wouldn\'t have been late.', 'Wenn der Bus pünktlich gekommen wäre, wäre ich nicht zu spät gekommen.|Wenn der Bus pünktlich gekommen hätte, hätte ich nicht zu spät gekommen.|Wenn der Bus pünktlich kam, war ich nicht zu spät.', 0, 'kommen → wäre.'],
        ['m', 'She would have liked to stay.', 'Sie wäre gern geblieben.|Sie hätte gern geblieben.|Sie würde gern geblieben.', 0, 'bleiben → sein → wäre.'],
        ['m', 'Which expresses regret?', 'Ich hätte mehr lernen sollen.|Ich lerne mehr.|Ich habe mehr gelernt.', 0, 'Unreal past.'],
        ['o', 'ohne|Ihre Hilfe|hätte|ich|das|nicht|geschafft', 'Ohne Ihre Hilfe hätte ich das nicht geschafft', 'hätte second, participle last.'],
        ['o', 'wir|wären|gern|gekommen', 'Wir wären gern gekommen', 'wäre + participle.'],
        ['t', 'I wouldn\'t have thought that.', 'Das hätte ich nicht gedacht|Ich hätte das nicht gedacht', 'hätte gedacht.'],
        ['t', 'If you had called, I would have come. (informal)', 'Wenn du angerufen hättest, wäre ich gekommen', 'hättest … wäre.'],
        ['t', 'That would have been better.', 'Das wäre besser gewesen', 'wäre gewesen.']],
      trans: [['If I had known that earlier, I would have written a letter.', 'Wenn ich das früher gewusst hätte, hätte ich einen Brief geschrieben'], ['I wouldn\'t have thought that tenants have so many rights.', 'Ich hätte nicht gedacht, dass Mieter so viele Rechte haben|Ich hätte nicht gedacht, dass man als Mieter so viele Rechte hat'], ['I wouldn\'t have managed without your help. (formal)', 'Ohne Ihre Hilfe hätte ich das nicht geschafft|Das hätte ich ohne Ihre Hilfe nicht geschafft'],
        ['If the landlord had reacted, that wouldn\'t have happened.', 'Wenn der Vermieter reagiert hätte, wäre das nicht passiert'], ['It would have been better.', 'Es wäre besser gewesen|Das wäre besser gewesen'], ['We would have liked to come.', 'Wir wären gern gekommen']] },
    { id: 'modalvg', short: 'hätte … sollen', ecat: 'Verb forms', title: 'Das hätten Sie schriftlich machen sollen: modal verbs in the unreal past', goal: 'Say what someone should have / could have / would have had to do with hätte + infinitive + modal.',
      target: 'hätte machen sollen hätte anrufen können hätte warten müssen hätten sollen',
      body: `<h3>1 · Form: hätte + infinitive + modal infinitive</h3>
<p><i>Das <b>hätten</b> Sie besser schriftlich <b>machen sollen</b>.</i> (= you should have done it in writing – but you didn't)</p>
<table><tr><th>meaning</th><th>example</th></tr>
<tr><td>should have</td><td>Ich <b>hätte</b> früher <b>anrufen sollen</b>.</td></tr>
<tr><td>could have</td><td>Du <b>hättest</b> mich <b>fragen können</b>.</td></tr>
<tr><td>would have had to</td><td>Wir <b>hätten</b> sonst länger <b>warten müssen</b>.</td></tr>
<tr><td>would have been allowed to</td><td>Sie <b>hätte</b> die Miete nicht allein <b>mindern dürfen</b>.</td></tr></table>
<p>Always <b>hätte</b> (never wäre) – the modal decides.</p>
<h3>2 · In a subordinate clause</h3>
<p><i>Er sagt, dass ich den Brief per Einschreiben <b>hätte schicken sollen</b>.</i> – hätte comes <b>before</b> the two infinitives.</p>
<h3>3 · Present unreal for comparison</h3>
<p><i>Sie <b>sollten</b> schriftlich informieren.</i> (advice now) – <i>Sie <b>hätten</b> schriftlich <b>informieren sollen</b>.</i> (criticism / regret about the past)</p>`,
      ex: [
        ['f', 'Das hätten Sie besser schriftlich machen ___.', 'sollen', 'should have → sollen.'],
        ['f', 'Ich ___ früher anrufen sollen.', 'hätte', 'Always hätte.'],
        ['f', 'Du hättest mich fragen ___. (could)', 'können', 'could have → können.'],
        ['f', 'Wir hätten sonst länger warten ___. (had to)', 'müssen', 'would have had to → müssen.'],
        ['f', 'Sie hätte die Miete nicht allein mindern ___. (allowed)', 'dürfen', 'dürfen.'],
        ['f', 'Er sagt, dass ich den Brief per Einschreiben ___ schicken sollen.', 'hätte', 'Clause: hätte before the infinitives.'],
        ['f', '___ ihr nicht früher kommen können?', 'Hättet', 'ihr hättet.'],
        ['m', 'You should have told me. (informal)', 'Du hättest es mir sagen sollen.|Du hättest es mir gesagt sollen.|Du wärst es mir sagen sollen.', 0, 'hätte + inf. + sollen.'],
        ['m', 'I could have helped you.', 'Ich hätte dir helfen können.|Ich hätte dir geholfen können.|Ich könnte dir helfen haben.', 0, 'Double infinitive.'],
        ['m', 'Ich weiß, dass ich mehr …', 'hätte lernen sollen.|lernen sollen hätte.|hätte gelernt sollen.', 0, 'Clause: hätte first.'],
        ['o', 'wir|hätten|den Vermieter|früher|informieren sollen', 'Wir hätten den Vermieter früher informieren sollen', 'hätte second, infinitives last.'],
        ['t', 'I should have called earlier.', 'Ich hätte früher anrufen sollen', 'hätte … sollen.']],
      extra: [
        ['f', 'Sie hätten die Fotos mitschicken ___. (should)', 'sollen', 'sollen.'],
        ['f', 'Er hätte den Termin absagen ___. (could)', 'können', 'können.'],
        ['f', 'Ohne Auto hätte ich eine Stunde laufen ___. (had to)', 'müssen', 'müssen.'],
        ['f', 'Ich ___ dir das gern sagen wollen, aber ich hatte keine Zeit.', 'hätte', 'hätte … wollen.'],
        ['f', 'Wir sind sicher, dass er früher ___ reagieren müssen.', 'hätte', 'Clause.'],
        ['f', 'Du ___ mich wenigstens anrufen können!', 'hättest', 'du hättest.'],
        ['m', 'Criticism about the past:', 'Sie hätten die Heizung reparieren müssen.|Sie müssen die Heizung reparieren.|Sie mussten die Heizung reparieren.', 0, 'Unreal past.'],
        ['m', 'Advice for now:', 'Sie sollten den Brief per Einschreiben schicken.|Sie hätten den Brief per Einschreiben schicken sollen.|Sie haben den Brief per Einschreiben geschickt.', 0, 'Present: sollten.'],
        ['m', 'Es tut mir leid, dass ich nicht …', 'hätte kommen können.|kommen können hätte.|gekommen können habe.', 0, 'Clause order.'],
        ['o', 'du|hättest|mir|Bescheid geben|sollen', 'Du hättest mir Bescheid geben sollen', 'hätte + inf. + sollen.'],
        ['o', 'ich|hätte|gern|mitkommen|wollen', 'Ich hätte gern mitkommen wollen', 'hätte … wollen.'],
        ['t', 'You could have asked me. (informal)', 'Du hättest mich fragen können', 'hättest … können.'],
        ['t', 'We would have had to wait longer.', 'Wir hätten länger warten müssen', 'hätten … müssen.'],
        ['t', 'He shouldn\'t have reduced the rent.', 'Er hätte die Miete nicht mindern sollen|Er hätte die Miete nicht mindern dürfen', 'hätte … sollen.']],
      trans: [['You should have done that in writing. (formal)', 'Das hätten Sie schriftlich machen sollen|Sie hätten das schriftlich machen sollen'], ['I should have called earlier.', 'Ich hätte früher anrufen sollen'], ['You could have asked me. (informal)', 'Du hättest mich fragen können'],
        ['We would have had to wait longer.', 'Wir hätten länger warten müssen'], ['She shouldn\'t have reduced the rent on her own.', 'Sie hätte die Miete nicht allein mindern sollen|Sie hätte die Miete nicht allein mindern dürfen'], ['He says I should have sent the letter by registered post.', 'Er sagt, dass ich den Brief per Einschreiben hätte schicken sollen']] },
    { id: 'brief', short: 'Formal letters', ecat: 'Words', title: 'Hiermit teile ich Ihnen mit …: formal letter style', goal: 'Write a clear formal letter: structure, fixed phrases and a polite but firm tone.',
      target: 'hiermit bezüglich beiliegend daher Frist Mit freundlichen Grüßen Sehr geehrte',
      body: `<h3>1 · Structure</h3>
<table><tr><th>part</th><th>example</th></tr>
<tr><td>sender, recipient, place + date</td><td>Kassel, 12. Februar 2026</td></tr>
<tr><td>subject line (Betreff, no word "Betreff")</td><td>Mängelanzeige für die Wohnung Lindenweg 7</td></tr>
<tr><td>greeting</td><td>Sehr geehrter Herr Meier, / Sehr geehrte Frau Meier, / Sehr geehrte Damen und Herren,</td></tr>
<tr><td>reason</td><td><b>Hiermit</b> teile ich Ihnen mit, dass … / Ich wende mich an Sie, weil …</td></tr>
<tr><td>facts</td><td>Seit … / <b>Bereits</b> am … habe ich … / Fotos lege ich <b>bei</b>.</td></tr>
<tr><td>demand + deadline</td><td>Ich fordere Sie <b>daher</b> auf, … bis zum … zu … / Ich bitte Sie, …</td></tr>
<tr><td>consequence</td><td><b>Sollte</b> … nicht …, behalte ich mir weitere Schritte vor.</td></tr>
<tr><td>closing</td><td>Mit freundlichen Grüßen + name · Anlage(n): …</td></tr></table>
<h3>2 · Style tips</h3>
<p>After the comma in the greeting, start with a <b>small letter</b>: <i>Sehr geehrter Herr Meier, <b>h</b>iermit …</i>. Use <b>Sie / Ihnen / Ihr</b> with capitals. Be factual: dates, places, what happened. No exclamation marks.</p>
<h3>3 · "Sollte …" = if (formal)</h3>
<p><i><b>Sollte</b> der Mangel nicht beseitigt sein, …</i> = Falls der Mangel nicht beseitigt ist, … (verb first)</p>`,
      ex: [
        ['f', '___ geehrter Herr Meier,', 'Sehr', 'Formal greeting.'],
        ['f', '___ teile ich Ihnen mit, dass in meiner Wohnung ein Mangel besteht. (hereby)', 'Hiermit', 'Hiermit.'],
        ['f', 'Fotos lege ich diesem Schreiben ___.', 'bei', 'beilegen.'],
        ['f', 'Ich fordere Sie ___ auf, den Mangel zu beseitigen. (therefore)', 'daher', 'daher = deshalb.'],
        ['f', '___ der Mangel nicht beseitigt sein, behalte ich mir weitere Schritte vor. (if, formal)', 'Sollte', 'Sollte + verb first.'],
        ['f', 'Mit freundlichen ___', 'Grüßen', 'Closing.'],
        ['f', '___ am 15. Januar habe ich Sie informiert. (already)', 'Bereits', 'bereits = schon.'],
        ['m', 'Greeting if you don\'t know the name:', 'Sehr geehrte Damen und Herren,|Liebe Damen und Herren,|Hallo zusammen,', 0, 'Formal.'],
        ['m', 'After the comma of the greeting, the letter continues with …', 'a small letter (hiermit …)|a capital letter (Hiermit …)|an empty line and a capital', 0, 'Small letter after the comma.'],
        ['m', 'Most suitable in a complaint:', 'Ich bitte Sie, den Mangel bis zum 5. März zu beseitigen.|Machen Sie das sofort!!!|Vielleicht könnten Sie irgendwann mal kommen?', 0, 'Polite but firm.'],
        ['o', 'ich|bitte Sie|mir|einen Termin|mitzuteilen', 'Ich bitte Sie, mir einen Termin mitzuteilen', 'zu-infinitive.'],
        ['t', 'Yours sincerely', 'Mit freundlichen Grüßen', 'Closing.']],
      extra: [
        ['f', 'Ich wende mich an ___, weil die Heizung kaputt ist.', 'Sie', 'Formal Sie.'],
        ['f', 'Bitte teilen Sie mir ___ Termin mit. (einen)', 'einen', 'Akk.'],
        ['f', '___: 6 Fotos (enclosure)', 'Anlage', 'Anlage.'],
        ['f', 'Ich bitte Sie, den Schaden bis zum 30. April zu ___. (beseitigen)', 'beseitigen', 'zu-infinitive.'],
        ['f', 'Sehr geehrte Frau Schmidt, ___ wende ich mich an Sie … (today)', 'heute', 'Small letter after comma.'],
        ['f', 'Für eine schnelle Antwort ___ ich Ihnen dankbar. (sein, Konj. II)', 'wäre', 'Polite formula.'],
        ['m', 'Formal "if":', 'Sollten Sie Fragen haben, …|Wenn Sie haben Fragen, …|Falls haben Sie Fragen, …', 0, 'Sollten + verb first.'],
        ['m', 'Subject line:', 'Kündigung meines Mietvertrags|Betreff: Hallo|Wichtig!!!', 0, 'Short, factual.'],
        ['m', 'Polite ending sentence:', 'Ich danke Ihnen im Voraus für Ihre Bemühungen.|Tschüss!|Bis bald, Ihr Mieter', 0, 'Formal.'],
        ['o', 'ich|teile|Ihnen|hiermit|mit|dass|die Heizung|ausgefallen ist', 'Ich teile Ihnen hiermit mit, dass die Heizung ausgefallen ist', 'mitteilen.'],
        ['o', 'sollten|Sie|Fragen|haben|rufen Sie|mich|an', 'Sollten Sie Fragen haben, rufen Sie mich an', 'Formal if.'],
        ['t', 'Dear Sir or Madam,', 'Sehr geehrte Damen und Herren', 'Formal greeting.'],
        ['t', 'I enclose photos.', 'Fotos lege ich bei|Ich lege Fotos bei|Ich füge Fotos bei', 'beilegen.'],
        ['t', 'Thank you in advance.', 'Vielen Dank im Voraus|Ich danke Ihnen im Voraus', 'im Voraus.']],
      trans: [['I hereby inform you that there is a defect in my flat.', 'Hiermit teile ich Ihnen mit, dass in meiner Wohnung ein Mangel besteht|Hiermit teile ich Ihnen mit, dass es in meiner Wohnung einen Mangel gibt'], ['I enclose photos with this letter.', 'Fotos lege ich diesem Schreiben bei|Ich lege diesem Schreiben Fotos bei'], ['I therefore request that you remedy the defect by 5 March.', 'Ich fordere Sie daher auf, den Mangel bis zum 5. März zu beseitigen'],
        ['Please let me know an appointment. (formal)', 'Bitte teilen Sie mir einen Termin mit'], ['Should you have any questions, please call me.', 'Sollten Sie Fragen haben, rufen Sie mich bitte an|Sollten Sie Fragen haben, rufen Sie mich an'], ['Dear Sir or Madam', 'Sehr geehrte Damen und Herren']] }
  ],
  roleplay: { title: 'Phoning the landlord about the heating', role: 'You are Herr Meier, a busy, slightly impatient landlord. It is January; the learner calls because the heating in their flat has not worked properly for five days (only 15 °C). First say that you are busy and that the heating company has a lot of work. When the learner insists politely and refers to their rights and the cold (children, illness), promise a technician for tomorrow and offer an electric heater until then. Use Sie.', start: 'Meier, Hausverwaltung. Ja, bitte? Ich habe gleich einen Termin, machen Sie es bitte kurz.' },
  writing: { title: 'A formal complaint letter', prompt: 'Seit drei Wochen funktioniert die Heizung in Ihrer Wohnung nicht richtig, und Sie haben den Vermieter schon zweimal angerufen. Schreiben Sie eine Mängelanzeige (120–150 Wörter) mit: Betreff, Anrede, Beschreibung des Problems (seit wann, was genau), Folgen, Forderung mit Frist, möglichen Konsequenzen, Gruß.',
    model: 'Mängelanzeige: Heizung in der Wohnung Lindenweg 7, 2. OG links\nSehr geehrter Herr Meier,\nhiermit teile ich Ihnen mit, dass die Heizung in meiner Wohnung seit dem 8. Januar nicht richtig funktioniert. Die Heizkörper im Wohnzimmer und im Kinderzimmer werden nur lauwarm, die Temperatur liegt bei etwa 15 Grad.\nBereits am 10. und am 17. Januar habe ich Sie telefonisch informiert. Leider ist bis heute kein Techniker gekommen. Wenn Sie damals sofort reagiert hätten, wäre meine Tochter wahrscheinlich nicht krank geworden.\nIch fordere Sie daher auf, die Heizung bis zum 2. Februar reparieren zu lassen. Bitte teilen Sie mir umgehend einen Termin mit.\nSollte die Heizung bis zu diesem Datum nicht repariert sein, werde ich mich an den Mieterverein wenden und eine Mietminderung prüfen lassen.\nMit freundlichen Grüßen\nNadia Benali',
    rubric: [['Correct letter structure (subject, greeting, closing).', 'I described the problem with dates.', 'I used at least one hätte/wäre sentence or hätte … sollen.', 'I set a clear deadline.', 'I named a possible consequence politely (Sollte …).'], 'Mention an enclosure (Anlage: Fotos, Messprotokoll).'] },
  transfer: { title: 'Getting the deposit back', who: 'Frau Kraft, your former landlady',
    sit: 'You moved out three months ago. The handover was fine, but you haven\'t received your deposit (1,800 €) yet. You call your former landlady.',
    goals: ['Explain why you are calling and the facts (moved out on …, handover protocol)', 'Ask when you will get the deposit and react to her reasons', 'Agree on a deadline and say what you will do otherwise'],
    open: 'Kraft. Hallo?',
    twist: 'Ach, Frau Benali. Ja, die Kaution. Ich muss noch die Nebenkostenabrechnung abwarten. Die kommt erst im Sommer. Bis dahin kann ich einen Teil behalten.',
    m1: 'Guten Tag, Frau Kraft, hier ist Nadia Benali. Ich bin am 31. Oktober aus der Wohnung im Lindenweg ausgezogen. Bei der Übergabe war alles in Ordnung, das steht auch im Protokoll. Ich habe aber meine Kaution noch nicht zurückbekommen.',
    m2: 'Das verstehe ich. Aber Sie dürfen nur einen angemessenen Teil für die Nebenkosten behalten, nicht die ganze Kaution. Könnten Sie mir bitte bis Ende des Monats 1.500 Euro überweisen? Sonst müsste ich mich an den Mieterverein wenden.',
    conv: [[0, 'Kraft. Hallo?', 'Kraft. Hello?'],
      [1, 'Guten Tag, Frau Kraft, hier ist Nadia Benali.', 'Hello, Ms Kraft, this is Nadia Benali.'],
      [0, 'Ach, Frau Benali. Wie geht es Ihnen?', 'Oh, Ms Benali. How are you?'],
      [1, 'Danke, gut. Ich rufe wegen der Kaution an. Ich bin am 31. Oktober ausgezogen.', 'Fine, thanks. I\'m calling about the deposit. I moved out on 31 October.'],
      [0, 'Ja, richtig.', 'Yes, that\'s right.'],
      [1, 'Bei der Übergabe war alles in Ordnung. Das steht auch im Protokoll.', 'At the handover everything was fine. It\'s also in the protocol.'],
      [0, 'Das stimmt. Aber ich muss noch die Nebenkostenabrechnung abwarten. Die kommt erst im Sommer.', 'That\'s true. But I still have to wait for the service charge statement. It only comes in the summer.'],
      [1, 'Das verstehe ich. Aber dafür dürfen Sie nur einen Teil behalten, nicht die ganze Kaution.', 'I understand. But you may only keep part of it for that, not the whole deposit.'],
      [0, 'Hm, wie viel meinen Sie denn?', 'Hmm, how much do you mean?'],
      [1, 'Letztes Jahr musste ich hundertzwanzig Euro nachzahlen. Dreihundert Euro wären also mehr als genug.', 'Last year I had to pay an extra 120 euros. So 300 euros would be more than enough.'],
      [0, 'Das klingt fair. Dann überweise ich Ihnen 1.500 Euro.', 'That sounds fair. Then I\'ll transfer 1,500 euros to you.'],
      [1, 'Vielen Dank. Bis wann kann ich mit dem Geld rechnen?', 'Thank you very much. By when can I expect the money?'],
      [0, 'Ich mache es nächste Woche.', 'I\'ll do it next week.'],
      [1, 'Super. Könnten Sie mir das bitte noch kurz per E-Mail bestätigen?', 'Great. Could you briefly confirm that by email?'],
      [0, 'Natürlich. Ich hätte das eigentlich schon früher machen sollen. Entschuldigung!', 'Of course. I really should have done it earlier. Sorry!']] },
  talk: {
    quick: [
      ['Hatten Sie schon einmal Probleme mit einem Vermieter?', 'Have you ever had problems with a landlord?', 'Ja, einmal war die Heizung kaputt. Ich hätte früher einen Brief schreiben sollen.'],
      ['Was hätten Sie bei Ihrer Wohnungssuche anders gemacht?', 'What would you have done differently when looking for a flat?', 'Wenn ich das gewusst hätte, hätte ich mir die Wohnung im Winter angesehen.'],
      ['Wo bekommt man in Deutschland Hilfe bei Problemen mit der Wohnung?', 'Where can you get help with housing problems in Germany?', 'Beim Mieterverein oder bei einer Beratungsstelle der Stadt.']],
    twist: { say: 'Moment, ich sehe gerade: Sie haben den Brief per E-Mail geschickt, nicht per Einschreiben. Dann kann der Vermieter sagen, dass er ihn nicht bekommen hat.', en: 'Wait, I\'ve just seen: you sent the letter by email, not by registered post. Then the landlord can say he didn\'t receive it.', opts: [
      ['Oh, das hätte ich wissen sollen. Dann schicke ich ihn morgen noch einmal per Einschreiben.', true, 'You react and fix the problem.'],
      ['Verstehe. Kann ich ihn auch persönlich abgeben, mit einem Zeugen?', true, 'You react and ask about an alternative.'],
      ['Kein Problem, eine E-Mail ist genauso gut.', false, 'Listen again: an email is harder to prove.']] },
    talk: { who: 'Herr Brandt, tenants\' association', start: 'a', nodes: {
      a: ['Worum geht es?', 'What\'s it about?', 'In meiner Wohnung ist Schimmel an der Wand.',
        [[['schimmel', 'wand', 'feucht', 'nass'], 'Haben Sie den Vermieter informiert?', 'Have you informed the landlord?', 'b'],
         [['heizung', 'kalt', 'warm', 'wasser', 'kaputt'], 'Haben Sie den Vermieter informiert?', 'Have you informed the landlord?', 'b']], 0],
      b: ['Haben Sie den Vermieter informiert?', 'Have you informed the landlord?', 'Ja, aber nur am Telefon.',
        [[['telefon', 'angerufen', 'nur'], 'Das hätten Sie besser schriftlich machen sollen.', 'You should have done that in writing.', 'c'],
         [['brief', 'schriftlich', 'einschreiben', 'e-mail'], 'Sehr gut. Hat er reagiert?', 'Very good. Did he react?', 'c'],
         [['nein', 'noch nicht', 'nicht'], 'Dann schreiben Sie ihm bitte eine Mängelanzeige.', 'Then please write him a notice of defects.', 'c']], 0],
      c: ['Was möchten Sie jetzt machen?', 'What would you like to do now?', 'Ich schreibe einen Brief und setze eine Frist.',
        [[['brief', 'frist', 'schreibe', 'einschreiben', 'mängelanzeige'], 'Genau. Und schicken Sie ihn per Einschreiben.', 'Exactly. And send it by registered post.', 'd']], 0],
      d: ['Haben Sie noch Fragen?', 'Do you have any more questions?', 'Kann ich die Miete mindern?',
        [[['miete', 'mindern', 'weniger'], 'Nur nach einer Beratung, bitte nicht allein!', 'Only after advice, please not on your own!', 'z'],
         [['nein', 'danke', 'alles'], 'Gut. Viel Erfolg!', 'Good. Good luck!', 'z']], 0],
      z: ['Kommen Sie gern wieder!', 'Feel free to come back!'] } },
    chunks: [['Hiermit teile ich Ihnen mit, dass …', 'I hereby inform you that …', 'formal letters'], ['Ich fordere Sie auf, bis zum … zu …', 'I request that you … by …', 'demands'], ['Sollte … nicht …, …', 'Should … not …, …', 'consequences'], ['Wenn ich das gewusst hätte, …', 'If I had known that, …', 'regret'], ['Das hätten Sie … sollen.', 'You should have …', 'criticism'], ['Mit freundlichen Grüßen', 'Yours sincerely', 'closing']]
  },
  task: ['write', 'I can write a formal complaint letter.', 'The lift in your building (you live on the 5th floor) has been broken for two weeks. You have a baby and can\'t carry the pushchair upstairs. Write to the property management (100–130 words).', ['Subject line, greeting and reason (Hiermit …)', 'Facts with dates and consequences for you', 'Demand with deadline and possible next step (Sollte …)'], 'Defekter Aufzug im Haus Gartenstraße 12\nSehr geehrte Damen und Herren,\nhiermit teile ich Ihnen mit, dass der Aufzug im Haus Gartenstraße 12 seit dem 3. März nicht funktioniert. Ich wohne im 5. Stock und habe ein Baby. Ohne Aufzug muss ich den Kinderwagen jeden Tag fünf Stockwerke tragen, was sehr anstrengend ist. Bereits am 5. März habe ich Ihnen eine E-Mail geschrieben, aber bisher ist nichts passiert. Wenn der Aufzug schneller repariert worden wäre, hätte ich mir viel Mühe sparen können.\nIch bitte Sie daher, den Aufzug bis zum 25. März reparieren zu lassen. Sollte das nicht möglich sein, behalte ich mir eine Mietminderung vor.\nMit freundlichen Grüßen\nNadia Benali'],
  gloss: { brandt: '(name)', nadia: '(name)', benali: '(name)', mitglied: 'member', schlafzimmer: 'bedroom', winter: 'winter', hustet: 'coughs', ständig: 'constantly', 'bescheid gegeben': 'let know', anruf: 'phone call', fenster: 'windows', 'ganz auf': 'wide open', heizung: 'heating', 'auf drei': 'on (level) three', nachbar: 'neighbour', 'das gleiche': 'the same', wahrscheinlich: 'probably', mängelanzeige: 'notice of defects', fotos: 'photos', einschreiben: 'registered letter', prüfen: 'check', beratung: 'advice', verstanden: 'understood', mieterin: 'tenant (f)', rechte: 'rights', ausgefüllt: 'filled in', abschicken: 'send off' },
  dictation: [['Das hätten Sie besser schriftlich machen sollen.', 'You should have done that in writing.'], ['Wenn ich das früher gewusst hätte, hätte ich einen Brief geschrieben.', 'If I had known earlier, I would have written a letter.'], ['Hiermit teile ich Ihnen mit, dass in meiner Wohnung ein Mangel besteht.', 'I hereby inform you that there is a defect in my flat.'], ['Das hätte ich ohne Ihre Hilfe nicht geschafft.', 'I wouldn\'t have managed without your help.']]
});

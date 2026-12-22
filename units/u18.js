/* Unit 18 · Bank, Post und Handyvertrag (A2). All German is original, written for this course. */
NL.addUnit({
  id: 'u18', level: 'A2', title: 'Bank, Post und Handyvertrag', en: 'Bank, post office and phone contract', boss: '🏦',
  goal: 'Open a bank account, send a parcel, cancel a contract, and use verbs with prepositions (warten auf, sich kümmern um).',
  culture: "Everyone living in Germany has the right to a basic bank account (Basiskonto), even without a fixed address or regular income. Rent, salary and bills usually go by bank transfer (Überweisung) or direct debit (Lastschrift) – you need an IBAN for almost everything. Contracts for phones, internet, gyms or newspapers often run for 12 or 24 months; since 2022 new contracts can be cancelled monthly after the minimum term, and many websites must have a 'cancel contract' button (Kündigungsbutton). Always cancel in writing or online and keep the confirmation (Kündigungsbestätigung). If a parcel can't be delivered, you get a card and pick it up at a Packstation, a post office or a shop.",
  dialogue: { id: 'konto', title: 'Opening a bank account', who: ['Herr Schulz', 'Ana'], lines: [
    [0, 'Guten Morgen! Was kann ich für Sie tun?'],
    [1, 'Guten Morgen. Ich möchte gern ein Girokonto eröffnen. Ich habe am ersten Mai eine neue Stelle angefangen, und mein Arbeitgeber wartet auf meine Kontonummer.'],
    [0, 'Sehr gern. Haben Sie Ihren Pass und die Meldebescheinigung dabei?'],
    [1, 'Ja, hier, bitte. Was kostet das Konto denn?'],
    [0, 'Das Konto kostet vier Euro fünfzig im Monat. Darin ist eine Girokarte enthalten. Eine Kreditkarte kostet extra.'],
    [1, 'Brauche ich eine Kreditkarte? Wofür benutzt man sie hier?'],
    [0, 'Für den Alltag reicht meistens die Girokarte. Eine Kreditkarte braucht man vor allem für Reisen oder fürs Online-Shopping.'],
    [1, 'Dann nehme ich erst mal nur die Girokarte. Kann ich auch Online-Banking machen?'],
    [0, 'Ja, natürlich. Sie bekommen Ihre Zugangsdaten per Post. Darum müssen Sie sich nicht kümmern, das geht automatisch.'],
    [1, 'Und wie lange dauert es, bis die Karte kommt?'],
    [0, 'Ungefähr eine Woche. Die PIN kommt in einem extra Brief, ein paar Tage später.'],
    [1, 'Gut. Noch eine Frage: Ich muss jeden Monat Geld an meine Familie in Brasilien schicken. Geht das mit dem Konto?'],
    [0, 'Ja, das geht mit einer Auslandsüberweisung. Darüber kann Sie mein Kollege genauer informieren. Ich gebe Ihnen seine Karte.'],
    [1, 'Danke. Und kann ich auch einen Dauerauftrag für die Miete einrichten?'],
    [0, 'Selbstverständlich. Das können Sie online machen oder hier bei uns. Sie brauchen nur die IBAN Ihres Vermieters.'],
    [1, 'Die habe ich leider nicht dabei. Ich kümmere mich zu Hause darum.'],
    [0, 'Kein Problem. So, jetzt unterschreiben Sie bitte hier und hier.'],
    [1, 'Bitte schön. Wann kann ich das Konto benutzen?'],
    [0, 'Ab sofort. Ihre IBAN steht auf diesem Blatt. Die können Sie Ihrem Arbeitgeber heute noch geben.'],
    [1, 'Perfekt. Vielen Dank für Ihre Hilfe!']],
    qs: [["Why does Ana need a bank account now?", "Her employer is waiting for her account number|She wants to buy a car|Her landlord asked for it", 0], ["What is included in the account fee?", "A debit card (Girokarte)|A credit card|Free transfers abroad", 0],
      ["How does Ana get her PIN?", "In a separate letter a few days later|At the counter today|By text message", 0], ["What can't Ana do today, and why?", "Set up the standing order: she doesn't have the landlord's IBAN|Sign the contract: she has no passport|Use online banking: the system is down", 0]],
    qsDE: [["Warum braucht Ana jetzt ein Konto?", "Ihr Arbeitgeber wartet auf ihre Kontonummer|Sie möchte ein Auto kaufen|Ihr Vermieter hat danach gefragt"], ["Was ist im Preis für das Konto enthalten?", "Eine Girokarte|Eine Kreditkarte|Kostenlose Auslandsüberweisungen"],
      ["Wie bekommt Ana ihre PIN?", "In einem extra Brief ein paar Tage später|Heute am Schalter|Per SMS"], ["Was kann Ana heute nicht machen, und warum?", "Den Dauerauftrag einrichten: Sie hat die IBAN des Vermieters nicht dabei|Den Vertrag unterschreiben: Sie hat keinen Pass|Online-Banking: Das System funktioniert nicht"]] },
  text: { id: 'kuendigung', title: 'Verträge kündigen: so geht\'s', text: `Fitnessstudio, Handy, Internet, Zeitung: Viele Menschen in Deutschland haben mehrere Verträge. Oft denkt man erst daran, wenn man umzieht oder Geld sparen möchte. Dann stellt sich die Frage: Wie kann ich einen Vertrag kündigen?
Zuerst sollten Sie in Ihren Vertrag schauen. Dort steht, wie lange der Vertrag läuft und welche Kündigungsfrist es gibt. Bei vielen Handyverträgen beträgt die Mindestlaufzeit 24 Monate. Danach kann man seit 2022 jeden Monat kündigen.
Eine Kündigung muss nicht lang sein. Wichtig sind Ihr Name, Ihre Adresse, Ihre Kunden- oder Vertragsnummer und der Satz: „Hiermit kündige ich meinen Vertrag zum nächstmöglichen Zeitpunkt." Bitten Sie außerdem um eine schriftliche Bestätigung. Viele Firmen haben auf ihrer Webseite einen Kündigungsbutton. Wenn Sie lieber einen Brief schicken, ist ein Einschreiben sicherer.
Achten Sie auf die Antwort der Firma. Manchmal ruft der Kundenservice an und macht Ihnen ein neues Angebot. Sie müssen sich nicht sofort entscheiden. Überlegen Sie in Ruhe, ob Sie das Angebot wirklich brauchen.
Wenn Sie umziehen, haben Sie bei Internetverträgen ein Sonderkündigungsrecht: Falls der Anbieter an Ihrer neuen Adresse kein Internet liefern kann, dürfen Sie den Vertrag früher beenden.`,
    easy: `Viele Menschen haben mehrere Verträge: für das Handy, das Internet oder das Fitnessstudio. Wie kann man einen Vertrag kündigen?
Schauen Sie zuerst in den Vertrag. Dort steht, wie lange er läuft. Handyverträge laufen oft 24 Monate. Danach kann man jeden Monat kündigen.
In der Kündigung stehen Ihr Name, Ihre Adresse, Ihre Kundennummer und der Satz: „Hiermit kündige ich meinen Vertrag." Bitten Sie um eine Bestätigung. Oft gibt es auf der Webseite einen Kündigungsbutton.
Manchmal ruft die Firma an und macht ein neues Angebot. Überlegen Sie in Ruhe.
Wenn Sie umziehen und der Anbieter an der neuen Adresse kein Internet hat, dürfen Sie früher kündigen.`,
    gloss: 'fitnessstudio:gym;mehrere:several;verträge:contracts;erst:only;umzieht:moves house;sparen:save;stellt sich die frage:the question arises;kündigen:cancel;zuerst:first;läuft:runs;kündigungsfrist:notice period;beträgt:is, amounts to;mindestlaufzeit:minimum term;danach:after that;kunden:customer;vertragsnummer:contract number;hiermit:hereby;zum nächstmöglichen zeitpunkt:at the earliest possible date;außerdem:also;schriftliche:written;bestätigung:confirmation;webseite:website;einschreiben:registered letter;sicherer:safer;achten sie auf:pay attention to;kundenservice:customer service;angebot:offer;sich entscheiden:decide;überlegen:think about;in ruhe:calmly;sonderkündigungsrecht:special right to cancel;anbieter:provider;liefern:deliver;beenden:end',
    qs: [["What should you do first?", "Look in your contract|Call customer service|Write a letter", 0], ["What's the minimum term of many phone contracts?", "24 months|6 months|5 years", 0],
      ["What should you ask for in your cancellation?", "A written confirmation|A new offer|A discount", 0], ["When can you end an internet contract early?", "If the provider can't deliver internet at your new address|If you find a cheaper offer|If you go on holiday", 0]],
    qsDE: [["Was sollte man zuerst machen?", "In den Vertrag schauen|Den Kundenservice anrufen|Einen Brief schreiben"], ["Wie lange ist die Mindestlaufzeit bei vielen Handyverträgen?", "24 Monate|6 Monate|5 Jahre"],
      ["Worum sollte man in der Kündigung bitten?", "Um eine schriftliche Bestätigung|Um ein neues Angebot|Um einen Rabatt"], ["Wann darf man einen Internetvertrag früher beenden?", "Wenn der Anbieter an der neuen Adresse kein Internet liefern kann|Wenn man ein billigeres Angebot findet|Wenn man in den Urlaub fährt"]] },
  words: `das Girokonto|current account|Ich möchte gern ein [Girokonto] eröffnen.|I'd like to open a current account.
eröffnen|to open (an account)|Ich möchte gern ein Girokonto [eröffnen].|I'd like to open a current account.
der Arbeitgeber|employer|mein [Arbeitgeber] wartet auf meine Kontonummer.|my employer is waiting for my account number.
warten auf|to wait for|mein Arbeitgeber [wartet auf] meine Kontonummer.|my employer is waiting for my account number.
dabeihaben|to have on you|Haben Sie Ihren Pass und die Meldebescheinigung [dabei]?|Do you have your passport and registration certificate with you?
die Meldebescheinigung|registration certificate|Haben Sie Ihren Pass und die [Meldebescheinigung] dabei?|Do you have your passport and registration certificate with you?
enthalten|included|Darin ist eine Girokarte [enthalten].|A debit card is included in it.
die Kreditkarte|credit card|Eine [Kreditkarte] kostet extra.|A credit card costs extra.
benutzen|to use|Wofür [benutzt] man sie hier?|What do people use it for here?
reichen|to be enough|Für den Alltag [reicht] meistens die Girokarte.|For everyday life the debit card is usually enough.
vor allem|above all, mainly|Eine Kreditkarte braucht man [vor allem] für Reisen oder fürs Online-Shopping.|You mainly need a credit card for travel or online shopping.
erst mal|for now, first|Dann nehme ich [erst mal] nur die Girokarte.|Then I'll just take the debit card for now.
sich kümmern um|to take care of|Darum müssen Sie [sich] nicht [kümmern], das geht automatisch.|You don't have to take care of that, it happens automatically.
dauern|to take (time)|Und wie lange [dauert] es, bis die Karte kommt?|And how long does it take until the card arrives?
die PIN|PIN|Die [PIN] kommt in einem extra Brief, ein paar Tage später.|The PIN comes in a separate letter a few days later.
schicken|to send|Ich muss jeden Monat Geld an meine Familie in Brasilien [schicken].|I have to send money to my family in Brazil every month.
die Auslandsüberweisung|international transfer|Ja, das geht mit einer [Auslandsüberweisung].|Yes, that works with an international transfer.
informieren über|to inform about|Darüber kann Sie mein Kollege genauer [informieren].|My colleague can give you more details about that.
der Dauerauftrag|standing order|Und kann ich auch einen [Dauerauftrag] für die Miete einrichten?|And can I also set up a standing order for the rent?
einrichten|to set up|Und kann ich auch einen Dauerauftrag für die Miete [einrichten]?|And can I also set up a standing order for the rent?
selbstverständlich|of course|[Selbstverständlich].|Of course.
unterschreiben|to sign|So, jetzt [unterschreiben] Sie bitte hier und hier.|Right, now please sign here and here.
ab sofort|from now on, immediately|[Ab sofort].|Right away.
der Vertrag|contract|Wie kann ich einen [Vertrag] kündigen?|How can I cancel a contract?
kündigen|to cancel (a contract); to give notice|Wie kann ich einen Vertrag [kündigen]?|How can I cancel a contract?
denken an|to think of|Oft [denkt] man erst [daran], wenn man umzieht oder Geld sparen möchte.|Often you only think of it when you move house or want to save money.
sparen|to save|Oft denkt man erst daran, wenn man umzieht oder Geld [sparen] möchte.|Often you only think of it when you move house or want to save money.
die Kündigungsfrist|notice period|Dort steht, wie lange der Vertrag läuft und welche [Kündigungsfrist] es gibt.|It says there how long the contract runs and what notice period there is.
die Bestätigung|confirmation|Bitten Sie außerdem um eine schriftliche [Bestätigung].|Also ask for a written confirmation.
bitten um|to ask for|[Bitten] Sie außerdem [um] eine schriftliche Bestätigung.|Also ask for a written confirmation.
das Einschreiben|registered letter|Wenn Sie lieber einen Brief schicken, ist ein [Einschreiben] sicherer.|If you'd rather send a letter, registered mail is safer.
achten auf|to pay attention to|[Achten] Sie [auf] die Antwort der Firma.|Pay attention to the company's reply.
das Angebot|offer|Manchmal ruft der Kundenservice an und macht Ihnen ein neues [Angebot].|Sometimes customer service calls and makes you a new offer.
sich entscheiden|to decide|Sie müssen [sich] nicht sofort [entscheiden].|You don't have to decide straight away.
der Anbieter|provider|Falls der [Anbieter] an Ihrer neuen Adresse kein Internet liefern kann|If the provider can't deliver internet at your new address`,
  grammar: [
    { id: 'verbprep', short: 'warten auf, sich kümmern um', ecat: 'Cases', title: 'Ich warte auf …, ich kümmere mich um …: verbs with prepositions', goal: 'Learn common verbs together with their fixed preposition and case.',
      target: 'warte auf wartet auf kümmere mich um kümmert sich um bitte um denke an achten auf freue mich auf informieren über',
      body: `<h3>1 · The preposition belongs to the verb</h3>
<p>Learn them as one unit: <i>warten <b>auf</b> + Akk.</i> The preposition often doesn't match English: <i>Ich warte <b>auf</b> den Bus.</i> (wait <b>for</b>)</p>
<h3>2 · Common verbs</h3>
<table><tr><th>verb</th><th>case</th><th>example</th></tr>
<tr><td>warten auf</td><td>Akk.</td><td>Mein Chef wartet auf meine Kontonummer.</td></tr>
<tr><td>sich kümmern um</td><td>Akk.</td><td>Ich kümmere mich um die Miete.</td></tr>
<tr><td>bitten um</td><td>Akk.</td><td>Ich bitte um eine Bestätigung.</td></tr>
<tr><td>denken an</td><td>Akk.</td><td>Denk an die PIN!</td></tr>
<tr><td>achten auf</td><td>Akk.</td><td>Achten Sie auf die Frist.</td></tr>
<tr><td>sich freuen auf</td><td>Akk.</td><td>Ich freue mich auf den Urlaub.</td></tr>
<tr><td>sich informieren über</td><td>Akk.</td><td>Ich informiere mich über Handyverträge.</td></tr>
<tr><td>sprechen mit / über</td><td>Dat. / Akk.</td><td>Ich spreche mit dem Berater über das Konto.</td></tr>
<tr><td>Angst haben vor</td><td>Dat.</td><td>Er hat Angst vor dem Zahnarzt.</td></tr>
<tr><td>teilnehmen an</td><td>Dat.</td><td>Sie nimmt an einem Kurs teil.</td></tr></table>
<p>Tip: with <b>auf / über</b> in these verbs, it is almost always the accusative.</p>`,
      ex: [
        ['f', 'Mein Arbeitgeber wartet ___ meine Kontonummer.', 'auf', 'warten auf.'],
        ['f', 'Ich kümmere mich ___ die Miete.', 'um', 'sich kümmern um.'],
        ['f', 'Bitten Sie ___ eine Bestätigung.', 'um', 'bitten um.'],
        ['f', 'Denk bitte ___ deinen Pass!', 'an', 'denken an.'],
        ['f', 'Achten Sie ___ die Kündigungsfrist.', 'auf', 'achten auf.'],
        ['f', 'Ich warte auf ___ Brief. (der)', 'den', 'auf + Akk.: den.'],
        ['f', 'Er hat Angst vor ___ Termin. (der)', 'dem', 'vor + Dat.: dem.'],
        ['m', 'Ich freue mich … das Wochenende.', 'auf|über|an', 0, 'Looking forward: freuen auf.'],
        ['m', 'Sie nimmt … einem Deutschkurs teil.', 'an|auf|bei', 0, 'teilnehmen an + Dat.'],
        ['m', 'Ich informiere mich … Handyverträge.', 'über|von|an', 0, 'informieren über.'],
        ['o', 'ich|warte|seit einer Woche|auf meine Karte', 'Ich warte seit einer Woche auf meine Karte||Seit einer Woche warte ich auf meine Karte', 'Prepositional object near the end.'],
        ['t', 'I am waiting for the bus.', 'Ich warte auf den Bus', 'warten auf + Akk.']],
      extra: [
        ['f', 'Wir sprechen ___ dem Berater.', 'mit', 'sprechen mit.'],
        ['f', 'Sie spricht über ___ Vertrag. (ihr, m.)', 'ihren', 'über + Akk.'],
        ['f', 'Ich bitte Sie ___ Hilfe.', 'um', 'bitten um.'],
        ['f', 'Kümmerst du dich ___ die Kinder?', 'um', 'sich kümmern um.'],
        ['f', 'Ich denke oft ___ meine Familie.', 'an', 'denken an.'],
        ['f', 'Wir freuen uns ___ deinen Besuch.', 'auf', 'freuen auf (future).'],
        ['m', 'Sie hat Angst … dem Gespräch.', 'vor|auf|um', 0, 'Angst vor + Dat.'],
        ['m', 'Ich warte auf …', 'meinen Bruder.|meinem Bruder.|mein Bruder.', 0, 'auf + Akk.'],
        ['m', 'Wir nehmen an … Kurs teil.', 'einem|einen|ein', 0, 'an + Dat.'],
        ['o', 'kümmert sich|um die Post|mein Mann', 'Mein Mann kümmert sich um die Post', 'Verb second.'],
        ['o', 'bitte|ich|um eine schnelle Antwort', 'Ich bitte um eine schnelle Antwort', 'bitten um.'],
        ['t', 'I take care of the rent.', 'Ich kümmere mich um die Miete', 'sich kümmern um.'],
        ['t', 'Don\'t forget the PIN! (informal: think of)', 'Denk an die PIN|Denk an die PIN!', 'denken an.'],
        ['t', 'I am looking forward to the holiday.', 'Ich freue mich auf den Urlaub', 'freuen auf.']],
      trans: [['My employer is waiting for my account number.', 'Mein Arbeitgeber wartet auf meine Kontonummer'], ['I\'ll take care of it at home.', 'Ich kümmere mich zu Hause darum'], ['I ask for a written confirmation.', 'Ich bitte um eine schriftliche Bestätigung'],
        ['Pay attention to the notice period. (formal)', 'Achten Sie auf die Kündigungsfrist'], ['I\'m looking forward to the weekend.', 'Ich freue mich auf das Wochenende|Ich freue mich aufs Wochenende'], ['He is afraid of the dentist.', 'Er hat Angst vor dem Zahnarzt']] },
    { id: 'woda', short: 'worauf? darauf!', ecat: 'Cases', title: 'Worauf wartest du? – Darauf! wo(r)- and da(r)-', goal: 'Ask about things with wo(r)- + preposition and refer back with da(r)- + preposition.',
      target: 'worauf darauf worum darum woran daran wofür dafür worüber darüber womit damit',
      body: `<h3>1 · Things, not people</h3>
<p>For things and ideas, preposition + pronoun becomes <b>da(r)- + preposition</b>: <i>Ich kümmere mich <b>darum</b>.</i> (= um die IBAN)<br>Questions: <b>wo(r)- + preposition</b>: <i><b>Worauf</b> wartest du?</i></p>
<p>Add <b>r</b> before a vowel: dar<b>auf</b>, wor<b>an</b>, dar<b>über</b> – but da<b>mit</b>, wo<b>für</b>.</p>
<h3>2 · People: preposition + pronoun</h3>
<table><tr><th></th><th>thing</th><th>person</th></tr>
<tr><td>question</td><td><b>Worauf</b> wartest du? – Auf den Brief.</td><td><b>Auf wen</b> wartest du? – Auf Ana.</td></tr>
<tr><td>answer</td><td>Ich warte <b>darauf</b>.</td><td>Ich warte <b>auf sie</b>.</td></tr>
<tr><td>question</td><td><b>Worüber</b> sprecht ihr? – Über das Konto.</td><td><b>Über wen</b> sprecht ihr? – Über den Chef.</td></tr>
<tr><td>answer</td><td>Wir sprechen <b>darüber</b>.</td><td>Wir sprechen <b>über ihn</b>.</td></tr></table>
<h3>3 · da(r)- + clause</h3>
<p><i>Ich freue mich <b>darauf</b>, dass du kommst. Denk <b>daran</b>, die PIN zu ändern!</i></p>`,
      ex: [
        ['f', '___ wartest du? – Auf die Karte. (wo + auf)', 'Worauf', 'wo + r + auf.'],
        ['f', 'Ich kümmere mich zu Hause ___. (da + um)', 'darum', 'da + r + um.'],
        ['f', '___ benutzt man eine Kreditkarte? (wo + für)', 'Wofür', 'No r before a consonant.'],
        ['f', '___ kann Sie mein Kollege informieren. (da + über)', 'Darüber', 'da + r + über.'],
        ['f', 'Auf ___ wartest du? – Auf meinen Bruder. (person)', 'wen', 'People: auf wen.'],
        ['f', 'Ich warte auf ___. (meinen Bruder)', 'ihn', 'People: preposition + pronoun.'],
        ['f', 'Denk ___, die Miete zu überweisen! (da + an)', 'daran', 'da + r + an.'],
        ['m', 'Worüber sprecht ihr?', 'Über den Vertrag.|Über ihn, den Vertrag.|Darüber den Vertrag.', 0, 'Answer with the noun.'],
        ['m', 'Freust du dich auf den Urlaub? – Ja, ich freue mich …', 'darauf.|auf ihn.|worauf.', 0, 'Thing: darauf.'],
        ['m', 'Sprichst du mit Herrn Schulz? – Ja, ich spreche …', 'mit ihm.|damit.|womit.', 0, 'Person: mit ihm.'],
        ['o', 'ich|habe|nicht|gedacht|daran', 'Ich habe nicht daran gedacht||Daran habe ich nicht gedacht', 'daran before the participle.'],
        ['t', 'What are you waiting for? (informal)', 'Worauf wartest du', 'Worauf …?']],
      extra: [
        ['f', '___ hast du Angst? (wo + vor)', 'Wovor', 'No r before a consonant.'],
        ['f', '___ schreibst du? – Mit dem Kuli. (wo + mit)', 'Womit', 'wo + mit.'],
        ['f', 'Ich bin ___ einverstanden. (da + mit)', 'damit', 'da + mit.'],
        ['f', '___ denkst du? – An meine Prüfung. (wo + an)', 'Woran', 'wo + r + an.'],
        ['f', 'Was kostet das? – ___ zahlen Sie 4,50 Euro. (da + für)', 'Dafür', 'da + für.'],
        ['f', 'Ich freue mich ___, dass du kommst. (da + auf)', 'darauf', 'da(r)- + dass-clause.'],
        ['m', 'Mit wem telefonierst du?', 'Mit meiner Mutter.|Damit.|Mit ihr Mutter.', 0, 'Person: mit wem.'],
        ['m', 'Wartest du auf den Brief? – Ja, …', 'darauf warte ich schon lange.|auf ihn warte ich schon lange den Brief.|worauf warte ich.', 0, 'darauf.'],
        ['m', 'Hast du an die Bestätigung gedacht? – Nein, …', 'daran habe ich nicht gedacht.|an sie habe ich nicht gedacht.|woran habe ich nicht gedacht.', 0, 'Thing: daran.'],
        ['o', 'worüber|habt|ihr|gesprochen', 'Worüber habt ihr gesprochen', 'Question word first.'],
        ['o', 'ich|kümmere|mich|morgen|darum', 'Ich kümmere mich morgen darum||Morgen kümmere ich mich darum', 'darum near the end.'],
        ['t', 'I didn\'t think of it.', 'Ich habe nicht daran gedacht|Daran habe ich nicht gedacht', 'daran.'],
        ['t', 'What are you talking about? (informal plural)', 'Worüber sprecht ihr|Worüber redet ihr', 'Worüber.'],
        ['t', 'I agree with that.', 'Ich bin damit einverstanden|Damit bin ich einverstanden', 'damit.']],
      trans: [['What are you waiting for? (informal)', 'Worauf wartest du'], ['I\'ll take care of it.', 'Ich kümmere mich darum'], ['What do you use it for?', 'Wofür benutzt man sie|Wofür benutzt man das|Wofür benutzen Sie das'],
        ['My colleague can inform you about it.', 'Mein Kollege kann Sie darüber informieren|Darüber kann Sie mein Kollege informieren'], ['Who are you waiting for? (informal)', 'Auf wen wartest du'], ['Don\'t forget to transfer the rent! (informal)', 'Denk daran, die Miete zu überweisen']] },
    { id: 'zahlen2', short: 'Big numbers and money', ecat: 'Numbers', title: 'Vier Euro fünfzig, 1.250 Euro, 24 Monate: numbers in money and contracts', goal: 'Read and say prices, large numbers, IBANs, percentages and ordinal dates.',
      target: 'Euro Cent tausend hundert Prozent Komma',
      body: `<h3>1 · Prices</h3>
<p><i>4,50 €</i> = <b>vier Euro fünfzig</b>. <i>0,80 €</i> = <b>achtzig Cent</b>. Germans write a <b>comma</b> for decimals and a <b>point</b> for thousands: <i>1.250,00 €</i> = eintausendzweihundertfünfzig Euro.</p>
<h3>2 · Big numbers – one word</h3>
<table><tr><th>number</th><th>said</th></tr>
<tr><td>120</td><td>(ein)hundertzwanzig</td></tr><tr><td>850</td><td>achthundertfünfzig</td></tr>
<tr><td>1.400</td><td>(ein)tausendvierhundert</td></tr><tr><td>2.375</td><td>zweitausenddreihundertfünfundsiebzig</td></tr>
<tr><td>10.000</td><td>zehntausend</td></tr><tr><td>1.000.000</td><td>eine Million</td></tr></table>
<h3>3 · IBAN, phone numbers, percentages</h3>
<p>IBAN and phone numbers: in pairs or single digits – <i>DE 89 … = D E neunundachtzig …</i>. Ask: <i>Können Sie das bitte langsam wiederholen?</i><br><i>3 %</i> = drei <b>Prozent</b>. <i>2,5 %</i> = zwei <b>Komma</b> fünf Prozent.</p>
<h3>4 · Years and dates</h3>
<p><i>2022</i> = zweitausendzweiundzwanzig. <i>1998</i> = neunzehnhundertachtundneunzig. <i>am 1. Mai</i> = am <b>ersten</b> Mai.</p>`,
      ex: [
        ['m', '4,50 € is said:', 'vier Euro fünfzig|vier Komma fünfzig Euro|vierhundertfünfzig Euro', 0, 'Euro first, then cents.'],
        ['m', '1.250 € means:', 'one thousand two hundred and fifty euros|one point two five euros|twelve thousand five hundred euros', 0, 'The point marks thousands.'],
        ['m', '0,80 € is said:', 'achtzig Cent|null Euro achtzig Cent|acht Cent', 0, 'Under one euro: Cent.'],
        ['f', '24 Monate = ___ Monate (in words)', 'vierundzwanzig', 'Units before tens.'],
        ['f', '350 = drei___fünfzig', 'hundert', 'dreihundertfünfzig.'],
        ['f', '2.000 = zwei___', 'tausend', 'zweitausend.'],
        ['f', '3 % = drei ___', 'Prozent', 'Prozent.'],
        ['m', '1998 is said:', 'neunzehnhundertachtundneunzig|eintausendneunhundertachtundneunzig|neunzehnachtundneunzig', 0, 'Years before 2000: hundreds.'],
        ['m', '2022 is said:', 'zweitausendzweiundzwanzig|zwanzig zweiundzwanzig|zweitausendzwanzigzwei', 0, 'From 2000: zweitausend…'],
        ['m', 'am 1. Mai is said:', 'am ersten Mai|am einen Mai|am eins Mai', 0, 'Ordinal: ersten.'],
        ['f', '2,5 % = zwei ___ fünf Prozent', 'Komma', 'Decimal: Komma.'],
        ['t', 'It costs four euros fifty. (in words)', 'Es kostet vier Euro fünfzig|Das kostet vier Euro fünfzig', 'vier Euro fünfzig.']],
      extra: [
        ['f', '180 = hundert___', 'achtzig', 'hundertachtzig.'],
        ['f', '12,99 € = zwölf Euro ___ (in words)', 'neunundneunzig', 'neunundneunzig.'],
        ['f', '1.500 = ___ fünfhundert', 'tausend', 'tausendfünfhundert.'],
        ['f', 'am 3. Juni = am ___ Juni', 'dritten', 'dritten.'],
        ['f', '15 % = fünfzehn ___', 'Prozent', 'Prozent.'],
        ['f', '475 = vier___fünfundsiebzig', 'hundert', 'vierhundertfünfundsiebzig.'],
        ['m', '9,90 € is said:', 'neun Euro neunzig|neunzig Euro neun|neun Komma neun Euro', 0, 'Euro, then cents.'],
        ['m', 'Which is written correctly in German?', '1.250,50 €|1,250.50 €|1250.50 €', 0, 'Point for thousands, comma for decimals.'],
        ['m', 'You didn\'t understand the IBAN:', 'Können Sie das bitte langsam wiederholen?|Können Sie das bitte schnell sagen?|Das verstehe ich.', 0, 'Ask to repeat slowly.'],
        ['f', '67 = sieben___sechzig', 'und', 'siebenundsechzig.'],
        ['f', '2010 = zweitausend___', 'zehn', 'zweitausendzehn.'],
        ['t', 'The account costs 4.50 euros a month.', 'Das Konto kostet 4,50 Euro im Monat|Das Konto kostet vier Euro fünfzig im Monat|Das Konto kostet 4,50 Euro pro Monat|Das Konto kostet vier Euro fünfzig pro Monat', 'im Monat / pro Monat.'],
        ['t', 'Could you repeat that slowly, please?', 'Können Sie das bitte langsam wiederholen|Könnten Sie das bitte langsam wiederholen', 'langsam wiederholen.'],
        ['t', 'The contract runs for 24 months.', 'Der Vertrag läuft 24 Monate|Der Vertrag läuft vierundzwanzig Monate', 'läuft.']],
      trans: [['It costs four euros fifty a month.', 'Es kostet vier Euro fünfzig im Monat|Es kostet 4,50 Euro im Monat|Das kostet vier Euro fünfzig im Monat'], ['The contract runs for 24 months.', 'Der Vertrag läuft 24 Monate|Der Vertrag läuft vierundzwanzig Monate'], ['Could you repeat that slowly, please?', 'Können Sie das bitte langsam wiederholen|Könnten Sie das bitte langsam wiederholen'],
        ['I started on the first of May.', 'Ich habe am ersten Mai angefangen|Ich habe am 1. Mai angefangen'], ['The rent is 850 euros.', 'Die Miete ist 850 Euro|Die Miete beträgt 850 Euro|Die Miete kostet 850 Euro'], ['That\'s three percent.', 'Das sind drei Prozent|Das ist drei Prozent']] }
  ],
  roleplay: { title: 'Cancelling a phone contract by phone', role: 'You are Herr Becker from the customer service of the phone company "FunkNet". The learner calls to cancel their phone contract. Ask for their customer number and name, explain that the minimum term ends on 31 March and they can cancel from then. Try once to keep them with an offer (10 GB more data for the same price). If they say no, accept politely and promise a written confirmation by email. Use Sie.', start: 'FunkNet Kundenservice, mein Name ist Becker. Was kann ich für Sie tun?' },
  writing: { title: 'Cancelling a gym membership', prompt: 'Sie ziehen nach Hamburg und möchten Ihren Vertrag beim Fitnessstudio „FitPlus" kündigen. Schreiben Sie eine Kündigung (50–70 Wörter): Name, Mitgliedsnummer, ab wann, Grund. Bitten Sie um eine schriftliche Bestätigung.',
    model: 'Sehr geehrte Damen und Herren,\nhiermit kündige ich meinen Vertrag (Mitgliedsnummer 40817) zum nächstmöglichen Zeitpunkt. Ich ziehe Ende Juni nach Hamburg und kann das Studio deshalb nicht mehr benutzen. Bitte schicken Sie mir eine schriftliche Bestätigung der Kündigung und das genaue Datum des Vertragsendes.\nVielen Dank im Voraus.\nMit freundlichen Grüßen\nAna Costa',
    rubric: [['I wrote my name and membership number.', 'I used "Hiermit kündige ich …".', 'I said from when (zum nächstmöglichen Zeitpunkt or a date).', 'I asked for a written confirmation (bitten um).', 'Formal greeting and closing.'], 'Ask them to stop the direct debit after the last month.'] },
  transfer: { title: 'Picking up a parcel at the post office', who: 'the clerk at the post office',
    sit: 'You weren\'t at home when the postman came. You have a notification card and go to the post office to pick up your parcel. You also want to send a small parcel to your sister in Spain.',
    goals: ['Pick up your parcel (show the card and your ID)', 'Send a parcel abroad and ask about price and time', 'React when there is a problem with your ID'],
    open: 'Der Nächste, bitte! Guten Tag.',
    twist: 'Hm, auf der Karte steht aber ein anderer Name – Herr Costa. Ist das Ihr Mann? Dann brauche ich eine Vollmacht von ihm.',
    m1: 'Guten Tag. Ich möchte dieses Paket abholen. Hier ist die Benachrichtigungskarte und mein Ausweis.',
    m2: 'Ach so, das Paket ist für meinen Mann. Die Vollmacht habe ich nicht dabei. Ich komme morgen mit der Vollmacht wieder. Aber ich möchte noch ein Päckchen nach Spanien schicken.',
    conv: [[0, 'Der Nächste, bitte! Guten Tag.', 'Next, please! Hello.'],
      [1, 'Guten Tag. Ich möchte dieses Paket abholen. Hier ist die Karte.', 'Hello. I\'d like to pick up this parcel. Here\'s the card.'],
      [0, 'Danke. Haben Sie auch Ihren Ausweis dabei?', 'Thank you. Do you have your ID with you too?'],
      [1, 'Ja, hier, bitte.', 'Yes, here you are.'],
      [0, 'Hm, auf der Karte steht aber Herr Costa. Ist das Ihr Mann?', 'Hmm, but the card says Mr Costa. Is that your husband?'],
      [1, 'Ja, genau. Er arbeitet heute.', 'Yes, exactly. He\'s working today.'],
      [0, 'Dann brauche ich eine Vollmacht von ihm. Die steht hinten auf der Karte.', 'Then I need an authorisation from him. It\'s on the back of the card.'],
      [1, 'Ach so, das wusste ich nicht. Dann komme ich morgen wieder.', 'Oh, I didn\'t know that. Then I\'ll come back tomorrow.'],
      [0, 'Gut. Das Paket bleibt sieben Tage hier. Kann ich sonst noch etwas für Sie tun?', 'Good. The parcel stays here for seven days. Can I do anything else for you?'],
      [1, 'Ja, ich möchte dieses Päckchen nach Spanien schicken. Was kostet das?', 'Yes, I\'d like to send this small parcel to Spain. How much does that cost?'],
      [0, 'Moment, ich wiege es. Ein Kilo zweihundert … das macht 10,49 Euro.', 'One moment, I\'ll weigh it. One kilo two hundred … that comes to 10.49 euros.'],
      [1, 'Und wie lange dauert es, bis es ankommt?', 'And how long does it take to arrive?'],
      [0, 'Ungefähr fünf bis acht Werktage.', 'About five to eight working days.'],
      [1, 'Okay. Kann ich mit Karte zahlen?', 'OK. Can I pay by card?'],
      [0, 'Natürlich. Hier ist Ihr Beleg mit der Sendungsnummer.', 'Of course. Here is your receipt with the tracking number.']] },
  talk: {
    quick: [
      ['Wie bezahlen Sie meistens: bar oder mit Karte?', 'How do you usually pay: cash or by card?', 'Im Supermarkt zahle ich meistens mit Karte, aber auf dem Markt bar.'],
      ['Worum müssen Sie sich diese Woche kümmern?', 'What do you have to take care of this week?', 'Ich muss mich um meinen Handyvertrag kümmern, er läuft bald aus.'],
      ['Worauf freuen Sie sich?', 'What are you looking forward to?', 'Ich freue mich auf den Sommer, weil meine Eltern zu Besuch kommen.']],
    twist: { say: 'Oh, das tut mir leid – das System ist gerade abgestürzt. Können Sie in einer Stunde wiederkommen?', en: 'Oh, I\'m sorry – the system has just crashed. Can you come back in an hour?', opts: [
      ['Das ist schade. Kann ich nicht einen Termin für morgen machen?', true, 'You react and suggest another option.'],
      ['Kein Problem, dann komme ich nach dem Mittagessen wieder.', true, 'You agree and say when.'],
      ['Gut, dann unterschreibe ich jetzt.', false, 'Listen again: the system has crashed.']] },
    talk: { who: 'Frau Klein, a bank advisor', start: 'a', nodes: {
      a: ['Guten Tag! Wie kann ich Ihnen helfen?', 'Hello! How can I help you?', 'Ich möchte ein Konto eröffnen.',
        [[['konto', 'eröffnen', 'girokonto'], 'Gern. Haben Sie Ihren Ausweis dabei?', 'Gladly. Do you have your ID with you?', 'b'],
         [['überweisung', 'überweisen', 'geld', 'schicken'], 'Gern. Wohin möchten Sie das Geld schicken?', 'Gladly. Where would you like to send the money?', 'c']], 0],
      b: ['Haben Sie Ihren Ausweis dabei?', 'Do you have your ID with you?', 'Ja, hier ist mein Pass.',
        [[['ja', 'pass', 'hier', 'ausweis'], 'Danke. Das Konto kostet vier Euro fünfzig im Monat. Haben Sie Fragen?', 'Thank you. The account costs 4.50 a month. Do you have questions?', 'd'],
         [['nein', 'leider', 'vergessen'], 'Dann kommen Sie bitte morgen mit dem Pass wieder.', 'Then please come back tomorrow with your passport.', 'z']], 0],
      c: ['Wohin möchten Sie das Geld schicken?', 'Where would you like to send the money?', 'Nach Brasilien, an meine Familie.',
        [[['nach', 'brasilien', 'familie', 'türkei', 'polen', 'ausland', 'land'], 'Das geht mit einer Auslandsüberweisung. Haben Sie Fragen?', 'That works with an international transfer. Do you have questions?', 'd']], 0],
      d: ['Haben Sie noch Fragen?', 'Do you have any more questions?', 'Wie lange dauert es, bis die Karte kommt?',
        [[['wie lange', 'dauert', 'karte', 'wann'], 'Ungefähr eine Woche. Die PIN kommt extra.', 'About a week. The PIN comes separately.', 'z'],
         [['nein', 'danke', 'alles'], 'Gut. Einen schönen Tag noch!', 'Good. Have a nice day!', 'z']], 0],
      z: ['Auf Wiedersehen!', 'Goodbye!'] } },
    chunks: [['Ich möchte ein Konto eröffnen.', 'I\'d like to open an account.', 'at the bank'], ['Hiermit kündige ich …', 'I hereby cancel …', 'cancelling'], ['Ich bitte um eine Bestätigung.', 'I ask for a confirmation.', 'formal requests'], ['Ich kümmere mich darum.', 'I\'ll take care of it.', 'promising'], ['Was kostet das im Monat?', 'How much is that a month?', 'asking about costs'], ['Können Sie das bitte wiederholen?', 'Could you repeat that, please?', 'numbers, IBAN']]
  },
  task: ['write', 'I can cancel a contract in writing.', 'Your internet provider "NetzPlus" can\'t provide internet at your new address. Write a short cancellation by email.', ['Give your customer number and new address', 'Say that you are cancelling and why (Sonderkündigung)', 'Ask for a written confirmation'], 'Sehr geehrte Damen und Herren, hiermit kündige ich meinen Internetvertrag (Kundennummer 558210) zum 31. Juli. Ich ziehe am 1. August in die Gartenstraße 12 in Kassel. Dort können Sie leider kein Internet liefern. Deshalb nutze ich mein Sonderkündigungsrecht. Bitte schicken Sie mir eine schriftliche Bestätigung. Mit freundlichen Grüßen, Ana Costa'],
  gloss: { schulz: '(name)', ana: '(name)', 'stelle angefangen': 'started a job', kontonummer: 'account number', pass: 'passport', darin: 'in it', girokarte: 'debit card', extra: 'extra, separately', alltag: 'everyday life', 'online-shopping': 'online shopping', 'online-banking': 'online banking', zugangsdaten: 'login details', 'per post': 'by post', automatisch: 'automatically', ungefähr: 'roughly', brief: 'letter', brasilien: 'Brazil', auslandsüberweisung: 'international transfer', genauer: 'in more detail', kollege: 'colleague', miete: 'rent', iban: 'IBAN', vermieters: 'landlord\'s', blatt: 'sheet', 'heute noch': 'today still' },
  dictation: [['Ich möchte gern ein Girokonto eröffnen.', 'I\'d like to open a current account.'], ['Mein Arbeitgeber wartet auf meine Kontonummer.', 'My employer is waiting for my account number.'], ['Ich kümmere mich zu Hause darum.', 'I\'ll take care of it at home.'], ['Hiermit kündige ich meinen Vertrag.', 'I hereby cancel my contract.']]
});

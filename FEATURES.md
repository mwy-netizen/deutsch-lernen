# Feature checklist: everything from "Nederlands leren", carried into "Deutsch lernen"

Ticked = built and checked in the German pilot (tested in the browser on 20 December 2026). Notes say how it was adapted, or why it is left out.
"Checked" means: opened as a new user, used, no console errors. Microphone features could not be tried in the test browser (no microphone access there); they use the same code as the Dutch app.

## Unit flow
- [x] Path per unit: Recap → Read → Grammar 1 → Listen → Grammar 2 → Write sentences → Speak → Grammar 3 → Real life (write) → Real life (speak) → Test. All 43 steps of units 1–4 open without errors.
- [x] Small parts with "← Previous part / Next part →" bars at top and bottom
- [x] A skipped part is not counted as done (Skip leaves "0 of 43 steps done")
- [x] Unit locks and boss battle per unit (boss emojis for u1–u4; boss messages in German)

## Read and Listen
- [x] Text first, orange key words to guess or tap
- [x] Key-words recap after the text
- [x] Spelling practice; wrong answers come back at the end
- [x] Easier and challenge version of every text (4 texts); Read aloud plays the version shown
- [x] Dialogue with gist question, lines, recap and drill (6 dialogues: 4 unit dialogues + bakery + asking the way)
- [x] Speeds up to 1.5×
- [x] "How it really sounds" reductions card (German: wir → wa, haben wir → hamwa, ist es → isses, nicht → nich, …)

## Words
- [x] One-tap "+ Study this word"; picked words skip the daily limit
- [x] Glossary (tap any word in a text): unit words + 11 frequency decks + gloss.js for verb forms, numbers and names
- [x] Word decks per unit (36–44 words each) + frequency starter list (basics and numbers, 40 words, + 11 themed A1 decks, 222 words; all with example sentences)
- [x] der / die / das colours and article checks (3 genders; Der/Die/Das Sprint game with keys 1–3)

## Review
- [x] Spaced review, production first (English → German)
- [x] Mistake trainer
- [x] Daily mixed lesson

## Grammar
- [x] Typed-first multiple choice, fill-in, word order tiles, translation (12 lessons; 6 translation sentences each)
- [x] 25+ items per lesson (27–30 each: base + extra items), 12 + 5 random items per round
- [x] Explanations for wrong answers (German rules: verb second, separable verbs, accusative, umlaut plurals, …)
- [x] German answer checking: ä/ö/ü may be typed as ae/oe/ue, ß as ss; a missing umlaut counts as a real mistake (mochte ≠ möchte); a noun typed without its capital is accepted with a note

## Speak ladder
- [x] Sounds (14: ü, ö, ä, ch in ich, ch in ach, r, z/tz, w, v, ei/ie, eu/äu, sch/sp/st, -er/-e, b d g at the end) and 16 sound pairs (Mitte/Miete, Apfel/Äpfel, …)
- [x] Repeat, shadow
- [x] 20-second timed answers (3 questions per unit)
- [x] Scripted conversation with repair phrases ("Entschuldigung, können Sie das wiederholen?")
- [x] Unexpected twist (one per unit)
- [x] Keyword-branching free conversation (no AI); keywords now match with or without umlauts
- [x] Useful phrase chunks per unit (6 each)
- [x] One-minute monologue, record yourself

## Test
- [x] 70 % pass, 60 % per skill, repair plan
- [x] Can-do task with 3-point rubric (u1/u2 write, u3/u4 speak)
- [x] One-week and one-month checks that feed skill bars and reopen weak grammar (same engine; not waited out in testing)

## Progress and backup
- [x] Skill bars (vocabulary, grammar, listening, reading, speaking ×2, writing), progress page, skill profile, level bar "A1+ → A2"
- [x] Download / restore backup file, weekly reminder, auto backup to a file in Edge. Own storage names (de-lernen-v1, dlernen-audio, deutsch-lernen-backup), so the German and Dutch apps never overwrite each other, even on the same website.

## Other
- [x] Placement test (listening, reading, writing banks A1–B1; 28 questions)
- [x] Exam practice: DTZ, Goethe/telc B1, Leben in Deutschland (24 practice questions in 4 themes), timed reading, listening and mock exam
- [x] Games (7), story serial "Die Zettel im Treppenhaus" (4 episodes) + case file, 3 short stories, 12 weekly missions with city map, 5 city quests, 12 jokes, 10 culture cards
- [x] Videos with quizzes (`clips.js`, made by `gen_clips.py` from each video's German subtitles): **39 real YouTube clips, every one with a listening quiz** (gap text from course words, dictation, order-the-scenes for stories and dialogues, key words with English). All are public, embeddable and not age-restricted (checked with yt-dlp, 20 Dec 2026).
  - **Every grammar lesson** (12) has a required teacher video plus 1–2 optional ones: Hallo Deutschschule, Benjamin – Der Deutschlehrer, DeutschBits, KreativDeutsch, Die Deutsche Biene, Deutschak, Andrea Thionville, Easy German, Easy Languages, DW Nicos Weg.
  - **Every unit's speaking step** has a required video: u1 Nicos Weg 1 "Hallo!", u2 Nicos Weg 51 "Sonst noch etwas?", u3 Easy German "Das Leben in einer WG", u4 Lena "Beim Arzt anrufen". Plus extras (Super Easy German, Easy German street and shop videos, a flat viewing).
  - The Extra-Videos page, clip of the day, unit warm-ups and the `#validate` check (0 required videos without a quiz) all work. Embeds use German captions (`cc_lang_pref=de`).
  - Dictation and order lines from automatic subtitles were read by hand; unchecked auto-caption clips keep only gap text and key words.
  - Still to add when YouTube allows the subtitle download (HTTP 429 now): 14 more Nicos Weg episodes for u1–u4 (Auf dem Amt, Was darf es sein?, Meine Wohnung, Wo ist der Aufzug?, Beim Arzt, Gute Besserung …). They are already listed in `gen_clips.py`; re-running it adds them automatically.
- [x] Optional AI tutor: Helga Becker, the neighbour (Claude API key stored only in this browser, under its own name)
- [x] `#validate` checker extended for German (nouns need a capital, no Dutch articles, deck words need examples): 0 errors, 0 warnings
- [x] Centred 1040 px layout (checked at 1440 px wide and on a 375 px phone: no sideways scrolling); every button and label starts with a capital letter

## Layout round (ported from the Dutch app, 21 December 2026)
- [x] One arrow bar (← segments →) at the top of each unit step; no duplicate back buttons inside units
- [x] Read/Listen: text or dialogue on the left, one question at a time on the right (no-scroll split)
- [x] Grammar explanation in two columns; video pages with a short title, video left, quiz right
- [x] Speaking ladder: one stage per page inside a unit
- [x] Checked: all parts of units 1–4 open with no console errors, German audio plays on every page with audio, every grammar step and the speaking step have a relevant required video; no sideways scrolling on a phone (iPhone 13 size)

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

## UX round (from the Unit 1 UX review, 21 December 2026)
Done:
- [x] One button per recording: Play → Stop → Play, for every word, line, text and dialogue; starting another stops the previous one; leaving a page or part stops playback. The top-bar Stop only shows while something plays.
- [x] Labelled "← Previous" and "Continue →" buttons, with a "Part x of y" menu; one labelled lesson progress bar (top): green = done, blue = here, orange stripes = skipped, grey = to do.
- [x] "Exit exercise" / "Exit game" / "Stop recording" / "Finish" instead of several buttons called Stop.
- [x] "Report a mistake": small, quiet, once per screen (kept visible).
- [x] German menu names kept; the English under them is quieter. Progress (Fortschritt) is now a main menu item.
- [x] Consistent line icons for play, stop, microphone and video; one radius / shadow / colour-purpose system (orange = main action, blue = audio and navigation, green = done, red = mistakes).
- [x] Dashboard: the current unit first (goal, steps done, minutes left, step list, one Continue button); skill statistics moved to the Progress page; other units collapsed.
- [x] Reading: no underline under every word (key words stay highlighted, every word still tappable); the sentence being read aloud is highlighted; compact Easier / Challenge switch; text card only as tall as the text; play button on each key-word recap card.
- [x] Listening: a listening player (play/stop, who is speaking, progress); transcript as a conversation with a replay button per line and the current line highlighted; "1 · First listen" and "2 · Listen for detail" look different.
- [x] Grammar: short titles (e.g. "Present tense") with the goal underneath; Continue button after the whole explanation; "📖 Rule" opens the explanation during practice; colour code pronoun (blue) / stem / ending (orange); present tense split into 6 small sections (du/Sie, stem, endings, spelling rules, sein & haben, vowel-change verbs folded away for later).
- [x] Videos: a video is required only if it is 8 minutes or shorter. Accusative now uses the 3½-minute café video as the required one; Modal verbs and Imperative have only long videos (12 min) in the library, so they are optional there. Optional videos are listed separately with their own Watch buttons.
- [x] Write sentences: 💡 hint, "Try again" after a wrong answer (does not change the score), and a review of your mistakes at the end. Single-answer inputs are narrower.
- [x] Speaking: Listen → Say it → Compare for each line; shadowing inside the step (three rounds, line replay); one question at a time; round countdown and a red "Recording" indicator; scripted and free conversation as two separate stages; a large circular one-minute timer; the pronunciation drill opens only the sounds it is about; the free conversation looks like a chat. Useful phrases are shown in Units 1–2 and are a help panel from Unit 3 on.
- [x] Real-life writing: Write → Review → Revise; word count as a progress bar; model answer next to your text on a computer; revision starts with your text; Save is always visible and says what is still missing; drafts save automatically.
- [x] Real-life speaking: situation and goals shown once; one question at a time; goals as a checklist; your recording next to the model; boss battle moved to the end as an optional challenge.
- [x] Unit test: test mode banner, no live score or feedback until the results; results by skill (already) plus a list of your mistakes with the right answers; repair plan for weak skills (already); reading questions come from the unit's story episode (new text); test + can-do task end in one "Unit complete" screen.

Left out on purpose (agreed): one interface language, a speed control next to every player, hiding Report in a menu, folding useful phrases in Units 1–2, narrow whole-page layouts, recalculating times around a 19-minute video, and new reading/listening material for every unit test.

## Declutter round ("show, don't tell", 22 December 2026, as in the Dutch app)
- [x] Right answers move on by themselves after 0.45 s on every question type (wrong answers wait); slim one-row top bar on phones.
- [x] No "Step x of y" / "Part x of y" text, no time estimates; the part menu shows only part names.
- [x] Key-word cards: tap the card to see the meaning.
- [x] Spelling practice: type straight into the gap in the sentence; no instructions.
- [x] Grammar: aligned table columns; no "tap to hear" hints; a quick check in each explanation (3 cells of a table become gaps; Check / Show).
- [x] First listen is called "Listening for gist", without banners or descriptions.
- [x] Recording: a mic button only (red while recording); no "No microphone check" notes; speak-a-minute starts with a big mic button.
- [x] Shadowing: Play pauses after each line long enough to repeat it (the line is marked 🗣️), three rounds.
- [x] Speaking order: Listen and repeat → Shadowing → Conversation → Answer without a script → Speak for a minute.
- [x] Pronunciation drill opens right under its own button.
- [x] Previous / Continue on every page of a unit step, also results screens.
- [x] Real life: speak is one page: a 15-line conversation per unit (Bürgeramt, bakery, call from the landlord, pharmacy), your turns with mic, 💡 example and your recording next to the model; a bar with the unit's words (tap for the meaning); goals checklist and the optional boss battle at the end.

## The whole course (22 December 2026)
- [x] All 38 units of CURRICULUM.md are built: A1+ 1–12, A2 13–25, B1 26–38. Each unit has words with examples from its own texts, a dialogue and a reading text (with an easier version; A2/B1 with questions in German), three grammar lessons (explanation, 12 exercises, about 14 extra exercises, 6 sentences to translate), a role-play, a writing task with a checklist, a real-life page with a 15-line conversation, speaking practice (quick questions, a twist, a guided conversation, useful chunks), a task, a dictation and a unit test.
- [x] Level finales: Unit 12 (A1+ review), Unit 25 (DTZ training: planning together, describing a picture, notices, formal message) and Unit 38 (Goethe / telc / DTZ B1 training: presentation, full oral exam, three-text writing mock).
- [x] Extra material (extra2.js): 36 more Leben-in-Deutschland questions (now about 60, four themes), six new short stories (three A2, three B1), eight new real-life missions for A2/B1.
- Units 5+ have no videos yet: the clip library has no matching clips and YouTube can't be searched from here.

## Learning round (22 December 2026)

- **Welcome:** the first start only asks your level (4 buttons). Settings are folded into Learning, Sound, About you and AI tutor.
- **Phone:** a bottom tab bar (Kurs, Wörter, Grammatik, Mehr) replaces the top bar; "Mehr" opens the other sections and Settings.
- **Desktop sidebar:** under "Extra practice", the current unit's steps are drop-downs, and each step lists its parts. Clicking a part jumps there. The part drop-down in the middle of the top bar is only shown on phones.
- **Word review:** only the card and its buttons.
- **Translations:** common alternatives are accepted (time word first with the verb before the subject, zum/zur/im contractions). Without the AI check, an "I was right" button appears.
- **Wrong answers written per unit** (learn.js): the gist question and the scripted conversation use close but clearly wrong options.
- **Real life: speak:** "About you" (name, country, town, job) is used in the example answers. "Done" unlocks when every turn is typed or recorded.
- **Write sentences:** starts with two word-order exercises, then new sentences from the unit's words, plus two from earlier units.
- **Evidence:** a wrong reading or listening answer shows the line that holds the answer, highlighted in the text or dialogue.
- **Shadowing:** your turn is an orange bubble with a mic and a bar that drains over the pause; the line being played gets a soft blue fill.
- **Quick answers:** 6 s for a one-sentence model answer, 10 s for longer ones; the button and the ring show the same time.

The new German content in learn.js was written for this course and has not been checked by a native speaker.

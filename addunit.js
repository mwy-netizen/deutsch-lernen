/* Adds a whole unit to the course from one data file (units/uNN.js). Loaded after all other content files.
   A unit pack: { id, level, title, en, goal, culture, boss, words (text block, one word per line: German|English|example with [word]|English example),
     grammar: [{ id, title, short, goal, body (HTML), ex: [...], extra: [...], trans: [[en, de]], target: 'forms to highlight', ecat, wo }],
     dialogue: { id, title, who: [a, b], lines: [[0|1, text]], qs: [[question, a|b|c, index]], qsDE },
     text: { id, title, text, easy, gloss: 'word:meaning;…', qs, qsDE },
     roleplay: { title, role, start }, writing: { title, prompt, model, rubric: [[checks], challenge] },
     transfer: { title, who, sit, goals, open, twist, m1, m2, conv }, talk: { quick, twist, talk, chunks }, task: [...],
     episode: { title, text, gloss, qs }, gloss: { word: meaning }, dictation: [[de, en]] }
   All German content is original, written for this course. */
window.NL.addUnit = function (P) {
  const NL = window.NL, word = NL._word;
  NL.gshort = NL.gshort || {}; NL.gtarget = NL.gtarget || {}; NL.ecat = NL.ecat || {}; NL.wo = NL.wo || {}; NL.boss = NL.boss || {}; NL.wrub = NL.wrub || {};
  window.NL_GRAMX = window.NL_GRAMX || {}; NL.transBank = NL.transBank || {}; NL.easyTexts = NL.easyTexts || {};
  NL.qsNL = NL.qsNL || { d: {}, t: {} };
  for (const g of P.grammar) {
    NL.grammar.push({ id: g.id, level: P.level, title: g.title, goal: g.goal, body: g.body, ex: g.ex });
    if (g.extra) window.NL_GRAMX[g.id] = g.extra;
    if (g.trans) NL.transBank[g.id] = g.trans;
    if (g.short) NL.gshort[g.id] = g.short;
    if (g.target) NL.gtarget[g.id] = g.target;
    if (g.ecat) NL.ecat[g.id] = g.ecat;
    if (g.wo) NL.wo[g.id] = g.wo;
  }
  const D = P.dialogue; NL.dialogues.push({ id: D.id, level: P.level, title: D.title, who: D.who, lines: D.lines, qs: D.qs });
  if (D.qsDE) NL.qsNL.d[D.id] = D.qsDE;
  const T = P.text; NL.texts.push({ id: T.id, level: P.level, title: T.title, text: T.text, qs: T.qs,
    gloss: Object.fromEntries(String(T.gloss || '').split(';').map(p => p.split(':').map(s => s.trim())).filter(p => p[0])) });
  if (T.easy) NL.easyTexts[T.id] = T.easy;
  if (T.qsDE) NL.qsNL.t[T.id] = T.qsDE;
  NL.roleplays.splice(NL.roleplays.findIndex(r => r.id === 'frei'), 0, { id: P.id + '-rp', level: P.level, ...P.roleplay });
  const wi = NL.writing.push({ level: P.level, title: P.writing.title, prompt: P.writing.prompt, model: P.writing.model }) - 1;
  if (P.writing.rubric) NL.wrub[wi] = P.writing.rubric;
  NL.units.push({ id: P.id, level: P.level, title: P.title, en: P.en, goal: P.goal, dlg: D.id, text: T.id, gram: P.grammar.map(g => g.id), rp: P.id + '-rp', write: wi, culture: P.culture,
    words: P.words.trim().split('\n').map(l => word(l.trim(), { deck: P.id })) });
  if (P.transfer) (NL.transfer = NL.transfer || {})[P.id] = P.transfer;
  if (P.talk) (window.NL_TALK = window.NL_TALK || {})[P.id] = P.talk;
  if (P.task) (window.NL_TASKS = window.NL_TASKS || {})[P.id] = P.task;
  if (P.boss) NL.boss[P.id] = P.boss;
  if (P.episode && NL.serial) { NL.serial.eps.push({ u: P.id, ...P.episode }); if (P.play) (NL.serialPlay = NL.serialPlay || [])[NL.serial.eps.length - 1] = P.play; }
  if (P.gloss) Object.assign(window.NL_GLOSS = window.NL_GLOSS || {}, P.gloss);
  if (P.dictation) { const L = NL.dictation[P.level] = NL.dictation[P.level] || []; for (const [nl, en] of P.dictation) L.push({ nl, en }); }
};

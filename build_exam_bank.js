#!/usr/bin/env node
/**
 * build_exam_bank.js
 * Validates and compiles modular data/units/*.js Week 12 modules (+ WEEK12_ALL 100-question mock)
 * idempotently into window.MIDTERM_DATABASE (midterm_data.js) and ENGLISH_DATA (english_data.js).
 */

const fs = require('fs');
const path = require('path');
const { validateUnit } = require('./verify_phase_2.js');
const { validateModularUnit, hasDictationPhraseLeak } = require('./verify_phase_12.js');

const ROOT = __dirname;

const WEEK12_SPECS = [
  {
    mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_16_Food_Facts.md',
    jsRel: 'data/units/odg3_u16.js',
    expected: { id: 'ODG3_U16', unit_id: 'gra3_16', book_id: 'gra3', is_week13: true },
    requireWeek12: true,
  },
  {
    mdRel: '六年級上/課本/01_Oxford_Discover_3/Unit_16_The_Garden_of_Happiness.md',
    jsRel: 'data/units/od3_u16.js',
    expected: { id: 'OD3_U16', unit_id: 'od3_16', book_id: 'od3' },
    requireWeek12: true,
  },
  {
    mdRel: '六年級上/課本/03_Reading_with_Writing_6/Unit_09_Getting_to_Know_You.md',
    jsRel: 'data/units/rww6_u09.js',
    expected: { id: 'RWW6_U09', unit_id: 'rw6_9', book_id: 'rw6' },
    requireWeek12: true,
  },
  {
    mdRel: '六年級上/課本/05_Read_and_Discover_6_Space/Chapter_06_Life_on_Other_Planets.md',
    jsRel: 'data/units/space_ch06.js',
    expected: { id: 'SPACE_CH06', unit_id: 'rd6_6', book_id: 'rd6' },
    requireWeek12: true,
  },
  {
    mdRel: '六年級上/課本/04_Write_Right_3/Unit_06_A_Great_Person_in_History.md',
    jsRel: 'data/units/wr3_u06.js',
    expected: { id: 'WR3_U06', unit_id: 'wr3_6', book_id: 'wr3', is_week13: true },
    requireWeek12: true,
  },
];

const WEEK13_EXTRA_SPECS = [
  {
    mdRel: '六年級上/課本/03_Reading_with_Writing_6/Unit_06_Amazing_Journeys.md',
    jsRel: 'data/units/rww6_u06.js',
    expected: { id: 'RWW6_U06', unit_id: 'rw6_6', book_id: 'rw6', is_week13: true },
    requireWeek12: false,
  },
];

const WEEK14_EXTRA_SPECS = [
  {
    mdRel: '六年級上/課本/01_Oxford_Discover_3/Unit_17_My_Journey_with_Captain_Magellan.md',
    jsRel: 'data/units/od3_u17.js',
    expected: { id: 'OD3_U17', unit_id: 'od3_17', book_id: 'od3', is_week13: false },
    requireWeek12: false,
  },
  {
    mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_17_Staying_Safe.md',
    jsRel: 'data/units/odg3_u17.js',
    expected: { id: 'ODG3_U17', unit_id: 'gra3_17', book_id: 'gra3', is_week13: false },
    requireWeek12: false,
  },
  {
    mdRel: '六年級上/課本/04_Write_Right_3/Unit_07_Hope_You_Feel_Better.md',
    jsRel: 'data/units/wr3_u07.js',
    expected: { id: 'WR3_U07', unit_id: 'wr3_7', book_id: 'wr3', is_week13: false },
    requireWeek12: false,
  },
];

const WEEK16_EXTRA_SPECS = [
  {
    mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_18_Exciting_Expeditions.md',
    jsRel: 'data/units/odg3_u18.js',
    expected: { id: 'ODG3_U18', unit_id: 'gra3_18', book_id: 'gra3', is_week13: false },
    requireWeek12: false,
  },
];

const WEEK18_EXTRA_SPECS = [
  {
    mdRel: '六年級上/課本/04_Write_Right_3/Unit_08_How_to_Make_Spaghetti.md',
    jsRel: 'data/units/wr3_u08.js',
    expected: { id: 'WR3_U08', unit_id: 'wr3_8', book_id: 'wr3', is_week13: false },
    requireWeek12: false,
  },
];

const MODULAR_UNIT_SPECS = [
  ...WEEK12_SPECS,
  ...WEEK13_EXTRA_SPECS,
  ...WEEK14_EXTRA_SPECS,
  ...WEEK16_EXTRA_SPECS,
  ...WEEK18_EXTRA_SPECS,
];

const FULL_BOOK_NAME_BY_UNIT_ID = {
  ODG3_U16: 'Oxford Discover Grammar 3 • Unit 16',
  ODG3_U17: 'Oxford Discover Grammar 3 • Unit 17',
  ODG3_U18: 'Oxford Discover Grammar 3 • Unit 18',
  OD3_U16: 'Oxford Discover 3 • Unit 16',
  OD3_U17: 'Oxford Discover 3 • Unit 17',
  RWW6_U09: 'Reading with Writing 6 • Unit 9',
  RWW6_U06: 'Reading with Writing 6 • Unit 6',
  SPACE_CH06: 'Read and Discover 6: Space • Chapter 6',
  WR3_U06: 'Write Right 3 • Unit 6',
  WR3_U07: 'Write Right 3 • Unit 7',
  WR3_U08: 'Write Right 3 • Unit 8',
};

const LINE_EXCERPT_LOOKUP = {
  RWW6_U06: {
    'line 2': {
      excerpt: 'Standing on a corner, you ask someone how to get to a store.',
      target: 'corner',
      def: 'a place where two roads meet.',
    },
    'line 3': {
      excerpt: 'They tell you to "go two blocks north, turn left, and you\'ll be across the street from the bookstore."',
      target: 'Go two blocks',
      def: 'move this far.',
    },
    'line 4': {
      excerpt: 'They tell you to "go two blocks north, turn left, and you\'ll be across the street from the bookstore."',
      target: 'across the street from',
      def: 'on the other side.',
    },
    'line 33': {
      excerpt: 'In a race in a city, you might only need to cross the street to get to the finish line.',
      target: 'cross the street',
      def: 'go to the other side.',
    },
  },
  RWW6_U08: {
    'line 2': {
      excerpt: '"Can you hold the door?" the girl asked Erico in Italian.',
      target: 'Italian',
      def: 'a language from Italy.',
    },
    'line 10': {
      excerpt: '"You sound like you have a British accent, but you have an Italian name. Did you live in England, too?" asked Rosa.',
      target: 'accent',
      def: 'a way to pronounce words.',
    },
    'line 18': {
      excerpt: '"My name is Portuguese, but my family\'s from Australia."',
      target: 'Portuguese',
      def: 'from Portugal.',
    },
    'line 22': {
      excerpt: '"Do they speak Portuguese and English? Are they bilingual? Are you?"',
      target: 'bilingual',
      def: 'speaking two languages.',
    },
  },
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildMaskVariants(ans) {
  const clean = String(ans || '').trim();
  if (!clean) return [];
  const words = clean.split(/\s+/);
  if (words.length > 1) {
    const last = words[words.length - 1];
    const prefix = words.slice(0, -1).map(escapeRegExp).join('\\s+');
    const lastVars = buildMaskVariants(last);
    const first = words[0];
    const rest = words.slice(1).map(escapeRegExp).join('\\s+');
    const firstVars = buildMaskVariants(first);
    const out = [
      `${prefix}\\s+(?:${lastVars.join('|')})`,
      `(?:${firstVars.join('|')})\\s+${rest}`,
      escapeRegExp(clean),
    ];
    if (first.toLowerCase() === 'give') {
      out.push(`(?:gives|gave|given|giving|give)\\s+${rest}`);
    }
    return out;
  }
  const vars = new Set([escapeRegExp(clean)]);
  if (/ies$/i.test(clean) && clean.length > 3) {
    const base = escapeRegExp(clean.slice(0, -3));
    vars.add(`${base}(?:ies|ied|y)`);
  } else if (/oes$/i.test(clean) && clean.length > 3) {
    const base = escapeRegExp(clean.slice(0, -2));
    vars.add(`${base}(?:es|s)?`);
  } else if (/es$/i.test(clean) && clean.length > 3) {
    const base = escapeRegExp(clean.slice(0, -2));
    vars.add(`${base}(?:es|ed|ing|s)?`);
  } else if (/s$/i.test(clean) && !/ss$/i.test(clean) && clean.length > 3) {
    const base = escapeRegExp(clean.slice(0, -1));
    vars.add(`${base}(?:es|s|d|ed|ing)?`);
  } else if (/y$/i.test(clean) && clean.length > 2) {
    const base = escapeRegExp(clean.slice(0, -1));
    vars.add(`${base}(?:ies|ied|ying|y)`);
  } else {
    vars.add(`${escapeRegExp(clean)}(?:es|s|ed|d|ing)?`);
  }
  return Array.from(vars);
}

function maskAnswerInText(text, answer) {
  if (!text || !answer) return text || '';
  const vars = buildMaskVariants(answer);
  if (!vars.length) return text;
  const re = new RegExp(`\\b(?:${vars.join('|')})\\b`, 'gi');
  return String(text).replace(re, '________');
}

function enrichQuizItem(q, unitVocabMap, globalVocabMap, unitIdKey) {
  const next = clone(q);

  if (next.type === 'spelling_listen') {
    const ansLower = String(next.answer || '').toLowerCase().trim();
    const matchedVocab =
      next.vocab_card ||
      (unitVocabMap && unitVocabMap.get(ansLower)) ||
      (globalVocabMap && globalVocabMap.get(ansLower)) ||
      null;

    if (matchedVocab) {
      next.vocab_card = matchedVocab;
    }

    const maskedQ = maskAnswerInText(next.question || '', next.answer || '');
    next.question = maskedQ;

    // Derive target_chi cleanly
    let targetChi = '';
    const mFor = maskedQ.match(/Spell the target [^"]*?"([^"]+)"/);
    const mBracket = maskedQ.match(/表示「([^」]+)」/);
    if (mFor && mFor[1]) {
      targetChi = mFor[1].trim();
    } else if (mBracket && mBracket[1]) {
      targetChi = mBracket[1].trim();
    } else if (matchedVocab && (matchedVocab.chi || matchedVocab.meaning)) {
      targetChi = String(matchedVocab.chi || matchedVocab.meaning).trim();
    } else {
      const sentM = String(next.id || '').match(/TEA_W5_P07_A_Sent(\d+)/);
      if (sentM) {
        targetChi = `課文長篇整句聽寫默寫 — Reading with Writing 6 • Unit 6 定向越野（第 ${Number(sentM[1])} 句）`;
      } else if (next.explanation && typeof next.explanation === 'object' && next.explanation.point) {
        targetChi = String(next.explanation.point).trim();
      }
    }
    next.target_chi = maskAnswerInText(targetChi, next.answer || '');
    let rawPos = (matchedVocab && matchedVocab.pos) || next.target_pos || '';
    rawPos = maskAnswerInText(rawPos, next.answer || '').replace(/\)\s*________[\s\S]*$/, ')').trim();
    next.target_pos = rawPos;

    // Derive masked_example cleanly (prefer a sentence with an actual ________ blank)
    let maskedEx = '';
    let maskedExChi = '';
    const qQuoteM = maskedQ.match(/sentence:\s*"([^"]+)"/i);
    const qQuote = qQuoteM ? qQuoteM[1].trim() : '';
    const vcCtxRaw = (matchedVocab && (matchedVocab.context_eng || matchedVocab.example)) || '';
    const vcCtxMasked = vcCtxRaw ? maskAnswerInText(vcCtxRaw, next.answer || '') : '';

    if (qQuote && qQuote.includes('________')) {
      maskedEx = qQuote;
      if (vcCtxMasked === qQuote && matchedVocab && matchedVocab.context_chi) {
        maskedExChi = matchedVocab.context_chi;
      }
    } else if (vcCtxMasked && vcCtxMasked.includes('________')) {
      maskedEx = vcCtxMasked;
      maskedExChi = (matchedVocab && matchedVocab.context_chi) || '';
    } else if (qQuote) {
      maskedEx = qQuote;
    } else if (vcCtxMasked) {
      maskedEx = vcCtxMasked;
      maskedExChi = (matchedVocab && matchedVocab.context_chi) || '';
    }

    next.masked_example = maskedEx;
    if (maskedExChi) next.masked_example_chi = maskAnswerInText(maskedExChi, next.answer || '');
  }

  // Enrich legacy RWW6_U06 / RWW6_U08 "In line X, ..." questions with self-contained context
  const lineTable = LINE_EXCERPT_LOOKUP[unitIdKey];
  if (lineTable && /^In line \d+/i.test(next.question || '')) {
    const lineM = next.question.match(/In (line \d+)/i);
    const entry = lineM ? lineTable[lineM[1].toLowerCase()] : null;
    if (entry) {
      if (next.type === 'fill' || /______/.test(next.question)) {
        next.passage_excerpt = maskAnswerInText(entry.excerpt, entry.target);
        next.definition_clue = entry.def;
      } else {
        next.passage_excerpt = entry.excerpt;
      }
    }
  }

  return next;
}

function normalizeUnit(raw, globalVocabMap) {
  const u = clone(raw);
  const isW12 = u.is_week12 === true;
  const isW13 = u.is_week13 === true;
  const isW14 = u.is_week14 === true;
  const isW16 = u.is_week16 === true;
  const isW18 = u.is_week18 === true;
  const tagPrefix =
    isW18 && !isW12 && !isW13 && !isW14 && !isW16
      ? 'w18'
      : isW16 && !isW12 && !isW13 && !isW14
        ? 'w16'
        : isW14 && !isW12 && !isW13
          ? 'w14'
          : isW13 && !isW12
            ? 'w13'
            : 'w12';
  const defaultKsTag =
    isW18 && !isW12 && !isW13 && !isW14 && !isW16
      ? '⭐ Week 18 核心考點'
      : isW16 && !isW12 && !isW13 && !isW14
        ? '⭐ Week 16 核心考點'
        : isW14 && !isW12 && !isW13
          ? '⭐ Week 14 核心考點'
          : isW13 && !isW12
            ? '⭐ Week 13 核心考點'
            : '⭐ Week 12 核心考點';

  u.passages = (u.passages || []).map((p, idx) => ({
    ...p,
    sequence: p.sequence || idx + 1,
    eng: p.eng || (Array.isArray(p.sentences) ? p.sentences.map((s) => s.en).join(' ') : ''),
    chi: p.chi || (Array.isArray(p.sentences) ? p.sentences.map((s) => s.zh).join(' ') : ''),
    key_sentences: (p.key_sentences || []).map((ks) => ({
      sentence: ks.sentence || '',
      tag: ks.tag || defaultKsTag,
      note: ks.note || ks.point || '',
      point: ks.point || ks.note || '',
    })),
  }));

  u.vocab = (u.vocab || []).map((v, idx) => ({
    ...v,
    id: v.id || `voc_${tagPrefix}_${u.unit_id}_${idx + 1}`,
    book_id: u.book_id,
    unit_id: u.unit_id,
    is_midterm: true,
    is_week12: isW12,
    is_week13: isW13,
    is_week14: isW14,
    is_week16: isW16,
    is_week18: isW18,
    ipa: v.ipa || v.phonetic || '',
    phonetic: v.phonetic || v.ipa || '',
    chi: v.chi || v.meaning || '',
    meaning: v.meaning || v.chi || '',
    context_eng: v.context_eng || v.example || '',
    example: v.example || v.context_eng || '',
  }));

  u.grammar = (u.grammar || []).map((g, idx) => ({
    ...g,
    id: g.id || `gra_${tagPrefix}_${u.unit_id}_${idx + 1}`,
    book_id: u.book_id,
    unit_id: u.unit_id,
    is_week12: isW12,
    is_week13: isW13,
    is_week14: isW14,
    is_week16: isW16,
    is_week18: isW18,
  }));

  u.mistake_buster = (u.mistake_buster || []).map((m) => ({
    ...m,
    point: m.point || `${u.id} 必考偵錯`,
    wrong_index: m.wrong_index !== undefined ? m.wrong_index : m.error_token_index,
    error_token_index: m.error_token_index !== undefined ? m.error_token_index : m.wrong_index,
    fixed_sentence: m.fixed_sentence || m.correct_text || '',
    correct_text: m.correct_text || m.fixed_sentence || '',
    reason: m.reason || m.explanation || '',
    explanation: m.explanation || m.reason || '',
  }));

  const vocabByWord = new Map((u.vocab || []).map((v) => [String(v.word || '').toLowerCase().trim(), v]));
  u.quizzes = (u.quizzes || []).map((q) => {
    const enriched = enrichQuizItem(q, vocabByWord, globalVocabMap, u.id);
    if (enriched.type === 'passage_dictation') {
      const leak = hasDictationPhraseLeak(
        `${enriched.question || ''} ${enriched.target_chi || ''} ${enriched.part_instructions || ''}`,
        enriched.dictation_sentences
      );
      if (leak) {
        throw new Error(`passage_dictation leak detected in ${u.id} ${enriched.id}: "${leak}"`);
      }
    }
    return {
      ...enriched,
      book_id: u.book_id,
      unit_id: u.unit_id,
      is_midterm: true,
      is_week12: isW12,
      is_week13: isW13,
      is_week14: isW14,
      is_week16: isW16,
      is_week18: isW18,
    };
  });

  return u;
}

function buildCompositeWeek12(units) {
  const totalQ = units.reduce((acc, u) => acc + u.quizzes.length, 0);
  return {
    id: 'WEEK12_ALL',
    unit_id: 'week12_all',
    book_id: 'tea_midterm',
    book: 'Week 12 Quiz (*EL-3C) 五科全範圍大模考',
    display_title: `🚨 Week 12 (11/18 三) *EL-3C 五科全範圍 ${totalQ} 題大模考 (含聽寫+手寫+選擇)`,
    unit_title: `🚨 Week 12 Quiz (11/18 三) *EL-3C 五科全範圍總複習 (${totalQ} 題)`,
    big_question: '涵蓋 Reading with Writing 6 (Unit 9) + Read and Discover 6: Space (Chapter 6) + Oxford Discover Grammar 3 (Unit 16) + Write Right 3 (Unit 6) + Oxford Discover 3 (Unit 16) 全部 4D 實戰題',
    category: 'Week 12 必考衝刺',
    category_icon: '🚨',
    cefr: 'A2+ ~ B1',
    pages: 'Reading with Writing 6 p.62–67 · Read and Discover 6: Space p.24–27 · Oxford Discover Grammar 3 p.80–83 · Write Right 3 p.46–53 · Oxford Discover 3 p.156–163',
    is_midterm: true,
    is_week12: true,
    page_images: units.flatMap((u) => u.page_images || []),
    passages: units.flatMap((u) =>
      u.passages.map((p) => ({
        ...p,
        section_title: `【${FULL_BOOK_NAME_BY_UNIT_ID[u.id] || u.book}】${p.section_title}`,
      }))
    ),
    vocab: units.flatMap((u) => u.vocab),
    grammar: units.flatMap((u) => u.grammar),
    mistake_buster: units.flatMap((u) => u.mistake_buster),
    quizzes: units.flatMap((u) => u.quizzes),
  };
}

function buildCompositeWeek13(units) {
  const totalQ = units.reduce((acc, u) => acc + u.quizzes.length, 0);
  return {
    id: 'WEEK13_ALL',
    unit_id: 'week13_all',
    book_id: 'tea_midterm',
    book: 'Week 13 Quiz (*EL-3C) 三科全範圍大模考',
    display_title: `🚨 Week 13 (11/25 三) *EL-3C 三科全範圍 ${totalQ} 題大模考 (含段落盲聽+公式造句+傳記改錯)`,
    unit_title: `🚨 Week 13 Quiz (11/25 三) *EL-3C 三科全範圍總複習 (${totalQ} 題)`,
    big_question: '涵蓋 Reading with Writing 6 (Unit 6 段落聽寫) + Oxford Discover Grammar 3 (Unit 16) + Write Right 3 (Unit 6) 全部 4D 實戰題',
    category: 'Week 13 必考衝刺',
    category_icon: '🚨',
    cefr: 'A2+ ~ B1',
    pages: 'Reading with Writing 6 p.40–43 · Oxford Discover Grammar 3 p.80–83 · Write Right 3 p.46–53',
    is_midterm: true,
    is_week12: false,
    is_week13: true,
    page_images: units.flatMap((u) => u.page_images || []),
    passages: units.flatMap((u) =>
      u.passages.map((p) => ({
        ...p,
        section_title: `【${FULL_BOOK_NAME_BY_UNIT_ID[u.id] || u.book}】${p.section_title}`,
      }))
    ),
    vocab: units.flatMap((u) => u.vocab),
    grammar: units.flatMap((u) => u.grammar),
    mistake_buster: units.flatMap((u) => u.mistake_buster),
    quizzes: units.flatMap((u) => u.quizzes),
  };
}

function buildCompositeWeek14(units) {
  const totalQ = units.reduce((acc, u) => acc + u.quizzes.length, 0);
  return {
    id: 'WEEK14_ALL',
    unit_id: 'week14_all',
    book_id: 'tea_midterm',
    book: 'Week 14 Quiz (*EL-3C) 四科全範圍大模考',
    display_title: `🚨 Week 14 (12/02 三) *EL-3C 四科全範圍 ${totalQ} 題大模考 (含 20 字聽寫+動態介系詞+慰問卡寫作)`,
    unit_title: `🚨 Week 14 Quiz (12/02 三) *EL-3C 四科全範圍總複習 (${totalQ} 題)`,
    big_question: '涵蓋 Oxford Discover 3 (Unit 17 Spelling) + Oxford Discover Grammar 3 (Unit 17 & Unit 16) + Write Right 3 (Unit 7) 全部 4D 實戰題',
    category: 'Week 14 必考衝刺',
    category_icon: '🚨',
    cefr: 'A2+ ~ B1',
    pages: 'Oxford Discover 3 p.168–175 · Oxford Discover Grammar 3 p.80–83 & p.85–88 · Write Right 3 p.54–61',
    is_midterm: true,
    is_week12: false,
    is_week13: false,
    is_week14: true,
    page_images: units.flatMap((u) => u.page_images || []),
    passages: units.flatMap((u) =>
      u.passages.map((p) => ({
        ...p,
        section_title: `【${FULL_BOOK_NAME_BY_UNIT_ID[u.id] || u.book}】${p.section_title}`,
      }))
    ),
    vocab: units.flatMap((u) => u.vocab),
    grammar: units.flatMap((u) => u.grammar),
    mistake_buster: units.flatMap((u) => u.mistake_buster),
    quizzes: units.flatMap((u) => u.quizzes),
  };
}

function buildCompositeWeek16(units) {
  const totalQ = units.reduce((acc, u) => acc + u.quizzes.length, 0);
  return {
    id: 'WEEK16_ALL',
    unit_id: 'week16_all',
    book_id: 'tea_midterm',
    book: 'Week 16 Quiz (*EL-3C) Grammar 3 三單元大模考',
    display_title: `🚨 Week 16 (12/16 三) *EL-3C Grammar 3 三單元 ${totalQ} 題大模考 (U18+U17+U16)`,
    unit_title: `🚨 Week 16 Quiz (12/16 三) *EL-3C Grammar 3 總複習 (${totalQ} 題)`,
    big_question: '涵蓋 Oxford Discover Grammar 3 (Unit 18 四大時態與 want/need/have to + Unit 17 動態介系詞與祈使句 + Unit 16 情緒介系詞 so/because) 全部 4D 實戰題',
    category: 'Week 16 必考衝刺',
    category_icon: '🚨',
    cefr: 'A2+ ~ B1',
    pages: 'Oxford Discover Grammar 3 p.80–83 · p.85–88 · p.89–93',
    is_midterm: true,
    is_week12: false,
    is_week13: false,
    is_week14: false,
    is_week16: true,
    page_images: units.flatMap((u) => u.page_images || []),
    passages: units.flatMap((u) =>
      u.passages.map((p) => ({
        ...p,
        section_title: `【${FULL_BOOK_NAME_BY_UNIT_ID[u.id] || u.book}】${p.section_title}`,
      }))
    ),
    vocab: units.flatMap((u) => u.vocab),
    grammar: units.flatMap((u) => u.grammar),
    mistake_buster: units.flatMap((u) => u.mistake_buster),
    quizzes: units.flatMap((u) => u.quizzes),
  };
}

function buildCompositeWeek18(units) {
  const totalQ = units.reduce((acc, u) => acc + u.quizzes.length, 0);
  return {
    id: 'WEEK18_ALL',
    unit_id: 'week18_all',
    book_id: 'tea_midterm',
    book: 'Week 18 Quiz (*EL-3C) 三科全範圍大模考',
    display_title: `🚨 Week 18 (12/30 三) *EL-3C 三科全範圍 ${totalQ} 題大模考 (Grammar 3 U16–17＋Write Right 3 U8)`,
    unit_title: `🚨 Week 18 Quiz (12/30 三) *EL-3C 三科總複習 (${totalQ} 題)`,
    big_question: '涵蓋 Oxford Discover Grammar 3 (Unit 16 情緒介系詞 so/because＋Unit 17 動態介系詞造句，含 W16 弱點狙擊強化) 與 Write Right 3 (Unit 8 食譜步驟寫作與短文改錯) 全部 4D 實戰題',
    category: 'Week 18 必考衝刺',
    category_icon: '🚨',
    cefr: 'A2+ ~ B1',
    pages: 'Oxford Discover Grammar 3 p.80–83 & p.85–88 · Write Right 3 p.62–69',
    is_midterm: true,
    is_week12: false,
    is_week13: false,
    is_week14: false,
    is_week16: false,
    is_week18: true,
    page_images: units.flatMap((u) => u.page_images || []),
    passages: units.flatMap((u) =>
      u.passages.map((p) => ({
        ...p,
        section_title: `【${FULL_BOOK_NAME_BY_UNIT_ID[u.id] || u.book}】${p.section_title}`,
      }))
    ),
    vocab: units.flatMap((u) => u.vocab),
    grammar: units.flatMap((u) => u.grammar),
    mistake_buster: units.flatMap((u) => u.mistake_buster),
    quizzes: units.flatMap((u) => u.quizzes),
  };
}

function mergeTeaW12IntoReview(teaReview, teaW12) {
  if (!teaReview || !teaW12) return teaReview;
  const next = clone(teaReview);
  next.quizzes = [
    ...(next.quizzes || []).filter((q) => !String(q.id || '').startsWith('TEA_W12_')),
    ...(teaW12.quizzes || []).map((q) => ({ ...clone(q), week: q.week || 'W12' })),
  ];
  next.mistake_buster = [
    ...(next.mistake_buster || []).filter((m) => !String(m.id || '').startsWith('MB_TEA_W12_')),
    ...(teaW12.mistake_buster || []).map((m) => ({
      ...clone(m),
      week: m.week || 'W12',
      wrong_index: m.wrong_index !== undefined ? m.wrong_index : m.error_token_index,
      error_token_index: m.error_token_index !== undefined ? m.error_token_index : m.wrong_index,
      fixed_sentence: m.fixed_sentence || m.correct_text || '',
      correct_text: m.correct_text || m.fixed_sentence || '',
      reason: m.reason || m.explanation || '',
      explanation: m.explanation || m.reason || '',
    })),
  ];
  next.passages = [
    ...(next.passages || []).filter((p) => !String(p.section_title || '').includes('Week 12 真卷')),
    ...(teaW12.passages || []).map((p) => ({
      ...clone(p),
      section_title: String(p.section_title || '').includes('Week 12 真卷')
        ? p.section_title
        : `【Week 12 真卷】${p.section_title}`,
    })),
  ];
  return next;
}

function mergeTeaW14IntoReview(teaReview, teaW14) {
  if (!teaReview || !teaW14) return teaReview;
  const next = clone(teaReview);
  next.quizzes = [
    ...(next.quizzes || []).filter((q) => q.week !== 'W14' && !String(q.id || '').startsWith('TEA_W14_')),
    ...(teaW14.quizzes || []).map((q) => ({ ...clone(q), week: q.week || 'W14' })),
  ];
  next.mistake_buster = [
    ...(next.mistake_buster || []).filter((m) => m.week !== 'W14' && !String(m.id || '').startsWith('MB_TEA_W14_')),
    ...(teaW14.mistake_buster || []).map((m) => ({
      ...clone(m),
      week: m.week || 'W14',
      wrong_index: m.wrong_index !== undefined ? m.wrong_index : m.error_token_index,
      error_token_index: m.error_token_index !== undefined ? m.error_token_index : m.wrong_index,
      fixed_sentence: m.fixed_sentence || m.correct_text || '',
      correct_text: m.correct_text || m.fixed_sentence || '',
      reason: m.reason || m.explanation || '',
      explanation: m.explanation || m.reason || '',
    })),
  ];
  next.passages = [
    ...(next.passages || []).filter((p) => !String(p.section_title || '').includes('Week 14 真卷')),
    ...(teaW14.passages || []).map((p) => ({
      ...clone(p),
      section_title: String(p.section_title || '').includes('Week 14 真卷')
        ? p.section_title
        : `【Week 14 真卷】${p.section_title}`,
    })),
  ];
  return next;
}

function mergeTeaW16IntoReview(teaReview, teaW16) {
  if (!teaReview || !teaW16) return teaReview;
  const next = clone(teaReview);
  next.quizzes = [
    ...(next.quizzes || []).filter((q) => q.week !== 'W16' && !String(q.id || '').startsWith('TEA_W16_')),
    ...(teaW16.quizzes || []).map((q) => ({ ...clone(q), week: q.week || 'W16' })),
  ];
  next.mistake_buster = [
    ...(next.mistake_buster || []).filter((m) => m.week !== 'W16' && !String(m.id || '').startsWith('MB_TEA_W16_')),
    ...(teaW16.mistake_buster || []).map((m) => ({
      ...clone(m),
      week: m.week || 'W16',
      wrong_index: m.wrong_index !== undefined ? m.wrong_index : m.error_token_index,
      error_token_index: m.error_token_index !== undefined ? m.error_token_index : m.wrong_index,
      fixed_sentence: m.fixed_sentence || m.correct_text || '',
      correct_text: m.correct_text || m.fixed_sentence || '',
      reason: m.reason || m.explanation || '',
      explanation: m.explanation || m.reason || '',
    })),
  ];
  next.passages = [
    ...(next.passages || []).filter((p) => !String(p.section_title || '').includes('Week 16 真卷')),
    ...(teaW16.passages || []).map((p) => ({
      ...clone(p),
      section_title: String(p.section_title || '').includes('Week 16 真卷')
        ? p.section_title
        : `【Week 16 真卷】${p.section_title}`,
    })),
  ];
  return next;
}

function main() {
  console.log('=== Step 1: Validating all 11 modular unit modules + tea_w12 + tea_w14 + tea_w16 ===');
  let errCount = 0;
  for (const spec of WEEK12_SPECS) {
    errCount += validateUnit(spec);
  }
  for (const spec of [...WEEK13_EXTRA_SPECS, ...WEEK14_EXTRA_SPECS, ...WEEK16_EXTRA_SPECS, ...WEEK18_EXTRA_SPECS]) {
    errCount += validateModularUnit(spec);
  }
  const teaW12Path = path.join(ROOT, 'data/exams/tea_w12.js');
  if (!fs.existsSync(teaW12Path)) {
    console.error('Missing data/exams/tea_w12.js');
    errCount++;
  }
  const teaW14Path = path.join(ROOT, 'data/exams/tea_w14.js');
  if (!fs.existsSync(teaW14Path)) {
    console.error('Missing data/exams/tea_w14.js');
    errCount++;
  }
  const teaW16Path = path.join(ROOT, 'data/exams/tea_w16.js');
  if (!fs.existsSync(teaW16Path)) {
    console.error('Missing data/exams/tea_w16.js');
    errCount++;
  }
  if (errCount > 0) {
    console.error(`Aborting build: ${errCount} unit validation error(s).`);
    process.exit(1);
  }

  // Load both databases early so we can assemble a complete global vocab lookup
  global.window = global.window || {};
  const midtermPath = path.join(ROOT, 'midterm_data.js');
  delete require.cache[require.resolve(midtermPath)];
  require(midtermPath);
  const existingMidterm = Array.isArray(global.window.MIDTERM_DATABASE) ? global.window.MIDTERM_DATABASE : [];

  const englishPath = path.join(ROOT, 'english_data.js');
  delete require.cache[require.resolve(englishPath)];
  const ed = require(englishPath);

  const rawModularUnits = MODULAR_UNIT_SPECS.map((spec) => {
    const p = path.join(ROOT, spec.jsRel);
    delete require.cache[require.resolve(p)];
    return require(p);
  });
  delete require.cache[require.resolve(teaW12Path)];
  const teaW12Data = require(teaW12Path);
  delete require.cache[require.resolve(teaW14Path)];
  const teaW14Data = require(teaW14Path);
  delete require.cache[require.resolve(teaW16Path)];
  const teaW16Data = require(teaW16Path);

  const globalVocabMap = new Map();
  const addVocabToMap = (v) => {
    if (!v || !v.word) return;
    const key = String(v.word).toLowerCase().trim();
    if (!key) return;
    const prev = globalVocabMap.get(key);
    // Prefer richer records with chi + context_eng
    if (!prev || (!prev.context_eng && v.context_eng)) {
      globalVocabMap.set(key, v);
    }
  };
  (ed.vocabulary || []).forEach(addVocabToMap);
  existingMidterm.forEach((u) => (u.vocab || []).forEach(addVocabToMap));
  rawModularUnits.forEach((u) => (u.vocab || []).forEach(addVocabToMap));

  const normalizedUnits = rawModularUnits.map((raw) => normalizeUnit(raw, globalVocabMap));
  const week12Units = normalizedUnits.filter((u) => u.is_week12 === true);
  const week13Units = normalizedUnits.filter((u) => u.is_week13 === true);
  const week14Units = normalizedUnits.filter((u) => u.is_week14 === true);
  const week16Units = normalizedUnits.filter((u) => u.is_week16 === true);
  const week18Units = normalizedUnits.filter((u) => u.is_week18 === true);
  const week12All = buildCompositeWeek12(week12Units);
  const week13All = buildCompositeWeek13(week13Units);
  const week14All = buildCompositeWeek14(week14Units);
  const week16All = buildCompositeWeek16(week16Units);
  const week18All = buildCompositeWeek18(week18Units);

  // --- Update midterm_data.js ---
  console.log('\n=== Step 2: Updating midterm_data.js ===');
  const targetIds = new Set([...normalizedUnits.map((u) => u.id), 'WEEK12_ALL', 'WEEK13_ALL', 'WEEK14_ALL', 'WEEK16_ALL', 'WEEK18_ALL']);
  const preservedMidterm = existingMidterm
    .filter((u) => !targetIds.has(u.id))
    .map((u) => {
      let nextU = clone(u);
      if (nextU.id === 'TEA_QUIZ_REVIEW') {
        nextU = mergeTeaW12IntoReview(nextU, teaW12Data);
        nextU = mergeTeaW14IntoReview(nextU, teaW14Data);
        nextU = mergeTeaW16IntoReview(nextU, teaW16Data);
      }
      const unitVocabMap = new Map();
      (nextU.vocab || []).forEach((v) => {
        if (v && v.word) unitVocabMap.set(String(v.word).toLowerCase().trim(), v);
      });
      nextU.quizzes = (nextU.quizzes || []).map((q) => enrichQuizItem(q, unitVocabMap, globalVocabMap, nextU.id));
      return nextU;
    });

  const nextMidterm = [
    ...preservedMidterm,
    ...normalizedUnits.map((u) => ({
      id: u.id,
      book: u.book,
      book_id: u.book_id,
      unit_id: u.unit_id,
      display_title: u.display_title,
      category: u.category,
      category_icon: u.category_icon,
      cefr: u.cefr,
      pages: u.pages,
      is_midterm: true,
      is_week12: u.is_week12 === true,
      is_week13: u.is_week13 === true,
      is_week14: u.is_week14 === true,
      is_week16: u.is_week16 === true,
      is_week18: u.is_week18 === true,
      page_images: u.page_images,
      passages: u.passages,
      vocab: u.vocab,
      grammar: u.grammar,
      mistake_buster: u.mistake_buster,
      quizzes: u.quizzes,
    })),
    week12All,
    week13All,
    week14All,
    week16All,
    week18All,
  ];

  const midtermOut =
    `window.MIDTERM_DATABASE = ${JSON.stringify(nextMidterm, null, 2)};\n\n` +
    `if (typeof module !== 'undefined' && module.exports) {\n` +
    `  module.exports = window.MIDTERM_DATABASE;\n` +
    `}\n`;
  fs.writeFileSync(midtermPath, midtermOut, 'utf8');
  const teaRevOut = nextMidterm.find((u) => u.id === 'TEA_QUIZ_REVIEW');
  console.log(
    `Updated midterm_data.js: ${nextMidterm.length} units (WEEK12_ALL=${week12All.quizzes.length}, WEEK13_ALL=${week13All.quizzes.length}, WEEK14_ALL=${week14All.quizzes.length}, WEEK16_ALL=${week16All.quizzes.length}, WEEK18_ALL=${week18All.quizzes.length}, TEA_QUIZ_REVIEW=${teaRevOut?.quizzes?.length}/${teaRevOut?.mistake_buster?.length})`
  );

  // --- Update english_data.js ---
  console.log('\n=== Step 3: Updating english_data.js ===');
  const modularUnitIds = new Set(normalizedUnits.map((u) => u.unit_id));

  // Update book titles & is_midterm status cleanly (no abbreviations)
  const bookTitleUpdates = {
    gra3: { book_name: '📘 Oxford Discover Grammar 3 (含 Week 18 U16–U17 · Week 16 U18 & U13~U15)', is_midterm: true },
    wr3: { book_name: '📝 Write Right Level 3 (含 Week 18 U8 · Week 14 U7 · Week 12–13 U6 & U4~U5)', is_midterm: true },
    rw6: { book_name: '📖 Reading with Writing Level 6 (含 Week 13 U6 · Week 12 U9 & U5~U8)', is_midterm: true },
    rd6: { book_name: '🚀 Read and Discover 6: Space (含 Week 12 Ch6 & Ch4~Ch5)', is_midterm: true },
    od3: { book_name: '📚 Oxford Discover 3 (含 Week 14 U17 · Week 12 U16 & 延伸 U7~U8)', is_midterm: true },
  };
  ed.books = (ed.books || []).map((b) => (bookTitleUpdates[b.book_id] ? { ...b, ...bookTitleUpdates[b.book_id] } : b));

  // Idempotent upsert on units, reading_content, vocabulary, grammar, quizzes (preserving brain_gym)
  ed.units = (ed.units || []).filter((u) => !modularUnitIds.has(u.unit_id));
  for (const u of normalizedUnits) {
    ed.units.push({
      book_id: u.book_id,
      unit_id: u.unit_id,
      unit_title: u.unit_title,
      big_question: u.big_question,
      is_midterm: true,
      is_week12: u.is_week12 === true,
      is_week13: u.is_week13 === true,
      is_week14: u.is_week14 === true,
      is_week16: u.is_week16 === true,
      is_week18: u.is_week18 === true,
      midterm_unit_id: u.id,
      page_images: u.page_images,
    });
  }

  ed.reading_content = (ed.reading_content || []).filter((r) => !modularUnitIds.has(r.unit_id));
  for (const u of normalizedUnits) {
    u.passages.forEach((p, idx) => {
      ed.reading_content.push({
        book_id: u.book_id,
        unit_id: u.unit_id,
        sequence: p.sequence || idx + 1,
        section_title: p.section_title,
        eng: p.eng,
        chi: p.chi,
        sentences: p.sentences || [],
        key_sentences: p.key_sentences,
        exp_eng: '',
        exp_chi: '',
        is_week12: u.is_week12 === true,
        is_week13: u.is_week13 === true,
        is_week14: u.is_week14 === true,
        is_week16: u.is_week16 === true,
        is_week18: u.is_week18 === true,
      });
    });
  }

  ed.vocabulary = (ed.vocabulary || []).filter((v) => !modularUnitIds.has(v.unit_id));
  for (const u of normalizedUnits) {
    for (const v of u.vocab) {
      ed.vocabulary.push({
        id: v.id,
        book_id: u.book_id,
        unit_id: u.unit_id,
        word: v.word,
        ipa: v.ipa,
        pos: v.pos,
        chi: v.chi,
        breakdown: v.breakdown,
        trick: v.trick,
        scene: v.scene,
        collocation: v.collocation,
        img: v.img || '📘',
        context_eng: v.context_eng,
        context_chi: v.context_chi,
        chant: v.chant,
        compare: v.compare,
        is_midterm: true,
        is_week12: u.is_week12 === true,
        is_week13: u.is_week13 === true,
        is_week14: u.is_week14 === true,
        is_week16: u.is_week16 === true,
        is_week18: u.is_week18 === true,
      });
    }
  }

  ed.grammar = (ed.grammar || []).filter((g) => !modularUnitIds.has(g.unit_id));
  for (const u of normalizedUnits) {
    for (const g of u.grammar) {
      ed.grammar.push({
        id: g.id,
        book_id: u.book_id,
        unit_id: u.unit_id,
        rule_title: g.rule_title,
        eng_exp: g.eng_exp,
        chi_exp: g.chi_exp,
        formula: g.formula || '',
        intro: g.intro || '',
        categories: g.categories || [],
        pitfalls: g.pitfalls || [],
        examples: g.examples || [],
        trap: g.trap || '',
        is_week12: u.is_week12 === true,
        is_week13: u.is_week13 === true,
        is_week14: u.is_week14 === true,
        is_week16: u.is_week16 === true,
        is_week18: u.is_week18 === true,
      });
    }
  }

  const edVocabByUnit = new Map();
  for (const v of ed.vocabulary || []) {
    if (!v || !v.unit_id || !v.word) continue;
    if (!edVocabByUnit.has(v.unit_id)) edVocabByUnit.set(v.unit_id, new Map());
    edVocabByUnit.get(v.unit_id).set(String(v.word).toLowerCase().trim(), v);
  }
  const edUnitToMid = {
    rw6_6: 'RWW6_U06',
    rw6_8: 'RWW6_U08',
    od3_17: 'OD3_U17',
    gra3_17: 'ODG3_U17',
    gra3_18: 'ODG3_U18',
    wr3_7: 'WR3_U07',
    wr3_8: 'WR3_U08',
  };
  ed.quizzes = (ed.quizzes || [])
    .filter((q) => !(modularUnitIds.has(q.unit_id) && q.type !== 'brain_gym'))
    .map((q) => enrichQuizItem(q, edVocabByUnit.get(q.unit_id) || null, globalVocabMap, edUnitToMid[q.unit_id] || q.unit_id));
  for (const u of normalizedUnits) {
    for (const q of u.quizzes) {
      ed.quizzes.push(q);
    }
  }

  ed.metadata = {
    ...(ed.metadata || {}),
    version: '2.8.0-week18-4d',
    generated_at: new Date().toISOString().slice(0, 10),
    total_books: ed.books.length,
    total_units: ed.units.length,
    total_vocab: ed.vocabulary.length,
    total_grammar: ed.grammar.length,
    total_reading: ed.reading_content.length,
    total_quizzes: ed.quizzes.length,
    week12_quizzes: week12Units.reduce((acc, u) => acc + u.quizzes.length, 0),
    week13_quizzes: week13Units.reduce((acc, u) => acc + u.quizzes.length, 0),
    week14_modules: ['od3_17', 'gra3_17', 'gra3_16', 'wr3_7'],
    week14_quizzes: week14Units.reduce((acc, u) => acc + u.quizzes.length, 0),
    week16_modules: ['gra3_18', 'gra3_17', 'gra3_16'],
    week16_quizzes: week16Units.reduce((acc, u) => acc + u.quizzes.length, 0),
    week18_modules: ['gra3_16', 'gra3_17', 'wr3_8'],
    week18_quizzes: week18Units.reduce((acc, u) => acc + u.quizzes.length, 0),
  };

  const englishBanner =
    `/**\n` +
    ` * 六年級英語特訓系統 — 全域資料層 (v2.8.0 Week 18 KET-4D 整合版)\n` +
    ` * 包含：7大記憶錨點單字卡、100% 課本完整原文、KET-4D 四維詳解、D4 視覺圖解與段落盲聽\n` +
    ` */\n`;
  const englishOut =
    `${englishBanner}` +
    `const ENGLISH_DATA = ${JSON.stringify(ed, null, 2)};\n` +
    `window.ENGLISH_DATA = ENGLISH_DATA;\n\n` +
    `if (typeof module !== 'undefined' && module.exports) {\n` +
    `  module.exports = ENGLISH_DATA;\n` +
    `}\n`;
  fs.writeFileSync(englishPath, englishOut, 'utf8');
  console.log(`Updated english_data.js: units=${ed.units.length}, vocab=${ed.vocabulary.length}, grammar=${ed.grammar.length}, reading=${ed.reading_content.length}, quizzes=${ed.quizzes.length} (Week 12=${ed.metadata.week12_quizzes}, Week 13=${ed.metadata.week13_quizzes}, Week 14=${ed.metadata.week14_quizzes}, Week 16=${ed.metadata.week16_quizzes}, Week 18=${ed.metadata.week18_quizzes})`);
}

if (require.main === module) {
  main();
}

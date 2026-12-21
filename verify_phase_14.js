#!/usr/bin/env node
/**
 * Phase 14 / Week 16 Verification Gate:
 * Validates Week 16 Grammar 3 modules (ODG3_U18, ODG3_U17, ODG3_U16),
 * Week 14 real exam review (data/exams/tea_w14.js — Grammar 3 Part B+C & common grammar MB),
 * compiled ENGLISH_DATA & MIDTERM_DATABASE (WEEK16_ALL + W12/W13/W14 regression),
 * zero-leak dictation, frontend SPRINT_WEEKS (w16 -> w14 -> w13 -> w12) + Spelling Bee external card,
 * index.html (?v=20261213_p14), and A4 study sheets.
 *
 * Flags:
 *   --data-only : validate MD, modular units, tea_w14, and compiled DBs only (P3)
 *   --skip-a4   : skip A4 HTML sheet checks (P4 before P5)
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const {
  validateModularUnit,
  validateVisualBlockShape,
} = require('./verify_phase_12.js');

const ROOT = __dirname;
const DATA_ONLY = process.argv.includes('--data-only');
const SKIP_A4 = process.argv.includes('--skip-a4');

let failures = 0;

function pass(msg) {
  console.log(`  ✅ PASS: ${msg}`);
}

function fail(msg) {
  console.error(`  ❌ FAIL: ${msg}`);
  failures++;
}

function loadScriptWindow(relPath) {
  const full = path.join(ROOT, relPath);
  const src = fs.readFileSync(full, 'utf8');
  const ctx = { window: {}, console };
  vm.runInNewContext(src, ctx, { filename: relPath });
  return ctx.window;
}

function main() {
  console.log(`\n=== Phase 14 Verification Gate (${DATA_ONLY ? 'DATA-ONLY' : (SKIP_A4 ? 'FULL-NO-A4' : 'FULL')}) ===\n`);

  // 1. Validate 3 Week 16 Grammar 3 unit modules + MDs
  const specs = [
    {
      mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_18_Exciting_Expeditions.md',
      jsRel: 'data/units/odg3_u18.js',
      expected: { id: 'ODG3_U18', unit_id: 'gra3_18', book_id: 'gra3', is_week13: false },
      requireWeek12: false,
      expectedWeek12: false,
      expectedWeek14: false,
      expectedWeek16: true,
      minVocab: 12,
      minMistakeBuster: 10,
      minQuizzes: 36,
      minVisual: 15,
      minListening: 6,
    },
    {
      mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_17_Staying_Safe.md',
      jsRel: 'data/units/odg3_u17.js',
      expected: { id: 'ODG3_U17', unit_id: 'gra3_17', book_id: 'gra3', is_week13: false },
      requireWeek12: false,
      expectedWeek12: false,
      expectedWeek14: true,
      expectedWeek16: true,
      minVocab: 12,
      minMistakeBuster: 11,
      minQuizzes: 40,
      minVisual: 17,
      minListening: 6,
    },
    {
      mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_16_Food_Facts.md',
      jsRel: 'data/units/odg3_u16.js',
      expected: { id: 'ODG3_U16', unit_id: 'gra3_16', book_id: 'gra3', is_week13: true },
      requireWeek12: true,
      expectedWeek12: true,
      expectedWeek14: true,
      expectedWeek16: true,
      minVocab: 12,
      exactVocab: 12,
      minMistakeBuster: 16,
      minQuizzes: 45,
      minVisual: 20,
      minListening: 6,
    },
  ];

  for (const s of specs) {
    console.log(`-- Checking ${s.expected.id} (${s.jsRel}) --`);
    const modFails = validateModularUnit({
      mdRel: s.mdRel,
      jsRel: s.jsRel,
      expected: s.expected,
      requireWeek12: s.requireWeek12,
    });
    if (modFails > 0) {
      fail(`${s.expected.id} failed validateModularUnit (${modFails} errors)`);
    }

    const mod = require(path.join(ROOT, s.jsRel));
    if (!mod) {
      fail(`${s.expected.id} failed to load via require`);
      continue;
    }

    if (Boolean(mod.is_week12) !== s.expectedWeek12) {
      fail(`${s.expected.id} is_week12 expected ${s.expectedWeek12}, got ${mod.is_week12}`);
    } else {
      pass(`${s.expected.id} is_week12 === ${s.expectedWeek12}`);
    }

    if (Boolean(mod.is_week14) !== s.expectedWeek14) {
      fail(`${s.expected.id} is_week14 expected ${s.expectedWeek14}, got ${mod.is_week14}`);
    } else {
      pass(`${s.expected.id} is_week14 === ${s.expectedWeek14}`);
    }

    if (Boolean(mod.is_week16) !== s.expectedWeek16) {
      fail(`${s.expected.id} is_week16 expected ${s.expectedWeek16}, got ${mod.is_week16}`);
    } else {
      pass(`${s.expected.id} is_week16 === ${s.expectedWeek16}`);
    }

    if (s.exactVocab && mod.vocab.length !== s.exactVocab) {
      fail(`${s.expected.id} vocab count expected ${s.exactVocab}, got ${mod.vocab.length}`);
    } else if (mod.vocab.length < s.minVocab) {
      fail(`${s.expected.id} vocab count ${mod.vocab.length} < ${s.minVocab}`);
    } else {
      pass(`${s.expected.id} vocab count = ${mod.vocab.length}`);
    }

    if (mod.mistake_buster.length < s.minMistakeBuster) {
      fail(`${s.expected.id} mistake_buster count ${mod.mistake_buster.length} < ${s.minMistakeBuster}`);
    } else {
      pass(`${s.expected.id} mistake_buster count = ${mod.mistake_buster.length}`);
    }

    if (mod.quizzes.length < s.minQuizzes) {
      fail(`${s.expected.id} quizzes count ${mod.quizzes.length} < ${s.minQuizzes}`);
    } else {
      pass(`${s.expected.id} quizzes count = ${mod.quizzes.length}`);
    }

    const visualCount = mod.quizzes.filter((q) => Boolean((q.explanation && q.explanation.visualBlock) || q.visualBlock)).length;
    if (visualCount < s.minVisual) {
      fail(`${s.expected.id} visualBlock count ${visualCount} < ${s.minVisual}`);
    } else {
      pass(`${s.expected.id} visualBlock count = ${visualCount}`);
    }

    const listenQs = mod.quizzes.filter((q) => q.type === 'spelling_listen');
    if (listenQs.length < s.minListening) {
      fail(`${s.expected.id} spelling_listen count ${listenQs.length} < ${s.minListening}`);
    } else {
      pass(`${s.expected.id} spelling_listen count = ${listenQs.length}`);
    }

    // Zero dictation leak check on module spelling_listen
    const escRx = (str) => String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let modLeak = 0;
    for (const q of listenQs) {
      const ans = String(q.answer || '').trim().toLowerCase();
      const stemText = `${q.question || ''} || ${q.masked_example || ''} || ${q.target_chi || ''} || ${q.target_pos || ''}`;
      if (ans && new RegExp(`\\b${escRx(ans)}\\b`, 'i').test(stemText)) {
        fail(`${s.expected.id} spelling_listen leak in ${q.id} (answer="${ans}")`);
        modLeak++;
      }
    }
    if (modLeak === 0) pass(`${s.expected.id} zero spelling_listen leaks`);
  }

  // 2. Validate W14 Real Exam assets & data/exams/tea_w14.js
  console.log('\n-- Checking W14 Real Exam (tea_w14.js & MD) --');
  for (const rel of [
    '六年級上/考券/六年級上_考券/preview_jpg/IMG_4480.jpg',
    '六年級上/考券/六年級上_考券/preview_jpg/IMG_4481.jpg',
    '六年級上/考券/六年級上_考券/考券_六上_Week14_Page29.md',
    '六年級上/考券/六年級上_考券/考券_六上_Week14_Page30.md',
  ]) {
    if (fs.existsSync(path.join(ROOT, rel))) pass(`W14 asset exists: ${rel}`);
    else fail(`Missing W14 asset: ${rel}`);
  }

  const teaW14Path = path.join(ROOT, 'data/exams/tea_w14.js');
  if (!fs.existsSync(teaW14Path)) {
    fail('Missing data/exams/tea_w14.js');
  } else {
    delete require.cache[require.resolve(teaW14Path)];
    const w14 = require(teaW14Path);
    const qs = Array.isArray(w14.quizzes) ? w14.quizzes : [];
    const mbs = Array.isArray(w14.mistake_buster) ? w14.mistake_buster : [];
    const ps = Array.isArray(w14.passages) ? w14.passages : [];

    if (qs.length !== 8) fail(`tea_w14.quizzes expected 8 (Part B 4 + Part C 4), got ${qs.length}`);
    else pass('tea_w14.quizzes.length === 8');

    const badW14Qs = qs.filter((q) => q.week !== 'W14' || q.type === 'spelling_listen' || !q.explanation || !q.explanation.visualBlock);
    if (badW14Qs.length > 0) fail(`tea_w14 has invalid/spelling/missing-visualBlock quiz: ${badW14Qs.map((x) => x.id).join(', ')}`);
    else pass('tea_w14 quizzes all W14 Grammar 3 (0 spelling_listen, all have visualBlock)');

    if (mbs.length < 12) fail(`tea_w14.mistake_buster expected >= 12, got ${mbs.length}`);
    else pass(`tea_w14.mistake_buster.length = ${mbs.length}`);

    let mbErr = 0;
    mbs.forEach((m, idx) => {
      if (!Array.isArray(m.tokens) || m.tokens.join(' ') !== m.sentence) {
        fail(`tea_w14 mb[${idx}] (${m.id}) tokens.join(' ') !== sentence`);
        mbErr++;
      }
      const idxTok = m.wrong_index !== undefined ? m.wrong_index : m.error_token_index;
      if (m.tokens[idxTok] !== m.wrong_word) {
        fail(`tea_w14 mb[${idx}] (${m.id}) tokens[${idxTok}] !== wrong_word("${m.wrong_word}")`);
        mbErr++;
      }
      if (m.week !== 'W14') {
        fail(`tea_w14 mb[${idx}] (${m.id}) week !== 'W14'`);
        mbErr++;
      }
    });
    if (mbErr === 0) pass('tea_w14 mistake_buster token indices & week=W14 all valid');

    if (ps.length < 1) fail('tea_w14.passages.length < 1');
    else pass(`tea_w14.passages.length = ${ps.length}`);
  }

  // 3. Compiled english_data.js & midterm_data.js checks
  console.log('\n-- Checking compiled english_data.js & midterm_data.js --');
  const edWin = loadScriptWindow('english_data.js');
  const ed = edWin.ENGLISH_DATA;
  if (!ed) {
    fail('window.ENGLISH_DATA missing');
  } else {
    const w16Meta = ed.metadata && ed.metadata.week16_modules;
    const expectedW16Ids = ['gra3_18', 'gra3_17', 'gra3_16'];
    if (!Array.isArray(w16Meta) || expectedW16Ids.some((id) => !w16Meta.includes(id))) {
      fail(`ed.metadata.week16_modules invalid: ${JSON.stringify(w16Meta)}`);
    } else {
      pass(`ed.metadata.week16_modules = [${w16Meta.join(', ')}]`);
    }

    for (const uId of expectedW16Ids) {
      const unitObj = (ed.units || []).find((u) => u.unit_id === uId);
      if (!unitObj) fail(`Missing unit ${uId} in ed.units`);
      else if (unitObj.is_week16 !== true) fail(`Unit ${uId} in ed.units missing is_week16=true`);
      else pass(`ed.units includes ${uId} (is_week16=${unitObj.is_week16})`);
    }

    const midWin = loadScriptWindow('midterm_data.js');
    const midDb = midWin.MIDTERM_DATABASE || [];
    for (const compositeId of ['WEEK12_ALL', 'WEEK13_ALL', 'WEEK14_ALL', 'WEEK16_ALL']) {
      const unitObj = midDb.find((u) => u.id === compositeId);
      if (!unitObj) {
        fail(`Missing composite unit ${compositeId} in midterm_data.js`);
      } else {
        if (compositeId === 'WEEK16_ALL' && (unitObj.quizzes || []).length < 120) {
          fail(`WEEK16_ALL quizzes count ${(unitObj.quizzes || []).length} < 120`);
        } else if (compositeId === 'WEEK12_ALL' && (unitObj.vocab || []).length !== 71) {
          fail(`WEEK12_ALL vocab isolation regression: expected 71, got ${(unitObj.vocab || []).length}`);
        } else {
          pass(`MIDTERM_DATABASE includes ${compositeId} (${(unitObj.quizzes || []).length} quizzes, ${(unitObj.vocab || []).length} vocab)`);
        }
      }
    }

    const teaReview = midDb.find((u) => u.id === 'TEA_QUIZ_REVIEW');
    if (!teaReview) {
      fail('Missing TEA_QUIZ_REVIEW in midterm_data.js');
    } else {
      const w14Qs = (teaReview.quizzes || []).filter((q) => q.week === 'W14');
      const w14Mbs = (teaReview.mistake_buster || []).filter((m) => m.week === 'W14');
      const w12Qs = (teaReview.quizzes || []).filter((q) => q.week === 'W12');
      if (w14Qs.length !== 8) fail(`TEA_QUIZ_REVIEW W14 quizzes expected 8, got ${w14Qs.length}`);
      else pass(`TEA_QUIZ_REVIEW W14 quizzes = ${w14Qs.length}`);
      if (w14Mbs.length < 12) fail(`TEA_QUIZ_REVIEW W14 mistake_buster expected >= 12, got ${w14Mbs.length}`);
      else pass(`TEA_QUIZ_REVIEW W14 mistake_buster = ${w14Mbs.length}`);
      if (w12Qs.length < 10) fail(`TEA_QUIZ_REVIEW W12 quizzes regression (got ${w12Qs.length})`);
      else pass(`TEA_QUIZ_REVIEW preserves W12 quizzes = ${w12Qs.length}`);
    }

    const w16QuizCount = (ed.quizzes || []).filter((q) => expectedW16Ids.includes(q.unit_id) && q.type !== 'brain_gym').length;
    if (w16QuizCount < 120) fail(`Week 16 Grammar 3 quiz total ${w16QuizCount} < 120`);
    else pass(`Week 16 Grammar 3 quiz total = ${w16QuizCount}`);

    let vbErr = 0;
    for (const q of (ed.quizzes || [])) {
      const vb = (q.explanation && q.explanation.visualBlock) || q.visualBlock;
      const vbErrMsg = vb ? validateVisualBlockShape(vb) : null;
      if (vbErrMsg) {
        fail(`Invalid visualBlock shape in compiled quiz ${q.id}: ${vbErrMsg}`);
        vbErr++;
      }
    }
    if (vbErr === 0) pass('All compiled quizzes with visualBlock pass shape check');
  }

  if (DATA_ONLY) {
    console.log(`\n[DATA-ONLY] Complete with ${failures} failure(s).\n`);
    process.exit(failures > 0 ? 1 : 0);
  }

  // 4. Frontend app.js, style.css & index.html checks
  console.log('\n-- Checking app.js, style.css & index.html --');
  const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  try {
    new vm.Script(appSrc, { filename: 'app.js' });
    pass('app.js parses cleanly with zero syntax errors');
  } catch (err) {
    fail(`app.js syntax error: ${err.message}`);
  }

  const appChecks = [
    { re: /sprintWeek:\s*'w16'/, label: "state.sprintWeek defaults to 'w16'" },
    { re: /sprintWeek:\s*'eng_sprint_week_v3'/, label: "GLOBAL_KEYS.sprintWeek === 'eng_sprint_week_v3'" },
    { re: /SPRINT_WEEKS\s*=\s*\[/, label: 'SPRINT_WEEKS array defined' },
    { re: /id:\s*'w16'/, label: "SPRINT_WEEKS includes 'w16'" },
    { re: /id:\s*'w14'/, label: "SPRINT_WEEKS includes 'w14'" },
    { re: /id:\s*'w13'/, label: "SPRINT_WEEKS includes 'w13'" },
    { re: /id:\s*'w12'/, label: "SPRINT_WEEKS includes 'w12'" },
    { re: /https:\/\/ddd8836203\.github\.io\/tiger_spelling_bee_6\//, label: 'Spelling Bee external URL configured' },
    { re: /su\.externalUrl/, label: 'sprintUnitCardsHtml handles externalUrl' },
    { re: /WEEK16_UNIT_IDS/, label: 'WEEK16_UNIT_IDS defined' },
    { re: /unitId\s*===\s*'week16_all'/, label: "handles unitId === 'week16_all'" },
    { re: /tea_w14:\s*'W14'/, label: "wMap maps tea_w14 -> 'W14'" },
    { re: /studySheets:\s*\[/, label: 'SPRINT_WEEKS includes studySheets' },
    { re: /function openStudySheetsModal\(/, label: 'openStudySheetsModal defined' },
  ];
  for (const chk of appChecks) {
    if (chk.re.test(appSrc)) pass(chk.label);
    else fail(`app.js missing: ${chk.label}`);
  }

  const w16Idx = appSrc.indexOf("id: 'w16'");
  const w14Idx = appSrc.indexOf("id: 'w14'");
  const w13Idx = appSrc.indexOf("id: 'w13'");
  const w12Idx = appSrc.indexOf("id: 'w12'");
  if (w16Idx > -1 && w14Idx > w16Idx && w13Idx > w14Idx && w12Idx > w13Idx) {
    pass('SPRINT_WEEKS order is w16 -> w14 -> w13 -> w12');
  } else {
    fail(`SPRINT_WEEKS order unexpected (w16=${w16Idx}, w14=${w14Idx}, w13=${w13Idx}, w12=${w12Idx})`);
  }

  const helperNames = [
    'escapeHtml', 'escapeRegex', 'extractCleanEnglishForSpeech', 'formatFormulaBlocks',
    'getQuizTypeBadgeLabel', 'highlightBlanksAndWordHints', 'maskAnswerFallback',
    'mapRewriteTaskTitle', 'mapChoiceLeadTitle', 'renderStructuredStemHtml',
    'renderVisualBlockHtml', 'matchQuizType',
  ];
  const lines = appSrc.split(/\r?\n/);
  const extracted = [];
  for (const name of helperNames) {
    const startIdx = lines.findIndex((l) => l.trim().startsWith(`function ${name}(`));
    if (startIdx < 0) {
      fail(`Missing named helper function ${name} in app.js`);
      continue;
    }
    let depth = 0;
    let started = false;
    const fnLines = [];
    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      fnLines.push(line);
      for (const ch of line) {
        if (ch === '{') { depth++; started = true; }
        else if (ch === '}') { depth--; }
      }
      if (started && depth === 0) break;
    }
    extracted.push(fnLines.join('\n'));
  }

  if (ed && extracted.length === helperNames.length) {
    const helperCtx = { console, state: { errorBook: [] } };
    vm.runInNewContext(extracted.join('\n\n') + '\nthis.__helpers = { renderStructuredStemHtml, renderVisualBlockHtml, matchQuizType };', helperCtx);
    const { renderStructuredStemHtml, renderVisualBlockHtml, matchQuizType } = helperCtx.__helpers;
    let renderErrs = 0;
    let orphanTypes = 0;
    const w16IdSet = new Set(['gra3_18', 'gra3_17', 'gra3_16']);
    for (const q of (ed.quizzes || [])) {
      try {
        const html = renderStructuredStemHtml(q);
        if (typeof html !== 'string' || !html.trim()) renderErrs++;
        const vb = (q.explanation && q.explanation.visualBlock) || q.visualBlock;
        if (vb) {
          const vhtml = renderVisualBlockHtml(vb);
          if (typeof vhtml !== 'string' || !vhtml.trim()) renderErrs++;
        }
        if (w16IdSet.has(q.unit_id) && q.type !== 'brain_gym') {
          const matchedAny = ['vocab', 'handwrite', 'grammar', 'reading'].some((ft) => matchQuizType(q, ft));
          if (!matchedAny) {
            fail(`W16 quiz ${q.id} (type=${q.type}) matched zero filter categories in matchQuizType`);
            orphanTypes++;
          }
        }
      } catch (err) {
        fail(`Stem render threw on ${q.id}: ${err.message}`);
        renderErrs++;
      }
    }
    if (renderErrs === 0) pass(`All ${ed.quizzes.length} compiled quizzes render cleanly via app.js helpers`);
    else fail(`${renderErrs} quiz stem render errors`);
    if (orphanTypes === 0) pass('All Week 16 quizzes map cleanly via matchQuizType (0 orphaned)');
  }

  const bookMetaMatch = appSrc.match(/const BOOK_META\s*=\s*\{[\s\S]*?\n  \};/);
  if (bookMetaMatch && /\b(OD3|ODG3|WR3|RWW6)\b/.test(bookMetaMatch[0])) {
    fail('BOOK_META contains abbreviated book code (OD3/ODG3/WR3/RWW6)');
  } else {
    pass('BOOK_META uses full book names without abbreviations');
  }

  const cssSrc = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
  if (cssSrc.includes('.w12-chip-external')) pass('style.css defines .w12-chip-external');
  else fail('style.css missing .w12-chip-external');

  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const asset of [
    'style.css?v=20261221_1',
    'english_data.js?v=20261220_2',
    'midterm_data.js?v=20261220_2',
    'ai_export_core.js?v=20261216_1',
    'print_qr_core.js?v=20261221_1',
    'board_sort_core.js?v=20261220_1',
    'app.js?v=20261221_1',
  ]) {
    if (indexHtml.includes(asset)) pass(`index.html includes ${asset}`);
    else fail(`index.html missing ${asset}`);
  }

  // 5. A4 study sheets check
  if (!SKIP_A4) {
    console.log('\n-- Checking A4 Study Sheets --');
    const a4Files = [
      '六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U18_考前重點整理_A4.html',
      '六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_W16_U16_U17_U18_考前總檢核表_A4.html',
    ];
    for (const rel of a4Files) {
      const abs = path.join(ROOT, rel);
      if (!fs.existsSync(abs)) {
        fail(`Missing A4 sheet: ${rel}`);
      } else {
        const html = fs.readFileSync(abs, 'utf8');
        if (html.includes('@page') && html.includes('window.print()') && html.length >= 3000) {
          pass(`A4 sheet valid: ${rel} (${html.length} chars)`);
        } else {
          fail(`A4 sheet incomplete (@page/print/size): ${rel}`);
        }
      }
    }
  }

  console.log(`\n=== Phase 14 Verification Complete: ${failures} failure(s) ===\n`);
  process.exit(failures > 0 ? 1 : 0);
}

main();

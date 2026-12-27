#!/usr/bin/env node
/**
 * Phase 16 / Week 18 Verification Gate:
 * Validates Week 18 modules (WR3_U08 new, ODG3_U16 & ODG3_U17 W16-calibrated upgrades),
 * compiled ENGLISH_DATA & MIDTERM_DATABASE (WEEK18_ALL + W12/W13/W14/W16 regression),
 * zero-leak dictation, frontend SPRINT_WEEKS (w18 -> w16 -> w14 -> w13 -> w12),
 * Spelling Bee external card, studySheets, index.html (?v=20261227_w18).
 *
 * Flags:
 *   --data-only : validate MD, modular units, and compiled DBs only (P3)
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

function escapeRx(s) {
  return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function main() {
  console.log(`\n=== Phase 16 Verification Gate (${DATA_ONLY ? 'DATA-ONLY' : 'FULL'}) ===\n`);

  // 1. Validate 3 Week 18 unit modules + MDs
  const specs = [
    {
      mdRel: '六年級上/課本/04_Write_Right_3/Unit_08_How_to_Make_Spaghetti.md',
      jsRel: 'data/units/wr3_u08.js',
      expected: { id: 'WR3_U08', unit_id: 'wr3_8', book_id: 'wr3', is_week13: false },
      requireWeek12: false,
      expectedFlags: { is_week12: false, is_week13: false, is_week14: false, is_week16: false, is_week18: true },
      minPassages: 3,
      minGrammar: 4,
      minVocab: 14,
      minMistakeBuster: 12,
      minQuizzes: 36,
      minVisual: 16,
      minListening: 10,
    },
    {
      mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_16_Food_Facts.md',
      jsRel: 'data/units/odg3_u16.js',
      expected: { id: 'ODG3_U16', unit_id: 'gra3_16', book_id: 'gra3', is_week13: true },
      requireWeek12: true,
      expectedFlags: { is_week12: true, is_week13: true, is_week14: true, is_week16: true, is_week18: true },
      minPassages: 3,
      minGrammar: 4,
      minVocab: 12,
      exactVocab: 12,
      minMistakeBuster: 19,
      minQuizzes: 50,
      minVisual: 24,
      minListening: 6,
    },
    {
      mdRel: '六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_17_Staying_Safe.md',
      jsRel: 'data/units/odg3_u17.js',
      expected: { id: 'ODG3_U17', unit_id: 'gra3_17', book_id: 'gra3', is_week13: false },
      requireWeek12: false,
      expectedFlags: { is_week12: false, is_week13: false, is_week14: true, is_week16: true, is_week18: true },
      minPassages: 3,
      minGrammar: 3,
      minVocab: 12,
      exactVocab: 12,
      minMistakeBuster: 14,
      minQuizzes: 45,
      minVisual: 21,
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

    for (const [flag, expVal] of Object.entries(s.expectedFlags)) {
      if (Boolean(mod[flag]) !== expVal) {
        fail(`${s.expected.id} ${flag} expected ${expVal}, got ${mod[flag]}`);
      } else {
        pass(`${s.expected.id} ${flag} === ${expVal}`);
      }
    }

    if (mod.passages.length < s.minPassages) fail(`${s.expected.id} passages ${mod.passages.length} < ${s.minPassages}`);
    else pass(`${s.expected.id} passages = ${mod.passages.length}`);

    if (mod.grammar.length < s.minGrammar) fail(`${s.expected.id} grammar ${mod.grammar.length} < ${s.minGrammar}`);
    else pass(`${s.expected.id} grammar = ${mod.grammar.length}`);

    if (s.exactVocab && mod.vocab.length !== s.exactVocab) {
      fail(`${s.expected.id} vocab expected exact ${s.exactVocab}, got ${mod.vocab.length}`);
    } else if (mod.vocab.length < s.minVocab) {
      fail(`${s.expected.id} vocab ${mod.vocab.length} < ${s.minVocab}`);
    } else {
      pass(`${s.expected.id} vocab = ${mod.vocab.length}`);
    }

    if (mod.mistake_buster.length < s.minMistakeBuster) {
      fail(`${s.expected.id} mistake_buster ${mod.mistake_buster.length} < ${s.minMistakeBuster}`);
    } else {
      pass(`${s.expected.id} mistake_buster = ${mod.mistake_buster.length}`);
    }

    if (mod.quizzes.length < s.minQuizzes) {
      fail(`${s.expected.id} quizzes ${mod.quizzes.length} < ${s.minQuizzes}`);
    } else {
      pass(`${s.expected.id} quizzes = ${mod.quizzes.length}`);
    }

    const visualCount = mod.quizzes.filter((q) => Boolean((q.explanation && q.explanation.visualBlock) || q.visualBlock)).length;
    if (visualCount < s.minVisual) {
      fail(`${s.expected.id} visualBlock ${visualCount} < ${s.minVisual}`);
    } else {
      pass(`${s.expected.id} visualBlock = ${visualCount}`);
    }

    const listenQs = mod.quizzes.filter((q) => q.type === 'spelling_listen');
    if (listenQs.length < s.minListening) {
      fail(`${s.expected.id} spelling_listen ${listenQs.length} < ${s.minListening}`);
    } else {
      pass(`${s.expected.id} spelling_listen = ${listenQs.length}`);
    }

    // Zero leak check on spelling_listen
    let leakCount = 0;
    for (const q of listenQs) {
      const ans = String(q.answer || '').trim();
      const re = new RegExp(`\\b${escapeRx(ans)}\\b`, 'i');
      const stem = `${q.question || ''} || ${q.masked_example || ''} || ${q.target_chi || ''} || ${q.target_pos || ''} || ${q.masked_example_chi || ''}`;
      if (ans && re.test(stem)) {
        fail(`${s.expected.id} spelling leak in ${q.id} (answer="${ans}")`);
        leakCount++;
      }
    }
    if (leakCount === 0) pass(`${s.expected.id} all ${listenQs.length} spelling_listen items have zero leaks`);
  }

  // 2. Compiled databases checks
  console.log('\n-- Checking compiled english_data.js & midterm_data.js --');
  const edWin = loadScriptWindow('english_data.js');
  const ed = edWin.ENGLISH_DATA;
  const expectedW18Ids = ['gra3_16', 'gra3_17', 'wr3_8'];

  if (!ed) {
    fail('Missing ENGLISH_DATA');
  } else {
    const w18Meta = ed.metadata && ed.metadata.week18_modules;
    if (!Array.isArray(w18Meta) || JSON.stringify(w18Meta) !== JSON.stringify(expectedW18Ids)) {
      fail(`ed.metadata.week18_modules invalid: ${JSON.stringify(w18Meta)}`);
    } else {
      pass(`ed.metadata.week18_modules = [${w18Meta.join(', ')}]`);
    }

    if (!ed.metadata || ed.metadata.week18_quizzes < 131) {
      fail(`ed.metadata.week18_quizzes expected >= 131, got ${ed.metadata && ed.metadata.week18_quizzes}`);
    } else {
      pass(`ed.metadata.week18_quizzes = ${ed.metadata.week18_quizzes}`);
    }

    for (const uId of expectedW18Ids) {
      const unitObj = (ed.units || []).find((u) => u.unit_id === uId);
      if (!unitObj) fail(`Missing unit ${uId} in ed.units`);
      else if (unitObj.is_week18 !== true) fail(`Unit ${uId} in ed.units missing is_week18=true`);
      else pass(`ed.units includes ${uId} (is_week18=${unitObj.is_week18})`);
    }

    const w18QuizCount = (ed.quizzes || []).filter((q) => expectedW18Ids.includes(q.unit_id) && q.type !== 'brain_gym').length;
    if (w18QuizCount < 131) fail(`Week 18 quiz total ${w18QuizCount} < 131`);
    else pass(`Week 18 quiz total = ${w18QuizCount}`);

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

  const midWin = loadScriptWindow('midterm_data.js');
  const midDb = midWin.MIDTERM_DATABASE || [];
  for (const compositeId of ['WEEK12_ALL', 'WEEK13_ALL', 'WEEK14_ALL', 'WEEK16_ALL', 'WEEK18_ALL']) {
    const unitObj = midDb.find((u) => u.id === compositeId);
    if (!unitObj) {
      fail(`Missing composite unit ${compositeId} in midterm_data.js`);
    } else if (compositeId === 'WEEK18_ALL' && (unitObj.quizzes || []).length < 131) {
      fail(`WEEK18_ALL quizzes count ${(unitObj.quizzes || []).length} < 131`);
    } else if (compositeId === 'WEEK12_ALL' && (unitObj.vocab || []).length !== 71) {
      fail(`WEEK12_ALL vocab isolation regression: expected 71, got ${(unitObj.vocab || []).length}`);
    } else {
      pass(`MIDTERM_DATABASE includes ${compositeId} (${(unitObj.quizzes || []).length} quizzes, ${(unitObj.vocab || []).length} vocab)`);
    }
  }

  const teaReview = midDb.find((u) => u.id === 'TEA_QUIZ_REVIEW');
  if (!teaReview) {
    fail('Missing TEA_QUIZ_REVIEW in midterm_data.js');
  } else {
    const w16Qs = (teaReview.quizzes || []).filter((q) => q.week === 'W16');
    const w14Qs = (teaReview.quizzes || []).filter((q) => q.week === 'W14');
    const w12Qs = (teaReview.quizzes || []).filter((q) => q.week === 'W12');
    if (w16Qs.length === 29 && w14Qs.length === 8 && w12Qs.length >= 10) {
      pass(`TEA_QUIZ_REVIEW preserves W16 (${w16Qs.length}), W14 (${w14Qs.length}), W12 (${w12Qs.length})`);
    } else {
      fail(`TEA_QUIZ_REVIEW regression: W16=${w16Qs.length}, W14=${w14Qs.length}, W12=${w12Qs.length}`);
    }
  }

  if (DATA_ONLY) {
    console.log(`\n[DATA-ONLY] Complete with ${failures} failure(s).\n`);
    process.exit(failures > 0 ? 1 : 0);
  }

  // 3. Frontend app.js & index.html checks
  console.log('\n-- Checking app.js & index.html --');
  const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  try {
    new vm.Script(appSrc, { filename: 'app.js' });
    pass('app.js parses cleanly with zero syntax errors');
  } catch (err) {
    fail(`app.js syntax error: ${err.message}`);
  }

  const appChecks = [
    { re: /sprintWeek:\s*'w18'/, label: "state.sprintWeek defaults to 'w18'" },
    { re: /sprintWeek:\s*'eng_sprint_week_v4'/, label: "GLOBAL_KEYS.sprintWeek === 'eng_sprint_week_v4'" },
    { re: /id:\s*'w18'/, label: "SPRINT_WEEKS includes 'w18'" },
    { re: /shortLabel:\s*'✅ W16 \(12\/16\)'/, label: "w16 demoted to '✅ W16 (12/16)'" },
    { re: /id:\s*'w14'/, label: "SPRINT_WEEKS includes 'w14'" },
    { re: /id:\s*'w13'/, label: "SPRINT_WEEKS includes 'w13'" },
    { re: /id:\s*'w12'/, label: "SPRINT_WEEKS includes 'w12'" },
    { re: /https:\/\/ddd8836203\.github\.io\/tiger_spelling_bee_6\//, label: 'Spelling Bee external URL configured' },
    { re: /WEEK18_UNIT_IDS/, label: 'WEEK18_UNIT_IDS defined' },
    { re: /unitId\s*===\s*'week18_all'/, label: "handles unitId === 'week18_all'" },
    { re: /WR3_U7_U8_背誦與考前重點_A4正反兩面\.html/, label: 'W18 studySheets links WR3 U7/U8 A4 HTML' },
    { re: /ODG3_U17_考前重點整理_A4\.html/, label: 'W18 studySheets links ODG3 U17 A4 HTML' },
    { re: /ODG3_U16_考前重點整理_A4\.html/, label: 'W18 studySheets links ODG3 U16 A4 HTML' },
  ];
  for (const chk of appChecks) {
    if (chk.re.test(appSrc)) pass(chk.label);
    else fail(`app.js missing: ${chk.label}`);
  }

  const orderIds = ['w18', 'w16', 'w14', 'w13', 'w12'].map((id) => appSrc.indexOf(`id: '${id}'`));
  if (orderIds.every((v, i) => v > -1 && (i === 0 || v > orderIds[i - 1]))) {
    pass('SPRINT_WEEKS order is w18 -> w16 -> w14 -> w13 -> w12');
  } else {
    fail(`SPRINT_WEEKS order unexpected: ${JSON.stringify(orderIds)}`);
  }

  // Verify W18 studySheet files exist on disk
  for (const rel of [
    '六年級上/課本/04_Write_Right_3/WR3_U7_U8_背誦與考前重點_A4正反兩面.html',
    '六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U17_考前重點整理_A4.html',
    '六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U16_考前重點整理_A4.html',
  ]) {
    if (fs.existsSync(path.join(ROOT, rel))) pass(`studySheet exists: ${rel}`);
    else fail(`Missing studySheet: ${rel}`);
  }

  // Render helper check across all compiled quizzes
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
    const w18IdSet = new Set(expectedW18Ids);
    for (const q of (ed.quizzes || [])) {
      try {
        const html = renderStructuredStemHtml(q);
        if (typeof html !== 'string' || !html.trim()) renderErrs++;
        const vb = (q.explanation && q.explanation.visualBlock) || q.visualBlock;
        if (vb) {
          const vhtml = renderVisualBlockHtml(vb);
          if (typeof vhtml !== 'string' || !vhtml.trim()) renderErrs++;
        }
        if (w18IdSet.has(q.unit_id) && q.type !== 'brain_gym') {
          const matchedAny = ['vocab', 'handwrite', 'grammar', 'reading'].some((ft) => matchQuizType(q, ft));
          if (!matchedAny) {
            fail(`W18 quiz ${q.id} (type=${q.type}) matched zero filter categories in matchQuizType`);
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
    if (orphanTypes === 0) pass('All Week 18 quizzes map cleanly via matchQuizType (0 orphaned)');
  }

  const bookMetaMatch = appSrc.match(/const BOOK_META\s*=\s*\{[\s\S]*?\n  \};/);
  if (bookMetaMatch && /\b(OD3|ODG3|WR3|RWW6)\b/.test(bookMetaMatch[0])) {
    fail('BOOK_META contains abbreviated book code (OD3/ODG3/WR3/RWW6)');
  } else {
    pass('BOOK_META uses full book names without abbreviations');
  }

  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const asset of [
    'english_data.js?v=20261227_w18',
    'midterm_data.js?v=20261227_w18',
    'app.js?v=20261227_w18',
  ]) {
    if (indexHtml.includes(asset)) pass(`index.html includes ${asset}`);
    else fail(`index.html missing ${asset}`);
  }

  console.log(`\n=== Phase 16 Verification Complete: ${failures} failure(s) ===\n`);
  process.exit(failures > 0 ? 1 : 0);
}

main();

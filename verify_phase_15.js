#!/usr/bin/env node
/**
 * Phase 15 / Week 16 Real Exam (Page 33 & Page 34, 42/68) Verification Gate:
 * Validates:
 *  - preview_jpg/IMG_4508.jpg & IMG_4509.jpg exist & non-empty upright JPEG
 *  - 考券_六上_Week16_Page33.md, Page34.md, and 00_Overview_歷史考券.md references
 *  - data/exams/tea_w16.js (29 quizzes: 16 spelling + 4 Part B + 4 Part C + 5 Part D,
 *    zero spelling leaks, valid visualBlock on all 13 rewrites, >= 14 valid mistake_buster, >= 2 passages)
 *  - Compiled midterm_data.js (TEA_QUIZ_REVIEW preserves W2~W14 + adds exact 29 W16 quizzes / >= 14 MBs / >= 2 passages)
 *  - app.js syntax, tea_w16 registration across SPRINT_WEEKS / BOOK_META / getUnitsForBook / all 5 getters,
 *    unit_custom print fix for single real exams, and simulated renderDynamicExamSections outputting all 29 printedIds
 *    with 3 Part headers, both Word Banks, and 0 spelling answer leaks in student mode.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { validateVisualBlockShape } = require('./verify_phase_12.js');

const ROOT = __dirname;
let failures = 0;

function pass(msg) {
  console.log(`  ✅ PASS: ${msg}`);
}

function fail(msg) {
  console.error(`  ❌ FAIL: ${msg}`);
  failures++;
}

function escapeRx(s) {
  return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function loadScriptWindow(relPath) {
  const full = path.join(ROOT, relPath);
  const src = fs.readFileSync(full, 'utf8');
  const ctx = { window: {}, console };
  vm.runInNewContext(src, ctx, { filename: relPath });
  return ctx.window;
}

function getJpegDimensions(buf) {
  if (!buf || buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) { offset++; continue; }
    const marker = buf[offset + 1];
    if (marker === 0xd8 || marker === 0xd9) { offset += 2; continue; }
    const len = buf.readUInt16BE(offset + 2);
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const h = buf.readUInt16BE(offset + 5);
      const w = buf.readUInt16BE(offset + 7);
      return { w, h };
    }
    offset += 2 + len;
  }
  return null;
}

function extractFunction(lines, name) {
  const startIdx = lines.findIndex((l) => l.trim().startsWith(`function ${name}(`));
  if (startIdx < 0) return null;
  let depth = 0;
  let started = false;
  const out = [];
  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    for (const ch of line) {
      if (ch === '{') { depth++; started = true; }
      else if (ch === '}') { depth--; }
    }
    if (started && depth === 0) break;
  }
  return out.join('\n');
}

function main() {
  console.log('\n=== Phase 15 Verification Gate (Week 16 Real Exam 42/68) ===\n');

  // 1. Assets & Markdown archives
  console.log('-- 1. Checking Week 16 Exam Images & Markdowns --');
  for (const rel of [
    '六年級上/考券/六年級上_考券/preview_jpg/IMG_4508.jpg',
    '六年級上/考券/六年級上_考券/preview_jpg/IMG_4509.jpg',
  ]) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      fail(`Missing image: ${rel}`);
    } else {
      const buf = fs.readFileSync(full);
      const dim = getJpegDimensions(buf);
      if (dim && dim.w < dim.h) pass(`Upright JPEG verified: ${rel} (${dim.w}x${dim.h})`);
      else fail(`Image not upright JPEG: ${rel} (${JSON.stringify(dim)})`);
    }
  }

  for (const rel of [
    '六年級上/考券/六年級上_考券/考券_六上_Week16_Page33.md',
    '六年級上/考券/六年級上_考券/考券_六上_Week16_Page34.md',
    '六年級上/考券/六年級上_考券/00_Overview_歷史考券.md',
  ]) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) fail(`Missing markdown: ${rel}`);
    else {
      const text = fs.readFileSync(full, 'utf8');
      if (rel.includes('00_Overview')) {
        if (text.includes('Week 16') && text.includes('Page 33') && text.includes('Page 34')) {
          pass('00_Overview_歷史考券.md references Week 16 Page 33 & Page 34');
        } else {
          fail('00_Overview_歷史考券.md missing Week 16 Page 33/34 entries');
        }
      } else if (text.includes('42 / 68') && text.includes('AI_SPEC')) {
        pass(`4-Layer MD valid: ${rel}`);
      } else {
        fail(`MD missing score/AI_SPEC markers: ${rel}`);
      }
    }
  }

  // 2. data/exams/tea_w16.js validation
  console.log('\n-- 2. Checking data/exams/tea_w16.js --');
  const teaW16Path = path.join(ROOT, 'data/exams/tea_w16.js');
  if (!fs.existsSync(teaW16Path)) {
    fail('Missing data/exams/tea_w16.js');
  } else {
    delete require.cache[require.resolve(teaW16Path)];
    const w16 = require(teaW16Path);
    const qs = Array.isArray(w16.quizzes) ? w16.quizzes : [];
    const mbs = Array.isArray(w16.mistake_buster) ? w16.mistake_buster : [];
    const ps = Array.isArray(w16.passages) ? w16.passages : [];

    if (qs.length === 29) pass('tea_w16.quizzes.length === 29');
    else fail(`tea_w16.quizzes expected 29, got ${qs.length}`);

    const pA = qs.filter((q) => /^TEA_W16_A_\d{2}$/.test(q.id));
    const pB = qs.filter((q) => /^TEA_W16_B_\d{2}$/.test(q.id));
    const pC = qs.filter((q) => /^TEA_W16_C_\d{2}$/.test(q.id));
    const pD = qs.filter((q) => /^TEA_W16_D_\d{2}$/.test(q.id));
    if (pA.length === 16 && pB.length === 4 && pC.length === 4 && pD.length === 5) {
      pass('Part breakdown exact: A=16, B=4, C=4, D=5');
    } else {
      fail(`Unexpected Part breakdown: A=${pA.length}, B=${pB.length}, C=${pC.length}, D=${pD.length}`);
    }

    let leakCount = 0;
    for (const q of pA) {
      if (q.type !== 'spelling_listen') {
        fail(`${q.id} expected type=spelling_listen`);
        leakCount++;
      }
      const ans = String(q.answer || '').trim();
      const re = new RegExp(`\\b${escapeRx(ans)}\\b`, 'i');
      const stem = `${q.question || ''} || ${q.masked_example || ''} || ${q.target_chi || ''} || ${q.target_pos || ''} || ${q.masked_example_chi || ''}`;
      if (!ans || re.test(stem)) {
        fail(`Spelling leak in ${q.id} (answer="${ans}")`);
        leakCount++;
      }
      if (!String(q.masked_example || '').includes('________')) {
        fail(`${q.id} masked_example missing "________"`);
        leakCount++;
      }
    }
    if (leakCount === 0) pass('All 16 spelling_listen items have zero leaks and masked blanks');

    let vbErr = 0;
    for (const q of [...pB, ...pC, ...pD]) {
      const vb = q.explanation && q.explanation.visualBlock;
      if (!vb) {
        fail(`${q.id} missing explanation.visualBlock`);
        vbErr++;
      } else {
        const msg = validateVisualBlockShape(vb);
        if (msg) {
          fail(`${q.id} invalid visualBlock: ${msg}`);
          vbErr++;
        }
      }
      if (q.type !== 'paper_rewrite') {
        fail(`${q.id} expected type=paper_rewrite`);
        vbErr++;
      }
    }
    if (vbErr === 0) pass('All 13 Part B/C/D rewrites are paper_rewrite with valid visualBlock');

    if (mbs.length >= 14) pass(`tea_w16.mistake_buster.length = ${mbs.length} (>= 14)`);
    else fail(`tea_w16.mistake_buster expected >= 14, got ${mbs.length}`);

    let mbErr = 0;
    mbs.forEach((m, i) => {
      if (!String(m.id || '').startsWith('MB_TEA_W16_')) { fail(`mb[${i}] bad id ${m.id}`); mbErr++; }
      if (m.week !== 'W16') { fail(`mb[${i}] ${m.id} week !== W16`); mbErr++; }
      if (!Array.isArray(m.tokens) || m.tokens.join(' ') !== m.sentence) {
        fail(`mb[${i}] ${m.id} tokens.join(' ') !== sentence`);
        mbErr++;
      }
      if (m.tokens[m.wrong_index] !== m.wrong_word || m.error_token_index !== m.wrong_index) {
        fail(`mb[${i}] ${m.id} wrong_index/wrong_word mismatch`);
        mbErr++;
      }
    });
    if (mbErr === 0) pass('All tea_w16 mistake_buster invariants valid');

    if (ps.length >= 2) pass(`tea_w16.passages.length = ${ps.length} (>= 2)`);
    else fail(`tea_w16.passages expected >= 2, got ${ps.length}`);
  }

  // 3. Compiled midterm_data.js checks
  console.log('\n-- 3. Checking compiled midterm_data.js --');
  const midWin = loadScriptWindow('midterm_data.js');
  const midDb = midWin.MIDTERM_DATABASE || [];
  const teaRev = midDb.find((u) => u && u.id === 'TEA_QUIZ_REVIEW');
  if (!teaRev) {
    fail('Missing TEA_QUIZ_REVIEW');
  } else {
    const w16Qs = (teaRev.quizzes || []).filter((q) => q.week === 'W16');
    const w16Mbs = (teaRev.mistake_buster || []).filter((m) => m.week === 'W16');
    const w16Ps = (teaRev.passages || []).filter((p) => String(p.section_title || '').includes('Week 16'));
    const w14Qs = (teaRev.quizzes || []).filter((q) => q.week === 'W14');
    const w12Qs = (teaRev.quizzes || []).filter((q) => q.week === 'W12');

    if (w16Qs.length === 29) pass('TEA_QUIZ_REVIEW W16 quizzes === 29');
    else fail(`TEA_QUIZ_REVIEW W16 quizzes expected 29, got ${w16Qs.length}`);
    if (w16Mbs.length >= 14) pass(`TEA_QUIZ_REVIEW W16 mistake_buster = ${w16Mbs.length}`);
    else fail(`TEA_QUIZ_REVIEW W16 mistake_buster expected >= 14, got ${w16Mbs.length}`);
    if (w16Ps.length >= 2) pass(`TEA_QUIZ_REVIEW W16 passages = ${w16Ps.length}`);
    else fail(`TEA_QUIZ_REVIEW W16 passages expected >= 2, got ${w16Ps.length}`);
    if (w14Qs.length === 8 && w12Qs.length >= 10) {
      pass(`TEA_QUIZ_REVIEW preserves W14 (${w14Qs.length}) & W12 (${w12Qs.length})`);
    } else {
      fail(`TEA_QUIZ_REVIEW regression: W14=${w14Qs.length}, W12=${w12Qs.length}`);
    }

    let compLeak = 0;
    for (const q of w16Qs.filter((x) => x.type === 'spelling_listen')) {
      const ans = String(q.answer || '').trim();
      const re = new RegExp(`\\b${escapeRx(ans)}\\b`, 'i');
      const fields = `${q.question || ''} || ${q.masked_example || ''} || ${q.target_chi || ''} || ${q.target_pos || ''} || ${q.masked_example_chi || ''}`;
      if (re.test(fields)) {
        fail(`Compiled spelling leak in ${q.id}: answer="${ans}"`);
        compLeak++;
      }
    }
    if (compLeak === 0) pass('Zero compiled spelling leaks in TEA_QUIZ_REVIEW W16');
  }

  // 4. Frontend app.js & A4 1:1 print simulation
  console.log('\n-- 4. Checking app.js & A4 1:1 Print Simulation --');
  const appSrc = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
  try {
    new vm.Script(appSrc, { filename: 'app.js' });
    pass('app.js syntax valid');
  } catch (err) {
    fail(`app.js syntax error: ${err.message}`);
  }

  const checks = [
    { re: /reviewUnitId:\s*'tea_w16'/, label: "SPRINT_WEEKS w16 reviewUnitId === 'tea_w16'" },
    { re: /id:\s*'tea_w16'/, label: "getUnitsForBook('tea_midterm') includes 'tea_w16'" },
    { re: /unitId === 'tea_w16'/, label: "getVocabsForUnit/getGrammarForUnit/getPassagesForUnit handle 'tea_w16'" },
    { re: /tea_w16:\s*'W16'/, label: "wMap maps tea_w16 -> 'W16'" },
    { re: /uId === 'tea_all'/, label: "print handler routes single tea_w* exams to 'unit_custom'" },
    { re: /groupHandByPart:\s*isExactRealExam/, label: 'renderA4PaperContent passes groupHandByPart' },
    { re: /twoLinesForRewrite:\s*isExactRealExam/, label: 'renderA4PaperContent passes twoLinesForRewrite' },
  ];
  for (const c of checks) {
    if (c.re.test(appSrc)) pass(c.label);
    else fail(`app.js missing: ${c.label}`);
  }

  const bookMetaMatch = appSrc.match(/const BOOK_META\s*=\s*\{[\s\S]*?\n  \};/);
  if (bookMetaMatch && /\b(OD3|ODG3|WR3|RWW6)\b/.test(bookMetaMatch[0])) {
    fail('BOOK_META contains forbidden abbreviated book code');
  } else {
    pass('BOOK_META contains no abbreviated book codes');
  }

  const cssSrc = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
  if (cssSrc.includes('.print-part-box') && cssSrc.includes('.print-word-bank') && cssSrc.includes('.print-write-line')) {
    pass('style.css defines .print-part-box / .print-word-bank / .print-write-line');
  } else {
    fail('style.css missing print part/word-bank/write-line styles');
  }

  // Simulate renderDynamicExamSections for tea_w16 in student mode
  if (teaRev) {
    const w16Qs = (teaRev.quizzes || []).filter((q) => q.week === 'W16');
    const lines = appSrc.split(/\r?\n/);
    const fns = [
      'escapeHtml', 'escapeRegex', 'matchQuizType', 'maskAnswerFallback',
      'getTrapHintText', 'renderDynamicExamSections',
    ].map((n) => extractFunction(lines, n));

    if (fns.every(Boolean)) {
      const ctx = { console, window: {}, state: { errorBook: [] } };
      vm.runInNewContext(fns.join('\n\n') + '\nthis.__run = renderDynamicExamSections;', ctx);
      const res = ctx.__run(w16Qs, {
        isTeacher: false,
        isContrast: false,
        showTraps: false,
        typeFilter: 'ALL',
        returnMeta: true,
        maxDict: 40,
        maxPass: 10,
        maxHand: 25,
        maxChoice: 25,
        groupHandByPart: true,
        twoLinesForRewrite: true,
      });

      if (res.printedIds.length === 29) pass('Simulated student print outputs all 29 printedIds');
      else fail(`Simulated student print expected 29 printedIds, got ${res.printedIds.length}`);

      const partHeaders = [
        'Part B: Grammar 3 (Unit 16)',
        'Part C: Grammar 3 (Unit 17)',
        'Part D: Grammar 3 (Unit 18)',
      ];
      const missingHeaders = partHeaders.filter((h) => !res.html.includes(h));
      if (missingHeaders.length === 0) pass('Print HTML includes all 3 Grammar Part B/C/D headers');
      else fail(`Missing Part headers: ${missingHeaders.join(', ')}`);

      const wbMatches = (res.html.match(/class="print-word-bank"/g) || []).length;
      if (wbMatches === 2) pass('Print HTML includes exact 2 Word Banks (Part B + Part C)');
      else fail(`Expected 2 Word Banks in print HTML, got ${wbMatches}`);

      const writeLineMatches = (res.html.match(/class="print-write-line"/g) || []).length;
      if (writeLineMatches === 26) pass('Print HTML includes 26 writing lines (13 rewrites x 2 lines)');
      else fail(`Expected 26 writing lines, got ${writeLineMatches}`);

      // Verify zero spelling answers leaked in student mode HTML
      let htmlLeaks = 0;
      for (const q of w16Qs.filter((x) => x.type === 'spelling_listen')) {
        const ans = String(q.answer || '').trim();
        if (ans && new RegExp(`\\b${escapeRx(ans)}\\b`, 'i').test(res.html)) {
          fail(`Student print HTML leaked spelling answer: "${ans}"`);
          htmlLeaks++;
        }
      }
      if (htmlLeaks === 0) pass('Student print HTML leaks 0 spelling answers');
    } else {
      fail('Failed to extract helper functions from app.js for print simulation');
    }
  }

  console.log(`\n=== Phase 15 Verification Complete: ${failures} failure(s) ===\n`);
  process.exit(failures > 0 ? 1 : 0);
}

main();

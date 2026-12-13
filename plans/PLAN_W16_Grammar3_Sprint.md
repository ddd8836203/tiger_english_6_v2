# 執行計畫書：Week 16 (12/16) *EL-3C Grammar 3 三單元總衝刺、W14 真卷文法閉環與 Spelling Bee 外連 (`PLAN_W16_Grammar3_Sprint`)

- **建立日期**：2026-12-13
- **狀態**：✅ 已結案歸檔
- **目標分支**：`feat/w16-grammar3-sprint`（還原基準 Tag：`pre-w16-grammar3-sprint`）
- **適用對象**：國小六年級上學期（Rex，*EL-3C）｜Zero-Build Vanilla SPA (`index.html`, `style.css`, `app.js`, `english_data.js`, `midterm_data.js`)

---

## 1. TL;DR 決策摘要、目標範圍與 Non-Goals

### 1.1 Week 16 (12/16 三，*EL-3C) 考試範圍與已拍板決議
1. **首頁新增 `W16 (12/16)` 週次選項（預設首選，保留 W14 / W13 / W12 四週自由切換）**：
   - `SPRINT_WEEKS` 首位新增 `w16`（`🚨 W16 (12/16)`），`GLOBAL_KEYS.sprintWeek` 升版為 `'eng_sprint_week_v3'`（預設 `'w16'`）。
   - W16 卡片區維持 4 欄排版（`.w12-grid`），由 **1 張 Spelling 外部超連結卡 + 3 張 Grammar 3 單元卡** 組成：
     - **卡 1（外部連結）**：`Reading with Writing 6 (Units 11 & 12 : Spelling)` ➔ 超連結至 `https://ddd8836203.github.io/tiger_spelling_bee_6/`（開新分頁 `target="_blank" rel="noopener noreferrer"`）。
     - **卡 2**：`Oxford Discover Grammar 3 — Unit 18`（四大時態總辨析 + `want to / need to / have to`）。
     - **卡 3**：`Oxford Discover Grammar 3 — Unit 17`（動態介系詞提示詞造句 + 祈使句）。
     - **卡 4**：`Oxford Discover Grammar 3 — Unit 16`（情緒形容詞介系詞 `so / because` 造句）。
   - 主動作區提供「🚀 Grammar 3 三合一模擬大考 (`week16_all`)」、「🖨️ 本週 A4 出卷」與「📄 W14 真卷文法抓錯 (65.5/70) (`tea_w14`)」。
   - 原 `w14` 膠囊降為 `✅ W14 (12/02)`，並掛上 `reviewUnitId: 'tea_w14'`。
2. **新建 `Oxford Discover Grammar 3 (Unit 18)` (*Exciting Expeditions*, p.89–92 + p.93 Module 9 Review)**：
   - 以 macOS 原生 Swift + PDFKit 從 `六年級上/課本/Oxford Discover Grammar 3.pdf`（共 86 頁）補抽缺失尾頁 `odg3_pdf_p082.png` (p.92) 與 `odg3_pdf_p083.png` (p.93)。
   - 建置雙層 Ground Truth MD `六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_18_Exciting_Expeditions.md` 與模組 `data/units/odg3_u18.js`：雙核心文法（4 大時態與疑問句 + `want to / need to / have to + 原V`）、36 題 KET-4D（含預判 3C 手寫造句題）、10 題 Mistake Buster、>= 15 題 `visualBlock`。
3. **W14 真卷（`IMG_4480.HEIC` Page 29 & `IMG_4481.HEIC` Page 30，65.5/70）精準文法閉環 (`data/exams/tea_w14.js`)**：
   - **已拍板收錄範圍**：**只收 Grammar 3（Part B U17 + Part C U16 共 8 題原卷重測）＋ Part B/C/D 共通文法紅筆抓錯（12–15 題 Mistake Buster）**；不收 Part A Spelling 單字題。
   - 精準狙擊 Rex W14 真卷暴露的 4 大失分病灶：① 單數主詞連錯 3 題誤配 `were` / 複數主詞誤配 `is` / `spaceship → they needs`；② 動態介系詞漏加動作動詞（`is into` → `jumps into`）；③ `need/want + to + V` 漏 `to`（`needs go`）與否定漏助動詞（`not hurt` → `does not hurt`）；④ `curious of`（應為 `curious about`）與過去式拼寫（`bough→bought`, `fall→fell`, `get→got`）。
4. **反饋校正升級既有 `ODG3_U16` 與 `ODG3_U17` 題庫**：
   - `data/units/odg3_u16.js`：補 `"is_week16": true`，保留既有 12 字與 39 題不刪，增補 **6 題 W14 實考同款 `<subj> + <be> + <adj+prep> + <obj> + so ...` 結果句型手寫題**＋**3 題 `was/were` 與 `curious about` 專項抓錯**（共 45 題 / 16 抓錯）。
   - `data/units/odg3_u17.js`：補 `"is_week16": true`，保留既有 12 字與 34 題不刪，增補 **6 題 W14 實考同款 `<subj> + <V+prep> + <noun> + <reason>` 提示詞造句手寫題**＋**3 題動態介系詞漏動作動詞／主謂一致抓錯**（共 40 題 / 11 抓錯）。
5. **產出 2 份單頁 A4 考前重點整理 HTML**：
   - `六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U18_考前重點整理_A4.html`（沿用既有 `ODG3_U17_考前重點整理_A4.html` 視覺風格與 `@page` 1 頁 A4 列印規格）。
   - `六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_W16_U16_U17_U18_考前總檢核表_A4.html`（U16+U17+U18 三單元核心公式速查＋Rex W14 交卷 10 秒防呆清單）。

### 1.2 Non-Goals（明確不做）
- ❌ **不建置 Reading with Writing 6 (Units 11 & 12) Spelling 題庫**（改由 W16 卡片直接超連結至 `https://ddd8836203.github.io/tiger_spelling_bee_6/`）。
- ❌ **不修改任何外部專案目錄**（含 `Tiger_spelling Bee_6 年級`）。
- ❌ `tea_w14.js` **不收錄 Part A Spelling 拼字測驗與 Part D 完整慰問卡手寫重測**（僅抽取 Part D 中與 Grammar 3 U18 共通的時態 / `to+V` / 否定助動詞抓錯）。
- ❌ 不修改根目錄既有 `verify_phase_1.js` ~ `verify_phase_13.js`（由新建 `verify_phase_14.js` 承接全站不變量＋W16 新斷言）。
- ❌ 未經使用者明確確認，絕不自動執行 `git push`。

---

## 2. 技術規格與不可違反邊界條件

### 2.1 資料模型與週次隔離鐵律 (`build_exam_bank.js`, `data/units/*.js`, `data/exams/tea_w14.js`)
- `MODULAR_UNIT_SPECS` 擴充至 **10 個單元**：既有 9 單元 + `WEEK16_EXTRA_SPECS` 中的 `odg3_u18.js`（`id: 'ODG3_U18'`, `unit_id: 'gra3_18'`, `book_id: 'gra3'`）。
- **週次旗標隔離鐵律**：
  - `odg3_u18.js`：`is_week12: false, is_week13: false, is_week14: false, is_week16: true`（嚴禁污染 W12/W13/W14 題數與字彙數）。
  - `odg3_u17.js`：`is_week12: false, is_week13: false, is_week14: true, is_week16: true`（保留既有 34 題與 12 單字，僅新增 W16 校正題）。
  - `odg3_u16.js`：`is_week12: true, is_week13: true, is_week14: true, is_week16: true`（保留既有 39 題與 12 單字，僅新增 W16 校正題，確保 W12 71 單字與既有測試綠燈）。
- **聚合大考 `WEEK16_ALL`**：僅聚合 `is_week16 === true` 之 Grammar 3 三單元（`ODG3_U18` + `ODG3_U17` + `ODG3_U16`，預計約 121 題），寫入 `midterm_data.js` 與 `english_data.js`。
- **真卷冪等合併 `mergeTeaW14IntoReview`**：比照 `mergeTeaW12IntoReview`，每次編譯先過濾既有 `TEA_QUIZ_REVIEW` 中 `week === 'W14'` 或 `section_title` 含 `'Week 14'` 者，再合併 `data/exams/tea_w14.js`（含 `passages`, `mistake_buster`, `quizzes`），確保重跑 2 次筆數 100% 一致。

### 2.2 4D 英文科規格與零洩漏標準
- 嚴格遵守 [`4D_英文科_出題與詳解規範.md`](../4D_英文科_出題與詳解規範.md)：
  - `trapCodes` 對應 10 大英文標準碼；
  - 選擇題 (`choice`) 與手寫造句題 (`paper_rewrite`) 套用 `triadGroup`（`L1-3` / `L4-6` / `L7-10` 映射 `★☆☆☆☆`~`★★★★★`）；
  - 善用 4 種 `explanation.visualBlock`：`timeline`（U18 四大時態必用）、`slot_box`（U16 `so` 句型 & U17 動態介系詞造句槽）、`prep_ladder`（U17 空間介系詞）、`compare_table`（U18 `want to` vs `need to / have to` & `was/were` 單複數對照）；
  - 非選擇題具 `commonTraps >= 2` 與 `self_check >= 3`；嚴禁任何頁碼引用（`p.89` / `page 90`）出現於 `question` 中；全庫聽寫題零洩漏。

### 2.3 前端擴充與外部連結卡規格 (`app.js`, `style.css`, `index.html`)
- `GLOBAL_KEYS.sprintWeek = 'eng_sprint_week_v3'`，預設 `'w16'`。
- `SPRINT_WEEKS` 順序：`['w16', 'w14', 'w13', 'w12']`（4 週膠囊切換）。
- **外部連結卡支援 (`app.js` 約 L2016–2035 & `style.css`)**：
  - `activeWeek.units` 支援 `externalUrl` 欄位：當 `su.externalUrl` 存在時，渲染為 `<a class="w12-chip w12-chip-external" href="https://ddd8836203.github.io/tiger_spelling_bee_6/" target="_blank" rel="noopener noreferrer" data-external-sprint-link="spelling">...</a>`，不呼叫 `getQuizzesForUnit()`、不綁定 `[data-open-w12-unit]`。
  - `.w12-chip-external` 視覺與 `.w12-chip` 高度、圓角、內距一致，搭配淡紫虛線邊框與外連圖示 `↗`，hover 時呈現清晰外連提示，確保 `1080×680` iPad 橫向與桌面 4 欄齊平無破版。
- **路由與徽章對齊 (`app.js`)**：
  - `getUnitsForBook('tea_midterm')` 新增 `week16_all`（首位）與 `tea_w14`（`tea_w12` 之前）。
  - `WEEK16_UNIT_IDS = ['gra3_18', 'gra3_17', 'gra3_16']`，`getVocabForUnit` / `getGrammarForUnit` / `getPassagesForUnit` / `getMistakeBusterForUnit` / `getQuizzesForUnit` 補齊 `week16_all` 與 `tea_w14`（`wMap` 新增 `tea_w14: 'W14'`）。
  - 保留所有既有防呆：顯式三態自評、Topbar & `@media print` 鎖定 `--text-scale: 1`、`PrintQRCore v1.0.0` 保序真實 QR、`BOOK_META` 全英文書名零縮寫。
- **防快取版本號 (`index.html`)**：全數 6 處資源（`style.css`, `english_data.js`, `midterm_data.js`, `ai_export_core.js`, `print_qr_core.js`, `app.js`）統一更新為 `?v=20261213_p14`。

### 2.4 A4 考前重點整理規格
- 檔案 1：`六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U18_考前重點整理_A4.html`
- 檔案 2：`六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_W16_U16_U17_U18_考前總檢核表_A4.html`
- 沿用 `ODG3_U17_考前重點整理_A4.html` 的單頁 A4 列印架構（`@page { size: A4 portrait; margin: 7.5mm 10mm; }`、`.toolbar` 非列印工具列、`.page` 嚴格塞滿 1 頁 A4 不跨頁、高對比色塊與列印保色 `-webkit-print-color-adjust: exact`）。

---

## 3. Phase 執行總表（P0 ~ P7）

| Phase 編號 | 名稱 | 單一職責與產出檔案 | 主責能力級別／建議模型 | 執行通道 | 硬性驗收斷言 (Exact Assertions) | 狀態 |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **P0** | Git 安全網、素材補抽轉檔與 Test-First 驗證器 | 1. 檢查工作區乾淨度（處理未追蹤舊檔方針），建還原 Tag `pre-w16-grammar3-sprint` 與分支 `feat/w16-grammar3-sprint`<br>2. 用 macOS 原生 Swift + PDFKit 從 `Oxford Discover Grammar 3.pdf` 抽出 `odg3_pdf_p082.png` (p.92) & `odg3_pdf_p083.png` (p.93)<br>3. 用 `sips` 將 `IMG_4480.HEIC` / `IMG_4481.HEIC` 轉預覽圖至 `六年級上/考券/六年級上_考券/preview_jpg/IMG_4480.jpg` & `IMG_4481.jpg`<br>4. 新建 `verify_phase_14.js`（支援 `--data-only`，承接 `verify_phase_13.js` 全部不變量 + W16 / `ODG3_U18` / `tea_w14` / 外連卡 / `?v=20261213_p14` 斷言） | **T2** (`Gemini 4 Hydrogen Medium`) | 主視窗 | • `git rev-parse --verify pre-w16-grammar3-sprint` exit 0<br>• `odg3_pdf_p082.png` & `odg3_pdf_p083.png` 存在且 > 100KB<br>• `preview_jpg/IMG_4480.jpg` & `IMG_4481.jpg` 存在且 > 100KB<br>• `node -c verify_phase_14.js` exit 0 | ✅ 已驗收 (`feat/w16-grammar3-sprint`, 4 圖 >2.4MB) |
| **P1** | 雙層 Ground Truth MD 建置（ODG3 U18 + W14 真卷） | 1. 目視核讀 `odg3_pdf_p079~p083.png`（課本 p.89–93），撰寫 `六年級上/課本/02_Oxford_Discover_Grammar_3/Unit_18_Exciting_Expeditions.md`（Layer 1 原文 + Layer 2 AI_SPEC）<br>2. 依 `IMG_4480/4481` 撰寫四層分離 `六年級上/考券/六年級上_考券/考券_六上_Week14_Page29.md`、`Page30.md`，並更新 `00_Overview_歷史考券.md` | **T3** (`Gemini 3.8 Flash Medium`) | 2× 平行 `invoke_subagent` (`flash`) | • 3 份 MD 皆存在且含 Layer 1 原文 / 四層標記與 `AI_SPEC`<br>• `Unit_18` 涵蓋 p.89–92 全部練習題與 p.93 Module 9 Review 關鍵題<br>• W14 Page29/30 完整記錄 Rex 紅筆錯因與分數 (`65.5/70`) | ✅ 已驗收 (`U18`: 22.9KB, W14 P29/30 + Overview) |
| **P2** | 四路平行：新建 `ODG3_U18` & `tea_w14`、升級 `ODG3_U16` & `ODG3_U17` | 嚴格一代理一檔防互撞：<br>• **P2-A**：新建 `data/units/odg3_u18.js`（12 詞彙、4 文法卡、3 段落、10 抓錯、**36 題 KET-4D**：6 聽寫 + 16 選擇 + 14 手寫含 4 時態疑問句與預判 3C 造句、>= 15 `visualBlock`）<br>• **P2-B**：新建 `data/exams/tea_w14.js`（**僅收 Part B + Part C 共 8 題 Grammar 3 原卷重測** + **12–15 題 Part B/C/D 共通文法 Rex 原錯 Mistake Buster** + 真卷解析段落）<br>• **P2-C1**：升級 `data/units/odg3_u16.js`（加 `is_week16: true`，補 6 題 `... + so ...` 結果造句 + 3 題 `was/were` & `curious about` 抓錯，總計 **45 題 / 16 抓錯**）<br>• **P2-C2**：升級 `data/units/odg3_u17.js`（加 `is_week16: true`，補 6 題 W14 同款 `<subj>+<V+prep>+<noun>+<reason>` 手寫造句 + 3 題漏動作動詞/主謂一致抓錯，總計 **40 題 / 11 抓錯**） | **T3** (`Gemini 3.8 Flash Medium`) | 4× 平行 `invoke_subagent` (`flash`) | • `odg3_u18.js` / `odg3_u16.js` / `odg3_u17.js` 全通過 `validateModularUnit` (`0 failures`)<br>• `odg3_u16.js` 通過 `verify_phase_2.js` `validateUnit` (`0 failures`)<br>• `tea_w14.js` 含 8 題 `week: 'W14'` 重測題（0 題 Spelling）+ >= 12 題抓錯<br>• 4 檔皆 0 聽寫洩漏、0 頁碼引用 | ✅ 已驗收 (`U18`:36/12, `tea_w14`:8/14, `U16`:45/16, `U17`:40/11) |
| **P3** | 編譯管線升級與資料層冪等驗收 | 升級 `build_exam_bank.js`（納編 `ODG3_U18`、組裝 `WEEK16_ALL`、實作 `mergeTeaW14IntoReview`、更新 `FULL_BOOK_NAME_BY_UNIT_ID` 與 `bookTitleUpdates.gra3`），重編 `midterm_data.js` & `english_data.js` | **T2** (`Gemini 4 Hydrogen Medium`) | 主視窗 | • `node build_exam_bank.js` 連跑 2 次筆數 100% 一致（冪等）<br>• `verify_phase_1/2/3.js` 與 `verify_phase_14.js --data-only` 全數 `exit code 0`<br>• `WEEK12_ALL` 單字數維持不變、`WEEK16_ALL >= 120` 題 | ✅ 已驗收 (`WEEK16_ALL=121`, `TEA_QUIZ_REVIEW=182/90`, 0 failures) |
| **P4** | 前端四週切換 (`SPRINT_WEEKS` W16–W12)、Spelling 外連卡與防快取 | 1. 更新 `app.js`：`SPRINT_WEEKS` 首位新增 `w16`（含 Spelling Bee 外部連結卡 `https://ddd8836203.github.io/tiger_spelling_bee_6/`）、`w14` 掛 `tea_w14`、`eng_sprint_week_v3`、`week16_all` / `tea_w14` 路由與 `WEEK16_UNIT_IDS` 徽章<br>2. 更新 `style.css`：新增 `.w12-chip-external` 輕量樣式<br>3. 更新 `index.html`：6 處資產版號升版為 `?v=20261213_p14` | **T2** (`Gemini 4 Hydrogen Medium`) | 主視窗 | • `node --check app.js` exit 0<br>• `node verify_phase_14.js` 全數斷言 PASS (`0 failures`)<br>• 全庫 2,000+ 題渲染 0 例外 | ✅ 已驗收 (1887 題渲染 0 錯, 0 failures) |
| **P5** | 產出 2 份 A4 考前重點整理 HTML | 平行產出（沿用 `ODG3_U17_考前重點整理_A4.html` 單頁 A4 風格）：<br>• **P5-A**：`六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_U18_考前重點整理_A4.html`（4 大時態訊號詞與疑問句表 + `want to / need to / have to` 時態與否定變化表 + 高頻陷阱）<br>• **P5-B**：`六年級上/課本/02_Oxford_Discover_Grammar_3/ODG3_W16_U16_U17_U18_考前總檢核表_A4.html`（U16/U17/U18 三單元核心公式總覽 + Rex W14 真卷紅筆 5 大「交卷 10 秒防呆檢查清單」） | **T3** (`Gemini 3.8 Flash Medium`) | 2× 平行 `invoke_subagent` (`flash`) | • 兩份 HTML 皆具 `@page { size: A4 portrait; }`、`.toolbar` 列印按鈕與完整繁中重點<br>• 瀏覽器 A4 檢視皆嚴格單頁（無溢出第二頁） | ✅ 已驗收 (`U18`: 18.2KB, `W16總表`: 20.5KB / PDF 1頁) |
| **P6** | 雙軌獨立驗收（全自動化腳本 + `browser` 實機驗收） | 1. 執行 `verify_phase_1/2/3/14.js`<br>2. 啟動本機靜態伺服器，派 `browser` 子代理於 `1080×680`（10.2" iPad 橫向）實機驗證：<br>  - 首頁預設 W16（4 卡齊平、卡 1 `href` 正確指向 `tiger_spelling_bee_6` 且 `target="_blank"`）<br>  - W16/W14/W13/W12 四週切換與 W14 真卷入口<br>  - `ODG3_U18` 文法/題目與 `visualBlock` 於 `1.30x` 無溢位<br>  - `tea_w14` 零鍵盤抓錯與重測題正常<br>  - W16 本週 A4 出卷 QR 與兩份 A4 重點整理單頁列印版面無溢頁 | **T2** + `browser (flash)` | 主視窗 + `invoke_subagent` (`browser`, `flash`) | • `verify_phase_1/2/3/14.js` 全數 `0 failures`<br>• Console `0` Error、無水平溢位<br>• 關鍵畫面截圖目視通過 | ✅ 已驗收 (`Console=0`, `U18 A4=1122.52px`, `總檢核表=994.88px`) |
| **P7** | 4-Log 同步、暫存清理與歸檔 | 1. 同步更新 `goals_and_roadmap.log`、`web_architecture_and_design.log`、`source_manifest.log`、`memory.log`（日期 `2026-12-13`，新增 `[#GOAL-13]`, `[#SPEC-8]`, `[#MAN-8]`, `[#MEM-30]`，並對齊目前 `main` 分支最新狀態）<br>2. 清理 `./temp/` 暫存檔<br>3. 更新本 `PLAN` 為 `✅ 已結案歸檔`<br>4. 回報 `git status` 與變更摘要（**不自動 push**） | **T3** | 主視窗 | • `verify_phase_1/2/3/14.js` 全數 `0 failures`<br>• `./temp/` 無殘留<br>• 跨專案目錄 0 異動 | ✅ 已驗收 (4-Log 同步完成, `./temp/` 無殘留) |

---

## 4. 高風險與對策表

| 風險編號 | 潛在風險情境 | 嚴重度 | 預防與應對策略 |
| :---: | :--- | :---: | :--- |
| **R1** | **外部連結卡在 `SPRINT_WEEKS` 渲染或點擊事件中誤觸 `data-open-w12-unit` 或造成 `getQuizzesForUnit(undefined)` 例外** | 高 | `sprintUnitCardsHtml` 優先分支處理 `su.externalUrl`：直接輸出 `<a class="w12-chip w12-chip-external" href="..." target="_blank" rel="noopener noreferrer">`，完全不掛 `data-open-w12-unit`、不查詢內部題庫，並於 `verify_phase_14.js` 與瀏覽器實機雙重檢查。 |
| **R2** | **升級 `odg3_u16.js` / `odg3_u17.js` 增補 W16 實戰題時，意外破壞 W12/W13/W14 既有驗證斷言（如 `verify_phase_2.js` 或 `verify_phase_13.js` 舊題數檢核）** | 高 | 僅採「只增不刪」策略保留原本單字與題目，並於 P0 建置 `verify_phase_14.js` 時對比 `verify_phase_1/2/3.js` 的精確斷言；P3 編譯後立即執行 `verify_phase_1/2/3.js` + `verify_phase_14.js` 確認全部綠燈。 |
| **R3** | **W14 真卷 `tea_w14.js` 重複執行 `build_exam_bank.js` 時造成 `TEA_QUIZ_REVIEW` 題目倍增** | 高 | 比照 `mergeTeaW12IntoReview` 實作冪等 `mergeTeaW14IntoReview`（先依 `week !== 'W14'` 與 `section_title` 剔除舊紀錄再寫入），P3 強制連跑兩次 `node build_exam_bank.js` 比對筆數完全相同。 |
| **R4** | **舊裝置 `localStorage` 仍鎖定 `eng_sprint_week_v2 = 'w14'`，導致小朋友打開網頁沒看到 W16** | 中 | 將 `GLOBAL_KEYS.sprintWeek` 升版為 `'eng_sprint_week_v3'` 並預設 `'w16'`，上線後所有裝置首開即見 W16，且仍可自由點選切回 W14/W13/W12。 |
| **R5** | **macOS 缺少 Python `fitz`/`PIL` 套件，導致無法抽取 ODG3 p.92–93 PNG** | 中 | 改用 macOS 內建 `/usr/bin/swift` 呼叫系統原生 `PDFKit` + `AppKit` 抽圖，並以內建 `/usr/bin/sips` 轉換 HEIC→JPG，零外部安裝依賴、不污染環境。 |
| **R6** | **兩份 A4 考前重點整理 HTML 內容塞太滿導致列印溢出成 2 頁** | 中 | 嚴格控制 `font-size`、`gap` 與 `@page` 邊距，並於 P6 以 `browser` 子代理在 A4 比例（`794×1123`）檢查 `.page` 實際高度 `scrollHeight <= 1123px` 確認單頁不溢頁。 |
| **R7** | **目前工作區 `main` 尚有 `M AGENTS.md` 與兩份未追蹤的舊 `ODG3_U16/U17_考前重點整理_A4.html`** | 低 | P0 切分支前先向使用者確認或保留現狀不誤刪（兩份舊 A4 HTML 留存於原路徑，僅於新分支上追加 W16 異動；`AGENTS.md` 維持不動）。 |

# 執行計畫書：Week 18 (12/30 三, *EL-3C) 衝刺膠囊、Write Right 3 Unit 8 建置與 Grammar 3 U16–17 W16 真卷狙擊強化 (`PLAN_W18_Sprint`)

- **建立日期**：2026-12-27
- **狀態**：✅ 程式與資料層已驗收（實機瀏覽器待補測）
- **還原基準 Tag**：`pre-w18-sprint`（於 `main` 就地施工，保留既有未提交之 Phase 15 `tea_w16` 檔案）
- **適用對象**：國小六年級上學期（Rex，*EL-3C）｜Zero-Build Vanilla SPA (`index.html`, `style.css`, `app.js`, `english_data.js`, `midterm_data.js`)

---

## 1. TL;DR 決策摘要、目標範圍與 Non-Goals

### 1.1 Week 18 (12/30 三，*EL-3C) 考試範圍與已拍板決議
1. **首頁新增 `🚨 W18 (12/30)` 週次膠囊（預設首位，保留 W16 / W14 / W13 / W12 五週自由切換）**：
   - `GLOBAL_KEYS.sprintWeek` 升版為 `'eng_sprint_week_v4'`（預設 `'w18'`）。
   - `SPRINT_WEEKS` 首位新增 `w18`，原 `w16` 降為 `✅ W16 (12/16)`。
   - W18 卡片區 4 欄排版：
     1. **外部超連結卡**：`Reading with Writing 6 (Units 9–12 : Spelling)` → 外連 `https://ddd8836203.github.io/tiger_spelling_bee_6/`（`target="_blank" rel="noopener noreferrer"`）。
     2. **`Oxford Discover Grammar 3 — Unit 16`**：沿用既有 45 題 / 12 單字，追加 5 題 W16 真卷狙擊強化題 + 3 題抓錯（共 50 題 / 19 抓錯）。
     3. **`Oxford Discover Grammar 3 — Unit 17`**：沿用既有 40 題 / 12 單字，追加 5 題 W16 真卷狙擊強化題 + 3 題抓錯（共 45 題 / 14 抓錯）。
     4. **`Write Right 3 — Unit 8` (*How to Make Spaghetti*, p.62–69)**：PDF 抽圖 → 雙層 Ground Truth MD → 完整 KET-4D 模組（36 題 / 14 單字 / 4 文法卡 / 3 段落 / 12 抓錯）。
   - 考前重點速查（`studySheets`）直掛既有 3 份 A4 HTML：`WR3_U7_U8_背誦與考前重點_A4正反兩面.html`、`ODG3_U17_考前重點整理_A4.html`、`ODG3_U16_考前重點整理_A4.html`。
   - 回顧入口直連 `tea_w16`（`📄 回顧 W16 真卷 U16/U17 弱點 (42/68)`）。

### 1.2 Non-Goals（明確不做）
- ❌ 不在站內重複建置 Reading with Writing 6 (Units 9–12) Spelling 單字庫（改以外連卡直達 Tiger Spelling Bee 6）。
- ❌ 不另建新的 A4 考前重點整理 HTML（沿用既有 U16、U17 與 WR3 U7/U8 雙面單）。
- ❌ 不修改既有 `verify_phase_1.js` ~ `verify_phase_15.js`（另建 `verify_phase_16.js` 驗證 W18 與全站不變量）。
- ❌ 不還原或暫存工作區內既有的 Phase 15 (`tea_w16`) 未提交異動。
- ❌ 未經使用者明確確認，絕不自動執行 `git push`。

---

## 2. 技術規格與不可違反邊界條件

- **資料隔離鐵律**：
  - `WR3_U08` (`data/units/wr3_u08.js`)：`id: 'WR3_U08'`, `unit_id: 'wr3_8'`, `book_id: 'wr3'`, `is_week12/13/14/16: false`, `is_week18: true`。
  - `ODG3_U16` (`data/units/odg3_u16.js`)：`is_week18: true`，只增不刪，**`vocab` 嚴格維持 12 筆**（保護 `WEEK12_ALL` 71 單字不變量）。
  - `ODG3_U17` (`data/units/odg3_u17.js`)：`is_week18: true`，只增不刪，**`vocab` 嚴格維持 12 筆**。
- **聚合大考 `WEEK18_ALL`**：聚合 `is_week18 === true` 三單元（`ODG3_U16` + `ODG3_U17` + `WR3_U08` ≥ 131 題），同時寫入 `midterm_data.js` 與 `english_data.js` metadata (`version: '2.8.0-week18-4d'`)。
- **4D 品質與零洩漏**：聽寫題雙層零洩漏、題幹零頁碼引用（`p.62`/`page 67`）、選擇題 4 選項與 `distractorAnalysis >= 12` 字、非選擇題 `commonTraps >= 2` 與 `self_check >= 3`、`visualBlock` 形狀全合法。
- **防快取版號**：`index.html` 內 `english_data.js`、`midterm_data.js`、`app.js` 升版至 `?v=20261227_w18`。

---

## 3. Phase 執行總表（P0 ~ P6）

| Phase 編號 | 名稱 | 單一職責與產出檔案 | 主責能力級別／建議模型 | 執行通道 | 硬性驗收斷言 (Exact Assertions) | 狀態 |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **P0** | 計畫書、標籤、PDF 抽圖與驗證器 | 建 `pre-w18-sprint` tag、寫 `./plans/PLAN_W18_Sprint.md`、用 Swift+PDFKit 抽 `wr3_u5_pdf_p25..p32.png` 並目視確認頁碼、建 `verify_phase_16.js` | **T2** | 主視窗 | • tag 存在<br>• 8 張 PNG 存在且 >100KB<br>• `node -c verify_phase_16.js` exit 0 | ✅ 已驗收 (p25=p.62~p32=p.69 全 8 頁 >1.8MB) |
| **P1** | WR3 Unit 8 雙層 MD | 依抽圖撰寫 `六年級上/課本/04_Write_Right_3/Unit_08_How_to_Make_Spaghetti.md`（Layer 1 原文 + Layer 2 `AI_SPEC`） | **T2** | 主視窗 | • 檔案存在、長度 ≥ 5,000 字<br>• 含 `第一層` 與 `AI_SPEC` | ✅ 已驗收 |
| **P2** | 三路平行單元建置與強化 | 嚴格一代理一檔：<br>• `data/units/wr3_u08.js` (36Q/14V/4G/3P/12MB)<br>• `data/units/odg3_u16.js` (+5Q/+3MB → 50Q/19MB)<br>• `data/units/odg3_u17.js` (+5Q/+3MB → 45Q/14MB) | **T3** (`flash`) | 3× 平行 `invoke_subagent` | • 3 檔皆通過 `validateModularUnit` (0 failures)<br>• `odg3_u16` 通過 `validateUnit` (0 failures)<br>• U16/U17 `vocab` 嚴格 12 筆 | ✅ 已驗收 (`WR3_U08`:36/12, `U16`:50/19, `U17`:45/14, 全 0 failures) |
| **P3** | 編譯管線升級與冪等驗收 | 更新 `build_exam_bank.js`（`WEEK18_EXTRA_SPECS`, `buildCompositeWeek18`, `is_week18` 傳播）並連跑 2 次編譯 | **T2** | 主視窗 | • 連跑 2 次筆數 100% 一致<br>• `verify_phase_1/2/3/15.js` + `verify_phase_16.js --data-only` exit 0 | ✅ 已驗收 (`WEEK18_ALL=131`, 連跑 2 次一致, 全 0 failures) |
| **P4** | 前端 W18 膠囊與防快取 | 更新 `app.js`（`w18` 膠囊首位、`eng_sprint_week_v4`、`week18_all` 路由、`studySheets`、`w16` 降標、`buildPrintPaperContext`）與 `index.html` (`?v=20261227_w18`) | **T2** | 主視窗 | • `node --check app.js` exit 0<br>• `verify_phase_1/2/3/15/16.js` 全過 | ✅ 已驗收 (1,933 題渲染 0 錯, 0 failures) |
| **P5** | 雙解析度瀏覽器實機驗收 | `1080×680` (iPad 橫向) 與 `390×844` (手機) 驗收 5 膠囊、外連卡、WR3 U8、重點速查 Modal、A4 出卷 QR 與 Console 0 錯 | `browser` (`flash`) | `invoke_subagent` | • Console 0 Error<br>• 雙解析度無水平溢位<br>• 互動與切換正常 | ⏸️ 受阻 (`DevToolsActivePort` `EPERM`) |
| **P6** | 4-Log 同步與結案歸檔 | 同步更新 4 份 `.log`、清理 `./temp/`、標記本計畫結案、最終驗證與回報（不自動 push） | **T2** | 主視窗 | • `verify_phase_1/2/3/15/16.js` exit 0<br>• `./temp/` 無殘留 | ✅ 已驗收 (4-Log 已同步, `./temp/` 無殘留) |

---

## 4. 高風險與對策表

| 風險編號 | 潛在風險 | 嚴重度 | 預防與應對 |
| :---: | :--- | :---: | :--- |
| **R1** | `Write right 3_05_08.pdf` 頁碼偏移導致抽錯頁 | 中 | 抽圖後立即以 `read_file` 目視核對 p25/p32 頁碼，偏移即重抽。 |
| **R2** | 升級 `odg3_u16/17` 時誤改 `vocab` 破壞 `WEEK12_ALL === 71` 不變量 | 高 | 僅採只增不刪、`vocab` 嚴禁觸碰，並由 `verify_phase_16.js` 守門。 |
| **R3** | 5 顆週次膠囊在手機 `390×844` 水平溢位 | 中 | 實機瀏覽器於 `390×844` 檢查 `.sprint-week-tabs` 換行與 `scrollWidth <= innerWidth`。 |
| **R4** | 工作區既有未提交之 Phase 15 `tea_w16` 檔案遭誤覆蓋 | 高 | 嚴禁 `git checkout`/`git reset`/`git stash`，所有修改採最小差異原地編輯。 |

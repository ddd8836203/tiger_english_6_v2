# PLAN: Week 16 真卷數位化與 1:1 原卷重寫列印整合 (PLAN_W16_RealExam_Digitization)

- **狀態**：✅ 已結案歸檔（P0 ~ P6 全數驗收通過）
- **建立日期**：2026-12-20
- **目標考券**：岱崙美語 Tiger English Academy 3C Quiz — Week 16（Page 33 `IMG_4508.HEIC` & Page 34 `IMG_4509.HEIC`，實考得分 `42 / 68` = `61%`）

---

## 1. TL;DR 決策摘要、目標範圍與 Non-Goals

- **核心目標**：
  1. 將 Rex 的 Week 16 實拍考卷兩頁轉正存檔至 `preview_jpg/IMG_4508.jpg` 與 `IMG_4509.jpg`，並完成手寫放大核對。
  2. 產出符合四層筆跡嚴格分離規範的 `考券_六上_Week16_Page33.md`、`考券_六上_Week16_Page34.md`，並更新 `00_Overview_歷史考券.md`。
  3. 新建 `data/exams/tea_w16.js`，完整收錄 **29 題 1:1 原卷題目**（Part A 單字聽寫 16 題 + Part B Grammar 3 U16 造句 4 題 + Part C Grammar 3 U17 動態介系詞造句 4 題 + Part D Grammar 3 U18 時態與 `want/need/have to` 造句 5 題）、**16 關紅筆實戰抓錯 (`MB_TEA_W16_*`)** 與 **2 篇滿分示範解答／失分診斷精讀**。
  4. 接入 `build_exam_bank.js` 冪等合併至 `TEA_QUIZ_REVIEW`（不影響既有 W2~W14 與 `WEEK12/13/14/16_ALL`）。
  5. 串接前端 `app.js` / `style.css` / `index.html`：新增 `tea_w16` 單元卡、更新 `SPRINT_WEEKS` (`w16`) 連結至 `tea_w16`，並修復單一真卷 `🖨️ 印卷` 流程，讓 `tea_w16`（及所有 `tea_w*` 單週真卷）**1:1 完整印出該卷全部題目**，含 Part 分段標題、Instructions、Formula、Word Bank 與每題 2 行手寫橫線，右上角 QR Code 掃描直開對答與聽寫。
- **Non-Goals（明確不做）**：
  - 不還原／不覆蓋工作區既有的 `board_sort_core.js` 未提交修改。
  - 不修改既有 `WEEK12_ALL` / `WEEK13_ALL` / `WEEK14_ALL` / `WEEK16_ALL` 單元題庫內容。
  - 不執行 `git push`。

---

## 2. 技術規格與不可違反邊界條件

1. **保留既有未提交變更**：在現有 `app.js`、`index.html`、`style.css`、`verify_phase_14.js`（含 `board_sort_core.js`）上累加修改。
2. **禁止書名縮寫**：`BOOK_META`、`tea_midterm`、`SPRINT_WEEKS` 內嚴禁出現 `OD3`、`ODG3`、`WR3`、`RWW6` 等縮寫，須用全名（通過 `verify_phase_10.js`）。
3. **聽寫零洩漏鐵律**：`TEA_W16_A_01..16` 的 `question`、`masked_example`、`target_chi`、`target_pos`、`masked_example_chi` 嚴禁外露 `answer`。
4. **抓錯索引一致性**：每筆 `MB_TEA_W16_*` 必須符合 `tokens.join(' ') === sentence`、`tokens[wrong_index] === wrong_word`、`error_token_index === wrong_index`、`week === 'W16'`。
5. **沙盒清理**：暫存裁切圖僅存放於 `./temp/`，結案前徹底刪除。
6. **快取版本同步**：同步更新 `index.html` 與 `verify_phase_14.js` 資源查詢版號 `?v=20261220_2`（維持 `board_sort_core.js?v=20261220_1` 與其餘未改核心檔）。

---

## 3. Phase 執行總表

| Phase | 名稱 | 單一職責與產出檔案 | 主責級別 | 執行通道 | 硬性驗收斷言 | 狀態 |
|:---:|:---|:---|:---:|:---:|:---|:---:|
| P0 | 建置計畫書 | `./plans/PLAN_W16_RealExam_Digitization.md` | T2 | 主視窗 | 檔案存在且結構完整 | ✅ 已驗收 |
| P1 | HEIC 轉正與放大辨識 | `preview_jpg/IMG_4508.jpg`, `IMG_4509.jpg`, `./temp/crop_*.jpg` | T2 | 主視窗 | 兩張 JPG 為正向直立 (`width < height`)，完成 Part B/C/D 逐字核對 | ✅ 已驗收 |
| P2 | 四層分離 MD 與總綱更新 | `考券_六上_Week16_Page33.md`, `Page34.md`, `00_Overview_歷史考券.md` | T2 | 主視窗 | 4-Layer YAML、分數 `10/16+10/16+6/16+16/20=42/68` 精確一致 | ✅ 已驗收 |
| P3 | `tea_w16.js` 資料建置 | `data/exams/tea_w16.js` | T2 | 主視窗 | 29 題 (16+4+4+5)、0 洩漏、13 題全有 `visualBlock`、16 筆抓錯索引 100% 合法 | ✅ 已驗收 |
| P4 | 彙編腳本整合 | `build_exam_bank.js`, `midterm_data.js`, `english_data.js` | T2 | 主視窗 | `node build_exam_bank.js` 成功，`TEA_QUIZ_REVIEW` 211 題 / 106 抓錯 | ✅ 已驗收 |
| P5 | 前端串接與 1:1 列印修復 | `app.js`, `style.css`, `index.html`, `verify_phase_14.js` | T2 | 主視窗 | 語法 0 錯、無縮寫、`tea_w16` 印卷輸出 29 題含 3 Part 標題/Word Bank/2 行寫作線 | ✅ 已驗收 |
| P6 | 雙軌驗證與 4-Log 收尾 | `verify_phase_15.js`, 全套回歸測試, Browser E2E, 4-Log 更新 | T2 | 主視窗 + Browser | `verify_phase_1/2/3/14/15.js` 全 PASS、Console 0 Error、刪除 `./temp/` | ✅ 已驗收 |

---

## 4. 高風險與對策表

| 風險 | 影響 | 對策 |
|:---|:---|:---|
| 手寫潦草／紅筆重疊誤讀 | Layer 2/3 轉錄失真 | 透過 Python/Pillow 產生高解析放大裁切圖逐題目視核對 |
| `verify_phase_10/12/13/14.js` 既有斷言衝突 | 回歸測試失敗 | 保持書名全名、同步 `verify_phase_14.js` 版號，僅新增 `TEA_W16_*` 不動舊週次 |
| 29 題 QR Code 容量溢位 | 無法產生真實 QR SVG | 透過 `PrintQRCore v1.1.0` 壓縮並於 E2E 瀏覽器實測 QR 渲染 |
| 單頁列印跨頁斷裂或 Word Bank 重複 | 印出來難寫 | `groupHandByPart` 每 Part 僅印一次說明／公式／Word Bank，並加 `break-inside: avoid` |

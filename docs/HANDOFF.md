# 專案交接（letter-shards）

## 目標與使用情境
- **產品定位**：「書信斷片」（Letter Shards），沿用 `world-words` 極簡紙卡母版，以素雅信箋紙紋與明體呈現 **1,016 則**真實可考、公有領域之中外史料私人書信與古典尺牘摘句（涵蓋 432 位寄件人；古籍與 1955 年以前逝世人物）。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部 4 位數等寬編號（`0001 / 1016`）＋年份＋主題標籤＋書籤按鈕；紙卡內明體摘句＋強制標示寄件人／收件人／年份／出處＋簡潔史料脈絡；底部單手三鍵：「抽下一封」（整副洗牌不重複＋可開關展信音效）、「Google 深挖 ↗」（搜尋原信全文與生平背景）、「分享這一句」（URL `#id` 鎖定該信）。

## 使用者已確認的偏好、專案例外及原因
- 首版由總控全權授權；本次 `v002 · Beta` 升級由使用者明確授權擴充至至少 1,000 則、直接自主驗收、提交、推送與發布收尾。
- 標記為 `v002 · Beta`（`version.js` 嚴格保持 `const RELEASE = 'v002';`，頁首與版本區視覺呈現 `v002 · Beta`）。
- 語系分工例外：1,016 則書信摘句與出處註記以 `zh-TW` 與 `en` 整理撰寫，其餘 16 語系完整翻譯操作按鈕、書籤管理、偏好設定、使用說明、分享／安裝與意見箱外殼，摘句區回退英文（已於 `？` 內誠實標註）。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：信箋紙卡主畫面、純 CSS 橫直紙紋與封蠟暗紅 `#6e3230` Design Tokens、明體字型堆疊、洗牌／書籤／雙語／展信音效／快捷鍵與錯誤逃生條。
- `letters.js`：1,016 則真實可考之公有領域書信與尺牘（1.44 MB；完整保留 `v001` 前 108 筆原 ID 與順序＋新增 908 筆 9 大史料批次；分布：`literature: 216, kinship: 176, thought: 175, history: 139, art: 88, nature: 80, science: 79, music: 63`；432 位寄件人）。
- `locales.js`：18 語系完整介面字典與 `matchLanguage` / `detectLanguage`（`{count}` 動態代入 `1016`）。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：雙快取隔離（`browser` / `manual`）、GoatCounter（`/letter-shards/`）與歷史版本按需載入架構。
- `localStorage`：單一鍵 `letter-shards:state:v1`（`schemaVersion: 1`），儲存 `{ schemaVersion, lang, sound, bilingual, deck, cursor, bookmarks }`，全包 `try/catch`。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生（1.58 MB），內嵌 CSS、JS、`letters.js` 與 MIT `LICENSE`，保留 `#feedback` 與 `#otherApps` 官方連結白名單，零外部執行期 CDN。
- `tools/history.mjs` 限制 `localStorage.(getItem|setItem|removeItem)(` 直接呼叫並注入 CSP 沙盒。
- 授權與權利細節見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 開工查核（2026-12-25）：已讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit\AGENTS.md`、`webapp-kit\START.md`、`webapp-kit\docs\TASTE.md`。
- 適用項目已全數於首版納入（R034、R042 純文字 `by TaiOne` + 其他應用程式連結、統一意見許願箱連結、18 語系、`viewport-fit=cover` + `--top-gap`、零外部 CDN、穩定性底線）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 公開目錄投遞箱：已透過 `publish-app.mjs letter-shards --publish --auto-queue` 投遞完成（佇列 `#39`，`status: pending`）。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs letter-shards
node ../webapp-kit/tools/stability-smoke.mjs letter-shards
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 預期儲存庫：`peterkuo/letter-shards`（公開、`main` 根目錄 GitHub Pages）
- 預期正式網址：`https://peterkuo.github.io/letter-shards/`
- 發布狀態：**已發布**（`peterkuo/letter-shards` `main` / Pages `status: built`，`https_enforced: true`）。

## 如何查核線上版本與本機待發布內容
- 發布後執行 `node tools/smoke.mjs --url https://peterkuo.github.io/letter-shards/` 驗證 `index.html`、`version.js`（`v002`）與 `offline.html` 皆回傳 HTTP 200。

## 統計、搜尋驗證及索引狀態
- 正式站僅於 `https://peterkuo.github.io/letter-shards/` 線上瀏覽時送出一次 GoatCounter 匿名計數，排除 `#id`、查詢參數、本機預覽與離線單檔。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-25，`v002 · Beta`）：
  - `node --test tools/verify.mjs`：**16/16 PASS**（驗證 ≥ 1,000 則上限，實際 **1,016 則**；唯一 ID／正規化中英摘句 0 重複、假名言黑名單擴充、禁止 `</script`、18 語系完整度、離線單檔一致性、SW 預快取、`preview.mjs` 放行清單、GoatCounter 隱私隔離、歷史封存、無孤兒互動控件）。
  - 跨批次史料稽核：保留 `v001` 原 108 筆 ID 與順序 `108/108`、0 簡體字混入、0 禁用 1955 年後逝世作者、432 位寄件人（另替換 3 筆跨批重複：鄭板橋第五書、嚴復 1915 致熊純如書其二十四、梁啟超 1927 趣味主義致孩子們書，並校正 `範縣`→`范縣`）。
  - `node ../webapp-kit/tools/stability-lint.mjs letter-shards --strict`：**PASS（0 error, 0 warn）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs letter-shards`：**PASS（5/5 gates）**。
  - 無頭 Edge CDP 深度驗收：`desktop`（`1280×800`）、`mobile`（`390×844`）、`landscape`（`844×390`）× `zh-TW`/`en`/`de`/`ar`（RTL）共 12 組全過，4 位數等寬編號 `0001 / 1016`～`1016 / 1016` 零換行零裁切且 **0.00px 寬度抖動**；舊版 `108` 則 `localStorage` 牌組自動升級並寫回 `1,016` 則且保留既有書籤；`1,016` 則洗牌費時約 `0.4ms`；`#id` 直達與 `file://offline.html` 皆正常零錯誤。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面預填名稱、實體展信音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 摘句與出處目前提供 `zh-TW` 與 `en`（其他 16 語系外殼完整，摘句區優雅回退英文）。
- 轉正式版（移除 `Beta` 標記）前，須依規範通過 5 角色黑盒假人驗貨（Persona QA）。

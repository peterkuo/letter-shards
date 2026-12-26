# `letter-shards` 專案規範

- 顯示名稱：繁體中文「書信斷片」、英文「Letter Shards」。
- 定位：【沿用 `world-words` 極簡紙卡母版，素雅信箋紙紋＋明體】收錄 **1,016 則**真實可考、公有領域之中外史料私人書信與古典尺牘摘句（`zh-TW` / `en` 雙語摘句與出處註記，外殼與說明支援 18 語系；作者皆為古籍或 1955 年以前逝世之公有領域人物）。
- 現行版本：`v003 · Beta`（`version.js` 嚴格保持 `const RELEASE = 'v003';`，畫面版號旁低調顯示 `· Beta`；原 `v001` 前 108 筆 ID 與順序永久保留不打亂）。
- **嚴禁假名言原則**：每張信箋強制標示寄件人、收件人、年份與出處，排除網傳杜撰名言（並於 `tools/verify.mjs` 內建常見誤植金句黑名單檢查），提供「Google 深挖 ↗」直查原信全文與生平背景。
- 嚴守 `../webapp-kit/docs/TASTE.md`：素雅手作信箋紙紋（純 CSS 漸層零圖片）、明體／Mincho 閱讀排版、封蠟暗紅 `#6e3230` 點綴、零廉價雞湯與說教、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、書籤、語言、展信音效、雙語顯示偏好）僅存本機 `localStorage`（鍵名 `letter-shards:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `#feedback` 與 `#otherApps` 官方連結白名單，Google 搜尋連結由 `app.js` 動態透過 `setAttribute('href', ...)` 設定，離線靜態頁零外部資源請求。
- 發布流程：建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`；透過 `../webapp-kit/tools/publish-app.mjs letter-shards --publish --auto-queue` 發布並投遞公開目錄佇列。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。

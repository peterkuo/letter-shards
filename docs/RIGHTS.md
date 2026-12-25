# letter-shards 素材與授權

起始架構、通用翻譯鍵與工具範本來自本機 `webapp-kit`（MIT License），並參考同層 `world-words` 極簡紙卡母版。`TaiOne` 僅作純文字個人筆名，商標已依共用紀錄查核完畢。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| 應用程式碼、信箋紙紋與介面樣式 | TaiOne · MIT License | 保留著作權與 MIT 聲明 | `LICENSE`（2026-12-25） |
| 1,016 則書信與尺牘摘句、翻譯與背景註記（`letters.js`） | 收錄之作者皆為古籍或 1955 年以前逝世之公有領域人物（Public Domain）；繁中／英文整理與註記由 TaiOne 撰寫（MIT License） | 保留著作權與原信出處標註 | `letters.js`、`LICENSE`（2026-12-25） |
| 應用程式圖示（`icons/app-180.png`、`192`、`512`） | 由 `tools/icons.mjs` 純程式生成 | 隨專案 MIT 授權 | `tools/icons.mjs`（2026-12-25） |
| 展信音效 | 執行時以 Web Audio API 即時合成低頻雙段濾波紙張噪音，無外部音檔 | 隨專案 MIT 授權 | `app.js`（2026-12-25） |
| 字型 | 僅呼叫作業系統內建明體／Mincho 與系統字型堆疊，零外部字型下載 | 無第三方散布 | `style.css`（2026-12-25） |

## 歷史版本

每次封存核對原版 `LICENSE`、第三方素材與再散布條件，保留原始署名及完整授權，注入嚴格 CSP 並隔離本機儲存鍵。歷史檔不載入統計。

## 瀏覽統計（2026-12-25）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線頁面瀏覽（固定路徑 `/letter-shards/`），未散布第三方統計程式，排除網址參數、`#id` 片段、本機預覽與離線單檔。

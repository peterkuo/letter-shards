# 書信斷片（Letter Shards）

素雅信箋紙紋與明體排版的極簡靜態閱讀紙卡，收錄 **1,016 則**真實可考、公有領域的中外史料私人書信與古典尺牘摘句。無帳號、零上傳、零外部 CDN，可完全離線使用。

- 目前版本：`v003 · Beta`
- 線上網址：<https://peterkuo.github.io/letter-shards/>
- 授權：[MIT License](LICENSE) · `by TaiOne`

## 特色

- **史料優先、嚴禁假名言**：收錄蘇軾、王維、白居易、司馬遷、諸葛亮、鄭板橋、林覺民、魯迅、夏目漱石、芥川龍之介、里爾克、梵谷、達文西、米開朗基羅、伽利略、居禮夫人、莫札特、貝多芬、蕭邦、布拉姆斯、塞內卡、小普林尼、卡夫卡、契訶夫、吳爾芙、愛因斯坦等真實書信與尺牘，並剔除網傳杜撰名言。
- **完整出處與深挖**：每封信箋強制標示寄件人、收件人、年份與出處，點「Google 深挖 ↗」搜尋原信全文與生平背景。
- **沿用 `world-words` 極簡母版**：整副洗牌不重複、URL `#id` 單信分享、本機書籤收藏（含復原提示）、可開關柔和展信音效、繁中／英文雙語切換，外殼支援 18 種語系與 RTL（阿拉伯文）。
- **離線可帶走**：支援加入主畫面（雙快取手動／自動隔離更新），亦可一鍵或 `Ctrl+S` / `⌘S` 下載單檔 `offline.html`。

## 本機開發與驗收

```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs letter-shards
node ../webapp-kit/tools/stability-smoke.mjs letter-shards
```

## 相關文件

- [專案規範](AGENTS.md)
- [專案交接](docs/HANDOFF.md)
- [專案知識](docs/KNOWLEDGE.md)
- [素材與授權](docs/RIGHTS.md)

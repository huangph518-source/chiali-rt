# 佳里奇美醫院胸腔內科 呼吸治療組

[GitHub Pages 設計預覽](https://huangph518-source.github.io/chiali-rt/) 供版面與流程確認。就醫與服務公告請以[奇美醫療體系](https://www.chimei.org.tw/)為準。GitHub Pages 使用 main 分支的 docs 目錄，包含預覽文字及 noindex 設定。

## 內容維護

| 檔案 | 用途 |
| --- | --- |
| src/department.mjs | 公告、部門、服務與團隊介紹 |
| src/academic.mjs | 教學、研究、品質與優良事蹟 |
| src/education.mjs | 衛教、國台語影片與實習資訊 |
| src/summaries.mjs | 首頁與各內頁的網頁摘要及站內搜尋摘要，請與文章同步修訂 |
| src/layout.mjs | 共用頁首頁尾、選單、首頁輪播、內頁與搜尋索引 |
| src/icons.mjs | 快速連結圖示 |
| docs/assets/style.css 與 site.js | 響應式版面、列印、選單、輪播與站內搜尋 |
| docs/assets/internship.pdf | 一頁式空白實習學習單，供個人練習，正式表單請洽臨床教師 |
| docs/assets/ | 院徽、分頁圖示、WebP 示意圖與網站資源 |

維護端使用 Node.js 22 或以上版本。網站本身可直接放在靜態主機或一般網站子目錄，不需要安裝套件、資料庫或後端服務。

1. 編輯上述來源檔。新增頁面時，將唯一的英文 id 放入 layout.mjs 的 groups，並加入合適的入口，在 summaries.mjs 補上對應的完整短句。改動頁名時，請在 site.js 的 aliases 保留必要的舊稱。公告請附日期和院方來源。
2. 執行 `node build.mjs` 產生預覽檔，再執行 `node src/check.mjs`。需要連線檢查站外網站時，加上 `--external`。
3. 預覽請開啟 `docs/index.html`，更新 GitHub Pages 時一併提交 src 與 docs。直接變更 docs 內 HTML 或搜尋索引會在下次產生頁面時被覆寫。
4. 院方上架使用 `node build.mjs --hospital` 及 `node src/check.mjs dist`。將 dist 內全部內容上傳至同一個目錄，首頁為 index.html。院方版移除設計預覽提示及 noindex。

請使用乾淨的發行目錄，撤下舊頁時同步檢查舊檔與外部引用。以 UTF-8 提供 HTML、CSS、JavaScript，伺服器應支援 PNG、WebP、SVG 及 PDF。搜尋在使用者瀏覽器內完成，站外網站按下連結才會開啟。本站不提供病歷、掛號資料收集、登入或管理後台。

學習單與課程資料以個人練習為目的。實習評分範例限民國 114 年 9 月梯次，請勿直接視為現行規定。ChatGPT Sites 為獨立部署，更新 GitHub 後需另同步預覽目錄內容到 Sites。

## 圖像與資料

院徽與分頁圖示沿用[佳里奇美醫院胸腔內科](https://sub.chimei.org.tw/37370/)公開網站的識別素材，權利歸原單位。肺部、吸入器、聽診器與書本、呼吸器皆為 AI 生成示意圖，無病人影像，亦不作設備操作示範。醫師介紹連至[胸腔內科醫療陣容](https://sub.chimei.org.tw/37370/index.php/members)，國語及台語影片連至[台灣胸腔暨重症加護醫學會](https://www.tspccm.org.tw/km/2540)。其他衛教來源列於各文章中。

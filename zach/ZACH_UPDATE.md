# Zach Choi 版｜每週更新步驟

網址：https://make1228.github.io/weekly-meal-planner/zach/
這份是原本「好好吃飯」的複製版，食譜全部來自 Zach Choi（@zachchoi）的 Instagram。原本網站（儲存庫根目錄）完全不動。

資料都在 `zach/data/zach-data.js`（`export const ZACH_DATA = {...}` 內是 JSON）。

## 每週檢查流程

1. 在已登入 Instagram 的 Chrome 打開 `https://www.instagram.com/zachchoi/`。
   個人頁格狀圖的 `img` 替代文字（alt）就是完整貼文說明，不必逐篇打開。用頁面 DOM 讀取前 24 篇左右的連結代碼（`/reel/<代碼>/` 或 `/p/<代碼>/`）與 alt。
   不要呼叫 Instagram 內部 API。
2. 跳過已處理的貼文：代碼已在 `recipes[].code` 或 `skipped[].code` 裡的都不用看。
3. 判斷新貼文是否收錄：
   - 收錄：說明文字有食材「名稱和份量」（例如 `1 1/2 lbs chicken`、`230 g onion`）。
   - 不收錄：沒有食譜（例如只寫 would you eat this?）→ 不用記錄。
   - 不收錄：只列食材名稱、沒有份量 → 加到 `skipped`，寫 `{code,title,reason:"只列食材名稱，沒有份量"}`。
4. 每道新食譜在 `recipes` 陣列「最前面」加一筆，欄位：
   - `id`：`zc-` 加英文短名（小寫、連字號，不可重複）
   - `code`：貼文代碼；`title`：繁體中文菜名；`titleEn`：原英文菜名
   - `cuisine`：美式／義式／西式／亞洲；`protein`：雞肉／牛肉／豬肉／海鮮／蛋豆／乳酪／蔬食／甜點（甜點不排入正餐）
   - `minutes`：備料＋烹調分鐘數（不含醃製、冷藏、冷凍、泡水，那些寫進 `tag`，例如「需醃 4 小時」）
   - `servings`：原食譜人數（範圍取中間值；以顆、個計的估算成人份）
   - `starch`：`pasta`（義大利麵，items 要有 `pasta`）、`rice`（配白飯，items 要有 `rice`）、其他都是 `low`
   - `equipment`：家中設備用語，例如「IH 爐」「氣炸鍋」「蒸烤爐」「IH 爐＋蒸烤爐」「微波爐」
   - `tag`：時間提醒，沒有就空字串
   - `info`：例如「備料 15 分｜烹調 20 分｜4 人」
   - `ingredientGroups`：`[{name:"醬汁",items:["鮮奶油 1 cup（240 ml）", ...]}]`，繁體中文、保留原單位並在括號附公制
   - `steps`：繁體中文步驟（自己的話改寫，°F 換成 °C）；`notes`：原作者提醒（可空陣列）
   - `items`：採買用的結構化食材 `[["breast",680],["garlic",20],...]`，數量為原食譜份量、公制，單位依食材目錄
   - `addedAt`：今天日期 `YYYY-MM-DD`
5. 食材目錄：先用 `zach/engine.js` 的 `BASE_INGREDIENTS`（原本好好吃飯的食材，有好市多／全聯價格）與 `ZACH_DATA.ingredients`。真的沒有才在 `ingredients` 新增 `{id,name,unit,category}`；category 用既有分類（肉類與海鮮、蔬菜與菇類、乳製品與起司、主食與麵包、烘焙與粉類、醬料、香料、調味與其他）。豬肉製品名稱要含「豬肉」，讓忌口設定能排除。
   常用換算：1 lb = 454 g、1 oz = 28 g、1 cup ≈ 240 ml、1 大匙 = 15 ml、1 小匙 = 5 ml、麵粉 1 cup ≈ 125 g、起司絲 1 cup ≈ 100 g、蒜 1 瓣 ≈ 5 g、奶油 1 大匙 ≈ 14 g、美乃滋 1 大匙 ≈ 14 g。
6. 在 `updates` 陣列加一筆本週紀錄（每週都要加，沒有新食譜也要加，看板才會顯示「本週沒有新食譜」）：
   `{"weekOf":"本週一日期","checkedAt":"今天日期","kind":"weekly","added":["新食譜 id", ...],"note":""}`
   同一週已經有紀錄就更新那一筆（合併 added、改 checkedAt），不要重複新增。
7. 驗證：`node zach/tools/validate.mjs` 要顯示 ✓，`npm test` 要全部通過。
8. 提交並推送到 `main`：commit 訊息「Zach Choi 食譜每週更新 YYYY-MM-DD：新增 N 道」。GitHub Pages 約 1–2 分鐘後更新。

## 其他說明

- 這個版本不連線家庭共用雲端（`firebase-config.js` 為 null），資料只存在各自的瀏覽器，localStorage 使用 `zach-table-*` 鍵名，不會和原本好好吃飯混用。換裝置請用「匯出備份／匯入備份」。
- 甜點只出現在食譜庫，不排入午晚餐。

# 組件開發流程

四層複用組件架構與開發閉環。

## 1. 分層與公共代碼複用

- 平台原語層 [pkg/](../../../pkg/)：存放編譯器、運行時原語與構建工具，不撰寫視覺主題或業務邏輯
- 純 JS 工具層（`ui/<name>/`，小駝峰命名，如 [dom](../../../ui/dom/)、[key](../../../ui/key/)、[lazyMount](../../../ui/lazyMount/)、[link](../../../ui/link/)、[outTap](../../../ui/outTap/)、[router](../../../ui/router/)、[rx](../../../ui/rx/)、[scrollHide](../../../ui/scrollHide/)、[scrollSpy](../../../ui/scrollSpy/)、[store](../../../ui/store/)）：存放跨組件複用的純 JS 行為與工具邏輯；不含 `_.styl` 與 `demo/`，可作為一等模組參與 `webc add`、CDN 單檔案導入，在展示站按用途歸入「純腳本」或「請求與路由」等分類
- 基礎樣式組件層（`style` 類，大駝峰命名）：如 [Lg](../../../ui/Lg/)（設計令牌與玻璃材質）、[Bg](../../../ui/Bg/)（無縫畫布背景）、[Btn](../../../ui/Btn/)（統一按鈕體系）、[Badge](../../../ui/Badge/)、[DocGrid](../../../ui/DocGrid/)、[Load](../../../ui/Load/)；`_.js` 不含任何 JS 輸出，僅對自身的 `_.styl` 與基礎樣式組件進行副作用導入
- 互動與內容組件層（`ui` 類，大駝峰命名）：複用基礎樣式組件與純 JS 工具模組，輸出純函數掛載介面並傳回解除掛載句柄或控制集合（多個句柄的元組時 `unmount` 置於最後，4 項及以上則傳回具名物件）
- 展示站拼裝層 [site/](../../../site/)：保留頁面設定 [site.nt](../../../site/site.nt)、Pug 骨架與入口腳本，通用互動、原語與排版全部下沉到 `ui/` 或 `pkg/`
- 共享演示排版 [ui/_demo/](../../../ui/_demo/)：`_` 前綴目錄用於組件 `demo/` 複用範例資料產生函數與公共佈局樣式（如 `.DemoRow`、`.DemoCol`、`.DemoMsg`），編譯與分發流程自動忽略底線前綴目錄

## 2. 腳手架與目錄規劃

- 新建前先查看 [ui/](../../../ui/) 已有組件與 [組件速查](../../../skill/ls.md)，能複用的基礎能力優先複用或擴展。
- 腳手架自動更新[組件分組](../../../site/compGroup.js)。小駝峰工具歸入 `cat_js`，大駝峰組件歸入 `cat_ui`，也可使用 `--cat` 指定已有分組。在倉庫根目錄執行 `bun new motionCurve` 建立小駝峰純腳本組件。腳手架只產生 `_.js` 與 `i18n/zh/README.md`。替換範例函數，分別驗證獨立導入與實際呼叫方。可參考 [ease](../../../ui/ease/) 與 [textSegment](../../../ui/textSegment/)。
- 帶有樣式與演示的組件使用大駝峰命名，執行以下指令產生完整目錄。

```sh
bun new Alert
```

- 目錄結構約定：
  - `ui/<Comp>/_.js`：組件主入口
  - `ui/<Comp>/_.styl`：組件樣式
  - `ui/<Comp>/demo/`：獨立預覽入口與 `demo/i18n/zh/_.nt` 演示詞條（`dl`/`pub` 與 `add` 自動忽略）
  - `ui/<Comp>/i18n/zh/_.nt`：組件中文詞條（僅放置組件本體用到的文案）
  - `ui/<Comp>/i18n/zh/README.md`：組件中文說明文件
  - `ui/<Comp>/svg/`：組件自用的 SVG 圖示（按需建立）

## 3. 撰寫組件邏輯（`ui/<Comp>/_.js`）

- 開發前請閱讀 [JS 代碼規範](../../../skill/js.md)（純函數不含 `class`、使用箭頭函數、合併 `const` 宣告、清單變數以 `_li` 結尾、英文註解）。
- 節點、查詢與清理統一從 [dom](../../../ui/dom/)（`../dom/_.js`）導入原語：
  - 容器與標籤：`$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - 操作與查詢：`$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - 事件與解除掛載：`$on`、`$esc`、`$root`、`$un`（聚合多個解除掛載函數並確保冪等清理）、`$unPush`（僅收集函數類型的可選解除掛載句柄）
- 禁止直接呼叫 `document.createElement`；清理或取代動態清單子節點時，請使用 `$rm` 或 `$clear`，不要依賴 `.textContent = ''`，以確保瀏覽器與無頭測試環境的行為一致。
- 組件禁止直接發出業務請求。必要的介面請按位置傳給 `init(load, submit)`，同一個可選功能的回調請按位置一次傳給 `setXxx(a, b, c)`，整組註冊與註銷。演示提供本機資料，正式站點自行注入請求回調。完整範例請見 [組件開發指南](../../../skill/webc.md)。
- 接受外部清單或標籤的組件，需支援 `(lang) => ...` 載入器或提供 `init(title, item_li)` 等原地更新句柄，獨立狀態透過 `setActive` 更新，確保切換語言時無重新載入即可同步變更並保留使用者互動狀態（詳見 [多語言與文件規範](./i18n.md)）。
- 跨組件依賴直接以相對路徑匯入（例如 `import '../Btn/_.js'` 或 `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../../pkg/cli/src/cmd/dl.js) 與 `webc add` 會自動解析傳遞依賴。

## 4. 撰寫樣式與圖示（`ui/<Comp>/_.styl`）

- 遵循 [樣式與無縫設計規範](./styl.md)，優先複用 `Lg` 變數記號與 `Btn`/`Badge` 類別名稱，禁止跨組件 `@import`。

## 5. 撰寫獨立範例與文件

- 範例規範見 [範例與除錯指南](./demo.md)，條目與 README 規範見 [多語言與文件規範](./i18n.md)。

## 6. 測試與視覺驗收

1. 在 [ui.component.test.js](../../../test/ui.component.test.js) 補充新組件的單元測試；涉及 `ui/` 目錄新增、刪除或跨組件依賴變更時，同步更新 [site.test.js](../../../test/site.test.js)、[dist.test.js](../../../test/dist.test.js) 與 [cli.test.js](../../../test/cli.test.js)。
2. 執行 `bun test` 驗證組件行為、兩步建置（`dl` -> `pub`）、`add` 依賴安裝與展示網站建置。
3. 執行 `bun dev <Comp>` 與 `bun dev`，在瀏覽器開啟 `http://127.0.0.1:3000`，檢查桌面端（`1280x800`）與行動端（`390x844`）。

## 7. 複查與多語言翻譯

- 對照 [JS 程式碼規範](../../../skill/js.md) 與 [樣式與無縫設計規範](./styl.md)，複查重複程式碼與類別名稱衝突。
- 確認中文文件與條目定稿後，執行 `bun run tran` 同步產生其餘語言版本。

# 組件開發流程

四層重用元件架構與開發閉環。

## 1. 分層與公共代碼複用

- 平台原語層 [pkg/](../../pkg/)：存放 DOM 原語、響應式、編譯器與建置工具，不寫視覺主題或業務邏輯
- 純 JS 工具層（`ui/<name>/`，小駝峰命名，如 [key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）：存放跨組件複用的純 JS 行為與工具邏輯；不含 `_.styl` 與 `demo/`，可作為一等模組參與 `webc add`、CDN 單檔案導入以及展示站「純 JS 工具」分類展示
- 基礎樣式組件層（`style` 類別，大駝峰命名）：如 [Lg](../../ui/Lg/)（設計令牌與玻璃材質）、[Bg](../../ui/Bg/)（無縫畫布背景）、[Btn](../../ui/Btn/)（統一按鈕體系）、[Badge](../../ui/Badge/)、[DocGrid](../../ui/DocGrid/)、[Load](../../ui/Load/)；`_.js` 中無任何 JS 匯出，僅做自身 `_.styl` 與基礎樣式組件的副作用匯入
- 互動與內容組件層（`ui` 類，大駝峰命名）：複用基礎樣式組件與純 JS 工具模組，匯出純函數掛載介面並返回卸載句柄或控制集合（多句柄元組時 `unmount` 放最後，4 項及以上返回具名物件）
- 展示站拼裝層 [site/](../../site/)：保留頁面配置 [site.nt](../../site/site.nt)、Pug 骨架與入口腳本，通用互動、原語與排版全部下沉到 `ui/` 或 `pkg/`
- 共享演示排版 [ui/_demo/](../../ui/_demo/)：`_` 前綴目錄僅用於組件 `demo/` 複用公共佈局樣式（如 `.DemoRow`、`.DemoCol`、`.DemoMsg`），編譯與分發流程自動忽略底線前綴目錄

## 2. 腳手架與目錄規劃

- 新建前先查看 [ui/](../../ui/) 已有組件與 [組件索引](./README.md#內置組件)，能複用的基礎能力優先複用或擴充。
- 執行命令生成目錄骨架，組件名使用大駝峰（PascalCase）：

```sh
bun new Alert
```

- 目錄結構約定：
  - `ui/<Comp>/_.js`：組件主入口
  - `ui/<Comp>/_.styl`：組件樣式
  - `ui/<Comp>/demo/`：獨立預覽入口與 `demo/i18n/zh/_.nt` 演示詞條（`dl`/`pub` 與 `add` 自動忽略）
  - `ui/<Comp>/i18n/zh/_.nt`：組件中文詞條（僅放組件本體用到的文案）
  - `ui/<Comp>/i18n/zh/README.md`：組件中文說明文件
  - `ui/<Comp>/svg/`：組件自用 SVG 圖標（按需創建）

## 3. 編寫組件邏輯（`ui/<Comp>/_.js`）

- 開發前閱讀 [JS 代碼規範](../../skill/js.md)（純函數無 `class`、箭頭函數、合併 `const` 聲明、列表變數以 `_li` 結尾、英文註解）。
- 節點、查詢與清理統一從 [dom](../../ui/dom/)（`../dom/_.js`）匯入原語：
  - 容器與標籤：`$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - 操作與查詢：`$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - 事件與卸載：`$on`、`$esc`、`$root`、`$un`（聚合多個卸載函數並確保冪等清理）
- 禁止直接呼叫 `document.createElement`；清理或替換動態清單子節點時使用 `$rm` 或 `$clear`，不要依賴 `.textContent = ''`，確保瀏覽器與無頭測試環境行為一致。
- 資料介面與後端解耦，資料取得及狀態回調透過參數傳入；接受外部清單或標籤的組件，需支援 `(lang) => ...` 載入器或提供 `setList`/`setLabels`/`setTitle` 等原地更新句柄，確保切換語言時無重新載入即可同步變更並保留使用者互動狀態（詳見 [多語言與文件規範](./i18n.md)）。
- 跨組件依賴直接用相對路徑導入（例如 `import '../Btn/_.js'` 或 `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../pkg/cli/src/cmd/dl.js) 與 `webc add` 會自動解析傳遞依賴。

## 4. 編寫樣式與圖標（`ui/<Comp>/_.styl`）

- 遵循 [樣式與無縫設計規範](./styl.md)，優先複用 `Lg` 變數記號與 `Btn`/`Badge` 類名，禁止跨組件 `@import`。

## 5. 編寫獨立演示與文檔

- 演示規範見 [演示與調試指南](./demo.md)，詞條與 README 規範見 [多語言與文檔規範](./i18n.md)。

## 6. 測試與視覺驗收

1. 在 [ui.components.test.js](../../test/ui.components.test.js) 補充新組件單元測試；涉及 `ui/` 目錄增刪或跨組件依賴變更時同步更新 [site.test.js](../../test/site.test.js)、[dist.test.js](../../test/dist.test.js) 與 [cli.test.js](../../test/cli.test.js)。
2. 運行 `bun test` 驗證組件行為、兩步構建（`dl` -> `pub`）、`add` 依賴安裝與展示站構建。
3. 執行 `bun dev <Comp>` 與 `bun dev`，在瀏覽器開啟 `http://127.0.0.1:3000` 檢查桌面端（`1280x800`）與行動端（`390x844`）。

## 7. 複查與多語言翻譯

- 對照 [JS 代碼規範](../../skill/js.md) 與 [樣式與無縫設計規範](./styl.md) 複查重複代碼與類名衝突。
- 確認中文文檔與詞條定稿後，運行 `bun run tran` 同步生成其餘語言版本。

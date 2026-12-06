# 組件開發流程

面向 Web 與 Lynx 雙端的四層複用組件架構與開發閉環。

## 1. 分層與公共代碼複用

- 平台原語層 [pkg/](../../pkg/)：存放跨端節點映射、響應式與編譯器，不寫視覺主題或業務邏輯
- 純 JS 工具層（`ui/<name>/`，小駝峰命名，如 [scrollHide](../../ui/scrollHide/)、[outTap](../../ui/outTap/)、[key](../../ui/key/)、[store](../../ui/store/)、[rx](../../ui/rx/)、[route](../../ui/route/)）：存放跨組件複用的純 JS 行為與工具邏輯；不含 `_.styl` 與 `demo/`，可作為一等模組參與 `webc add`、CDN 單檔案導入以及展示站「純 JS 工具」分類展示（詳情頁僅展示安裝方式與文檔）
- 基礎樣式組件層（`style` 類，大駝峰命名）：如 [Lg](../../ui/Lg/)（設計令牌與玻璃材質）、[Bg](../../ui/Bg/)（無縫畫布背景）、[Btn](../../ui/Btn/)（統一按鈕體系），`_.js` 僅導入自身 `_.styl` 與依賴的基礎組件
- 互動與內容組件層（`ui` 類，大駝峰命名）：複用基礎樣式組件與純 JS 工具模組，匯出純函數掛載介面並返回 `unmount`
- 展示站拼裝層 [site/](../../site/)：只保留路由、`/ls` 與 `/doc` 數據拉取以及雙欄骨架，通用互動與工具全部下沉到 `ui/`

## 2. 腳手架與目錄規劃

- 新建前先查看 [ui/](../../ui/) 已有組件與 [組件索引](./README.md#內置組件)，能複用的基礎能力優先複用或擴充。
- 執行命令生成目錄骨架，組件名使用大駝峰（PascalCase）：

```sh
bun new Alert
```

- 目錄結構約定：
  - `ui/<Comp>/_.js`：組件主入口
  - `ui/<Comp>/_.styl`：組件樣式
  - `ui/<Comp>/demo/`：獨立預覽入口（執行 `webc add` 時自動忽略）
  - `ui/<Comp>/i18n/zh/_.nt`：中文詞條（有文本時創建）
  - `ui/<Comp>/i18n/zh/README.md`：中文說明文檔
  - `ui/<Comp>/svg/`：組件自用 SVG 圖標（按需創建）

## 3. 編寫組件邏輯（`ui/<Comp>/_.js`）

- 開發前閱讀 [JS 代碼規範](../../skill/js.md)（純函數無 `class`、箭頭函數、合併 `const` 聲明、列表變數以 `_li` 結尾、英文註解）。
- 節點與事件統一從 `@webc.site/web` 導入原語：
  - 容器與標籤：`$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - 操作與綁定：`$txt`、`$cls`、`$toggle`、`$attr`、`$style`、`$add`、`$ins`、`$rm`、`$on`、`$root`、`$esc`
- 禁止直接調用 `document.createElement`；清理或替換動態列表子節點時使用 `$rm`，不要依賴 `.textContent = ''`，保證 Web、Lynx 與無頭測試環境行為一致。
- 數據介面與後端解耦，數據獲取及狀態回調透過參數傳入；接受外部列表或選項的組件，需支援 `(lang) => ...` 載入器或提供 `setList`/`setOpts` 更新句柄，確保切換語言無刷新同步變更（詳見 [多語言與文檔規範](./i18n.md)）。
- 跨組件依賴直接用相對路徑導入（例如 `import '../Btn/_.js'` 或 `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../pkg/cli/src/cmd/dl.js) 與 `webc add` 會自動解析傳遞依賴。

## 4. 編寫樣式與圖標（`ui/<Comp>/_.styl`）

- 遵循 [樣式與無縫設計規範](./styl.md)，優先複用 `Lg` 變數令牌與 `Btn` 類名，禁止跨組件 `@import`。

## 5. 編寫獨立演示與文檔

- 演示規範見 [演示與調試指南](./demo.md)，詞條與 README 規範見 [多語言與文檔規範](./i18n.md)。

## 6. 測試與視覺驗收

1. 在 [ui.components.test.js](../../test/ui.components.test.js) 補充新組件單元測試；涉及 `ui/` 目錄增刪或跨組件依賴變更時同步更新 [site.test.js](../../test/site.test.js)、[dist.test.js](../../test/dist.test.js) 與 [cli.test.js](../../test/cli.test.js)。
2. 運行 `bun test` 驗證組件行為、兩步構建（`dl` -> `pub`）、`add` 依賴安裝與展示站構建。
3. 執行 `bun dev <Comp>` 與 `bun dev`，在瀏覽器打開 `http://127.0.0.1:3000` 檢查桌面端（`1280x800`）與行動端（`390x844`）；需要驗證 Lynx 端時按 [Lynx 跨端調試指南](./lynx.md) 執行。

## 7. 複查與多語言翻譯

- 對照 [JS 代碼規範](../../skill/js.md) 與 [樣式與無縫設計規範](./styl.md) 複查重複代碼與類名衝突。
- 確認中文文檔與詞條定稿後，運行 `bun run tran` 同步生成其餘語言版本。

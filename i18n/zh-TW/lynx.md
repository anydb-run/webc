# Lynx 跨端除錯與桌面建置指南

本倉庫採用無 React 的 Lynx Direct Element PAPI 與雙執行緒（MTS / BTS）方案，使同一份 `ui/<Comp>/_.js` 同時產出 Web 與 `main.lynx.bundle`。

## 1. Web / Lynx 雙端執行原理

- 渲染原語映射（見 [pkg/lynx/](../../pkg/lynx/)）：
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`；`$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` 於 `WeakMap` 中維護內部 `__CreateText` + `__CreateRawText` 節點並合併微任務 `__FlushElementTree`
  - `$on(el, evt, fn)` 基於 `WeakMap` 多路複用 `__AddEvent`，避免同事件覆蓋歷史回調
- 樣式邊界（`_.styl`）：
  - 優先使用基礎 class 選擇器（`.Root`、`.Root > .Child`、`.Root.Active`）
  - 禁止將 Lynx 激活/狀態類別（如 `.Pop.A`、`.Open`、`.Hide`）與 Web 專屬偽類別（`:hover`、`:focus-within`）合並於同一逗號選擇器分組內，避免 Lynx 模板編碼器丟棄整組規則
  - 核心互動與布局不依賴標籤名選擇器、`:has()`、`::backdrop`、`::-webkit-scrollbar` 等 Web 專屬特性

## 2. 開發除錯與熱重新載入橋接

- 啟動單元件 Web + Lynx 雙端除錯：

```sh
bun dev Copy --lynx
```

- 終端會輸出本機與區域網路（LAN）bundle 位址，供真機 Lynx Explorer 掃碼或輸入預覽：
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- 自動重新載入通道 `/_webc_reload`：
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) 於 Lynx 開發服務提供 SSE 端點 `/_webc_reload`
  - 增量重編無錯誤後廣播 `data: reload`，[main.js](../../desktop/lynxtron/main.js) 於設定 `WEBC_LYNX_URL` 時自動訂閱並刷新頁面

## 3. 四層測試與無頭回歸體系

- 第 1 層（全元件 Lynx PAPI 無頭執行階段）：[lynx.components.test.js](../../test/lynx.components.test.js) 於禁用 `document`/`window`/`localStorage` 的環境中映射 `@webc.site/lynx`，涵蓋各跨端元件的掛載、事件分發、MTS/BTS 跨執行緒語言切換與卸載清理。
- 第 2 層（全量 Lynx Bundle 與選擇器閘門）：[lynx.components.test.js](../../test/lynx.components.test.js) 對全量元件建置 `main.lynx.bundle` 並驗證編譯警告，禁止 `.A`、`.Open`、`.Hide`、`.Out`、`.Done` 等功能性狀態選擇器被模板編碼器移除。
- 第 3 層（桌面端 Lynxtron 渲染與截圖）：於 `desktop/lynxtron/` 設定 `WEBC_LYNX_URL` 啟動；搭配 `WEBC_SHOT=<path>` 與 `WEBC_SHOT_MS` 可在首幀渲染後自動截圖並退出，便於桌面真引擎視覺回歸。
- 第 4 層（真機 Lynx Explorer）：使用 `bun dev <Comp> --lynx` 與 `bun run build -- --target all` 於真機端驗證手勢、原生捲動與系統剪貼簿互動。

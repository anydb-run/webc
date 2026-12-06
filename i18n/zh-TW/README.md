# webc

跨 Web 與 Lynx 的無框架函數式元件體系與建置工具鏈。

每個元件以獨立目錄存放原始碼、樣式、多語言詞條與預覽入口；建置階段支援輸出零 npm 依賴、可直接下載修改或線上 URL `import` 的原生 ESM 產物。

基於 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在編譯期重寫 `$i18n` 調用為按位置下標讀取的語言包存取，語言切換時原地刷新介面文字而無需重新載入頁面。

開發期按元件隨需載入詞條並支援熱更新；獨立發布包按元件隨需載入對應語言；整站建置則按語言合併為內容雜湊檔，可選上傳至物件儲存或寫入本機目錄。

## 開發指南

- [元件開發流程](./dev.md)：四層複用架構、腳手架建立、邏輯撰寫與驗收流程
- [樣式與無縫設計規範](./styl.md)：`Lg`/`Bg`/`Btn` 基礎體系、類別名稱衝突防範與液態玻璃規範
- [演示撰寫與除錯指南](./demo.md)：零後端預覽、熱更新與瀏覽器驗收清單
- [編譯期多語言與文件規範](./i18n.md)：詞條格式、`$i18n` 巨集、動態資料來源響應式刷新與翻譯
- [Lynx 跨端除錯指南](./lynx.md)：雙端原語映射、CSS 自動相容處理、SSE 熱重載與桌面/實機預覽

## 安裝

全域安裝命令列工具（需先安裝 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

在本倉庫原始碼開發時，安裝依賴後可透過腳本快捷執行：

```sh
bun i
bun dev
bun test
```

## 使用

建立元件、啟動展示站預覽、兩步建置獨立元件包並下載至消費端專案：

```sh
# 建立新元件脚手架
webc new Alert

# 啟動全元件展示站預覽（瀏覽器造訪 http://127.0.0.1:3000）
webc dev

# 啟動單元件隔離除錯（瀏覽器造訪 http://127.0.0.1:3000）
webc dev Copy

# 啟動 Web + Lynx 雙端即時建置與除錯流
webc dev Copy --lynx

# 同時啟動桌面端 Lynxtron 視窗並開啟熱重載
webc dev Copy --desktop

# 建置並在本機預覽獨立靜態展示站
webc site --preview

# 第一步：建置可讀、零 npm 依賴的可下載元件至 dist/dl
webc dl

# 第二步：從 dist/dl 建置線上 URL 引用與 npm 發布的雙層包至 dist/pub
webc pub

# 從 CDN 或本機目錄零 npm 下載元件及其依賴至 src/ui（不改動 package.json）
webc add Copy Toast -o src/ui

# 建置整站生產資源與內容雜湊語言包
webc build --target all
```

也可直接在瀏覽器或前端程式碼中透過線上 URL 匯入第二步建置產物：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx 預覽與除錯

執行 `webc dev <元件名> --lynx` 後，終端會同時啟動 Web 開發服務與 Lynx bundle 服務：

- `http://127.0.0.1:3000` 為該元件的 Web 預覽頁，可直接在瀏覽器開啟比對樣式與互動。
- `http://127.0.0.1:3001/main.lynx.bundle` 為 Lynx 原生渲染引擎專用的二進位產物，一般瀏覽器造訪會直接下載檔案，須由 Lynx 容器載入預覽：
  - 桌面端 Lynxtron（支援 SSE 通道 `/_webc_reload` 自動刷新，宿主入口見 [main.js](../../desktop/lynxtron/main.js)）：
    - 首次使用先安裝桌面宿主依賴：`cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - 之後直接執行 `webc dev Copy --desktop`（或倉庫內執行 `bun dev Copy --desktop`），自動啟動桌面視窗
    - 若 `--lynx` 服務已執行，也可手動啟動並連接：`WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - 手機或模擬器 Lynx Explorer：開啟終端一併列印的區域網路位址 `http://<區域網路IP>:3001/main.lynx.bundle`（實機不可用 `127.0.0.1`），或將區域網路位址生成 QR Code 掃碼預覽。
- 建置至 `lynx` 目標時，工具鏈會依目標動態載入適配器，自動將 `inset` 簡寫展開為四邊定位並剔除 Lynx 不支援的 `-webkit-*`、Web 漸進增強屬性及 `:focus-within` / `::-webkit-*` 選擇器，實現零警告產包，細節見 [Lynx 跨端除錯指南](./lynx.md)。

## 套件結構

- [@webc.site/cli](../../pkg/cli/)：命令列工具，整合腳手架、除錯、翻譯、兩步建置、零 npm 下載與全站打包流程
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 抽象語法樹編譯器、匯入依賴掃描器與 `.nt` 語言包編譯驗證器
- [@webc.site/i18n](../../pkg/i18n/)：多語言狀態管理、全域跨實例匯流排、跨標籤頁廣播與雙端執行時載入器
- [@webc.site/rsbuild](../../pkg/rsbuild/)：統一 Web 與 [Lynx](https://lynxjs.org/) 建置配置的 [Rsbuild](https://rsbuild.dev/) 外掛、依目標動態載入適配器、Lynx CSS 相容處理器與展示站中間件
- [@webc.site/web](../../pkg/web/)：基於 `classList`、原生 `<button>`、`AbortController` 與被動監聽的瀏覽器節點原語、剪貼簿與虛擬捲軸
- [@webc.site/lynx](../../pkg/lynx/)：基於 Lynx Element PAPI 的雙端對齊節點原語（含雙端狀態類別映射）與主後台雙執行緒橋接

## 元件目錄

- `ui/<模組名>/`：所有可獨立引用與下載的一等模組統一平鋪於 [ui/](../../ui/) 下：
  - 純 JS 工具（小駝峰命名，如 [key](../../ui/key/)、[outTap](../../ui/outTap/)、[route](../../ui/route/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[store](../../ui/store/)）：僅含 `_.js` 與 `i18n/<語言>/README.md`，無 `_.styl` 與 `demo/`，可於展示站直接查看安裝方式與文件
  - 基礎樣式（`Lg`、`Bg`、`Btn`）：`_.js` 僅匯入自身 `_.styl` 與依賴的基礎樣式，不依賴 `@webc.site/web`
  - 互動與排版元件（大駝峰命名）：包含 `_.js`、`_.styl`、`i18n/<語言>/README.md` 與 `demo/`，匯出純函數掛載介面 `(dom, ...args) => unmount`
  - `i18n/<語言>/_.nt`：單層平鋪鍵值詞條，支援 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
  - `demo/`：獨立預覽入口，建置獨立下載包時自動忽略，純 JS 模組不提供演示
- `site/`：元件展示站組裝層，見 [site/](../../site/)，僅保留路由、`/ls` 與 `/doc` 資料擷取及頁面骨架，通用互動與狀態全部複用自 `ui/`

## 內建元件

### 基礎樣式

- [Bg](../../ui/Bg/)：無縫絲綢柔光畫布背景
- [Btn](../../ui/Btn/)：液態玻璃統一按鈕體系
- [Lg](../../ui/Lg/)：液態玻璃基礎材質與設計令牌

### 互動元件

- [Back](../../ui/Back/)：圓形毛玻璃返回按鈕
- [Box](../../ui/Box/)：模態彈出框（支援遮罩、關閉按鈕與 Esc 關閉）
- [Card](../../ui/Card/)：無縫磨砂玻璃卡片與清單
- [Copy](../../ui/Copy/)：一鍵複製圖示按鈕元件（帶氣泡提示與自動重設）
- [I18n](../../ui/I18n/)：多語言切換按鈕與虛擬捲動選擇彈窗
- [Nav](../../ui/Nav/)：透明懸浮吸頂導覽列
- [Pop](../../ui/Pop/)：輕量玻璃態懸浮氣泡提示元件
- [Scroll](../../ui/Scroll/)：輕量雙端虛擬疊加捲軸容器
- [Search](../../ui/Search/)：全域命令面板搜尋元件（支援語言切換無重新載入更新）
- [Select](../../ui/Select/)：液態玻璃下拉選擇器（支援動態刷新選項）
- [Tab](../../ui/Tab/)：標籤頁切換元件（支援無縫凹角與持久化）
- [Toast](../../ui/Toast/)：堆疊式輕量訊息提示條（支援一般與錯誤態）

### 內容排版

- [Code](../../ui/Code/)：淺色程式碼展示容器與一鍵複製
- [H1](../../ui/H1/)：置中金屬漸層標題頭
- [Md](../../ui/Md/)：輕量安全 Markdown 渲染元件
- [O](../../ui/O/)：藍圓環分區小標題

### 純 JS 工具

- [key](../../ui/key/)：鍵盤輸入態判斷與無障礙觸發
- [outTap](../../ui/outTap/)：點擊元素外部監聽
- [route](../../ui/route/)：輕量 History API 單頁路由
- [rx](../../ui/rx/)：極簡響應式值容器與派生訂閱
- [scrollHide](../../ui/scrollHide/)：下滑隱藏、上滑顯示
- [store](../../ui/store/)：本機持久化鍵值讀寫

## 測試與驗證

在倉庫根目錄執行 `bun test` 可運行全套測試，涵蓋：

- `$i18n` 編譯期重寫、依賴掃描與 `.nt` 驗證
- Web 與 Lynx 雙端無頭元件執行時（含跨執行緒語言切換與狀態類別持久化）
- 全量 `ui/` 元件的 Lynx `main.lynx.bundle` 零警告打包閘門
- 兩步分發建置（`dl` -> `pub` -> `add`）、CLI 流程與獨立靜態展示站建置

## 翻譯設定

執行 `webc tran` 或在建置命令中傳入 `--tran` 時，透過 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻譯 `.nt` 詞條與文件。

倉庫根目錄 [i18n.nt](../../i18n.nt) 範例：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：待掃描翻譯目錄萬用字元
- `from`：來源語言代碼
- `to`：目標語言代碼清單，省略時翻譯至工具內建全部目標語言

各子包介面說明與命令列完整參數清單詳見 [CLI 文件](../../pkg/cli/i18n/zh/README.md)。

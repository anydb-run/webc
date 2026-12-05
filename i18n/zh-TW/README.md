# webc

跨 Web 與 Lynx 的無框架函數式元件體系與建置工具鏈。

每個元件以獨立目錄存放原始碼、樣式、多語言詞條與預覽入口；建置階段支援輸出零 npm 依賴、可直接下載修改或線上 URL `import` 的原生 ESM 產物。

基於 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在編譯期重寫 `$i18n` 調用為按位置下標讀取的語言包存取，語言切換時原地刷新介面文字而無需重新載入頁面。

開發期按元件隨需載入詞條並支援熱更新；獨立發布包按元件隨需載入對應語言；整站建置則按語言合併為內容雜湊檔，可選上傳至物件儲存或寫入本機目錄。

## 安裝

全域安裝命令列工具（需先安裝 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

建立元件、啟動展示站預覽、兩步建置獨立元件包並下載至消費端專案：

```sh
# 建立新元件脚手架
webc new Alert

# 啟動全元件展示站預覽
webc dev

# 啟動單元件隔離除錯（可選開啟 Lynx 除錯流）
webc dev Copy --lynx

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

## 套件結構

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：命令列工具，整合脚手架、除錯、翻譯、兩步建置、零 npm 下載與全站打包流程
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n` 抽象語法樹編譯器、匯入依賴掃描器與 `.nt` 語言包編譯驗證器
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：多語言狀態管理、全域跨實例匯流排、跨分頁廣播與雙端執行時載入器
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：統一 Web 與 [Lynx](https://lynxjs.org/) 建置設定的 [Rsbuild](https://rsbuild.dev/) 外掛與展示站中繼程式
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：瀏覽器原生節點操作、樣式注入、事件綁定、記事本與虛擬捲動條原語
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)：基於 Lynx Element PAPI 的雙端對齊節點原語與主背景雙執行緒橋接
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)：極簡純函數反應式值容器與派生訂閱原語

## 元件目錄

每個元件位於 `ui/<元件名稱>/` 下，自包含全部執行時與文件資源：

- `_.js`：元件主入口，匯出掛載函數 `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/) 樣式，寫在元件根類別名稱作用域下，不跨元件 `@import`
- `i18n/<語言>/_.nt`：單層平鋪鍵值詞條，支援 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
- `i18n/<語言>/README.md`：元件說明文件，首行標題用於展示站索引摘要
- `demo/`：獨立預覽入口，建置獨立下載包時自動忽略

## 內建元件

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：含標籤與多行描述的容器卡片
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：一鍵複製按鈕，含狀態提示與自動復位
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：下拉語言選擇器
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：跨平台自訂懸浮捲動條容器
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：狀態切換分頁面板
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：頂部輕提示，支援自動關閉、佇列替換與按下 Esc 結束

## 翻譯設定

執行 `webc tran` 或在建置命令中傳入 `--tran` 時，透過 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻譯 `.nt` 詞條與文件。

存放區根目錄 `i18n.nt` 範例：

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

各子套件介面說明與命令列完整參數清單詳見 [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) 文件。

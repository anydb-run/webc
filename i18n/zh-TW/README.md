# webc

極簡無框架函數式 Web 組件體系與建置工具鏈。

每個元件以獨立目錄存放原始碼、樣式、多語言詞條與預覽入口；建置階段支援輸出零 npm 依賴、可直接下載修改或線上 URL `import` 的原生 ESM 產物。

基於 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在編譯期改寫 `$i18n` 調用，開發時按鍵名取詞，發布時按陣列下標取詞，語言切換時原地更新介面文字而無需重新載入頁面。

開發階段依組件按需載入詞條並支援熱更新；獨立發布套件與組件示範分別依組件按需延遲載入對應語言套件；整站主體文案依語言合併為內容雜湊檔案，可選擇上傳至物件儲存空間或寫入本機目錄。

## 開發指南

- [元件開發流程](./dev.md)：四層複用架構、腳手架建立、邏輯撰寫與驗收流程
- [樣式與無縫設計規範](./styl.md)：`Lg`/`Bg`/`Btn` 基礎體系、類別名稱衝突防範與液態玻璃規範
- [示範撰寫與除錯指南](./demo.md)：零後端預覽、按需多語言、熱更新與瀏覽器驗收清單
- [編譯期多語言與文件規範](./i18n.md)：詞條格式、`$i18n` 巨集、動態資料來源響應式刷新與翻譯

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

# 建置並在本機預覽獨立靜態展示站（HTML + Islands + 示範延遲載入語言套件）
webc site --preview

# 第一步：建置可讀、零 npm 依賴的可下載元件至 dist/dl
webc dl

# 第二步：從 dist/dl 建置線上 URL 引用與 npm 發布的雙層包至 dist/pub
webc pub

# 從 CDN 或本地目錄零 npm 下載元件及其相依性到 ext/webc（不改 package.json）
webc add Copy Toast
```

也可直接在瀏覽器或前端程式碼中透過線上 URL 匯入第二步建置產物（純樣式元件仅作副作用匯入）：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## 套件結構

- [@webc.site/3d](../../pkg/3d/)：WGSL 著色器壓縮器、Rspack 載入器與 WebGPU 校驗基準工具，詳見[三維工具文檔](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/)：命令列工具，整合腳手架、除錯、翻譯、兩步建置、零 npm 下載與靜態站打包流程
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 抽象語法樹編譯器、匯入依賴掃描器與 `.nt` 語言包編譯驗證器
- [@webc.site/pugc](../../pkg/pugc/)：Pug 範本編譯器，產生伺服器端 HTML 渲染函式與瀏覽器端增量 DOM 模組
- [@webc.site/rsbuild](../../pkg/rsbuild/)：整合 Stylus 驗證、公共引導產生器與 `$i18n` 編譯轉換的 [Rsbuild](https://rsbuild.dev/) 外掛
- [@webc.site/site](../../pkg/site/)：基於 Pug 與 Markdown 的靜態網站與演示分包引擎，詳見[網站建置介面](../../pkg/site/i18n/zh/README.md)

## 元件目錄

- `ui/<模組名>/`：所有可獨立引用與下載的一等模組統一平鋪於 [ui/](../../ui/) 下：
  - 純 JS 工具（小駱峰命名，如 [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/) 等）：預設僅含 `_.js` 與 `i18n/<語言>/README.md`（需要互動試用的模組如 `dom` 也可附帶 `demo/`），無 `_.styl`
  - 基礎樣式元件（`style` 類，大駝峰命名）：僅含 `_.styl` 與無任何 JS 匯出的副作用入口 `_.js`（匯入自身樣式及依賴的基礎樣式），透過 `import 'https://.../Load.js'` 方式直接引用
  - 互動與排版元件（`ui` 類，大駝峰命名）：包含 `_.js`、`_.styl`、`i18n/<語言>/README.md` 與 `demo/`，匯出純函式掛載介面
  - `i18n/<語言>/_.nt`：單層平鋪鍵值詞條，支援 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
  - `demo/`：獨立預覽入口與示範專屬 `demo/i18n/<語言>/_.nt` 詞條，建置 `dl`/`pub` 組件套件與主站語言套件時自動隔離，不打包進首頁
- `site/`：組件展示站拼裝層，見 [site/](../../site/)，基於 [site.nt](../../site/site.nt) 與 Pug 範本拼裝全站骨架與互動島

## 內建元件

### 基礎樣式

- [Badge](../../ui/Badge/)：液態玻璃徽章標籤
- [Bg](../../ui/Bg/)：無縫絲綢柔光畫布背景
- [Btn](../../ui/Btn/)：液態玻璃統一按鈕體系
- [DocGrid](../../ui/DocGrid/)：雙欄與三欄文件網格佈局樣式
- [Hero](../../ui/Hero/)：自適應首頁首屏佈局樣式
- [Lg](../../ui/Lg/)：液態玻璃基礎材質與設計令牌
- [Load](../../ui/Load/)：純 CSS 環形載入動畫與佔位容器

### 互動元件

- [Bar](../../ui/Bar/) 延遲顯示的頂部載入進度條
- [Back](../../ui/Back/)：圓形毛玻璃返回按鈕
- [Box](../../ui/Box/)：模態彈出框（支援遮罩、關閉按鈕與 Esc 關閉）
- [BoxMd](../../ui/BoxMd/) 在彈窗中展示多語言 Markdown 文件
- [Auth](../../ui/Auth/) 管理多帳號會話，依需接入信箱、手機、第三方登入、註冊與重設密碼
- [Captcha](../../ui/Captcha/) 透過回調接入點選驗證碼，支援內嵌、彈窗與離線演示
- [Captcha.api](../../ui/Captcha.api/) 透過二進位 HTTP 接入驗證碼，配套 Bun 服務端範例
- [Card](../../ui/Card/)：無縫磨砂玻璃卡片與清單
- [CmdTab](../../ui/CmdTab/)：命令列與安裝來源標籤切換容器
- [Copy](../../ui/Copy/)：一鍵複製圖示按鈕元件（帶氣泡提示與自動重設）
- [Http404](../../ui/Http404/) 提供可互動的 404 頁面與返回連結
- [I18n](../../ui/I18n/)：多語言切換按鈕與虛擬捲動選擇彈窗
- [Input](../../ui/Input/)：浮動標籤液態玻璃輸入框（支援 RTL 與錯誤狀態）
- [InputCode](../../ui/InputCode/) 傳送驗證碼並依帳號管理重送倒數計時
- [InputPassword](../../ui/InputPassword/) 可切換顯示與隱藏的密碼輸入框
- [Menu](../../ui/Menu/)：毛玻璃側欄導覽選單
- [Nav](../../ui/Nav/)：透明懸浮吸頂導覽列
- [NavMenu](../../ui/NavMenu/)：響應式頂部導覽列與行動端抽屜選單
- [LinkMenu](../../ui/LinkMenu/) 頂欄外部連結選單，支援平台圖示與單一連結直達
- [Pop](../../ui/Pop/)：輕量玻璃態懸浮氣泡提示元件
- [Scroll](../../ui/Scroll/)：輕量虛擬疊加捲軸容器
- [Search](../../ui/Search/)：全域命令面板搜尋元件（支援語言切換無重新載入更新）
- [DropMenu](../../ui/DropMenu/) 以三角按鈕展開操作，支援鍵盤導航與捲動容器
- [DropChoice](../../ui/DropChoice/) 以左側箭頭標示目前選項的單選下拉選單
- [DropGrid](../../ui/DropGrid/) 以三角按鈕展開自動排列的圖示選單
- [DropBar](../../ui/DropBar/) 依行寬將放不下的圖示按鈕收進選單
- [Select](../../ui/Select/)：液態玻璃下拉選擇器（支援動態刷新選項）
- [Side](../../ui/Side/)：左右滑出毛玻璃抽屜面板
- [Tab](../../ui/Tab/)：標籤頁切換組件（支援無縫凹角、標籤更新與持久化）
- [TagFilter](../../ui/TagFilter/) 依標籤篩選時間軸卡片
- [Timeline](../../ui/Timeline/)：年份分組部落格時間軸側欄與行動端抽屜
- [Toast](../../ui/Toast/)：堆疊式輕量訊息提示條（支援一般與錯誤態）
- [Toc](../../ui/Toc/)：跟隨正文捲動高亮的懸浮目錄面板

### 內容排版

- [Code](../../ui/Code/)：淺色程式碼展示容器與一鍵複製
- [H1](../../ui/H1/)：置中金屬漸層標題頭
- [Md](../../ui/Md/)：輕量安全 Markdown 渲染組件（含水合代碼區塊複製按鈕）
- [O](../../ui/O/)：藍圓環分區小標題

### 三維資產

- [Logo3d](../../ui/Logo3d/)：官網首頁三維標誌，支援入場斜切、回彈懸停與點擊重播
- [Stage3d](../../ui/Stage3d/)：三維畫布與靜態備用圖切換容器
- [Text3d](../../ui/Text3d/)：多語言立體文字渲染
- [TextReveal](../../ui/TextReveal/)：逐字與逐詞顯現動畫
- [Word3d](../../ui/Word3d/)：與圖示同步的立體字標

### 純 JS 工具

- [$i18n](../../ui/$i18n/) 載入語言包、切換語言與訂閱詞條變化，詳見[多語言執行階段](../../ui/$i18n/i18n/zh/README.md)。

- [dom](../../ui/dom/) 重用節點、事件與卸載函式
- [ease](../../ui/ease/)：動畫進度、插值與緩動函數
- [key](../../ui/key/)：鍵盤輸入態判斷與無障礙觸發
- [lazyMount](../../ui/lazyMount/)：交叉視埠延遲掛載高成本示範或模組
- [link](../../ui/link/)：同源連結攔截與外部連結 `_blank` 標記
- [markdown](../../ui/markdown/)：零
- [math](../../ui/math/)：依需載入的零規則 TeX 轉 MathML 編譯器
- [net](../../ui/net/)：設定網站 API 字首、傳輸函式與 HTTP 錯誤回調
- [outTap](../../ui/outTap/)：點擊元素外部監聽
- [router](../../ui/router/) 處理客戶端路由、頁面載入與檢視切換
- [rx](../../ui/rx/)：極簡響應式值容器與派生訂閱
- [scrollHide](../../ui/scrollHide/)：下滑隱藏、上滑顯示
- [scrollSpy](../../ui/scrollSpy/)：文件標題位置滾動監聽
- [store](../../ui/store/)：本機持久化鍵值讀寫
- [textFit](../../ui/textFit/)：離屏畫布測量與動態規劃字型大小自適應
- [textSegment](../../ui/textSegment/)：按詞和字素切分文本
- [wgpu](../../ui/wgpu/)：輕量 WebGPU 執行階段原語與共享著色器片段

## 測試與驗證

在倉庫根目錄執行 `bun test` 可運行全套測試，涵蓋：

- `$i18n` 編譯期重寫、依賴掃描、`demo/` 詞條邊界隔離與 `.nt` 校驗
- 無頭元件執行時期、零規則 Markdown/MathML 解析器與多語言實時切換
- 兩步分發建置（`dl` -> `pub` -> `add`）、CLI 流程與獨立靜態展示站建置

## 翻譯設定

執行 `webc tran` 或在建置命令中傳入 `--tran` 時，透過 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻譯 `.nt` 詞條與文件。

倉庫根目錄 [i18n.nt](../../i18n.nt) 範例：

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：待掃描翻譯目錄萬用字元
- `from`：來源語言代碼
- `to`：目標語言代碼清單，省略時翻譯至工具內建全部目標語言

各子包介面說明與命令列完整參數清單詳見 [CLI 文件](../../pkg/cli/i18n/zh/README.md)。

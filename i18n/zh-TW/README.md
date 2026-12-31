# WebC · 網頁元件框架

極簡無框架函數式網頁元件體系與多語言靜態建站工具鏈。

每個模組獨立目錄存放原始碼、樣式、多語言詞條與預覽入口，可構建為零 npm 依賴、可直接下載修改或透過線上地址匯入的原生 ESM 產物。

編譯器使用 [Yuku](https://www.npmjs.com/package/yuku) 識別並改寫 `$i18n` 呼叫。開發時以按鍵名稱取詞，發布時以按鍵索引取詞，切換語言時就地更新介面文字。

## 快速開始

安裝全域命令列工具（需先安裝 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

初始化站點、建立元件、本機預覽、按需匯入公共元件與構建靜態站：

```sh
# 在工作區目錄初始化新站點（並發克隆/更新 webc 與 skill 並自動軟鏈）
webc init my-site

# 建立新元件脚手架
webc new Alert

# 啟動展示站或單元件預覽（存取 http://127.0.0.1:3000）
webc dev
webc dev Copy

# 下載公共元件及其依賴至 ext/webc（不改 package.json）
webc add Copy Toast

# 兩步構建獨立元件包（dist/dl 可下載原始碼，dist/pub 線上匯入與 npm 套件）
webc dl
webc pub

# 構建並預覽靜態站點
webc site --preview
```

也可以在瀏覽器或前端程式碼中直接匯入第二步構建產物（純樣式元件僅作副作用匯入）：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

在 WebC 原始碼倉庫內開發時：

```sh
bun i
bun dev
bun test
```

## 文件導覽

快速上手：

- [建立與開發站點](./start/init.md)：安裝工具、初始化站點、目錄職責與本機開發命令
- [站點配置與文件組織](./start/site.md)：`site.nt` 路由、`index.nt` 與 `name.md` 分組及模板覆寫
- [元件複用與軟鏈管理](./start/add.md)：透過 `webc add` 軟鏈複用公共元件與傳遞依賴

元件開發：

- [元件開發流程](./guide/dev.md)：四層複用架構、腳手架建立、邏輯編寫與驗收流程
- [樣式與無縫設計規範](./guide/styl.md)：`Lg`/`Bg`/`Btn` 基礎體系、類名防衝突與液態玻璃規範
- [示範編寫與除錯指南](./guide/demo.md)：零後端預覽、按需多語言、熱更新與瀏覽器驗收清單
- [編譯期多語言與文件規範](./guide/i18n.md)：詞條格式、`$i18n` 巨集、動態資料源更新與 `webc tran` 自動翻譯
- [元件頁面](../../ui/)：瀏覽全部已發布模組與即時互動示範

構建與協作：

- [元件兩步分發與線上匯入](./ship/pack.md)：`webc dl`、`webc pub`、線上 URL 匯入與獨立詞條編譯
- [靜態站點構建與部署](./ship/deploy.md)：`page`、`s3`、`app` 三種模式、索引產生與提交前閘門
- [人工智慧協作與 Skill 規範](./ship/skill.md)：`webc.skill` 自動接入、規範清單與協作閉環

## 套件結構與目錄

- [@webc.site/3d](../../pkg/3d/)：WGSL 著色器壓縮器、Rspack 載入器與 WebGPU 驗證工具，詳見[三維工具文件](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/)：腳手架、除錯、翻譯、兩步分發、元件下載與建站命令列，詳見[命令列文件](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 語法樹編譯器、依賴掃描器與 `.nt` 語言包驗證器
- [@webc.site/pugc](../../pkg/pugc/)：Pug 同構模板編譯器，產生伺服器端 HTML 與瀏覽器端增量 DOM 模組
- [@webc.site/rsbuild](../../pkg/rsbuild/)：整合 Stylus 驗證、引導產生器與 `$i18n` 編譯轉換的 [Rsbuild](https://rsbuild.dev/) 外掛
- [@webc.site/site](../../pkg/site/)：基於 Pug 與 Markdown 的靜態站點與多語言分包引擎，詳見[站點構建介面](../../pkg/site/i18n/zh/README.md)

目錄職責：

- `ui/<模組名>/`：所有可獨立引用與下載的一等模組，分為純 JS 工具（小駝峰命名）、基礎樣式（大駝峰純樣式副作用入口）與互動/排版/三維元件（大駝峰，含 `demo/` 與 `i18n/<語言>/`）。完整清單見[元件頁面](../../ui/)。
- `site/`：展示站拼裝層，基於 [site.nt](../../site/site.nt) 與 Pug 模板裝配全站骨架與互動島。

## 面向人工智慧的 Skill 規範

共用規範倉庫 `webc.skill` 收錄針對程式設計代理的精煉規則。執行 `webc init my-site` 或在下游網站執行 `bun i`（觸發 `webc hook install`）都會並行克隆或更新上層目錄 `../webc` 與 `../skill`，並自動建立相對軟鏈。完整規範清單與協作流程請參閱[人工智慧協作與 Skill 規範](./ship/skill.md)。開發前在 WebC 根目錄執行 [`./misc/compList.js`](../../misc/compList.js) 查看現有組件。

## 測試與驗證

在倉庫根目錄執行 `bun test` 與 `bun run check`，涵蓋 `$i18n` 編譯期重寫、依賴邊界隔離、無頭元件執行時、Markdown/MathML 解析器、兩步分發構建與靜態站點構建。翻譯與部署用法詳見[編譯期多語言與文件規範](./guide/i18n.md)、[靜態站點構建與部署](./ship/deploy.md)與[命令列文件](../../pkg/cli/i18n/zh/README.md)。

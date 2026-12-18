# @webc.site/cli

`webc` 命令行工具，負責元件腳手架生成、熱更新除錯、兩步式獨立 Web 元件建置、零 npm 元件下載安裝、多語言翻譯編譯及靜態展示站建置。

各子命令同時作為模組按路徑匯出，可在 Node 或 Bun 腳本中以程式方式呼叫。

## 安裝

安裝全域命令行工具（需先安裝 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

建立並預覽單一元件或完整展示站：

```sh
# 在 ui/Alert 下生成元件、樣式、詞條與示範範本
webc new Alert

# 啟動全庫展示站開發伺服器
webc dev

# 啟動單一元件除錯伺服器
webc dev Copy
```

執行 `webc add api` 安裝站點請求、驗證碼和登入彈窗的預設設定。每個參與初始化的模組會保留自己的 `default.js`，本地修改後重複安裝會保留這些改動。使用 `--force` 會覆蓋本地修改。詳見 [全站初始化](https://webc.site/zh/ui/api)。

分兩步建置獨立元件，並下載到目標目錄。

```sh
# 第一步：將 ui/ 編譯為可讀、相對路徑、零 npm 依賴的可下載元件 (dist/dl)
webc dl

# 第二步：從 dist/dl 生成面向 CDN/npm 發布的壓縮與可線上 URL import 產物 (dist/pub)
webc pub

# 從預設 npm CDN 下載 Copy 及其依賴元件到 src/ui（不改 package.json）
webc add Copy

# 按需僅下載指定語言並自訂來源或輸出目錄
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

翻譯並建置展示站或語言包：

```sh
# 校驗 .nt 語法並透過 @i18n.site/sdk 執行增量翻譯
webc tran

# 僅編譯語言套件至 dist/i18n
webc i18n

# 建置獨立展示站（同步匯出 /c/ 線上元件包與依元件懶載入的示範語言包），可啟動本機預覽
webc site --preview
```

## 命令行參數

### `new <name>`

在指定元件目錄下生成純函式元件腳手架，同時建立 `i18n/<from>/README.md`、`i18n/<from>/_.nt`、`demo/_.js`、`demo/_.styl` 與 `demo/i18n/<from>/_.nt`。

- `<name>`：必填位置參數，元件名稱
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：源語言代碼，預設 `zh`

### `dev [comp]`

啟動單一元件隔離除錯或展示站開發伺服器。

- `[comp]`：可選元件名，省略時啟動整站展示服務
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--site-dir`：展示站原始碼目錄，預設 `site`
- `--conf, -c`：網站設定檔路徑，預設讀取 `<site-dir>/site.nt`
- `--from`：源語言代碼，預設 `zh`
- `--ext`：覆寫網站路由副檔名
- `--port`：Web 除錯埠位，預設 `3000`
- `--host`：監聽主機位址，預設 `127.0.0.1`

### `dl`

第一步建構：將元件目錄編譯為可讀、零 npm 依賴的獨立 ESM 目錄（`<Comp>/_.js`、`<Comp>/_.css`、`<Comp>/i18n/<lang>.js`、共享運行時 `_/` 與 `manifest.json`）。

- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：源語言代碼，預設 `zh`
- `--out`：輸出目錄，預設 `dist/dl`
- `--tran`：建構前先執行 `tran` 增量翻譯，預設 `false`

### `pub`

第二步建構：僅讀取 `dl` 輸出目錄，生成根目錄含壓縮 `<Comp>.js`（內聯 CSS、去重拆分 `svg/<hash>.js`、單元件目錄 `i18n/<Comp>/<lang>.js`）及 `dl/` 子目錄的雙層發布包。

- `--dl`：第一步建構結果目錄，預設 `dist/dl`
- `--out`：發布包輸出目錄，預設 `dist/pub`
- `--name`：生成的 `package.json` 包名，預設 `@webc.site/ui`
- `--ver`：指定包版本號，省略時讀取目前工作目錄 `package.json` 或回退 `0.1.0`

### `add <comp..>`

從第一步 `dl` 產物下載零 npm 元件與傳遞依賴至目標目錄，不修改宿主 `package.json`，並在輸出目錄維護 `cache.csv` 保護本地手改檔案（發現本地修改時預設跳過，不覆蓋）。

- `<comp..>`：必填位置參數，支援元件名（`Copy`）、包限定名（`@scope/pkg@ver/Comp`）或線上 URL
- `--from, --src`：元件來源，支援 npm 套件名稱、本機目錄或遠端 HTTP 位址，預設 `@webc.site/ui`
- `-o, --out`：目標寫入目錄，預設 `src/ui`
- `--lang`：指定下載的語言代碼清單（回退源語言始終保留；省略時下載全部可用語言）
- `--force`：存在本地手改檔案時強制覆蓋，預設 `false`

使用多語言的組件會透過相對引入依賴 `$i18n/_.js`。`webc dl` 會編譯組件入口、入口引用的輔助 JS 模組以及 `default.js` 中的 `$i18n` 宏。`webc add` 會自動安裝該模組，單獨安裝時請使用 `webc add '$i18n'`，發布到 CDN 後對應檔案為 `$i18n.js`。

### `site [mode]`

使用 `webc site app`、`webc site page` 或 `webc site s3` 選擇建置模式。省略時預設建置 `page`。倉庫內可以用 `bun site` 代替 `webc site`。

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` 適合手機 WebView。入口使用 `#/zh/doc/dev` 形式的路由。頁面資料、演示、詞條和程式碼依賴都會匯入同一個 JS。樣式隨包內嵌，使用系統字型。業務介面仍由應用程式提供。
- `page` 會將整個 `page/` 部署到站點根目錄。每個路由預設會生成目錄下的 `index.html`，存取 `/zh/doc/dev` 即可讀到預渲染文件。站內跳轉按需載入 JSON。保留 404、RSS、站點地圖、圖示及 `/c/` 元件包。
- `s3` 會先將 `assets/` 下的物件按 `mime.json` 標註的 Content-Type 上傳到獨立資源網域，再發布 `www/`。資源網域需允許主站跨域讀取，主站 Cookie 的作用域應排除資源網域。HTML 及 SEO 文件留在主站。

將發布設定寫入 `site/site.nt`，切換模式時只需傳入模式名稱。

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` 是三種模式共用的輸出根目錄。`ui_dir` 指定元件庫目錄，`from` 指定來源語言。
- `page.prefix` 指定資源路徑，預設為 `/a/`。改成 `/static/` 後，資源也會寫入 `page/static/`。
- `s3.prefix` 請填入獨立資源網域及路徑。發布前請替換範例網域。`s3.extensionless` 設為 `false` 可保留各類檔案原本的附檔名。
- 兩種網頁模式均可設定 `ext: .html` 保留頁面附檔名，並設定 `cdn_out` 指定單獨的資源輸出目錄。輸出目錄相對於工作目錄解析，建置時會被清理，請使用專用目錄。
- 在頂層設定 `tran: true` 可在建置前執行增量翻譯，預設為關閉。

`publish` 指向與 `site.nt` 同目錄的 JS 設定檔，在建置時載入。以下範例讓 Page 打包依賴，並讓 S3 從 jsDelivr 載入指定版本的 `icode`。若 Page 也使用相同的映射，請在匯出物件中新增 `page: { importmap }`。

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` 的鍵可精確匹配模組，也可用結尾帶有 `/` 的套件前綴匹配子路徑。前綴映射的值也必須以 `/` 結尾。省略映射時使用本地依賴打包。App 始終會打包依賴。
- 預設只會寫入磁碟。若要在建置時上傳，請為 JS 設定的 `s3` 新增 `async upload(key, buf, mime)`。將 `buf` 原樣寫入 `prefix + key` 對應的物件，Content-Type 設為 `mime`。建置器會等待上傳完成，上傳失敗時應拋出例外。返回值不參與命名。
- 資源名稱取自最終內容的雜湊值。建置器會先處理被引用的檔案，再重寫引用並計算上層檔案的雜湊值。區塊形成環狀引用時，建置會失敗並列出引用鏈。

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` 或 `-c` 用來指定站點設定檔，預設會讀取 `site/site.nt`。
- `--preview` 會在建置後啟動預覽服務，監聽地址由 `preview.host` 和 `preview.port` 決定。

### `i18n`

掃描目錄內全部元件詞條，編譯生成開發態按元件模組或生產態內容雜湊匯總語言包。

- `--dir`：掃描目錄陣列，預設 `['ui']`
- `--from`：回退源語言代碼，預設 `zh`
- `--mode`：編譯模式，支援 `prod` 與 `dev`，預設 `prod`
- `--suffix`：生產包文件名副檔名，設為空字串時輸出裸雜湊名，預設 `.js`
- `--out`：本地輸出目錄，預設 `dist/i18n`
- `--s3`：上傳生產語言包到物件儲存並將傳回連結寫入 `lang_map`，預設 `false`
- `--tran`：編譯前先呼叫 `tran` 翻譯詞條，預設 `false`
- `--include-demo`：是否包含 `demo` 目錄下的詞條，預設 `false`

### `tran`

先用 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) 校驗單層 `.nt` 語法與插值變數，再呼叫 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻譯詞條與文件。

- `--dir`：待翻譯目錄陣列，為空且存在 `i18n.nt` 時按設定檔規則執行
- `-c, --conf`：指定任務設定檔路徑
- `--from`：源語言代碼，預設 `zh`
- `-t, --to`：指定目標語言代碼陣列，支援逗號分隔或重複傳參
- `--api-conf`：模型介面設定檔路徑（預設讀取 `I18N_API_CONF` 或系統設定目錄 `i18n.site/api.nt`）
- `-j, --jobs`：全局翻譯並行上限
- `--theirs`：存在 Git 衝突標記時優先採用合入側，預設 `false`
- `--purge`：清空目標目錄譯文快取並退出，不請求翻譯介面，預設 `false`
- `--check`：翻譯前執行 `.nt` 結構校驗，可用 `--no-check` 跳過，預設 `true`
- `--plain`：強制逐行輸出翻譯進度，預設在終端自動更新進度列，預設 `false`
- `--quiet`：關閉即時翻譯進度輸出，預設 `false`
- `--retry`：部分檔案失敗時的自動補譯重試次數，預設為 `3`

## 程式設計介面

各子命令模組位於 `@webc.site/cli/cmd/`，預設導出的函數會接受選項物件，或依位置傳入參數；參數名稱為對應命令行選項的蛇形格式。

- `cmd/new.js`：`new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`，產生組件目錄並回傳其絕對路徑。
- `cmd/dev.js`：`dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`，預設 `comp` 為空、`port` 為 `3000`、`host` 為 `127.0.0.1`。回傳 `{ web, url }`；整站模式還會包含已規範化的 `conf`。
- `cmd/dl.js`：`dl({ ui_dir, cwd, from_lang, out, tran })`，預設輸出至 `dist/dl`，回傳 `{ out_dir, comp_li, manifest }`。
- `cmd/pub.js`：`pub({ dl_dir, cwd, out, name, version })`，預設從 `dist/dl` 讀取、輸出至 `dist/pub`，套件名稱為 `@webc.site/ui`，回傳 `{ out_dir, name, version, comp_li }`。
- `cmd/add.js`：`add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`，預設來源為 `@webc.site/ui`、輸出至 `src/ui`。`fetchFn` 可用來取代網路請求，`cdn_li` 則指定 CDN 主機清單。回傳 `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`。
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`，預設掃描 `['ui']`、模式為 `prod`、輸出至 `dist/i18n`，回傳 `{ manifest, lang_map, asset_li, diag_li }`。
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。當 `clear` 為真時，回傳 `{ cleared }`；否則回傳 SDK 的翻譯結果。`on_progress(ev)` 會接收進度事件，事件欄位包含 `kind`、`done`、`total`、`hit`、`fail`、`out` 和 `msg`。該模組也導出 `progressRender(plain, out)`，用於回傳進度呈現的回調函式。
- `cmd/site.js`：`site(cwd)` 會回傳已設定好翻譯回調與組件發布回調的網站建置任務，可繼續以鏈式方式設定並呼叫 `build()`。

選項預設值集中於 `@webc.site/cli/const.js`，包括 `DEFAULT_UI_DIR`、`DEFAULT_FROM`、`DEFAULT_OUT`、`DEFAULT_DL_OUT`、`DEFAULT_PUB_OUT`、`DEFAULT_DEST`、`DEFAULT_PKG`、`DEFAULT_SUFFIX` 與 `DEFAULT_RETRY`。

## 設定檔

### 翻譯任務設定 `i18n.nt`

執行 `webc tran` 且未指定 `--dir` 時，在工作目錄尋找 `i18n.nt`：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：待掃描的 `i18n` 目錄路徑或通配模式
- `from`：源語言代碼
- `to`：目標語言代碼清單，省略時翻譯至全部支援語言

模型介面設定 `api.nt`、術語表 `i18n.term.nt` 與翻譯快取機制由 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 統一管理。

### 物件儲存上傳環境變數

執行 `webc i18n --s3` 時，會透過 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 以內容雜湊值上傳語言套件，並使用 `--suffix` 決定寫入帶副檔名的物件還是無副檔名的物件。

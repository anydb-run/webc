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

兩步建構零 npm 依賴獨立元件，並下載到目標目錄：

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

### `site`

建置可發布的靜態元件展示站，輸出多語言 HTML、`/ls/<lang>.json`、元件獨立示範語言包 `/i18n/demo/<Comp>/<lang>.js` 與 `/c/` 線上元件發布包。

- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--site-dir`：展示站原始碼目錄，預設 `site`
- `--conf, -c`：網站設定檔路徑，預設讀取 `<site-dir>/site.nt`
- `--from`：源語言代碼，預設 `zh`
- `--ext`：路由連結副檔名（如 `.html` 或空字串）
- `--out`：輸出目錄，預設 `dist/site`
- `--suffix`：內容雜湊語言包文件名副檔名，預設 `.js`
- `--s3`：將主網站生產環境語言包透過 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 上傳至物件儲存，預設 `false`
- `--tran`：建置前先執行 `tran` 增量翻譯（存在根目錄 `i18n.nt` 時按其規則全量翻譯），預設 `false`
- `--preview`：建置後啟動本機 HTTP 預覽服務（含 404 回退），預設 `false`
- `--port`：本地預覽埠，預設 `4173`
- `--host`：本地預覽主機位址，預設 `127.0.0.1`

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

開啟 `--s3` 時，透過 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 按內容雜湊上傳語言包，使用 `--suffix` 決定寫入帶副檔名物件還是無副檔名物件。

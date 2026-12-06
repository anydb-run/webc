# @webc.site/cli

`webc` 命令行工具，負責元件腳手架生成、熱更新除錯、兩步式獨立 Web 元件建構、零 npm 元件下載安裝、多語言翻譯編譯及 Web 與 Lynx 生產打包。

各子命令同時作為模組按路徑匯出，可在 Node 或 Bun 腳本中以程式方式呼叫。

## 安裝

安裝全域命令行工具（需先安裝 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

建立並預覽單一元件或完整展示站：

```sh
# 在 ui/Alert 下生成元件、樣式、詞條與預覽範本
webc new Alert

# 啟動全庫展示站開發伺服器
webc dev

# 啟動單元件除錯伺服器，並附帶 Lynx bundle 服務與桌面容器
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

翻譯並建構整站或雙端應用：

```sh
# 校驗 .nt 語法並透過 @i18n.site/sdk 執行增量翻譯
webc tran

# 僅編譯雙端語言包到 dist/i18n
webc i18n --target all

# 編譯語言包並建構 Web 與 Lynx 生產產物
webc build --target all

# 建構獨立展示站（同步匯出 /c/ 線上元件包），可同時啟動本地預覽服務
webc site --preview
```

## 命令行參數

### `new <name>`

在指定元件目錄下生成純函數式元件腳手架。

- `<name>`：必填位置參數，元件名稱
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：源語言代碼，預設 `zh`

### `dev [comp]`

啟動單元件或全展示站開發伺服器。

- `[comp]`：可選元件名，省略時啟動整站展示服務
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：源語言代碼，預設 `zh`
- `--port`：Web 除錯埠，預設 `3000`（Lynx 服務使用 `port + 1`）
- `--host`：監聽主機位址，預設 `127.0.0.1`
- `--lynx`：同時啟動 Lynx 編譯開發伺服器與 `/_webc_reload` 自動刷新通道，預設 `false`
- `--desktop`：開啟 Lynx 除錯並啟動 `desktop/lynxtron` 桌面除錯宿主，預設 `false`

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
- `--from`：元件來源，支援 npm 包名、本地目錄或遠端 HTTP 位址，預設 `@webc.site/ui`
- `-o, --out`：目標寫入目錄，預設 `src/ui`
- `--lang`：指定下載的語言代碼清單（回退源語言始終保留；省略時下載全部可用語言）
- `--force`：存在本地手改檔案時強制覆蓋，預設 `false`

### `site`

建構可發布的靜態元件展示站，在各語言下輸出元件清單 JSON 與 Markdown 文件，並在 `/c/` 掛載獨立發布包（含 `/c/dl/`）。

- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--site-dir`：展示站原始碼目錄，預設 `site`
- `--from`：源語言代碼，預設 `zh`
- `--out`：輸出目錄，預設 `dist/site`
- `--suffix`：內容雜湊語言包文件名副檔名，預設 `.js`
- `--s3`：將生產語言包透過 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 上傳至物件儲存，預設 `false`
- `--tran`：建構前先執行 `tran` 增量翻譯，預設 `false`
- `--preview`：建構後啟動本地 HTTP 預覽服務（含 SPA 回退），預設 `false`
- `--port`：本地預覽埠，預設 `4173`
- `--host`：本地預覽主機位址，預設 `127.0.0.1`

### `i18n`

掃描目錄內全部元件詞條，編譯生成開發態按元件模組或生產態內容雜湊匯總語言包。

- `--dir`：掃描目錄陣列，預設 `['ui']`
- `--from`：回退源語言代碼，預設 `zh`
- `--target`：編譯目標，支援 `web`、`lynx` 或 `all`，預設 `web`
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

### `build`

執行生產語言包編譯、`$i18n` 抽象語法樹替換與 Rsbuild 雙端建構。

- `--entry`：入口檔案路徑，省略時自動尋找首個元件下的 `demo/_.js` 或 `_.js`
- `--dir`：詞條掃描目錄陣列，預設 `['ui']`
- `--from`：源語言代碼，預設 `zh`
- `--target`：建構目標，支援 `web`、`lynx` 或 `all`，預設 `web`
- `--suffix`：生產語言包副檔名，預設 `.js`
- `--out`：輸出根目錄，預設 `dist`
- `--s3`：將語言包上傳到物件儲存並將線上 URL 注入入口設定，預設 `false`
- `--tran`：建構前自動執行 `tran`，預設 `false`
- `--desktop`：同步建構 Lynx 產物並將 `main.lynx.bundle` 複製到 `desktop/lynxtron`，預設 `false`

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

# @webc.site/cli

`webc` 命令列工具，負責元件腳手架生成、熱更新除錯、兩步式獨立 Web 元件建置、基於 Git 與相對路徑軟連結的元件同步、多語言翻譯編譯及靜態展示站建置。

建置腳本透過 `@webc.site/site` 使用網站介面。專案檢查設定從 `@webc.site/cli/knip.js` 引入。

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

兩步建置獨立元件，或從父目錄的 `webc` 倉庫同步軟連結元件。

```sh
# 第一步：將 ui/ 編譯為可讀、使用相對路徑、保留必要外部依賴的可下載組件 (dist/dl)
webc dl

# 第二步：從 dist/dl 生成面向 CDN/npm 發布的壓縮與可線上 URL import 產物 (dist/pub)
webc pub

# 在父目錄克隆或更新 ../webc，掃描專案引用並把元件及其傳遞依賴軟連結到 ext/webc
webc add

# 顯式軟連結指定元件，或跳過 git pull 複用本地倉庫
webc add Copy --no-pull
```

翻譯並建置展示站或語言包：

```sh
# 校驗 .nt 語法並透過 @i18n.site/sdk 執行增量翻譯
webc tran

# 僅編譯語言套件至 dist/i18n
webc i18n

# 建置並預覽靜態網站
webc site --preview
```

## 命令行參數

### 建立網站

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

使用 `--local /path/to/webc` 連結本機工具套件。組件從同一份原始碼建立軟連結；離線時執行 `bun run add --no-pull`。需要組件清單與詳細頁面時，在 `--pages` 中加入 `ui`。新組件預設為草稿，可先用 `webc dev Alert` 進行除錯。

### `new <name>`

首字母決定腳手架類型。已有目錄不會被覆蓋。

- `webc new motionCurve` 使用小駝峰命名，生成純腳本入口 `_.js` 和暫緩發布的 `i18n/<from>/README.md`。
- `webc new Alert` 使用大駝峰命名，生成元件入口、樣式、說明文件、元件詞條和獨立演示。

- `<name>`：必填位置參數，元件名稱
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：來源語言，預設沿用站點的 `from`，未配置時用 `zh`
- `--cat`：寫入 `site/compGroup.js` 的分類名。預設將小駝峰工具歸入 `cat_js`，大駝峰元件歸入 `cat_ui`。`.api` 適配器跟隨同名元件。

### `check`

`webc check` 與提交鉤子共用樣式單位、程式碼規範、元件依賴、軟連結與 Knip 檢查。元件展示站會檢查公開元件及其演示是否依賴草稿。新建與檢查元件時皆讀取 `site/compGroup.js` 中的 `GROUP_LI` 陣列，註解中的名稱不視為登記。

- `import-cycle` 列出由靜態匯入與再匯出所形成的閉環。動態匯入、`require` 呼叫以及依原文或位址讀取的資源不參與判斷。
- `import-layer` 指出跨層引用。元件不能引用網站、後端或建置工具；網站不能直接引用後端；工具套件不能引用網站專案或後端。動態匯入也遵守這些邊界。

專案根目錄的 `knip.config.js` 從 `@webc.site/cli/knip.js` 引入共享配置。`siteKnip(import.meta.dirname)` 登記實際存在的構建入口和路由啟用的檢視。Knip 透過 `package.json` 中的 `bun test` 識別測試。啟用元件展示後才把元件與示範入口列為獨立模組。工具函式仍須有實際呼叫方。

### `dev [comp]`

啟動單組件隔離除錯或展示網站開發伺服器。未傳入 `--from` 時沿用網站源語言，獨立組件庫預設使用 `zh`。

- `[comp]`：可選元件名，省略時啟動整站展示服務
- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--site-dir`：展示站原始碼目錄，預設 `site`
- `--conf, -c`：網站設定檔路徑，預設讀取 `<site-dir>/site.nt`
- `--from`：來源語言，預設沿用站點的 `from`，未配置時用 `zh`
- `--port`：Web 除錯埠位，預設 `3000`
- `--host`：監聽主機位址，預設 `127.0.0.1`

### `dl`

依源語言的 `i18n/<from>/README.md` 判斷發布狀態。`publish: false` 的組件不進入下載套件。公開組件直接或間接依賴草稿時，指令會在清理輸出目錄前報錯並列出依賴鏈。

將可發布組件編譯為可讀、保留必要外部依賴的獨立 ESM 目錄（`<Comp>/_.js`、`<Comp>/_.css`、`<Comp>/i18n/<lang>.js`、共用執行時環境 `_/` 與 `manifest.json`）。

- `--ui-dir`：元件庫根目錄，預設 `ui`
- `--from`：來源語言，預設沿用站點的 `from`，未配置時用 `zh`
- `--out`：輸出目錄，預設 `dist/dl`
- `--tran`：建構前先執行 `tran` 增量翻譯，預設 `false`

### `pub`

依 `dl/manifest.json` 的檔名與摘要讀取下載套件，忽略清單外檔案。缺檔案、路徑無效或摘要不符時終止。產生根目錄含壓縮版 `<Comp>.js`（內嵌 CSS、去重拆分 `svg/<hash>.js`、單組件目錄 `i18n/<Comp>/<lang>.js`）及 `dl/` 子目錄的雙層發布套件。

- `--dl`：第一步建構結果目錄，預設 `dist/dl`
- `--out`：發布包輸出目錄，預設 `dist/pub`
- `--name`：生成的 `package.json` 包名，預設 `@webc.site/ui`
- `--ver`：指定包版本號，省略時讀取目前工作目錄 `package.json` 或回退 `0.1.0`

### `add [comp..]`

在宿主專案父目錄自動克隆或快進拉取 `webc` 倉庫（預設 `../webc`），掃描專案原始碼、配置的樣式和啟用的內建檢視，將所需元件及其傳遞相依以相對路徑軟連接至 `site.nt` 的 `ext` 目錄。清理軟連接時使用同一組入口。工作區存在未提交變更時跳過拉取。拉取失敗會報錯，可用 `--no-pull` 顯式選用本地副本。

- `[comp..]`：可選位置參數；省略時自動掃描專案引用，指定時按給定元件及其傳遞依賴建立軟連結
- `--ext, --out`：目標目錄，覆蓋站點的 `ext`，未配置時用 `ext/webc`
- `--from`：直接指定本地 `ui` 目錄，跳過 `git clone` 與 `git pull`
- `--repo`：複製 `webc` 時使用的 Git 儲存庫位址，預設 `https://atomgit.com/anydb/webc.git`
- `--site-dir`：用於掃描啟用內建檢視的站台設定與入口目錄，預設 `site`
- `--pull` / `--no-pull`：父目錄已存在 `webc` 儲存庫時是否執行 `git pull`，預設 `true`
- `--list`：列出已建立軟連結的元件與狀態
- `--check`：校驗是否存在懸空、錯誤或衝突的軟連結，異常時以非零狀態碼結束
- `--prune`：清除不再被專案原始碼或傳遞性依賴引用的軟連結

使用多語言的元件會透過相對匯入依賴 `$i18n/_.js`。`webc dl` 會編譯元件入口、入口引用的輔助 JS 模組與 `default.js` 中的 `$i18n` 巨集。`webc add` 會自動連結該模組及其傳遞性依賴，單獨連結時使用 `webc add '$i18n'`，發布至 CDN 後對應 `$i18n.js`。

### `site [mode]`

使用 `webc site app`、`webc site page` 或 `webc site s3` 選擇建置模式。省略時預設建置 `page`。倉庫內可以用 `bun site` 代替 `webc site`。

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` 適合手機 WebView。入口使用 `#/zh/doc/dev` 形式的路由。頁面資料、演示、詞條和程式碼依賴都會匯入同一個 JS。樣式隨包內嵌，使用系統字型。業務介面仍由應用程式提供。
- `page` 將整個 `page/` 部署到網站根目錄。伺服器需將 `/zh/doc/dev` 映射到 `/zh/doc/dev.html`。站內跳轉按需載入 JSON。保留 404、RSS、網站地圖與圖示。僅啟用組件展示且有可發布組件時產生 `/c/` 組件套件。
- `s3` 僅在記憶體中建置。資源網域提供雜湊資源及 `<hash>.md` 本文，主站提供網頁、索引與站點地圖。資源網域需允許主站跨網域讀取。首頁使用 `index.html`，其他頁面直接使用 `zh`、`zh/doc/dev` 等物件鍵。舊連結 `/zh/` 以 301 跳轉至 `/zh`，保留查詢參數。

兩種線上模式都會在網站根目錄發布 [llms.txt](https://llmstxt.org/) 和 `sitemap.xml`。模型會從 `/llms.txt` 選擇語言，再從 `/zh/llms.txt` 查找對應的 Markdown 正文。搜尋引擎只需提交 `/sitemap.xml`，它會列出各語言的 gzip 分片。`page` 的正文位址格式為 `/zh/doc/dev.md`，`s3` 的正文位址則由 `s3.prefix` 與檔名組成。請確保正文可公開讀取。

將發布設定寫入 `site/site.nt`，其中 `url` 用於生成規範地址和索引中的絕對連結。

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` 指定 `page` 和 `app` 的輸出根目錄。`from` 指定掃描頁面和翻譯時使用的來源語言。
- `lang.default` 是訪客語言未匹配時使用的語言，預設為 `en`，必須是網站支援的語言；`lang.order` 指定語言選單優先順序。
- 已發布頁面的譯文缺失、為空或被標為草稿時，建置會一次列出所有缺失項，保留上一次的發布目錄。
- `page.prefix` 指定資源路徑，預設為 `/a/`。改成 `/static/` 後，資源也會寫入 `page/static/`。
- `s3.prefix` 請填入獨立資源網域及路徑。發布前請替換範例網域。`s3.extensionless` 設為 `false` 可保留各類檔案原本的附檔名。
- `page` 可設定 `cdn_out` 指定獨立的資源輸出目錄。輸出目錄相對於工作目錄解析。請使用專用目錄，建置成功後會整體替換。
- 在頂層設定 `tran: true` 可在本地建置前執行增量翻譯。S3 模式只讀取現有譯文。

《publish.js》與《site.nt》位於同一目錄，在構建時載入。下面的範例讓 Page 打包依賴，讓 S3 從 jsDelivr 載入指定版本的 `lang`。若 Page 也使用相同的映射，在匯出物件中增加 `page: { importmap }`。

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` 的鍵可精確匹配模組，也可用結尾帶有 `/` 的套件前綴匹配子路徑。前綴映射的值也必須以 `/` 結尾。省略映射時使用本地依賴打包。App 始終會打包依賴。
- 在 `publish.js` 中設定 `s3.publish(assets, pages)`。建置器在記憶體中收集完整清單，等待發布回呼完成。兩組物件均以路徑為鍵，以 `[Buffer, MIME 類型]` 為值。未設定回呼時僅建置。
- S3 依語言產生並壓縮 HTML。頁面透過固定的 `/B.js` 載入樣式、匯入對應與業務腳本。多語言連結寫入網站地圖。
- 發佈時依物件類型設定 `Content-Type`。先上傳雜湊資源。首次接入時先撰寫 `B.js`，再撰寫一般頁面和首頁。後續發佈在首頁之後切換 `B.js`。為 `/B.js` 設定 `Cache-Control: no-store`，並讓 CDN 和服務工作執行緒略過快取。
- `webc site s3 --preview` 直接從記憶體提供頁面與靜態資源，略過發布回呼。除根路徑外，末尾帶斜線的地址以 301 轉至無尾斜線的地址，並保留查詢參數。
- 資源名稱取自最終內容的雜湊值。建置器會先處理被引用的檔案，再重寫引用並計算上層檔案的雜湊值。區塊形成環狀引用時，建置會失敗並列出引用鏈。

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` 或 `-c` 用來指定站點設定檔，預設會讀取 `site/site.nt`。
- `--preview` 會在建置後啟動預覽服務，監聽地址由 `preview.host` 和 `preview.port` 決定。

### `i18n`

正式構建按來源語言說明篩選本地與外部元件，掃描專案根目錄時同樣排除草稿。顯式指定草稿目錄會報錯。開發詞典可包含草稿，不能上傳。命令輸出語言與檔案名的映射。

- `--dir`：掃描目錄陣列，預設 `['ui']`
- `--from`：來源語言，預設沿用站點的 `from`，未配置時用 `zh`
- `--mode`：編譯模式，支援 `prod`、`comp` 與 `dev`，預設 `prod`
- `--suffix`：生產包文件名副檔名，設為空字串時輸出裸雜湊名，預設 `.js`
- `--out`：本機輸出目錄，開發模式預設為 `.cache/i18n`，其他模式預設為 `dist/i18n`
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

執行 `webc i18n --s3` 時，會透過 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 以內容雜湊值上傳語言套件，並使用 `--suffix` 決定寫入帶副檔名的物件還是無副檔名的物件。

# 網站建置介面

將 Markdown 文件與元件範例建置成多語靜態網站或離線應用程式。線上網站提供預先渲染的頁面、依需載入的互動元件、可供模型讀取的文件索引與壓縮網站地圖。

從 `@webc.site/site` 匯入 `init`，並傳入專案根目錄。每次呼叫 `init(cwd)` 都會建立一個獨立的工作。依需呼叫 `setXxx` 後，執行 `await job.build()`。預設會讀取 `site/site.nt`，建置模式為 `page`。所有設定方法都會回傳目前的工作，因此可以串聯呼叫。

## 使用方式

範例取自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js)：

```js
import { init } from '@webc.site/site'

// 建置靜態頁面輸出，不執行翻譯與歷史記錄寫入
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## 工作方法

### 輸入與建置模式

- `init(cwd = process.cwd())` 會建立一個獨立的建置工作。
- `setConf(path)` 指定網站設定檔案；省略時會讀取 `site/site.nt`。
- `setSiteDir(dir)` 指定網站目錄，預設為 `site`。
- `setUiDir(dir)` 指定元件目錄，預設為 `ui`。
- `setFromLang(lang)` 指定來源語言；省略時會使用設定中的 `from` 或 `zh`。
- `setMode(mode)` 選擇 `page`、`app` 或 `s3`，預設為 `page`。
- `setOut(dir)` 設定 `page` 與 `app` 的輸出根目錄。建置時寫入同級暫存目錄，頁面、資源與元件包都完成後才替換 `<out>/<mode>`。獨立資源目錄一併切換，切換失敗時回滾。S3 模式不會建立或清理輸出目錄。
- `setCacheDir(dir)` 指定快取根目錄，預設為 `.cache/webc-site`。
- `setImportmap(enable = true)` 控制是否使用設定中的匯入對應，預設為啟用。
- `setExtensionless(enable)` 控制是否省略靜態資源的副檔名；省略時會使用設定中的值，`s3` 模式預設會省略。
- `setTran(enable)` 控制建置前是否呼叫翻譯回呼。S3 模式預設跳過翻譯，其他模式讀取設定中的 `tran`。
- `setWriteHistory(enable = true)` 控制是否寫入頁面歷史。S3 模式始終唯讀歷史。

### 靜態資源

- `setCdnOut(dir)` 設定本機建置的資源輸出目錄。
- `setCdnPrefix(prefix)` 設定資源位址的字首，並會自動補全結尾的斜線。
- `setSuffix(suffix)` 指定統一的副檔名；`setJsSuffix`、`setCssSuffix`、`setJsonSuffix`、`setWoff2Suffix`、`setSvgSuffix`、`setPngSuffix` 與 `setBinSuffix` 可分別覆寫對應的資源類型。
- `setEmit(emit)` 自訂靜態資源寫入。回呼接收 `(buf, kind, ext, hash)` 並回傳資源金鑰。Markdown 金鑰須保留 `.md` 副檔名。
- `setS3Hooks(false)` 讓外部發布器接管兩組物件，跳過設定中的發布回呼。
- `setConcurrency(n = 16)` 限制自訂資源寫入回呼的併發數。內建的記憶體與磁碟寫入直接執行。

### 預覽與回調

- `setPreview(enable)` 建置結束後啟動本機預覽服務。
- `setHost(host)` 與 `setPort(port)` 指定預覽服務的監聽位址與埠；省略時會使用設定中的 `preview.host` 與 `preview.port`。
- `setTranslate(translate)` 註冊翻譯函式。啟用翻譯時，會在建置前呼叫 `translate(conf)`。
- `setPublish(publish)` 註冊元件發布函式。僅當 `page` 啟用元件檢視且有正式元件時，呼叫 `publish(conf, comp_li, version, dict_map)`。請寫入本次任務的 `conf.out_dir`。`dict_map` 依元件目錄提供已解析的詞典。

## 外部發布

從 `@webc.site/site` 匯入 `release`。用 `const [url, compile] = release(cwd)` 讀取網站位址，匹配資源網域後呼叫 `await compile(cdn_prefix, progress)`。可選的 `progress` 接收階段名稱與數量。

兩步共用同一次讀取的 `site.nt`。建構器回傳 `[assets, pages, lang_li]`，由呼叫方負責上傳，並跳過網站的發布回調。

## 建置結果

路由、演示與詞典共用發布範圍。展示站從正式元件與網站入口掃描，業務站只沿網站引用收集元件。直接或間接引用草稿時會報出依賴鏈。伺服器端渲染與元件分發共用同一組詞典。生產建構直接將入口原始碼提供給打包器，從入口依賴圖讀取腳本與樣式。只有開發服務與 `webc gen` 會寫入 `site/.gen`。

`page` 與 `s3` 共用圖示、靜態檔案與服務執行緒腳本的生成流程。靜態檔案與設定中的樣式一併檢查，指向草稿資源的符號連結會中止建構。磁碟建構直接複製一般靜態檔案，生成的圖示只寫入輸出目錄。`page` 的元件包直接使用記憶體中的下載清單與檔案。一般業務站不會生成元件目錄或演示入口。`app` 逐語言序列化頁面資料，打包結束後再將資料作為參數寫入離線腳本，避免打包器解析整站頁面資料。

`await job.build()` 會回傳本次建置的摘要：

- `mode`：目前的建置模式。
- `page` 和 `app` 回傳 `out_dir` 與 `cdn_out_dir`。
- S3 模式回傳 `s3: [assets, pages]`。兩者分別對應獨立資源網域與主站，依物件鍵儲存 `[Buffer, MIME 類型, 完整摘要?]`。內建資源寫入器提供完整摘要供發布器複用，頁面與自訂寫入結果的摘要則由發布器計算。首頁鍵為 `index.html`，語言首頁與文件鍵形如 `zh`、`zh/doc/dev`，類型為 `text/html; charset=utf-8`。
- `comp_li`：參與建置的元件名稱清單。
- `lang_li`：依語言選單順序排列的本站語言列表。
- `route_li`：頁面輸出路徑清單，不含語言字首。
- `lang_hash_li`：每種語言的 `[i18n_hash, data_hash]` 資源雜湊清單。
- `cdn_prefix` 是腳本、資料、詞典與字型共用的資源位址前綴。
- `font_math_key`：包含公式頁面的數學字型位址；不含公式時為空字串。
- `emit_cnt` 與 `dedup_cnt`：寫入與去重後的資源數量。
- `page_count`：規範頁面的數量，不含語言副本與重新導向頁面。
- `any_math`：是否存在需要載入數學字型的頁面。
- `favicon_generated`：本次是否重新生成了網站圖示。
- 啟用預覽時會額外回傳 `url` 與 `server`，並可使用 `server.stop()` 關閉服務。

## 網站設定

預設設定取自 `site/site.nt`。基本欄位如下：

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` 是網站根位址；`name` 與 `author` 用於頁面的資訊。
- `from` 指定來源語言。建置器會從該語言的目錄中搜尋頁面、讀取發布狀態，並記錄原文的修改時間。
- `lang.default` 指定存取者沒有匹配語言時使用的語言，預設 `en`，必須在站台語言清單中。存取不帶語言前綴的頁面時，先比對已儲存的選擇，再比對瀏覽器語言，最後使用 `lang.default`。
- `lang.order` 依清單順序指定置頂語言。上例將英語和簡體中文置頂，同一語言只能指定一次，未啟用的語言會略過。
- 其餘語言依內建順序排列，自訂語言依代碼排在最後。省略 `lang.order` 時，全部語言沿用內建順序。建置器直接產生已排序的 `LANG_LI`，排序不變更 `lang.default`。
- `out` 指定輸出根目錄。
- `li` 按照書寫順序設定頂部列的外部連結。鍵名以小寫字母開頭，可包含小寫字母、數字、連字符和下劃線，對應 [LinkMenu](https://webc.site/zh/ui/LinkMenu) 的圖示類別名稱。值為完整的 HTTP 或 HTTPS 位址。留空時會隱藏入口，僅有一項時則直接開啟連結。
- 範本、詞典、入口與歷史記錄分別位於網站目錄下的 `pug/`、`i18n/`、`entry/`、`history.csv`。
- `doc_comp` 指定 Markdown 文件使用的元件，預設為 `Code`、`H1`、`Md`、`O`。
- `css` 是全域樣式表清單；`app` 模式會忽略此設定。
- `math.font` 是用於載入包含公式頁面的字型樣式表，`md` 則控制文件連結、目錄與圖片的基礎位址，以及外部連結是否在新視窗開啟。
- `favicon` 控制網站圖示的來源檔案、底色、留白、名稱與主題色，`app` 模式不會產生圖示。
- `preview.host` 與 `preview.port` 是預覽服務的預設值。
- 預設使用內建 `pug/404.pug` 與 `view/http404.js` 渲染 404 頁面，可在本機 `site/pug/404.pug` 或 `site/view/http404.js` 覆寫，也可在 `site.nt` 設 `not_found: false` 關閉。

### 目標配置與發布

`page`、`app`、`s3` 段分別覆蓋對應模式的設定，站點目錄下的 `publish.js` 預設匯出 `{ page, app, s3 }` 物件，合併到對應目標設定上。

- `prefix` 設定靜態資源位址的前綴，`page` 預設為 `/a/`，`s3` 則必須設定為與網站不同來源的位址。
- `cdn_out` 設定本機資源目錄，僅本機輸出使用。`suffix` 設定資源副檔名。Markdown 始終保留 `.md`。
- `extensionless` 控制是否省略資源副檔名。
- `importmap` 設定外部依賴的映射。名稱與位址必須都以 `/` 結尾，或都不以 `/` 結尾。`app` 模式必須預先打包所有依賴，不得保留匯入映射。
- 在 `publish.js` 中設定 `s3.publish(assets, pages)`。建置器在記憶體中收集完整清單，等待發布回呼完成。兩組物件均以路徑為鍵，以 `[Buffer, MIME 類型]` 為值。未設定回呼時僅建置。
- S3 依語言生成並壓縮 HTML。多語系連結寫入站台地圖。
- 首屏圖形維護在 [wait.svg](../../src/svg/wait.svg)。建置時只內嵌一份 SVG，`.W:before` 和 `.W:after` 共用同一個 `data:` 地址，無需額外請求圖片。兩層圓環以不同速度旋轉，讓內緣呈現流動感。修改圖形會改變所有使用它的 HTML。
- 固定入口 `/B.js` 先註冊匯入映射，再並發載入樣式與模組腳本。全部請求結束後移除 `body` 的 `W` 類別。系統設定為減少動態效果時圖形靜止，禁用腳本時直接顯示靜態正文。
- 發布時依對象類型設定 `Content-Type`。先上傳雜湊資源。首次接入時先寫入 `B.js`，再寫入一般頁面與首頁。後續發布於首頁之後切換 `B.js`。為 `/B.js` 設定 `Cache-Control: no-store`，並讓 CDN 與服務工作執行緒略過快取。
- `webc site s3 --preview` 直接從記憶體提供頁面與靜態資源，跳過發布回呼。除根路徑外，結尾帶斜槓的位址以 301 重定向至無結尾斜槓的位址，並保留查詢參數。

### 導航與路由

站內跳轉依路由確定所需側邊欄，正文與側邊欄並行讀取。相同地址的側邊欄與搜尋共用途中請求，最後一個讀取方離開後才中斷請求。離線應用直接讀取內嵌資料。

`nav` 與 `route` 都以輸出路徑 `out` 為鍵；`nav` 中的條目按書寫順序出現在頂欄，高亮匹配取 `out` 的靜態前綴（如 `doc/{path}` 匹配 `doc` 與 `doc/*`）。帶佔位符的 `nav` 條目必須顯式指定 `href`（例如 `href: doc`）。

每項支援的欄位如下：

- `i18n`：僅 `nav` 使用，對應翻譯鍵，預設取 `out`。
- `href`：僅 `nav` 使用，導覽連結目標輸出路徑，預設取 `out`。
- `src`：來源檔案模板，支援 `{lang}`、`{name}` 與 `{path}`。省略時視為只有輸出的虛擬頁面。
- `view`：渲染檢視名稱，預設 `doc`。
- `ignore`：要忽略的檔案名稱或相對路徑清單。
- `rss`：設為 `true` 時加入預設 RSS，也可填入頻道名稱。
- `back`：返回目標，包含 `out`、翻譯鍵 `i18n` 和 `mode`（`all` 或 `mob`）。
- `href_base`、`dir_base`、`img_base`：覆寫文件連結、目錄與圖片的基準位址。
- `ext_blank`：覆寫是否讓外部連結在新視窗開啟。

文件路由統一使用 `doc/{path}` 與 `href: doc`：

- `README.md` 會歸併到目錄路由（根目錄 `README.md` 輸出為 `doc`，子目錄 `<dir>/README.md` 輸出為 `doc/<dir>`）。
- 只要網站定義了包含 `{lang}` 的 `doc/*` 路由，就必須在 `<doc_root>/index.nt` 中宣告非空的側欄順序（支援平鋪列表或巢狀對應，條目可省略 `.md` 後綴）。缺失或為空時會直接中止建置。
- `index.nt` 省略 `README` 時，文件首頁 `doc` 仍固定排在最前；未列入的頁面按路徑字母序追加在末尾。
- 子目錄中的 `name.md` 若去掉 frontmatter 後只包含一個一級標題（`# 標題`），會作為該目錄的分組標籤，不產生獨立頁面；譯文缺失時回退到源語言標題。包含正文的 `name.md` 仍按普通頁面處理。

頁面按輸出路徑穩定排序，同一輸出僅保留首個匹配來源。

- 發布時，原文頭部的 `publish: false` 會排除對應路由、元件、詞典與多語言索引。公開元件或其演示直接或間接引用草稿時，建置會列出相依鏈並停止。
- 已發布頁面的譯文缺失、為空或個別標為草稿時，建置會彙整報錯並保留原發布目錄。詞典缺詞也會阻止發布。
- 開發模式（`webc dev`）：標為 `publish: false` 的頁面與元件仍展示簡介、正文與示範，並在卡片與標題處標註「未發布」標籤，但不進入 `llms.txt`、`sitemap.xml` 與 RSS。缺失譯文不影響瀏覽已有語言，存取未翻譯的文件或部落格語言路徑時回傳 404。

## 多語索引

在 `site.nt` 中把 `url` 設為正式站點的完整位址，例如 `https://webc.site`。`page` 和 `s3` 都在主站發布語言索引和網站地圖。開發伺服器採用 `page` 的路徑。離線應用只輸出 `index.html` 和 `app.js`。

- `/llms.txt` 會按語言列出索引入口，預設訪問語言會排在首位。
- `/zh/llms.txt` 會按文件、部落格與元件進行分組，列出標題、簡介與 Markdown 位址。其他語言會將 `zh` 換成對應的語言代碼。
- `/sitemap.xml` 是提交給搜尋引擎的總索引。每種語言都會從 `/zh/sitemap.xml.gz` 類型的檔案開始，當網址超過 50,000 個，或解壓後的檔案超過 50 MiB 時，就會繼續產生 `sitemap-2.xml.gz` 等分片。部署時請原樣提供 gzip 檔案，避免再次壓縮。
- 每條站台地圖記錄只收錄規範網頁位址，列出可用譯文和指向 `lang.default` 的 `x-default`。原文有歷史記錄時寫入 `lastmod`。譯文沒有獨立修改記錄，省略該欄位。

### Markdown 正文

只有帶源檔案的頁面才匯出正文。建置會去掉標頭原數據，倉庫檔案與圖片共用 `md` 的基準位址。

- `page` 直接提供 `/zh/index.md`、`/zh/doc/dev.md` 等檔案。正文之間可以透過這些路徑互聯。
- S3 模式將正文置於資源集合中，鍵名為 `<hash>.md`，類型為 `text/markdown; charset=utf-8`。建置器先確定正文位址，再生成引用該位址的頁面與索引。
- 在 `s3` 模式下，正文中的文件互聯指向對應語言的網頁，避免兩篇文件的檔名互相依賴。網頁提供目前版本的 Markdown 位址。

首屏與後續導航依視圖編號共用模組載入任務。文章切換時復用已載入的視圖程式碼，頁面內容與掛載狀態仍由當前頁面管理。載入失敗後，下次導航會重新請求模組。

網頁透過 `rel="describedby"` 指向語言索引，並透過 `rel="alternate" type="text/markdown"` 指向正文。切換頁面或語言時，規範位址、語言互聯、分享摘要與結構化資料都會同步更新。404 頁面會標記為 `noindex`。

格式請參考 [llms.txt 提案](https://llmstxt.org/)、[網站地圖協定](https://www.sitemaps.org/protocol.html)與 [Google 多語網頁指南](https://developers.google.com/search/docs/specialty/international/localized-versions)。

## 公開檔案

專案根目錄的 `public/` 對應網站根路徑。開發時由 Rsbuild 提供檔案，`page` 將其複製到輸出目錄，S3 模式將其讀入主站物件集合。離線應用程式不包含這些檔案。

- 網站圖示讀取網站目錄下的 `logo.svg`。本機建置將來源檔案複製為 `public/favicon.svg`。S3 模式在記憶體中產生同名物件。兩種模式都會產生 `favicon.ico`、PNG 和應用程式清單。瀏覽器從 `/favicon.ico` 讀取分頁圖示。
- 開發伺服器掃描路由時僅讀取原文，存取頁面、目錄或索引時才讀取對應語言的譯文。譯文與缺譯結果皆快取至下一次掃描。發布前仍會檢查所有頁面的譯文。
- 開發伺服器將網站、元件與擴充目錄中短時間內的儲存合併為一次掃描。掃描依序執行，成功後切換路由。設定有誤時保留現有頁面，修正後再儲存即可重試。
- 開發伺服器監聽圖示源檔案。儲存後自動重新產生圖示並通知頁面重新載入。若 SVG 暫時無法解析，保留上一版圖示，修正後繼續更新。
- 應用程式清單為 192 和 512 像素分別提供透明圖示和可裁切圖示。可裁切圖示和 Apple 觸控圖示使用 `favicon.bg` 作為底色。`favicon.pad` 表示 64 單位畫布上的單側留白，預設 12。可裁切圖示至少留 14，確保方形圖案的四角也在[圓形安全區](https://www.w3.org/TR/appmanifest/#icon-masks)內。
- 提交圖示源檔案、站點設定和手工維護的公開檔案。`public/` 下自動產生的圖示和應用程式清單無需提交，檔案名稱見專案根目錄的 `.gitignore`。
- 首次啟動時會建立缺失的 `robots.txt`，之後保留手工修改。網域變更時請同步更新其中的站點地圖位址。
- 可將網域驗證檔案放在 `public/`。站點地圖和 RSS 根據路由產生，無需手動維護。

## 輔助匯出

依路徑匯入時還會暴露以下建置輔助介面：

- `@webc.site/site/conf.js` 的 `confLoad(options)`：參數包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap`，傳回經過規範化後的網站設定。
- `@webc.site/site/dev.js` 預設匯出開發伺服器的啟動函式，參數包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`cache_dir`、`port`、`host`。
- `@webc.site/site/route.js` 的 `routeScan(conf)`：回傳 `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`。有源檔案的頁面透過 `page.source.text(lang)` 讀取正文。原先呼叫 `text.get(lang)` 處改呼叫該函式，判斷有無譯文時與 `undefined` 比較。
- [指令列工具](https://www.npmjs.com/package/@webc.site/cli) 已設定翻譯與組件發布回調。

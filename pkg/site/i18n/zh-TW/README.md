# 網站建置介面

將網站設定、Markdown 文件、元件範例與公開資源建置為可部署的靜態網站，同時輸出依需載動的互動島、語言套件、網站地圖與圖示。支援 `page`、`app` 與 `s3` 三種模式。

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
- `setUiDir(dir)` 指定元件目錄；省略時會使用設定中的 `ui_dir` 或 `ui`。
- `setFromLang(lang)` 指定來源語言；省略時會使用設定中的 `from` 或 `zh`。
- `setMode(mode)` 選擇 `page`、`app` 或 `s3`，預設為 `page`。
- `setOut(dir)` 指定輸出根目錄；省略時會使用設定中的 `out`，實際輸出會位於 `<out>/<mode>`，`s3` 模式則會額外置於其下的 `www` 資料夾。建置作業會清除目前模式下的輸出目錄。
- `setCacheDir(dir)` 指定快取根目錄，預設為 `.cache/webc-site`。
- `setExt(ext)` 設定頁面路由的副檔名，預設為空字串；`app` 模式一律不新增副檔名。
- `setImportmap(enable = true)` 控制是否使用設定中的匯入對應，預設為啟用。
- `setExtensionless(enable)` 控制是否省略靜態資源的副檔名；省略時會使用設定中的值，`s3` 模式預設會省略。
- `setTran(enable)` 控制建置前是否呼叫翻譯回調；省略時會使用設定中的 `tran`。
- `setWriteHistory(enable = true)` 控制是否寫入頁面歷史記錄；關閉後只會讀取現有的歷史記錄。

### 靜態資源

- `setCdnOut(dir)` 設定資源輸出目錄。
- `setCdnPrefix(prefix)` 設定資源位址的字首，並會自動補全結尾的斜線。
- `setSuffix(suffix)` 指定統一的副檔名；`setJsSuffix`、`setCssSuffix`、`setJsonSuffix`、`setWoff2Suffix`、`setSvgSuffix`、`setPngSuffix` 與 `setBinSuffix` 可分別覆寫對應的資源類型。
- `setEmit(emit)` 自訂資源寫入方式。`emit(buf, kind, ext, hash)` 會接收資源內容、類型編號、副檔名與內容雜湊，並回傳資源金鑰。省略時會將資源寫入資源目錄；`s3` 模式還會呼叫 `upload(key, buf, mime)`。
- `setConcurrency(n = 16)` 設定資源並發寫入的數量。

### 預覽與回調

- `setPreview(enable)` 建置結束後啟動本機預覽服務。
- `setHost(host)` 與 `setPort(port)` 指定預覽服務的監聽位址與埠；省略時會使用設定中的 `preview.host` 與 `preview.port`。
- `setTranslate(translate)` 註冊翻譯函式。啟用翻譯時，會在建置前呼叫 `translate(conf)`。
- `setPublish(publish)` 註冊元件發布函式。`page` 模式會呼叫 `publish(conf, cacheDir, version)`。

## 建置結果

`await job.build()` 會回傳本次建置的摘要：

- `mode`：目前的建置模式。
- `out_dir` 與 `cdn_out_dir`：網站根目錄與靜態資源目錄的絕對路徑。
- `comp_li`：參與建置的元件名稱清單。
- `lang_li`：建置的語言清單。
- `route_li`：頁面輸出路徑清單，不含語言字首。
- `lang_hash_li`：每種語言的 `[i18n_hash, data_hash]` 資源雜湊清單。
- `pfx_li`：`[asset, data, i18n, font]` 四類資源的字首。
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` 是網站根位址；`name` 與 `author` 用於頁面的資訊。
- `from`、`out`、`ui_dir` 與 `ext` 提供建置預設值，可被工作方法覆寫。
- `pug`、`view`、`i18n`、`entry`、`history` 與 `public` 是相對於網站目錄或專案根目錄的位置。
- `doc_comp` 指定 Markdown 文件使用的元件，預設為 `Code`、`H1`、`Md`、`O`。
- `css` 是全域樣式表清單；`app` 模式會忽略此設定。
- `math.font` 是用於載入包含公式頁面的字型樣式表，`md` 則控制文件連結、目錄與圖片的基礎位址，以及外部連結是否在新視窗開啟。
- `favicon` 控制網站圖示的來源檔案、底色、留白、名稱與主題色，`app` 模式不會產生圖示。
- `preview.host` 與 `preview.port` 是預覽服務的預設值。
- `not_found.view` 指定 404 頁面的檢視，若省略則會檢查是否存在 `pug/404.pug`。

### 目標配置與發布

`page`、`app`、`s3` 區塊分別覆蓋對應模式的配置，`publish` 指向的 JS 模組預設匯出 `{ page, app, s3 }` 物件，並將其合併到對應的目標配置中。

- `prefix` 設定靜態資源位址的前綴，`page` 預設為 `/a/`，`s3` 則必須設定為與網站不同來源的位址。
- `cdn_out` 設定靜態資源的輸出目錄，`suffix` 設定資源副檔名，`ext` 設定頁面路由的副檔名。
- `extensionless` 控制是否省略資源副檔名。
- `importmap` 設定外部依賴的映射。名稱與位址必須都以 `/` 結尾，或都不以 `/` 結尾。`app` 模式必須預先打包所有依賴，不得保留匯入映射。
- `s3.upload` 接受資源鍵、內容與 MIME 類型，用於上傳靜態資源。若省略，則僅寫入本機目錄。

### 導航與路由

`nav` 定義導航項目，每個項目包含 `key`、`href` 以及可選的 `match`。`key` 對應翻譯鍵，`href` 是目標頁面的輸出路徑，`match` 則用於判斷目前項目是否高亮。

`route` 定義頁面的來源與輸出，每個項目的欄位如下：

- `src`：來源檔案範本，支援 `{lang}`、`{name}` 與 `{path}`。若省略，則視為只有輸出的頁面。
- `out`：輸出路徑範本，可使用與 `src` 相同的佔位符。
- `view`：渲染檢視名稱，預設 `doc`。
- `ignore`：要忽略的檔案名稱或相對路徑清單。
- `rss`：設為 `true` 時加入預設 RSS，也可填入頻道名稱。
- `back`：返回目標，包含 `out`、翻譯鍵 `label` 和 `mode`（`all` 或 `mob`）。
- `href_base`、`dir_base`、`img_base`：覆寫文件連結、目錄與圖片的基準位址。
- `ext_blank`：覆寫是否讓外部連結在新視窗開啟。

Frontmatter 中 `publish: false` 的 Markdown 頁面會被跳過。頁面依輸出路徑穩定排序，同一輸出僅保留首個符合的來源。

## 公開檔案

專案根目錄的 `public/` 對應網站根路徑。開發時由 Rsbuild 直接提供檔案，建置 `page` 和 `s3` 時複製到站點根目錄。離線 `app` 不包含這些檔案。

- 站點圖示預設讀取 `site/logo.svg`，可用 `favicon.src` 指定相對於站點設定檔的路徑。建置時原樣複製源檔案為 `public/favicon.svg`，並產生 `favicon.ico`、PNG 和應用程式清單。瀏覽器從 `/favicon.ico` 讀取分頁圖示。
- 開發伺服器監聽圖示源檔案。儲存後自動重新產生圖示並通知頁面重新載入。若 SVG 暫時無法解析，保留上一版圖示，修正後繼續更新。
- 應用程式清單為 192 和 512 像素分別提供透明圖示和可裁切圖示。可裁切圖示和 Apple 觸控圖示使用 `favicon.bg` 作為底色。`favicon.pad` 表示 64 單位畫布上的單側留白，預設 12。可裁切圖示至少留 14，確保方形圖案的四角也在[圓形安全區](https://www.w3.org/TR/appmanifest/#icon-masks)內。
- 提交圖示源檔案、站點設定和手工維護的公開檔案。`public/` 下自動產生的圖示和應用程式清單無需提交，檔案名稱見專案根目錄的 `.gitignore`。
- 首次啟動時會建立缺失的 `robots.txt`，之後保留手工修改。網域變更時請同步更新其中的站點地圖位址。
- 可將網域驗證檔案放在 `public/`。站點地圖和 RSS 根據路由產生，無需手動維護。

## 輔助匯出

依路徑匯入時還會暴露以下建置輔助介面：

- `@webc.site/site/conf.js` 的 `confLoad(options)`：參數包含 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`ext`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap`，回傳正規化後的站點設定。
- `@webc.site/site/dev.js` 預設匯出開發伺服器啟動函式，參數包含 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`ext`、`cache_dir`、`port`、`host`。
- `@webc.site/site/route.js` 的 `routeScan(conf)`：回傳 `{ comp_li, lang_li, page_li }`。
- `@webc.site/site/public.js` 的 `publicCopy({ public_dir, out_dir, worker_file })` 複製公開檔案並建置 Service Worker，`faviconWatch(conf, cache_dir, reload)` 監聽圖示源檔案。
- `@webc.site/site/history.js` 的 `historyRead(csv_path)` 讀取頁面歷史，`historySync(csv_path, item_li, cwd, now_iso?)` 合併並寫入歷史。
- [指令列工具](https://www.npmjs.com/package/@webc.site/cli) 已設定翻譯與組件發布回調。

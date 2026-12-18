# @webc.site/rsbuild

針對 webc 的 [Rsbuild](https://rsbuild.dev/) 編譯外掛、樣式檢查器與公共引導產生器。

負責掛載 Stylus 編譯與跨元件樣式約束檢查、依元件/範例邊界改寫 `$i18n` 巨集、提供開發階段依需載入語言套件與 SSE 熱重新載入介面，並產生執行階段路徑映射與引導程式碼。

## 使用

演示來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// 產生具備 WebC Stylus 與 $i18n 編譯外掛的設定
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// 校驗元件樣式規則（禁止在 _.styl 中跨元件 @import）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## 介面

### rsbuildConf

`rsbuildConf(opts = {})` 產生完整的 Rsbuild 設定物件：

- `cwd`：專案根目錄，預設為 `process.cwd()`。
- `entry`：Rsbuild 入口物件，例如 `{ index: './ui/Demo/demo/_.js' }`。
- `out_dir`：輸出目錄，相對於 `cwd`，預設為 `'dist'`。
- `html_template`：頁面範本路徑，僅在未停用 HTML 外掛時生效。
- `asset_prefix`：資源位址前綴，省略時使用 Rsbuild 預設值。
- `clean_dist`：建置前是否清理輸出目錄，預設在生產模式下啟用。
- `flat_hash`：設為 `true` 時，將資源平鋪到輸出根目錄，使用 12 位內容雜湊與 `flat_ext_li` 指定的副檔名。範例預覽與網站建置皆使用此模式。
- `single_bundle`：設為 `true` 時，關閉異步代碼區塊與內聯樣式，並將圖片等資源轉成 Data URL，產生單一離線套件。
- `imports`：外部依賴映射，鍵為模組名稱或結尾帶有 `/` 的前綴，符合條件的導入會保留為原生 ESM 外部導入。
- `flat_ext_li`：`flat_hash` 模式下的 `[js, css, font, svg, png]` 副檔名清單，預設為 `['.js', '.css', '.woff2', '.svg', '.png']`。
- `from_lang`：來源語言，預設為 `zh`。
- `is_prod`：是否啟用生產模式，預設為 `false`。啟用後會設定 `mode: 'production'` 並傳遞給外掛。
- `manifest` 與 `demo_manifest`：生產模式下的語言套件清單，用於產生 `i18nReg` 與 `i18nDemo`。
- `define`：編譯期常數替換表。
- `disable_html`：設為 `true` 時關閉 HTML 外掛。
- `emit_manifest`：設為 `true` 時產生 Rsbuild 清單檔案。
- `onI18n`：詞典更新回呼 `onI18n(comp_key)`，省略時透過 SSE 廣播重新載入。
- `extra_plugins`：追加到 WebC 外掛之後的 Rsbuild 外掛清單。
- `extra_alias`：追加到執行階段別名之後、可覆寫內建映射的路徑別名。

設定固定使用 `web` 環境，監聽時忽略 `.git`、`node_modules` 以及任意層級的 `i18n` 目錄。

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` 從預設入口匯出，所有欄位皆可省略，`cwd` 預設為 `process.cwd()`，`from_lang` 預設為 `zh`，`is_prod` 預設為 `false`，清單預設為空物件。

開發請求前綴 `DEV_I18N_PREFIX` 與事件流路徑 `I18N_WATCH_PATH` 從 `@webc.site/rsbuild/const.js` 匯出，分別為 `/_i18n/` 與 `/_i18n_watch`。外掛行為包括：

- 轉換 `.styl` 前執行 `stylCheck`，再透過 `@1-/stylus` 編譯。
- 將 `.pug` 範本編譯為瀏覽器端的 DOM 更新模組。
- 透過 `@webc.site/compile` 的 `i18nFile` 轉換導入 `$i18n` 宏的模組，向上定位最近的 `i18n/<from_lang>/_.nt`，並在 `demo/` 目錄邊界自動截斷，防止範例檔案跨界誤用組件本體詞條。
- 生產模式下，主套件詞條會透過 `manifest` 編譯為 `i18nReg`，範例套件則透過 `demo_manifest` 編譯為 `i18nDemo`。
- 開發伺服器提供 `/_i18n/<comp_key>/<lang>.js` 按需編譯介面與 `/_i18n_watch` SSE 推送。監聽到 `.nt` 檔案變化後呼叫 `onI18n(comp_key)`，省略時則向 SSE 客戶端廣播。

### boot 與 runtimeMapBuild

從 `@webc.site/rsbuild/boot.js` 匯入：

- `runtimeMapBuild()`：解析 `@webc.site/rsbuild/css.js` 與 `@webc.site/pugc/rt.js` 的真實路徑，回傳 `{ alias, dl_map }`。`alias` 供 Rsbuild 解析執行階段導入，`dl_map` 將模組名稱映射為 `[下載檔案名稱, 絕對路徑]`。
- `i18nBootCode(opts)`：產生語言引導代碼字串。`opts` 支援以下欄位：
  - `ui_root`：組件目錄，用於定位 `ui/$i18n/_.js`。
  - `lang_li`：可用語言清單。
  - `from_lang`：來源語言，預設為空字串。
  - `lang_expr`：作為初始語言傳入的表示式字串，省略時由執行階段偵測。
  - `lang_hash_li`：全站語言套件雜湊清單，傳入時會產生 `setPacks(lang_base, lang_hash_li)`。
  - `lang_base`：語言套件前綴，預設為 `'/'`。
  - `dev_watch`：設為 `true` 時，從 `$i18n/dev.js` 導入 `devWatch` 並連接熱更新事件流。

### stylCheck 與 stylCompile

從 `@webc.site/rsbuild/stylCheck.js` 匯入：

- `stylCheck(code, file_path)`：檢查所有以 `/_.styl` 結尾的檔案是否出現 `@import` 規則，發現跨組件引用時拋出 `[10, message]` 結構化錯誤，並提示在 `_.js` 中導入。
- `stylCompile(code, file_path)`：先執行 `stylCheck`，再透過 `@1-/stylus` 編譯為保留原生嵌套的 CSS 字串。開發預覽、網站建置與組件分發共用此入口。

### 樣式注入與事件流

- `css(txt, root = globalThis.document)`：從 `@webc.site/rsbuild/css.js` 匯入。將樣式文字注入指定文件或 Shadow Root，依容器去重，回傳注入的 `CSSStyleSheet`、`<style>` 元素，重複或無效時回傳 `null`。
- `cssLoad(url, doc = globalThis.document)`：向文件注入指向 `url` 的樣式表連結，依位址去重，回傳 `<link>` 元素或 `null`。
- `sseHub()`：從 `@webc.site/rsbuild/sse.js` 匯入，回傳 `{ serve, broadcast, close }`。`serve(req, res)` 接管 SSE 回應，`broadcast(data = 'reload')` 廣播訊息，`close()` 結束並清空所有用戶端。

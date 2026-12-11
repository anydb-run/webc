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

`rsbuildConf(opts)` 產生完整的 Rsbuild 設定物件：

- 通用選項：`cwd`、`entry`、`out_dir`（預設為 `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- 輸出與頁面選項：`html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` 與事件流路徑 `I18N_WATCH_PATH`（`'/_i18n_watch'`）以及輔助函式 `compDirFind`、`devLangLoad` 從預設入口匯出：

- 轉換 `.styl` 前執行 `stylCheck`
- 轉換包含 `$i18n` 的 `.js` 模組時，會向上尋找最近的 `i18n/<from_lang>/_.nt`（並自動在 `demo/` 目錄邊界截斷，避免範例檔案跨界誤用元件本體的詞條）
- 生產模式下，主程式包的詞條會透過 `manifest` 編譯為 `i18nReg`；範例程式包的詞條則透過 `demo_manifest` 編譯為 `i18nComp`；開發伺服器內建 `/_i18n/<comp_key>/<lang>.js` 依需編譯介面，並透過 `.nt` 檔案監聽 SSE 推送

### boot 與 runtimeMapBuild

從 `@webc.site/rsbuild/boot.js` 匯入：

- `runtimeMapBuild()`：解析 `@webc.site/i18n` 與內置 CSS 注入器真實路徑，同步返回 Rsbuild `alias` 與 `dl` 構建用 `dl_map`
- `i18nBootCode(opts)`：產生共用的 `langConf` 與 `/_i18n_watch` 開發監聽引導程式碼

### stylCheck 與 stylCompile

從 `@webc.site/rsbuild/stylCheck.js` 匯入：

- `stylCheck(code, file_path)`：檢查所有以 `/_.styl` 結尾的檔案是否出現 `@import` 規則，發現跨元件引用時拋出結構化錯誤並提示在 `_.js` 中匯入
- `stylCompile(code, file_path, compress = false)`：先執行 `stylCheck`，再使用 [Stylus](https://stylus-lang.com/) 編譯為純 CSS 字串

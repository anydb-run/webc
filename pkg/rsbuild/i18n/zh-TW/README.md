# @webc.site/rsbuild

統一 Web 與 [Lynx](https://lynxjs.org/) 雙端構建的 [Rsbuild](https://rsbuild.dev/) 外掛集與開發伺服器中間件。

負責掛載 Stylus 編譯與跨元件樣式約束檢查、即時改寫 `$i18n` 巨集、提供開發期語言包請求介面與檔案變更熱更新，以及元件展示站資源索引介面。

## 使用

演示來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// 生成帶展示站開發中間件的 Web Rsbuild 配置
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // 生成帶 SSE 重載通道的 Lynx Rsbuild 配置
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// 校驗元件樣式規則（禁止在 _.styl 中跨元件 @import）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## 介面

### rsbuildConf

`await rsbuildConf(opts)` 生成完整的 Rsbuild 配置物件：

- 通用選項：`cwd`、`target`（`'web'` 或 `'lynx'`）、`entry`、`out_dir`（預設 `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Web 專屬選項：`html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- 選中 `target: 'lynx'` 時載入 [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)，將 `@webc.site/web`、`clip.js` 與 `scroll.js` 自動重定向至 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) 對應實現並設定 `all-in-one` 拆包策略

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` 與常駐事件流路徑 `I18N_WATCH_PATH`（`'/_i18n_watch'`）從預設入口匯出：

- 轉換 `.styl` 前執行 `stylCheck`
- 轉換含 `$i18n` 的 `.js` 模組時，向上定位元件 `i18n/<from_lang>/_.nt` 並呼叫 `i18nTransform`
- 開發伺服器內建 `/_i18n/<comp_key>/<lang>.js` 按需編譯介面與 `.nt` 檔案監聽 SSE 推送

### stylCheck 與 stylCompile

從 `@webc.site/rsbuild/stylCheck.js` 匯入：

- `stylCheck(code, file_path)`：檢查所有以 `/_.styl` 結尾的檔案是否出現 `@import` 規則，發現跨元件引用時拋出結構化錯誤並提示在 `_.js` 中匯入
- `stylCompile(code, file_path, compress = false)`：先執行 `stylCheck`，再使用 [Stylus](https://stylus-lang.com/) 編譯為純 CSS 字串

### pluginLynxReload 與 lanIpFind

從 `@webc.site/rsbuild/lynxReload.js` 匯入：

- `pluginLynxReload()`：註冊 `RELOAD_PATH`（`'/_webc_reload'`）SSE 端點，每次 Lynx 增量無錯編譯後向主機端推送 `data: reload`
- `lanIpFind()`：返回本機首個非迴圈 IPv4 區域網路位址，供行動裝置掃碼或輸入除錯位址

### 展示站工具與外掛

從 `@webc.site/rsbuild/site.js` 匯入：

- `pluginSite({ cwd, ui_dir, from_lang })`：在展示站開發模式下攔截 `/ls/<lang>.json` 與 `/doc/<Comp>/<lang>.md` 動態回傳元件清單與文件
- 輔助匯出：`DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`

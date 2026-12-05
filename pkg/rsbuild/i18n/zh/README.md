# @webc.site/rsbuild

统一 Web 与 [Lynx](https://lynxjs.org/) 双端构建的 [Rsbuild](https://rsbuild.dev/) 插件集与开发服务器中间件。

负责挂载 Stylus 编译与跨组件样式约束检查、实时改写 `$i18n` 宏、提供开发期语言包请求接口与文件变更热刷新，以及组件展示站资源索引接口。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// 生成带展示站开发中间件的 Web Rsbuild 配置
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // 生成带 SSE 重载通道的 Lynx Rsbuild 配置
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// 校验组件样式规则（禁止在 _.styl 中跨组件 @import）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## 接口

### rsbuildConf

`await rsbuildConf(opts)` 生成完整的 Rsbuild 配置对象：

- 通用选项：`cwd`、`target`（`'web'` 或 `'lynx'`）、`entry`、`out_dir`（默认 `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Web 专有选项：`html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- 选中 `target: 'lynx'` 时加载 [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)，将 `@webc.site/web`、`clip.js` 与 `scroll.js` 自动重定向至 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) 对应实现并配置 `all-in-one` 拆包策略

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` 与常驻事件流路径 `I18N_WATCH_PATH`（`'/_i18n_watch'`）从默认入口导出：

- 转换 `.styl` 前执行 `stylCheck`
- 转换含 `$i18n` 的 `.js` 模块时，向上定位组件 `i18n/<from_lang>/_.nt` 并调用 `i18nTransform`
- 开发服务器内置 `/_i18n/<comp_key>/<lang>.js` 按需编译接口与 `.nt` 文件监听 SSE 推送

### stylCheck 与 stylCompile

从 `@webc.site/rsbuild/stylCheck.js` 导入：

- `stylCheck(code, file_path)`：检查所有以 `/_.styl` 结尾的文件是否出现 `@import` 规则，发现跨组件引用时抛出结构化错误并提示在 `_.js` 中导入
- `stylCompile(code, file_path, compress = false)`：先执行 `stylCheck`，再使用 [Stylus](https://stylus-lang.com/) 编译为纯 CSS 字符串

### pluginLynxReload 与 lanIpFind

从 `@webc.site/rsbuild/lynxReload.js` 导入：

- `pluginLynxReload()`：注册 `RELOAD_PATH`（`'/_webc_reload'`）SSE 端点，每次 Lynx 增量无错编译后向宿主客户端推送 `data: reload`
- `lanIpFind()`：返回本机首个非回环 IPv4 局域网地址，供移动设备扫码或输入调试地址

### 展示站工具与插件

从 `@webc.site/rsbuild/site.js` 导入：

- `pluginSite({ cwd, ui_dir, from_lang })`：在展示站开发模式下拦截 `/ls/<lang>.json` 与 `/doc/<Comp>/<lang>.md` 动态返回组件清单与文档
- 辅助导出：`DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`

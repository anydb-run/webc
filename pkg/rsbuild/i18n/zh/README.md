# @webc.site/rsbuild

面向 webc 的 [Rsbuild](https://rsbuild.dev/) 编译插件、样式检查器与公共引导生成器。

负责挂载 Stylus 编译与跨组件样式约束检查、按组件/演示边界改写 `$i18n` 宏、提供开发期按需语言包与 SSE 热刷新接口，并生成运行时路径映射与引导代码。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// 生成带 WebC Stylus 与 $i18n 编译插件的配置
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// 校验组件样式规则（禁止在 _.styl 中跨组件 @import）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## 接口

### rsbuildConf

`rsbuildConf(opts = {})` 生成完整的 Rsbuild 配置对象：

- `cwd`：项目根目录，默认 `process.cwd()`。
- `entry`：Rsbuild 入口对象，例如 `{ index: './ui/Demo/demo/_.js' }`。
- `out_dir`：输出目录，相对 `cwd`，默认 `'dist'`。
- `html_template`：页面模板路径，仅在未禁用 HTML 插件时生效。
- `asset_prefix`：资源地址前缀，省略时使用 Rsbuild 默认值。
- `clean_dist`：构建前是否清理输出目录，默认在生产模式下启用。
- `flat_hash`：设为 `true` 时把资源平铺到输出根目录，使用 12 位内容哈希和 `flat_ext_li` 指定的后缀。演示预览和站点构建使用该模式。
- `single_bundle`：设为 `true` 时关闭异步代码块、内联样式并把图片等资源转成 Data URL，生成单个离线包。
- `imports`：外部依赖映射，键是模块名或带末尾 `/` 的前缀，匹配的导入保留为原生 ESM 外部导入。
- `flat_ext_li`：`flat_hash` 模式下的 `[js, css, font, svg, png]` 后缀列表，默认 `['.js', '.css', '.woff2', '.svg', '.png']`。
- `from_lang`：源语言，默认 `zh`。
- `is_prod`：是否启用生产模式，默认 `false`。启用后设置 `mode: 'production'` 并传给插件。
- `manifest` 与 `demo_manifest`：生产模式语言包清单，用于生成 `i18nReg` 与 `i18nDemo`。
- `define`：编译期常量替换表。
- `disable_html`：设为 `true` 时关闭 HTML 插件。
- `emit_manifest`：设为 `true` 时生成 Rsbuild 清单文件。
- `onI18n`：词典更新回调 `onI18n(comp_key)`，省略时通过 SSE 广播刷新。
- `extra_plugins`：追加到 WebC 插件之后的 Rsbuild 插件列表。
- `extra_alias`：追加到运行时别名之后、可覆盖内置映射的路径别名。

配置固定使用 `web` 环境，监听时忽略 `.git`、`node_modules` 和任意层级的 `i18n` 目录。

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` 从默认入口导出，所有字段都可省略，`cwd` 默认 `process.cwd()`，`from_lang` 默认 `zh`，`is_prod` 默认 `false`，清单默认空对象。

开发请求前缀 `DEV_I18N_PREFIX` 和事件流路径 `I18N_WATCH_PATH` 从 `@webc.site/rsbuild/const.js` 导出，分别为 `/_i18n/` 和 `/_i18n_watch`。插件行为包括：

- 转换 `.styl` 前执行 `stylCheck`，再通过 `@1-/stylus` 编译。
- 把 `.pug` 模板编译为浏览器端 DOM 更新模块。
- 通过 `@webc.site/compile` 的 `i18nFile` 转换导入 `$i18n` 宏的模块，向上定位最近的 `i18n/<from_lang>/_.nt`，并在 `demo/` 目录边界自动截断，防止演示文件跨界误用组件本体词条。
- 生产模式下主包词条走 `manifest` 编译为 `i18nReg`，演示包走 `demo_manifest` 编译为 `i18nDemo`。
- 开发服务器提供 `/_i18n/<comp_key>/<lang>.js` 按需编译接口和 `/_i18n_watch` SSE 推送。监听 `.nt` 文件变化后调用 `onI18n(comp_key)`，省略时向 SSE 客户端广播。

### boot 与 runtimeMapBuild

从 `@webc.site/rsbuild/boot.js` 导入：

- `runtimeMapBuild()`：解析 `@webc.site/rsbuild/css.js` 与 `@webc.site/pugc/rt.js` 的真实路径，返回 `{ alias, dl_map }`。`alias` 供 Rsbuild 解析运行时导入，`dl_map` 把模块名映射为 `[下载文件名, 绝对路径]`。
- `i18nBootCode(opts)`：生成语言引导代码字符串。`opts` 支持以下字段：
  - `ui_root`：组件目录，用于定位 `ui/$i18n/_.js`。
  - `lang_li`：可用语言列表。
  - `from_lang`：源语言，默认空字符串。
  - `lang_expr`：作为初始语言传入的表达式字符串，省略时由运行时检测。
  - `lang_hash_li`：整站语言包哈希列表，传入时生成 `setPacks(lang_base, lang_hash_li)`。
  - `lang_base`：语言包前缀，默认 `'/'`。
  - `dev_watch`：设为 `true` 时从 `$i18n/dev.js` 导入 `devWatch` 并连接热更新事件流。

### stylCheck 与 stylCompile

从 `@webc.site/rsbuild/stylCheck.js` 导入：

- `stylCheck(code, file_path)`：检查所有以 `/_.styl` 结尾的文件是否出现 `@import` 规则，发现跨组件引用时抛出 `[10, message]` 结构化错误并提示在 `_.js` 中导入。
- `stylCompile(code, file_path)`：先执行 `stylCheck`，再通过 `@1-/stylus` 编译为保留原生嵌套的 CSS 字符串。开发预览、站点构建与组件分发共用此入口。

### 样式注入与事件流

- `css(txt, root = globalThis.document)`：从 `@webc.site/rsbuild/css.js` 导入。把样式文本注入指定文档或 Shadow Root，按容器去重，返回注入的 `CSSStyleSheet`、`<style>` 元素，重复或无效时返回 `null`。
- `cssLoad(url, doc = globalThis.document)`：向文档注入指向 `url` 的样式表链接，按地址去重，返回 `<link>` 元素或 `null`。
- `sseHub()`：从 `@webc.site/rsbuild/sse.js` 导入，返回 `{ serve, broadcast, close }`。`serve(req, res)` 接管 SSE 响应，`broadcast(data = 'reload')` 广播消息，`close()` 结束并清空所有客户端。

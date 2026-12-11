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

`rsbuildConf(opts)` 生成完整的 Rsbuild 配置对象：

- 通用选项：`cwd`、`entry`、`out_dir`（默认 `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- 输出与页面选项：`html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` 与事件流路径 `I18N_WATCH_PATH`（`'/_i18n_watch'`）及辅助函数 `compDirFind`、`devLangLoad` 从默认入口导出：

- 转换 `.styl` 前执行 `stylCheck`
- 转换含 `$i18n` 的 `.js` 模块时，向上定位最近的 `i18n/<from_lang>/_.nt`（并在 `demo/` 目录边界自动截断，防止演示文件跨界误用组件本体词条）
- 生产模式下主包词条走 `manifest` 编译为 `i18nReg`，演示包走 `demo_manifest` 编译为 `i18nComp`；开发服务器内置 `/_i18n/<comp_key>/<lang>.js` 按需编译接口与 `.nt` 文件监听 SSE 推送

### boot 与 runtimeMapBuild

从 `@webc.site/rsbuild/boot.js` 导入：

- `runtimeMapBuild()`：解析 `@webc.site/i18n` 与内置 CSS 注入器真实路径，同步返回 Rsbuild `alias` 与 `dl` 构建用 `dl_map`
- `i18nBootCode(opts)`：生成共享的 `langConf` 与 `/_i18n_watch` 开发监听引导代码

### stylCheck 与 stylCompile

从 `@webc.site/rsbuild/stylCheck.js` 导入：

- `stylCheck(code, file_path)`：检查所有以 `/_.styl` 结尾的文件是否出现 `@import` 规则，发现跨组件引用时抛出结构化错误并提示在 `_.js` 中导入
- `stylCompile(code, file_path, compress = false)`：先执行 `stylCheck`，再使用 [Stylus](https://stylus-lang.com/) 编译为纯 CSS 字符串

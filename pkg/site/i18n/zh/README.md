# 站点构建接口

把站点配置、Markdown 文档、组件演示和公开资源构建为可部署的静态站点，同时输出按需加载的交互岛、语言包、站点地图和图标。支持 `page`、`app` 与 `s3` 三种模式。

从 `@webc.site/site` 导入 `init`，传入项目根目录。每次 `init(cwd)` 创建独立任务。按需调用 `setXxx` 后执行 `await job.build()`。默认读取 `site/site.nt`，构建模式为 `page`。所有设置方法都返回当前任务，可以链式调用。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js)：

```js
import { init } from '@webc.site/site'

// 构建静态页面输出，不执行翻译和历史写入
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## 任务方法

### 输入与构建模式

- `init(cwd = process.cwd())` 创建独立构建任务。
- `setConf(path)` 指定站点配置文件，省略时读取 `site/site.nt`。
- `setSiteDir(dir)` 指定站点目录，默认 `site`。
- `setUiDir(dir)` 指定组件目录，省略时使用配置中的 `ui_dir` 或 `ui`。
- `setFromLang(lang)` 指定源语言，省略时使用配置中的 `from` 或 `zh`。
- `setMode(mode)` 选择 `page`、`app` 或 `s3`，默认 `page`。
- `setOut(dir)` 指定输出根目录，省略时使用配置中的 `out`，实际输出位于 `<out>/<mode>`，`s3` 额外位于其下的 `www`。构建会清理当前模式的输出目录。
- `setCacheDir(dir)` 指定缓存根目录，默认 `.cache/webc-site`。
- `setExt(ext)` 设置页面路由扩展名，默认空字符串，`app` 模式始终不添加扩展名。
- `setImportmap(enable = true)` 控制是否使用配置中的导入映射，默认启用。
- `setExtensionless(enable)` 控制是否省略静态资源后缀，省略时使用配置中的值，`s3` 默认省略。
- `setTran(enable)` 控制构建前是否调用翻译回调，省略时使用配置中的 `tran`。
- `setWriteHistory(enable = true)` 控制是否写入页面历史，关闭后只读取已有历史。

### 静态资源

- `setCdnOut(dir)` 设置资源输出目录。
- `setCdnPrefix(prefix)` 设置资源地址前缀，会补全末尾斜杠。
- `setSuffix(suffix)` 指定统一后缀，`setJsSuffix`、`setCssSuffix`、`setJsonSuffix`、`setWoff2Suffix`、`setSvgSuffix`、`setPngSuffix` 和 `setBinSuffix` 单独覆盖对应资源类型。
- `setEmit(emit)` 自定义资源写入。`emit(buf, kind, ext, hash)` 接收资源内容、类型编号、后缀和内容哈希，返回资源键。省略时写入资源目录，`s3` 模式还会调用 `upload(key, buf, mime)`。
- `setConcurrency(n = 16)` 设置资源并发写入数。

### 预览与回调

- `setPreview(enable)` 在构建后启动本地预览服务。
- `setHost(host)` 和 `setPort(port)` 指定预览监听地址与端口，省略时使用配置中的 `preview.host` 和 `preview.port`。
- `setTranslate(translate)` 注册翻译函数。启用翻译时在构建前调用 `translate(conf)`。
- `setPublish(publish)` 注册组件发布函数。`page` 模式下调用 `publish(conf, cacheDir, version)`。

## 构建结果

`await job.build()` 返回本次构建的摘要：

- `mode`：当前构建模式。
- `out_dir` 与 `cdn_out_dir`：站点根目录与静态资源目录的绝对路径。
- `comp_li`：参与构建的组件名称列表。
- `lang_li`：构建的语言列表。
- `route_li`：页面输出路径列表，省略语言前缀。
- `lang_hash_li`：每门语言的 `[i18n_hash, data_hash]` 资源哈希列表。
- `pfx_li`：`[asset, data, i18n, font]` 四类资源前缀。
- `font_math_key`：含公式页面使用的数学字体地址，不含公式时为空字符串。
- `emit_cnt` 与 `dedup_cnt`：写入与去重后的资源数量。
- `page_count`：规范页面数量，不含语言副本和重定向页。
- `any_math`：是否存在需要加载数学字体的页面。
- `favicon_generated`：本次是否重新生成了站点图标。
- 启用预览时额外返回 `url` 和 `server`，用 `server.stop()` 关闭服务。

## 站点配置

默认配置来自 `site/site.nt`。基础字段：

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

- `url` 是站点根地址，`name`、`author` 用于页面元信息。
- `from`、`out`、`ui_dir`、`ext` 提供构建默认值，可被任务方法覆盖。
- `pug`、`view`、`i18n`、`entry`、`history`、`public` 是相对站点目录或项目根目录的位置。
- `doc_comp` 指定 Markdown 文档使用的组件，默认 `Code`、`H1`、`Md`、`O`。
- `css` 是全局样式表列表，`app` 模式会忽略。
- `math.font` 是含公式页面加载的字体样式表，`md` 控制文档链接、目录与图片基准地址以及外链新窗口行为。
- `favicon` 控制站点图标源文件、底色、留白、名称和主题色，`app` 模式不生成图标。
- `preview.host` 与 `preview.port` 是预览服务默认值。
- `not_found.view` 指定 404 页面视图，省略时检查是否存在 `pug/404.pug`。

### 目标配置与发布

`page`、`app`、`s3` 段分别覆盖对应模式的配置，`publish` 指向的 JS 模块默认导出 `{ page, app, s3 }` 对象，合并到对应目标配置上。

- `prefix` 设置静态资源地址前缀，`page` 默认 `/a/`，`s3` 必须设置为与站点不同源的地址。
- `cdn_out` 设置静态资源输出目录，`suffix` 设置资源后缀，`ext` 设置页面路由扩展名。
- `extensionless` 控制是否省略资源后缀。
- `importmap` 设置外部依赖映射。名称和地址都要以 `/` 结尾，或都不以 `/` 结尾。`app` 模式必须提前打包所有依赖，不能保留导入映射。
- `s3.upload` 接收资源键、内容和 MIME 类型，用于上传静态资源。省略时只写入本地目录。

### 导航与路由

`nav` 定义导航项，每项包含 `key`、`href` 和可选的 `match`。`key` 对应翻译键，`href` 是目标页面输出路径，`match` 用于判断当前项是否高亮。

`route` 定义页面来源与输出，每项字段如下：

- `src`：来源文件模板，支持 `{lang}`、`{name}` 与 `{path}`。省略时视为只有输出的页面。
- `out`：输出路径模板，可使用与 `src` 相同的占位符。
- `view`：渲染视图名称，默认 `doc`。
- `ignore`：忽略的文件名或相对路径列表。
- `rss`：设为 `true` 时加入默认 RSS，也可填写频道名称。
- `back`：返回目标，包含 `out`、翻译键 `label` 和 `mode`（`all` 或 `mob`）。
- `href_base`、`dir_base`、`img_base`：覆盖文档链接、目录与图片基准地址。
- `ext_blank`：覆盖是否让外链在新窗口打开。

Frontmatter 中 `publish: false` 的 Markdown 页面会被跳过。页面按输出路径稳定排序，同一输出只保留首个匹配来源。

## 公开文件

项目根目录的 `public/` 对应网站根路径。开发时由 Rsbuild 直接提供文件，构建 `page` 和 `s3` 时复制到站点根目录。离线 `app` 不包含这些文件。

- 站点图标默认读取 `site/logo.svg`，可用 `favicon.src` 指定相对站点配置文件的路径。构建时原样复制源文件为 `public/favicon.svg`，并生成 `favicon.ico`、PNG 和应用清单。浏览器从 `/favicon.ico` 读取标签页图标。
- 开发服务器监听图标源文件。保存后自动重新生成图标并通知页面刷新。若 SVG 暂时无法解析，保留上一版图标，修正后继续更新。
- 应用清单为 192 和 512 像素分别提供透明图标和可裁切图标。可裁切图标和 Apple 触屏图标使用 `favicon.bg` 作为底色。`favicon.pad` 表示 64 单位画布上的单侧留白，默认 12。可裁切图标至少留 14，保证方形图案的四角也在[圆形安全区](https://www.w3.org/TR/appmanifest/#icon-masks)内。
- 提交图标源文件、站点配置和手工维护的公开文件。`public/` 下自动生成的图标和应用清单无需提交，文件名见项目根目录的 `.gitignore`。
- 首次启动时会创建缺失的 `robots.txt`，之后保留手工修改。域名变更时请同步更新其中的站点地图地址。
- 可将域名验证文件放在 `public/`。站点地图和 RSS 根据路由生成，无需手动维护。

## 辅助导出

按路径导入时还会暴露以下构建辅助接口：

- `@webc.site/site/conf.js` 的 `confLoad(options)`：参数包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`ext`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap`，返回归一化后的站点配置。
- `@webc.site/site/dev.js` 默认导出开发服务器启动函数，参数包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`ext`、`cache_dir`、`port`、`host`。
- `@webc.site/site/route.js` 的 `routeScan(conf)`：返回 `{ comp_li, lang_li, page_li }`。
- `@webc.site/site/public.js` 的 `publicCopy({ public_dir, out_dir, worker_file })` 复制公开文件并构建 Service Worker，`faviconWatch(conf, cache_dir, reload)` 监听图标源文件。
- `@webc.site/site/history.js` 的 `historyRead(csv_path)` 读取页面历史，`historySync(csv_path, item_li, cwd, now_iso?)` 合并并写入历史。
- [命令行工具](https://www.npmjs.com/package/@webc.site/cli) 已配置翻译与组件发布回调。

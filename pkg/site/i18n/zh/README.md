# 站点构建接口

把 Markdown 文档和组件演示构建为多语言静态站点或离线应用。在线站点提供预渲染页面、按需加载的交互组件、模型可读的文档索引和压缩站点地图。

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
- `setUiDir(dir)` 指定组件目录，默认为 `ui`。
- `setFromLang(lang)` 指定源语言，省略时使用配置中的 `from` 或 `zh`。
- `setMode(mode)` 选择 `page`、`app` 或 `s3`，默认 `page`。
- `setOut(dir)` 设置 `page` 和 `app` 的输出根目录。构建时写入同级临时目录，页面、资源与组件包都完成后才替换 `<out>/<mode>`。独立资源目录一起切换，切换失败时回滚。S3 模式不会创建或清理输出目录。
- `setCacheDir(dir)` 指定缓存根目录，默认 `.cache/webc-site`。
- `setImportmap(enable = true)` 控制是否使用配置中的导入映射，默认启用。
- `setExtensionless(enable)` 控制是否省略静态资源后缀，省略时使用配置中的值，`s3` 默认省略。
- `setTran(enable)` 控制构建前是否调用翻译回调。S3 模式默认跳过翻译，其他模式读取配置中的 `tran`。
- `setWriteHistory(enable = true)` 控制是否写入页面历史。S3 模式始终只读历史。

### 静态资源

- `setCdnOut(dir)` 设置本地构建的资源输出目录。
- `setCdnPrefix(prefix)` 设置资源地址前缀，会补全末尾斜杠。
- `setSuffix(suffix)` 指定统一后缀，`setJsSuffix`、`setCssSuffix`、`setJsonSuffix`、`setWoff2Suffix`、`setSvgSuffix`、`setPngSuffix` 和 `setBinSuffix` 单独覆盖对应资源类型。
- `setEmit(emit)` 自定义静态资源写入。回调接收 `(buf, kind, ext, hash)` 并返回资源键。Markdown 键须保留 `.md` 后缀。
- `setS3Hooks(false)` 让外部发布器接管两组对象，跳过配置中的发布回调。
- `setConcurrency(n = 16)` 限制自定义资源写入回调的并发数。内置的内存和磁盘写入直接执行。

### 预览与回调

- `setPreview(enable)` 在构建后启动本地预览服务。
- `setHost(host)` 和 `setPort(port)` 指定预览监听地址与端口，省略时使用配置中的 `preview.host` 和 `preview.port`。
- `setTranslate(translate)` 注册翻译函数。启用翻译时在构建前调用 `translate(conf)`。
- `setPublish(publish)` 注册组件发布函数。仅当 `page` 启用组件视图且有正式组件时，调用 `publish(conf, comp_li, version, dict_map)`。请写入本次任务的 `conf.out_dir`。`dict_map` 按组件目录提供已解析的词典。

## 外部发布

`webc init` 生成以下 `dist.js`，由站点包接入构建器。发布时需要安装 [独立发布包](https://atomgit.com/anydb/webc/tree/main/pkg/s3) `@webc.site/s3`。仅构建或预览时可省略该依赖。

```js
#!/usr/bin/env -S bun
import dist from '@webc.site/site/dist.js'

await dist(import.meta.dirname)
```

在站点根目录运行 `./dist.js --dry-run` 可在没有私有配置的情况下检查清单。正式发布时，`./dist.js` 从根目录的 `.webc-dist.js` 读取本站的桶配置并核对域名。

自定义发布流程时，从 `@webc.site/site` 导入 `release`。用 `const [url, compile, prefix] = release(cwd)` 读取站点地址和 `s3.prefix`，再调用 `await compile(prefix, progress)`。可选的 `progress` 接收阶段名称和数量。两步共用同一次读取的 `site.nt`。构建器返回 `[assets, pages, lang_li]`，由调用方负责上传，跳过站点的发布回调。

## 构建结果

路由、演示与词典共用发布范围。展示站从正式组件和站点入口扫描，业务站只沿站点引用收集组件。直接或间接引用草稿会报出依赖链。服务端渲染和组件分发复用同一批词典。生产构建直接向打包器提供入口源码，从入口依赖图读取脚本和样式。只有开发服务与 `webc gen` 写入 `site/.gen`。

`page` 与 `s3` 共用图标、静态文件和服务线程脚本的生成流程。静态文件与配置中的样式一并检查，指向草稿资源的软链接会中止构建。磁盘构建直接复制普通静态文件，生成的图标只写入输出目录。`page` 的组件包直接消费内存中的下载清单和文件。普通业务站不会生成组件目录或演示入口。`app` 逐语言序列化页面数据，打包结束后再把数据作为参数写入离线脚本，避免打包器解析整站页面数据。

`await job.build()` 返回本次构建的摘要：

- `mode`：当前构建模式。
- `page` 和 `app` 返回 `out_dir` 与 `cdn_out_dir`。
- S3 模式返回 `s3: [assets, pages]`。两者分别对应独立资源域名和主站，按对象键保存 `[Buffer, MIME 类型, 完整摘要?]`。内置资源写入器提供完整摘要供发布器复用，页面和自定义写入结果由发布器计算摘要。首页键是 `index.html`，语言首页和文档键形如 `zh`、`zh/doc/dev`，类型为 `text/html; charset=utf-8`。
- `comp_li`：参与构建的组件名称列表。
- `lang_li`：按语言菜单顺序排列的本站语言列表。
- `route_li`：页面输出路径列表，省略语言前缀。
- `lang_hash_li`：每门语言的 `[i18n_hash, data_hash]` 资源哈希列表。
- `cdn_prefix` 是脚本、数据、词典和字体共用的资源地址前缀。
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

- `url` 是站点根地址，`name`、`author` 用于页面元信息。
- `from` 指定源语言。构建器从该语言的目录发现页面，读取发布状态并记录原文的修改时间。
- `lang.default` 指定访问者没有匹配语言时使用的语言，默认 `en`，必须在站点语言列表中。访问不带语言前缀的页面时，先匹配已保存的选择，再匹配浏览器语言，最后使用 `lang.default`。
- `lang.order` 按列表顺序指定置顶语言。上例将英语和简体中文置顶，同一语言只能指定一次，未启用的语言会跳过。
- 其余语言按内置顺序排列，自定义语言按代码排在最后。省略 `lang.order` 时，全部语言沿用内置顺序。构建器直接生成排好序的 `LANG_LI`，排序不改变 `lang.default`。
- `out` 指定输出根目录。
- `li` 按书写顺序配置顶栏外链。键名以小写字母开头，可包含小写字母、数字、连字符和下划线，对应 [LinkMenu](https://webc.site/zh/ui/LinkMenu) 的图标类名。值为完整的 HTTP 或 HTTPS 地址。留空时隐藏入口，只有一项时直接打开链接。
- 模板、词典、入口与历史记录分别位于站点目录下的 `pug/`、`i18n/`、`entry/`、`history.csv`。
- `doc_comp` 指定 Markdown 文档使用的组件，默认 `Code`、`H1`、`Md`、`O`。
- `css` 是全局样式表列表，`app` 模式会忽略。
- `math.font` 是含公式页面加载的字体样式表，`md` 控制文档链接、目录与图片基准地址以及外链新窗口行为。
- `favicon` 控制站点图标源文件、底色、留白、名称和主题色，`app` 模式不生成图标。
- `preview.host` 与 `preview.port` 是预览服务默认值。
- 默认使用内置 `pug/404.pug` 与 `view/http404.js` 渲染 404 页面，可在本地 `site/pug/404.pug` 或 `site/view/http404.js` 覆写，也可在 `site.nt` 设 `not_found: false` 关闭。

### 目标配置与发布

`page`、`app`、`s3` 段分别覆盖对应模式的配置，站点目录下的 `publish.js` 默认导出 `{ page, app, s3 }` 对象，合并到对应目标配置上。

- `prefix` 设置静态资源地址前缀，`page` 默认 `/a/`，`s3` 必须设置为与站点不同源的地址。
- `cdn_out` 设置本地资源目录，仅本地输出使用。`suffix` 设置资源后缀。Markdown 始终保留 `.md`。
- `extensionless` 控制是否省略资源后缀。
- `importmap` 设置外部依赖映射。名称和地址都要以 `/` 结尾，或都不以 `/` 结尾。`app` 模式必须提前打包所有依赖，不能保留导入映射。
- 在 `publish.js` 中配置 `s3.publish(assets, pages)`。构建器在内存中收集完整清单，等待发布回调完成。两组对象均以路径为键，以 `[Buffer, MIME 类型]` 为值。未配置回调时只构建。
- S3 按语言生成并压缩 HTML。多语言链接写入站点地图。
- 首屏图形维护在 [wait.svg](../../src/svg/wait.svg)。构建时只内联一份 SVG，`.W:before` 和 `.W:after` 共用同一个 `data:` 地址，无需额外请求图片。两层圆环以不同速度旋转，让内缘呈现流动感。修改图形会改变所有使用它的 HTML。
- 固定入口 `/B.js` 先注册导入映射，再并发加载样式和模块脚本。全部请求结束后移除 `body` 的 `W` 类。系统设置为减少动态效果时图形静止，禁用脚本时直接显示静态正文。
- 发布时按对象类型设置 `Content-Type`。先上传哈希资源。首次接入时先写 `B.js`，再写普通页面和首页。后续发布在首页之后切换 `B.js`。为 `/B.js` 设置 `Cache-Control: no-store`，并让 CDN 和服务工作线程跳过缓存。
- `webc site s3 --preview` 直接从内存提供页面和静态资源，跳过发布回调。除根路径外，末尾带斜杠的地址以 301 跳转到无尾斜杠的地址，并保留查询参数。

### 导航与路由

站内跳转按路由确定所需侧栏，正文与侧栏并行读取。相同地址的侧栏与搜索共用在途请求，最后一个读取方离开后才中止请求。离线应用直接读取内嵌数据。

`nav` 与 `route` 都以输出路径 `out` 为键；`nav` 中的条目按书写顺序出现在顶栏，高亮匹配取 `out` 的静态前缀（如 `doc/{path}` 匹配 `doc` 与 `doc/*`）。带占位符的 `nav` 条目必须显式指定 `href`（例如 `href: doc`）。

每项支持的字段如下：

- `i18n`：仅 `nav` 使用，对应翻译键，默认取 `out`。
- `href`：仅 `nav` 使用，导航链接目标输出路径，默认取 `out`。
- `src`：来源文件模板，支持 `{lang}`、`{name}` 与 `{path}`。省略时视为只有输出的虚拟页面。
- `view`：渲染视图名称，默认 `doc`。
- `ignore`：忽略的文件名或相对路径列表。
- `rss`：设为 `true` 时加入默认 RSS，也可填写频道名称。
- `back`：返回目标，包含 `out`、翻译键 `i18n` 和 `mode`（`all` 或 `mob`）。
- `href_base`、`dir_base`、`img_base`：覆盖文档链接、目录与图片基准地址。
- `ext_blank`：覆盖是否让外链在新窗口打开。

文档路由统一使用 `doc/{path}` 与 `href: doc`：

- `README.md` 会归并到目录路由（根目录 `README.md` 输出为 `doc`，子目录 `<dir>/README.md` 输出为 `doc/<dir>`）。
- 只要站点定义了包含 `{lang}` 的 `doc/*` 路由，就必须在 `<doc_root>/index.nt` 中声明非空的侧栏顺序（支持平铺列表或嵌套映射，条目可省略 `.md` 后缀）。缺失或为空时会直接中止构建。
- `index.nt` 省略 `README` 时，文档首页 `doc` 仍固定排在最前；未列入的页面按路径字母序追加在末尾。
- 子目录中的 `name.md` 若去掉 frontmatter 后只包含一个一级标题（`# 标题`），会作为该目录的分组标签，不生成独立页面；译文缺失时回退到源语言标题。包含正文的 `name.md` 仍按普通页面处理。

页面按输出路径稳定排序，同一输出只保留首个匹配来源。

- 发布时，源文头部的 `publish: false` 会排除对应路由、组件、词典和多语言索引。公开组件或其演示直接或间接引用草稿时，构建会列出依赖链并停止。
- 已发布页面的译文缺失、为空或单独标为草稿时，`release()` 会使用源文，词典缺词也按源语言补齐。预演和正式发布按路径汇总英文警告。直接运行 `webc site` 时仍严格检查并保留上次成功的构建目录。
- 开发模式（`webc dev`）：标为 `publish: false` 的页面与组件仍展示简介、正文与演示，并在卡片和标题处标注「未发布」标签，但不进入 `llms.txt`、`sitemap.xml` 与 RSS。缺失译文不影响浏览已有语言，访问未翻译的文档或博客语言路径时返回 404。

## 多语言索引

在 `site.nt` 中把 `url` 设为正式站点的完整地址，例如 `https://webc.site`。`page` 和 `s3` 都在主站发布语言索引和站点地图。开发服务器采用 `page` 的路径。离线应用只输出 `index.html` 和 `app.js`。

- `/llms.txt` 按语言列出索引入口，默认访问语言排在首位。
- `/zh/llms.txt` 按文档、博客和组件分组，列出标题、简介和 Markdown 地址。其他语言将 `zh` 换成对应语言代码。
- `/sitemap.xml` 是提交给搜索引擎的总索引。每种语言从 `/zh/sitemap.xml.gz` 这样的文件开始，超过 50,000 个网址或解压后 50 MiB 时继续生成 `sitemap-2.xml.gz` 等分片。部署时按原样提供 gzip 文件，避免再次压缩。
- 每条站点地图记录只收录规范网页地址，列出可用译文和指向 `lang.default` 的 `x-default`。源文有历史记录时写入 `lastmod`。译文没有独立修改记录，省略该字段。

### Markdown 正文

只有带源文件的页面才导出正文。构建会去掉头部元数据，仓库文件和图片复用 `md` 的基准地址。

- `page` 直接提供 `/zh/index.md`、`/zh/doc/dev.md` 等文件。正文之间可以通过这些路径互链。
- S3 模式把正文放在资源集合中，键名为 `<hash>.md`，类型为 `text/markdown; charset=utf-8`。构建器先确定正文地址，再生成引用该地址的页面和索引。
- 在 `s3` 模式下，正文中的文档互链指向对应语言的网页，避免两篇文档的文件名互相依赖。网页提供当前版本的 Markdown 地址。

首屏和后续导航按视图编号共用模块加载任务。文章切换时复用已加载的视图代码，页面内容和挂载状态仍由当前页面管理。加载失败后，下次导航会重新请求模块。

网页通过 `rel="describedby"` 指向语言索引，通过 `rel="alternate" type="text/markdown"` 指向正文。切换页面或语言时，规范地址、语言互链、分享摘要和结构化数据同步更新。404 页面标记为 `noindex`。

格式参考 [llms.txt 提案](https://llmstxt.org/)、[站点地图协议](https://www.sitemaps.org/protocol.html)和 [Google 多语言网页指南](https://developers.google.com/search/docs/specialty/international/localized-versions)。

## 公开文件

项目根目录的 `public/` 对应网站根路径。开发时由 Rsbuild 提供文件，`page` 将其复制到输出目录，S3 模式将其读入主站对象集合。离线应用不包含这些文件。

- 站点图标读取站点目录下的 `logo.svg`。本地构建将源文件复制为 `public/favicon.svg`。S3 模式在内存中生成同名对象。两种模式都会生成 `favicon.ico`、PNG 和应用清单。浏览器从 `/favicon.ico` 读取标签页图标。
- 开发服务器扫描路由时只读取源文，访问页面、目录或索引时才读取对应语言的译文。译文和缺译结果都缓存到下一次扫描。发布时检查全部译文，缺译处理取决于所用入口。
- 开发服务器把站点、组件与扩展目录中短时间内的保存合并为一次扫描。扫描按顺序执行，成功后切换路由。配置有误时保留现有页面，修正后再保存即可重试。
- 开发服务器监听图标源文件。保存后自动重新生成图标并通知页面刷新。若 SVG 暂时无法解析，保留上一版图标，修正后继续更新。
- 应用清单为 192 和 512 像素分别提供透明图标和可裁切图标。可裁切图标和 Apple 触屏图标使用 `favicon.bg` 作为底色。`favicon.pad` 表示 64 单位画布上的单侧留白，默认 12。可裁切图标至少留 14，保证方形图案的四角也在[圆形安全区](https://www.w3.org/TR/appmanifest/#icon-masks)内。
- 提交图标源文件、站点配置和手工维护的公开文件。`public/` 下自动生成的图标和应用清单无需提交，文件名见项目根目录的 `.gitignore`。
- 首次启动时会创建缺失的 `robots.txt`，之后保留手工修改。域名变更时请同步更新其中的站点地图地址。
- 可将域名验证文件放在 `public/`。站点地图和 RSS 根据路由生成，无需手动维护。

## 开发时排查错误

`bun dev` 读取站点配置、文档索引和翻译词条时，语法错误会标出文件路径、行号和出错位置。遇到缩进错误时，先检查上一行是否已经写了值。

开发服务器运行期间，配置解析失败会保留上一次可用的页面。修正后保存即可重试。修改文档来源目录时，服务会更新监听目录。文档索引放在第一个路径变量之前的固定目录下。重复路径和指向同一目录的软链接只监听一次。

## 辅助导出

按路径导入时还会暴露以下构建辅助接口：

- `@webc.site/site/conf.js` 的 `confLoad(options)`：参数包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap`，返回归一化后的站点配置。
- `@webc.site/site/dev.js` 默认导出开发服务器启动函数，参数包括 `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`cache_dir`、`port`、`host`。
- `@webc.site/site/route.js` 的 `routeScan(conf)`：返回 `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`。有源文件的页面通过 `page.source.text(lang)` 读取正文。原来调用 `text.get(lang)` 的地方改为调用该函数，判断有无译文时与 `undefined` 比较。
- [命令行工具](https://www.npmjs.com/package/@webc.site/cli) 已配置翻译与组件发布回调。

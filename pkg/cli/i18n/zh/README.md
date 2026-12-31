# @webc.site/cli

`webc` 命令行工具，负责组件脚手架生成、热更新调试、两步式独立 Web 组件构建、基于 Git 与相对路径软连接的组件同步、多语言翻译编译及静态展示站构建。

构建脚本通过 `@webc.site/site` 使用站点接口。项目检查配置从 `@webc.site/cli/knip.js` 引入。

## 安装

安装全局命令行工具（需先安装 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

创建并预览单个组件或完整展示站：

```sh
# 在 ui/Alert 下生成组件、样式、词条与演示模板
webc new Alert

# 启动全库展示站开发服务器
webc dev

# 启动单组件调试服务器
webc dev Copy
```

两步构建独立组件，或从父目录的 `webc` 仓库同步软连接组件。

```sh
# 第一步：将 ui/ 编译为可读、相对路径、保留必要外部依赖的可下载组件 (dist/dl)
webc dl

# 第二步：从 dist/dl 生成面向 CDN/npm 发布的压缩与可在线 URL import 产物 (dist/pub)
webc pub

# 在父目录克隆或更新 ../webc，扫描项目引用并把组件及其传递依赖软连接到 ext/webc
webc add

# 显式软连接指定组件，或跳过 git pull 复用本地仓库
webc add Copy --no-pull
```

翻译并构建展示站或语言包：

```sh
# 校验 .nt 语法并通过 @i18n.site/sdk 执行增量翻译
webc tran

# 仅编译语言包到 dist/i18n
webc i18n

# 构建并预览静态站点
webc site --preview
```

## 命令行参数

### 创建站点

```sh
mkdir workspace && cd workspace
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun dev
```

执行 `webc init` 时会在当前工作区并发浅克隆（不存在时）或快进更新（已存在且干净时）`webc/` 与 `skill/`，随后在 `demo/` 创建骨架并自动建立 `ext/webc/` 与 `skill/` 相对路径软链（误在已有 `webc/` 或 `skill/` 的目录省略子目录名时会提示退出）。

- `--local /path/to/webc`：关联本地 `webc` 仓库（跳过克隆 `webc`）
- `--webc-repo <url>`：自定义 `webc` 仓库地址，默认 `https://atomgit.com/anydb/webc.git`
- `--skill-repo <url>`：自定义 `skill` 仓库地址，默认 `https://atomgit.com/anydb/webc.skill.git`
- `--no-pull`：已有 `webc/` 或 `skill/` 时跳过 `git pull` 离线复用
- `--no-sync`：跳过同步 `webc/`、`skill/` 与自动软链

需要组件列表和详情页时在 `--pages` 中加入 `ui`。新组件默认是草稿，可先用 `webc dev Alert` 调试。

### `hook <action>`

安装或执行仓库 Git 钩子（`install` | `pre-commit`）：

- `webc hook install`：由 `bun i` 的 `prepare` 生命周期自动触发；并发克隆或快进更新父目录 `../webc` 与 `../skill`（跳过有未提交改动的仓库，离线失败仅告警），配置 `core.hooksPath` 为 `.githooks`，并补齐 `ext/webc/` 与 `skill/*.md` 相对路径软链（不覆盖已有本地文件）
- `webc hook pre-commit`：依次执行 `bun fmt --staged`、`webc check`、暂存 SVG 压缩、`codegraph` 同步与可选的 `tool/pre-commit.js`
- `--repo <url>`：自定义 `skill` 仓库地址，默认 `https://atomgit.com/anydb/webc.skill.git`
- `--webc-repo <url>`：自定义 `webc` 仓库地址，默认 `https://atomgit.com/anydb/webc.git`
- `--no-pull`：跳过 `git pull`，直接基于本地 `../webc` 与 `../skill` 建立软链

### `new <name>`

首字母决定脚手架类型。已有目录不会被覆盖。

- `webc new motionCurve` 使用小驼峰命名，生成纯脚本入口 `_.js` 和暂缓发布的 `i18n/<from>/README.md`。
- `webc new Alert` 使用大驼峰命名，生成组件入口、样式、说明文档、组件词条和独立演示。

- `<name>`：必填位置参数，组件名称
- `--ui-dir`：组件库根目录，默认 `ui`
- `--from`：源语言，默认沿用站点的 `from`，未配置时用 `zh`
- `--cat`：写入 `site/compGroup.js` 的分类名。默认把小驼峰工具归入 `cat_js`，大驼峰组件归入 `cat_ui`。`.api` 适配器跟随同名组件。

### `check`

`webc check` 和提交钩子共用样式单位、代码规范、组件依赖、软连接和 Knip 检查。组件展示站会检查公开组件及其演示是否依赖草稿。新建与检查组件时都读取 `site/compGroup.js` 中的 `GROUP_LI` 数组，注释里的名称不算登记。

- `import-cycle` 列出静态导入与再导出形成的闭环。动态导入、`require` 调用和按原文或地址读取的资源不参与判断。
- `import-layer` 指出跨层引用。组件不能引用站点、后端或构建工具，站点不能直接引用后端，工具包不能引用站点项目或后端。动态导入也遵守这些边界。

项目根目录的 `knip.config.js` 从 `@webc.site/cli/knip.js` 引入共享配置。`siteKnip(import.meta.dirname)` 登记实际存在的构建入口和路由启用的视图。Knip 通过 `package.json` 中的 `bun test` 识别测试。启用组件展示后才把组件与演示入口列为独立模块。工具函数仍须有实际调用方。

### `dev [comp]`

启动单组件隔离调试或展示站开发服务器。未传 `--from` 时沿用站点源语言，独立组件库默认使用 `zh`。

- `[comp]`：可选组件名，省略时启动整站展示服务
- `--ui-dir`：组件库根目录，默认 `ui`
- `--site-dir`：展示站源码目录，默认 `site`
- `--conf, -c`：站点配置文件路径，默认读取 `<site-dir>/site.nt`
- `--from`：源语言，默认沿用站点的 `from`，未配置时用 `zh`
- `--port`：Web 调试端口，默认 `3000`
- `--host`：监听主机地址，默认 `127.0.0.1`

### `dl`

按源语言的 `i18n/<from>/README.md` 判断发布状态。`publish: false` 的组件不进入下载包。公开组件直接或间接依赖草稿时，命令在清理输出目录前报错并列出依赖链。

将可发布组件编译为可读、保留必要外部依赖的独立 ESM 目录（`<Comp>/_.js`、`<Comp>/_.css`、`<Comp>/i18n/<lang>.js`、共享运行时 `_/` 与 `manifest.json`）。

- `--ui-dir`：组件库根目录，默认 `ui`
- `--from`：源语言，默认沿用站点的 `from`，未配置时用 `zh`
- `--out`：输出目录，默认 `dist/dl`
- `--tran`：构建前先执行 `tran` 增量翻译，默认 `false`

### `pub`

按 `dl/manifest.json` 的文件名与摘要读取下载包，忽略清单外文件。缺文件、路径无效或摘要不符时终止。生成根目录含压缩 `<Comp>.js`（内联 CSS、去重拆分 `svg/<hash>.js`、单组件目录 `i18n/<Comp>/<lang>.js`）及 `dl/` 子目录的双层发布包。

- `--dl`：第一步构建结果目录，默认 `dist/dl`
- `--out`：发布包输出目录，默认 `dist/pub`
- `--name`：生成的 `package.json` 包名，默认 `@webc.site/ui`
- `--ver`：指定包版本号，省略时读取当前工作目录 `package.json` 或回退 `0.1.0`

### `add [comp..]`

在宿主项目父目录自动克隆或快进拉取 `webc` 仓库（默认 `../webc`），扫描项目源码、配置的样式和启用的内置视图，将所需组件及其传递依赖以相对路径软连接至 `site.nt` 的 `ext` 目录。清理软连接时使用同一组入口。工作区存在未提交改动时跳过拉取。拉取失败会报错，可用 `--no-pull` 显式选用本地副本。

- `[comp..]`：可选位置参数；省略时自动扫描项目引用，指定时按给定组件及其传递依赖建立软连接
- `--ext, --out`：目标目录，覆盖站点的 `ext`，未配置时用 `ext/webc`
- `--from`：直接指定本地 `ui` 目录，跳过 `git clone` 与 `git pull`
- `--repo`：克隆 `webc` 时使用的 Git 仓库地址，默认 `https://atomgit.com/anydb/webc.git`
- `--site-dir`：用于扫描启用内置视图的站点配置与入口目录，默认 `site`
- `--pull` / `--no-pull`：父目录已存在 `webc` 仓库时是否执行 `git pull`，默认 `true`
- `--list`：列出已软连接的组件与状态
- `--check`：校验是否存在悬空、错误或冲突软连接，异常时以非零状态退出
- `--prune`：清理不再被项目源码或传递依赖引用的软连接

使用多语言的组件会通过相对导入依赖 `$i18n/_.js`。`webc dl` 会编译组件入口、入口引用的辅助 JS 模块和 `default.js` 中的 `$i18n` 宏。`webc add` 会自动连接该模块及其传递依赖，单独连接时使用 `webc add '$i18n'`，发布到 CDN 后对应 `$i18n.js`。

### `site [mode]`

用 `webc site app`、`webc site page` 或 `webc site s3` 选择构建模式。省略时构建 `page`。仓库内可以用 `bun site` 代替 `webc site`。

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` 适合手机 WebView。入口用 `#/zh/doc/dev` 形式的路由。页面数据、演示、词条和代码依赖都打进一个 JS。样式随包内嵌，使用系统字体。业务接口仍由应用提供。
- `page` 将整个 `page/` 部署到站点根目录。服务器需将 `/zh/doc/dev` 映射到 `/zh/doc/dev.html`。站内跳转按需加载 JSON。保留 404、RSS、站点地图和图标。仅启用组件展示且有可发布组件时生成 `/c/` 组件包。
- `s3` 只在内存中构建。资源域名提供哈希资源及 `<hash>.md` 正文，主站提供网页、索引和站点地图。资源域名需允许主站跨域读取。首页使用 `index.html`，其他页面直接使用 `zh`、`zh/doc/dev` 等对象键。旧链接 `/zh/` 以 301 跳到 `/zh`，保留查询参数。

两种在线模式都会在站点根目录发布 [llms.txt](https://llmstxt.org/) 和 `sitemap.xml`。模型从 `/llms.txt` 选择语言，再从 `/zh/llms.txt` 查找对应的 Markdown 正文。搜索引擎只需提交 `/sitemap.xml`，它会列出各语言的 gzip 分片。`page` 的正文地址形如 `/zh/doc/dev.md`，`s3` 的正文地址由 `s3.prefix` 和文件名组成。请确保正文可公开读取。

把发布设置写入 `site/site.nt`，其中 `url` 用于生成规范地址和索引里的绝对链接。

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` 指定 `page` 和 `app` 的输出根目录。`from` 指定扫描页面和翻译时使用的源语言。
- `lang.default` 是访客语言未匹配时使用的语言，默认为 `en`，必须是站点支持的语言；`lang.order` 指定语言菜单优先顺序。
- `webc site` 严格检查译文。新站自带的 `./dist.js` 在缺译时回退到源文，按路径汇总警告。先设置 `s3.prefix` 并运行 `./dist.js --dry-run`，再按[发布说明](https://atomgit.com/anydb/webc/tree/main/pkg/s3)配置站点根目录的 `.webc-dist.js`。
- `page.prefix` 指定资源路径，默认 `/a/`。改成 `/static/` 后，资源也会写入 `page/static/`。
- `s3.prefix` 填写独立资源域名及路径。发布前请替换示例域名。`s3.extensionless` 设为 `false` 可保留各类文件原有后缀。
- `page` 可设置 `cdn_out` 指定单独的资源输出目录。输出目录相对工作目录解析。请使用专用目录，构建成功后会整体替换。
- 在顶层设置 `tran: true` 可在本地构建前运行增量翻译。S3 模式只读取现有译文。

`publish.js` 与 `site.nt` 位于同一目录，在构建时加载。下面的例子让 Page 打包依赖，让 S3 从 jsDelivr 加载指定版本的 `lang`。若 Page 也使用相同映射，在导出对象中增加 `page: { importmap }`。

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` 的键可精确匹配模块，也可用结尾带 `/` 的包前缀匹配子路径。前缀映射的值也要以 `/` 结尾。省略映射时使用本地依赖打包。App 始终打包依赖。
- 在 `publish.js` 中配置 `s3.publish(assets, pages)`。构建器在内存中收集完整清单，等待发布回调完成。两组对象均以路径为键，以 `[Buffer, MIME 类型]` 为值。未配置回调时只构建。
- S3 按语言生成并压缩 HTML。页面通过固定的 `/B.js` 加载样式、导入映射和业务脚本。多语言链接写入站点地图。
- 发布时按对象类型设置 `Content-Type`。先上传哈希资源。首次接入时先写 `B.js`，再写普通页面和首页。后续发布在首页之后切换 `B.js`。为 `/B.js` 设置 `Cache-Control: no-store`，并让 CDN 和服务工作线程跳过缓存。
- `webc site s3 --preview` 直接从内存提供页面和静态资源，跳过发布回调。除根路径外，末尾带斜杠的地址以 301 跳转到无尾斜杠的地址，并保留查询参数。
- 资源名来自最终内容的哈希。构建器先处理被引用的文件，再重写引用并计算上层文件的哈希。分块形成环时构建失败并列出引用链。

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` 或 `-c` 指定站点配置文件，默认读取 `site/site.nt`。
- `--preview` 在构建后启动预览服务，监听地址由 `preview.host` 和 `preview.port` 决定。

### `i18n`

正式构建按源语言说明筛选本地与外部组件，扫描项目根目录时同样排除草稿。显式指定草稿目录会报错。开发词典可包含草稿，不能上传。命令输出语言与文件名的映射。

- `--dir`：扫描目录数组，默认 `['ui']`
- `--from`：源语言，默认沿用站点的 `from`，未配置时用 `zh`
- `--mode`：编译模式，支持 `prod`、`comp` 与 `dev`，默认 `prod`
- `--suffix`：生产包文件名后缀，设为空串时输出裸哈希名，默认 `.js`
- `--out`：本地输出目录，开发模式默认 `.cache/i18n`，其他模式默认 `dist/i18n`
- `--s3`：上传生产语言包到对象存储并把返回链接写入 `lang_map`，默认 `false`
- `--tran`：编译前先调用 `tran` 翻译词条，默认 `false`
- `--include-demo`：是否包含 `demo` 目录下的词条，默认 `false`

### `tran`

先用 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) 校验单层 `.nt` 语法与插值变量，再调用 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻译词条与文档。

- `--dir`：待翻译目录数组，为空且存在 `i18n.nt` 时按配置文件规则执行
- `-c, --conf`：指定任务配置文件路径
- `--from`：源语言代码，默认 `zh`
- `-t, --to`：指定目标语言代码数组，支持逗号分隔或重复传参
- `--api-conf`：模型接口配置文件路径（默认读取 `I18N_API_CONF` 或系统配置目录 `i18n.site/api.nt`）
- `-j, --jobs`：全局翻译并发上限
- `--theirs`：存在 Git 冲突标记时优先采用合入侧，默认 `false`
- `--purge`：清空目标目录译文缓存并退出，不请求翻译接口，默认 `false`
- `--check`：翻译前执行 `.nt` 结构校验，可用 `--no-check` 跳过，默认 `true`
- `--plain`：强制按行输出翻译进度，默认在终端自动刷新进度栏，默认 `false`
- `--quiet`：关闭实时翻译进度输出，默认 `false`
- `--retry`：部分文件失败时的自动补译重试轮数，默认 `3`

## 配置文件

### 翻译任务配置 `i18n.nt`

运行 `webc tran` 且未指定 `--dir` 时，在工作目录查找 `i18n.nt`（NestedText 列表结构，每项一条规则）：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
  ignore:
    - ^ui/i18n$
  replace:
    - https://0.webc.pub/$lang/
```

- `dir`：待扫描的 `i18n` 目录路径或通配模式（支持单值或列表），缺省 `./**/i18n`
- `from`：源语言代码，省略时按目录已有语言推断（英语优先）
- `to`：目标语言代码列表，省略时翻译至除 `from` 外的全部支持语言
- `ignore`：标准正则（单值或列表），作用于无前导 `./` 的相对路径，需用 `^`、`$` 锚定（如 `^ui/i18n$` 不影响其子目录）
- `replace`：普通字符串 URL 模板（单值或列表），必须包含 `$lang` 且不可出现其他 `$`，按子串将源语言替换为目标语言；修改模板后需清缓存重译

### 模型接口配置 `api.nt`

默认路径为 `~/.config/i18n.site/api.nt`，可通过环境变量 `I18N_API_CONF` 或 `--api-conf` 覆盖；首次调用且文件不存在时自动生成内置免费模型配置：

```nt
api:
  - base: https://api.example.com/v1
    token:
      - sk-xxx
    model: deepseek-v4.1-flash
    think: medium
concurrency: 4096
fallback: true
```

- `api`：兼容 OpenAI 对话补全协议的端点列表，每项含 `base`、`model`、可选 `token`（单值或列表，留空停用该端点）与可选 `think`（`off` / `low` / `medium` / `high` / `max`，默认 `medium`）
- `concurrency`：所有端点与令牌共享的全局并发总上限，默认 `4096`
- `fallback`：自配端点全部失败时是否自动回退至内置后备模型，默认 `true`

### 术语表 `i18n.term.nt`

可置于 `i18n.nt` 同级（全局）或各任务目录 `dir` 下（同名整条覆盖）：

```nt
快猫星云: FlashCat
登录:
  en: SignIn
微软:
  _: Microsoft
  ja: MS
```

- 字符串值对所有目标语言统一替换；语言字典按目标语言指定，`_` 为其余语言默认译名
- 完整用法与缓存说明详见 [编译期多语言与文档规范](../../../../i18n/zh/guide/i18n.md)

### 对象存储上传环境变量

运行 `webc i18n --s3` 时，通过 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 按内容哈希上传语言包，使用 `--suffix` 决定写入带扩展名对象还是无后缀对象。

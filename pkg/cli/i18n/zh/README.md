# @webc.site/cli

`webc` 命令行工具，负责组件脚手架生成、热更新调试、两步式独立 Web 组件构建、零 npm 组件下载安装、多语言翻译编译及 Web 与 Lynx 生产打包。

各子命令同时作为模块按路径导出，可在 Node 或 Bun 脚本中以编程方式调用。

## 安装

安装全局命令行工具（需先安装 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

创建并预览单个组件或完整展示站：

```sh
# 在 ui/Alert 下生成组件、样式、词条与预览模板
webc new Alert

# 启动全库展示站开发服务器
webc dev

# 启动单组件调试服务器，并附带 Lynx bundle 服务与桌面容器
webc dev Copy --lynx --desktop
```

两步构建零 npm 依赖独立组件，并下载到目标目录：

```sh
# 第一步：将 ui/ 编译为可读、相对路径、零 npm 依赖的可下载组件 (dist/dl)
webc dl

# 第二步：从 dist/dl 生成面向 CDN/npm 发布的压缩与可在线 URL import 产物 (dist/pub)
webc pub

# 从默认 npm CDN 下载 Copy 及其依赖组件到 src/ui（不改 package.json）
webc add Copy

# 按需仅下载指定语言并自定义来源或输出目录
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

翻译并构建整站或双端应用：

```sh
# 校验 .nt 语法并通过 @i18n.site/sdk 执行增量翻译
webc tran

# 仅编译双端语言包到 dist/i18n
webc i18n --target all

# 编译语言包并构建 Web 与 Lynx 生产产物
webc build --target all

# 构建独立展示站（同步导出 /c/ 在线组件包），可同时启动本地预览服务
webc site --preview
```

## 命令行参数

### `new <name>`

在指定组件目录下生成纯函数式组件脚手架。

- `<name>`：必填位置参数，组件名称
- `--ui-dir`：组件库根目录，默认 `ui`
- `--from`：源语言代码，默认 `zh`

### `dev [comp]`

启动单组件或全展示站开发服务器。

- `[comp]`：可选组件名，省略时启动整站展示服务
- `--ui-dir`：组件库根目录，默认 `ui`
- `--from`：源语言代码，默认 `zh`
- `--port`：Web 调试端口，默认 `3000`（Lynx 服务使用 `port + 1`）
- `--host`：监听主机地址，默认 `127.0.0.1`
- `--lynx`：同时启动 Lynx 编译开发服务器与 `/_webc_reload` 自动刷新通道，默认 `false`
- `--desktop`：开启 Lynx 调试并启动 `desktop/lynxtron` 桌面调试宿主，默认 `false`

### `dl`

第一步构建：将组件目录编译为可读、零 npm 依赖的独立 ESM 目录（`<Comp>/_.js`、`<Comp>/_.css`、`<Comp>/i18n/<lang>.js`、共享运行时 `_/` 与 `manifest.json`）。

- `--ui-dir`：组件库根目录，默认 `ui`
- `--from`：源语言代码，默认 `zh`
- `--out`：输出目录，默认 `dist/dl`
- `--tran`：构建前先执行 `tran` 增量翻译，默认 `false`

### `pub`

第二步构建：仅读取 `dl` 输出目录，生成根目录含压缩 `<Comp>.js`（内联 CSS、去重拆分 `svg/<hash>.js`、单组件目录 `i18n/<Comp>/<lang>.js`）及 `dl/` 子目录的双层发布包。

- `--dl`：第一步构建结果目录，默认 `dist/dl`
- `--out`：发布包输出目录，默认 `dist/pub`
- `--name`：生成的 `package.json` 包名，默认 `@webc.site/ui`
- `--ver`：指定包版本号，省略时读取当前工作目录 `package.json` 或回退 `0.1.0`

### `add <comp..>`

从第一步 `dl` 产物下载零 npm 组件与传递依赖至目标目录，不修改宿主 `package.json`，并在输出目录维护 `cache.csv` 保护本地手改文件（发现本地修改时默认跳过，不覆盖）。

- `<comp..>`：必填位置参数，支持组件名（`Copy`）、包限定名（`@scope/pkg@ver/Comp`）或在线 URL
- `--from`：组件来源，支持 npm 包名、本地目录或远程 HTTP 地址，默认 `@webc.site/ui`
- `-o, --out`：目标写入目录，默认 `src/ui`
- `--lang`：指定下载的语言代码列表（回退源语言始终保留；省略时下载全部可用语言）
- `--force`：存在本地手改文件时强制覆盖，默认 `false`

### `site`

构建可发布的静态组件展示站，在各语言下输出组件列表 JSON 与 Markdown 文档，并在 `/c/` 挂载独立发布包（含 `/c/dl/`）。

- `--ui-dir`：组件库根目录，默认 `ui`
- `--site-dir`：展示站源码目录，默认 `site`
- `--from`：源语言代码，默认 `zh`
- `--out`：输出目录，默认 `dist/site`
- `--suffix`：内容哈希语言包文件名后缀，默认 `.js`
- `--s3`：将生产语言包通过 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 上传至对象存储，默认 `false`
- `--tran`：构建前先执行 `tran` 增量翻译，默认 `false`
- `--preview`：构建后启动本地 HTTP 预览服务（含 SPA 回退），默认 `false`
- `--port`：本地预览端口，默认 `4173`
- `--host`：本地预览主机地址，默认 `127.0.0.1`

### `i18n`

扫描目录内全部组件词条，编译生成开发态按组件模块或生产态内容哈希汇总语言包。

- `--dir`：扫描目录数组，默认 `['ui']`
- `--from`：回退源语言代码，默认 `zh`
- `--target`：编译目标，支持 `web`、`lynx` 或 `all`，默认 `web`
- `--mode`：编译模式，支持 `prod` 与 `dev`，默认 `prod`
- `--suffix`：生产包文件名后缀，设为空串时输出裸哈希名，默认 `.js`
- `--out`：本地输出目录，默认 `dist/i18n`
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

### `build`

执行生产语言包编译、`$i18n` 抽象语法树替换与 Rsbuild 双端构建。

- `--entry`：入口文件路径，省略时自动查找首个组件下的 `demo/_.js` 或 `_.js`
- `--dir`：词条扫描目录数组，默认 `['ui']`
- `--from`：源语言代码，默认 `zh`
- `--target`：构建目标，支持 `web`、`lynx` 或 `all`，默认 `web`
- `--suffix`：生产语言包后缀，默认 `.js`
- `--out`：输出根目录，默认 `dist`
- `--s3`：将语言包上传到对象存储并将线上 URL 注入入口配置，默认 `false`
- `--tran`：构建前自动执行 `tran`，默认 `false`
- `--desktop`：同步构建 Lynx 产物并将 `main.lynx.bundle` 复制到 `desktop/lynxtron`，默认 `false`

## 配置文件

### 翻译任务配置 `i18n.nt`

运行 `webc tran` 且未指定 `--dir` 时，在工作目录查找 `i18n.nt`：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：待扫描的 `i18n` 目录路径或通配模式
- `from`：源语言代码
- `to`：目标语言代码列表，省略时翻译至全部支持语言

模型接口配置 `api.nt`、术语表 `i18n.term.nt` 与翻译缓存机制由 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 统一管理。

### 对象存储上传环境变量

开启 `--s3` 时，通过 [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) 按内容哈希上传语言包，使用 `--suffix` 决定写入带扩展名对象还是无后缀对象。

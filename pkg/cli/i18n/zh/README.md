# @webc.site/cli

`webc` 命令行工具，负责组件脚手架生成、热更新调试、组件分发安装、多语言翻译编译及 Web 与 Lynx 生产打包。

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

安装组件并翻译构建多语言产物：

```sh
# 复制 Copy 及其相对依赖组件到 src/ui，并补充 package.json 依赖
webc add Copy

# 校验 .nt 语法并通过 @i18n.site/sdk 执行增量翻译
webc tran

# 仅编译双端语言包到 dist/i18n
webc i18n --target all

# 编译语言包并构建 Web 与 Lynx 生产产物
webc build --target all

# 构建独立展示站静态文件，可同时启动本地预览服务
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

### `site`

构建可发布的静态组件展示站，并在各语言下输出组件列表 JSON 与 Markdown 文档。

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

### `add <comp..>`

将指定组件及其依赖的同库相对组件递归复制到目标目录，并自动写入第三方包依赖。

- `<comp..>`：必填位置参数，支持一次传入多个组件名
- `--from-dir`：组件源目录，默认读取 `@webc.site/cli` 内置组件目录（工作区内指向仓库 `ui`）
- `--dest`：目标写入目录，默认 `src/ui`
- `--install`：写入缺失第三方包后是否执行包安装（支持 `bun` / `pnpm` / `npm`），可用 `--no-install` 关闭，默认 `true`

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

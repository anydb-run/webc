# 阶段 3：命令行工具、组件源码分发与生产语言包管线

本阶段目标是在 `pkg/cli`（`@webc.site/cli`）中实现全部命令行工具，打通独立组件创建、单组件隔离调试、`webc add` 源码拷贝安装、多语言翻译及生产目录扫描打包上传闭环。

## 1. 独立组件目录规范（`ui/<Comp>/`）

参考 `webc.site` 的 AI 友好隔离架构，每个组件完全自洽，可独立启动开发调试：

```text
ui/Copy/
├── _.js          # 组件入口函数 (export default (dom, ...) => unmount)
├── _.styl        # 组件 Stylus 样式 (根命名空间 .Copy)
├── i18n/         # 组件独立词条目录
│   ├── zh/
│   │   └── _.nt  # 单层平铺源语言词条
│   └── en/
│       └── _.nt  # 译文词条（由 webc tran 生成）
└── demo/         # 独立调试与文档演示（禁止与组件源码耦合后端链路）
    ├── _.js      # 构造假数据与多状态预览，包含实时语言切换控件
    ├── _.styl    # 仅属于 demo 展示排版的样式
    └── i18n/     # demo 自身文案的 .nt 词条及 README.md 文档
```

约束约定：

- 禁止在组件 `_.styl` 中使用 `@import` 导入其他组件样式；组件依赖全部在 `_.js` 中通过显式 JS `import` 表达（例如 `import '../Button/_.js'`），从而让工具链能通过一次 JS AST 扫描精确算出全部依赖树
- `demo/_.styl` 仅用于预览页面布局，执行 `webc add` 安装组件时默认不拷贝 `demo/` 目录

## 2. `@webc.site/cli` 核心子命令设计

入口文件采用 `#!/usr/bin/env -S bun`（遵循 `skill/js.md`），按子命令拆分独立纯函数模块：

- `webc new <Comp>`
  - 在 `ui/<Comp>/` 下生成标准组件骨架：`_.js`、`_.styl`、`i18n/<src_lang>/_.nt` 与 `demo/` 最小可运行预览
- `webc dev [Comp]`
  - 启动单组件隔离开发服务器（调用 Rsbuild dev server）：仅编译指定组件及其直接/传递依赖，零后端接口耦合，默认加载假数据 demo 并在页面顶部挂载实时语言切换条，方便 AI 或人工浏览器预览调试
  - 支持通过参数指定仅跑 `web`（默认，带 HMR 秒级热更新）或同时构建 `lynx` 产物供端侧调试
- `webc add <Comp...>`（核心组件源码安装器）
  - 源定位：支持从官方组件库包（或本地/远程镜像源）读取组件目录
  - 依赖图递归解析：使用 `oxc-parser` 解析目标组件 `_.js` 及其模块树的 `import` 语句
    - 相对跨组件导入（如 `../Button/_.js` 或约定的组件别名导入）：自动将该依赖组件加入安装队列，递归解析并拷贝整个组件目录（含 `_.js`、`_.styl`、`i18n/`）到消费项目约定目录（如 `src/ui/`），已存在则按版本/提示跳过或更新
    - 裸包导入（如 `dayjs`、`@webc.site/web`、`@webc.site/i18n`）：收集为第三方 JS 依赖清单
  - 依赖安装：对比消费项目 `package.json` 的 `dependencies`，自动补全缺失的第三方 JS 包与运行期依赖（`@webc.site/web`/`@webc.site/i18n`/`@webc.site/lynx`），最后自动执行 `bun i` 完成安装
- `webc tran`
  - 读取项目根目录 `i18n.nt` 配置，调用 `/Users/z/i18n/i18n.site` 的 `@i18n.site/sdk`（或命令行 `i18n-site`）批量翻译所有组件与 `demo/` 下的 `_.nt` 与文档 `README.md`
  - 翻译前后可配合单层 `.nt` 校验规则，提前拦截不符合组件词条规范的写法
- `webc i18n`（生产语言包扫描打包与发布工具）
  - 与打包器解耦的独立命令行：扫描指定组件目录集合（如 `ui` 或消费项目 `src/ui`），调用阶段 1 产出的 `@i18n.site/nt-js`（`compileNt`）
  - 命令行支持配置项（也可写入项目配置文件）：
    - `--dir`：扫描目录列表
    - `--from`：源语言（默认 `zh` 或读取 `i18n.nt`）
    - `--target`：输出格式 `web`、`lynx` 或 `all`
    - `--suffix`：hash 文件后缀，默认 `.js`，传 `""`（空字符串）则生成无后缀 hash 文件
    - `--out`：输出到本地静态目录，并生成映射清单 `manifest.json`（含 `comp_id` / `keys` 与 `lang -> filename`）
    - `--s3`：启用 `@i18n.site/s3up` 上传模式，将各语言合并文件按内容 hash（及配置的后缀）去重上传至 S3/R2，并将返回的公网 URL 写入语言索引映射表，供 `webc build` 直接内联到应用入口
- `webc build`
  - 一键调度流程：先运行目录扫描 `compileNt` 生成最新生产语言包与 `manifest`（本地或 S3）-> 将语言索引表和组件桶映射表注入 `@webc.site/compile` 与 `@webc.site/i18n` -> 调起 Rsbuild 执行 `web` 与 `lynx` 双环境生产打包，输出极简 Web 静态资源与 `.lynx.bundle`

## 3. 组件安装与语言包协作流（端到端视角）

1. 业务开发者在全新项目执行 `webc add Copy` -> `Copy` 及其依赖组件连带 `i18n/*.nt` 一起落入 `src/ui/`，`package.json` 自动加上依赖并完成 `bun i`
2. 业务开发者可以直接修改 `src/ui/Copy/_.styl` 调整样式，或修改 `src/ui/Copy/i18n/zh/_.nt` 调整文案后执行 `webc tran` 补全译文
3. 开发阶段运行 Rsbuild dev：每个组件独立按需加载语言包，切换语言不刷新页面实时变化
4. 发布阶段运行 `webc build`（或先 `webc i18n --s3`）：扫描 `src/ui/` 内所有实际存在的组件，按语言合并为单个分桶 hash 文件，自动上传 S3 并注入编译映射，打包产出线上代码

延伸文档：`webc build` 完整构建矩阵与端侧打包细节见 [05-build-and-package.md](file:///Users/z/rs/any/webc/issue/todo/05-build-and-package.md)，`webc dev` 多端开发调试见 [06-dev-and-debug.md](file:///Users/z/rs/any/webc/issue/todo/06-dev-and-debug.md)

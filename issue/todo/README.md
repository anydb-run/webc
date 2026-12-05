# webc 跨端前端框架与工具链重设计方案

面向 Web 与 Lynx 双端原生运行时的极简函数式组件框架，配合基于 `i18n-site` 与 `.nt` 的编译期多语言方案。

## 1. 背景与核心设计决策

本次重构从旧版 `webc.site` 的经验出发，去掉 Svelte 与 Web Components 封装包袱，统一底层技术栈：

- 翻译与词条工具链：翻译流程复用 `/Users/z/i18n/i18n.site` 的 `i18n-site` CLI 与 `@i18n.site/sdk`（`i18n_napi`）；在 `i18n.site` 仓库新增前端语言包编译 crate（基于 `i18n_nt_parse` + `bfmt`）和对应 napi 包，打包发布基于现有 `@i18n.site/rs.action` 的 Docker 交叉编译体系（支持 Linux/macOS 及 Windows x86-64/arm64 MSVC，不用 GitHub Actions）
- 组件范式（无 Svelte、无 `<c-xxx>`、零 `class`）：全面遵循 `skill/js.md` 规范，组件是纯 JS 函数，直接接收目标挂载节点 `dom` 并返回卸载清理函数 `unmount`
- 状态与响应式边界：组件默认采用命令式 DOM/节点更新以保持极限小体积；可选的响应式绑定辅助抽离为独立子包 `@webc.site/rx`，不进入编译器
- 双端节点原语（纯运行时适配）：源码统一调用 `$` 前缀节点工具函数（`$new`、`$b`、`$div`、`$txt`、`$cls`、`$add`、`$on` 等），由构建别名在 Web 端链接 `@webc.site/web`（原生 DOM），在 Lynx 端链接 `@webc.site/lynx`（Element PAPI），编译器不改写节点操作函数
- 样式外置与隔离：样式使用 Stylus 编写在组件独立的 `_.styl` 中，通过组件根 class 命名空间隔离（如 `.Copy`），兼容 Web 与 Lynx 的 class 选择器，同时方便外部业务直接覆盖样式
- 极简 AST 编译器（`@webc.site/compile`）：基于 `oxc-parser` 与 `magic-string` 编写纯 JS/Bun 编译器，只聚焦于 `$i18n((key1, key2) => ...)` 词条参数提取、单层 `.nt` 校验、组件桶号与词条数字下标改写、以及自动挂接卸载订阅清理
- 开发与生产语言包策略：开发期按组件按需加载语言包，支持不刷新页面实时切换语言；生产期提供独立目录扫描 CLI 按语言合并为单文件，内部按组件编号分桶（`[comp0_li, comp1_li, ...]`），文件名转为 content hash，后缀可配置（默认 `.js`，可配置 `''`），支持输出到本地目录或通过 `@i18n.site/s3up` 上传 S3；Web 与 Lynx 各自产出原生模块格式
- 统一构建生态（Rsbuild 双环境）：全部采用 Lynx 同源的 `@rsbuild/core` 生态，配置 `web`（直出极轻量原生 DOM JS/CSS，不引入 `@lynx-js/web-core` 容器壳）与 `lynx`（接入 `@lynx-js/rsbuild-plugin` 的 Direct Element PAPI 模式输出 `.lynx.bundle`，无 React 运行时）
- 仓库与分发模式：工具链子包（`pkg/*`）与官方独立组件（`ui/*`）放在同一个 Bun workspace 仓库下开发，统一使用 `@webc.site/*` 前缀；业务项目安装组件走 `webc add` 源码拷贝模式，自动递归拷贝依赖组件并写入第三方 JS 依赖执行 `bun i`
- 多端开发、构建与桌面端策略：开发调试由 `webc dev` 统管（Web 走 Rsbuild HMR，Lynx 走开发通知重载 + Lynx Explorer / Lynxtron + `agent-lynx` CLI + 无头 `node:vm` 回归）；桌面端对 macOS、Windows 与 Linux 统一采用 Lynxtron 宿主（通过 `lynxtron-builder` 分别输出 `.dmg`、NSIS `.exe` 与 `.AppImage`/`.deb`，其中 Linux GUI 原生窗口能力持续跟踪上游 `src/shell/api/native_window_linux.cc` 实现进度）

## 2. 目标目录结构规划

当前 `/Users/z/rs/any/webc` 将清理空 `src/` 后重组为 Bun workspaces monorepo：

```text
/Users/z/rs/any/webc/
├── package.json              # workspaces: ["pkg/*", "ui/*"]
├── bunfig.toml
├── AGENTS.md
├── todo.md
├── misc/                     # git hooks 与格式化脚本
├── skill/                    # js.md 及组件开发规范文档
├── issue/
│   └── todo/                 # 架构设计与分阶段开发计划
├── pkg/                      # 框架工具链子包（统一 @webc.site/* 前缀）
│   ├── web/                  # @webc.site/web : Web 原生 DOM 节点原语 ($new/$b/$txt/$cls/$on...)
│   ├── lynx/                 # @webc.site/lynx : Lynx Element PAPI 节点原语与 MTS/BTS 桥接
│   ├── i18n/                 # @webc.site/i18n : 运行期语言状态、无刷新切换广播、dev/prod 加载器
│   ├── rx/                   # @webc.site/rx : 可选纯函数响应式绑定工具库
│   ├── compile/              # @webc.site/compile : oxc-parser + magic-string 极简 AST 编译器
│   ├── rsbuild/              # @webc.site/rsbuild : 统一 Rsbuild 插件（编译/Stylus/双环境别名/dev 虚拟路由）
│   └── cli/                  # @webc.site/cli : 命令行工具（new/dev/add/tran/i18n/build）
└── ui/                       # 官方独立组件库，每个组件一个独立目录
    ├── Copy/                 # 示例组件
    │   ├── _.js              # 组件源码（纯函数导出，export default (dom, ...) => unmount）
    │   ├── _.styl            # 组件 Stylus 样式（顶层根 class 命名空间）
    │   ├── i18n/
    │   │   └── zh/
    │   │       └── _.nt      # 单层平铺词条，支持 $[var] 插值
    │   └── demo/             # 独立开发与预览入口（零后端链路依赖）
    │       ├── _.js
    │       ├── _.styl
    │       └── i18n/
    └── ...
site/                         # 开发模式组件展示工作台与可发布独立官网（见 08-showcase-site.md）
desktop/                      # 可选桌面端宿主模板（见 07-desktop-lynx.md）
└── lynxtron/                 # macOS / Windows / Linux 统一 Lynxtron 宿主模板
```

## 3. 分阶段开发计划与文档索引

- 阶段 0（已完成核对）：克隆 `lynx-stack` 与 `lynx-website` 至 `/tmp`，完成无 React 的 Element PAPI、Rsbuild Vanilla 双线程插件与 CSS 选择器边界核对
- 阶段 1（详见 [01-i18n-crate-napi.md](file:///Users/z/rs/any/webc/issue/todo/01-i18n-crate-napi.md)）：在 `/Users/z/i18n/i18n.site` 新建前端 `.nt` 编译 crate 与 napi 封装包；完善 `@i18n.site/rs.action` 的 Docker 交叉编译到 npm 跨平台子包发布闭环；补齐 `@i18n.site/s3up` 后缀上传选项
  - 验收标准：本地 Docker/交叉编译产出含 Linux/macOS/Windows(x86-64/arm64 MSVC) 的 `.node` 及可发布 npm 包，CLI/API 能将多组件单层 `.nt` 稳定编译为带 `$[var]` 插值函数的 Web/Lynx 语言包与索引清单
- 阶段 2（详见 [02-runtime-compile-rsbuild.md](file:///Users/z/rs/any/webc/issue/todo/02-runtime-compile-rsbuild.md)）：搭建 `/Users/z/rs/any/webc` monorepo 骨架，落地 `@webc.site/web`、`@webc.site/i18n`、`@webc.site/rx`、`@webc.site/compile`、`@webc.site/rsbuild`，跑通 Web 端单组件开发闭环
  - 验收标准：`ui/Copy` 独立运行 dev 服务热更新正常；`$i18n((copy, done) => ...)` 被准确改写为数字索引并按需加载语言包；运行期切换语言不刷新页面即时生效；组件卸载后无残余事件与订阅泄漏
- 阶段 3（详见 [03-cli-component-pack.md](file:///Users/z/rs/any/webc/issue/todo/03-cli-component-pack.md)）：实现 `@webc.site/cli` 全部子命令（`new`、`dev`、`add`、`tran`、`i18n`、`build`），打通独立组件安装与生产合并语言包链路
  - 验收标准：新建空消费项目后执行 `webc add Copy` 自动递归拷贝依赖组件并写入第三方 JS 依赖运行 `bun i`；执行 `webc i18n` 扫描目录按语言合并生成分桶 hash 语言包（支持 `.js` 或空后缀、本地目录或 S3 上传）
- 阶段 4（详见 [04-lynx-runtime.md](file:///Users/z/rs/any/webc/issue/todo/04-lynx-runtime.md)）：落地 `@webc.site/lynx` 与 Rsbuild `lynx` 构建环境，完成同一套组件源码在 Web 与 Lynx 双端运行验证，并补充 `skill/` 开发指南
  - 验收标准：`ui/Copy` 通过同一份 `_.js` + `_.styl` + `i18n/` 编译产出的 `.lynx.bundle` 在 Lynx 运行时正确挂载、响应点击事件并支持 BTS 拉取语言包后实时通知 MTS 刷新文本
- 阶段 5（详见 [05-build-and-package.md](file:///Users/z/rs/any/webc/issue/todo/05-build-and-package.md)）：规范多端构建产物矩阵、四步 `webc build` 流水线、npm 子包拓扑发布与 Rust NAPI 跨平台发布
  - 验收标准：单条 `webc build` 稳定输出 `dist/web/`、`dist/lynx/`、`dist/i18n/`（含 `manifest.json`）与 S3 语言包联动，工具链子包可按拓扑顺序发布
- 阶段 6（详见 [06-dev-and-debug.md](file:///Users/z/rs/any/webc/issue/todo/06-dev-and-debug.md)）：建设多端 `webc dev` 调试流、Lynx Vanilla 自动重载通知桥、`agent-lynx` CLI 自动化验收与无头 `node:vm` 回归测试套件
  - 验收标准：Web 热更新与 Lynx 桌面/Explorer 联动调试流畅，AI 可通过 `agent-lynx` 自检截图与节点树，无头 `bun test` 在 Linux/macOS/Windows 下稳定全绿
- 阶段 7（详见 [07-desktop-lynx.md](file:///Users/z/rs/any/webc/issue/todo/07-desktop-lynx.md)）：落地桌面端三平台（macOS / Windows / Linux）统一 Lynxtron 宿主模板、平台能力适配器与无 GitHub Actions 跨机打包发布
  - 验收标准：通过 `desktop/lynxtron/` 共用同一份 `main.lynx.bundle`，macOS（`.dmg`）、Windows（`.exe`）与 Linux（`.AppImage`/`.deb`）均可通过 `lynxtron-builder` 封包；macOS/Windows GUI 运行正常，Linux 支持 `windowless` 验证并持续跟踪上游 `native_window_linux.cc` GUI 窗口落地
- 阶段 8（详见 [08-showcase-site.md](file:///Users/z/rs/any/webc/issue/todo/08-showcase-site.md)）：建设同源组件展示工作台与独立静态官网（`site/`、`@webc.site/catalog`、无参 `webc dev` 与 `webc site` 出站构建）
  - 验收标准：`webc dev` 自动扫描 `ui/*` 展示卡片列表、实时交互沙盒与多语言文档；`webc site` 产出零后端依赖的 `dist/site/` 独立静态网站（按组件分包、多语言无刷新切换、SPA 深链接回退正常）

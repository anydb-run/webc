# 阶段 5：多端构建与打包发布体系

本阶段目标是将单套组件源码与框架工具链的产出链路标准化，覆盖 Web 静态产物、Lynx 跨端 bundle、合并语言包、npm/Rust NAPI 工具包以及多端桌面/移动应用安装包。

## 1. 单源码多端构建矩阵

同一套组件库 `ui/<Comp>/`（`_.js`、`_.styl`、`i18n/`）与框架子包 `pkg/*` 经由 `webc build` 产出五类核心产物：

- Web 静态产物（Rsbuild `web` 环境）：
  - 直接输出极轻量的原生 DOM JS、编译后 CSS 与按语言拆分的 hash ESM 语言包，不引入 `@lynx-js/web-core` 容器壳
  - 既可用于组件库官方演示站部署，也可由消费项目直接接入任何前端站点
- Lynx 统一 UI Bundle（Rsbuild `lynx` 环境 + `@lynx-js/rsbuild-plugin`）：
  - 以 `pluginVanilla` + `dsl: 'react_nodiff'` + `performance.chunkSplit.strategy: 'all-in-one'` 编译输出平台无关的 `main.lynx.bundle`
  - 同一份 `.lynx.bundle` 可直接被 iOS、Android、HarmonyOS、macOS、Windows 与 Linux（Lynxtron）端 Lynx 运行时加载
- 生产语言包产物（`webc i18n` 目录扫描调用 `i18n_nt_napi`）：
  - 开发期单组件按需生成，生产期扫描目录按语言合并为单文件（内部按组件编号分桶 `[comp0_li, comp1_li, ...]`）
  - 文件名统一为 content hash，后缀可配置（默认 `.js`，可配置 `''`）
  - Web 输出标准 ESM（带 `$[var]` 词条编译为箭头函数），Lynx 输出紧凑 JSON 数组，支持输出到本地目录或通过 `@i18n.site/s3up` 去重上传 S3/R2
- 工具链 npm 包与 Rust NAPI 原生包：
  - Rust `i18n_nt_napi`：由 `/Users/z/i18n/rs/rs.action` 调度本机、SSH 远程主机与 Docker 容器（`zigbuild` 编译 Linux/macOS，`xwin` 与 `xwin_clang` 交叉编译 Windows x86-64/arm64 MSVC），生成各平台 npm 子包与主包 `optionalDependencies` 一键发布，不依赖 GitHub Actions
  - JS 工具链子包（`pkg/*` -> `@webc.site/{web,lynx,i18n,rx,compile,rsbuild,cli}`）：按依赖拓扑顺序（运行时/编译器 -> Rsbuild 插件 -> CLI）执行打包、版本同步与 `npm publish`
  - UI 组件源码分发：保持 `ui/<Comp>/` 纯净源码格式，不强捆绑单一产物，供业务项目通过 `webc add <Comp>` 递归拷贝源码与第三方依赖安装
- 端侧应用安装包（消费项目集成）：
  - 移动端（iOS / Android / HarmonyOS）：将 `main.lynx.bundle` 与 `dist/i18n/`（或 S3 映射）随宿主工程或远程资源下发集成
  - 桌面端（macOS / Windows / Linux）：详见 [07-desktop-lynx.md](file:///Users/z/rs/any/webc/issue/todo/07-desktop-lynx.md)，分别产出 macOS `.dmg`、Windows NSIS `*-Setup.exe` 与 Linux `.AppImage`/`.deb`

## 2. `webc build` 流水线执行顺序

为保证语言索引、组件桶号和构建产物严格一致，生产构建固定按四步流水线执行：

1. 扫描与编译语言包：调用 `@i18n.site/nt-js`（`compileNt`）扫描组件目录，输出 `web` 与 `lynx` 各自的生产语言文件及 `manifest`（`comp_rel -> { id, keys }` + `lang -> filename`）
2. 分发语言包资产：若配置本地输出，写入 `dist/i18n/{web,lynx}/<hash><suffix>`；若配置 `--s3`，调用 `@i18n.site/s3up` 上传并把返回的公网 URL 回填到 `LANG_MAP`
3. 注入编译元数据并执行 Rsbuild 双环境编译：
   - `@webc.site/compile` 读取 `manifest`，将源码 `$i18n((k1, k2) => ...)` 静态改写为 `i18nReg(comp_id, (l) => ...)`
   - `@webc.site/i18n` 内联注入 `LANG_MAP` 索引表
   - 并行或按需构建 `web` 环境与 `lynx` 环境，禁用 Lynx 侧 chunk 拆分与 HMR 插件
4. 可选端侧封包：根据 `--desktop` 或 `--mobile` 选项，将 `dist/lynx/main.lynx.bundle` 拷贝至 `desktop/lynxtron/`（macOS / Windows / Linux 统一复用）或移动宿主工程产物目录并触发封包

## 3. 标准构建输出目录布局

```text
dist/
├── web/                  # Web 原生 DOM 极简静态资源 (js/css/html)
├── lynx/                 # Lynx 双线程渲染包 (main.lynx.bundle)
├── i18n/
│   ├── manifest.json     # comp_id 与词条下标映射表
│   ├── web/              # Web ESM 合并语言包 (<hash><suffix>)
│   └── lynx/             # Lynx JSON 合并语言包 (<hash><suffix>)
└── desktop/              # 桌面端安装包输出 (.dmg / .exe / .AppImage / .deb)
```

## 4. npm 子包发布与版本拓扑

`pkg/*` 在发布时按严格依赖层级校验与推送（可复用仓库根脚本或 `dist_npm` 机制）：

- 第 1 层（零内部依赖）：`@webc.site/web`、`@webc.site/lynx`、`@webc.site/rx`、`@webc.site/i18n`、`@webc.site/compile`
- 第 2 层（依赖第 1 层）：`@webc.site/rsbuild`、`@webc.site/desktop`（如启用桌面宿主模板包）
- 第 3 层（集成入口）：`@webc.site/cli`（依赖 `@i18n.site/nt-js`、`@i18n.site/sdk`、`@i18n.site/s3up` 与上述核心包）

## 5. 验收标准

- 单条 `webc build` 命令稳定产出 `dist/web/`、`dist/lynx/main.lynx.bundle` 与 `dist/i18n/`（含 `manifest.json`）
- 切换 `--s3` 模式后，`dist/web` 与 `dist/lynx` 产出的语言加载路径均指向去重上传后的 S3/R2 hash URL，且不破坏 Lynx `all-in-one` 单包校验
- `i18n_nt_napi` 在本地 Docker + SSH 远程主机下成功打齐 Linux/macOS/Windows(x86-64/arm64 MSVC) 平台包并完成 `--dry-run` 发布校验

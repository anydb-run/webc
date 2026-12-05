# 阶段 8：开发模式组件展示页与可发布独立官网（`site/`）

参考旧版 `/Users/z/git/webc.site`（`WebC.site` / `WebC.demo` / `WebC.ls` / `HtmDemo`），本阶段规划建立一套同源前端站点壳 `site/`：在开发期承担全库组件浏览、交互演示与多语言实时预览工作台，在生产构建期直接输出纯静态 HTML/JS/CSS 独立组件库官网。

## 1. 设计目标与技术选型

- 一套源码双重用途：开发态零配置自动发现 `ui/` 下新增组件与多语言文档；生产态编译为可直接托管于 Cloudflare Pages / Nginx / S3 的纯静态 SPA 官网（零服务端运行时）
- 纯函数与零包袱：完全沿用当前 `@webc.site/*` 函数式组件范式（无 `class`、无 Web Components / Shadow DOM），构建沿用已有 `@rsbuild/core` + `@webc.site/compile` + `@webc.site/i18n`
- 隔离性保证：`site/` 独立存放官网外壳，消费项目执行 `webc add <Comp>` 时依旧只拷贝 `ui/<Comp>` 及其相对依赖与第三方包，不会带入展示站壳代码

## 2. 目录结构规划（`site/`）

```text
site/
├── _.js                  # 站点根挂载入口（Scroll 容器 + 顶栏导航 + I18n 按钮 + 路由出口）
├── _.styl                # 站点根样式与响应式双栏布局
├── i18n/
│   ├── zh/
│   │   └── _.nt          # 站点壳词条（导航、安装方式、演示、文档、搜索提示等）
│   └── en/
│       └── _.nt
├── page/
│   ├── index.js          # 组件目录首页：展示组件卡片（名称 + i18n/<lang>/README.md 首行简介）
│   └── demo.js           # 组件详情页：左侧安装命令（含 Copy）与交互沙盒；右侧多语言文档
└── lib/
    ├── route.js          # 轻量 History API 路由 + 按 URL 记忆虚拟滚动条位置
    ├── sandbox.js        # 动态挂载 ui/<Comp>/demo/_.js，切页时调用 unmount() 彻底清理
    └── md.js             # 轻量 Markdown 渲染器（含代码块高亮钩子与 Copy 一键复制）
```

## 3. 自动发现与多语言数据管线

为避免手工维护组件列表、演示映射与多语言索引，由 `@webc.site/rsbuild` 在 Rsbuild 编译期统一提供虚拟模块与静态资源产出：

- 虚拟组件索引模块（`@webc.site/catalog`）：
  - 构建/启动时扫描 `ui/*/`，自动生成 `COMP_LI`（组件名、是否包含 `demo/_.js`、内部相对依赖清单）以及按组件名的异步导入表 `demoLoad(name)`
  - 每次 `demoLoad(name)` 对应标准动态 `import()`，Rsbuild 自动按组件拆分为独立 chunk，保证首页首屏极小，切到具体组件时再按需加载该组件与 `demo` 依赖（如 `I18n` 才会拉取 `@i18n.site/lang`）
- 组件文档与目录索引：
  - 每个组件在 `ui/<Comp>/i18n/<lang>/README.md` 维护使用文档，首行 `# <一句话简介>` 自动作为首页目录卡片的描述文案
  - 开发期：`pkg/rsbuild` 在 dev server 挂载 `/_ls/<lang>.json` 与 `/_doc/<Comp>/<lang>.md` 虚拟路由，按请求实时读取 `ui/*/i18n/<lang>/README.md`（当前语言缺失时自动回退 `from_lang`）
  - 生产期：`webc site` 扫描全部 `ui/*/i18n/*/README.md`，生成静态 `dist/site/ls/<lang>.json` 与 `dist/site/doc/<Comp>/<lang>.md`，并保留 `index.html` + `404.html` 适配静态宿主 SPA 深链接回退
- 全站合并语言包：
  - 联合扫描 `ui/` 与 `site/` 的 `i18n/<from_lang>/_.nt`，编译出统一的语言包清单与按语言分桶资产（开发期走 `/_i18n/` 实时编译，生产期产出本地 `dist/site/i18n/` 或通过 `--s3` 上传），顶栏 `ui/I18n`（`@i18n.site/lang` 语言弹窗 + 虚拟滚动条）切换时全站标题、组件 demo 与文档同时无刷新刷新

## 4. 开发模式与独立网站命令统一

通过 CLI 与 root scripts 区分「单组件隔离调试」与「展示站浏览 / 发布」两种工作模式：

- `webc dev`（无组件名参数，或 `bun dev`）：
  - 启动组件展示站开发服务，自动打开目录首页，支持左侧边栏/卡片快速切换任意组件、桌面/手机视口宽度切换、多语言无刷新切换与热更新
  - 若附加 `--lynx`，同步在后台编译当前组件或指定组件的 `.lynx.bundle`，在组件详情页顶部显示可扫码的局域网 `main.lynx.bundle` 地址与二维码
- `webc dev <Comp>`（带组件名参数）：
  - 保持现有单组件极速隔离调试模式，只编译 `ui/<Comp>/demo/_.js` 最小依赖图，方便专注排查样式与状态细节
- `webc site`（及 root script `bun run site`）：
  - 执行展示站生产构建，输出纯静态独立网站至 `dist/site/`：

```text
dist/site/
├── index.html            # SPA 入口 HTML
├── 404.html              # SPA 静态托管深链接回退副本
├── static/               # Rsbuild 按组件拆分的压缩 JS / CSS / SVG 资产
├── i18n/                 # ui + site 合并分桶后的 hash ESM 语言包
├── ls/                   # 各语言组件目录索引 <lang>.json
└── doc/                  # 按组件与语言静态复制的 <Comp>/<lang>.md 文档
```

- 支持可选参数：
  - `--preview`：构建后直接拉起本地静态服务器预览 `dist/site/` 验收生产包
  - `--s3` / `--out <dir>`：切换生产语言包上传至 S3/R2 或自定义输出目录

## 5. 分步落地路线

- 阶段 8.1（展示站 MVP）：
  - 优先复用已完成的 [Box](file:///Users/z/rs/any/webc/ui/Box/_.js)、[Copy](file:///Users/z/rs/any/webc/ui/Copy/_.js)、[Scroll](file:///Users/z/rs/any/webc/ui/Scroll/_.js)、[I18n](file:///Users/z/rs/any/webc/ui/I18n/_.js)
  - 为上述 4 个组件补齐 `i18n/{zh,en}/README.md` 示例文档
  - 在 `pkg/rsbuild` 新增 `@webc.site/catalog` 与 `/_ls/`、`/_doc/` 虚拟路由，并在 `pkg/cli` 实现无参 `webc dev` 与 `webc site` 命令
- 阶段 8.2（展示站增强）：
  - 逐步补充 `Nav`、`Tab`、`Toast` 等公共展示组件替换站壳简版结构
  - 在详情页增加安装方式切换（`webc add <Comp>` 与路径示例）、桌面/移动端预览框切换、`--lynx` 预览二维码及站点根目录 `site/doc/` 通用指南页

## 6. 验收标准

- 执行 `bun dev`（无参数 `webc dev`）启动展示站，首页显示所有 `ui/*` 组件卡片，点击进入 `Copy` / `Box` / `Scroll` / `I18n` 详情页均正常挂载交互沙盒与多语言文档
- 通过页面右上角 `ui/I18n` 弹窗切换语言后，站壳导航、卡片简介、详情页 `README.md` 与沙盒内组件文本均无刷新联动切换，切换路由后上一个 `demo` 的 `unmount()` 清理无残余 DOM 或弹窗
- 执行 `bun run site` 稳定生成独立静态目录 `dist/site/`，在零后端依赖的纯静态服务器下直接打开首页与任意组件深链接（如 `/I18n`）均正常加载按需 chunk 与语言包

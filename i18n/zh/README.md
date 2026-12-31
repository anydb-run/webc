# WebC · 网页组件框架

极简无框架函数式网页组件体系与多语言静态建站工具链。

每个模块独立目录存放源码、样式、多语言词条与预览入口，可构建为零 npm 依赖、可直接下载修改或通过在线地址导入的原生 ESM 产物。

编译器用 [Yuku](https://www.npmjs.com/package/yuku) 识别并改写 `$i18n` 调用。开发时按键名取词，发布时按下标取词，切换语言时原地刷新界面文字。

## 快速开始

安装全局命令行工具（需先安装 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

初始化站点、创建组件、本地预览、按需引入公共组件与构建静态站：

```sh
# 在工作区目录初始化新站点（并发克隆/更新 webc 与 skill 并自动软链）
webc init my-site

# 创建新组件脚手架
webc new Alert

# 启动展示站或单组件预览（访问 http://127.0.0.1:3000）
webc dev
webc dev Copy

# 下载公共组件及其依赖到 ext/webc（不改 package.json）
webc add Copy Toast

# 两步构建独立组件包（dist/dl 可下载源码，dist/pub 在线导入与 npm 包）
webc dl
webc pub

# 构建并预览静态站点
webc site --preview
```

也可以在浏览器或前端代码中直接导入第二步构建产物（纯样式组件仅作副作用导入）：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

在 WebC 源码仓内开发时：

```sh
bun i
bun dev
bun test
```

## 文档导航

快速上手：

- [创建与开发站点](./start/init.md)：安装工具、初始化站点、目录职责与本地开发命令
- [站点配置与文档组织](./start/site.md)：`site.nt` 路由、`index.nt` 与 `name.md` 分组及模板覆写
- [组件复用与软链管理](./start/add.md)：通过 `webc add` 软链复用公共组件与传递依赖

组件开发：

- [组件开发流程](./guide/dev.md)：四层复用架构、脚手架创建、逻辑编写与验收流程
- [样式与无缝设计规范](./guide/styl.md)：`Lg`/`Bg`/`Btn` 基础体系、类名防冲突与液态玻璃规范
- [演示编写与调试指南](./guide/demo.md)：零后端预览、按需多语言、热更新与浏览器验收清单
- [编译期多语言与文档规范](./guide/i18n.md)：词条格式、`$i18n` 宏、动态数据源更新与 `webc tran` 自动翻译
- [组件页面](../../ui/)：浏览全部已发布模块与实时交互演示

构建与协作：

- [组件两步分发与在线导入](./ship/pack.md)：`webc dl`、`webc pub`、在线 URL 导入与独立词条编译
- [静态站点构建与部署](./ship/deploy.md)：`page`、`s3`、`app` 三种模式、索引生成与提交前门禁
- [人工智能协作与 Skill 规范](./ship/skill.md)：`webc.skill` 自动接入、规范清单与协作闭环

## 包结构与目录

- [@webc.site/3d](../../pkg/3d/)：WGSL 着色器压缩器、Rspack 加载器与 WebGPU 校验工具，详见[三维工具文档](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/)：脚手架、调试、翻译、两步分发、组件下载与建站命令行，详见[命令行文档](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/)：`$i18n` 语法树编译器、依赖扫描器与 `.nt` 语言包校验器
- [@webc.site/pugc](../../pkg/pugc/)：Pug 同构模板编译器，生成服务端 HTML 与浏览器端增量 DOM 模块
- [@webc.site/rsbuild](../../pkg/rsbuild/)：集成 Stylus 校验、引导生成器与 `$i18n` 编译转换的 [Rsbuild](https://rsbuild.dev/) 插件
- [@webc.site/site](../../pkg/site/)：基于 Pug 与 Markdown 的静态站点与多语言分包引擎，详见[站点构建接口](../../pkg/site/i18n/zh/README.md)

目录职责：

- `ui/<模块名>/`：所有可独立引用与下载的一等模块，分为纯 JS 工具（小驼峰命名）、基础样式（大驼峰纯样式副作用入口）与交互/排版/三维组件（大驼峰，含 `demo/` 与 `i18n/<语言>/`）。完整清单见[组件页面](../../ui/)。
- `site/`：展示站拼装层，基于 [site.nt](../../site/site.nt) 与 Pug 模板装配全站骨架与交互岛。

## 面向人工智能的 Skill 规范

共享规范仓库 `webc.skill` 收录面向编程代理的精炼规则。执行 `webc init my-site` 或在下游站点运行 `bun i`（触发 `webc hook install`）均会并发克隆或更新父目录 `../webc` 与 `../skill` 并自动建立相对软链。完整规范清单与协作流程见[人工智能协作与 Skill 规范](./ship/skill.md)。开发前在 WebC 根目录运行 [`./misc/compList.js`](../../misc/compList.js) 查看已有组件。

## 测试与验证

在仓库根目录执行 `bun test` 与 `bun run check`，覆盖 `$i18n` 编译期重写、依赖边界隔离、无头组件运行时、Markdown/MathML 解析器、两步分发构建与静态站点构建。翻译与部署用法详见[编译期多语言与文档规范](./guide/i18n.md)、[静态站点构建与部署](./ship/deploy.md)与[命令行文档](../../pkg/cli/i18n/zh/README.md)。

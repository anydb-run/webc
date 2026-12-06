# WebC

面向 Web 与 Lynx 的极简函数式跨端组件、零运行期开销编译期多语言以及静态 HTML + 动态孤岛站群引擎。

## 核心设计

- 零运行时框架耦合：组件仅导出纯函数 `(dom, ...args) => unmount`，通过细粒度 `$` 原语同步驱动 Web DOM 与 Lynx Element PAPI
- 编译期 `$i18n` 宏：构建阶段将多语言文案直接编译为数字槽位与零散闭包开销的按需分片语言包
- 零依赖分发链：`webc dl` 与 `webc pub` 生成无需 npm 安装、可直接浏览器 ESM URL 导入或本地拷贝使用的组件源码
- 静态优先、动态孤岛（SSG + Islands）：核心文档、导航、组件目录与公式 MathML 在构建时直出完整语义 HTML，搜索、语言切换、代码复制与组件沙盒由轻量孤岛渐进增强

> [!TIP]
> 在终端运行 `bun dev` 即可在 `http://127.0.0.1:3000` 实时预览本站点，支持 `.md`、`.pug`、`.nt` 热更新。

## 快速上手

```sh
bun dev
bun site --ext .html --preview
```

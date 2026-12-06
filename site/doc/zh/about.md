# 关于 WebC

WebC 由 `@webc.site/*` 核心原语包与 `ui/` 可分发跨端模块组成，坚持「可SEO内容静态直出，交互能力按孤岛水合」的架构边界。

## 公式按需渲染验证

本页包含数学公式，构建与开发服务器会自动识别并按需注入 Latin Modern Math 字体 (`math.woff2`) 与原生 MathML 标签；不含公式的页面不会产生任何公式脚本或字体加载开销。

行内能量方程 $E = mc^2$ 与昇力公式 $L = \frac{1}{2}\rho v^2 S C_L$，以及高斯积分：

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## 架构分层

| 层级 | 目录 | 职责 |
| :--- | :--- | :--- |
| 双端原语 | `pkg/` | Web DOM、Lynx Element PAPI、编译期 i18n、Rsbuild、SSG 引擎 |
| 可分发模块 | `ui/` | 样式原语、纯 JS 工具、跨端组件、零正则 Markdown 与 MathML |
| 站群拼装 | `site/` | `site.nt` 路由规则、Pug 骨架模板、轻量动态孤岛 |

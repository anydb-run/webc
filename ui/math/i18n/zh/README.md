# math 轻量 LaTeX 转原生 MathML 与按需字体加载

零依赖、纯 JS 实现的 LaTeX 数学公式解析与原生 MathML 编译器，内置自托管 Latin Modern Math WOFF2 字体与按需注入工具。

## 用法

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 客户端按需注入 @font-face 与排版样式
mathFontEnsure()

// 静态站点生成 (SSG) 仅在含公式页面注入头部标签
const head_tags = mathHeadHtml({ font_url: '/font/math.woff2' })
```

## 特性

- 词法与 AST 编译输出原生 `<math>`、`semantics` 与 `<annotation encoding="application/x-tex">`
- 支持上下标、分式、根式、矩阵、`cases`、`align`、希腊字母与微积分算子
- 自托管 `font/math.woff2`（Latin Modern Math），配合 `ui/markdown` 按需动态加载，不含公式的页面零字体与脚本开销

# math 轻量 LaTeX 转原生 MathML 与按需字体加载

用纯 JS 将 LaTeX 公式编译为原生 MathML。与 [Markdown](../../../markdown/i18n/zh/README.md) 共用 [scan](../../../scan/i18n/zh/README.md) 的字符扫描、括号配对和转义逻辑，无第三方解析依赖。

## 接入要点

最小调用 `mathml(tex)` 返回行内公式的 HTML 字符串。需要独占一行时传 `true` 作为第二个参数。浏览器端可使用 `mathFontEnsure(url)` 加载字体，静态页面用 `mathHeadHtml(url)` 生成头部内容。

## 用法

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 静态站点生成 (SSG) 仅在含公式页面按 site.nt math.font 配置注入头部标签
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## 特性

- 逐个解析并输出顶层表达式，在 `<annotation encoding="application/x-tex">` 中保留公式源码
- 支持上下标、分式、根式、矩阵、`cases`、`align`、希腊字母与微积分算子
- 导入模块时自动动态加载 `18s@0.2.26/m.css`，站点可通过 `site.nt` 的 `math.font` 覆盖配置，不含公式的页面零字体与脚本开销

## 参数与导出

- 默认导出 `mathml(tex, block = false)`：`tex` 是 LaTeX 源码，`block` 为真时添加 `display="block"`，返回原生 MathML 字符串。
- `mathFontEnsure(css_url = '', doc = globalThis.document)`：向文档注入字体样式表和基础排版规则，缺少 `doc` 时返回 `false`。首次注入返回 `true`，已存在或已有同内容样式时返回 `false`。传入不同的 `css_url` 会更新已有链接地址。
- `mathHeadHtml(css_url = MATH_CSS_URL)`：生成静态页面头部使用的 `<link data-webc-math>` 与内联 `<style data-webc-math>` 字符串。
- 导出常量 `MATH_CSS`、`MATH_CSS_URL` 与 `MATH_FONT_FAMILY`，分别提供基础排版规则、默认字体地址和字体族名 `m`。

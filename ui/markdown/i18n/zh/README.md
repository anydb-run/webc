# markdown 零正则状态机 Markdown 解析器

纯 JS 状态机实现的 CommonMark / GFM / Frontmatter / Math Markdown 解析与 HTML 编译器，核心解析代码零正则表达式，内置同构 HTML 安全过滤并按需动态导入 `ui/math` 渲染公式。

## 用法

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// 异步渲染：检测到数学公式时才动态加载 ui/math 与 WOFF2 字体
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// 同步解析与渲染
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## 特性

- 零正则纯字符状态机，兼容浏览器、Node 与 Bun
- 支持 Frontmatter（仅识别 `tag`、`date`、`author`、`publish`，均可省略；`tag: #a #b` 或列表写法，`publish: false` 的页面构建时直接跳过，标题只取首个 H1）、GFM 表格、任务复选框、GitHub Alert 引用块、标题锚点 TOC
- 内置同构状态机 XSS 过滤（拦截 `javascript:`、`vbscript:`、非图片 `data:` 及危险标签/事件）
- 自动区分价格 `$100` 与行内公式 `$E=mc^2$` / `$$...$$`，按需动态导入 `../math/_.js`

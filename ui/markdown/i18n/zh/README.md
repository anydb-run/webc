# markdown 零正则状态机 Markdown 解析器

纯 JS 状态机实现的 CommonMark / GFM / Frontmatter / Math Markdown 解析与 HTML 编译器，核心解析代码零正则表达式，内置同构 HTML 安全过滤并按需动态导入 `ui/math` 渲染公式。

## 用法

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` 和 `toHtml(md_text, opt)` 共用渲染选项。每次调用 `mdOptions()` 创建独立实例。

- `setBreaks`、`setStripH1`、`setHeadingIds`、`setExtBlank` 分别控制换行、移除一级标题、生成标题 ID 和外链新窗口打开。
- `setPrefix(href_prefix, src_prefix = '')` 一次设置链接和资源前缀，资源前缀为空时复用链接前缀。
- `setHrefResolve(resolve)` 设置自定义链接解析函数，签名为 `resolve(raw, is_img)`，`is_img` 区分图片地址。返回非空字符串时优先使用，返回空值时回退到前缀拼接。
- `setMathRender(render)` 注入公式渲染函数，签名为 `render(tex, display)`，`display` 为真时渲染块级公式。省略时返回默认 MathML。
- `setMathFont(url)` 指定异步渲染时加载的字体样式表，空字符串关闭加载。
- `parse(md_text = '')` 返回块级 AST、`meta` 与 `has_math`。`mdBrief(md_text = '')` 返回 `[title, body, meta]`。`render(md_text = '', opt?)` 与 `toHtml(md_text = '', opt?)` 返回 `{ html, title, desc, toc_li, meta, has_math }`。

## 特性

- 零正则纯字符状态机，兼容浏览器、Node 与 Bun
- 支持 Frontmatter（仅识别 `tag`、`date`、`author`、`publish`，均可省略；`tag` 支持 `#a #b` 或列表写法；标为 `publish: false` 的页面在开发模式按草稿预览、在发布构建时跳过；标题只取首个 H1）、GFM 表格、任务复选框、GitHub Alert 引用块、标题锚点 TOC
- 内置同构状态机 XSS 过滤（拦截 `javascript:`、`vbscript:`、非图片 `data:` 及危险标签/事件）
- 自动区分价格 `$100` 与行内公式 `$E=mc^2$` / `$$...$$`，按需动态导入 `../math/_.js`

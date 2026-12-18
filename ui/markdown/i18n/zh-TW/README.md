# Markdown 零正則狀態機 Markdown 解析器

以純 JS 狀態機實作的 CommonMark / GFM / Frontmatter / Math Markdown 解析與 HTML 編譯器，核心解析程式碼完全不含正則表達式，內建同構 HTML 安全過濾功能，並根據需要動態匯入 `ui/math` 來渲染公式。

## 用法

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// 異步渲染：偵測到數學公式時才會動態載入 ui/math 與 WOFF2 字型
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// 同步解析與渲染
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## 特色

- 零正則純字符狀態機，相容瀏覽器、Node 與 Bun
- 支援 Frontmatter（僅識別 `tag`、`date`、`author`、`publish`，皆可省略；`tag: #a #b` 或清單寫法，`publish: false` 的頁面在建置時會直接跳過，標題只取第一個 H1）、GFM 表格、任務核選方塊、GitHub Alert 引用區塊、標題錨點 TOC
- 內建同構狀態機 XSS 過濾（攔截 `javascript:`、`vbscript:`、非圖片 `data:` 以及危險標籤/事件）
- 自動區分價格 `$100` 與行內公式 `$E=mc^2$` / `$$...$$`，並根據需要動態匯入 `../math/_.js`

# Markdown 零正則狀態機 Markdown 解析器

以純 JS 狀態機實作的 CommonMark / GFM / Frontmatter / Math Markdown 解析與 HTML 編譯器，核心解析程式碼完全不含正則表達式，內建同構 HTML 安全過濾功能，並根據需要動態匯入 `ui/math` 來渲染公式。

## 用法

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` 和 `toHtml(md_text, opt)` 共用渲染選項。每次呼叫 `mdOptions()` 建立獨立實例。

- `setBreaks`、`setStripH1`、`setHeadingIds`、`setExtBlank` 分別控制換行、移除一級標題、產生標題 ID 以及在新視窗開啟外部連結。
- `setPrefix(href_prefix, src_prefix = '')` 一次設定連結與資源前綴，資源前綴為空時沿用連結前綴。
- `setHrefResolve(resolve)` 設定自訂連結解析函數，簽名為 `resolve(raw, is_img)`，`is_img` 用於區分圖片位址。回傳非空字串時優先使用，回傳空值時回退至前綴拼接。
- `setMathRender(render)` 注入公式渲染函數，簽名為 `render(tex, display)`，`display` 為真時渲染區塊級公式。省略時回傳預設 MathML。
- `setMathFont(url)` 指定非同步渲染時載入的字型樣式表，空字串則關閉載入。
- `parse(md_text = '')` 回傳區塊級 AST、`meta` 與 `has_math`。`mdBrief(md_text = '')` 回傳 `[title, body, meta]`。`render(md_text = '', opt?)` 與 `toHtml(md_text = '', opt?)` 回傳 `{ html, title, desc, toc_li, meta, has_math }`。

## 特色

- 零正則純字符狀態機，相容瀏覽器、Node 與 Bun
- 支援 Frontmatter（僅識別 `tag`、`date`、`author`、`publish`，皆可省略；`tag` 支援 `#a #b` 或列表寫法；標為 `publish: false` 的頁面在開發模式以草稿預覽、在發布構建時略過；標題僅取首個 H1）、GFM 表格、任務複選框、GitHub Alert 引用塊、標題錨點 TOC
- 內建同構狀態機 XSS 過濾（攔截 `javascript:`、`vbscript:`、非圖片 `data:` 以及危險標籤/事件）
- 自動區分價格 `$100` 與行內公式 `$E=mc^2$` / `$$...$$`，並根據需要動態匯入 `../math/_.js`

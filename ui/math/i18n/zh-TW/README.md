# math 輕量 LaTeX 轉原生 MathML 與按需字體載入

零依賴、純 JS 實現的 LaTeX 數學公式解析與原生 MathML 編譯器，內建自託管 Latin Modern Math WOFF2 字體與按需注入工具。

## 用法

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 客戶端按需注入 @font-face 與排版樣式
mathFontEnsure()

// 靜態網站生成 (SSG) 僅在含公式頁面注入頭部標籤
const head_tags = mathHeadHtml('/font/math.woff2')
```

## 特性

- 詞法與 AST 編譯輸出原生 `<math>`、`semantics` 與 `<annotation encoding="application/x-tex">`
- 支援上下標、分式、根式、矩陣、`cases`、`align`、希臘字母與微積分算子
- 自託管 `font/math.woff2`（Latin Modern Math），搭配 `ui/markdown` 按需動態載入，不含公式的頁面零字體與腳本開銷

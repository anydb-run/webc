# math 輕量 LaTeX 轉原生 MathML 與按需字體載入

使用純 JS 將 LaTeX 公式編譯為原生 MathML。與 [Markdown](../../../markdown/i18n/zh/README.md) 共用 [scan](../../../scan/i18n/zh/README.md) 的字元掃描、括號配對與轉義邏輯，無第三方解析依賴。

## 接入要點

最簡調用 `mathml(tex)` 回傳行內公式的 HTML 字串。需要獨佔一行時傳入 `true` 作為第二個參數。瀏覽器端可使用 `mathFontEnsure(url)` 載入字體，靜態頁面則使用 `mathHeadHtml(url)` 產生標頭內容。

## 用法

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// 靜態網站生成 (SSG) 僅在含公式頁面依 site.nt math.font 設定注入標頭標籤
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## 特性

- 逐一解析並輸出頂層表達式，於 `<annotation encoding="application/x-tex">` 中保留公式原始碼
- 支援上下標、分式、根式、矩陣、`cases`、`align`、希臘字母與微積分算子
- 匯入模組時自動動態載入 `18s@0.2.26/m.css`，網站可透過 `site.nt` 的 `math.font` 覆蓋設定，不含公式的頁面零字體與腳本開銷

## 參數與匯出

- 預設匯出 `mathml(tex, block = false)`：`tex` 為 LaTeX 原始碼，`block` 為真時新增 `display="block"`，回傳原生 MathML 字串。
- `mathFontEnsure(css_url = '', doc = globalThis.document)`：向文件注入字體樣式表與基礎排版規則，缺少 `doc` 時回傳 `false`。首次注入回傳 `true`，已存在或已有相同內容樣式時回傳 `false`。傳入不同的 `css_url` 會更新已有連結位址。
- `mathHeadHtml(css_url = MATH_CSS_URL)`：產生靜態頁面標頭使用的 `<link data-webc-math>` 與內聯 `<style data-webc-math>` 字串。
- 匯出常量 `MATH_CSS`、`MATH_CSS_URL` 與 `MATH_FONT_FAMILY`，分別提供基礎排版規則、預設字體位址與字體族名稱 `m`。

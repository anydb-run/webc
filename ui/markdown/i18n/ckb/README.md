# Markdown ئەرێژی بێ ڕێگولەر: وەرگیرەری Markdown

وەرگیرەری CommonMark / GFM / Frontmatter / Math Markdown و کۆمپایلەری HTML کە بە ئەرێزی JSی خاوێن جێبەجێ کراوە؛ کۆدی سەرەکیی وەرگرتن هیچ ڕێگولەرێک بەکارناهێنێت، پاڵاوتنی سەلامەتیی HTMLی هاوشێوەی ناوخۆیی هەیە و بەپێی پێویستی `ui/math` بۆ پیشاندانی فۆرمولەکان بە شێوەی دینامیکی هەناردە دەکات.

## بەکارهێنان

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// پیشاندانی دینامیکی: تەنها کاتێک فۆرمولێکی بیرکاری دۆزرایەوە `ui/math` و فۆنتی WOFF2 بار دەکات
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// وەرگرتن و پیشاندانی هاوکات
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## تایبەتمەندییەکان

- ئەرێژی تەنها کاراکتەری بێ ڕێگولەر، سازگار لەگەڵ پەڕەگەڕ، Node و Bun
- پشتگیری لە Frontmatter، خشتەی GFM، چەسپەی کار، بلۆکی ئاماژەی GitHub Alert و خاڵی سەردێڕ بۆ TOC
- پاڵاوتنی XSSی ئەرێزی هاوشێوەی ناوخۆیی (ڕێگری لە `javascript:`، `vbscript:`، `data:`ی جگە لە وێنە و تاق/ڕووداوی مەترسیدار)
- بە شێوەی خۆکار جیا دەکاتەوە نێوان نرخی `$100` و فۆرمولە ناوڕاستەوخۆکانی `$E=mc^2$` / `$$...$$`، و بەپێی پێویستی `../math/_.js` بە شێوەی دینامیکی هەناردە دەکات

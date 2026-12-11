# markdown nol regulyar ifodali holatlar mashinasi Markdown tahlilchisi

Sof JS holatlar mashinasiga asoslangan CommonMark / GFM / Frontmatter / Math Markdown tahlilchisi va HTML kompilyatori. Asosiy tahlil kodida nol regulyar ifoda mavjud, ichki izomorfik HTML xavfsizlik filtri to'la integratsiya qilingan va formulalarni ko'rsatish uchun `ui/math` zarur bo'lganda dinamik ravishda import qilinadi.

## Ishlatish

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinkron ko'rsatish: matematik formula aniqlangandagina ui/math va WOFF2 shriftlari dinamik ravishda yuklanadi
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinkron tahlil va ko'rsatish
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Xususiyatlar

- Nol regulyar ifodali sof belgilarga asoslangan holatlar mashinasi; brauzerlar, Node va Bun bilan mos
- Frontmatter, GFM jadvallari, vazifa belgilari, GitHub Alert izoh bloklari, sarlavha yanchma nuqtalari va TOC'ni qo'llab-quvvatlaydi
- Ichki izomorfik holatlar mashinasi XSS filtri (`javascript:`, `vbscript:`, rasm bo'lmagan `data:` ulanishlari hamda xavfli teglar va voqealarni to'sadi)
- Narx `$100` ni ichki formulalardan `$E=mc^2$` / `$$...$$` avtomatik ajratib oladi; `../math/_.js` zarur bo'lganda dinamik ravishda import qilinadi

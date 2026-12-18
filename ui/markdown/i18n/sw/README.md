# Mkaguzi wa Markdown wa Hali ya Sifuri ya Regex

Mkaguzi wa CommonMark / GFM / Frontmatter / Math Markdown na kizalishaji cha HTML uliojengwa kwa hali za JS safi; msimbo wa msingi wa uchanganuzi hauktumii regex hata kidogo, kina kichujio cha usalama cha HTML kilicho kote na huweka `ui/math` kwa njia ya kiotomatiki inapohitajika ili kuonyesha milinganyo.

## Matumizi

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Uonyeshaji wa asinkroni: ui/math na fonti za WOFF2 huwekwa kiotomatiki tu inapogunduliwa milinganyo
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Uchanganuzi na uonyeshaji wa sinkroni
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Sifa

- Hali ya sifuri ya regex inayotumia wahusika tu, inayofaa kwa kivinjari, Node na Bun
- Inaunga mkono Frontmatter (hutambua tu `tag`, `date`, `author`, `publish`; zote zinaweza kupuuzwa; `tag: #a #b` au uandishi wa orodha, ukurasa wenye `publish: false` hupitwa moja kwa moja wakati wa kujenga, na kichwa kinachochukuliwa ni H1 ya kwanza tu), meza za GFM, visanduku vya kuweka alama vya kazi, vizuizi vya nukuu vya GitHub Alert, na TOC ya viunganishi vya vichwa
- Kichujio cha XSS cha hali kilicho kote (huzuia `javascript:`, `vbscript:`, `data:` isiyokuwa picha, na lebo/matukio hatari)
- Hutofautisha kiotomatiki bei `$100` na milinganyo ya ndani ya mstari `$E=mc^2$` / `$$...$$`, huku ikiweka `../math/_.js` kwa njia ya kiotomatiki inapohitajika

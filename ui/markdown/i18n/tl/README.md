# Zero-regex state machine Markdown parser

Isang CommonMark / GFM / Frontmatter / Math Markdown parser at HTML compiler na ipinatupad gamit ang purong JS state machine. Walang regex sa core parsing code, may built-in na isomorphic HTML security filter, at dinamikong ini-import ang `ui/math` para sa rendering ng mga formula kung kinakailangan.

## Paggamit

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchronous rendering: dinamikong i-load ang ui/math at WOFF2 font kapag may natukoy na math formula
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchronous parsing at rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Mga Tampok

- Zero-regex, purong character-based state machine; compatible sa browser, Node, at Bun
- Sinusuportahan ang Frontmatter (tinutukoy lamang ang `tag`, `date`, `author`, `publish`, na maaaring laktawan lahat; `tag: #a #b` o sa format na listahan, ang mga pahinang may `publish: false` ay direktang nilalaktawan sa pag-build, at ang unang H1 lamang ang kinukuha bilang pamagat), mga talahanayan ng GFM, mga checkbox para sa gawain, mga GitHub Alert blockquote, at TOC para sa mga anchor ng pamagat
- May built-in na isomorphic state machine XSS filter (haharangin ang `javascript:`, `vbscript:`, hindi-larawang `data:`, at mga mapanganib na tag/event)
- Awtomatikong kinikilala ang pagkakaiba ng presyong `$100` at inline na formula na `$E=mc^2$` / `$$...$$`, at dinamikong ini-import ang `../math/_.js` kung kinakailangan

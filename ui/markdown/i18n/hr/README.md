# Markdown parser na temelju stanjskog stroja bez regularnih izraza

CommonMark / GFM / Frontmatter / Math Markdown parser i HTML kompajler implementiran čistim JS stanjskim strojem; ključni parsirajući kod ne koristi niti jedan regularni izraz, ugrađeno je izotropsko sigurnosno HTML filtriranje te se po potrebi dinamički uvozi `ui/math` za renderiranje formula.

## Upotreba

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinkrono renderiranje: `ui/math` i WOFF2 fontovi učitavaju se dinamički tek kad se otkriju matematičke formule
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinkrono parsiranje i renderiranje
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Značajke

- Čisti znakovni stanjski stroj bez regularnih izraza, kompatibilan s preglednicima, Nodeom i Bunom
- Podrška za Frontmatter (prepoznaju se samo `tag`, `date`, `author` i `publish`, a svi se mogu izostaviti; `tag: #a #b` ili format s popisom, stranice s `publish: false` izravno se izostavljaju tijekom izrade, a naslov se uzima samo iz prvog H1), GFM tablice, potvrdne okviri za zadatke, GitHub Alert blokovi citata i TOC s sidrima za naslove
- Ugrađeno izotropsko XSS filtriranje stanjskim strojem (blokira `javascript:`, `vbscript:`, `data:` koji nisu slike te opasne oznake i događaje)
- Automatski razlikuje cijene `$100` od inline formula `$E=mc^2$` / `$$...$$` te po potrebi dinamički uvozi `../math/_.js`

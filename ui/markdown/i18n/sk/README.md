# Markdown parser so stavovým automatom bez regulárnych výrazov

Parser CommonMark / GFM / Frontmatter / Math Markdown a kompilátor HTML implementovaný čistým JS stavovým automatom. Jadro parsera nepoužíva žiadne regulárne výrazy, obsahuje integrovaný izomorfný bezpečnostný filter HTML a podľa potreby dynamicky importuje `ui/math` na vykreslenie vzorcov.

## Použitie

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchrónne vykresľovanie: ui/math a písmo WOFF2 sa dynamicky načítajú iba pri detekcii matematických vzorcov
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchrónne parsovanie a vykresľovanie
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funkcie

- Čistý znakový stavový automat bez regulárnych výrazov, kompatibilný s prehliadačmi, Node a Bun
- Podpora frontmatteru (rozpoznávajú sa iba `tag`, `date`, `author` a `publish`, pričom všetky možno vynechať; `tag: #a #b` alebo zápis v zozname; stránky s `publish: false` sa pri zostavovaní preskočia, pričom sa ako názov použije iba prvý H1), tabuľky GFM, zaškrtávacie políčka úloh, výzvy GitHub Alert a obsah založený na kotvách nadpisov
- Integrovaný izomorfný stavový automat na filtrovanie XSS (blokuje `javascript:`, `vbscript:`, neobrazové `data:` a nebezpečné tagy/udalosti)
- Automaticky rozlišuje ceny `$100` od inline vzorcov `$E=mc^2$` / `$$...$$` a podľa potreby dynamicky importuje `../math/_.js`

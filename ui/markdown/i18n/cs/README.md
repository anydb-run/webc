# Markdown parser se stavovým automatem bez regulárních výrazů

Parser CommonMark / GFM / Frontmatter / Math Markdown a kompilátor HTML, implementovaný čistě pomocí stavového automatu v JS. Základní parser neobsahuje žádné regulární výrazy, integruje izomorfní bezpečnostní filtr HTML a podle potřeby dynamicky importuje `ui/math` pro vykreslování vzorců.

## Použití

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchronní vykreslování: ui/math a písmo WOFF2 se dynamicky načítají pouze při detekci matematických vzorců
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchronní analýza a vykreslování
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Vlastnosti

- Čistý znakový stavový automat bez regulárních výrazů, kompatibilní s prohlížeči, Node i Bun
- Podporuje Frontmatter, tabulky GFM, zaškrtávací políčka úloh, výzvy GitHub Alert, kotvy nadpisů a obsah (TOC)
- Integrovaný izomorfní stavový automat pro filtraci XSS (blokuje `javascript:`, `vbscript:`, neobrazové `data:` a nebezpečné tagy/události)
- Automaticky rozlišuje ceny `$100` od inline vzorců `$E=mc^2$` / `$$...$$` a podle potřeby dynamicky importuje `../math/_.js`

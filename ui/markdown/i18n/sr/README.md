# Markdown parser sa stanama bez regularnih izraza

Parser i HTML kompajler za CommonMark / GFM / Frontmatter / Math Markdown, implementiran pomoću stanama u čistom JS-u. Osnovni kod za parsiranje ne koristi regularne izraze, ugrađen je izomorfni filter za bezbednost HTML-a, a modul `ui/math` se dinamički uvozi po potrebi za renderovanje formula.

## Upotreba

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinhrono renderovanje: moduli ui/math i WOFF2 fontovi učitavaju se dinamično tek kada se otkriju matematičke formule
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinhrono parsiranje i renderovanje
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Karakteristike

- Čista stanama zasnovana na znakovima, bez regularnih izraza, kompatibilna sa pregledačima, Node-om i Bun-om
- Podrška za Frontmatter (prepoznaju se samo `tag`, `date`, `author` i `publish`, a svi se mogu izostaviti; `tag: #a #b` ili format liste, stranice sa `publish: false` se prilikom izgradnje direktno preskaču, a kao naslov se uzima samo prvi H1), GFM tabele, okviri za zadatke, GitHub Alert blokovi citata i TOC sa sidrama za naslove
- Ugrađen izomorfni filter XSS-a pomoću stanama (blokira `javascript:`, `vbscript:`, `data:` linkove koji nisu slike, kao i opasne tagove i događaje)
- Automatski razlikuje cenu `$100` od inline formule `$E=mc^2$` / `$$...$$` i dinamički uvozi `../math/_.js` po potrebi

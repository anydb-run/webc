# Regexmentes állapotgép-alapú Markdown-feldolgozó

Tiszta JS-ben megvalósított állapotgép-alapú CommonMark / GFM / Frontmatter / Math Markdown-feldolgozó és HTML-konverter. A magfeldolgozó kód regexmentes, beépített izomorf HTML-biztonsági szűrővel rendelkezik, és szükség esetén dinamikusan importálja az `ui/math` modult a képletek megjelenítéséhez.

## Használat

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Aszinkron megjelenítés: az ui/math modult és a WOFF2 betűtípusokat csak matematikai képletek észlelésekor tölti be dinamikusan
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Szinkron feldolgozás és megjelenítés
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Jellemzők

- Regexmentes, tisztán karakteralapú állapotgép; böngészőkkel, Node-dal és Bunnel egyaránt kompatibilis
- Támogatja a Frontmatter-t (csak a `tag`, `date`, `author` és `publish` ismerők fel, mindegyik elhagyható; `tag: #a #b` vagy listás formában is megadható; a `publish: false` oldalakat a build során közvetlenül átugorja, a címből pedig csak az első H1-et veszi figyelembe), GFM-táblázatokat, feladatjelölőnégyzeteket, GitHub Alert-idézetblokkokat, valamint címszintű TOC-ankéntereket
- Beépített izomorf állapotgép-alapú XSS-szűrő (blokkolja a `javascript:`, `vbscript:`, valamint a nem képi `data:` hivatkozásokat, továbbá veszélyes címkéket és eseményeket)
- Automatikusan megkülönbözteti az `$100` árat az `$E=mc^2$` / `$$...$$` sorbeli képletektől, és szükség esetén dinamikusan importálja a `../math/_.js` fájlt

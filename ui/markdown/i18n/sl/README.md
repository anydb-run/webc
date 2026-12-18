# Parser za Markdown – stanjski stroj brez regularnih izrazov

Prevajalec CommonMark / GFM / Frontmatter / Math Markdown v HTML, implementiran kot stanjski stroj v čistem JS. Osnovna koda za analizo ne uporablja regularnih izrazov; vključuje izomorfno varnostno filtriranje HTML-ja in po potrebi dinamično uvaža `ui/math` za izris formul.

## Uporaba

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asinhroni izris: `ui/math` in pisave WOFF2 se dinamično naložita šele, ko se zaznajo matematične formule
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sinhrona analiza in izris
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Značilnosti

- Stanjski stroj brez regularnih izrazov, ki obdeluje zgolj znake; združljiv z brskalniki, Nodeom in Bunom
- Podpora za Frontmatter (prepozna samo `tag`, `date`, `author` in `publish`, ki so lahko tudi izpuščeni; `tag: #a #b` ali zapis s seznamom, strani z `publish: false` se med gradnjo neposredno preskočijo, naslov pa se določi iz prvega H1), tabele GFM, potrditvena polja za opravila, citatni bloki GitHub Alert in kazalo z sidrišči za naslove
- Vgrajeno izomorfno filtriranje XSS s stanjskim strojem (blokira `javascript:`, `vbscript:`, `data:` za neslike ter nevarne oznake in dogodke)
- Samodejno loči ceno `$100` od formule v vrstici `$E=mc^2$` / `$$...$$` in po potrebi dinamično uvaža `../math/_.js`

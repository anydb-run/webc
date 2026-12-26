# Markdown parser so stavovým automatom bez regulárnych výrazov

Parser CommonMark / GFM / Frontmatter / Math Markdown a kompilátor HTML implementovaný čistým JS stavovým automatom. Jadro parsera nepoužíva žiadne regulárne výrazy, obsahuje integrovaný izomorfný bezpečnostný filter HTML a podľa potreby dynamicky importuje `ui/math` na vykreslenie vzorcov.

## Použitie

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` a `toHtml(md_text, opt)` zdieľajú možnosti vykresľovania. Každé volanie `mdOptions()` vytvorí samostatnú inštanciu.

- `setBreaks`, `setStripH1`, `setHeadingIds` a `setExtBlank` ovládajú postupne prerušenia riadkov, odstránenie nadpisov úrovne 1, generovanie ID nadpisov a otváranie externých odkazov v novom okne.
- `setPrefix(href_prefix, src_prefix = '')` naraz nastaví predpony pre odkazy a zdroje; ak je predpona zdrojov prázdna, použije sa predpona odkazov.
- `setHrefResolve(resolve)` nastaví vlastnú funkciu riešenia odkazov s podpisom `resolve(raw, is_img)`, pričom `is_img` rozlišuje adresy obrázkov. Ak funkcia vráti neprázdny reťazec, použije sa prednostne; ak vráti prázdnu hodnotu, použije sa predpona.
- `setMathRender(render)` vloží funkciu na vykresľovanie vzorcov s podpisom `render(tex, display)`, kde `display` určuje, či sa má vykresliť blokový vzorec. Ak sa vynechá, vráti sa predvolený MathML.
- `setMathFont(url)` určí tabuľku štýlov písma načítanú pri asynchrónnom vykresľovaní; prázdny reťazec načítanie vypne.
- `parse(md_text = '')` vráti blokové AST, `meta` a `has_math`. `mdBrief(md_text = '')` vráti `[title, body, meta]`. `render(md_text = '', opt?)` a `toHtml(md_text = '', opt?)` vrátia `{ html, title, desc, toc_li, meta, has_math }`.

## Funkcie

- Čistý znakový stavový automat bez regulárnych výrazov, kompatibilný s prehliadačmi, Node a Bun
- Podpira Frontmatter (prepozna samo `tag`, `date`, `author`, `publish`, vsi so neobvezni; `tag` podpira zapis `#a #b` ali obliko seznama; strani z oznako `publish: false` se v razvojnem načinu prikažejo kot osnutek, ob gradnji za objavo pa so izpuščene; za naslov se uporabi samo prvi H1), tabele GFM, polja za opravila, citatna polja opozoril GitHub Alert in kazalnik vsebine (TOC) s sidri za naslove
- Integrovaný izomorfný stavový automat na filtrovanie XSS (blokuje `javascript:`, `vbscript:`, neobrazové `data:` a nebezpečné tagy/udalosti)
- Automaticky rozlišuje ceny `$100` od inline vzorcov `$E=mc^2$` / `$$...$$` a podľa potreby dynamicky importuje `../math/_.js`

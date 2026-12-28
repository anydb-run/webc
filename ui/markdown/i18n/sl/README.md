# Parser za Markdown – stanjski stroj brez regularnih izrazov

Prevajalec CommonMark / GFM / Frontmatter / Math Markdown v HTML, implementiran kot stanjski stroj v čistem JS. Osnovna koda za analizo ne uporablja regularnih izrazov; vključuje izomorfno varnostno filtriranje HTML-ja in po potrebi dinamično uvaža `ui/math` za izris formul.

## Uporaba

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` in `toHtml(md_text, opt)` skupaj uporabljata možnosti izrisa. Vsak klic `mdOptions()` ustvari ločeno instanco.

- `setBreaks`, `setStripH1`, `setHeadingIds` in `setExtBlank` ločeno nadzorujejo prelome vrstic, odstranjevanje naslovov ravni 1, ustvarjanje ID-jev naslovov in odpiranje zunanjih povezav v novem oknu.
- `setPrefix(href_prefix, src_prefix = '')` naenkrat nastavi predpone za povezave in vire; če je predpona za vire prazna, se uporabi predpona za povezave.
- `setHrefResolve(resolve)` nastavi poljubno funkcijo za razreševanje povezav s podpisom `resolve(raw, is_img)`, pri čemer `is_img` razlikuje naslove slik. Če funkcija vrne neprazni niz, se ta uporabi; če vrne prazno vrednost, se kot nadomestilo priključi predpona.
- `setMathRender(render)` vstavi funkcijo za izris matematičnih formul s podpisom `render(tex, display)`, pri čemer `display` določa, ali se izriše formula v bloku. Če je izpuščena, se vrne privzeti MathML.
- `setMathFont(url)` določi preglednico slogov pisave, ki se naloži med asinhronim izrisom; prazen niz naložitev onemogoči.
- `parse(md_text = '')` vrne blokovni AST, `meta` in `has_math`. `mdBrief(md_text = '')` vrne `[title, body, meta]`. `render(md_text = '', opt?)` in `toHtml(md_text = '', opt?)` vrneta `{ html, title, desc, toc_li, meta, has_math }`.

## Značilnosti

- Stanjski stroj brez regularnih izrazov, ki obdeluje zgolj znake; združljiv z brskalniki, Nodeom in Bunom
- Podpira Frontmatter (prepozna samo `tag`, `date`, `author` in `publish`, vsi so izpustljivi; `tag` podpira zapis `#a #b` ali seznamski zapis; strani z `publish: false` se v razvojnem načinu prikažejo kot osnutek, pri gradnji za objavo pa se preskoči; naslov se jemlje samo iz prvega H1), GFM tabele, okvirje za opravila, bloke za opozorila GitHub, sidrne vezi v kazalu vsebine za naslove
- Vgrajeno izomorfno filtriranje XSS s stanjskim strojem (blokira `javascript:`, `vbscript:`, `data:` za neslike ter nevarne oznake in dogodke)
- Samodejno loči ceno `$100` od formule v vrstici `$E=mc^2$` / `$$...$$` in po potrebi dinamično uvaža `../math/_.js`

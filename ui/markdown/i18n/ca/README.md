# Analitzador Markdown amb màquina d'estats sense expressions regulars

Analitzador de CommonMark / GFM / Frontmatter / Math Markdown i compilador HTML implementat amb una màquina d'estats en JS pur. El codi central d'anàlisi no utilitza cap expressió regular; incorpora un filtre de seguretat HTML isomòrfic i importa dinàmicament `ui/math` per renderitzar fórmules quan cal.

## Ús

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` i `toHtml(md_text, opt)` comparteixen les opcions de renderització. Cada crida a `mdOptions()` crea una instància independent.

- `setBreaks`, `setStripH1`, `setHeadingIds` i `setExtBlank` controlen respectivament els salts de línia, l'eliminació dels títols de nivell 1, la generació d'IDs de títol i l'obertura d'enllaços externs en una finestra nova.
- `setPrefix(href_prefix, src_prefix = '')` estableix alhora els prefixos dels enllaços i dels recursos; quan el prefix dels recursos és buit, es reutilitza el dels enllaços.
- `setHrefResolve(resolve)` estableix una funció personalitzada per resoldre enllaços, amb la signatura `resolve(raw, is_img)`, on `is_img` distingeix les adreces d'imatges. Si es retorna una cadena no buida, aquesta té prioritat; si es retorna un valor buit, es retrocedeix a la concatenació de prefixos.
- `setMathRender(render)` injecta una funció de renderització de fórmules, amb la signatura `render(tex, display)`, on `display` a veritat renderitza fórmules de bloc. Si s'omet, es retorna el MathML per defecte.
- `setMathFont(url)` especifica la fulla d'estils tipogràfics que es carregarà durant la renderització asíncrona; una cadena buida desactiva aquesta càrrega.
- `parse(md_text = '')` retorna l'AST de blocs, `meta` i `has_math`. `mdBrief(md_text = '')` retorna `[title, body, meta]`. `render(md_text = '', opt?)` i `toHtml(md_text = '', opt?)` retornen `{ html, title, desc, toc_li, meta, has_math }`.

## Característiques

- Màquina d'estats basada exclusivament en caràcters, sense expressions regulars, compatible amb navegadors, Node i Bun
- Admet Frontmatter (només reconeix `tag`, `date`, `author`, `publish`; totes es poden ometre; `tag` admet `#a #b` o notació de llista; les pàgines maracades com a `publish: false` es previsualitzen com a esborranys en mode de desenvolupament i s'ometen en les compilacions de publicació; el títol només pren el primer H1), taules GFM, caselles de tasques, blocs de cita d'alertes de GitHub, TOC d'àncores de títol
- Filtre XSS isomòrfic integrat basat en màquina d'estats (bloqueja `javascript:`, `vbscript:`, `data:` que no siguin imatges i etiquetes/esdeveniments perillosos)
- Distingeix automàticament entre preus com `$100` i fórmules en línia com `$E=mc^2$` / `$$...$$`, i importa dinàmicament `../math/_.js` quan cal

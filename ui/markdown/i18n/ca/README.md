# Analitzador Markdown amb màquina d'estats sense expressions regulars

Analitzador de CommonMark / GFM / Frontmatter / Math Markdown i compilador HTML implementat amb una màquina d'estats en JS pur. El codi central d'anàlisi no utilitza cap expressió regular; incorpora un filtre de seguretat HTML isomòrfic i importa dinàmicament `ui/math` per renderitzar fórmules quan cal.

## Ús

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderització asíncrona: només quan es detecten fórmules matemàtiques es carreguen dinàmicament ui/math i les tipografies WOFF2
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Anàlisi i renderització síncrons
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Característiques

- Màquina d'estats basada exclusivament en caràcters, sense expressions regulars, compatible amb navegadors, Node i Bun
- Compatibilitat amb Frontmatter, taules GFM, caselles de verificació de tasques, blocs de citació d'alerta de GitHub i TOC amb anclatges de títol
- Filtre XSS isomòrfic integrat basat en màquina d'estats (bloqueja `javascript:`, `vbscript:`, `data:` que no siguin imatges i etiquetes/esdeveniments perillosos)
- Distingeix automàticament entre preus com `$100` i fórmules en línia com `$E=mc^2$` / `$$...$$`, i importa dinàmicament `../math/_.js` quan cal

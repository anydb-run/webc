# markdown regulærudtryksfri tilstandsmaskine Markdown-parser

Parser og HTML-kompiler for CommonMark / GFM / Frontmatter / Math Markdown, implementeret som ren JS-tilstandsmaskine. Kerneparseringen bruger nul regulære udtryk, indbygget isomorfisk HTML-sikkerhedsfiltrering og dynamisk import af `ui/math` til gengivelse af formler efter behov.

## Brug

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynkron gengivelse: ui/math og WOFF2-skrifttyper indlæses dynamisk først, når der registreres matematiske formler
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synkron parsing og gengivelse
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funktioner

- Regulærudtryksfri ren tegn-baseret tilstandsmaskine, kompatibel med browsere, Node og Bun
- Understøtter Frontmatter (genkender kun `tag`, `date`, `author` og `publish`, som alle kan udelades; `tag: #a #b` eller listeformat, sider med `publish: false` springes direkte over under bygning, og kun den første H1 bruges som titel), GFM-tabeller, afkrydsningsfelter til opgaver, GitHub Alert-citereblokke samt TOC med ankre til overskrifter
- Indbygget isomorfisk tilstandsmaskine til XSS-filtrering (blokerer `javascript:`, `vbscript:`, ikke-billedbaserede `data:`-URL'er samt farlige tags/hændelser)
- Skelner automatisk mellem priser som `$100` og inline-formler som `$E=mc^2$` / `$$...$$` samt importerer dynamisk `../math/_.js` efter behov

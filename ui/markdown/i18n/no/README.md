# markdown null-regulær tilstandsmaskin Markdown-parser

CommonMark / GFM / Frontmatter / Math Markdown-parsing og HTML-kompilering implementert som ren JS-tilstandsmaskin, kjerneparserkoden er uten regulære uttrykk, innebygd isomorf HTML-sikkerhetsfiltrering og dynamisk import av `ui/math` for formulgjengivelse ved behov.

## Bruk

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynkron gjengivelse: ui/math og WOFF2-skriftlastes dynamisk først når matematiske formler oppdages
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synkron parsning og gjengivelse
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funksjoner

- Null-regulær, ren tegnbasert tilstandsmaskin, kompatibel med nettlesere, Node og Bun
- Støtter Frontmatter (gjenkjenner kun `tag`, `date`, `author`, `publish`, alle kan utelates; `tag: #a #b` eller listeskrift, sider med `publish: false` hoppes over ved bygging, kun første H1 brukes som tittel), GFM-tabeller, oppgaveavkrysningsbokser, GitHub Alert-sitasjeblokker, tittelanker TOC
- Innebygd isomorf tilstandsmaskin for XSS-filtrering (blokkerer `javascript:`, `vbscript:`, `data:`-URIs som ikke er bilder samt farlige tagger/hendelser)
- Skiller automatisk mellom priser som `$100` og inline-formler som `$E=mc^2$` / `$$...$$`, dynamisk import av `../math/_.js` ved behov

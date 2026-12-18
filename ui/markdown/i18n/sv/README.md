# Markdown – reguljärlös tillståndsmaskin-baserad Markdown-parser

En ren JS-tillståndsmaskin för parsning av CommonMark / GFM / Frontmatter / Math Markdown och kompilering till HTML. Kärnparsningen använder noll reguljära uttryck, med inbyggd isomorfisk HTML-säkerhetsfiltrering och dynamisk import av `ui/math` för att rendera formler vid behov.

## Användning

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynkron rendering: ui/math och WOFF2-teckensnitt laddas dynamiskt endast när formler upptäcks
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synkron parsning och rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funktioner

- Noll reguljära uttryck, ren teckenbaserad tillståndsmaskin, kompatibel med webbläsare, Node och Bun
- Stöd för Frontmatter (identifierar endast `tag`, `date`, `author` och `publish`, som alla kan utelämnas; `tag: #a #b` eller i listform, sidor med `publish: false` hoppas över direkt vid bygge, endast den första H1-rubriken används), GFM-tabeller, kryssrutor för uppgifter, GitHub Alert-citeringsblock samt innehållsförteckning med ankare för rubriker
- Inbyggd isomorfisk tillståndsmaskin för XSS-filtrering (blockerar `javascript:`, `vbscript:`, icke-bildbaserade `data:` samt farliga taggar/händelser)
- Skiljer automatiskt mellan priser som `$100` och inline-formler som `$E=mc^2$` / `$$...$$`, med dynamisk import av `../math/_.js` vid behov

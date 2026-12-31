# Markdown – reguljärlös tillståndsmaskin-baserad Markdown-parser

En ren JS-tillståndsmaskin för parsning av CommonMark / GFM / Frontmatter / Math Markdown och kompilering till HTML. Kärnparsningen använder noll reguljära uttryck, med inbyggd isomorfisk HTML-säkerhetsfiltrering och dynamisk import av `ui/math` för att rendera formler vid behov.

## Användning

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` och `toHtml(md_text, opt)` delar samma renderingsalternativ. Varje anrop av `mdOptions()` skapar en oberoende instans.

- `setBreaks`, `setStripH1`, `setHeadingIds` och `setExtBlank` styr respektive radbrytning, borttagning av rubriker på nivå 1, generering av rubrik-ID:n och öppnande av externa länkar i nytt fönster.
- `setPrefix(href_prefix, src_prefix = '')` ställer in prefix för länkar och resurser på en gång. Om resursprefixet är tomt återanvänds länkprefixet.
- `setHrefResolve(resolve)` ställer in en anpassad funktion för att lösa upp länkar med signaturen `resolve(raw, is_img)`, där `is_img` skiljer på bildadresser. Om en icke-tom sträng returneras används den med företräde; om ett nullvärde returneras faller man tillbaka på prefixkonkatenering.
- `setMathRender(render)` injicerar en funktion för att rendera formler med signaturen `render(tex, display)`, där `display` är sant vid rendering av blockformler. Om den utelämnas returneras standard-MathML.
- `setMathFont(url)` anger det stilblad för typsnitt som laddas vid asynkron rendering. En tom sträng inaktiverar laddningen.
- `parse(md_text = '')` returnerar en blocknivå-AST, `meta` och `has_math`. `mdBrief(md_text = '')` returnerar `[title, body, meta]`. `render(md_text = '', opt?)` och `toHtml(md_text = '', opt?)` returnerar `{ html, title, desc, toc_li, meta, has_math }`.

## Funktioner

- Noll reguljära uttryck, ren teckenbaserad tillståndsmaskin, kompatibel med webbläsare, Node och Bun
- Stödjer Frontmatter (endast `tag`, `date`, `author` och `publish` identifieras, alla är valfria; `tag` stöder `#a #b` eller listformat; sidor med `publish: false` visas som utkast i utvecklingsläge och ignoreras vid produktionsbygge; bara den första H1:en används som titel), GFM-tabeller, uppgiftscheckboxar, GitHub Alert-citat och innehållsförteckning (TOC) med rubrikankare
- Inbyggd isomorfisk tillståndsmaskin för XSS-filtrering (blockerar `javascript:`, `vbscript:`, icke-bildbaserade `data:` samt farliga taggar/händelser)
- Skiljer automatiskt mellan priser som `$100` och inline-formler som `$E=mc^2$` / `$$...$$`, med dynamisk import av `../math/_.js` vid behov

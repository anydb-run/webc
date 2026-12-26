# markdown null-regulær tilstandsmaskin Markdown-parser

CommonMark / GFM / Frontmatter / Math Markdown-parsing og HTML-kompilering implementert som ren JS-tilstandsmaskin, kjerneparserkoden er uten regulære uttrykk, innebygd isomorf HTML-sikkerhetsfiltrering og dynamisk import av `ui/math` for formulgjengivelse ved behov.

## Bruk

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` og `toHtml(md_text, opt)` deler renderingsalternativ. Hvert kall til `mdOptions()` oppretter en egen instans.

- `setBreaks`, `setStripH1`, `setHeadingIds` og `setExtBlank` styrer henholdsvis linjeskift, fjerning av H1-overskrifter, generering av overskrift-ID-er og åpning av eksterne lenker i nytt vindu.
- `setPrefix(href_prefix, src_prefix = '')` setter prefikser for lenker og ressurser på én gang. Når ressursprefikset er tomt, brukes lenkeprefikset på nytt.
- `setHrefResolve(resolve)` setter en tilpasset lenkeoppløsningsfunksjon. Signaturen er `resolve(raw, is_img)`, der `is_img` skiller mellom bildeadresser. Når funksjonen returnerer en ikke-tom streng, brukes denne. Når den returnerer en tom verdi, faller systemet tilbake på sammenslåing med prefikset.
- `setMathRender(render)` injiserer en matematisk visningsfunksjon. Signaturen er `render(tex, display)`, der `display` er sant ved blokkbaserte uttrykk. Dersom funksjonen utelates, returneres standard MathML.
- `setMathFont(url)` angir stilarket for skrifttypen som lastes ved asynkron visning. En tom streng deaktiverer lasting.
- `parse(md_text = '')` returnerer en blokkbasert AST, `meta` og `has_math`. `mdBrief(md_text = '')` returnerer `[title, body, meta]`. `render(md_text = '', opt?)` og `toHtml(md_text = '', opt?)` returnerer `{ html, title, desc, toc_li, meta, has_math }`.

## Funksjoner

- Null-regulær, ren tegnbasert tilstandsmaskin, kompatibel med nettlesere, Node og Bun
- Støtter Frontmatter (kjenner bare igjen `tag`, `date`, `author` og `publish`; alle kan utelates; `tag` støtter både `#a #b` og listenotasjon; sider merket med `publish: false` vises som utkast i utviklingsmodus, men utelates ved publiseringsbygg; bare den første H1-en brukes som tittel), GFM-tabeller, avkryssingsbokser for oppgaver, GitHub Alert-siteringsblokker og TOC med anker for overskrifter
- Innebygd isomorf tilstandsmaskin for XSS-filtrering (blokkerer `javascript:`, `vbscript:`, `data:`-URIs som ikke er bilder samt farlige tagger/hendelser)
- Skiller automatisk mellom priser som `$100` og inline-formler som `$E=mc^2$` / `$$...$$`, dynamisk import av `../math/_.js` ved behov

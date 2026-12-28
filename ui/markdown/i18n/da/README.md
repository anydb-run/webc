# markdown regulærudtryksfri tilstandsmaskine Markdown-parser

Parser og HTML-kompiler for CommonMark / GFM / Frontmatter / Math Markdown, implementeret som ren JS-tilstandsmaskine. Kerneparseringen bruger nul regulære udtryk, indbygget isomorfisk HTML-sikkerhedsfiltrering og dynamisk import af `ui/math` til gengivelse af formler efter behov.

## Brug

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` og `toHtml(md_text, opt)` deler samme renderingsindstillinger. Hvert kald af `mdOptions()` opretter en uafhængig instans.

- `setBreaks`, `setStripH1`, `setHeadingIds` og `setExtBlank` styrer henholdsvis linjeskift, fjernelse af H1-overskrifter, generering af overskrifts-ID'er og åbning af eksterne links i et nyt vindue.
- `setPrefix(href_prefix, src_prefix = '')` indstiller præfikser for links og ressourcer på én gang. Hvis ressourcepræfikset er tomt, genbruges linkpræfikset.
- `setHrefResolve(resolve)` indstiller en brugerdefineret linkfortolkningsfunktion med signatur `resolve(raw, is_img)`, hvor `is_img` skelner mellem billedeadresser. Hvis funktionen returnerer en ikke-tom streng, bruges den med forrang; ellers falder den tilbage på sammenføjning med præfikset.
- `setMathRender(render)` indsætter en formelafbildningsfunktion med signatur `render(tex, display)`, hvor `display` er sand, når der renderes blokbaserede formler. Hvis den udelades, returneres standard-MathML.
- `setMathFont(url)` angiver det skrifttype-stylesheet, der indlæses ved asynkron afbildning. En tom streng deaktiverer indlæsning.
- `parse(md_text = '')` returnerer en blokbaseret AST, `meta` og `has_math`. `mdBrief(md_text = '')` returnerer `[title, body, meta]`. `render(md_text = '', opt?)` og `toHtml(md_text = '', opt?)` returnerer `{ html, title, desc, toc_li, meta, has_math }`.

## Funktioner

- Regulærudtryksfri ren tegn-baseret tilstandsmaskine, kompatibel med browsere, Node og Bun
- Understøtter Frontmatter (genkender kun `tag`, `date`, `author`, `publish` – alle kan udelades; `tag` understøtter `#a #b` eller liste-syntaks; sider markeret som `publish: false` prævizes som udkast i udviklingsmodus og udelades ved produktionsbyg; titlen henter kun det første H1), GFM-tabeller, opgave-afkrynsingsbokse, GitHub Alert-citatblokke, TOC med titelankre
- Indbygget isomorfisk tilstandsmaskine til XSS-filtrering (blokerer `javascript:`, `vbscript:`, ikke-billedbaserede `data:`-URL'er samt farlige tags/hændelser)
- Skelner automatisk mellem priser som `$100` og inline-formler som `$E=mc^2$` / `$$...$$` samt importerer dynamisk `../math/_.js` efter behov

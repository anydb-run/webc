# Markdown-parser: reguliere-vrije toestandsmachine

Een in pure JS geïmplementeerde toestandsmachine voor het parsen van CommonMark / GFM / Frontmatter / Math Markdown en het compileren naar HTML. De kern van de parser bevat geen enkele reguliere expressie, heeft een ingebouwde isomorfe HTML-beveiligingsfilter en importeert dynamisch `ui/math` om formules te renderen wanneer dat nodig is.

## Gebruik

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` en `toHtml(md_text, opt)` delen dezelfde renderopties. Elke aanroep van `mdOptions()` creëert een onafhankelijke instantie.

- `setBreaks`, `setStripH1`, `setHeadingIds` en `setExtBlank` bepalen respectievelijk het behouden van regeleinden, het verwijderen van h1-koppen, het genereren van kop-ID's en het openen van externe links in een nieuw venster.
- `setPrefix(href_prefix, src_prefix = '')` stelt in één keer de prefixen voor links en resources in. Als de resourceprefix leeg is, wordt de linkprefix hergebruikt.
- `setHrefResolve(resolve)` stelt een aangepaste functie in voor het oplossen van links, met de handtekening `resolve(raw, is_img)`, waarbij `is_img` aangeeft of het om een afbeeldingsadres gaat. Als de functie een niet-lege string retourneert, wordt deze voorrang gegeven; bij een lege waarde wordt teruggevallen op prefix-achteraanvoeging.
- `setMathRender(render)` injecteert een functie voor het renderen van wiskundige formules, met de handtekening `render(tex, display)`, waarbij `display` aangeeft of een blokformule moet worden gerenderd. Als deze functie wordt weggelaten, wordt standaard MathML geretourneerd.
- `setMathFont(url)` specificeert het lettertype-stylesheet dat tijdens asynchroon renderen wordt geladen. Een lege string schakelt het laden uit.
- `parse(md_text = '')` retourneert de AST op blokniveau, `meta` en `has_math`. `mdBrief(md_text = '')` retourneert `[title, body, meta]`. `render(md_text = '', opt?)` en `toHtml(md_text = '', opt?)` retourneren `{ html, title, desc, toc_li, meta, has_math }`.

## Kenmerken

- Een reguliere-vrije, puur op tekens werkende toestandsmachine, compatibel met browsers, Node en Bun
- Ondersteunt Frontmatter (alleen `tag`, `date`, `author` en `publish` worden herkend, alle optioneel; `tag` ondersteunt `#a #b` of lijstnotatie; pagina's met `publish: false` worden in de ontwikkelmodus als concept weergegeven en overgeslagen bij de publicatiebuild; de titel wordt uitsluitend uit de eerste H1 gehaald), GFM-tabellen, taak-vinkvakjes, GitHub Alert-blokken en TOC met kop-ankers
- Ingebouwde isomorfe XSS-filtering via toestandsmachine (blokkeert `javascript:`, `vbscript:`, niet-afbeelding `data:`-URI's en gevaarlijke tags/events)
- Maakt automatisch onderscheid tussen prijzen als `$100` en inline formules als `$E=mc^2$` / `$$...$$`, en importeert dynamisch `../math/_.js` wanneer dat nodig is

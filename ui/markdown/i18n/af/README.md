# Markdown nulreguliere-toestandsmasjien-ontleder

'n Suiwer JS-toestandsmasjien-ondersteunde CommonMark / GFM / Frontmatter / Math Markdown-ontleder en HTML-kompilator; die kernontledingskode bevat nul reguliere uitdrukkings, 'n ingeboude isomorfe HTML-veiligheidsfilter en dinamiese laai van `ui/math` vir formule-rendering.

## Gebruik

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` en `toHtml(md_text, opt)` deel dieselfde vertaalopsies. Elke aanroep van `mdOptions()` skep 'n onafhanklike instansie.

- `setBreaks`, `setStripH1`, `setHeadingIds` en `setExtBlank` beheer onderskeidelik reëloortsettings, die verwydering van eerste-level koppe, die genereer van kop-ID's en die oopmaak van eksterne skakels in 'n nuwe venster.
- `setPrefix(href_prefix, src_prefix = '')` stel skakel- en hulpbronvoorvoegsels eenmalig in; wanneer die hulpbronvoorvoegsel leeg is, word die skakelvoorvoegsel hergebruik.
- `setHrefResolve(resolve)` stel 'n pasgemaakte skakelontledingsfunksie in met die handtekening `resolve(raw, is_img)`, waar `is_img` tussen beeld- en nie-beeldadresse onderskei. 'n Nie-leë string word voorkeur gegee; 'n leë waarde val terug op die voorvoegselkoppeling.
- `setMathRender(render)` voeg 'n formuleontledingsfunksie in met die handtekening `render(tex, display)`; wanneer `display` waar is, word blokformules ontled. Indien weggelaat, word die verstek-MathML teruggegee.
- `setMathFont(url)` spesifiseer die lettertipeblad wat tydens asynchrone ontleding gelaai word; 'n leë string skakel die laai af.
- `parse(md_text = '')` gee 'n blokgebaseerde AST, `meta` en `has_math` terug. `mdBrief(md_text = '')` gee `[title, body, meta]` terug. `render(md_text = '', opt?)` en `toHtml(md_text = '', opt?)` gee `{ html, title, desc, toc_li, meta, has_math }` terug.

## Kenmerke

- 'n Nulreguliere, suiwer karaktergebaseerde toestandsmasjien; versoenbaar met blaaier, Node en Bun
- Ondersteun Frontmatter (erken slegs `tag`, `date`, `author`, `publish`, almal is opsioneel; `tag` ondersteun `#a #b` of lysnotasie; blomme wat as `publish: false` gemerk word, word in ontwikkelmodus as concept voorskou en in vrygestelde bou oorgeslaan; titel word slegs uit die eerste H1 geneem), GFM-tabelle, taak-toetsekrantjies, GitHub Alert-aanhelsblokke, kop-anker-TOC
- Ingeboude isomorfe toestandsmasjien-XSS-filter (keer `javascript:`, `vbscript:`, nie-beeld `data:`-skemas en gevaarlike tags/gebeurtenisse af)
- Maak outomaties onderskei tussen pryse soos `$100` en inline-formules soos `$E=mc^2$` / `$$...$$`, en laai `../math/_.js` dinamies wanneer nodig

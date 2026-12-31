# Markdown: erregularrik gabeko egoera-makinazko analisatzailea

JS hutsezko egoera-makina bidez CommonMark / GFM / Frontmatter / Math Markdown formatuak aztertu eta HTML bihurtzen dituen konpilatzailea; funtsezko analisi-kodeak ez du erregularrik erabiltzen, HTMLaren filtratze seguru homogeneoa barne hartzen du, eta behar denean `ui/math` dinamikoki inportatzen du formulak errendatzeko.

## Erabilera

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` eta `toHtml(md_text, opt)` partekatzen dituzte errendatze-aukerak. `mdOptions()` deitu bakoitzeko, eredu independente bat sortzen da.

- `setBreaks`, `setStripH1`, `setHeadingIds` eta `setExtBlank` hurrenez hurren kontrolatzen dute lerro-jauzia, lehen mailako izenburuen ezabatzea, izenburu-IDen sortzea eta kanpoko estekak leiho berrian zabaltzea.
- `setPrefix(href_prefix, src_prefix = '')` estekak eta baliabideen aurreizena behin bakarran ezartzen ditu; baliabideen aurreizena hutsa denean, stekaren aurreizena berriro erabiltzen da.
- `setHrefResolve(resolve)` esteka-erresolbatze funtzio pertsonalizatua ezartzen du; sinatura `resolve(raw, is_img)` da, `is_img` irudi-errezidurrak bereizteko. Ez-hutsuneko kate bat itzulten bada, lehenetsitza ematen dio; balio hutsa itzulten bada, aurreizena gehitzean itzultzen da.
- `setMathRender(render)` formula errendatzeko funtzioa injezatzen du; sinatura `render(tex, display)` da, `display` benetakoa denean bloke-mailako formulak errendatzen dira. Ez bada zehazten, lehenetsitako MathMLa itzultzen da.
- `setMathFont(url)` asinkro errendatzean kargatuko den itxura-estilo orria adierazten du; kate hutsak kargatzea dezaktatzen du.
- `parse(md_text = '')` bloke-mailako ASTa, `meta` eta `has_math` itzultzen ditu. `mdBrief(md_text = '')` `[title, body, meta]` itzultzen du. `render(md_text = '', opt?)` eta `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` itzultzen dute.

## Ezaugarriak

- Erregularrik gabeko karaktere-bidezko egoera-makina; nabigatzaileekin, Node-rekin eta Bun-rekin bateragarria
- Onartzen du Frontmatter (soilik `tag`, `date`, `author`, `publish` onartzen ditu, guztiak utz daitezke; `tag`-ek `#a #b` edo zerrenda-erabilera onartzen du; `publish: false` izendatutako orrialdeak garapen-moduan zirrikitu gisa aurreikatzen dira eta argitaldura-eraikuntzan saltzatik pasatzen dira; izenburua lehen H1 soilik hartzen da), GFM taulak, zeregin-kaixak, GitHub Alert erreferentzia-blokeak, izenburu-ankere TOC
- Barneko egoera-makina homogeneoak XSS filtratzea egiten du (`javascript:`, `vbscript:`, irudiak ez diren `data:`, eta etiketa/ekitaldi arriskutsuak blokeatuz)
- Autonomikoki bereizten ditu `$100` prezioak eta `$E=mc^2$` / `$$...$$` formula linealekoak; behar denean, `../math/_.js` dinamikoki inportatzen du

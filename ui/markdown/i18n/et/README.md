# markdown nullregulaarse seisundimasina Markdowni parser

Puhta JS-i seisundimasina abil teostatud CommonMarki / GFM-i / Frontmatteri / matemaatilise Markdowni parser ja HTML-i kompileerija; põhiline parsimiskood ei kasuta regulaaravaldisi, sisemine isomorfne HTML-i turvafilter ning vajaduse korral dünaamiline `ui/math` import valemite kuvamiseks.

## Kasutamine

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ja `toHtml(md_text, opt)` jagavad renderdamise valikuid. Iga `mdOptions()` kutte loob sõltumatu instantsi.

- `setBreaks`, `setStripH1`, `setHeadingIds` ja `setExtBlank` määravad vastavalt ridade murdmise, esimese taseme pealkirjade eemaldamise, pealkirjade ID-de genereerimise ja väliste linkide uues aknas avamise.
- `setPrefix(href_prefix, src_prefix = '')` seadistab ühekorraga nii linkide kui ressursside eesliited; kui ressursside eesliide on tühi, kasutatakse linkide eesliidet.
- `setHrefResolve(resolve)` seadistab kohandatud lingi lahendamise funktsiooni, mille allkiri on `resolve(raw, is_img)`; `is_img` eristab pildiaadresse. Mittenullise stringi tagastamisel kasutatakse seda esmajärjekorras, nullväärtuse tagastamisel rakendub eesliitega liitumine.
- `setMathRender(render)` sisestab valemi renderdamise funktsiooni allkirjaga `render(tex, display)`; kui `display` on tõene, renderdatakse plokkvalem. Puudumisel tagastatakse vaikimisi MathML.
- `setMathFont(url)` määrab asünkroonse renderdamise ajal laaditava fondi stiililehe; tühi string keelab laadimise.
- `parse(md_text = '')` tagastab plokkide AST-i, `meta` ja `has_math`. `mdBrief(md_text = '')` tagastab `[title, body, meta]`. `render(md_text = '', opt?)` ja `toHtml(md_text = '', opt?)` tagastavad `{ html, title, desc, toc_li, meta, has_math }`.

## Omadused

- Nullregulaarne, puhtalt sümboleid töötleva seisundimasina, ühilduv brauserite, Node'ga ja Buniga
- Toetab Frontmatteri (tuvastab ainult `tag`, `date`, `author`, `publish` – kõik on valikulised; `tag` toetab `#a #b` või loendivormingut; lehed, millel on märgitud `publish: false`, näidatakse arendusrežiimis mustanditena ja avaliku ehituse käigus jäetakse vahele; pealkirjaks võetakse ainult esimene H1), GFM laupe, ülesannete hake, GitHub Alerti tsitaatlõike ja pealkirjade ankriga TOC
- Sisemine isomorfne seisundimasinaga XSS-filter (blokeerib `javascript:`, `vbscript:`, pildist erinevad `data:`-kaudsed ühendused ning ohtlikud sildid/sündmused)
- Eristab automaatselt hinda `$100` ja reasisesi valemeid `$E=mc^2$` / `$$...$$`; vajaduse korral impordib dünaamiliselt `../math/_.js`

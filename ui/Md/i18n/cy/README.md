# Cydran rendro Markdown ysgafn a diogel

Rendro testun Markdown yn nodau llafur ar ganvas heb bwlch, hidlo protocolau dolenni peryglus ac ymgorffori blociau `Code` a botymau copïo.

## Pwyntiau hanfodol y gysylltiad

Mae pasio cynhwysydd a thestun Markdown yn ddigon i ddangos y prif gynnwys; mae blociau cod a'r botwm copïo yn cael eu gosod gan y gydran. Os yw'r galwch eisoes wedi cynhyrchu HTML statig, defnyddiwch `mdHydrate(root)` i ymgymryd â'r blociau cod, gan osgoi ail-ddangos y prif gynnwys.

## Enghraifft o ddefnydd

```js
const [setMd, unmount] = Md(host, '# Pennawd\n\nCynnwys y prif destun')
```

Dangosir y testun cod ar unwaith. Pan gwrdd â bloc cod, llwythir `Code` a `Copy` yna; tra'n aros, dangosir `Load` mewn maint bach yn y gornel dde uchaf. Os methir y llwytho, gellir dal i ddewis y testun â llaw. Creu dewisiadau dangos gyda `mdOptions()` o [markdown](https://webc.site/zh/ui/markdown), a'u pasio fel y pedwerydd paramedr. Galwch `setMd(next_md, next_opt)` i ddiweddaru'r cynnwys, a galwch `unmount()` wrth ddadgosod.

## Paramedrau ac allbynnau

- Mae'r allforio rhagosol `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` yn gosod cynhwysydd y ddogfen ac yn dychwelyd `[setMd, unmount]`. Mae `setMd(next_md, next_opt)` yn disodli'r prif gynnwys a'r dewisiadau.
- Gall `codeMount(host, code, lang)` gannu i chi addasu blociau cod. `host` yw'r nodwedd lleoliad ar gyfer y bloc cod, `code` yw'r testun cod, ac `lang` yw'r dynodwr iaith y ffrâm. Defnyddir ail elfen y gwerth a ddychwelir fel ffwythiant dadgosod. Os caiff ei heithrio, defnyddir y `Code` a'r botwm copïo mewnol.
- Mae `opt` yn derbyn dewisiadau dangos [markdown](https://webc.site/zh/ui/markdown), gan gynnwys `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` a `font_url`.
- Mae'r galwad ôl-ymadfer `onTitle(title)` yn ddewisol; yn ystod y dangos cyntaf a phob disodiad o'r prif gynnwys, mae'n derbyn yn ungyrchol y teitl lefel un o'r llinell gyntaf. Os nad oes teitl, derbynnir llinell wag. Gellir ei ddefnyddio'n uniongyrchol i ddiweddaru teitl y ffenestr bop.
- Os yw darllen y teitl a'r metaddata yn ddigon, mewnforiwch `mdBrief` o `@webc.site/ui/markdown.js` i osgoi llwytho arddulliau'r gydran.
- Mae'r allforio enwedig `mdSplit(md_text = '')` yn echdynnu'r teitl `# ` cyntaf fel crynodeb, ac yn dychwelyd `[brief, body, meta]`.
- Mae'r allforio enwedig `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` yn dangos y cynnwys yn uniongyrchol i'r nodwedd a bennir ac yn dychwelyd ffwythiant glanhau.
- Allforiad enwebiedig `mdHydrate(root)`：yn awtomatig rhwydo cynhwysydd o amgylch blociau cod `pre.MdCode` a ddangosir yn statig ac yn mowntio botwm copïo `Copy`, gan ddychwelyd ffwythiant dad-fowntio

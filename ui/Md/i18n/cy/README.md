# Cydran rendro Markdown ysgafn a diogel

Rendro testun Markdown yn nodau llafur ar ganvas heb bwlch, hidlo protocolau dolenni peryglus ac ymgorffori blociau `Code` a botymau copïo.

## Pwyntiau hanfodol y gysylltiad

Mae pasio cynhwysydd a thestun Markdown yn ddigon i ddangos y prif gynnwys; mae blociau cod a'r botwm copïo yn cael eu gosod gan y gydran. Os yw'r galwch eisoes wedi cynhyrchu HTML statig, defnyddiwch `mdHydrate(root)` i ymgymryd â'r blociau cod, gan osgoi ail-ddangos y prif gynnwys.

## Enghraifft o ddefnydd

```js
const [setMd, unmount] = Md(host, '# Pennawd\n\nCynnwys y prif destun')
```

Dangosir y testun cod ar unwaith. Pan gwrdd â bloc cod, llwythir `Code` a `Copy` yna; tra'n aros, dangosir `Load` mewn maint bach yn y gornel dde uchaf. Os methir y llwytho, gellir dal i ddewis y testun â llaw. Creu dewisiadau dangos gyda `mdOptions()` o [markdown](https://webc.site/zh/ui/markdown), a'u pasio fel y pedwerydd paramedr. Galwch `setMd(next_md, next_opt)` i ddiweddaru'r cynnwys, a galwch `unmount()` wrth ddadgosod.

## Llu o ddiagramau llif yn yr un ddogfen

Ysgrifennir pob diagram ar wahân mewn bloc cod `mermaid`. Mae'r diagram cyntaf yn sbarduno lawrlwythiad y rhenddyr, ac mae'r diagramau eraill yn rhannu'r un llwythiad. Yn ystod yr aros, dangosir [Load](../Load/) yn lle pob diagram. Ni fydd erthygl heb ddiagram llif yn lawrlwytho'r rhenddyr.

Er enghraifft, gall y ddau ddiagram isod ddefnyddio'r un rhifau nod heb effeithio ar ei gilydd.

```mermaid
flowchart LR
  A[Editio erthygl] ==>|Cadw| B[Cynhyrchu tudalen]
```

```mermaid
graph LR
  A[Agor tudalen] ==>|Llwytho wrth ofyn| B[Dangos diagram llif]
```

Os methu llwytho'r modiwl, os nad yw math y diagram yn cael ei gefnogi, neu os nad oes nodau yn y diagram, cadwch y cod ffynhonnell cyfatebol. Ar ôl diweddaru'r corff neu ddadgosod y cydran, ni fydd tasgau llwytho hen yn ysgrifennu dros y cynnwys newydd.

## Paramedrau ac allbynnau

- Mae'r allforio rhagosol `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` yn gosod cynhwysydd y ddogfen ac yn dychwelyd `[setMd, unmount]`. Mae `setMd(next_md, next_opt)` yn disodli'r prif gynnwys a'r dewisiadau.
- Gall `codeMount(host, code, lang)` addasu blociau cod. Mae `host` yn nod lleoliad y bloc cod, mae `code` yn testun y cod, a mae `lang` yn dynodwr iaith y ffrâm. Defnyddir ail elfen y gwerth dychwelyd fel ffwythiant dadgosod. Pan fydd y callback hwn yn cael ei basio, mae'n cymryd dros bob bloc cod, gan gynnwys diagramau llif.
- Mae `opt` yn derbyn dewisiadau dangos [markdown](https://webc.site/zh/ui/markdown), gan gynnwys `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` a `font_url`.
- Mae'r galwad ôl-ymadfer `onTitle(title)` yn ddewisol; yn ystod y dangos cyntaf a phob disodiad o'r prif gynnwys, mae'n derbyn yn ungyrchol y teitl lefel un o'r llinell gyntaf. Os nad oes teitl, derbynnir llinell wag. Gellir ei ddefnyddio'n uniongyrchol i ddiweddaru teitl y ffenestr bop.
- Os yw darllen y teitl a'r metaddata yn ddigon, mewnforiwch `mdBrief` o `@webc.site/ui/markdown.js` i osgoi llwytho arddulliau'r gydran.
- Mae'r allforio enwedig `mdSplit(md_text = '')` yn echdynnu'r teitl `# ` cyntaf fel crynodeb, ac yn dychwelyd `[brief, body, meta]`.
- Mae'r allforio enwedig `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` yn dangos y cynnwys yn uniongyrchol i'r nodwedd a bennir ac yn dychwelyd ffwythiant glanhau.
- Allforiad enwedig `mdHydrate(root)`: llwythir y rhenddyr a'r botwm copïo'n arwahanol ar gyfer diagramau llif a blociau cod cyffredin ar dudalennau statig. Bydd y ffwythiant dadgosod a ddychwelir yn adfer y nodau gwreiddiol.

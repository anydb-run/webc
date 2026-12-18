# Skeleta sêwirana belgeyê û rûpelê ya bi awayê bersûndar

Sîstema grîda bersûndar a bi tenê şêwe, tokenên sêwiranê yên `Lg` ji nû ve bikar tîne da ku çarçova derve ya rastkirina bi firehiya herî zêde ya `.PageW`, rêzkirina belgeya sê-stûnî (`.DocGrid`) û nîşandina du-stûnî (`.Col2`) peyda bike.

## Mînakên bikaranînê

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Şîroveya polên şêweyê

- `.PageW`：`--w-max` (bixweber `1360px`) û `--pad-x` ji nû ve bi kar bîne, bi `.Nav` re ji aliyê çep û rast ve bi awayekî pikselî hevrêz bimîne (ji bo naverokên wekî stûna kêlekê êdî pêdivî bi telafiya marginê ya neyînî tune ye)
- `.DocGrid`: Sê stûn bi tevahî `.PageW` dagirin (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); li ekrana teng, `.Toc` ya aliyê rast bi awayekî xweber tê pakkirin û dibe yek stûn
- ``.DocGrid.NoSide``: Rêzkirina du-stûnî dema navbanga aliyê çepê tune be
- `.DocGrid.NoToc`: Dema ku fihrista aliyê rastê tune be, stûna rastber vala dike û dihêle ku herêma naveroka sereke firehiya mayî bi kar bîne (bi `.WideSide` û `.NoSide` ve hevbendî heye)
- `.DocGrid.WideSide`: Stûna aliyê çep firehtir dike (`--w-side-wide`, ji bo fihrista kartên xeta demê guncaw e); li jêr `860px` dibe yek stûn
- ``.Col2``: Konteynera du-stûnî ya wekhev-gur (bi stûnên zarokê `.Col` re tê bikaranîn); jêr `900px` dibe yek-stûn

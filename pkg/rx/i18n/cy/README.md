# @webc.site/rx

Llyfrgell ysgafn o brymau ymatebol ar gyfer cydrannau swyddogaethol, sy'n seiliedig ar ddychwelyd array yn hytrach na sefydliadau dosbarth.

Darper cynhwysydd cyflwr newidiol `val`, gwerth deilliadol aml-fynhonnell `calc` a phlygu effaith ochr `bind` — mae'r set gyfan yn 30 o linellau yn unig heb unrhyw ddibyniaethau allanol.

## Defnyddio

Demo o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Creu gwerth ymatebol [ffwythiant darllen, ffwythiant ysgrifennu, ffwythiant tanysgrifio] a gwerth cyfrifiadol deilliadol
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Diweddaru cyflwr y ffynhonnell, gan sbarduno ailgyfrifo deilliadol a chlyweiriau rhwymo yn awtomatig
countSet(3)

// Clirio rhwymo effeithiau ochr a’r gwrando deilliadol
unBind()
stopCalc()
```

## Rhyngwyneb

### val

`val(init)` yn creu cynhwysydd cyflwr ac yn dychwelyd y trypl `[get, set, sub]`:

- `get()`：darllen gwerth y cyflwr cyfredol
- `set(next)`：trwy `Object.is` i gymharu a dileu dyblygiadau; pan fydd y gwerth yn newid, hysbysir pob tanysgrifiwr a dychwelir y gwerth newydd
- sub(fn): cofnodwch y galwad ôl newid `fn(cur)`, a dychwelwch y ffwythiant dadysgrifennu `() => boolean`

### calc

`calc(dep_li, fn)` yn deillio gwerth ymatebol darllen-unig o fwrdd mynegai dibyniaethau, gan ddychwelyd y trypleth `[get, stop, sub]`:

- `dep_li`：Rhestr o statiau dibyniaeth, mae pob eitem yn ffynhonnell ymatebol yn y fformat `[get, ..., sub]`
- `fn(...values)`：ffwntiwn pur sy'n derbyn gwerthoedd presennol pob ddibyniaeth ac yn cyfrifo canlyniadau deilliadol
- `stop()`：Unwaith i gyd, anghofio tanysgrifio i'r holl ddibyniaethau uwchlaw; gellir ei alw wrth ddad-rannu'r cydran.

### bind

Mae `bind(src, fn)` yn galw `fn(src[0]())` unwaith ar unwaith gyda'r gwerth cyfredol, ac yna'n tanysgrifio i newidiadau dilynol.

Dychwelyd ffwythiant dadysgrifennu, a'i gyfuno'n uniongyrchol â phroses glanhau `unmount()` y gydran.

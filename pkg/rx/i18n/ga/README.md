# @webc.site/rx

Leabharlann éadrom de phrionsabail frídreasacha do chomhpháirteanna feidhméireacha, bunaithe ar fhilltú áirim seachas ar innseachlaí aicse.

Soláthraíonn sé coimeádáil stáite inathraithe `val`, luach dírithe ilfhoinsí `calc` agus ceangal éifeachtae `bind`; níl ach 30 sraith sa phacáiste iomlán agus gan spleáchais sheachtracha.

## Úsáid

Taispeántas ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Cruthaigh luach frídreasach [feidhm léimh, feidhm scríobh, feidhm liostaithe] agus luach ríomhaireachta dhírithe
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Nuashocraigh stáid bhunaidh; meachnaítear ath-ríomh dírithe agus gluaiscín ceangail go huathoibríneach
countSet(3)

// Glan na ceanglaí éifeachtae agus na gluaiseoirí dírithe
unBind()
stopCalc()
```

## Idirlinn

### val

`val(init)` cruthaíonn coimeádáil stáite agus fillteann tríúph `[get, set, sub]`:

- `get()`: léamh luach stáite reatha
- `set(next)`: díobhartaíocht trí chomparáid `Object.is`; nuair a athraíonn an luach, cuireann sé in áirit gach liostaitheoir agus fillteann sé an luach nua
- `sub(fn)`: cláraíonn gluaiscín athrú `fn(cur)`, fillteann feidhm díchumhsaithe `() => boolean`

### calc

`calc(dep_li, fn)` díobhartaíonn luach frídreasach inléamh amháin bunaithe ar achar foinsí spleacsa, fillteann tríúph `[get, stop, sub]`:

- `dep_li`: liosta stáite spleacsa, gach rud ina bhfoirm `[get, ..., sub]` mar fhoinse frídreasach
- `fn(...values)`: feidhm íon a ghlacann luachanna reatha gach spleacais agus a ríomhaíonn toradh dírithe
- `stop()`: díchumhsú aonuaire ó gach spleacas uachtarach; is féidir é a ghlaoch ag an am díchlúdaigh an chomhpháirte

### bind

`bind(src, fn)` ghaonn sé `fn(src[0]())` láithreach leis an luach reatha, ansin liostaíonn sé le hathruithe ina dhiaidh.

Fillteann sé feidhm díchumhsaithe, a chomhchuingíonn go díreach le próiseas glantacháin `unmount()` an chomhpháirte.

# @webc.site/rx

Lesta reaktiva primuma biblioteko por funkciaj komponentoj, bazita sur returo de araroj anstataŭ klas-ekzempleroj.

Provizas ŝanĝeblan stat-kontenejon `val`, plurfontan derivitan valoron `calc` kaj komefektan ligon `bind`; la tuta pakaĵo enhavas nur 30 liniojn kaj estas sen eksteraj dependecoj.

## Uzo

La demonstracio devenas el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js)：

```js
import { bind, calc, val } from '@webc.site/rx'

// Krei reaktivan valoron [leg-funkcio, skrib-funkcio, abon-funkcio] kaj derivitan kalkulitan valoron
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Ĝisdatigi la fontan staton; aŭtomate provoki derivitan rekalkulon kaj ligitajn kolumajn funkciojn
countSet(3)

// Purigi la komefektajn ligojn kaj derivitajn aŭskultantojn
unBind()
stopCalc()
```

## Interfaco

### val

`val(init)` kreas stat-kontenejon kaj retas ternion `[get, set, sub]`：

- `get()`: Legas la aktualan statvaloron
- `set(next)`: Deduplikas per komparo de `Object.is`; ĉe valorŝanĝo sciigas ĉiujn abonantojn kaj revenigas la novan valoron
- `sub(fn)`: Registras ŝanĝokvokon `fn(cur)`; revenigas malabonfunckion `() => boolean`

### calc

`calc(dep_li, fn)` Derivas nurlegeblan reaktivan valoron bazitan sur dependecfonta masivo; revenigas trion `[get, stop, sub]`:

- `dep_li`: Listo de dependecaj statoj, ĉiu elemento estas reakțiva fonto en formo `[get, ..., sub]`
- `fn(...values)`: Pura funkcio, kiu ricevas la aktualan valoron de ĉiu dependeco kaj kalkulatas la derivitan rezulton
- `stop()`: Unukaze malabonas de ĉiuj fontaj dependecoj; eblas voki ĝin dum la dissolvo de la komponaĵo

### bind

`bind(src, fn)` Tuj unufoje vokas `fn(src[0]())` per la aktuala valoro, poste abonas al sekvaj ŝanĝoj.

Revenigas malabonfunckion, rekombinigebla kun la `unmount()` puriga procezo de la komponaĵo.

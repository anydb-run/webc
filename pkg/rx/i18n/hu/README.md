# @webc.site/rx

Funkcionális komponensekhez készült könnyűsúlyú reaktív prímák könyvtára, amely osztálypéldányok helyett tömböket ad vissza.

Mutábilis állapot-tárolót (`val`), többforrású levezetett értéket (`calc`) és mellékhatás-kötést (`bind`) biztosít; a teljes csomag mindössze 30 sor, és nincs külső függősége.

## Használat

A példát a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) adja:

```js
import { bind, calc, val } from '@webc.site/rx'

// Reaktív érték létrehozása [olvasási függvény, írási függvény, előfizetési függvény] hármasként, valamint levezetett számított érték
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Forrás-állapot frissítése; automatikusan újszámítja a levezetett értékeket és meghívja a kötési visszahívásokat
countSet(3)

// Mellékhatás-kötések és levezetett figyelők feloldása
unBind()
stopCalc()
```

## Interfész

### val

A `val(init)` létrehoz egy állapot-tárolót, és hármas ad vissza: `[get, set, sub]`:

- `get()`: az aktuális állapotérték beolvasása
- `set(next)`: az `Object.is` összehasonlítással szűri ki az ismétlődéseket; értékváltozáskor értesíti az összes előfizetőt, és visszatéríti az új értéket
- `sub(fn)`: regisztrál egy változási visszahívást `fn(cur)` néven, és leiratkoztató függvényt ad vissza: `() => boolean`

### calc

A `calc(dep_li, fn)` a függőségi források tömbje alapján csak olvasható reaktív értéket vezet le; hármas ad vissza: `[get, stop, sub]`:

- `dep_li`: függőségi állapotok listája, minden elem `[get, ..., sub]` formátumú reaktív forrás
- `fn(...values)`: tiszta függvény, amely az egyes függőségek aktuális értékeit veszi át, és a levezetett eredményt számolja ki
- `stop()`: egyszerre megszünteti az összes felső szintű függőségről való előfizetést; a komponens lerakodásakor (unmount) hívható

### bind

A `bind(src, fn)` azonnal egyszer meghívja a `fn(src[0]())`-t az aktuális értékkel, majd előfizet a későbbi változásokra.

Leiratkoztató függvényt ad vissza, amely közvetlenül komponálható a komponens `unmount()` takarítási folyamatával.

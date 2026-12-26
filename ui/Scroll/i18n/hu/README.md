# Könnyű virtuális átfedő görgetősáv-konténer

Elrejti az eredeti görgetősávot, és mindkét tengelyen lebegő, húzható csúszkát rajzol.

## Beépítési tudnivalók

Először biztosíts a gazdának görgethető magasságot vagy szélességet, majd csatold az al tartalmat a visszaadott `inner` elemhez. Aszinkronos betöltés, törlés vagy rejtett állapotból láthatóvá válás után hívd meg a `sync()` függvényt a görgetősáv frissítéséhez. Eltávolításkor előbb tisztítsd meg az al tartalmat, majd hívd meg az `unmount()` függvényt.

## Példahasználat

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraméterek és visszatérési értékek

- Külső, rögzített magasságú vagy szélességű gazdacsomópont
- `axis`: a görgetés iránya, `'v'` (függőleges) vagy `'h'` (vízszintes)
- A `cls` a további stílusosztály neve. A lenyíló listákhoz és más változó magasságú függőleges listákhoz használható a `Scroll(container, 'v', 'Fit')`, amely a görgetőkomponens gyökércsomópontján, a `.Scroll.V.Fit` osztályon állítja be a `max-height` értékét. Kis tartalom esetén a magasság a tartalomhoz igazodik, ha pedig meghaladja a felső határt, automatikusan helyet biztosít a görgetősávnak.
- Visszaadja a `[inner, sync, unmount]` értéket: a tartalmi konténer, az újraszámítási függvény és a felszabadítási függvény.
- Ha figyelned kell a görgetést, a pozicionálást vagy a visszaállítást, a név szerint exportált `scrollView(inner)` függvénnyel szerezd be a tényleges görgetési csomópontot.

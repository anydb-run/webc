# Adaptív szöveges betűméret

Az off-screen canvason végzett mérés és a dinamikus programozással alapozott sor tördelés segítségével nulla DOM-reflow mellett automatikusan kiszámítható a konténer szélességéhez leginkább illő, kiegyensúlyozott betűméret.

## Beépítés – fő tudnivalók

Alapértelmezett export: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Visszatérési értéke: `[sync, stop]`. Ha `prop`-ot adunk meg, a megadott CSS változóba ír (pl. `'--hero-size'`), elhagyás esetén közvetlenül a `fontSize` tulajdonságot módosítja.

A komponens mountoláskor azonnal egyszer kiszámít, és a `dom/resize.js` `watchLayout` függvényét újrahasználva egyszerre figyeli a `ResizeObserver`-t, a `document.fonts.ready`-t és a `loadingdone`-t; szöveg- vagy nyelvváltozás után a `sync()` hívásával frissít. Ha a tartalom üres vagy a konténer szélessége `0`, kihagyja a frissítést. A `stop()` hívása leválasztja a figyelést, és törli a beírt inline stílusokat vagy változókat.

A tiszta algoritmikus belépési pont, a `ui/textFit/fit.js`, nem függ a DOM-tól, külön importálható, és tesztek vagy build során újrahasznosítható.

## Használati példa

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Kézi indítás szövegváltozás után
sync()
// Távolítás (unmount) utáni takarítás
stop()
```

## Paraméterek és visszatérési értékek

- `el`: a betűméretét adaptálni kívánó szövegelem
- `min_size = 16`: a minimális betűméret (px)
- `max_size = 26`: a maximális betűméret (px)
- `prop = ''`: a célszerepű CSS változó neve; üres esetén az `el.style.fontSize`-t írja
- `max_lines = 4`: a megengedett maximális sorszámszám
- Visszatérési érték `[sync, stop]`: kézi újszámolási függvény és idempotens takarítási függvény

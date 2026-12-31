# Gyűrűs visszaszámlálás

A fekete ív az idő múlásával rövidül, középpontjában pedig a hátralévő másodpercek száma jelenik meg. Elhelyezhető a gomb szövege mellett, de önállóan is használható.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` visszaadja az indító és az eltávolító függvényt. Indításkor azonnal meghívja a visszahívó függvényt, majd másodpercenként frissít; a végén `0` értékkel meghívja a visszahívó függvényt, és elrejti a gyűrűt.
- `init(seconds, end?)` a teljes másodpercek számát és egy opcionális, millimásodpercben megadott végső időbélyeget fogad el. Ha a végső időbélyeg elmarad, a visszaszámlálás az aktuális időponttól kezdődik. Egy már futó visszaszámlálás folytatásához adjuk meg az eredeti másodpercek számát és a végső időbélyeget; az ív ekkor megőrzi aktuális előrehaladását.
- Az `init` ismételt meghívása felülírja az előző visszaszámlálást. Az `init(0)` azonnal befejezi a visszaszámlálást, míg az `unmount()` törli az időzítőt, és eltávolítja a gyűrűt.

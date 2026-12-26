# Ugrás előre és vissza ugyanabban a konténerben

Oldalváltáskor előbb töröljük az előző oldal csomópontjait és figyelőit. Visszatéréskor a megadott függvénnyel újraképezzük az oldalt, és nem tároljuk el a jelszavakat, ellenőrző kódokat és más űrlapadatokat.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Részletek' : 'Lista', 'Vissza a listához')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Részletek megtekintése')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` új oldalt helyez el, és `[header, un_li]` értéket ad vissza. Az aktuális oldal törlési függvényét hozzáadjuk az `un_li` listához.
- Cím esetén egyszer hívjuk meg a `header()` függvényt. A szöveg frissítéséhez használjuk az `init(title, backLabel)` függvényt, vagy helyezzük el a fülsort a `head` részben. A `setBack(fn)` függvénnyel módosítható a visszalépés művelete; `undefined` érték átadásával elrejthető a visszalépés gomb.
- `nav.back()` ugyanazt teszi, mint a visszalépés gomb megnyomása. A konténer elhagyásakor hívjuk meg a `nav.unmount()` függvényt.

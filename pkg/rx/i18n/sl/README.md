# @webc.site/rx

Lahek knjižnica reaktivnih primitivov za funkcijske komponente, ki temelji na vračanju polj namesto na primerkih razredov.

Zagotavlja spremenljive vsebnike stanja `val`, izpeljane vrednosti iz več virov `calc` in vezanje stranskih učinkov `bind`; celotna knjižnica obsega le 30 vrstic in nima zunanjih odvisnosti.

## Uporaba

Primer je vzet iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Ustvarite reaktivno vrednost [funkcija branja, funkcija zapisovanja, funkcija naročnine] in izpeljano izračunano vrednost
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Posodobitev izvornega stanja samodejno sproži ponovni izračun izpeljanih vrednosti in klice vezanih funkcij
countSet(3)

// Počistite vezanje stranskih učinkov in poslušalce izpeljanih vrednosti
unBind()
stopCalc()
```

## Vmesniki

### val

`val(init)` ustvari vsebnik stanja in vrne trojico `[get, set, sub]`:

- `get()`: prebere trenutno vrednost stanja
- `set(next)`: primerja vrednosti z `Object.is` in izpusti podvajanja; ob spremembi vrednosti obvesti vse naročnike ter vrne novo vrednost
- `sub(fn)`: registrira funkcijo `fn(cur)` za klic ob spremembi in vrne funkcijo preklica naročnine `() => boolean`

### calc

`calc(dep_li, fn)` izpelje reaktivno vrednost samo za branje na podlagi polja odvisnih virov ter vrne trojico `[get, stop, sub]`:

- `dep_li`: seznam odvisnih stanj, pri čemer ima vsak element obliko `[get, ..., sub]` reaktivnega vira
- `fn(...values)`: čista funkcija, ki sprejme trenutne vrednosti vseh odvisnosti in izračuna izpeljani rezultat
- `stop()`: enkrat prekine naročnino na vse nadrejene odvisnosti; jo je mogoče klicati ob odstranitvi komponente

### bind

`bind(src, fn)` nemudoma enkrat pokliče `fn(src[0]())` s trenutno vrednostjo, nato pa se naroči na nadaljnje spremembe.

Vrne funkcijo preklica naročnine, ki jo je mogoče neposredno vključiti v postopek čiščenja komponente `unmount()`.

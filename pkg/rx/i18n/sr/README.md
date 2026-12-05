# @webc.site/rx

Lagana biblioteka reaktivnih primitiva za funkcionalne komponente, zasnovana na vraćanju nizova umesto instanci klase.

Pruža kontejner promenljivog stanja `val`, izvedene vrednosti višestrukih izvora `calc` i vezivanje neželjenih efekata `bind`; cela paketa ima samo 30 linija i nema spoljnih zavisnosti.

## Korisćenje

Demonstracija iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Kreira reaktivnu vrednost [funkcija za čitanje, funkcija za upis, funkcija za pretplatu] i izvedenu izračunatu vrednost
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Ažurira izvorno stanje, automatski pokreće ponovno računanje izvedenih vrednosti i callbackove vezivanja
countSet(3)

// Čisti vezanje neželjenih efekata i praćenje izvedenih
unBind()
stopCalc()
```

## Interfejs

### val

`val(init)` kreira kontejner stanja i vraća trojku `[get, set, sub]`:

- `get()`: čita trenutnu vrednost stanja
- `set(next)`: upoređuje putem `Object.is` radi uklanjanja duplikata; pri promeni vrednosti obaveštava sve pretplatnike i vraća novu vrednost
- `sub(fn)`: registruje callback za promene `fn(cur)`, vraća funkciju za otkaživanje pretplate `() => boolean`

### calc

`calc(dep_li, fn)` izvodi reaktivnu vrednost samo za čitanje na osnovu niza izvora zavisnosti, vraća trojku `[get, stop, sub]`:

- `dep_li`: lista stanja zavisnosti, svaka stavka je reaktivni izvor u formatu `[get, ..., sub]`
- `fn(...values)`: čista funkcija koja prima trenutne vrednosti svake zavisnosti i računa izvedeni rezultat
- `stop()`: jednokratno otkaže pretplatu na sve nadređene zavisnosti, može se pozvati pri odjavljivanju komponente

### bind

`bind(src, fn)` odmah pozove `fn(src[0]())` jednom sa trenutnom vrednošću, nakon čega se pretplaćuje na dalja izmene.

Vraća funkciju za otkaživanje pretplate, koja se direkno slaže sa `unmount()` procesom čišćenja komponente.

# @webc.site/rx

Lagana reaktivna biblioteka primitiva za funkcionalne komponente, zasnovana na vraćanju nizova umjesto instanci klasa.

Pruža kontejner za promjenjivo stanje `val`, izvedene vrijednosti iz više izvora `calc` i vezanje sporednih efekata `bind`; cijeli paket ima samo 30 redaka i nema vanjskih zavisnosti.

## Korištenje

Primjer dolazi iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Kreirajte reaktivnu vrijednost [funkcija čitanja, funkcija zapisivanja, funkcija pretplate] i izvedene izračunate vrijednosti
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// ažurira stanje izvora, automatski pokreće preračunavanje izvedenih vrijednosti i povratne pozive veza
countSet(3)

// Čišćenje veza nuspojava i izvedenih slušatelja
unBind()
stopCalc()
```

## Interfejs

### val

`val(init)` stvara spremnik stanja i vraća trojku `[get, set, sub]`:

- `get()`: čitanje trenutne vrijednosti stanja
- `set(next)`：putanjem pomoću `Object.is` uklanja duplikate; kada se vrijednost promijeni, obavijesti sve pretplatnike i vraća novu vrijednost
- `sub(fn)`：registrira povratnu funkciju za promjene `fn(cur)` i vraća funkciju za odjavu `() => boolean`

### calc

`calc(dep_li, fn)` izračunava samo za čitanje reaktivnu vrijednost na temelju polja izvora ovisnosti i vraća trojku `[get, stop, sub]`:

- `dep_li`：Popis stanja ovisnosti, svaki element je reaktivni izvor u formatu `[get, ..., sub]`
- `fn(...values)`: čista funkcija koja prima trenutne vrijednosti svih ovisnosti i izračunava izvedene rezultate
- `stop()`：odjednom prekida pretplate na sve nadređene ovisnosti, može se pozvati pri uklanjanju komponente

### bind

Odmah jednom poziva `fn(src[0]())` s trenutačnom vrijednošću, a zatim se pretplaćuje na naknadne promjene.

Vraća funkciju za prekid pretplate, koju je moguće izravno povezati s postupkom čišćenja `unmount()` komponente.

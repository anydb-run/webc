# @webc.site/rx

Bibliotecă reactivă, ușoară, concepută pentru componente funcționale, care returnează valori sub formă de tablouri în loc de instanțe de clase.

Oferă un container de stare mutabilă `val`, valori derivate din surse multiple `calc` și legarea efectelor secundare `bind`; întregul pachet are doar 30 de linii și nu are dependențe externe.

## Utilizare

Demonstrația provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Creează valori reactive [funcție de citire, funcție de scriere, funcție de abonare] și valori derivate prin calcul
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Actualizează starea sursei, declanșând automat recalcularea derivată și callback-urile de legare
countSet(3)

// Curățarea legăturilor cu efecte secundare și a ascultătorilor derivați
unBind()
stopCalc()
```

## Interfață

### val

`val(init)` creează un container de stare și returnează un tuplu `[get, set, sub]`:

- `get()`: citește valoarea stării curente
- `set(next)`：folosește `Object.is` pentru a compara și a elimina duplicatele; când valoarea se schimbă, notifică toți abonații și returnează noua valoare
- `sub(fn)` înregistrează un callback de modificare `fn(cur)` și returnează o funcție de anulare a abonării `() => boolean`

### calc

Derivează o valoare reactivă doar-citire pe baza unui tablou de surse de dependență și returnează un tuplu de trei elemente `[get, stop, sub]`：

- `dep_li`: Listă de stări ale dependențelor, fiecare element fiind o sursă reactivă în formatul `[get, ..., sub]`
- `fn(...values)`：o funcție pură care primește valorile curente ale dependențelor și calculează rezultatele derivate
- `stop()`：Anulează dintr-o singură mișcare abonarea la toate dependențele din amonte; poate fi apelat la descărcarea componentei

### bind

Apelă imediat o dată `fn(src[0]())` cu valoarea curentă, apoi se abonează la modificările ulterioare.

Returnează funcția de anulare a abonamentului, care poate fi combinată direct cu procesul de curățare `unmount()` al componentei.

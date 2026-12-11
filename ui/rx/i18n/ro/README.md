# Container minimalist de valori reactive și abonamente derivate

Container de semnale reactive, pur funcțional și cu zero dependențe, care oferă un container de stare, calcule derivate și legarea efectelor secundare.

## Exemple de utilizare

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfețe exportate

- `hook(replay = false)`：Creează un magistrală de abonare modulară bazată pe `Set` `[on, emit]`；când `replay` este activat, abonații ulteriori vor primi imediat parametrii declanșați ultima dată
- `val(init)`: creează o valoare reactivă și returnează `[get, set, sub]`; dacă valoarea nu se schimbă, notificările sunt omise automat prin `Object.is`
- `calc(dep_li, fn)`: derivează o valoare de calcul pe baza unei liste de semnale dependente și returnează `[get, unmount, sub]`
- `bind(src, fn)`: execută imediat o dată funcția de callback și se abonează la modificări; returnează funcția de anulare a abonamentului

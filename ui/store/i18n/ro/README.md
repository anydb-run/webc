# Citire și scriere locală a perechilor cheie-valoare

Încapsulare sigură a operațiilor de citire și scriere a șirurilor de caractere din `localStorage` al browserului, compatibilă cu SSR sau cu medii fără permisiuni de stocare.

## Exemplu de utilizare

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfețe exportate

- `storeRead(key)`: Citește valoarea șir de caractere asociată cheii; returnează un șir gol în medii fără stocare sau când valoarea este nulă
- `storeWrite(key, val)`: Scrie valoarea șir de caractere pentru cheie; omite silențios operația dacă `key` este gol sau mediul nu este compatibil

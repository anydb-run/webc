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

- `hook(replay = false)` returnează `[on, emit]`. Când același callback este abonat în mod repetat, este înregistrat o singură dată. După activarea `replay`, noii abonați primesc imediat parametrii celei mai recente declanșări
- `val(init)`: creează o valoare reactivă și returnează `[get, set, sub]`; dacă valoarea nu se schimbă, notificările sunt omise automat prin `Object.is`
- `calc(dep_li, fn)`: derivează o valoare de calcul pe baza unei liste de semnale dependente și returnează `[get, unmount, sub]`
- `bind(src, fn)`: execută imediat o dată funcția de callback și se abonează la modificări; returnează funcția de anulare a abonamentului

## Înregistrarea și anulare înregistrarea callback-urilor opționale

`setter(apply)` creează o funcție de înregistrare pentru o opțiune sau pentru un set de callback-uri înlocuite împreună, de exemplu `let onError` și `const setOnError = setter((fn) => (onError = fn))`. Apelarea `setOnError(fn)` returnează funcția de anulare a înregistrării curente. Când aceeași funcție este setată din nou, vechea funcție de anulare nu șterge noua înregistrare. `setOnError(null)` golește callback-ul. La înregistrarea cu mai mulți parametri, `apply` primește toți parametrii în ordinea originală, iar la anulare, întregul set este golit.

## Opțiuni pentru apeluri unice

`optionsNew(define, defaults)` creează opțiuni independente pentru fiecare apel. `define(update)` returnează un set de metode de setare cu nume, iar `update` actualizează instanța curentă și o returnează. Utilizarea este prezentată în [Randare Markdown](https://webc.site/zh/ui/markdown).

## Difuzare între taburi

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utilizează `BroadcastChannel` nativ al browserului. `post(data)` trimite mesaje către alte instanțe de pe canalul cu același nume și aceeași sursă. Instanța curentă nu primește mesajele trimise de ea însăși. `on(fn)` returnează funcția de dezabonare, iar `close()` închide canalul.

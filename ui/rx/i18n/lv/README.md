# Minimālistisks responsīvu vērtību konteiners un atvasināta abonēšana

Atkarību neizmantojot, tīri funkcionāls responsīvu signālu konteiners, kas nodrošina stāvokļa konteinerus, atvasinātus aprēķinus un blakusefektu piesaisti.

## Lietošanas piemēri

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportējamā saskarne

- `hook(replay = false)` atgriež `[on, emit]`. Ja vienu un to pašu atgriezenisko saiti piesaksta vairākas reizes, tā tiek reģistrēta tikai vienreiz. Kad `replay` ir ieslēgts, jaunajiem abonentiem nekavējoties tiek piegādāti pēdējās izsaukšanas parametri
- `val(init)`: izveido responsīvu vērtību un atgriež `[get, set, sub]`; ja vērtība nemainās, paziņojums tiek automātiski izlaists, izmantojot `Object.is`
- `calc(dep_li, fn)`: atvasina aprēķināto vērtību no atkarīgo signālu saraksta, atgriež `[get, unmount, sub]`
- `bind(src, fn)`: nekavējoties vienu reizi izpilda atgriezenisko saiti un abonē izmaiņas, atgriežot abonēšanas pārtraukšanas funkciju

## Opcionālo atgriezenisko saišu reģistrēšana un atcelšana

`setter(apply)` izveido reģistrēšanas funkciju vienai opcijai vai atgriezenisko saišu grupai, kuras tiek aizstātas kopā, piemēram, `let onError` un `const setOnError = setter((fn) => (onError = fn))`. Izsaucot `setOnError(fn)`, atgriež šīs reģistrācijas atcelšanas funkciju. Ja viena un tā pati funkcija tiek iestatīta vairākas reizes, vecā atcelšanas funkcija neatceļ jaunāko reģistrāciju. `setOnError(null)` iztīra atgriezenisko saiti. Reģistrējot vairākus parametrus, `apply` tos saņem sākotnējā secībā, un atcelšanas laikā tiek iztīrīta visa grupa.

## Vienreizējas izsaukuma opcijas

`optionsNew(define, defaults)` katram izsaukumam izveido neatkarīgas opcijas. `define(update)` atgriež nosauktu iestatīšanas metožu kopu, un `update` atjauno pašreizējo instanci un atgriež to. Izmantošanas piemērus skatiet sadaļās [Markdown renderēšana](https://webc.site/zh/ui/markdown).

## Paziņojumu pārraide starp cilnēm

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` izmanto pārlūkprogrammas iebūvēto `BroadcastChannel`. `post(data)` nosūta ziņojumu citām tās pašas izcelsmes un nosaukuma kanāla instancēm. Šī instance neuzņem pašas nosūtītos ziņojumus. `on(fn)` atgriež atvienošanas funkciju, un `close()` aizver kanālu.

# Minimalistinis reaktyvus vertės konteineris su išvestinėmis prenumeratomis

Nulinių priklausomybių grynosios funkcijos reaktyvus signalų konteineris, teikiantis būsenos konteinerį, išvestinius skaičiavimus ir šalutinių poveikių susiejimą.

## Naudojimo pavyzdys

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportuojamos sąsajos

- `hook(replay = false)` grąžina `[on, emit]`. Tas pats grįžtamasis skambutis, pakartotinai užsiregistravus, užregistruojamas tik vieną kartą. Įjungus `replay`, nauji prenumeruotojai iškart gauna paskutinio suaktyvinimo parametrus
- `val(init)`: sukuria reaktyviąją vertę ir grąžina `[get, set, sub]`; kai vertė nekinta, pranešimai automatiškai praleidžiami per `Object.is`
- `calc(dep_li, fn)`: pagal priklausomybių signalų sąrašą apskaičiuoja išvestinę vertę ir grąžina `[get, unmount, sub]`
- `bind(src, fn)`: nedelsdamas vieną kartą vykdo skambučio funkciją ir prenumeruoja pokyčius, grąžindamas prenumeratos nutraukimo funkciją

## Pasirenkamų grįžtamųjų skambučių registravimas ir panaikinimas

`setter(apply)` sukuria registravimo funkciją vienai parinkčiai arba grupei kartu keičiamų grįžtamųjų skambučių, pavyzdžiui, `let onError` ir `const setOnError = setter((fn) => (onError = fn))`. Iškviestas `setOnError(fn)` grąžina šio registravimo panaikinimo funkciją. Pakartotinai nustatant tą pačią funkciją, senoji panaikinimo funkcija nepanaikina naujojo registravimo. `setOnError(null)` išvalo grįžtamąjį skambutį. Registruojant kelis parametrus, `apply` juos priima pagal pradinę tvarką, o panaikinant išvaloma visa grupė.

## Vienkartinio iškvietimo parinktys

`optionsNew(define, defaults)` sukuria atskirus parametrus kiekvienam iškvietimui. `define(update)` grąžina vardinų nustatymų metodų rinkinį, o `update` atnaujina dabartinę instanciją ir ją grąžina. Naudojimo pavyzdį žr. [„Markdown“ atvaizdavimas](https://webc.site/zh/ui/markdown).

## Transliavimas tarp skirtukų

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` naudoja natyviąją naršyklės `BroadcastChannel` funkciją. `post(data)` siunčia pranešimą kitoms to paties kilmės ir to paties pavadinimo kanalo instancijoms. Ši instancija nepriima savo išsiųstų pranešimų. `on(fn)` grąžina atjungimo funkciją, o `close()` uždaro kanalą.

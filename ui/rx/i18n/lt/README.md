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

- `hook(replay = false)`：sukuria moduliuotą prenumeratos magistralę, pagrįstą `Set` `[on, emit]`; įjungus `replay`, vėliau prisijungę abonentai iškart gauna paskutinio sužadinimo parametrus
- `val(init)`: sukuria reaktyviąją vertę ir grąžina `[get, set, sub]`; kai vertė nekinta, pranešimai automatiškai praleidžiami per `Object.is`
- `calc(dep_li, fn)`: pagal priklausomybių signalų sąrašą apskaičiuoja išvestinę vertę ir grąžina `[get, unmount, sub]`
- `bind(src, fn)`: nedelsdamas vieną kartą vykdo skambučio funkciją ir prenumeruoja pokyčius, grąžindamas prenumeratos nutraukimo funkciją

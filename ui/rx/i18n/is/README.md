# Einfalt viðbragðsvætt gildisgeymir og afleidd áskrift

Hreinfallur viðbragðsvætt merki án háðlegra, með ástandsgeyma, afleiddum útreikningum og bindingu við aukáhrif.

## Notkunardæmi

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Útflutt viðmót

- `hook(replay = false)`：Býr til móðulbundið áskriftarskort á grundvelli `Set` með `[on, emit]`; þegar `replay` er virkjað fá síðari áskrifendur samstundis síðustu stillingar sem virkjuðu viðburðinn
- `val(init)`：Setur upp viðbragðsvætt gildi og skilar `[get, set, sub]`; ef gildið breytist ekki er tilkynning sjálfkrafa sleppt með `Object.is`
- `calc(dep_li, fn)`：Útiréknar afleitt gildi út frá list yfir háð merki og skilar `[get, unmount, sub]`
- `bind(src, fn)`：Keyrir afturkall einu sinni samstundis og skráir sig fyrir breytingum; skilar falli til að hætta áskriftinni

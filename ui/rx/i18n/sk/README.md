# Minimalistický reaktívny kontajner hodnôt a odvodené odbery

Reaktívny kontajner signálov bez závislostí, založený na čistých funkciách, ktorý poskytuje kontajnery stavu, odvodené výpočty a väzbu vedľajších efektov.

## Príklad použitia

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exportované rozhrania

- `hook(replay = false)`：Vytvorí modulárnu odberateľskú zbernicu založenú na `Set` s metódami `[on, emit]`; po zapnutí `replay` dostanú noví odberatelia okamžite najnovšie spustené parametre
- `val(init)`: Vytvorí reaktívnu hodnotu a vráti `[get, set, sub]`; ak sa hodnota nezmení, upozornenie sa automaticky preskočí pomocou `Object.is`
- `calc(dep_li, fn)`: Odvodí výpočtovú hodnotu na základe zoznamu závislých signálov a vráti `[get, unmount, sub]`
- `bind(src, fn)`: Okamžite raz vyvolá spätné volanie a odoberá zmeny; vráti funkciu na zrušenie odberu

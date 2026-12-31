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

- `hook(replay = false)` vracia `[on, emit]`. Pri opakovanom odoberaní toho istého spätného volania sa zaregistruje iba raz. Po zapnutí `replay` noví odberatelia okamžite dostanú parametre posledného spustenia
- `val(init)`: Vytvorí reaktívnu hodnotu a vráti `[get, set, sub]`; ak sa hodnota nezmení, upozornenie sa automaticky preskočí pomocou `Object.is`
- `calc(dep_li, fn)`: Odvodí výpočtovú hodnotu na základe zoznamu závislých signálov a vráti `[get, unmount, sub]`
- `bind(src, fn)`: Okamžite raz vyvolá spätné volanie a odoberá zmeny; vráti funkciu na zrušenie odberu

## Registrácia a odhlásenie voliteľných spätných volaní

`setter(apply)` vytvára registračnú funkciu pre jednu možnosť alebo skupinu spätných volaní, ktoré sa nahradia naraz, napríklad `let onError` a `const setOnError = setter((fn) => (onError = fn))`. Volanie `setOnError(fn)` vracia funkciu na odhlásenie tejto registrácie. Pri opakovanom nastavení tej istej funkcie sa stará funkcia na odhlásenie nevymaže a nová registrácia sa zachová. `setOnError(null)` vymaže spätné volanie. Pri registrácii s viacerými parametrami `apply` prijíma všetky parametre v pôvodnom poradí a pri odhlásení sa vymaže celá skupina.

## Možnosti pre jednorazové volanie

`optionsNew(define, defaults)` vytvorí nezávislé možnosti pre každé volanie. `define(update)` vráti skupinu pomenovaných metód nastavenia, `update` aktualizuje aktuálnu inštanciu a vráti ju. Použitie pozri na stránke [Vykresľovanie Markdown](https://webc.site/zh/ui/markdown).

## Vysielanie medzi kartami prehliadača

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` používa natívny `BroadcastChannel` prehliadača. `post(data)` odosiela správu ostatným inštanciám v rovnakom kanáli s rovnakým menom a rovnakým pôvodom. Táto inštancia neprijíma správy, ktoré sama odoslala. `on(fn)` vracia funkciu na odpojenie a `close()` zatvára kanál.

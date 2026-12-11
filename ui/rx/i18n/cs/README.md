# Minimalistický reaktivní kontejner hodnot a odvozených odběrů

Reaktivní kontejner signálů založený čistě na funkcích bez závislostí, který nabízí kontejner stavu, odvozené výpočty a vazbu vedlejších efektů.

## Příklady použití

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exportovaná rozhraní

- `hook(replay = false)`：Vytvoří modulární odběratelskou sběrnici založenou na `Set` s metodami `[on, emit]`; při zapnutém `replay` obdrží noví odběratelé okamžitě parametry z posledního spuštění.
- `val(init)`: Vytvoří reaktivní hodnotu a vrátí `[get, set, sub]`; pokud se hodnota nezmění, oznámení se pomocí `Object.is` automaticky přeskočí
- `calc(dep_li, fn)`: Odvodí výpočtovou hodnotu na základě seznamu závislých signálů a vrátí `[get, unmount, sub]`
- `bind(src, fn)`: Okamžitě jednou spustí zpětné volání a odebírá změny, vrátí funkci pro zrušení odběru

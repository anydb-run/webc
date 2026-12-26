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

- `hook(replay = false)` vrací `[on, emit]`. Opakované přihlášení téže zpětné vazby se zaregistruje pouze jednou. Po zapnutí `replay` noví odběratelé okamžitě obdrží parametry z posledního spuštění.
- `val(init)`: Vytvoří reaktivní hodnotu a vrátí `[get, set, sub]`; pokud se hodnota nezmění, oznámení se pomocí `Object.is` automaticky přeskočí
- `calc(dep_li, fn)`: Odvodí výpočtovou hodnotu na základě seznamu závislých signálů a vrátí `[get, unmount, sub]`
- `bind(src, fn)`: Okamžitě jednou spustí zpětné volání a odebírá změny, vrátí funkci pro zrušení odběru

## Registrace a odhlášení volitelných zpětných vazeb

`setter(apply)` vytváří registrační funkci pro jednu možnost nebo sadu vzájemně nahrazovaných zpětných vazeb, např. `let onError` a `const setOnError = setter((fn) => (onError = fn))`. Volání `setOnError(fn)` vrací odhlašovací funkci pro tuto registraci. Při opakovaném nastavení téže funkce stará odhlašovací funkce novou registraci neodstraní. `setOnError(null)` zpětnou vazbu vymaže. Při registraci s více parametry přijme `apply` všechny parametry v původním pořadí a při odhlášení se vymaže celá sada.

## Možnosti pro jednorázové volání

`optionsNew(define, defaults)` vytváří pro každé volání samostatné možnosti. `define(update)` vrací sadu pojmenovaných metod pro nastavení, `update` aktualizuje aktuální instanci a vrací ji. Použití viz [Vykreslování Markdown](https://webc.site/zh/ui/markdown).

## Vysílání mezi kartami

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` využívá nativní `BroadcastChannel` prohlížeče. `post(data)` odesílá zprávu ostatním instancím se stejným původem a názvem kanálu. Tato instance nezpracovává zprávy, které sama odeslala. `on(fn)` vrací funkci pro odpojení, `close()` kanál zavře.

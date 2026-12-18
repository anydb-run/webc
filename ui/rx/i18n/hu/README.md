# Minimális reaktív értéktároló és származtatott feliratkozások

Nullafüggőségű, tisztán funkcionális reaktív jeltároló, amely állapottárolót, származtatott számításokat és mellékhatás-kötést biztosít.

## Használati példa

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exportált interfészek

- `hook(replay = false)`：Létrehoz egy `Set` alapú, moduláris előfizetési buszt `[on, emit]`; ha a `replay` be van kapcsolva, az ezt követő előfizetők azonnal megkapják az utolsó kiváltás paramétereit
- `val(init)`: reaktív értéket hoz létre, és `[get, set, sub]`-t ad vissza; változatlan érték esetén az `Object.is` segítségével automatikusan kihagyja az értesítést.
- `calc(dep_li, fn)`: a függőségi jellista alapján származtatott értéket számít ki, és `[get, unmount, sub]`-t ad vissza.
- `bind(src, fn)`: azonnal végrehajtja egyszer a visszahívást, és feliratkozik a változásokra; visszaadja a leiratkozó függvényt.

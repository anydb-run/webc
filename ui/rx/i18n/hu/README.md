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

- `hook(replay = false)` a `[on, emit]` párost adja vissza. Ugyanaz a visszahívás ismételt előfizetéskor csak egyszer kerül regisztrálásra. A `replay` bekapcsolása után az új előfizetők azonnal megkapják a legutóbbi kiváltás paramétereit
- `val(init)`: reaktív értéket hoz létre, és `[get, set, sub]`-t ad vissza; változatlan érték esetén az `Object.is` segítségével automatikusan kihagyja az értesítést.
- `calc(dep_li, fn)`: a függőségi jellista alapján származtatott értéket számít ki, és `[get, unmount, sub]`-t ad vissza.
- `bind(src, fn)`: azonnal végrehajtja egyszer a visszahívást, és feliratkozik a változásokra; visszaadja a leiratkozó függvényt.

## Opcionális visszahívások regisztrálása és törlése

A `setter(apply)` egy vagy több, együtt cserélendő visszahíváshoz regisztrációs függvényt hoz létre. Például: `let onError` és `const setOnError = setter((fn) => (onError = fn))`. A `setOnError(fn)` hívás visszaadja az aktuális regisztráció törlési függvényét. Ugyanazon függvény ismételt beállításakor a régi törlési függvény sem távolítja el az új regisztrációt. A `setOnError(null)` törli a visszahívást. Többparaméteres regisztráció esetén az `apply` az eredeti sorrendben veszi át az összes paramétert, törléskor pedig az egész csoport eltávolításra kerül.

## Egyszeri hívásokhoz használható opciók

`optionsNew(define, defaults)` minden meghíváskor külön opciókat hoz létre. A `define(update)` egy névvel ellátott beállítási módszerek csoportját adja vissza, az `update` pedig frissíti a jelenlegi példányt, majd azt visszaadja. Használata: [Markdown-kijelentés](https://webc.site/zh/ui/markdown).

## Lapokon átívelő hírközlés

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

A `bc(name)` a böngésző natív `BroadcastChannel` mechanizmusát használja. A `post(data)` üzenetet küld az azonos forrású és azonos nevű csatorna többi példányának. A jelenlegi példány nem veszi át a saját maga által küldött üzeneteket. Az `on(fn)` visszaadja a lekötést megszüntető függvényt, a `close()` pedig bezárja a csatornát.

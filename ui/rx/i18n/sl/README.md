# Minimalistični reaktivni vsebnik vrednosti in izpeljane naročnine

Reaktivni vsebnik signalov s čistimi funkcijami brez odvisnosti, ki zagotavlja vsebnik stanja, izpeljane izračune in vezanje stranskih učinkov.

## Primer uporabe

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Izvoženi vmesniki

- `hook(replay = false)` vrača `[on, emit]`. Če se isti povratni klic ponovno naroči, se registrira le enkrat. Ko je `replay` omogočen, novi naročniki takoj prejmejo parametre zadnje sprožitve
- `val(init)`: ustvari reaktivno vrednost in vrne `[get, set, sub]`; če se vrednost ne spremeni, obvestilo samodejno preskoči z uporabo `Object.is`
- `calc(dep_li, fn)`: izpelje izračunano vrednost na podlagi seznama odvisnih signalov in vrne `[get, unmount, sub]`
- `bind(src, fn)`: takoj enkrat izvede povratno funkcijo in se naroči na spremembe ter vrne funkcijo za preklic naročnine

## Registracija in razregistracija neobveznih povratnih klicev

`setter(apply)` ustvari registracijsko funkcijo za eno možnost ali skupino povratnih klicev, ki se nadomestijo skupaj, npr. `let onError` in `const setOnError = setter((fn) => (onError = fn))`. Klic `setOnError(fn)` vrne funkcijo za razregistracijo te registracije. Če se ista funkcija ponovno nastavi, stara funkcija za razregistracijo ne izbriše nove registracije. `setOnError(null)` počisti povratni klic. Pri registraciji z več parametri `apply` prejme vse parametre v prvotnem vrstnem redu, ob razregistraciji pa se počisti celotna skupina.

## Možnosti za posamezen klic

`optionsNew(define, defaults)` ustvari neodvisne možnosti za vsak klic. `define(update)` vrne skupino poimenovanih metod za nastavitve, `update` pa posodobi trenutno instanco in jo vrne. Uporabo si oglejte v [upodabljanju Markdowna](https://webc.site/zh/ui/markdown).

## Širjenje med zavihki

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` uporablja brskalnikovo vgrajeno `BroadcastChannel`. `post(data)` pošlje sporočila drugim instancam na kanalu z istim izvorom in imenom. Ta instanca ne sprejema sporočil, ki jih pošlje sama. `on(fn)` vrne funkcijo za odvezo, `close()` pa zapre kanal.

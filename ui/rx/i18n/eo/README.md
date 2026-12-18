# Minimalisma respondebla valorujo kaj derivita abono

Sendependa, pura-funkcia respondebla signalujo, kiu provizas statan ujon, derivitajn kalkulojn kaj ligadon de flankefektoj.

## Ekzemploj de uzo

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportitaj interfacoj

- `hook(replay = false)`：kreas modulajn abonanĉan buson surbaze de `Set` kun `[on, emit]`；kiam `replay` estas ŝaltita, postaj abonantoj tuj ricevas la parametrojn de la lasta aktivigo
- `val(init)`：Kreas respondeblan valoron kaj returnas `[get, set, sub]`; se la valoro ne ŝanĝiĝas, ĝi aŭtomate preterlasas sciigojn per `Object.is`
- `calc(dep_li, fn)`：Derivas kalkulitan valoron laŭ listo de dependaj signaloj kaj returnas `[get, unmount, sub]`
- `bind(src, fn)`：Tuj plenumas la revenofunkcion unufoje kaj abonas ŝanĝojn; returnas funkcion por nuligi la abonon

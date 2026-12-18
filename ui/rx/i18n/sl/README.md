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

- `hook(replay = false)`：Ustvari modularno naročniško vodilo na osnovi `Set` `[on, emit]`; ko je `replay` vklopljen, bodo poznejši naročniki takoj prejeli parametre zadnjega sprožitve.
- `val(init)`: ustvari reaktivno vrednost in vrne `[get, set, sub]`; če se vrednost ne spremeni, obvestilo samodejno preskoči z uporabo `Object.is`
- `calc(dep_li, fn)`: izpelje izračunano vrednost na podlagi seznama odvisnih signalov in vrne `[get, unmount, sub]`
- `bind(src, fn)`: takoj enkrat izvede povratno funkcijo in se naroči na spremembe ter vrne funkcijo za preklic naročnine

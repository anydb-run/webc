# Minimalistički responsivni spremnik vrijednosti i izvedene pretplate

Responsivni spremnik signala u obliku čistih funkcija bez ovisnosti, koji pruža spremnik stanja, izvedene izračune i vezanje nuspojava.

## Primjeri uporabe

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Izvozena sučelja

- `hook(replay = false)`：stvara modularnu sabirnicu pretplata zasnovanu na `Set`u `[on, emit]`；kada je `replay` uključen, kasniji pretplatnici odmah primaju parametre posljednjeg pokretanja
- `val(init)`: stvara responsivnu vrijednost i vraća `[get, set, sub]`; ako se vrijednost ne promijeni, obavijesti se automatski izostavljaju putem `Object.is`
- `calc(dep_li, fn)`: izračunava izvedenu vrijednost na temelju popisa ovisnih signala i vraća `[get, unmount, sub]`
- `bind(src, fn)`: odmah jednom izvršava povratnu funkciju i pretplaćuje se na promjene, vraća funkciju za otkazivanje pretplate

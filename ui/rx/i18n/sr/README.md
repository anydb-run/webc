# Minimalistički responsivni kontejner vrednosti i izvedene pretplate

Responsivni kontejner signala na čistim funkcijama, bez zavisnosti; pruža kontejner stanja, izvedeno računanje i vezivanje sporednih efekata.

## Primeri korišćenja

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Izvezeni interfejsi

- `hook(replay = false)`：kreira modularnu sabirnicu za pretplate zasnovanu na `Set`-u `[on, emit]`；kada je `replay` uključen, kasniji pretplatnici odmah dobijaju parametre poslednjeg okidanja
- `val(init)`: Kreira responsivnu vrednost i vraća `[get, set, sub]`; kada vrednost ostane nepromenjena, obaveštavanje se automatski preskače putem `Object.is`
- `calc(dep_li, fn)`: Izračunava izvedenu vrednost na osnovu liste zavisnih signala, vraća `[get, unmount, sub]`
- `bind(src, fn)`: Odmah izvršava povratnu funkciju jednom i pretplaćuje se na promene, vraća funkciju za otkazivanje pretplate

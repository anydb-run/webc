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

- `hook(replay = false)` vraća `[on, emit]`. Kada se isti povratni poziv ponovno pretplati, registrira se samo jednom. Nakon uključivanja `replay`, novi pretplatnici odmah primaju parametre posljednjeg pokretanja
- `val(init)`: stvara responsivnu vrijednost i vraća `[get, set, sub]`; ako se vrijednost ne promijeni, obavijesti se automatski izostavljaju putem `Object.is`
- `calc(dep_li, fn)`: izračunava izvedenu vrijednost na temelju popisa ovisnih signala i vraća `[get, unmount, sub]`
- `bind(src, fn)`: odmah jednom izvršava povratnu funkciju i pretplaćuje se na promjene, vraća funkciju za otkazivanje pretplate

## Registracija i odjavljivanje opcionalnih povratnih poziva

`setter(apply)` stvara registracijsku funkciju za jednu opciju ili skup povratnih poziva koji se zamjenjuju zajedno, primjerice `let onError` i `const setOnError = setter((fn) => (onError = fn))`. Pozivom `setOnError(fn)` vraća se funkcija za odjavu te registracije. Postavljanjem iste funkcije ponovno, stara odjava neće poništiti novu registraciju. `setOnError(null)` briše povratni poziv. Kod registracije s više parametara, `apply` prima sve parametre u izvornom redoslijedu, a pri odjavi cijeli skup se briše.

## Opcije za jednokratni poziv

`optionsNew(define, defaults)` kreira neovisne opcije za svaki poziv. `define(update)` vraća skup imenovanih metoda za podešavanje, a `update` ažurira trenutnu instancu i vraća je. Za primjere korištenja pogledajte [Renderiranje Markdowna](https://webc.site/zh/ui/markdown).

## Prijenos poruka između kartica

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` koristi izvorni `BroadcastChannel` preglednika. `post(data)` šalje poruku ostalim instancama s istim podrijetlom i nazivom kanala. Ova instanca ne prima poruke koje sama emitira. `on(fn)` vraća funkciju za raskid pretplate, a `close()` zatvara kanal.

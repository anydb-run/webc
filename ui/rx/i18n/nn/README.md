# Minimal responsiv verdikontainer og avleide abonnement

Responsiv signalkontainer på reine funksjonar utan avhengnader, som gjev tilstandskontainarar, avleide utrekningar og binding av sideeffektar.

## Bruksempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksporterte grensesnitt

- `hook(replay = false)`：Opprett ein modulær abonnementsbuss basert på `Set` med `[on, emit]`; når `replay` er aktivert, får seinare abonnentar straks dei siste parametrane som vart utløyste
- `val(init)`: Opprettar ein responsiv verdi og returnerar `[get, set, sub]`, dersom verdien ikkje endrar seg blir varselet automatisk hoppa over ved hjelp av `Object.is`
- `calc(dep_li, fn)`: Utreknar ein avleidd verdi ut frå ei liste over avhengnadssignal og returnerar `[get, unmount, sub]`
- `bind(src, fn)`: Kallar callbacken med ein gong og abonnerer på endringar, returnerer ein funksjon for å avmelde abonnementet

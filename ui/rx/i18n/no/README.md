# Minimalistisk responsiv verdikontainer med deriverte abonnementer

Responsiv signalkontainer med null avhengigheter og rene funksjoner, som tilbyr tilstandskontainere, deriverte beregninger og binding for sideeffekter.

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

- `hook(replay = false)`：Oppretter en modulær abonnementsbuss basert på `Set` med `[on, emit]`；når `replay` er aktivert, mottar senere abonnenter umiddelbart parameterne fra den siste utløsningen
- `val(init)`: Oppretter en responsiv verdi og returnerer `[get, set, sub]`. Hvis verdien ikke endres, utelates varsling automatisk ved hjelp av `Object.is`
- `calc(dep_li, fn)`: Beregner en derivert verdi basert på en liste over avhengige signaler og returnerer `[get, unmount, sub]`
- `bind(src, fn)`: Kaller tilbakefunksjonen én gang umiddelbart og abonnerer på endringer, returnerer en funksjon for å avbryte abonnementet

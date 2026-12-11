# Minimalistisk responsiv værdikontainer og afledte abonnementer

Responsiv signalkontainer med rene funktioner uden afhængigheder, der tilbyder tilstandskontainere, afledte beregninger og binding af sideeffekter.

## Brugseksempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksporterede grænseflader

- `hook(replay = false)`：Opret en modulær abonnementsbus baseret på `Set` med `[on, emit]`; når `replay` er aktiveret, modtager efterfølgende abonnenter straks de parametre, der blev udløst senest
- `val(init)`: Opret en responsiv værdi og returnér `[get, set, sub]`, hvorpå notifikation automatisk springes over via `Object.is`, når værdien ikke ændres
- `calc(dep_li, fn)`: Beregn en afledt værdi ud fra listen over afhængige signaler og returnér `[get, unmount, sub]`
- `bind(src, fn)`: Udfør callback'en én gang med det samme og abonner på ændringer, og returnér en funktion til at opsige abonnementet

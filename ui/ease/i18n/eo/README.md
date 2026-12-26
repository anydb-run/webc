# Animacia progreso kaj glatigo

Kalkulu glifojn, poziciojn kaj opacojn sur sama tempoakso. Importu funkciojn laŭ bezono; kanvao aŭ grafika ilo ne necisas.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limigas valoron inter 0 kaj 1. Vokante `smooth(x)` por valoro en tiu intervalo, la ŝanĝo malrapidiĝas ĉe ambaŭ finoj.
- `progress(x, start, end)` donas linian progreson limigitan inter 0 kaj 1. `ramp` havas samajn argumentojn kaj donas glatan progreson. Interŝanĝu la komenc- kaj finvalorojn por inversigi. Se ambaŭ egalas, la progreso tuj saltas de 0 al 1 tiu momenton.
- `press(x, start, end, power = 2.2)` revenas potencan akcelitan preman progreson: la komenca fazo komenciĝas mallaŭte, la fina fazo akcelas al la pozicio. Je pli granda `power`, la procezo antaŭ la kolizio kaj algluo fariĝas pli decida.
- `settle(t, damping = 18, freq = 34)` revenas malplifortigitan sinusan ŝokpulson post la tuŝa momento. Se `t <= 0`, revenas 0; taŭgas por supermeti leĝeran finiĝan subeniron aŭ resprongon.
- `mix(a, b, u)` interpolas inter a kaj b laŭ proporcio u. Se u estas ekster la intervalo 0–1, la rezulto etendiĝas en la sama direkto.
- `follow(from, to, rate, dt, eps = 0)` proksimiĝas eksponente al la celo laŭ trapasaj sekundoj `dt`. Pli granda pozitiva `rate` kondukas al pli rapidan sekvadon. Se oni transdonas pozitivon `eps`, kiam la restanta distanco estas malpli ol tiu valoro, la celo rekte reveniĝas, kio faciligas haltigi la ĝisdatigadon.
- `TURN` reprezentas la radianon de tuta turo.

Funkcioj ne konservas ludilan staton, ne kreas tempigilon, kaj ne devas esti malŝargataj.

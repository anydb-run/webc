# Postup animácie a easing

Glyfy, pozície a transparentnosť sa vypočítavajú na rovnakej časovej osi. Stačí importovať funkcie podľa potreby; žiadne plátno ani grafické zariadenie nie je potrebné.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` obmedzí hodnotu do rozsahu 0 až 1. Volaním `smooth(x)` pre hodnoty v tomto rozsahu sa zmeny na oboch koncoch spomalia.
- `progress(x, start, end)` vráti lineárny postup obmedzený do rozsahu 0 až 1. `ramp` má rovnaké parametre a vráti hladký postup. Zamením hodnôt začiatku a konca sa postup prehrá v opačnom smere. Ak sú si obe rovnaké, postup sa v danom bode okamžite zmení zo 0 na 1.
- `press(x, start, end, power = 2.2)` vráti progresus tlmenia s mocenským zrýchlením; úvodná fáza má plynulý rozbeh, záverečná fáza zrýchľuje do finčného usadenia. Čím väčšia je hodnota `power`, tým rozhodnejší je dopad pred dotkom.
- `settle(t, damping = 18, freq = 34)` vráti tlmený sínusový impulz po momente kontaktu. Pre `t <= 0` vráti 0; je vhodný na prekrytie jemného poklesu alebo odrazu pri usadení.
- `mix(a, b, u)` interpoluje podľa pomeru. Ak pomer prekročí rozsah 0 až 1, výsledok sa predĺži v pôvodnom smere.
- `follow(from, to, rate, dt, eps = 0)` exponenciálne približuje cieľ podľa uplynutého času v sekúndach `dt`. Čím je kladné `rate` väčšie, tým rýchlejšie prebieha sledovanie. Ak sa ako `eps` prenesie kladná hodnota, funkcia pri zostávajúcej vzdialenosti menšej ako táto hodnota vráti cieľ priamo – uľahčuje to zastavenie osviežovania.
- `TURN` vyjadruje radiány pre jeden celý obrat.

Funkcie neukladajú stav prehrávania, nevytvárajú časovače a nie je potrebné ich odpojiť.

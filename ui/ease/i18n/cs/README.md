# Animace průběhu a easing

Vypočítá glyfy, polohu a průhlednost na jedné časové ose. Stačí importovat funkce podle potřeby, není potřeba plátno ani grafické zařízení.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` omezí hodnotu na rozsah 0 až 1. Pro hodnoty v tomto rozsahu zavolejte `smooth(x)`, což zpomalí změnu na obou koncích.
- `progress(x, start, end)` vrací lineární průběh omezený na 0 až 1. `ramp` má stejné parametry a vrací plynulý průběh. Pro přehrání pozpátku prohoďte počáteční a koncovou hodnotu. Když jsou obě stejné, průběh v daném okamžiku skočí z 0 přímo na 1.
- `press(x, start, end, power = 2.2)` vrací mocninně zrychlený postup lisování – úvod pomalý rozjezd, závěr urychlené dosednutí. Čím větší je `power`, tím razantnější úder před finálním přiložením.
- `settle(t, damping = 18, freq = 34)` vrací tlumený sinusový rázový impuls po okamžiku kontaktu. Pro `t <= 0` vrací 0; vhodné k navození jemného dosednutí či odrazu.
- `mix(a, b, u)` interpoluje podle poměru. Když poměr překročí rozsah 0 až 1, prodlouží se původním směrem.
- `follow(from, to, rate, dt, eps = 0)` se exponenciálně blíží cíli podle uplynulých sekund `dt`. Čím větší je kladné `rate`, tím rychleji následuje. Po zadání kladného `eps` vrátí přímo cíl, jakmile je zbývající vzdálenost menší než tato hodnota, což usnadní zastavení aktualizací.
- `TURN` představuje radiány jedné celé otáčky.

Funkce neuchovávají stav přehrávání, nevytvářejí časovače a není třeba je odstraňovat.

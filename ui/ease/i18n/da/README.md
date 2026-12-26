# Animation progress og easing

Beregn glyfer, positioner og gennemsigtighed på samme tidsakse. Importér kun de funktioner, du har brug for – ingen canvas eller grafisk enhed kræves.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` begrænser en værdi til intervallet 0 til 1. Kalder du `smooth(x)` på en værdi i dette interval, bremses ændringen i begge ender.
- `progress(x, start, end)` returnerer en lineær progress begrænset til 0–1. `ramp` har samme parametre og returnerer en glattet progress. Byt start- og slutværdi for at afspille baglæns. Er de to ens, skifter progressen direkte fra 0 til 1 ved det pågældende tidspunkt.
- `press(x, start, end, power = 2.2)` returner et potensacceleret kompressionsforløb – blød start i den indledende fase, accelereret indstilling i den afsluttende. Jo større `power` er, desto mere knivskarpt er slaget før fuld kontakt.
- `settle(t, damping = 18, freq = 34)` returner en dæmpet sinusformet stødimpuls efter kontaktpunktet. Ved `t <= 0` returneres 0, velegnet til pålægning af en subtil indstillingsdyp eller rebound.
- `mix(a, b, u)` interpolerer mellem to værdier efter proportionaliteten. Ligger proportionaliteten uden for 0–1, udstrækkes interpoleringen i samme retning.
- `follow(from, to, rate, dt, eps = 0)` nærmer sig målet eksponentielt baseret på de forløbne sekunder `dt`. Jo større positiv `rate`, jo hurtigere følger den. Overgives en positiv `eps`, returneres målet direkte, når den tilbageværende afstand er mindre end værdien, hvilket gør det nemmere at stoppe opdateringer.
- `TURN` repræsenterer en hel omgang i radianer.

Funktionerne bevarer ingen afspilningstilstand, opretter ingen timers og skal ikke afmonteres.

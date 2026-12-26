# Animasjonsprogress og easing

Beregn glyfer, posisjoner og opasitet på en felles tidslinje. Importer funksjonene etter behov – ingen canvas eller grafikkenhet kreves.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` begrenser verdien til mellom 0 og 1. Kal `smooth(x)` på verdier innenfor dette intervallet for å dempe endringen i begge ender.
- `progress(x, start, end)` returnerer lineær progress begrenset til 0–1. `ramp` tar samme parametre og returnerer glatt progress. Bytt start- og sluttverdi for å spille bakover. Når de er like, hopper progress direkte fra 0 til 1 ved det tidspunktet.
- `press(x, start, end, power = 2.2)` returner makkerakselerert pressprogresjon: myk start i den første fasen, akselerert tilpasning i den siste. Jo høyere `power`, desto knusere er impaksjonen før kontakt.
- `settle(t, damping = 18, freq = 34)` returner dempede sinusformede stumpepulser etter kontakttidspunktet. Returnerer 0 når `t <= 0`, egnet for å legge på diskret synkning eller fjæring.
- `mix(a, b, u)` interpolerer proporsjonalt. Overskrider u intervallet 0–1, fortsettes interpoleringen i samme retning.
- `follow(from, to, rate, dt, eps = 0)` nærmer seg eksponentielt målverdien, målt i gjennomgått tid `dt` i sekunder. Jo høyere positiv `rate`, jo raskere følger den. Med positiv `eps` returneres målverdien direkte når gjenstående avstand er mindre enn denne verdien – praktisk for å stoppe oppdatering.
- `TURN` er radianverdien for en full sirkel.

Funksjonene lagrer ikke avspillingsstatus, oppretter ikke tidsryttere og krever ikke avregistrering.

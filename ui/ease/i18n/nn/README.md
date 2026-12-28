# Animasjonsframdrift og demping

Rekn ut glyf, posisjon og opasitet på same tidsakse. Importer berre funksjonane etter behov – det trengst ingen canvas eller grafisk utstyr.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` avgrensar talet til området frå 0 til 1. Ved å kalle `smooth(x)` på verdiar i dette området, dempar endringane ved begge endar.
- `progress(x, start, end)` returnerar lineær framdrift avgrensa til 0–1. `ramp` tek dei same parameter, men returnerar dempa framdrift. Bytt om start- og sluttverdi for å spole baklengs. Dersom dei er like, hopar framdrifta direkte frå 0 til 1 ved det tidspunktet.
- `press(x, start, end, power = 2.2)` returnerer trykkprogresjon med potensakselerasjon, med myk start i første del og akselerert sluttstilling i siste del. Jo høgare `power`, jo meir avgjerdande før støyten set seg.
- `settle(t, damping = 18, freq = 34)` returnerer ein dempa sinusstøtpuls etter kontaktøyeblikket. Når `t <= 0`, returnerer 0, og det er eigna å leggast på for ei lett nedsettjing eller gjenstøyt ved plassering.
- `mix(a, b, u)` interpolerer etter u-verdien. Når u går utanfor 0–1, fortset interpoleringa i same retning.
- `follow(from, to, rate, dt, eps = 0)` nærmar seg målet eksponensielt basert på antall sekund som har gått (`dt`). Jo høgare positiv `rate`, jo raskare følgjinga. Når ein positiv `eps` er gitt, returnerer funksjonen målet direkte når avstanden som er att er mindre enn denne – praktisk for å stoppe oppdateringa.
- `TURN` svarer til radiane i heil sirkel.

Funksjonane lagar ikkje avspillingsstatus, opprettar ikkje timarar og treng ikkje lastast av.

# Animationsprogress och easing

Beräkna glyfer, positioner och opacitet på samma tidsaxel. Importera funktioner efter behov – ingen canvas eller grafikapparatur krävs.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` begränsar ett värde till intervallet 0–1. Anropa `smooth(x)` på värden inom intervallet för att dämpa förändringen i ändarna.
- `progress(x, start, end)` returnerar linjär progress begränsad till 0–1. `ramp` har samma parametrar men returnerar smoothad progress. Växla start- och slutvärden för att spela baklänges. Är de lika hoppar progressen direkt från 0 till 1 vid den punkten.
- `press(x, start, end, power = 2.2)` returnerar ett exponentiellt accelererat tryckförlopp, med mjuk start i början och accelererad infästning i slutet. Ju högre `power`, desto skarpare är slaget före slutlig kontakt.
- `settle(t, damping = 18, freq = 34)` returnerar en dämpad sinusformad stötpuls efter kontakttillfället. Vid `t <= 0` returneras 0, lämpligt för att lägga över en lätt nedträngning eller studs vid infästning.
- `mix(a, b, u)` interpolerar proportionellt. När proportionen ligger utanför 0–1 extrapoleras i samma riktning.
- `follow(from, to, rate, dt, eps = 0)` närmar sig målet exponentiellt baserat på förflutna sekunder `dt`. Ju större positiv `rate`, desto snabbare. Med en positiv `eps` returneras målet direkt när återstående avstånd understiger värdet – så att uppdateringar kan stanna.
- `TURN` motsvarar en hel varv i radiåner.

Funktionerna lagrar ingen uppspelningsstatus, skapar inga timrar och behöver inte teargas.

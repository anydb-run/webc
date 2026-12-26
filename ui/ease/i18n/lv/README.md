# Animācijas progress un vienmērīgošana

Vienā laika asī tiek aprēķināti glifi, pozīcija un caurspīdīgums. Importējiet funkcijas pēc vajadzības. Nav nepieciešams audekls vai grafiskā ierīce.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` ierobežo vērtību no 0 līdz 1. Izsaucot `smooth(x)` šī diapazona vērtībām, izmaiņas var palēnināt abos galos.
- `progress(x, start, end)` atgriež lineāru progresu, kas ierobežots no 0 līdz 1. `ramp` ar tādiem pašiem parametriem atgriež vienmērīgu progresu. Samainiet sākuma un beigu vērtības, lai atskaņotu atpakaļgaitā. Kad abas ir vienādas, progress tajā brīdī tieši pāriet no 0 uz 1.
- `press(x, start, end, power = 2.2)` Atgriež pakāpju paātrinātas presēšanas progresu — sākumā lēna uzsākšana, beigās paātrināta novietošana. Jo lielāks ir `power`, jo asāks ir trieciens pirms saskares.
- `settle(t, damping = 18, freq = 34)` Atgriež slāpētu sinusoidālu trieciena impulsu pēc saskares brīža. Ja `t <= 0`, atgriež 0 — piemērots, lai superponētu nelielu novietošanās iegrimi vai atleceni.
- `mix(a, b, u)` interpolē proporcionāli. Ja proporcija pārsniedz 0 līdz 1, tā turpinās tajā pašā virzienā.
- `follow(from, to, rate, dt, eps = 0)` eksponenciāli tuvojas mērķim atbilstoši pagājušajām sekundēm `dt`. Jo lielāks pozitīvs `rate`, jo ātrāk tā seko. Kad tiek nodots pozitīvs `eps`, ja atlikušais attālums ir mazāks par šo vērtību, funkcija tieši atgriež mērķi, tādējādi atvieglojot atsvaidzināšanas pārtraukšanu.
- `TURN` apzīmē vienu pilnu apgriezienu radiānos.

Funkcijas nesaglabā atskaņošanas stāvokli, neveido taimeri, un nav jāveic notīrīšana.

# Animacijos progresas ir lankstumas

Tame pačiame laiko ašyje skaičiuojami ženkliukai, pozicijos ir skaidrumas. Importuokite tik reikalingas funkcijas – kadrų langelio ar grafikos įrenginio nereikia.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` riboja reikšmę 0–1 diapazone. Šiame diapazone `smooth(x)` sulėtina pokyčius prie abiejų galų.
- `progress(x, start, end)` grąžina tiesinį progresą, ribotą 0–1. `ramp` priima tuos pačius parametrus, bet grąžina sklandų progresą. Sukeitus starto ir pabaigos reikšmes gaunamas atvirkštinis atkūrimas. Jie lygūs, progresas toje vietoje pereina iš 0 tiesiai į 1.
- `press(x, start, end, power = 2.2)` grąžina laipsniu pagreitintą spaudimo eigą: pradinis etapas – lėtas startas, galutinis – pagreitintas užėmimas vietos. Kuo didesnis `power`, tuo staigesnis prisiliejimas prieš smūgį.
- `settle(t, damping = 18, freq = 34)` grąžina dempiguotą sinusinį suvirpėjimo impulsą po kontakto momento. Kai `t <= 0`, grąžoma 0; tinka sluoksniuoti nedidelį nusileidimą į vietą ar atšokimą.
- `mix(a, b, u)` interpoliuoja pagal proporciją. Kai proporcija viršija 0–1, interpoliacija tęsiama tuo pačiu kryptimi.
- `follow(from, to, rate, dt, eps = 0)` eksponentiškai artėja prie tikslo pagal praėjusias sekundes `dt`. Kuo didesnė teigiama `rate`, tuo greitesnis sekimas. Nurodžius teigiamą `eps`, kai likęs atstumas tampa mažesnis už šią reikšmę, grąžomas pats tikslas – taip galima sustabdyti atnaujinimą.
- `TURN` reiškia pilno apsisukimo kampą radianais.

Funkcijos nekauna atkūrimo būsenos, nekuria laiko matiklių – išjungti nereikia.

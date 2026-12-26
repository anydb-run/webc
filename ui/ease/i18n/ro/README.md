# Progres și interpolare a animațiilor

Se calculează glifele, poziția și transparența pe aceeași linie temporală. Se importă funcțiile pe măsură ce sunt necesare, fără a fi nevoie de canvas sau dispozitiv grafic.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limitează valoarea la 0–1. Apelând `smooth(x)` pentru valori din acest interval, schimbarea se încetinește la ambele capete.
- `progress(x, start, end)` returnează progresul liniar limitat la 0–1. `ramp` are aceiași parametri și returnează progresul netezit. Schimbând între ele valorile de început și final, se obține redarea inversă. Când cele două sunt egale, progresul trece direct de la 0 la 1 în acel moment.
- `press(x, start, end, power = 2.2)` returnează progresul de presare cu accelerare pe curbă de putere: prima parte pornește blând, ultima accelerează spre fixare. Cu cât `power` este mai mare, cu atât impactul este mai net înainte de contactul total.
- `settle(t, damping = 18, freq = 34)` returnează impulsul de șoc sinusoidal amortizat de după momentul contactului. La `t <= 0` se returnează 0; este potrivit pentru suprapunerea unei așezări discrete sau a unui efect de revenire.
- `mix(a, b, u)` interpolează proporțional. Când proporția depășește intervalul 0–1, interpolarea se extinde în aceeași direcție.
- `follow(from, to, rate, dt, eps = 0)` se apropie exponențial de țintă pe baza secundelor scurse `dt`. Cu cât valoarea pozitivă a lui `rate` este mai mare, cu atât urmărirea este mai rapidă. Transmițând un `eps` pozitiv, când distanța rămasă este mai mică decât valoarea respectivă, se returnează direct ținta, ceea ce facilitează oprirea actualizărilor.
- `TURN` reprezintă radianii unui tur complet.

Funcțiile nu stochează starea de redare, nu creează temporizatoare și nu necesită eliberare.

# Pîşeyî û Reqaşîya Animasyonê

Li ser hêma yeke demê glifa, cih û şefaftî hesab dike. Tenê li gorî hewceyê fonksiyonan bîstîne; tu canvas an amûrê grafîkî hewce nîne.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` nirxê di navbera 0 heta 1 de sînor dike. Ji bo nirxên di vê navberê de `smooth(x)` bixwîne, guhertina li ser her du dikanan hêdî dike.
- `progress(x, start, end)` pîşeya xêzikî ya sînorkirî di navbera 0 heta 1 de vedigere. Parametreyên `ramp` heman in, pîşeya reqaşkirî vedigere. Bi nîvbarandina nirxên destpêk û dawî, paşde çalaktarî dikî. Gê herdu wekhev bin, pîşeyî di wê carê de rasterast ji 0 bo 1 diguhere.
- `press(x, start, end, power = 2.2)` pêşveçûna pêşxistinê ya bi lezgîniya hêzê vedigerîne, beşa destpêkê hêdî hêdî dest pê dike, beşa dawî bi lez digihîje cihê xwe. Her ku `power` mezintir be, beriya lêxistin û girêdanê ew zêdetir zelal û sererast e.
- `settle(t, damping = 18, freq = 34)` piştî kêlika têkiliyê pulsa lêçûnê ya sînûsî ya pêçayî vedigerîne. Heke `t <= 0` be, 0 vedigerîne, guncaw e ji bo zêdekirina rûniştineke sivik an vêgera baskê.
- `mix(a, b, u)` li gorî rêjeyê interpolation dike. Gê rêje ji 0 heta 1 derkeve, li ser hêma asayî berfireh dike.
- `follow(from, to, rate, dt, eps = 0)` bi awayê eksponensiyê li gorî saniyên derbasbûyî `dt` nêzîkî armancê dike. `rate` erênî çend mezin be, şopandin jî wisa zûtir dibe. Piştî `eps` erênî tê dayîn, dema dûrahîya mayî ji wê nirxê biçûktir be, rasterast armanc vedigere, ji bo rawestandina nûvekirinê hêsan e.
- `TURN` radîyana dorahengeke temam nîşan dide.

Fonksiyonan rewşa lîstînê nahelînin, demjimêr naçênin, xarbkirin hewce nîne.

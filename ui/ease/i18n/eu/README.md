# Animazioaren aurrerapena eta leuntzea

Letra-forma, posizioa eta gardentasuna denbora-lerro berean kalkulatzen dira. Behar diren funtzioak inportatu besterik ez da; ez da kanvasik edo grafikoetako gailurik behar.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` balioa 0 eta 1 artean mugatzen du. Tarte horretako balioei `smooth(x)` aplikatuz gero, aldaketak bi muturretan moteltzen dira.
- `progress(x, start, end)` 0 eta 1 artean mugatutako aurrerapen lineala itzultzen du. `ramp`-ek parametro berdinak jasotzen ditu eta aurrerapen leuna itzultzen du. Hasierako eta amaierako balioak trukatuz gero, norabidea alderantzikatzen da. Biak berdinak direnean, aurrerapena une horretan 0tik zuzenean 1era igotzen da.
- `press(x, start, end, power = 2.2)` konpresio-aurreraldi berretzaile azeleratua itzultzen du; hasierako atala pixkanaka hasten da, eta amaierakoa azeleratuz kokalekuan sartzen da. `power` handiagoa bada, talka-kontakturako momentua garbiagoa izango da.
- `settle(t, damping = 18, freq = 34)` kontaktu-momentutik gero sarkatutako sinusoidal talka-pultsua itzultzen du. `t <= 0` bada, 0 itzultzen du; kokapen-jaitsiera txikiari edo itzulera-errailari gainjartzeko egokia da.
- `mix(a, b, u)` proportzioan interpolatzen du. Proportzioa 0 eta 1etik kanpo badago, norabide berean luzatzen da.
- `follow(from, to, rate, dt, eps = 0)` helburura esponentzialki hurbiltzen da, igarotako segundoen (`dt`) arabera. `rate` positiboa zenbat eta handiagoa, orduan eta azkarrago hurbiltzen da. `eps` positibo bat emanez gero, geratzen den distantzia balio horretatik txikiagoa denean helburua zuzenean itzultzen du, eguneratzea geldiarazteko errazagoa delako.
- `TURN` eraztun oso baten arkuaduraren balioa adierazten du.

Funtzioek ez dute erreprodukzio-egoera gordetzen, ez dute kontatzaileak sortzen, eta ez dute desinstalaziorik behar.

# Hreyfiframgangur og hægð

Reikna stafmynstur, staðsetningu og gegnsæi á sama tímalínunni. Þarf aðeins að flytja inn fallin þegar þörf er á, enginn málborður eða myndabúnaður nauðsynlegur.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` takmarkar gildi á bilinu 0 til 1. Ef kallað er á `smooth(x)` fyrir gildi innan þessa bils, hægvirku breytingin við báðum endum.
- `progress(x, start, end)` skilar línulegum framgangi takmörkuðum á bilinu 0 til 1. `ramp` tekur sömu stika og skilar sléttum framgangi. Skiptið um upphafs- og lokagildi til að spila aftur. Þegar báðum er jafnt, breytist framgangurinn beint úr 0 í 1 við þann tíma.
- `press(x, start, end, power = 2.2)` skilar þjöppunarframvindu með veldisvæddri hröðun; mjúk ræsing í upphafi og hröðun í lokahlutanum þegar hluturinn setst niður. Því stærra sem `power` er, því skarpara verður snertingin áður en hluturinn liggur að fullu að.
- `settle(t, damping = 18, freq = 34)` skilar dempuðum sínuslægum höggpúlsi eftir snertimómentið. Þegar `t <= 0` skilar fallið 0; hentar vel til að leggja ofan á lítinn niðursig eða frákast.
- `mix(a, b, u)` innihaldast eftir hlutfalli. Ef hlutfall fjarlægist bilið 0 til 1, framlengist í sömu átt.
- `follow(from, to, rate, dt, eps = 0)` nálgast markmið veldisvæðilega miðað við liðin sekúndur `dt`. Þessi sem jákvætt `rate` er stærra, því hraðar fylgir. Ef jákvætt `eps` er sent inn, skilur beint markmiðið þegar eftirstandi fjarlægð er minni en þetta gildi, til að auðvelda að stöðva uppfærslur.
- `TURN` táknar radía eitt heilt snúi.

Fallin vista ekki spilaráferð, búa ekki til tíma og þurfa ekki að fjarlægja.

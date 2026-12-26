# Animációs progresszió és easing

Ugyanazon idővonalon számítja a glifveket, pozíciókat és opacitást. A függvényeket igény szerint importálhatja; canvas vagy grafikus eszköz nem szükséges.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` korlátozza az értéket 0 és 1 között. Ebben a tartományban az `smooth(x)` hívásával a változás mindkét végpontnál lassul.
- `progress(x, start, end)` 0 és 1 közé korlátozott lineáris progressziót ad vissza. A `ramp` azonos paraméterekkel simított progressziót ad vissza. A kezdő- és végérték felcserélésével visszafelé játszhat. Ha megegyeznek, a progresszió az adott pillanatban 0-ról közvetlenül 1-re ugran.
- `press(x, start, end, power = 2.2)` visszaad egy hatványfüggvényes gyorsítású préselési haladást; a kezdeti szakaszban lassan indul, a záró szakaszban gyorsítva éri el a végpontot. Minél nagyobb a `power`, annál döntőbb a talajozás az illeszkedés előtt.
- `settle(t, damping = 18, freq = 34)` visszaad egy csillapított szinuszos ütéspulzust az érintkezés pillanata után. `t <= 0` esetén 0-t ad, alkalmas a leszállási ponton finom süllyedés vagy rugódás rétegzéséhez.
- `mix(a, b, u)` arányos interpolációt végez. Ha az arány 0 és 1 közét lép, az eredeti irányban extrapolál.
- `follow(from, to, rate, dt, eps = 0)` az elmúlt `dt` másodperc alapján exponenciálisan közeledik a célhoz. Minél nagyobb a pozitív `rate`, annál gyorsabb a követés. Ha pozitív `eps`-t adunk meg, és a maradék távolság ennél kisebb, közvetlenül a célérték jön vissza, ami megkönnyíti a frissítés leállítását.
- `TURN` egy teljes körnek felel meg radianben.

A függvények nem őriznek meg lejátszási állapotot, nem hoznak létre időzítőt, és nem szükséges felszabadítani őket.

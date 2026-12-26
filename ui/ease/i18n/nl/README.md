# Animatieprogressie en easing

Bereken glyphs, positie en opaciteit op dezelfde tijdlijn. Importeer functies alleen wanneer ze nodig zijn; geen canvas of grafische device vereist.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` beperkt een waarde tot het interval 0 tot 1. Roep `smooth(x)` aan voor waarden binnen dit interval om de verandering aan beide uiteinden af te remmen.
- `progress(x, start, end)` geeft lineaire progressie terug, begrensd tot 0 tot 1. `ramp` heeft dezelfde parameters en geeft een gegladde progressie terug. Ruil start- en eindwaarden om in omgekeerde volgorde te spelen. Als beide gelijk zijn, gaat de progressie op dat moment direct van 0 naar 1.
- `press(x, start, end, power = 2.2)` levert een machtsversnelde compressievoortgang op: geleidelijke start in de beginfase, versnelde neiging naar de definitieve positie in de eindfase. Hoe hoger `power`, des te scherpere aanslag vóór het volop contact.
- `settle(t, damping = 18, freq = 34)` levert na het contactmoment een gedempte sinusvormige impactimpuls op. Bij `t <= 0` wordt 0 geretourneerd; geschikt om een lichte verzakking of terugveer na het neerdalen te superponeren.
- `mix(a, b, u)` interpoleert naar rato. Wanneer de verhouding buiten 0 tot 1 valt, loopt het in dezelfde richting door.
- `follow(from, to, rate, dt, eps = 0)` nadert het doel exponentieel op basis van de verstreken seconden `dt`. Hoe groter de positieve `rate`, hoe sneller de opvolging. Met een positieve `eps` wordt het doel direct teruggegeven zodra de resterende afstand kleiner is dan die waarde, handig om het bijwerken te stoppen.
- `TURN` staat voor de radiaanswaarde van een volledige omwenteling.

Functies bewaren geen afspelpositie, maken geen timers en hoeven niet ontladen te worden.

# Animasie-voortgang en demping

Bereken glyfe, posisies en deurskynbaarheid op dieselfde tydsliggaam. Voer die funksies in soos benodig; geen canvas of grafiese toestel word vereis nie.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` beperk 'n waarde tot tussen 0 en 1. As `smooth(x)` vir waardes binne daardie reeks aangeroep word, vertraag dit die verandering aan beide uiteindes.
- `progress(x, start, end)` gee lineêre voortgang terug, beperk tot 0 tot 1. `ramp` het dieselfde parameters en gee gladde voortgang terug. Wissel die begin- en eindwaardes om om omgekeerd te speel. Wanneer hulle gelyk is, spring die voortgang op daardie oomblik van 0 na 1.
- `press(x, start, end, power = 2.2)` gee 'n magteversnellende persvoortgang terug; die eerste segment begin stadig en die laaste versnel om in posisie te land. Hoe groter `power` is, hoe droër is die impak voor aansluiting.
- `settle(t, damping = 18, freq = 34)` gee 'n gedempde sinusoog-impakpuls terug ná die kontakmoment. As `t <= 0`, word 0 teruggegee; geskik om 'n klein nedersink of terugstuitering by te voeg.
- `mix(a, b, u)` interpoleer verhoudingsgewys. As die verhouding buite 0 tot 1 val, word dit in dieselfde rigting uitgestrek.
- `follow(from, to, rate, dt, eps = 0)` nader die teikenaar eksponensieel volgens die verloopseondes `dt`. Hoe groter 'n positiewe `rate` is, hoe vinniger is die opvolging. As 'n positiewe `eps` oorgedra word, word die teikenaar direk teruggegee wanneer die oorblywende afstand kleiner as daardie waarde is, wat handig is om opdaterings te stop.
- `TURN` stel 'n volle omwenteling in radiale voor.

Funksies stoor nie afspeelstatus, skep nie timers en hoef nie ontlaai te word nie.

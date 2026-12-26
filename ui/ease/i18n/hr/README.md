# Progresija i zaglađivanje animacije

Racunajte glifove, položaje i prozirnost na istoj vremenskoj crti. Funkcije uvozite po potrebi – platno ni grafički uređaj nisu potrebni.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` ograničava vrijednost na raspon od 0 do 1. Pozivom `smooth(x)` za vrijednosti u tom opsegu, promjene usporavaju na obje krajnje točke.
- `progress(x, start, end)` vraća linearnu progresiju ograničenu na raspon od 0 do 1. `ramp` ima iste parametre, a vraća zaglađenu progresiju. Zamjenom vrijednosti za početak i kraj postiže se obrnuti smjer. Kada su jednake, progresija u tom trenutku preskakuje s 0 na 1.
- `press(x, start, end, power = 2.2)` vraća napredak pritiska s potencijalnim ubrzanjem; početni dio se polagano pokreće, a završni dio se ubrzano smješta na konačno mjesto. Što je `power` veći, to je udarac prije konačnog prianjanja oštriji.
- `settle(t, damping = 18, freq = 34)` vraća prigušeni sinusni udarni impuls nakon trenutka dodira. Za `t <= 0` vraća 0; pogodan je za zbrajanje blagog tonjanja ili odskoka pri konačnom smještaju.
- `mix(a, b, u)` interpolira po omjeru. Kada omjer izlazi izvan raspona od 0 do 1, ekstrapolira se u istom smjeru.
- `follow(from, to, rate, dt, eps = 0)` eksponencijalno se približava cilju prema broju sekundi `dt`. Što je pozitivan `rate` veći, praćenje je brže. Uvođenjem pozitivnog `eps`-a, kada preostala udaljenost bude manja od te vrijednosti, cilj se vraća izravno, što omogućuje zaustavljanje osvježavanja.
- `TURN` predstavlja radijanski kut jednog punog okretanja.

Funkcije ne pohranjuju stanje reprodukcije, ne stvaraju tajmere i ne zahtijevaju odmontiranje.

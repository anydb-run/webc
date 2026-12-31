# Animacijski napredek in glajenje

Na isti časovni osi izračunajte glose, položaje in prosojnosti. Funkcije uvažate po potrebi, brez platna ali grafične naprave.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` omeji vrednost na območje od 0 do 1. Klic `smooth(x)` za vrednosti v tem območju upočasni spremembo na obeh koncih.
- `progress(x, start, end)` vrne linearni napredek, omejen na območje od 0 do 1. `ramp` ima iste parametre in vrne gladki napredek. Zamenjava začetne in končne vrednosti omogoči obrnjeno predvajanje. Ko sta enaki, napredek skoči neposredno z 0 na 1 v tem trenutku.
- `press(x, start, end, power = 2.2)` vrne napredek pritiska s pospeševanjem po potenci; začetni del se počasi začne, končni del pa pospešeno pristane. Večji kot je `power`, bolj odločno je stik pred zadetkom.
- `settle(t, damping = 18, freq = 34)` vrne dušen sinusni udarni impulz po trenutku stika. Ko je `t <= 0`, vrne 0; primerno za superpozicijo rahlega spuščanja ali odboja ob pristanku.
- `mix(a, b, u)` interpolira sorazmerno. Ko delež preseže območje od 0 do 1, se interpolacija podaljša v izvirni smeri.
- `follow(from, to, rate, dt, eps = 0)` glede na potekle sekunde `dt` eksponentno približa cilju. Večji pozitivni `rate` pomeni hitrejše sledenje. Če se vnese pozitiven `eps`, se ko je preostala razdaljša manjša od te vrednosti neposredno vrne cilj, kar olajša ustavitev osveževanja.
- `TURN` predstavlja radijane celotnega zavoja.

Funkcije ne shranjujejo predvajalnega stanja, ne ustvarjajo časovalcev in ne zahtevajo sproščanja.

# Avanzamento dell'animazione ed easing

Calcola glifi, posizione e opacità sulla stessa linea temporale. Basta importare le funzioni necessarie, senza canvas né dispositivi grafici.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limita il valore tra 0 e 1. Chiamando `smooth(x)` su un valore in questo intervallo, la variazione rallenta alle due estremità.
- `progress(x, start, end)` restituisce un avanzamento lineare limitato tra 0 e 1. `ramp` accetta gli stessi parametri e restituisce un avanzamento smussato. Scambiando i valori di inizio e fine si ottiene la riproduzione al contrario. Quando i due sono uguali, l'avanzamento passa direttamente da 0 a 1 in quell'istante.
- `press(x, start, end, power = 2.2)` restituisce la progressione di compressione con accelerazione a potenza: avvio graduale nella fase iniziale, piazzamento accelerato nella fase finale. Maggiore è `power`, più netto è l'impatto prima del contatto.
- `settle(t, damping = 18, freq = 34)` restituisce un impulso di impatto sinusoidale smorzato dopo il momento del contatto. Per `t <= 0` restituisce 0, adatto per sovrapporre un leggero affondamento o un rimbalzo al momento della posa.
- `mix(a, b, u)` interpola in proporzione. Se la proporzione esce da 0 a 1, si estende nella stessa direzione.
- `follow(from, to, rate, dt, eps = 0)` si avvicina al target in modo esponenziale in base ai secondi trascorsi `dt`. Più grande è il valore positivo di `rate`, più rapido è l'inseguimento. Passando un `eps` positivo, quando la distanza residua è inferiore a quel valore restituisce direttamente il target, comodo per smettere di aggiornare.
- `TURN` rappresenta i radianti di un giro completo.

Le funzioni non conservano lo stato di riproduzione, non creano timer e non richiedono alcuna operazione di smontaggio.

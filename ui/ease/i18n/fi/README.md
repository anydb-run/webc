# Animoinnin edistyminen ja pehmittely

Lasketaan gliffejä, sijainteja ja läpinäkyvyyttä yhdellä ajakavalla. Importoi funktiot tarpeen mukaan — ei canvasia tai grafiikkalaitetta.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` rajaa arvon välille 0–1. Kun arvo on tällä välillä, `smooth(x)` hidastaa muutosta molemmissa ääripäässä.
- `progress(x, start, end)` palauttaa lineaarisen edistymisen, rajattu välille 0–1. `ramp` käyttää samoja parametreja ja palauttaa sujuvan edistymisen. Alku- ja loppuarvojen vaihto kääntää suuntaa. Kun alku- ja loppuarvot ovat samat, edistyminen siirtyy 0:sta 1:een heti kyseisellä hetkellä
- `press(x, start, end, power = 2.2)` palauttaa potenssin mukaisesti kiihtyvän puristusprosessin edistymisen; alkuosa on pehmeä käynnistys ja loppuosa kiihtyy lopulliseen asettumiseen. Mitä suurempi `power`, sen terävämpi liike on ennen osuman asettumista.
- `settle(t, damping = 18, freq = 34)` palauttaa vaimennetun sinimaisen iskuauksen kosketushetken jälkeen. Kun `t <= 0`, palauttaa arvon 0. Sopii päällekkäin asetettavaksi asettumisen pieniin laskeumiin tai kimmoisuuksiin.
- `mix(a, b, u)` interpoloi suhteessa. Kun suhde on 0–1:n ulkopuolella, se jatkuu alkuperäiseen suuntaan.
- `follow(from, to, rate, dt, eps = 0)` lähestyy kohdetta eksponentiaalisesti kuluneiden sekuntien `dt` perusteella. Mitä suurempi positiivinen `rate` on, sitä nopeampaa seuraaminen on. Kun positiivinen `eps` annetaan, kohde palautetaan suoraan, kun jäljellä oleva etäisyys on sitä pienempi, mikä helpottaa päivityksen lopettamista.
- `TURN` on täyden kierroksen kulma radiaaneina.

Funktio ei tallenna toistotilaa, ei luo ajastimia, eikä sitä tarvitse purkaa.

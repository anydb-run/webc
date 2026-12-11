# Minimaalinen responsiivinen arvosäiliö ja johdettu tilaus

Riippumaton, puhtaasti funktiomainen responsiivinen signaalikonteksti, joka tarjoaa tilakontekstin, johdettuja laskelmia ja sivuvaikutusten sitomisen.

## Käyttöesimerkki

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Viedyt rajapinnat

- `hook(replay = false)`：Luo modulaarinen tilausväylä `Set`-tietorakenteeseen perustuen `[on, emit]`; kun `replay` on käytössä, myöhemmin tilaavat vastaanottavat välittömästi viimeksi laukaistujen parametrien arvot.
- `val(init)`: Luo responsiivisen arvon ja palauttaa `[get, set, sub]`. Jos arvo ei muutu, ilmoitus ohitetaan automaattisesti `Object.is`-vertailulla
- `calc(dep_li, fn)`: Laskee johdetun arvon riippuvuussignaalien luettelon perusteella ja palauttaa `[get, unmount, sub]`
- `bind(src, fn)`: Suorittaa kutsufunktion välittömästi kerran ja tilaa muutokset. Palauttaa tilauksen purkamiseen tarvittavan funktion

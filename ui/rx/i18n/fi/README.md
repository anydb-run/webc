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

- `hook(replay = false)` palauttaa `[on, emit]`. Sama takaisinkutsu rekisteröidään vain kerran, vaikka sitä tilataan toistuvasti. Kun `replay` on käytössä, uusi tilaaja saa välittömästi viimeisimmän laukaisun argumentit
- `val(init)`: Luo responsiivisen arvon ja palauttaa `[get, set, sub]`. Jos arvo ei muutu, ilmoitus ohitetaan automaattisesti `Object.is`-vertailulla
- `calc(dep_li, fn)`: Laskee johdetun arvon riippuvuussignaalien luettelon perusteella ja palauttaa `[get, unmount, sub]`
- `bind(src, fn)`: Suorittaa kutsufunktion välittömästi kerran ja tilaa muutokset. Palauttaa tilauksen purkamiseen tarvittavan funktion

## Valinnaisten takaisinkutsujen rekisteröinti ja purku

`setter(apply)` luo rekisteröintifunktion yhden vaihtoehdon tai yhdessä korvattavan takaisinkutsuryhmän rekisteröimiseen, esimerkiksi `let onError` ja `const setOnError = setter((fn) => (onError = fn))`. Kun `setOnError(fn)` kutsutaan, se palauttaa kyseisen rekisteröinnin purkufunktion. Jos sama funktio asetetaan uudelleen, vanhaa purkufunktiota ei poisteta. `setOnError(null)` tyhjentää takaisinkutsun. Monien parametrien rekisteröinnissä `apply` vastaanottaa kaikki parametrit alkuperäisessä järjestyksessä, ja purkuaikana koko ryhmä tyhjennetään.

## Yksittäisen kutsun vaihtoehdot

`optionsNew(define, defaults)` luo jokaiselle kutsulle erilliset vaihtoehdot. `define(update)` palauttaa nimettyjä asetustapoja kuvaavan ryhmän, ja `update` päivittää nykyisen instanssin sekä palauttaa sen. Käyttöesimerkit löytyvät kohdista [Markdown-renderöinti](https://webc.site/zh/ui/markdown).

## Välilehtien välinen lähetys

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` käyttää selaimen natiivia `BroadcastChannel`-mekanismia. `post(data)` lähettää viestin saman lähteen ja saman nimen omaaville kanaville muihin instansseihin. Tämä instanssi ei vastaanota itse lähettämäänsä viestiä. `on(fn)` palauttaa purkufunktion, ja `close()` sulkee kanavan.

# Sivuston pyynnön määrittely

Kun lähetetään vain HTTP-pyyntöjä, suorita `webc add net` ja määritä sivusto komennolla `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` hyväksyy vain täydellisen HTTP- tai HTTPS-osoitteen merkkijonon. Jokaisessa pyynnössä lähetetään vain polku, joka alkaa yhdellä `/`-merkillä, esimerkiksi `apiUrl('/user')`. Jos osoitetta ei ole määritetty, kutsu aiheuttaa virheen.
- `setFetch(fn)` syöttää mukautetun siirtotoiminnon `(url, init) => Promise<Response>`. `langFetch` lisää kieliohjeen ennen lähettämistä.
- `setOnError(fn)`-kutsun palautustoiminto vastaanottaa HTTP-pyynnön osoitteen sekä tilakoodin tai virheobjektin. Palautusarvoa ei tarvita. Aktiivinen keskeytys ei käynnistä virhekutsua.

## HTTP-rajapinnan palautusarvot

`apiUrl(path)` palauttaa yhdistetyn täydellisen osoitteen merkkijonon. Kaikki seuraavat pyyntötoiminnot ottavat vastaan `(path, init?)` ja lähettävät oletusarvoisesti todennustiedot sekä nykyisen kieliohjeen. Tulokset luetaan `await`-avainsanalla.

- `fReq` palauttaa alkuperäisen `Response`-objektin, josta voidaan lukea vastausohjeita tai virtaa.
- `fTxt` palauttaa pelkkäksen merkkijonon; tyhjä sisältö palauttaa tyhjän merkkijonon.
- `fJson` palauttaa jäsennetyn JSON-arvon; tyhjä sisältö palauttaa `undefined`, ja virheellinen muoto heittää jäsennyspoikkeuksen.
- `fBin` palauttaa `Uint8Array`-tietueen, joka soveltuu binääridatan, kuten CAPTCHA-tietojen, lukemiseen.
- `fRaw` palauttaa `[status, bytes]`, jotka ovat vastaavasti numeerinen tilakoodi ja `Uint8Array`-tietue. Se ohittaa yhtenäisen HTTP-tilatarkastuksen ja virhekutsut; verkkopoikkeukset heitetään suoraan.

Neljä ensimmäistä toimintoa käyttävät samaa `fReq`-virheenkäsittelyä. Verkkopyynnön epäonnistuessa alkuperäinen virhe heitetään. Tilat 2xx, 0, 301 tai 304 palauttavat vastauksen; muut tilat käynnistävät virhekutsun ja heittävät alkuperäisen `Response`-objektin.

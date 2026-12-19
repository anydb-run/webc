# Vahvistuskoodin liittäminen hix-pyyntöihin

[hix](https://crates.io/crates/hix) -projektin Rust-takapää käyttää [hix_captcha](https://crates.io/crates/hix_captcha) -kirjastoa vahvistuskoodipyyntöjen käsittelyyn ja [captcha_verify](https://crates.io/crates/captcha_verify) -kirjastoa tehtävien luomiseen ja tarkistukseen. Etupäässä komennon `webc add Captcha.hix` suorittaminen asentaa vahvistuskoodikomponentin sekä sen verkko-riippuvuudet.

## Paikallinen esittely

Hix-repositorion `demo`-hakemistossa suoritetaan komento `./build.sh` ja sen jälkeen `PORT=18762 ./target/debug/hix_demo`. Tämän sivun interaktiivisessa esittelyssä noudetaan todellinen tehtävä pyynnöllä `POST /captcha` ja näytetään tehtäväkuvan mitat sekä WebP-tiedoston koko. Kun kaikki kohdat on valittu, kutsutaan `todo.verify`, jonka Rust-takapää tarkistaa. Väärä vastaus tuottaa uuden tehtävän, mutta tehtäväluettelon tiedot säilyvät ennallaan.

Jos haluat kokeilla vain selaimessa, avaa [Captcha](https://webc.site/zh/ui/Captcha) -komponentin offline-esittely.

## Verkkosivuston laajuiset oletusasetukset

Suoritettu komento `webc add api` ja sen jälkeen kutsu [init(url)](https://webc.site/zh/ui/api). Tiedosto `ui/Captcha.hix/default.js` on jo yhdistetty vahvistuskoodin ponnahdusikkunaan. Se vastaa ainoastaan tehtävien noutokutsin määrittämisestä; sovitin palauttaa vastauksen alkuperäiselle RPC-kutsulle.

Vahvistusta vaativat pyynnöt asetetaan jonoon järjestyksessä. Ponnahdusikkuna avataan ja vahvistuskoodikomponentti ladataan vasta kullekin pyynnölle vuoron tultua; odotusajana näytetään teksti `Load`. Pyyntö peruutettaessa tai sivusto kirjautettaessa ulos vanhentunut vahvistuskoodikomponentti ei liitetä järjestelmään.

## Vahvistuskoodin erillinen käyttöönotto

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Tehtävien noudon mukauttaminen

Muokkaa tiedostoa `ui/Captcha.hix/default.js`. Kutsu `init(fetchChallenge)` rekisteröi tehtävien noutokutsin ja palauttaa poistokutsun. Oletusarvoinen `load(signal)`-kutsu vastaanottaa `AbortSignal`-merkin ja palauttaa `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Liukuvien pisteiden valinta

Oletusarvolla kukin tehtävä suoritetaan yhdellä kierroksella. Komponentti toistaa palvelimelta saadun animaation WebP-muodossa suoraan selaimessa ja näyttää järjestyksessä kolme vihjeikonia. Kun käyttäjä on valinnut kaikki kohdat, sovitin koodaa tehtävän tunnisteen ja alkuperäiskuvan koordinaatit vastaukseksi ja yrittää nykyistä kutsua uudelleen. Tehtävän vaihtaminen vapauttaa aiemman animaation ja vihjekuvan väliaikaiset osoitteet.

## Tehtävien noudon ja lähetyksen tulokset

- Pyyntö `POST /captcha` palauttaa hix-muotoisen binääritehtävän vastauksen kappaleena. Sovitin dekoodaa sen muotoon `[seed, round_li, width, height]` ja luovuttaa sen [Captcha](https://webc.site/zh/ui/Captcha) -komponentille. Pyyntö epäonnistuessaan heittää virheen.
- Kutsu `send(answer)` käyttää koodattua vastausta alkuperäisen RPC-kutsun uudelleenyritykseen. Jos vahvistuskoodi ilmenee uudelleen, palautetaan tehtävän bittit; tyhjä bittitaulukko tarkoittaa, että tehtävä on haettava alusta. Palautusarvo `true` ilmoittaa vahvistuskoodiprosessin päättyneen, ja alkuperäisen RPC-kutsun liiketulos tai virhe välitetään edelleen alkuperäiselle kutsujalle.
- Tavallisessa tai suoratoistopyynnössä ponnahdusikkuna avautuu automaattisesti, kun ensimmäinen ruutu sisältää arvon `STATE_CAPTCHA`. Jos tehtävä on jo saatavilla, se näytetään suoraan; uusi pyyntö osoitteeseen `POST https://api.example.com/v1/captcha` tehdään vain, jos tehtävää ei ole tai käyttäjä napsauttaa uudelleenlatausta.
- Asiakasohjelma yrittää alkuperäistä kutsua erikseen ja kirjoittaa vastauksen pyyntökappaleen kenttään `extra_li` tyypillä `EXTRA_CAPTCHA_ANSWER`. Vastaus käytetään suoraan binäärimuodossa, ja muut laajennukset säilyvät ennallaan. Väärän vastauksen jälkeen samaan ponnahdusikkunaan vaihdetaan uusi tehtävä. Kun vahvistuskoodi on tarkistettava ennen liiketietopyynnön lähettämistä, kutsutaan `reqCap` tai `streamCap`.
- Useat pyynnöt avaavat ponnahdusikkunat järjestyksessä, ja kukin lähettää oman vastauksensa. Kun ponnahdusikkuna suljetaan, siihen liittyvä pyyntö päättyy virheeseen `AbortError`. Ennen sivuston vaihtoa kutsutaan `unset()`, joka sulkee ponnahdusikkunan, peruuttaa jonon ja poistaa määrityksen käytöstä.

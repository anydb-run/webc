# Liikkuvan valon valintaturvakoodi

Noudata yllä olevien ohjeiden järjestyksessä liikkuvaan tähtipilveeseen napsautettavia kolmea muotoa. Jo merkinnän saaneen numeron napsautus peruuttaa kyseisen napsautuksen ja kaikki sen jälkeiset. Napsauta uudistuspainiketta vaihtaaksesi tehtävän.

Suorita `webc add Captcha` asentaaksesi komponentin, joka tarjoaa tehtävän ja tarkistustuloksen takaisinkutsun kautta. Käytettäessä [hix](https://crates.io/crates/hix) -taustapalvelinta, suorita `webc add Captcha.hix` suoraan. Katso [turvakoodin liittäminen](https://webc.site/zh/ui/Captcha.hix).

## Oletusliitäntä

Kun koko sivuston pyynnöt on alustettu [api](https://webc.site/zh/ui/api) -rajapinnan avulla, `Captcha.hix/default.js` hakee tehtävän automaattisesti, avaa [Box](https://webc.site/zh/ui/Box) -ikkunan ja yrittää alkuperäisen pyynnön uudelleen vastauksen avulla. Sivulle ei enää tarvitse luoda ponnahdusikkunaa eikä rekisteröidä lähetystoimintoa.

## Erillinen liitäntä

Tehtävän hakeminen ja lähettäminen ovat molemmat pakollisia toimintoja, ja jokainen tarkistus alustetaan itsenäisesti.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Tehtävän haku- ja tarkistusfunktioiden palautusarvot

Molemmat takaisinkutsut voivat palauttaa taulukon joko suoraan tai asynkronisesti. Vakiot tuodaan moduulista `./ui/Captcha/_.js`.

- `load(signal)` palauttaa tehtävän muodossa `[seed, round_li, width, height]`. `seed` on tehtävän tunniste, joka lähetetään takaisin muuttumattomana lähetysvaiheessa. Leveys ja korkeus perustuvat alkuperäisen kuvan pikselimittoihin.
- `round_li` sisältää kussakin kierroksessa arvon `[kind, hint_li, image]`. Valintatehtävän `kind` on `KIND_ICON` (numero 1). `hint_li` sisältää SVG Blob -arvot napsautusjärjestyksessä, ja napsautusten lukumäärä on `hint_li.length`. `image` on animaation WebP Blob -arvo.
- `submit(seed, click_li, signal)` vastaanottaa kierroksittain yhdistetyt alkuperäisen kuvan koordinaatit `[[x, y], ...]`. Onnistuneessa tarkistuksessa palautetaan `[PASS]`. Väärä vastaus palauttaa `[RETRY]`, jolloin komponentti kutsuu `load`-funktiota uudelleen. Palautettaessa `[RETRY, next]` seuraava tehtävä näytetään suoraan. `next`-arvon muoto on sama kuin `load`-funktion palautusarvo.
- Pyynnön poikkeustilanteessa virhe heitetään, ja yhä kiinnitetyn komponentin kolmen sekunnin odotuksen jälkeen haetaan uusi tehtävä. Molemmat takaisinkutsut vastaanottavat `AbortSignal`-objektin, joka keskeyttää käynnissä olevan pyynnön komponentin irrotettaessa.

## Kiinnittäminen ja ponnahdusikkuna

- `mount(dom, onDone?, challenge?)` palauttaa irroitusfonction. Onnistumisen jälkeen kutsutaan `onDone()`.
- `open(signal?, challenge?, dom?)` avaa liitetyn ponnahdusikkunan ja palauttaa `true` onnistumisen jälkeen. Suljettaessa tai keskeyttäessä palautetaan `false`. Mukana voidaan välittää jo olemassa oleva tehtävä ja määritetty ponnahdusikkunan sisältöelementti.
- Sisäänrakennetussa käytössä käytetään muotoa `const unmount = mount(dom, onDone)` ja sivulta poistuttaessa kutsutaan `unmount()`.
- Jos tarvitaan vain sisäänrakennettu käyttö, voidaan käyttää myös oletusvientia `Captcha(dom, load, submit, onDone?, challenge?)`, jossa tehtävän haku- ja lähetystoiminnot välitetään sijainnin mukaan.
- Kun välitetään jo dekoodattu `challenge`, ensimmäinen tehtävän haku voidaan ohittaa.

## Paikallinen esittely

Esittely lataa staattiset tiedostot sivuston `/captcha/`-hakemistosta ja suorittaa palvelimen kanssa yhteisesti käytettävän Rust-koodin Web Workerissa. Asettelu, hiukkasten piirtäminen, animaation WebP-koodaus ja valintatarkistus toteutetaan kokonaan selaimessa ilman yhteyttä liiketoimintaratkaisun rajapintoihin.

Sisäänrakennettu versio ja ponnahdusikkuna säilyttävät kumpikin oman nykyisen tehtävänsä. Uudistaminen korvaa vanhan tehtävän, ja virheellinen vastaus tai vanhentunut tehtävä synnyttää uuden. Ponnahdusikkunan sulkeminen tai komponentin irrottaminen lopettaa siihen liittyvän Workerin.

Päivitäessä esittelyä suoritetaan `captcha_verify`-hakemistossa `./wasm.sh` ja `bun tests/wasm.js`, ja kopioidaan `npm/`-hakemiston `captcha_verify.js` sekä `captcha_verify_bg.wasm` yhdessä sivuston `public/captcha/`-hakemistoon.

Varsinaisessa käyttöönotossa palvelin generoi tehtävän ja tarkistusvastauksen, ja selain toistaa vastaanotetun animaation suoraan. Komponentti muuntaa tehtäväkuvan alueen perusteella alkuperäisen kuvan koordinaatit; skaalaus tai rivinvaihto ei huomioi ohjearkkoa napsautuskohtien laskennassa.

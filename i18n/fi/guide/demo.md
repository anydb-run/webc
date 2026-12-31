# Esittelykirjoittelu- ja vianmääritysohje

Jokainen komponentti sisältää itsenäisen esikatselun kansiosta `ui/<Comp>/demo/`, joten taustajärjestelmän alkuosaa ei tarvita ja komponentit toimivat useilla kielillä. Tämä helpottaa itsenäistä vianmääritystä ja selainautomatisoituja hyväksyntätestejä.

## 1. Esittelykirjoitteluohjeet (`ui/<Comp>/demo/`)

- Käynnistystiedosto `demo/_.js` vie ulos puhtaan funktion `(dom) => unmount`. Poistamisen yhteydessä komponentti tyhjennetään komennolla `$unRoot(wrap, [...])`, samoin `i18n`-tilaukset ja DOM-noodit.
- Esittelyn teksti kirjoitetaan tiedostoon `demo/i18n/zh/_.nt` ja päivitetään paikalla komennolla `$i18n` (luonnollisen kielen merkkijonojen kovakoodaaminen on kielletty, eikä komponentin omia `_.nt`-tiedostoja saa käyttää rajat ylittäen, jos `demo/i18n/`-kansiota ei ole).
- Yleisten säilytyslohkojen asettelussa käytetään ensisijaisesti komponentteja [ui/_demo](../../../ui/_demo/_.js) (kuten `DemoRow`, `DemoCol` ja `DemoMsg`). Komponenttiesittelyn omat tyylit kirjoitetaan tiedostoon `demo/_.styl`. Esittelykäyttöön tarkoitettuja välejä, taustoja tai kehystyksiä ei saa siirtää komponentin omaan `_.styl`-tiedostoon.
- Tiedostossa `demo/_.styl` ei saa käyttää komentoja `@import '../_.styl'` eikä komponenttien välistä `@import`-tuontia. Esiteltävä komponentti ja sen riippuvuudet tuodaan JS:llä `import`-komennolla.
- Esitä keskeiset tilat ja tyypilliset käyttäjätoimet simuloitujen tietojen avulla välttäen toistuvia ja turhia elementtejä:
  - Esittelyssä ei saa toistaa komponentin nimeä, kirjoittaa pitkiä esittelykappaleita eikä lisätä kielienvaihtopainikkeita, joilla vaihdetaan kieliä kuten "kiina / englanti"
  - Sivuston yläpalkki integroi jo [I18n](../../../ui/I18n/). Kun yksittäistä komponenttia vianmääritetään komennolla `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) lisää automaattisesti globaalin kielenvaihtimen sivuston oikeaan yläkulmaan
  - Modaalipopup-tyyppiset komponentit (kuten [Box](../../../ui/Box/)) käynnistyvät painikkeen napsautuksesta. Niitä ei saa näyttää automaattisesti komponentin liitännän yhteydessä niin, että ne peittävät koko sivun

## 2. Paikalliset vianmäärityskomennot

- Käynnistä koko kirjaston esittelysivuston esikatselu (uudet tai muokatut `ui/`-komponentit ja termit rakentavat indeksin uudelleen ja päivittävät sisällön automaattisesti):

```sh
bun dev
```

- Käynnistä yksittäisen komponentin eristetty esikatselu (tukee HMR:ää ja termien kuumapäivitystä):

```sh
bun dev Copy
```

- Avaa selainohjelmassa osoite `http://127.0.0.1:3000` (käytä osoitetta `127.0.0.1` eikä `localhost`).

## 3. Selaimen hyväksyntäluettelo

- Tarkista, ettei konsolissa tai verkkopyynnöissä esiinny 4xx-/5xx-virheitä tai skriptipoikkeamia.
- Kummallakaan näytölkäisellä, työpöydällä (`1280x800`) tai mobiilissa (`390x844`), ei saa esiintyä vaakasuuntaista vierityspalkkia tai ylityksiä.
- Kun kieltä vaihdetaan (esimerkiksi kiinasta, englannista, japanista tai arabiasta RTL-näkymään), esittelyn otsikko, painikkeet ja tilatekstit päivittyvät paikalla ja synkronoidusti.
- Välilehdet, pudotusvalinnat, pop-upien avaaminen ja sulkeminen Esc-painikkeella tai peitteellä, kopiointipalautteet, hakusuodatus sekä näppäimistönavigaatio toimivat normaalisti.
- Korttiluettelot, syöttökentät, koodiruudut ja kuvakepainikkeet ovat reunustiltaan kohdistettuja, eikä tekstiä puristeta tai jaeta riville.

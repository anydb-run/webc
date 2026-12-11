# Esittelyn kirjoittamisen ja vianmäärityksen ohje

Jokainen komponentti sisältää oman itsenäisen esikatselun hakemistossa `ui/<Comp>/demo/`, toimii ilman backendia ja etukäteen määritettyjä linkityksiä sekä tukee useita kieliä, mikä helpottaa itsenäistä vianmääritystä ja selainautomatisoituja hyväksyntätestejä.

## 1. Esittelyn kirjoittamisohjeet (`ui/<Comp>/demo/`)

- Käynnistystiedosto `demo/_.js` tuottaa puhtaan funktion `(dom) => unmount`. Poistamisen yhteydessä komponentti, `i18n`-tilaukset ja DOM-polut puhdistetaan komennolla `$un([...], () => $rm(dom, wrap))`.
- Esittelyn teksti kirjoitetaan tiedostoon `demo/i18n/zh/_.nt` ja päivitetään paikalla `$i18n`:n avulla (luonnollisen kielen merkkijonojen kovakoodaaminen on kielletty, eikä komponentin omia `_.nt`-tiedostoja saa käyttää poikkitieteisesti, jos `demo/i18n/`-hakemistoa ei ole).
- Yleisten säiliöiden asettelussa käytetään ensisijaisesti komponentteja [ui/_demo](../../ui/_demo/_.js) (kuten `DemoRow`, `DemoCol` ja `DemoMsg`). Komponentin esittelyyn tarkoitettu erillinen tyylittely kirjoitetaan tiedostoon `demo/_.styl`. Esittelykäyttöön tarkoitettuja välejä, taustoja tai reunuksia ei saa siirtää komponentin omaan `_.styl`-tiedostoon.
- Tiedostossa `demo/_.styl` ei saa käyttää `@import '../_.styl'`-komentoa eikä komponenttien välistä `@import`-komentoja. Esiteltävä komponentti ja sen riippuvuuskomponentit tuodaan JS:n `import`-komentoilla.
- Esitä keskeiset tilat ja tyypilliset käyttötoiminnot simuloituilla tiedoilla välttäen toistuvia ja turhia elementtejä:
  - Esittelyssä ei saa toistaa komponentin nimeä, kirjoittaa pitkiä esittelykappaleita eikä lisätä kielen vaihtopainiketta muodossa «kiina / englanti»
  - Sivuston yläpalkki integroi jo [I18n](../../ui/I18n/). Kun yksittäistä komponenttia vianmääritetään komennolla `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) lisää automaattisesti globaalin kielenvaihtimen oikeaan yläkulmaan
  - Modal-popp-up -tyyppiset komponentit (kuten [Box](../../ui/Box/)) käynnistyvät painikkeen napsautuksesta. Niitä ei saa näyttää automaattisesti komponentin liitännän yhteydessä niin, että ne peittävät koko sivun

## 2. Paikalliset vianmäärityskomennot

- Käynnistä koko kirjaston esittelysivuston esikatselu (uusien tai muokattujen `ui/`-komponenttien ja käännösten yhteydessä indeksi rakennetaan uudelleen ja päivitykset toteutetaan kuumana):

```sh
bun dev
```

- Käynnistä yksittäisen komponentin eristetty esikatselu, joka tukee HMR:ää ja käännösten kuumaa päivitystä:

```sh
bun dev Copy
```

- Avaa esikatselu selaimessa aina osoitteesta `http://127.0.0.1:3000` (käytä osoitetta `127.0.0.1` eikä `localhost`).

## 3. Selaimen hyväksyntälista

- Tarkista, ettei konsolissa tai verkkopyynnöissä esiinny 4xx-/5xx-virheitä tai skriptipoikkeamia.
- Ei pöytäkoneella (`1280x800`) eikä mobiililaitteella (`390x844`) saa esiintyä vaakasuuntaista vierityspalkkia tai sisältöä näytön ulkopuolella.
- Kun kieltä vaihdetaan (esimerkiksi kiinasta englantiin, japaniin tai arabian kieleen RTL-asetuksella), esittelyn otsikko, painikkeet ja tilatekstit päivittyvät paikallaan synkronisesti.
- Välilehdet, pudotusvalinnat, pop-upien avaaminen ja sulkeminen Esc-painikkeella tai peitteellä, kopiointipalautteet, hakusuodatus sekä näppäimistönavigaatio toimivat oikein.
- Korttiluettelot, syöttökentät, koodilaatikot ja kuvakepainikkeet ovat reunustiltaan kohdistettuja, eikä tekstiä puristeta tai jaeta riville.

# webc

Rahmepankiton funktionaalinen komponenttiryhmä ja käännöstyökaluketju Web- ja Lynx-alustojen välillä.

Jokainen komponentti sijaitsee omassa kansissaan, jossa ovat lähtökoodi, tyylit, kielikäännökset ja esikatselun sisäänkäynti. Käännösvaihe tukee nollan npm-riippuvuuden, suoraan ladataavan ja muokattavan tai online-URL:sta `import`attavan alkuperäisen ESM-tuotoksen.

Pohjautuu [oxc-parser](https://www.npmjs.com/package/oxc-parser):iin, joka kirjoittaa `$i18n`-kutsut käännösaikana uudelleen kielipakettien paikkaindeksi-pohjaiseksi luettavaksi; kielenvaihto päivittää käyttöliittymän tekstit paikan päällä ilman sivun uudelleenlatausta.

Kehitysvaiheessa kielikäännökset ladataan komponenttitasolla tarpeen mukaan ja tuetaan kuumia päivityksiä; itsenäiset julkaisupakit lataavat vastaavat kielet komponenttitasolla tarpeen mukaan; koko sivuston käännös yhdistää kielikohtaisesti sisältöä hashitettuihin tiedostoihin, ja tulokset voidaan valinnaisesti ladata objektivarastoon tai kirjoittaa paikalliseen kansioon.

## Asennus

Asenna komentorivityökalu globaalisti (vaatii ensin [Bun](https://bun.sh/):in asennuksen):

```sh
bun i -g @webc.site/cli
```

## Käyttö

Luo komponentti, käynnistä esittelysivuston esikatselu, käännä itsenäiset komponenttipakit kahdessa vaiheessa ja lataa ne käyttäjäprojektiin:

```sh
# Luo uusi komponenttirakenne
webc new Alert

# Käynnistä kaikkien komponenttien esittelysivuston esikatselu
webc dev

# Käynnistä yksittäisen komponentin eristetty debuggaus (valinnaisesti avaa Lynx-debugging-virtaus)
webc dev Copy --lynx

# Vaihe 1: Rakenna lueteltavat, npm-riippuvuuksista vapaat ladataavat komponentit hakemistoon dist/dl
webc dl

# Vaihe 2: Rakenna dist/dl-pohjalta kaksikerroksinen paketti (online-URL-viittaukset + npm-julkaisu) hakemistoon dist/pub
webc pub

# Lataa komponentit ja niiden riippuvuudet CDN:stä tai paikallisesta hakemistosta hakemistoon src/ui ilman npm:ää (ei muuteta package.json-tiedostoa)
webc add Copy Toast -o src/ui

# Rakenna koko sivuston tuotantoresurssit ja sisältöhahtuilla varustetut kielipaketit
webc build --target all
```

Tuo toisen vaiheen rakennustuotteet myös suiraan selaimessa tai front-end-koodissa online-URL:n kautta:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakkausrakenne

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Komentorivityökalu, joka yhdistää ohjelmistoskeletin, virheenkorjauksen, käännöksen, kaksivaiheisen rakennuksen, npm-vapaan latauksen ja koko sivuston pakkaamisen
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n`-abstraktin syntaksipuun kääntäjä, tuontiriippuvuuksien skanneri ja `.nt`-kielipakettien käännöstarkistaja
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Monikielisen tilan hallinta, globaali instanssien välinen yhteysväylä, välilehtien välinen lähetys ja kummankin päädyn ajonaikainen lataaja
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：Web- ja [Lynx](https://lynxjs.org/)-rakennusasetukset yhdiksi tuova [Rsbuild](https://rsbuild.dev/)-laajennus ja esittelysivuston väliviimeistys
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：Primitiivit selaimen natiiviseen elementinhallintaan, tyylien injektointiin, tapahtumien sitomiseen, leikepöytään ja virtuaalisiin vierintäpalkkeihin
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI:iin perustuvat kaksipuoliset solmun alkeisoperaatiot ja pää- sekä taustajänteen kaksijäntinen silto
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistinen puhtaasti funktionalinen reaktiivinen arvoastin ja johdetut tilausalkeisoperaatiot

## Komponenttihakemisto

Jokainen komponentti sijaitsee hakemistossa `ui/<komponenttinimi>/` ja sisältää itsenäisesti kaikki ajonaikaan ja dokumentaatioon liittyvät resurssit:

- `_.js`: komponentin pääsivulintu, vie kiinnitysfunktion `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/)-tyylit, jotka kirjoitetaan komponentin juuriluokan alueelle, ei suoriteta `@import`-tuonnit eri komponenttien välille
- `i18n/<kieli>/_.nt`: yhden tason tasaiset avain–arvo-muotoiset erittelyt, tukee [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) -mallien interpolointia
- `i18n/<kieli>/README.md`: komponentin dokumentaatio, ensimmäisen rivin otsikko käytetään esittelysivun hakemiston tiivistelmänä
- `demo/`: itsenäinen esikatselun pääsivu, jätetään automaattisesti huomioimatta, kun rakennetaan itsenäinen latauspaketti

## Sisäiset komponentit

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): tarrat ja monirivinen kuvaus sisältävä astin kortti
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): yhdellä napsautuksella kopiointi-nappula, sisältää tilaviestit ja automaattisen palautuksen
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): putoava kielenvalitsin
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): alustojen yli toimiva mukautettu leijuvat vierityspalkit sisältävä astin
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): tilojen vaihtoon tarkoitettu välilehtipaneeli
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): yläreunassa näytettävä kevyt ilmoitus; tukee automaattista sulkemista, jonon korvausta ja lopettamista Esc-näppäimen painalluksella

## Käännösasetukset

Kun komento `webc tran` suoritetaan tai `--tran`-valitsin annetaan rakennuskomentoon, `.nt`-sanastot ja dokumentaatio käännetään [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk):n avulla.

Esimerkki `i18n.nt`-tiedostosta varaston juuressa:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: käännöksen skannattavien hakemarien wildcard
- `from`: lähtökielen koodi
- `to`: kohdekielten koodilista; jos jätetään pois, käännetään kaikki työkalun sisäänrakennetut kohdekielet

Alipakettien rajapintakuvausten ja komentojärjestelmän täydellisen parametrilistan löytyy [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli):n dokumentaatiosta.

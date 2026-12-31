# Komponentinkehitysprosessi

Nelikerroksinen komponenttien uudelleenkäyttöarkkitehtuuri ja kehityskierto.

## 1. Tasoittelu ja yhteisen koodin uudelleenkäyttö

- Alustan primitiivikerros [pkg/](../../../pkg/): sisältää kääntäjän, ajonaikaiset primitiivit ja rakennustyökalut; ei sisällä visuaalisia teemoja tai liiketoimintalogiikkaa.
- Puhtaasti JS-työkalukerros (`ui/<name>/`, camelCase-nimellä, kuten [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): sisältää komponenttien välillä yhteiskäytössä olevia puhtaita JS-käyttäytymisiä ja työkalulogiikkaa; ei sisällä tiedostoja `_.styl` tai kansioita `demo/`. Voidaan tuoda ensiluokkaisina moduuleina komennolla `webc add` tai CDN:n kautta yksittäistiedostotuontina; esittelysivustolla luokitellaan käyttötarkoituksen mukaan esimerkiksi luokkiin »puhtaat skriptit« tai »pyynnöt ja reititys«.
- Perustyylien komponenttikerros (`style`-luokka, CamelCase-nimennös): esimerkiksi [Lg](../../../ui/Lg/) (muotoilutunnukset ja lasimateriaali), [Bg](../../../ui/Bg/) (saumaton taustakangas), [Btn](../../../ui/Btn/) (yhdenmukainen painikejärjestelmä), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js`-tiedostossa ei ole lainkaan JS-vientejä, vaan se tukee ainoastaan omien `_.styl`-tiedostojen ja perustyylien komponenttien sivuvaikutusimportit
- Interaktiivinen ja sisällön komponenttitaso (`ui`-luokat, PascalCase-nimikkeet): uudelleenkäyttää perustyylikomponentteja ja puhtaita JS-työkalumoduuleja, vie puhtaan funktiorajapinnan ja palauttaa irrotuskäsittelyn tai hallintakokoelman (useankäsittelytuplessa `unmount` viimeisenä, 4 tai useampi palauttaa nimetyn objektin)
- Esittelysivuston kokoelmataso [site/](../../../site/): säilyttää sivun konfiguraation [site.nt](../../../site/site.nt), Pug-rungon ja sisääntulokomennon; yleiset interaktiot, primitiivit ja typografia siirretään kokonaan `ui/`- tai `pkg/`-hakemistoon
- Jaettu demo-asettelu [ui/_demo/](../../../ui/_demo/): alaviivalla alkava kansio sisältää komponenttien `demo/`-kansioissa yhteiskäytössä olevia esimerkkidataa generoivia funktioita ja yleisiä asettelutyylejä (kuten `.DemoRow`, `.DemoCol`, `.DemoMsg`). Käännös- ja jakeluprosessi sivuuttaa automaattisesti alaviivalla alkavat kansiot.

## 2. Kahvelirakenne ja hakemistosuunnittelu

- Ennen uuden komponentin luomista tarkista [ui/](../../../ui/)-hakemiston olemassa olevat komponentit ja [komponenttindeksi](../README.md#内置组件); uudelleenkäytettävät perustaidot otetaan käyttöön tai laajennetaan ensin.
- Skriptirunko päivittyy automaattisesti [komponenttiryhmän](../../../site/compGroup.js) mukaisesti. CamelCase-työkalut sijoitetaan `cat_js`-ryhmään ja PascalCase-komponentit `cat_ui`-ryhmään. Olemassa olevan ryhmän voi myös määrittää `--cat`-parametrilla. Suorita `bun new motionCurve` repositorion juurikansiossa luodaksesi CamelCase-puhdas skriptikomponentin. Skriptirunko luo vain `_.js`-tiedoston ja `i18n/zh/README.md`-tiedoston. Korvaa esimerkkifunktio ja testaa erillistä tuontia sekä todellista käyttökutsua erikseen. Voit käyttää referenssinä [ease](../../../ui/ease/)- ja [textSegment](../../../ui/textSegment/)-komponentteja.
- Styyliä ja demoa sisältävät komponentit nimetään UpperCamelCase-muodossa; suorita seuraava komento luodaksesi koko hakemistorakenteen.

```sh
bun new Alert
```

- Hakemistorakenteen sopimus:
  - `ui/<Comp>/_.js`: komponentin sisääntulopiste
  - `ui/<Comp>/_.styl`: komponentin tyylitiedosto
  - `ui/<Comp>/demo/`: itsenäinen esikatselupiste ja `demo/i18n/zh/_.nt`-esittelysanastotiedosto (`dl`/`pub` ja `add` ohittavat automaattisesti)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentin kiinankieliset termit (vain komponentin ydinosaan liittyvät tekstit)
  - `ui/<Comp>/i18n/zh/README.md`: komponentin kiinankielinen tietoaakirja
  - `ui/<Comp>/svg/`: komponentin omat SVG-ikonit (luodaan tarvittaessa)

## 3. Komponentin logiikan kirjoittaminen (`ui/<Comp>/_.js`)

- Ennen kehitystä lue [JS-koodistandardi](../../../skill/js.md) (puhtaat funktiot ilman `class`-avainsanaa, nuolifunktiot, yhdistetyt `const`-määrittelyt, listamuuttujat päättyvät `_li`-päätyykseen, englanninkieliset kommentit).
- Solmut, kyselyt ja siivous: perusrakenteet tuodaan yhtenäisesti [dom](../../../ui/dom/)-moduulista (`../dom/_.js`):
  - Astiat ja tagit: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Toiminnot ja kyselyt: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Tapahtumat ja purkaminen: `$on`, `$esc`, `$root`, `$un` (yhdistää useita purkaminen-funktioita ja varmistaa idempotentin siivouksen), `$unPush` (kerää vain funktiotyyppiset valinnaiset purkaminen-käsittelijät)
- Suoraa `document.createElement`-kutsua ei saa käyttää; dynaamisten listojen tytäsolmuihin puhdistettaessa tai korvattaessa käytä `$rm`- tai `$clear`-primitiivia, älä luota `.textContent = ''`-menetelmään, jotta selain- ja headless-testiympäristöjen toiminta pysyy samana.
- Komponentit eivät saa lähettää suoria liiketoimintapyyntöjä. Vaadittavat rajapinnat välitetään sijoittomasti `init(load, submit)`:lle, ja saman valinnaisen toiminnon kutsutavat välitetään sijoittomasti kerralla `setXxx(a, b, c)`:lle, jolloin ne rekisteröidään ja rekisteröinnin peruutetaan kokonaisuutena. Demot tarjoavat paikallista dataa, ja tuotantoympäristössä pyyntökutsutavat injektoidaan itsenäisesti. Kokonaisesimerkki: [Komponentin kehitysopas](../../../skill/webc.md).
- Komponenttien, jotka hyväksyvät ulkoisia luetteloita tai tunnisteita, on tuettava lataajaa `(lang) => ...` tai tarjottava paikan päällä päivitettäviä käsittelijöitä, kuten `init(title, item_li)`. Erikoistila päivitetään funktion `setActive` avulla, jotta kielen vaihtaminen ei aiheuta sivun uudelleenlatausta vaan muutokset päivittyvät synkronisesti ja käyttäjän toimintatila säilyy (ks. tarkemmin [monikielisyyttä ja dokumentaatiota koskevat ohjeet](./i18n.md)).
- Komponenttien väliset riippuvuudet tuodaan suoraan suhteellisella polulla (esim. `import '../Btn/_.js'` tai `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../../pkg/cli/src/cmd/dl.js) ja `webc add` ratkaisevat välilliset riippuvuudet automaattisesti.

## 4. Tyylien ja ikoonien kirjoittaminen (`ui/<Comp>/_.styl`)

- Noudata [tyyli- ja saumattomuussuunnittelun standardia](./styl.md), uudelleenkäytä `Lg`-muuttujapipat ja `Btn`/`Badge`-luokkanimet ensisijaisesti, ja `@import`-toiminto komponenttien välillä on kielletty.

## 5. Itsenäisen esittelyn ja dokumentaation kirjoittaminen

- Esittelyn standardista ks. [Esittely- ja vianmääritysopas](./demo.md), sanaston ja README-standardista ks. [Monikielisyys ja dokumentaatiostandardi](./i18n.md).

## 6. Testaus ja visuaalinen hyväksyntä

1. Lisää uusien komponenttien yksikkötestit tiedostoon [ui.component.test.js](../../../test/ui.component.test.js); jos `ui/`-kansiossa tapahtuu lisäyksiä tai poistoja tai komponenttien väliset riippuvuudet muuttuvat, päivitä samalla [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) ja [cli.test.js](../../../test/cli.test.js).
2. Suorita `bun test` ja tarkista komponenttien toiminta, kaksivaiheinen build (`dl` -> `pub`), `add`-riippuvuuksien asennus ja esittelysivuston build.
3. Suorita `bun dev <Comp>` ja `bun dev`, avaa osoite `http://127.0.0.1:3000` selaimessa ja tarkista desktop (`1280x800`) ja mobiili (`390x844`).

## 7. Tarkistus ja monikielinen käännös

- Tarkista toistuva koodi ja luokkanimien ristiriidat vertaamalla [JS-koodauskäytännöt](../../../skill/js.md) ja [tyyli- ja saumattoman suunnittelun ohjeet](./styl.md).
- Kun kiinankielinen dokumentaatio ja termit on vahvistettu, suorita `bun run tran` synkronoidaksesi muut kieliversiot.

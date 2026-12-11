# Komponentinkehitysprosessi

Nelikerroksinen komponenttien uudelleenkäyttöarkkitehtuuri ja kehityskierto.

## 1. Tasoittelu ja yhteisen koodin uudelleenkäyttö

- Alustan primitiivitaso [pkg/](../../pkg/): sisältää DOM-primitiivit, reaktiivisuuden, kääntimen ja rakennustyökalut; ei sisällä visuaalista teemaa tai sovelluslogiikkaa
- Puhtaan JS:n työkalutaso (`ui/<name>/`, camelCase-nimikkeet, mm. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): sisältää komponenttien välillä uudelleenkäytettävän puhtaan JS:n toiminnallisuuden ja työkalulogiikan; ei sisällä `_.styl`- eikä `demo/`-hakemistoa, voi osallistua `webc add`-komentona, CDN-yksikötiedostoina sekä esittelysivuston 「Puhtaat JS-työkalut」-luokituksen esittelynä
- Perustyylien komponenttikerros (`style`-luokka, CamelCase-nimennös): esimerkiksi [Lg](../../ui/Lg/) (muotoilutunnukset ja lasimateriaali), [Bg](../../ui/Bg/) (saumaton taustakangas), [Btn](../../ui/Btn/) (yhdenmukainen painikejärjestelmä), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js`-tiedostossa ei ole lainkaan JS-vientejä, vaan se tukee ainoastaan omien `_.styl`-tiedostojen ja perustyylien komponenttien sivuvaikutusimportit
- Interaktiivinen ja sisällön komponenttitaso (`ui`-luokat, PascalCase-nimikkeet): uudelleenkäyttää perustyylikomponentteja ja puhtaita JS-työkalumoduuleja, vie puhtaan funktiorajapinnan ja palauttaa irrotuskäsittelyn tai hallintakokoelman (useankäsittelytuplessa `unmount` viimeisenä, 4 tai useampi palauttaa nimetyn objektin)
- Esittelysivuston kokoelmataso [site/](../../site/): säilyttää sivun konfiguraation [site.nt](../../site/site.nt), Pug-rungon ja sisääntulokomennon; yleiset interaktiot, primitiivit ja typografia siirretään kokonaan `ui/`- tai `pkg/`-hakemistoon
- Jaettu esittelyasettelu [ui/_demo/](../../ui/_demo/): alaviivan etuliitteinen hakemisto on tarkoitettu vain komponentin `demo/`-hakemiston yhteisten asettelustyylielementtien uudelleenkäyttöön (mm. `.DemoRow`, `.DemoCol`, `.DemoMsg`), käännös- ja jakeluprosessi ohittaa alaviivan etuliitteiset hakemistot automaattisesti

## 2. Kahvelirakenne ja hakemistosuunnittelu

- Ennen uuden komponentin luomista tarkista [ui/](../../ui/)-hakemiston olemassa olevat komponentit ja [komponenttindeksi](./README.md#内置组件); uudelleenkäytettävät perustaidot otetaan käyttöön tai laajennetaan ensin.
- Suorita komento hakemistorungon luomiseksi; komponentin nimi on PascalCase:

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

- Ennen kehitystä lue [JS-koodistandardi](../../skill/js.md) (puhtaat funktiot ilman `class`-avainsanaa, nuolifunktiot, yhdistetyt `const`-määrittelyt, listamuuttujat päättyvät `_li`-päätyykseen, englanninkieliset kommentit).
- Solmut, kyselyt ja siivous: perusrakenteet tuodaan yhtenäisesti [dom](../../ui/dom/)-moduulista (`../dom/_.js`):
  - Astiat ja tagit: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Toiminnot ja haku: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Tapahtumat ja irrotus: `$on`, `$esc`, `$root`, `$un` (aggregoi useat irrotusfunktiot ja varmistaa idempotentin siivouksen)
- Suoraa `document.createElement`-kutsua ei saa käyttää; dynaamisten listojen tytäsolmuihin puhdistettaessa tai korvattaessa käytä `$rm`- tai `$clear`-primitiivia, älä luota `.textContent = ''`-menetelmään, jotta selain- ja headless-testiympäristöjen toiminta pysyy samana.
- Data-rajapinnat on eristetty backendistä; datan haku ja tilapalautukset siirretään parametreina; komponentit, jotka hyväksyvät ulkoisia listoja tai tageja, tukevat `(lang) => ...`-lukijaa tai tarjoavat `setList`/`setLabels`/`setTitle`-muotoisia paikanpäällisiä päivityskäsittelyitä, jotta kielenvaihto päivityy ilman sivun latausta ja käyttäjän vuorovaikutustila säilyy (ks. [Monikielisyys ja dokumentaatiostandardi](./i18n.md)).
- Komponenttien väliset riippuvuudet tuodaan suoraan suhteellisella polulla (esim. `import '../Btn/_.js'` tai `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) ja `webc add` ratkaisevat välilliset riippuvuudet automaattisesti.

## 4. Tyylien ja ikoonien kirjoittaminen (`ui/<Comp>/_.styl`)

- Noudata [tyyli- ja saumattomuussuunnittelun standardia](./styl.md), uudelleenkäytä `Lg`-muuttujapipat ja `Btn`/`Badge`-luokkanimet ensisijaisesti, ja `@import`-toiminto komponenttien välillä on kielletty.

## 5. Itsenäisen esittelyn ja dokumentaation kirjoittaminen

- Esittelyn standardista ks. [Esittely- ja vianmääritysopas](./demo.md), sanaston ja README-standardista ks. [Monikielisyys ja dokumentaatiostandardi](./i18n.md).

## 6. Testaus ja visuaalinen hyväksyntä

1. Lisää uuden komponentin yksiköittestit tiedostoon [ui.components.test.js](../../test/ui.components.test.js); kun `ui/`-hakemistoon tehdään lisäyksiä tai poistoja tai komponenttien väliset riippuvuudet muuttuvat, päivitä samanaikaisesti [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) ja [cli.test.js](../../test/cli.test.js).
2. Suorita `bun test` ja tarkista komponenttien toiminta, kaksivaiheinen build (`dl` -> `pub`), `add`-riippuvuuksien asennus ja esittelysivuston build.
3. Suorita `bun dev <Comp>` ja `bun dev`, avaa osoite `http://127.0.0.1:3000` selaimessa ja tarkista desktop (`1280x800`) ja mobiili (`390x844`).

## 7. Tarkistus ja monikielinen käännös

- Tarkista toistuva koodi ja luokkanimien ristiriidat vertaamalla [JS-koodauskäytännöt](../../skill/js.md) ja [tyyli- ja saumattoman suunnittelun ohjeet](./styl.md).
- Kun kiinankielinen dokumentaatio ja termit on vahvistettu, suorita `bun run tran` synkronoidaksesi muut kieliversiot.

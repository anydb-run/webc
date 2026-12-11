# webc

Minimalistinen kehyksetön funktionaalinen Web-komponenttijärjestelmä ja build-toolchain.

Jokainen komponentti on sijoitettu omaan kansiaansa, jossa on lähdekoodi, tyylit, monikieliset sanatikkaukset ja esikatselun käyttöliittymä; build-vaiheessa tuotetaan npm-riippuvuudettomia, suoraan ladattavia ja muokattavia tai online-URL:n kautta `import`-muodossa käytettäviä natiiveja ESM-tuotteita.

[oxc-parser](https://www.npmjs.com/package/oxc-parser):n pohjalta käännösajankohtana `$i18n`-kutsut kirjoitetaan uudelleen positiolukemaan perustuvaksi lokalisointipakettien käyttöön, joten kielen vaihdon yhteydessä käyttöliittymän teksti päivitetään paikan päällä ilman sivun uudelleen lataamista.

Kehitysvaiheessa sanatikkaukset ladataan komponentin mukaan tarpeen mukaan ja kuumapäivitystä tuetaan; itsenäiset julkaisupaketit ja komponenttien esittelyt lataavat vastaavat lokalisointipaketit komponentin mukaan tarpeen mukaan; koko sivuston pääteksti yhdistetään kieleen mukaan sisältöhashitietoksi, joka voidaan ladata objektivarastoon tai kirjoittaa paikalliseen kansioon.

## Kehittäjän opas

- [Komponentin kehityksen työprosessi](./dev.md): nelitasoinen uudelleenkäyttöarkkitehtuuri, rungon luonti, logiikan kirjoittaminen ja hyväksyntäprosessi
- [Tyylit ja saumattomuuden muotoilustrategia](./styl.md): `Lg`/`Bg`/`Btn` perusjärjestelmä, luokan nimen ristiriitojen ehkäisy ja nestemäisen lasin ohjeet
- [Esittelyn kirjoittamisen ja debuggauksen opas](./demo.md): nollataustainen esikatselu, monikielistä tarpeen mukaan, kuumapäivitys ja selaintarkistuksen lista
- [Käännösajankohtainen monikielisyyden ja dokumentoinnin standardi](./i18n.md): sanaerittelyn muotoilu, `$i18n`-makro, dynaamisen tietolähteen reagoiva päivitys ja käännös

## Asennus

Asenna komentorivityökalu globaalisti (edellytään [Bun](https://bun.sh/):n asennuksen):

```sh
bun i -g @webc.site/cli
```

Kun kehitetään tämän repositorion lähdekoodia, riippuvuudet asennettuun skriptiin voi ajaa nopeasti:

```sh
bun i
bun dev
bun test
```

## Käyttö

Luo komponentti, käynnistä esittelysivuston esikatselu, kaksivaiheinen build itsenäiselle komponenttipaketille ja ladaa se käyttöprojektiin:

```sh
# Uuden komponentin rungon luonti
webc new Alert

# Käynnistä koko komponenttien esittelysivuston esikatselu (selain: http://127.0.0.1:3000)
webc dev

# Käynnistä yksittäisen komponentin eristetty debuggaus (selain: http://127.0.0.1:3000)
webc dev Copy

# Buildaa ja esikatselue paikallinen itsenäinen staattinen esittelysivusto (HTML + Islands + esittelyn laiskasti ladattavat lokalisointipaketit)
webc site --preview

# Vaihe 1: Buildaa ladattava, npm-riippuvuudeton ja luettava komponentti kansioon dist/dl
webc dl

# Vaihe 2: Buildaa kaksitasoinen paketti (online-URL-viittaukset + npm-julkaisu) dist/dl-lähtöaineesta kansioon dist/pub
webc pub

# Ladaa komponentit ja niiden riippuvuudet CDN:stä tai paikallisesta kansioon src/ui:han ilman npm-riippuvuuksia (ei muuta package.json-tiedostoa)
webc add Copy Toast -o src/ui
```

Voit myös tuota toisen vaiheen rakennustuotetta suoraan selaimessa tai frontend-koodissa online-URL:n kautta (puhtaat tyylikomponentit tuodaan vain sivuvaikutusten vuoksi):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paksun rakenne

- [@webc.site/cli](../../pkg/cli/): komentorivityökalu, joka integroi rungon luonnin, debuggauksen, käännöksen, kaksivaiheisen buildin, npm-riippuvuudettoman latauksen ja staattisen sivuston paketoinnin
- [@webc.site/compile](../../pkg/compile/): `$i18n`-AST-kääntäjä, import-riippuvuuksien kartoittaja ja `.nt`-lokalisointipakettien build- ja validointityökalu
- [@webc.site/i18n](../../pkg/i18n/): monikielisten tilojen hallinta, globaali instanssien välinen bus, välilehtien välinen lähetys ja runtime-tarvelataaja
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-lisäos, joka integroi Stylus-validoinnin, yhteisen aloituksen generoinnin ja `$i18n`-käännöksen
- [@webc.site/site](../../pkg/site/): Pug-pohjainen ja nollasäätöllinen Markdown-staattinen sivuston ja esittelyjen alipakkausmoottori (sisältää sivukartan, RSS:n, RealFavicion ja historiallisen aikajanan)

## Komponenttihakisto

- `ui/<moduulin_nimi>/`: kaikki itsenäisesti viitattavat ja ladattavat ensimmäisen luokan moduulit on asetettu tasaisesti [ui/](../../ui/):hin:
  - Puhtaat JS-työkalut (kääpiö-käyrä-nimennys, kuten [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) jne.): sisältävät oletusarvoisesti vain `_.js`- ja `i18n/<kieli>/README.md`-tiedostot (myös interaktiivisesti kokeiltavat moduulit, kuten `dom`, voivat sisältää `demo/`-kansion), eikä niissä ole `_.styl`-tiedostoa
  - Perustyylikomponentit (`style`-luokka, suuri-käyrä-nimennys): sisältävät vain `_.styl`-tiedoston ja sivuvaikutusten sisääntulopisteen `_.js`, jossa ei ole JS-vientejä (tuo omat tyylinsä ja riippuvuutensa perustyyliin), ja ne viitataan suoraan `import 'https://.../Load.js'`-muodossa
  - Interaktiiviset ja asettelukomponentit (`ui`-luokka, suuri-käyrä-nimennys): sisältävät `_.js`-, `_.styl`-, `i18n/<kieli>/README.md`-tiedostot sekä `demo/`-kansion, ja vievät puhtaiden funktioiden kiinnitysrajapinnat
  - `i18n/<kieli>/_.nt`: yksitasoinen tasainen avain-arvo-sanatikkaukset, tukee [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) -mallien sijoitusta
  - `demo/`: itsenäinen esikatselun käyttöliittymä ja esittelylle omat `demo/i18n/<kieli>/_.nt`-sanatikkaukset; buildattaessa `dl`/`pub`-komponenttipaketteja ja pääsivuston lokalisointipaketteja eristetään automaattisesti, ei paketa etusivulle
- `site/`: komponenttien esittelysivuston kokoonpanotaso, ks. [site/](../../site/), koko sivuston runko ja vuorovaikutussaaret [site.nt](../../site/site.nt) -tiedostosta ja Pug-pohjista

## Sisäiset komponentit

### Perustyylit

- [Badge](../../ui/Badge/): nestemäisen lasin tarratunniste
- [Bg](../../ui/Bg/): saumaton silkkipohjainen pehmeän valon kankaan tausta
- [Btn](../../ui/Btn/): nestemäisen lasin yhdenmukainen napipaketti
- [DocGrid](../../ui/DocGrid/): kahden ja kolmen sarakkeen asiakirjaruudukon tyylit
- [Lg](../../ui/Lg/): nestemäisen lasin perusmateriaali ja muotoilutunnisteet
- [Load](../../ui/Load/): puhtaasti CSS:ään perustuva kehämäinen latausanimaatio ja paikanvarauskontaineri

### Vuorovaikutteiset komponentit

- [Back](../../ui/Back/): pyöreä sumeilasi takaisin-nappi
- [Box](../../ui/Box/): modaalinen ponnahdusikkuna (tukee suojaverkkoa, sulkemispainiketta ja Esc-sulkemista)
- [Captcha](../../ui/Captcha/): riippuvuudeton binäärinen visuaalinen vuorovaikutuskoodi ja ponnahdusikkunan toimintajono
- [Card](../../ui/Card/): saumaton sumeilasikortti ja listat
- [CmdTab](../../ui/CmdTab/): välilehtisäiliö, joka vaihtaa komentorivin ja asennuslähteen välillä
- [Copy](../../ui/Copy/): kuvakepainike, joka kopioi kaiken yhdellä napsautuksella (kuplatietoineen ja automaattisella nollaamisella)
- [I18n](../../ui/I18n/): kielten vaihtopainike ja virtuaalirullauksen valintaikkuna
- [Input](../../ui/Input/): liukuva, nestemäistä lasia muistuttava syöttökenttä (tukee RTL-asettelua ja virhetilaa)
- [Menu](../../ui/Menu/): sumea sivupalkin navigointivalikko
- [Nav](../../ui/Nav/): läpinäkyvä, kiinnittyvä navigointipalkki
- [NavMenu](../../ui/NavMenu/): reagoiva yläpalkki ja mobiililokerikkovaihtoehto
- [Pop](../../ui/Pop/): kevyt, lasimainen kelluva kuplatietokomponentti
- [Scroll](../../ui/Scroll/): kevyt virtuaalinen päällekkäinen vierityspalkkisäiliö
- [Search](../../ui/Search/): globaali komentopaneelin hakukomponentti (tukee kielten vaihtamista ilman sivun uudelleenlatausta)
- [Select](../../ui/Select/): nestemäistä lasia muistuttava pudotusvalinta (tukee vaihtoehtojen dynaamista päivittämistä)
- [Side](../../ui/Side/): vasemmalle tai oikealle liukuva sumea lokerikkopaneeli
- [Tab](../../ui/Tab/): välilehtien vaihtokomponentti (tukee saumattomia sisäkulmia, välilehtien päivittämistä ja säilyttämistä)
- [Timeline](../../ui/Timeline/): vuosittain ryhmitelty blogiajanajan sivupalkki ja mobiililokerikko
- [Toast](../../ui/Toast/): pinottu kevyt ilmoituspalkki (tukee tavallista ja virhetilaa)
- [Toc](../../ui/Toc/): kelluva sisältöluettelo, joka seuraa tekstiä vieritettäessä ja korostaa kohtia

### Sisällön asettelu

- [Code](../../ui/Code/): vaalea koodin esityssäiliö ja yhdellä napsautuksella toimiva kopiointi
- [H1](../../ui/H1/): keskennetty metallisen sävytteen otsikko
- [Md](../../ui/Md/): kevyt ja turvallinen Markdown-renderöintikomponentti (sisältää hydratoituneen koodilohkon kopiointipainikkeen)
- [O](../../ui/O/): sininen kehä osioinnittava alaosio

### Puhtaita JS-työkaluja

- [key](../../ui/key/): näppäinsyötteen tilan arviointi ja esteettömän käytön laukaisu
- [lazyMount](../../ui/lazyMount/): ristiikkokatselualueen perusteella laiska asennus resursseja kuluttaville esityksille tai moduuleille
- [link](../../ui/link/): samalle verkkotunnukselle osoittavien linkkien esto ja ulkoisten linkkien `_blank`-merkintä
- [markdown](../../ui/markdown/): säännöllisiä lausekkeita käyttämätön tilakonepohjainen Markdown-analysoija ja turvallisuussuodatin
- [math](../../ui/math/): tarpeen mukaan ladattava, säännöllisiä lausekkeita käyttämätön TeXistä MathML:ään kääntäjä
- [outTap](../../ui/outTap/): elementin ulkopuolisten napsautusten seuranta
- [pjax](../../ui/pjax/): sivun pääalueen sulava vaihtaja ilman sivun uudelleenlatausta
- [rx](../../ui/rx/): minimistinen reaktiivinen arvosäiliö ja johdannaistilausten tilaaminen
- [scrollHide](../../ui/scrollHide/): piilottaa vieritettäessä alaspäin ja näyttää vieritettäessä ylöspäin
- [scrollSpy](../../ui/scrollSpy/): asiakirjan otsikoiden sijainnin seuranta vierityksen aikana
- [store](../../ui/store/): paikallinen kestävä avain–arvo-luku ja kirjoitus

## Testaus ja tarkistus

Suorita `bun test` varaston juurikansiossa käynnistääksesi kaikki testit, jotka kattavat:

- `$i18n`-käännöksen uudelleenkirjoitus käännösaikana, riippuvuuksien skannaus, `demo/`-hakemiston merkintöjen eristäminen ja `.nt`-tarkistus
- headless-komponenttien ajonaikainen toteutus, säännöllisiä lausekkeita käyttämättömät Markdown/MathML-analysoijat ja kielten reaaliaikainen vaihto
- Kaksivaiheinen jakelurakennus (`dl` -> `pub` -> `add`), CLI-prosessi ja itsenäisen staattisen esittelysivuston rakennus

## Käännösasetukset

Suorita `webc tran` tai siirrä `--tran` rakennuskomentoon kääntääksesi `.nt`-merkintöjä ja asiakirjoja [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) -paketin avulla.

Esimerkki varaston juurikansiossa olevasta [i18n.nt](../../i18n.nt) -tiedostosta:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: skannattavien käännöshakemistojen villimerkki
- `from`: lähteen kielikoodi
- `to`: kohdekielten koodiluettelo; jätettäessä pois käännös suoritetaan kaikkiin työkalun sisäänrakennettuihin kohdekieliin

Kunkin alipaketin rajapintaselosteet ja CLI-komentojen täydellinen paramettiluettelo löytyvät [CLI-asiakirjasta](../../pkg/cli/i18n/zh/README.md).

# @webc.site/cli

`webc`-komentorivintyökalu, joka vastaa komponenttitelineiden generoinnista, lämpöpäivityksen vianetsinnästä, kaksivaiheisen itsenäisen webikomponentin rakennuksesta, Git- ja suhteellisilla poluilla tapahtuvasta peitetyöpolujen kautta tapahtuvasta komponenttisynkronoinnista, monikielisen käännöksen kääntämisestä sekä staattisen esittelysivuston rakentamisesta.

Jokainen alikomento eksportoidaan myös moduulina polun mukaan ja voidaan kutsua ohjelmallisesti Node- tai Bun-skriptissä.

## Asennus

Asenna globaali komentorivityökalu (edellyttää [Bun](https://bun.sh/):n asennuksen):

```sh
bun i -g @webc.site/cli
```

## Käyttö

Luo ja esikatsele yksittäinen komponentti tai koko esittelysivusto:

```sh
# Generoi komponentti, tyylit, käännöstermit ja demo­malli hakemistoon ui/Alert
webc new Alert

# Käynnistä koko kirjaston esittelysivuston kehityspalvelin
webc dev

# Käynnistä yhden komponentin vianmäärityspalvelin
webc dev Copy
```

Kaksivaiheinen itsenäisen komponentin rakennus tai peitetyöpolu-komponenttien synkronointi vanhemman hakemiston `webc`-varastosta.

```sh
# Vaihe 1: Käännä ui/ lueteltaviksi, suhteellisilla poluilla, ilman npm-riippuvuuksia ladattaviksi komponenteiksi (dist/dl)
webc dl

# Vaihe 2: Generoi dist/dl:stä CDN:n/npm:n julkaisua varten puristetut ja online-URL-import-tuotteet (dist/pub)
webc pub

# Kloonaa tai päivitä ../webc vanhemmassa hakemistossa, skannaa projektin viittaukset ja luo peitetyöpolut komponenteille ja niiden transitiivisille riippuvuuksille hakemistoon ext/webc
webc add

# Luo peitetyöpolu tiettyyn komponenttiin tai ohita git pull ja käytä paikallista varastoa
webc add Copy --no-pull
```

Käännä ja koko esittelysivusto tai kielipaketti:

```sh
# Validoi .nt-syntaksi ja suorita inkrementaalikäännös @i18n.site/sdk:n kautta
webc tran

# Kompiloi ainoastaan kielipaketti kohteeseen dist/i18n
webc i18n

# Koko itsenäinen esittelysivusto (viedä samanaikaisesti /c/-verkkopaketti ja komponentittain laiskasti ladatavat demokielpaketit), voi käynnistää paikallisen esikatsauksen
webc site --preview
```

## Komentoriviparametrit

### `new <name>`

Alkukirjain määrittää pohjatyylin. Olemassa olevaa hakemistoa ei korvata.

- `webc new motionCurve` käyttää camelCase-nimennystä ja luo puhtaan skriptin sisäänpääsyn `_.js` sekä julkaisusta pidätetyn `i18n/<from>/README.md`.
- `webc new Alert` käyttää PascalCase-nimennystä ja luo komponentin sisäänpääsyn, tyylit, dokumentoinnin, komponentin sanastomerkinnän ja itsenäisen esittelyn.

- `<name>`: Pakollinen paikkaparametri, komponentin nimi
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `--cat`: Luokkanimi, joka kirjoitetaan tiedostoon `site/compGroup.js` (lowerCamelCase-nimet sijoitetaan oletusarvona ryhmään `cat_js`)

### `check`

Suoritetaan yhtenäisesti tyylin yksikkötarkistus, varaston staattisten sääntöjen valvonta, `ext/webc`-symbolisen linkin validointi (validoidaan vanhempakansion polun `../webc/ui` mukaan, jos linkki on olemassa) sekä `knip`. Virhetilanteessa prosessi loputetaan nollasta poikkeavalla palautuskoodilla.

### `dev [comp]`

Käynnistä yksittäisen komponentin eristetty tarkastelu tai esittelysivuston kehityspalvelin.

- `[comp]`: Valinnainen komponentin nimi, jätettyä väliin käynnistetään koko esittelysivuston palvelu
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--site-dir`: Esittelysivuston lähdekoodihakemisto, oletus `site`
- `--conf, -c`: Sivuston asetustiedoston polku, lukee oletuksena tiedoston `<site-dir>/site.nt`
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `--port`: Web-vianmäärityksen portti, oletusarvo `3000`
- `--host`: Kuuntelun isäntäosoite, oletus `127.0.0.1`

### `dl`

Ensimmäinen rakennusvaihe: Käännä komponentihakemistot lueteltaviksi, ilman npm-riippuvuuksia itsenäisiksi ESM-hakemistoksi (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, jaettu suoritusaika `_/` ja `manifest.json`).

- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `--out`: Tulohakemisto, oletus `dist/dl`
- `--tran`: Suorita `tran`-inkrementaalikäännös ennen rakennusta, oletus `false`

### `pub`

Toinen rakennusvaihe: Lue vain `dl`-tulohakemisto ja generoi kaksitasoinen julkaisupaketti, jonka juurihakemistossa on puristetut `<Comp>.js`-tiedostot (inline-CSS, dedusoitavat `svg/<hash>.js`-erittelyt, yksittäisen komponentin `i18n/<Comp>/<lang>.js`-hakemisto) sekä `dl/`-alihakemisto.

- `--dl`: Ensimmäisen rakennusvaiheen tuloshakemisto, oletus `dist/dl`
- `--out`: Julkaisupaketin tulohakemisto, oletus `dist/pub`
- `--name`: Generoitavan `package.json`-paketin nimi, oletus `@webc.site/ui`
- `--ver`: Määritä paketin versiotunnus, jätettyä väliin luetaan nykyisestä työhakemistosta `package.json` tai palautetaan arvoon `0.1.0`

### `add [comp..]`

Kloonaa tai hae nopealla vetolla `webc`-varasto isäntäprojektin vanhemmassa hakemistossa (oletus: `../webc`), skannaa projektin lähdekoodin ja `site.nt`:ssä käytössä olevat sisäiset näkymät ja luo tarvittaville komponenteille ja niiden transitiivisille riippuvuuksille suhteellisia peitetyöpoluja hakemistoon `ext/webc`. Jos työalueella on commitoitumattomia muutoksia tai ollaan poissa verkosta, paikallinen kopio säilytetään ja peitetyöpolujen synkronointi jatkuu.

- `[comp..]`: valinnainen positioparametri; jätettäessä väliin projektin viittaukset skannataan automaattisesti, annettaessa peitetyöpolut luodaan annetulle komponentille ja sen transitiivisille riippuvuuksille
- `--ext, --out`: kohteena oleva ulkoisen komponentin hakemisto, oletus `ext/webc`
- `--from`: määritä paikallinen `ui`-hakemisto suoraan, ohita `git clone` ja `git pull`
- `--repo`: Git-varaston osoite, jota käytetään `webc` kloonatessa, oletus `https://atomgit.com/anydb/webc.git`
- `--site-dir`: sivuston asetusten ja sisäänpääsypisteen hakemisto, jota käytetään käytössä olevien sisäisten näkymien skannaukseen, oletus `site`
- `--pull` / `--no-pull`: suoritetaanko `git pull`, kun vanhemmassa hakemistossa on jo `webc`-varasto, oletus `true`
- `--list`: listaa peitetyöpoluut komponentit ja niiden tila
- `--check`: tarkista, onko olemassa riippuvia, virheellisiä tai ristiriitaisia peitetyöpoluja; poikkeustapauksessa poistu nollasta poikkeavalla tilakoodilla
- `--prune`: puhdista peitetyöpolut, joita ei enää viitata projektin lähdekoodissa tai transitiivisissa riippuvuuksissa

Monikielistä käyttävä komponentti riippuu suhteellisesta tuonnista `$i18n/_.js`. `webc dl` kääntää komponentin sisäänpääsypisteen, sen viittaamat apu-JS-moduulit ja `default.js`:n `$i18n`-makrot. `webc add` yhdistää moduulin ja sen transitiiviset riippuvuudet automaattisesti; yksittäiseen yhdistämiseen käytetään komentoa `webc add '$i18n'`, ja CDN:lle julkaisun jälkeen vastaava tiedosto on `$i18n.js`.

### `site [mode]`

Valitse rakennustila komennolla `webc site app`, `webc site page` tai `webc site s3`. Jos komentoa ei anneta, rakennetaan `page`-tilassa. Repositoriossa `bun site` voi korvata komennon `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` soveltuu mobiililaitteiden WebView-ympäristöihin. Sisääntulopisteenä käytetään `#/zh/doc/dev`-muotoisia reittejä. Sivun tiedot, esittelyt, merkinnät ja koodiriippuvuudet pakataan yhteen JS-tiedostoon. Tyylit upotetaan pakettiin ja käytössä ovat järjestelmän fontit. Sovellus tarjoaa edelleen liiketoimintaliittymät.
- `page` asettaa koko hakemiston `page/` sivuston juureen. Palvelimen on kytketävä osoite `/zh/doc/dev` tiedostoon `/zh/doc/dev.html`. Sivuston sisäinen navigaatio lataa JSON-tiedostoja tarvittaessa. Säilytetään 404-virhesivu, RSS-syöte, sivukartta, ikonit ja `/c/`-komponenttikalustot.
- `s3` rakennetaan vain muistiin. Resurssidomain tarjoaa haitottuja resursseja ja `<hash>.md`-sisältöä, ja pääsivusto tarjoaa verkkosivut, indeksin ja sivuston kartan. Resurssidomainin on salli pääsivustolle rajapinnat ylittävä luku. Etusivu käyttää `index.html`:ää, ja muut sivut käyttävät suoraan esinetejä kuten `zh` ja `zh/doc/dev`. Vanha linkki `/zh/` ohjautuu 301-ohjauksella osoitteeseen `/zh` säilyttäen kyselyparametrit.

Molemmat verkkotilat julkaisevat sivuston juurihakemistoon [llms.txt](https://llmstxt.org/)-tiedoston ja `sitemap.xml`-tiedoston. Malli valitsee kielen osoitteesta `/llms.txt` ja hakee vastaavan Markdown-sisällön osoitteesta `/zh/llms.txt`. Hakukoneelle riittää lähettää ainoastaan `/sitemap.xml`, jossa luetellaan kunkin kielen gzip-jakosuhteet. `page`:n sisältöosoite on muotoa `/zh/doc/dev.md`, kun taas `s3`:n sisältöosoite koostuu `s3.prefix`-arvosta ja tiedostosta. Varmista, että sisältö on julkisesti luettavissa.

Kirjoita julkaisua koskevat asetukset tiedostoon `site/site.nt`. Kenttä `url` käytetään kantaosoitteiden ja hakuelineiden absoluuttisten linkkien tuottamiseen.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` määrittää `page`- ja `app`-osuuksien työhakemiston juuren. `from` määrittää lähtökielen, jota käytetään sivujen skannauksessa ja käännöksessä.
- `lang.default` on kieli, jota käytetään, kun vieraan kieli ei vastaa, oletusarvo on `en`, ja sen on oltava sivuston tukema kieli. `lang.order` määrittää kielivalikon etusijajärjestyksen.
- Kun julkaisemman sivun käännös puuttuu, on tyhjä tai on merkitty luonnokseksi, rakennus listaa kaikki puuttuvat kohdat kerralla ja säilyttää edellisen julkaisuhakemiston.
- `page.prefix` määrittää resurssien polun; oletusarvo on `/a/`. Kun se muutetaan muotoon `/static/`, resurssit tallennetaan myös kansioon `page/static/`.
- `s3.prefix`-kenttään syötetään erillinen resurssidomaini ja polku. Korvaa esimerkkidomain ennen julkaisua. Kun `s3.extensionless` asetetaan arvoon `false`, tiedostojen alkuperäiset tunnisteet säilyvät.
- `page`-osuuksessa voi määrittää `cdn_out`-parametrin erillistä resurssien työhakemistoa varten. Työhakemisto ratkaistaan suhteessa työhakemistoon, ja sitä tyhjennetään rakennettaessa – käytädediköitä hakemistoa.
- Ylätasolla asettamalla `tran: true` voidaan suorittaa inkrementaalikäännös ennen paikallista rakennusta. S3-tila lukee vain olemassa olevat käännökset.

`publish.js` ja `site.nt` ovat samassa hakemistossa ja niitä ladataan buildin aikana. Seuraavassa esimerkissä Page paketaa riippuvuudet mukaan ja S3 lataa `lang`in määritellyn version jsDelivristä. Jos Page käyttää samaa mappingiä, lisää `page: { importmap }` export-objektiin.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-tietorakenteen avaimet voivat vastata moduuleja täsmällisesti tai paketin etuliitteenä, joka päättyy merkkiin `/`, jolloin ne vastaavat alipolkuja. Etuliitteen mappauksen arvon on myös päättyttävä merkkiin `/`. Jos mappausta ei anneta, käytetään paikallisten riippuvuuksien pakkaamista. App pakkaa aina riippuvuutensa.
- Konfiguroi `s3.publish(assets, pages)` tiedostossa `publish.js`. Builder kerää koko luettelon muistissa ja odottaa, että julkaisucallback on suoritettu. Molemmat taulut käyttävät polkua avaimena ja `[Buffer, MIME-tyyppi]`-arvona. Jos callbackia ei ole määritetty, suoritetaan vain buildi.
- S3 generoi ja pakkaa HTML:n kielittäin. Sivut lataavat tyylit, tuontikartat ja liiketoimintascriptit kiinteän `/B.js`-tiedoston kautta. Monikieliset linkit kirjoitetaan sivuston karttaan.
- Julkaisussa aseta `Content-Type`-otsake kohdeobjektin tyypin mukaan. Lähetä ensin hashitetut resurssit. Ensimmäisessä julkaisussa lisää ensin `B.js`, sitten tavalliset sivut ja etusivu. Myöhemmissä julkaisuissa vaihda `B.js` vasta etusivun jälkeen. Aseta `/B.js`:lle `Cache-Control: no-store` ja varmista, että CDN ja service worker ohittavat välimuistin.
- `webc site s3 --preview` tarjoaa sivut ja staattiset resurssit suoraan muistista ja ohittaa julkaisucallbackin. Paitsi juuripolun, osoitteet, jotka päättyvät kauttaviivaan, ohjaavat 301-tunnisteella vastaavaan osoitteeseen ilman loppukauttaviivaa, ja kyselyparametrit säilytetään.
- Resurssien nimet perustuvat lopullisen sisällön hajautusarvoihin. Rakentaja käsittelee ensin viitattuja tiedostoja, kirjoittaa viittaukset uudelleen ja laskee sitten ylemmän tason tiedostojen hajautusarvot. Jos lohkoista muodostuu rengas, rakentaminen epäonnistuu ja viittausketju luetteloidaan.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` tai `-c` määrittää sivuston konfiguraatiotiedoston. Oletusarvoisesti luetaan `site/site.nt`.
- `--preview` käynnistää esikatselupalvelun rakennuksen jälkeen. Palvelun kuunteluoheetteet määräytyvät arvoista `preview.host` ja `preview.port`.

### `i18n`

Skannaa hakemistosta kaikki komponenttien termit ja generoi kielipaketti, joka kehitystilassa ryhmitellään komponenttimoduulien mukaan tai tuotantotilassa sisältöhashin perusteella.

- `--dir`: Skannattavien hakemistoiden taulukko, oletus `['ui']`
- `--from`: Fallback-lähdekieleksen koodi, oletus `zh`
- `--mode`: Käännöstila, tukee `prod` ja `dev`, oletus `prod`
- `--suffix`: Tuotantopaketin tiedostonimen pääte, asettaessaan tyhjäksi generoidaan paljas hash-nimi, oletus `.js`
- `--out`: Paikallinen tulohakemisto, oletus `dist/i18n`
- `--s3`: Lataa tuotantokielen kielipaketit objektivarastoon ja kirjoita palautetut linkit `lang_map`-taulukon, oletus `false`
- `--tran`: Kutsu `tran`-käännöstä termeille ennen käännöstä, oletus `false`
- `--include-demo`: Sisällytetäänkö `demo`-hakemiston termit, oletus `false`

### `tran`

Validoi ensin [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile):lla yksitasoinen `.nt`-syntaksi ja interpolointimuuttujat, sitten kutsu [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk):a termeiden ja dokumenttien kääntämiseen.

- `--dir`: Käännettävien hakemistoiden taulukko, tyhjänä ja kun `i18n.nt` on olemassa, suoritetaan konfiguraatiotiedoston sääntöjen mukaan
- `-c, --conf`: Määritä tehtävän konfiguraatiotiedoston polku
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `-t, --to`: Määritä kohdekieleksen koodien taulukko, tukee pilkulla erotteltua tai toistettua parametria
- `--api-conf`: Mallirajapinnan konfiguraatiotiedoston polku (oletus lukee `I18N_API_CONF`:n tai järjestelmäkonfiguraatiotiedoston hakemiston `i18n.site/api.nt`)
- `-j, --jobs`: Käännöksen yleinen samanaikaisuusraja
- `--theirs`: Git-konfliktimerkkien ollessa olemassa anna prioriteetti yhdistämiskertomalle, oletus `false`
- `--purge`: Tyhjennä kohdehakemiston käännösvälimuisti ja lopeta, ei pyydetä käännösrajapintaa, oletus `false`
- `--check`: Suorita `.nt`-rakenteen validointi ennen käännöstä, ohitetaan `--no-check`:llä, oletus `true`
- `--plain`: Pakota käännöksen edistyksen tulostus rivittain, oletuksena päätteessä päivitetään edistymispalkki automaattisesti, oletus `false`
- `--quiet`: Poista reaaliaikainen käännöksen edistyksen tulostus, oletus `false`
- `--retry`：Kun osa tiedostoista epäonnistuu, määrittää automaattisen uudelleenyritysten määrän oletusarvoisesti `3`

## Ohjelmointirajapinnat

Eri alikomentomoduulit sijaitsevat hakemistossa `@webc.site/cli/cmd/`. Oletusarvoisesti exportatut funktiot ottavat vastaan vaihtoehto-objektin tai parametrit paikan perusteella. Parametrien nimet vastaavat vastaavien komentorivivaihtoehtojen alaviivamuotoisia nimiä.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` luo komponenttihakemiston ja palauttaa sen absoluuttisen polun.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Oletusarvot: `comp` tyhjä, `port` `3000`, `host` `127.0.0.1`. Palauttaa arvon `{ web, url }`; koko sivuston tila sisältää lisäksi normalisoidun `conf`-olion.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` käyttää oletusarvoisena tulostuspaikkana `dist/dl` ja palauttaa `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` lukee oletusarvoisesti hakemistosta `dist/dl` ja tulostaa hakemistoon `dist/pub`. Pakettinimenä käytetään `@webc.site/ui`. Funktio palauttaa `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, kloonaa tai hakee vanhemman hakemiston `webc`-varaston ja luo suhteellisilla poluilla peitetyöpolut komponenteille ja transitiivisille riippuvuuksille, palauttaa `{ created, skipped, repo, action }`; vie myös `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` ja tilavakiot `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` skannaa oletusarvoisesti `['ui']`, käyttää tilaa `prod` ja tulostaa hakemistoon `dist/i18n`. Funktio palauttaa `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Jos `clear` on totta, funktio palauttaa `{ cleared }`; muussa tapauksessa se palauttaa SDK:n käännöstulokset. `on_progress(ev)` vastaanottaa etenemistapahtumia, joiden kenttiin kuuluvat `kind`, `done`, `total`, `hit`, `fail`, `out` ja `msg`. Moduuli exportaa myös funktion `progressRender(plain, out)`, joka palauttaa etenemisen renderöintikutsun.
- `cmd/site.js`: `site(cwd)` palauttaa sivuston koontitehtävän, johon on määritetty käännösten ja komponenttien julkaisun kutsufunktiot. Tehtävää voidaan jatkaa ketjuttamalla asetuksia ja lopuksi kutsua `build()`.

Valintojen oletusarvot on keskitetty tiedostoon `@webc.site/cli/const.js`, mukaan lukien `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` ja `DEFAULT_RETRY`.

## Konfiguraatiotiedostot

### Käännöstehtävän konfiguraatio `i18n.nt`

Kun ajetaan `webc tran` ja `--dir` ei ole määritetty, etsitään `i18n.nt`-tiedosto työhakemistosta:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Skannattavan `i18n`-hakemiston polku tai villimerkkimalli
- `from`: Lähdekieleksen koodi
- `to`: Kohdekieleksen koodien lista, jätettyä väliin käännetään kaikki tuetut kielet

Mallirajapinnan konfiguraatio `api.nt`, terminologia `i18n.term.nt` ja käännösvälimuistin mekanismi hallitaan keskitetysti [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk):lla.

### Objektivaraston latauksen ympäristömuuttujat

Kun suoritat `webc i18n --s3`, kielipaketit ladataan sisällön hajautusarvon perusteella [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) -paketin avulla. `--suffix`-valitsin määrää, kirjoitetaanko tiedostot tunnisteellisiin kohteisiin vai ilman tunnisteita.

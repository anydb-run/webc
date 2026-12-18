# @webc.site/cli

`webc`-käyttöliittymätyökalu, joka hoitaa komponenttien luomiskaavan generoinnin, kuumapäivitystarkastelun, kaksivaiheisen itsenäisen webikomponentin kokoamisen, npm-komponenttien riippuvuudettoman lataamisen ja asennuksen, monikielisen käännöskoodin käsittelyn sekä staattisen esittelysivuston kokoamisen.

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

Suorita `webc add api` asentamaan oletusasetukset sivustopyynnöille, vahvistuskoodille ja kirjautumisikkunalle. Jokainen alustamiseen osallistuva moduuli säilyttää oman `default.js`-tiedostonsa, ja paikalliset muutokset säilyvät myös uudelleenasennuksen jälkeen. `--force`-valitsin korvaa paikalliset muutokset. Katso lisätietoja: [Koko sivuston alustaminen](https://webc.site/zh/ui/api).

Rakenna itsenäinen komponentti kahdessa vaiheessa ja lataa se kohdekansioon.

```sh
# Vaihe 1: Käännä ui/ lueteltaviksi, suhteellisilla poluilla, ilman npm-riippuvuuksia ladattaviksi komponenteiksi (dist/dl)
webc dl

# Vaihe 2: Generoi dist/dl:stä CDN:n/npm:n julkaisua varten puristetut ja online-URL-import-tuotteet (dist/pub)
webc pub

# Lataa Copy ja sen riippuvuuskomponentit oletus npm-CDN:stä hakemistoon src/ui (ei muuta package.json:aa)
webc add Copy

# Lataa vain tarvittavat kielet ja määritä omat lähde tai tulohakemisto
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Generoi puhtaasti funktionaalisen komponentin luomiskaava määritettyyn komponenttihakemistoon ja luo samalla tiedostot `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` ja `demo/i18n/<from>/_.nt`.

- `<name>`: Pakollinen paikkaparametri, komponentin nimi
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--from`: Lähdekieleksen koodi, oletus `zh`

### `dev [comp]`

Käynnistä yksittäisen komponentin eristetty tarkastelu tai esittelysivuston kehityspalvelin.

- `[comp]`: Valinnainen komponentin nimi, jätettyä väliin käynnistetään koko esittelysivuston palvelu
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--site-dir`: Esittelysivuston lähdekoodihakemisto, oletus `site`
- `--conf, -c`: Sivuston asetustiedoston polku, lukee oletuksena tiedoston `<site-dir>/site.nt`
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `--ext`: Korvaa sivuston reitityksen tiedostopääte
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

### `add <comp..>`

Lataa ensimmäisen vaiheen `dl`-tuotteista ilman npm-riippuvuuksia olevat komponentit ja transitiiviset riippuvuudet kohdehakemistoon, ei muuta isäntäjärjestelmän `package.json`-tiedostoa, ja ylläpitää `cache.csv`-tiedostoa tulohakemistossa suojatakseen paikallisesti käsin muokattuja tiedostoja (paikalliset muunnokset ohitetaan oletuksena, ei ylikirjoiteta).

- `<comp..>`: Pakollinen paikkaparametri, tukee komponentin nimeä (`Copy`), paketin rajattua nimeä (`@scope/pkg@ver/Comp`) tai online-URL:ää
- `--from, --src`: Komponentin lähde, tukee npm-pakettia, paikallista hakemistoa tai etäistä HTTP-osoitetta, oletus `@webc.site/ui`
- `-o, --out`: Kohdekirjoitushakemisto, oletus `src/ui`
- `--lang`: Määritä ladattavien kielikoodien lista (fallback-lähdekiele säilytetään aina; jätettyä väliin ladataan kaikki saatavilla olevat kielet)
- `--force`: Pakota ylikirjoitus, jos paikallisia käsin muokattuja tiedostoja on olemassa, oletus `false`

Monikielistä komponenttia käytetään suhteellisen tuonnin kautta riippuvuutena `$i18n/_.js`. `webc dl` kääntää komponentin sisääntulopisteen, sisääntulopisteen viittaamat apu-JavaScript-moduulit sekä `default.js`:n `$i18n`-makrot. `webc add` asentaa tämän moduulin automaattisesti; erilliseen asennukseen käytetään komentoa `webc add '$i18n'`. CDN:ään julkaisun jälkeen moduuli vastaa tiedostoa `$i18n.js`.

### `site [mode]`

Valitse rakennustila komennolla `webc site app`, `webc site page` tai `webc site s3`. Jos komentoa ei anneta, rakennetaan `page`-tilassa. Repositoriossa `bun site` voi korvata komennon `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` soveltuu mobiililaitteiden WebView-ympäristöihin. Sisääntulopisteenä käytetään `#/zh/doc/dev`-muotoisia reittejä. Sivun tiedot, esittelyt, merkinnät ja koodiriippuvuudet pakataan yhteen JS-tiedostoon. Tyylit upotetaan pakettiin ja käytössä ovat järjestelmän fontit. Sovellus tarjoaa edelleen liiketoimintaliittymät.
- `page` luo koko `page/`-kansion sivuston juurikansioon. Jokaiselle reitille luodaan oletusarvoisesti `index.html`-tiedosto kyseiseen kansioon, ja osoitteesta `/zh/doc/dev` voidaan lukea esirenderöity dokumentaatio. Sivuston sisäiset siirtymät lataavat JSON-tiedostot tarpeen mukaan. 404-sivu, RSS, sivuston kartta, kuvakkeet sekä `/c/`-komponenttipaketti säilyvät.
- `s3` ladataan ensin `assets/`-kansion kohteet `mime.json`-tiedostossa määritettyjen Content-Type-arvojen mukaisesti erilliselle resurssidomainille ja julkaistaan sitten `www/`. Resurssidomainin on sallittava pääsivuston poikkiperheen lukeminen, ja pääsivuston evästeiden soveltamisalan tulee sulkea pois resurssidomain. HTML- ja SEO-tiedostot jäävät pääsivustolle.

Kirjoita julkaisuasetukset tiedostoon `site/site.nt`. Tilaa vaihdettaessa lähetä vain tilan nimi.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` on kaikkien kolmen tilan yhteinen ulostulopohjakansio. `ui_dir` määrittää komponenttikirjaston kansion ja `from` lähdekielen.
- `page.prefix` määrittää resurssien polun; oletusarvo on `/a/`. Kun se muutetaan muotoon `/static/`, resurssit tallennetaan myös kansioon `page/static/`.
- `s3.prefix`-kenttään syötetään erillinen resurssidomaini ja polku. Korvaa esimerkkidomain ennen julkaisua. Kun `s3.extensionless` asetetaan arvoon `false`, tiedostojen alkuperäiset tunnisteet säilyvät.
- Molemmissa verkkosivutiloissa voidaan asettaa `ext: .html` säilyttämään sivujen tunnisteet sekä `cdn_out` määrittämään erillinen resurssien ulostulokansio. Ulostulokansion polku ratkaistaan suhteessa työskentelykansioon, ja se tyhjennetään rakennuksen aikana, joten käytä omaa erillistä kansiota.
- Aseta ylimmällä tasolla `tran: true` käynnistääksesi inkrementaalisen käännöksen ennen rakennusta. Oletusarvoisesti toiminto on pois päältä.

`publish` osoittaa JS-konfiguraatiotiedostoon, joka sijaitsee samassa kansiossa kuin `site.nt`, ja se ladataan rakennuksen aikana. Seuraavassa esimerkissä Page pakkaa riippuvuutensa ja S3 lataa määritetyn `icode`-version jsDelivristä. Jos Page käyttää samaa kartoitusta, lisää ulos vietävään objektiin `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-tietorakenteen avaimet voivat vastata moduuleja täsmällisesti tai paketin etuliitteenä, joka päättyy merkkiin `/`, jolloin ne vastaavat alipolkuja. Etuliitteen mappauksen arvon on myös päättyttävä merkkiin `/`. Jos mappausta ei anneta, käytetään paikallisten riippuvuuksien pakkaamista. App pakkaa aina riippuvuutensa.
- Oletusarvoisesti tiedostot tallennetaan vain levylle. Jos ne halutaan ladata rakennuksen aikana, lisää JS-konfiguraation `s3`-osioon `async upload(key, buf, mime)`. Kirjoita `buf` sellaisenaan kohteeseen, jonka polku on `prefix + key`, ja aseta Content-Type-arvoksi `mime`. Rakentaja odottaa latauksen valmistumista, ja latausvirheestä on aiheutettava poikkeus. Paluuarvoa ei käytetä nimeämisessä.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` käyttää oletusarvona tyhjää `comp`-arvoa, portiksi `3000` ja isännäksi `127.0.0.1`. Se palauttaa `{ web, url }`. Koko sivuston tilassa mukana on myös normalisoitu `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` käyttää oletusarvoisena tulostuspaikkana `dist/dl` ja palauttaa `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` lukee oletusarvoisesti hakemistosta `dist/dl` ja tulostaa hakemistoon `dist/pub`. Pakettinimenä käytetään `@webc.site/ui`. Funktio palauttaa `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` käyttää oletusarvoisena lähteenä `@webc.site/ui` ja tulostuspaikkana `src/ui`. `fetchFn` voi korvata verkkopyynnöt, ja `cdn_li` määrittää CDN-palvelinten luettelon. Funktio palauttaa `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` skannaa oletusarvoisesti `['ui']`, käyttää tilaa `prod` ja tulostaa hakemistoon `dist/i18n`. Funktio palauttaa `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Jos `clear` on totta, funktio palauttaa `{ cleared }`; muussa tapauksessa se palauttaa SDK:n käännöstulokset. `on_progress(ev)` vastaanottaa etenemistapahtumia, joiden kenttiin kuuluvat `kind`, `done`, `total`, `hit`, `fail`, `out` ja `msg`. Moduuli exportaa myös funktion `progressRender(plain, out)`, joka palauttaa etenemisen renderöintikutsun.
- `cmd/site.js`: `site(cwd)` palauttaa sivuston koontitehtävän, johon on määritetty käännösten ja komponenttien julkaisun kutsufunktiot. Tehtävää voidaan jatkaa ketjuttamalla asetuksia ja lopuksi kutsua `build()`.

Vaihtoehtojen oletusarvot on keskitetty tiedostoon `@webc.site/cli/const.js`. Niitä ovat `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` ja `DEFAULT_RETRY`.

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

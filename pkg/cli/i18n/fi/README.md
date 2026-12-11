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

Kaksivaiheinen rakennus ilman npm-riippuvuuksia oleville itsenäisille komponenteille, ladataan kohdehakemistoon:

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

### `site`

Koko julkaisukelpoinen staattinen komponenttien esittelysivusto ja tuottaa monikielisen HTML:n, tiedoston `/ls/<lang>.json`, komponenttien itsenäiset demokielpaketit `/i18n/demo/<Comp>/<lang>.js` sekä `/c/`-verkkopaketin.

- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--site-dir`: Esittelysivuston lähdekoodihakemisto, oletus `site`
- `--conf, -c`: Sivuston asetustiedoston polku, lukee oletuksena tiedoston `<site-dir>/site.nt`
- `--from`: Lähdekieleksen koodi, oletus `zh`
- `--ext`: Reitityslinkkien tiedostopääte (esim. `.html` tai tyhjä merkkijono)
- `--out`: Tulohakemisto, oletus `dist/site`
- `--suffix`: Sisältöhashin kielipaketin tiedostonimen pääte, oletus `.js`
- `--s3`: Lataa pääsivuston tuotantokielpaketit objektitallennukseen [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up):n avulla, oletus `false`
- `--tran`: Suorita `tran`-inkrementaalinen käännös ennen kokoamista (jos juurihakemistossa on `i18n.nt`, suorita täyskäännös sen sääntöjen mukaisesti), oletus `false`
- `--preview`: Käynnistä paikallinen HTTP-esikatselupalvelu kokoamisen jälkeen (sisältää 404-palautuksen), oletus `false`
- `--port`: Paikallisen esikatselun portti, oletus `4173`
- `--host`: Paikallisen esikatselun isäntäosoite, oletus `127.0.0.1`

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

Kun `--s3` on käytössä, kielipaketit ladataan [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up):n kautta sisältöhashin perusteella, ja `--suffix` määrää, kirjoitetaanko objekti tiedostopäätteellä vai ilman.

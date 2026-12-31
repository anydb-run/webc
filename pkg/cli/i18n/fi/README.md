# @webc.site/cli

`webc`-komentorivintyökalu, joka vastaa komponenttitelineiden generoinnista, lämpöpäivityksen vianetsinnästä, kaksivaiheisen itsenäisen webikomponentin rakennuksesta, Git- ja suhteellisilla poluilla tapahtuvasta peitetyöpolujen kautta tapahtuvasta komponenttisynkronoinnista, monikielisen käännöksen kääntämisestä sekä staattisen esittelysivuston rakentamisesta.

Rakennusskripti käyttää sivuston rajapintaa moduulilla `@webc.site/site`. Projektin tarkistuskonfiguraatio tuodaan moduulista `@webc.site/cli/knip.js`.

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
# Ensimmäinen vaihe: käännä ui/ ladattaviksi komponenteiksi, jotka ovat luettavissa, käyttävät suhteellisia polkuja ja säilyttävät tarvittavat ulkoiset riippuvuudet (dist/dl)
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

# Rakenna ja esikatsele staattista sivustoa
webc site --preview
```

## Komentoriviparametrit

### Luo sivusto

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Yhdistä paikallinen työkalupaketti parametrilla `--local /path/to/webc`. Komponentit on symbolisesti linkitetty samasta lähdekoodista; offline-tilassa aja `bun run add --no-pull`. Kun komponenttilistaa ja yksityiskohtaisia sivuja tarvitaan, lisää `ui` parametriin `--pages`. Uudet komponentit ovat oletusarvoisesti luonnoksia, joten niitä voi ensin testata komennolla `webc dev Alert`.

### `new <name>`

Alkukirjain määrittää pohjatyylin. Olemassa olevaa hakemistoa ei korvata.

- `webc new motionCurve` käyttää camelCase-nimennystä ja luo puhtaan skriptin sisäänpääsyn `_.js` sekä julkaisusta pidätetyn `i18n/<from>/README.md`.
- `webc new Alert` käyttää PascalCase-nimennystä ja luo komponentin sisäänpääsyn, tyylit, dokumentoinnin, komponentin sanastomerkinnän ja itsenäisen esittelyn.

- `<name>`: Pakollinen paikkaparametri, komponentin nimi
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--from`: lähdekieli; oletuksena käytetään sivuston `from`-asetusta, ja jos sitä ei ole määritetty, käytetään arvoa `zh`
- `--cat`: Kirjoitettava luokan nimi tiedostoon `site/compGroup.js`. Oletuksena pienellä kamelimerkityksellä nimetyt työkalut luokitellaan `cat_js`:iin ja isolla kamelimerkityksellä nimetyt komponentit `cat_ui`:iin. `.api`-sovittimet seuraavat samannimistä komponenttia.

### `check`

`webc check` ja commit-hook käyttävät samoja tyylivakioita, koodistandardeja, komponenttiriippuvuuksia, pehmeitä linkkejä ja Knip-tarkistuksia. Komponenttien esittelysivustolla tarkistetaan, riippuvatko julkiset komponentit ja niiden demot luonnoskomponenteista. Uusia komponentteja luotaessa ja tarkistaessa luetetaan `site/compGroup.js`-tiedoston `GROUP_LI`-taulukko; kommenteissa mainitut nimet eivät ole rekisteröityjä.

- `import-cycle` luettelee staattisten importtien ja uudelleenexporttien muodostamat suljetut silmukat. Dynaamiset importit, `require`-kutsut sekä lähteestä tai osoitteesta luettavat resurssit eivät osallistu tarkistukseen.
- `import-layer` ilmentää kerrosten välisiä viittauksia. Komponentit eivät saa viitata sivustoon, backendiin tai rakennustyökaluihin, sivusto ei saa viitata suoraan backendiin, eikä työkalupaketti saa viitata sivuston projektiin tai backendiin. Myös dynaamiset importit noudattavat näitä rajoja.

Projektin juurikansiossa oleva `knip.config.js` tuo jaetun konfiguraation moduulista `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` rekisteröi todella olemassa olevat rakennuslähtökohdat ja reitityksen kautta käytössä olevat näkymät. Knip tunnistaa testit `package.json`-tiedoston `bun test` -komennosta. Vasta komponenttien esittämisen ollessa käytössä komponentit ja esittelylähtökohdat luokitellaan erillisiksi moduuleiksi. Apufunktioilla on edelleen oltava todellisia kutsujia.

### `dev [comp]`

Käynnitä yksittäisen komponentin eristetty testaus- tai esittelysivuston kehityspalvelin. Jos `--from`-parametria ei ole annettu, käytetään sivuston lähtökieltä; itsenäisessä komponenttikirjastossa käytetään oletusarvoisesti kieltä `zh`.

- `[comp]`: Valinnainen komponentin nimi, jätettyä väliin käynnistetään koko esittelysivuston palvelu
- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--site-dir`: Esittelysivuston lähdekoodihakemisto, oletus `site`
- `--conf, -c`: Sivuston asetustiedoston polku, lukee oletuksena tiedoston `<site-dir>/site.nt`
- `--from`: lähdekieli; oletuksena käytetään sivuston `from`-asetusta, ja jos sitä ei ole määritetty, käytetään arvoa `zh`
- `--port`: Web-vianmäärityksen portti, oletusarvo `3000`
- `--host`: Kuuntelun isäntäosoite, oletus `127.0.0.1`

### `dl`

Julkaisutila määritetään lähtökielen tiedoston `i18n/<from>/README.md` perusteella. Komponentit, joiden `publish: false`, eivät sisälly ladattavaan pakettiin. Jos julkinen komponentti on suoraan tai välillisesti riippuvainen luonnoksesta, komento ilmoittaa virheen ennen tuloskansion tyhjentämistä ja luettelee riippuvuusketjun.

Käännä julkaistavat komponentit luettaviksi itsenäisiksi ESM-hakemistoiksi, jotka säilyttävät tarvittavat ulkoiset riippuvuudet (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, jaettu runtime `_/` sekä `manifest.json`).

- `--ui-dir`: Komponenttikirjaston juurihakemisto, oletus `ui`
- `--from`: lähdekieli; oletuksena käytetään sivuston `from`-asetusta, ja jos sitä ei ole määritetty, käytetään arvoa `zh`
- `--out`: Tulohakemisto, oletus `dist/dl`
- `--tran`: Suorita `tran`-inkrementaalikäännös ennen rakennusta, oletus `false`

### `pub`

Luke ladattava paketti tiedoston `dl/manifest.json` nimien ja yhteenvetotietojen perusteella ja ohita luettelossa mainitsemattomat tiedostot. Keskeytä, jos jokin tiedosto puuttuu, polku on virheellinen tai yhteenveto ei täsmää. Luo kaksitasoinen julkaisupaketti, jonka juurikansio sisältää pakatun `<Comp>.js`-tiedoston (sisäistetty CSS, dedusoitu ja jaettu `svg/<hash>.js` sekä komponenttikohtainen hakemisto `i18n/<Comp>/<lang>.js`) sekä alihakemiston `dl/`.

- `--dl`: Ensimmäisen rakennusvaiheen tuloshakemisto, oletus `dist/dl`
- `--out`: Julkaisupaketin tulohakemisto, oletus `dist/pub`
- `--name`: Generoitavan `package.json`-paketin nimi, oletus `@webc.site/ui`
- `--ver`: Määritä paketin versiotunnus, jätettyä väliin luetaan nykyisestä työhakemistosta `package.json` tai palautetaan arvoon `0.1.0`

### `add [comp..]`

Isäntäprojektin yläkansiossa kloonataan tai nopeutetulla tavalla noudetaan automaattisesti `webc`-arkisto (oletusarvoisesti `../webc`), skannataan projektin lähdekoodi, määritetyt tyylit ja käytössä olevat sisäänrakennetut näkymät, ja tarvittavat komponentit sekä niiden välilliset riippuvuudet linkitetään pehmeästi suhteellisilla poluilla `site.nt`-tiedoston `ext`-kansioon. Pehmeät linkit poistettaessa käytetään samaa lähtökohtajoukkoa. Jos työtilassa on lähettämättömiä muutoksia, noutaminen ohitetaan. Noutovirheestä ilmoitetaan virheenä, ja paikallista kopiota voi käyttää nimenomaisesti valinnalla `--no-pull`.

- `[comp..]`: valinnainen positioparametri; jätettäessä väliin projektin viittaukset skannataan automaattisesti, annettaessa peitetyöpolut luodaan annetulle komponentille ja sen transitiivisille riippuvuuksille
- `--ext, --out`: kohdekansio, joka ohittaa sivuston `ext`-kansion; jos sitä ei ole määritetty, käytetään arvoa `ext/webc`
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
- `page` julkaisee koko `page/`-hakemiston sivuston juurikansioon. Palvelimen on kartoitettava `/zh/doc/dev` osoittamaan `/zh/doc/dev.html`. Sivuston sisäiset siirtymät lataavat JSON-tiedostoja tarpeen mukaan. 404-sivu, RSS-syöte, sivustokartta ja kuvakkeet säilytetään. `/c/`-komponenttipaketti luodaan vain, jos komponenttien esittely on käytössä ja julkaistavia komponentteja on saatavilla.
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
- `page`-komennolla voidaan määrittää erillinen resurssien tulostuskansio parametrilla `cdn_out`. Tulostuskansio määritetään suhteessa työtilaan. Käytä erillistä hakemistoa, sillä sen sisältö korvataan kokonaan onnistuneen rakennuksen jälkeen.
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

Virallisessa rakennuksessa paikalliset ja ulkoiset komponentit suodatetaan lähdekielen kuvausten mukaisesti, ja projektin juurikansiota skannattaessa luonnokset jätetään samoin pois. Luonnoskansion nimenomainen määrittäminen aiheuttaa virheen. Kehityssanakirja voi sisältää luonnoksia, mutta niitä ei saa lähettää. Komennon tulostekielen ja tiedostonimien välinen kuvaus.

- `--dir`: Skannattavien hakemistoiden taulukko, oletus `['ui']`
- `--from`: lähdekieli; oletuksena käytetään sivuston `from`-asetusta, ja jos sitä ei ole määritetty, käytetään arvoa `zh`
- `--mode`: käännöstila; tuetut arvot ovat `prod`, `comp` ja `dev`, oletusarvo on `prod`
- `--suffix`: Tuotantopaketin tiedostonimen pääte, asettaessaan tyhjäksi generoidaan paljas hash-nimi, oletus `.js`
- `--out`: Paikallinen tulostuskansio, kehitystilassa oletuksena `.cache/i18n`, muissa tiloissa oletuksena `dist/i18n`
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

Kun suoritat `webc i18n --s3`, kielipaketit ladataan sisällön hajautusarvon perusteella [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) -paketin avulla. `--suffix`-valitsin määrää, kirjoitetaanko tiedostot tunnisteellisiin kohteisiin vai ilman tunnisteita.

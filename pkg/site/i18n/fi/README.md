# Verkkosivuston rakennusrajapinta

Rakenna Markdown-dokumentit ja komponenttiesittelyt monikielisiksi staattisiksi verkkosivustoiksi tai offline-sovelluksiksi. Verkkosivusto tarjoaa esisuoritetut sivut, tarpeen mukaan ladattavat interaktiiviset komponentit, tekoälymalleille luettavat dokumentointi-indekset ja pakatut verkkosivustokartat.

Tuo `init` kohdasta `@webc.site/site` ja siirrä hankkeen juuropolku. Jokainen `init(cwd)`-kutsu luo itsenäisen tehtävän. Kutsu `setXxx`-menetelmiä tarpeen mukaan ja suorita sitten `await job.build()`. Oletusarvoina luetaan `site/site.nt` ja rakennustila on `page`. Kaikki asetusmenetelmät palauttavat nykyisen tehtävän, joten niitä voi kutsua ketjussa.

## Käyttö

Esimerkki perustuu tiedostoon [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Rakentaa staattiset sivutulosteet ilman käännösten suorittamista tai historian kirjoittamista
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Tehtävän menetelmät

### Syötteet ja rakennustilat

- `init(cwd = process.cwd())` luo itsenäisen rakennustehtävän.
- `setConf(path)` määrää sivuston asetustiedoston; jos jätetään pois, luetaan `site/site.nt`.
- `setSiteDir(dir)` määrää sivuston hakemiston, oletuksena `site`.
- `setUiDir(dir)` määrittää komponenttihakemiston; oletus on `ui`.
- `setFromLang(lang)` määrää lähtekieleen; jos jätetään pois, käytetään asetuksessa olevaa `from`- tai `zh`-arvoa.
- `setMode(mode)` valitsee tilan `page`, `app` tai `s3`; oletuksena `page`.
- `setOut(dir)` määrittää `page`- ja `app`-osuuksien lähtökansiot. Käännöksessä tiedostot kirjoitetaan samantasoiseen väliaikaiseen kansioon, ja vasta sivujen, resurssien ja komponenttipakettien käsittelyn jälkeen `<out>/<mode>` korvataan. Erilliset resurssikansiot vaihdetaan yhdessä, ja vaihdon epäonnistuessa tila palautetaan. S3-tilassa lähtökansiota ei luoda eikä tyhjennetä.
- `setCacheDir(dir)` määrää välim
- `setImportmap(enable = true)` Ohjaa, käytetäänkö konfiguraatiossa määritettyjä tuontikartoituksia. Oletuksena käytössä.
- `setExtensionless(enable)` Ohjaa, jätetäänkö staattisten resurssien tunnisteet pois. Jätettäessä pois käytetään konfiguraatiossa määritettyä arvoa. `s3`-tilassa tunnisteet jätetään oletuksena pois.
- `setTran(enable)` määrittää, kutsutaanko käännöskutsufunktiota ennen koontia. S3-tilassa käännös ohitetaan oletusarvoisesti, ja muissa tiloissa luetaan konfiguraation `tran`-asetus.
- `setWriteHistory(enable = true)` määrittää, kirjoitetaanko sivujen historia. S3-tilassa historiaa luetaan aina vain.

### Staattiset resurssit

- `setCdnOut(dir)` määrittää paikallisen koontitiedoston resurssien ulostulohakemiston.
- `setCdnPrefix(prefix)` Asettaa resurssiosoitteen etuliitteen. Vinoviiva lisätään päätteeseen tarvittaessa.
- `setSuffix(suffix)` Määrittää yhtenäisen tunniste. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ja `setBinSuffix` korvaavat sen yksittäisille resurssityypeille.
- `setEmit(emit)` määrittää käyttäjäkohtaisen staattisten resurssien kirjoittamisen. Kutsufunktio vastaanottaa parametrit `(buf, kind, ext, hash)` ja palauttaa resurssin avaimen. Markdown-avaimissa on säilytettävä `.md`-päätteeksi.
- `setS3Hooks(false)` siirtää kahden objektiryhmän hallinnan ulkoiselle julkaisijalle ja ohittaa määrityksen julkaisukutsut。
- `setConcurrency(n = 16)` rajoittaa mukautettujen resurssien kirjoituskutsujen rinnakkaisuutta. Sisäiset muisti- ja levykirjoitukset suoritetaan suoraan.

### Esikatselu ja callbackit

- `setPreview(enable)` Käynnistää paikallisen esikatselupalvelun rakennuksen jälkeen.
- `setHost(host)` ja `setPort(port)` määrittävät esikatselupalvelun kuunteluosoitteen ja portin. Jätettäessä pois käytetään konfiguraatiossa määritettyjä `preview.host`- ja `preview.port`-arvoja.
- `setTranslate(translate)` Rekisteröi käännösfunktion. Kun käännös on käytössä, `translate(conf)` kutsutaan ennen rakennusta.
- `setPublish(publish)` rekisteröi komponenttien julkaisutoiminnon. Vain kun `page` käyttää komponenttinäkymiä ja mukana on virallisia komponentteja, kutsutaan `publish(conf, comp_li, version, dict_map)`. Kirjoita tämän tehtävän `conf.out_dir`-arvo. `dict_map` tarjoaa komponenttikansioille vastaavat käsitellyt sanakirjat.

## Ulkoinen julkaisu

Tuodaan `release` osoitteesta `@webc.site/site`. Sivuston osoite luetaan komennolla `const [url, compile] = release(cwd)`, ja kun resurssin verkkonimi on sovitetu, kutsutaan `await compile(cdn_prefix, progress)`. Valinnainen `progress`-parametri vastaanottaa vaiheen nimen ja määrän.

Molemmat vaiheet käyttävät samaa `site.nt`-tiedoston lukutapahtumaa. Rakentaja palauttaa `[assets, pages, lang_li]`, ja latauksesta vastaa kutsoja; sivuston julkaisukutsu ohitetaan.

## Rakennustulokset

Reititys, esittely ja sanakirja käyttävät samaa julkaisualuetta. Esittelysivusto skannaa komponentteja virallisista komponenteista ja sivuston päätepisteistä, kun taas liiketoimintasivusto kerää komponentteja ainoastaan sivuston viittausten kautta. Luonnoksen suora tai epäsuora viittaus ilmoittaa riippuvuusketjun. Palvelinpuolen renderöinti ja komponenttien jakelu käyttävät samaa sanakirja-ainesta. Tuotantorakennus antaa päätepisteen lähdekoodin suoraan pakkaajalle ja lukee skriptit sekä tyylit päätepisteen riippuvuuskaaviosta. Vain kehityspalvelu ja `webc gen` kirjoittavat hakemistoon `site/.gen`.

`page` ja `s3` käyttävät samaa kuvakkeiden, staattisten tiedostojen ja palvelusäikeiden skriptien generointiprosessia. Staattiset tiedostot tarkistetaan yhdessä konfiguraatiossa määritettyjen tyylien kanssa, ja luonnosresursseihin viittaavat pehmeät linkit keskeyttävät rakentamisen. Levyllinen rakentaminen kopioi tavalliset staattiset tiedostot suoraan, ja generoidut kuvakkeet kirjoitetaan vain tulostehakemistoon. `page`-komponenttipaketti käyttää suoraan muistissa olevaa latausluetteloa ja tiedostoja. Tavallinen liiketoimintasivusto ei luo komponenttihakemistoa eikä esittelyn päätepistettä. `app` serialisoi sivutiedot kieleittäin ja kirjoittaa datan pakkaamisen jälkeen offline-skriptiin parametreina, jotta pakkaaja ei joutuisi jäsentämään koko sivuston sivutietoja.

`await job.build()` Palauttaa tämän rakennuksen yhteenvedon:

- `mode`: Nykyinen rakennustila.
- `page` ja `app` palauttavat arvot `out_dir` ja `cdn_out_dir`.
- S3-tila palauttaa `s3: [assets, pages]`. Ne vastaavat erillisiä resurssiverkonimiä ja pääsivustoa, ja ne tallennetaan objektien avaimina muodossa `[Buffer, MIME-tyyppi, täydellinen yhteenveto?]`. Sisäinen resurssinkirjoitin tarjoaa täydellisen yhteenveton julkaisijan käytettäväksi, kun taas julkaisija laskee sivujen ja mukautettujen kirjoitustulosten yhteenvetot. Etusivun avain on `index.html`, kielten etusivujen ja asiakirjojen avaimet ovat muotoa `zh` ja `zh/doc/dev`, ja tyyppi on `text/html; charset=utf-8`.
- `comp_li`: Rakennukseen osallistuvien komponenttien nimet.
- `lang_li`: Tämän sivuston kieliluettelo kieli-valikon järjestyksessä.
- `route_li`: Sivujen lähtöpolut ilman kielen etuliitettä.
- `lang_hash_li`: Jokaisen kielen resurssien hashit muodossa `[i18n_hash, data_hash]`.
- `cdn_prefix` on skriptien, tietojen, sanakirjojen ja fonttien yhteinen resurssiosoitteen etuliite.
- `font_math_key`: Matemaattisten fonttien osoite sivuilla, joissa on kaavoja. Jos kaavoja ei ole, arvo on tyhjä merkkijono.
- `emit_cnt` ja `dedup_cnt`: Kirjoitettujen ja duplikaattien poiston jälkeen jäljelle jäävien resurssien määrät.
- `page_count`: Kanonisten sivujen määrä ilman kieliversioita ja uudelleenohjaussivuja.
- `any_math`: Onko sivuja, jotka vaativat matemaattisten fonttien lataamisen.
- `favicon_generated`: Uudelleenkäytettiin sivuston kuvaketta tällä kerralla.
- Kun esikatselu on käytössä, palautetaan lisäksi `url` ja `server`. Palvelu suljetaan komennolla `server.stop()`.

## Sivuston konfiguraatio

Oletuskonfiguraatio tulee tiedostosta `site/site.nt`. Peruskentät:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` on sivuston juuriosoite. `name` ja `author` käytetään sivujen metatiedoissa.
- `from` määrittää lähteen kielen. Rakentaja löytää sivut kyseisen kielen hakemistosta, lukee julkaisutilan ja rekisteroi lähteen muokkausaikan.
- `lang.default` määrittää kielen, jota käytetään, kun kävijällä ei ole vastaavaa kieltä; oletus on `en`, ja sen on oltava sivuston kieliluettelossa. Kun avataan sivu ilman kieliprefiksiä, ensin täsmäytetään tallennettu valinta, sitten selaimen kieli ja lopuksi käytetään `lang.default`-asetusta.
- `lang.order` määrittää listan järjestyksessä kärkeen nostettavat kielet. Edellisessä esimerkissä englanti ja yksinkertaistettu kiina nostetaan kärkeen; sama kieli voidaan määrittää vain kerran, ja käyttöön ottamattomat kielet ohitetaan.
- Muut kielet järjestetään sisäänrakennetussa järjestyksessä, ja mukautetut kielet sijoitetaan koodin mukaan loppuun. Kun `lang.order` jätetään pois, kaikki kielet noudattavat sisäänrakennettua järjestystä. Rakentaja luo suoraan järjestetyn `LANG_LI`-listan; järjestäminen ei muuta `lang.default`-asetusta.
- `out` määrittää tulostushakemiston.
- `li` määrittää yläpalkin ulkoiset linkit kirjoitusjärjestyksessä. Avaimen nimi alkaa pienellä kirjaimella ja voi sisältää pieniä kirjaimia, numeroita, yhdysmerkkejä ja alleviivauksia. Se vastaa [LinkMenu](https://webc.site/zh/ui/LinkMenu)-komponentin kuvakeluokan nimeä. Arvo on täydellinen HTTP- tai HTTPS-osoite. Tyhjä arvo piilottaa kohteen, ja jos kohteita on vain yksi, linkki avataan suoraan.
- Mallit, sanastot, sisäänpääsypiste ja historia sijaitsevat verkkosivuston hakemistossa poluissa `pug/`, `i18n/`, `entry/` ja `history.csv`.
- `doc_comp` määrittää Markdown-asiakirjoissa käytettävät komponentit. Oletuksena `Code`, `H1`, `Md` ja `O`.
- `css` on globaalien tyylitaulujen luettelo. `app`-tilassa se ohitetaan.
- `math.font` on kaavoja sisältävien sivujen lataaman fonttien tyylitaulukko, ja `md` hallitsee asiakirjalinkkien, sisällysluettelon ja kuvien perusosoitetta sekä ulkoisten linkkien uudessa ikkunassa avautumista.
- `favicon` hallitsee sivuston kuvakkeen lähdetiedostoa, taustaväriä, varatilaa, nimeä ja teemaväriä. `app`-tilassa kuvaketta ei luoda.
- `preview.host` ja `preview.port` ovat esikatselupalvelun oletusarvot.
- Oletuksena 404-sivu renderöidään sisäänrakennetuilla tiedostoilla `pug/404.pug` ja `view/http404.js`; voit ohittaa ne paikallisilla tiedostoilla `site/pug/404.pug` tai `site/view/http404.js`, tai poistaa käytöstä asettamalla `site.nt`-tiedostossa `not_found: false`.

### Kohdekonfiguraatio ja julkaisu

`page`-, `app`- ja `s3`-osiot korvaavat vastaavan tilan asetukset. Sivuston hakemistossa sijaitseva `publish.js` eksportoi oletusarvon `{ page, app, s3 }`-objektin, joka yhdistetään vastaavaan kohdeasetukseen.

- `prefix` määrittää staattisten resurssien osoitteiden etuliitteen. `page`:n oletusarvo on `/a/`, ja `s3` on asetettava osoitteeksi, joka on eri lähteestä kuin sivusto.
- `cdn_out` määrittää paikallisen resurssihakemiston, jota käytetään vain paikallisessa ulostulossa. `suffix` määrittää resurssien päätteet. Markdown säilyttää aina `.md`-päätteen.
- `extensionless` hallitsee, jätetäänkö resurssien tiedostopäätteet pois.
- `importmap` määrittää ulkoisten riippuvuuksien kartoituksen. Sekä nimet että osoitteet joko päättyvät merkkiin `/` tai eivät kumpikaan. `app`-tilassa on pakattava kaikki riippuvuudet etukäteen, eikä tuontikartoitusta saa jättää käyttöön.
- Määritä `publish.js`-tiedostossa `s3.publish(assets, pages)`. Koostin kerää koko luettelon muistiin ja odottaa julkaisukutsujen valmistumista. Molemmissa objektiryhmissä avaimena on polku ja arvona `[Buffer, MIME-tyyppi]`. Kun kutsuja ei ole määritetty, suoritetaan vain koostaminen.
- S3 tuottaa ja pakkaa HTML:n kielikohtaisesti. Monikieliset linkit kirjoitetaan sivustokarttaan.
- Alkusivun grafiikka ylläpidetään tiedostossa [wait.svg](../../src/svg/wait.svg). Rakennusvaiheessa vain yksi SVG upotetaan suoraan koodiin. Valinnat `.W:before` ja `.W:after` käyttävät samaa `data:`-osoitetta, joten lisäkuva­pyyntöjä ei tarvita. Kaksi rengasta pyörivät eri nopeuksilla, mikä luo sisäreunassa virtaavan vaikutelman. Grafiikan muutos vaikuttaa kaikkiin sitä käyttäviin HTML-sivuihin.
- Kiinteä sisääntulopiste `/B.js` rekisteröi ensin tuontikartoituksen ja lataa sitten tyylit sekä moduuliskriptit samanaikaisesti. Kaikkien pyyntöjen päätyttyä poistetaan `body`-elementin `W`-luokka. Jos järjestelmäasetuksissa on käytössä liikevähennys, grafiikka pysyy paikallaan, ja jos skriptit on suljettu pois, statinen sisältö näytetään suoraan.
- Julkaisussa aseta `Content-Type` kohteen tyypin perusteella. Lataa ensin haškoitujen resurssien tiedostot. Ensimmäisessä kytkennössä kirjoita ensin `B.js`, sitten tavalliset sivut ja etusivu. Myöhemmissä julkaisuissa vaihda `B.js` etusivun jälkeen. Aseta `/B.js`:lle `Cache-Control: no-store`-otsake ja varmista, että CDN ja service worker ohittavat välimuistin.
- `webc site s3 --preview` tarjoaa sivut ja staattiset resurssit suoraan muistista ja ohittaa julkaisukutsut. Juuripolkua lukuun ottamatta osoitteet, jotka päättyvät vinoviivaan, ohjataan 301-ohjauksella vastaavaan osoitteeseen ilman loppuun vinoviivaa, ja kyselyparametrit säilytetään.

### Navigointi ja reititys

Sivustonsisäinen siirto määrittää reitityksen perusteella tarvittavan sivupalkin, ja pääsisältö sekä sivupalkki haetaan rinnakkain. Saman osoitteen sivupalkki ja haku jakavat käynnissä olevat pyynnöt, ja pyyntö keskeytetään vasta kun viimeinen lukija poistuu. Offline-sovellus lukee suoraan sisäänrakennetut tiedot.

Sekä `nav` että `route` käyttävät avaimena ulostulopolkua `out`; `nav`-kohdat näkyvät yläpalkissa kirjoitusjärjestyksessä, ja korostus perustuu `out`-polun staattiseen etuliitteeseen (esimerkiksi `doc/{path}` vastaa kohteita `doc` ja `doc/*`). Paikkamerkkejä käyttävissä `nav`-kohdissa `href` on määritettävä nimenomaisesti (esimerkiksi `href: doc`).

Kullekin kohteelle tuetut kentät ovat seuraavat:

- `i18n`: Käytetään vain `nav`-kohteissa ja vastaa käännösavainta; oletusarvona käytetään `out`-arvoa.
- `href`: Käytetään vain `nav`-kohteissa ja määrittää navigointilinkin kohdepolun; oletusarvona käytetään `out`-arvoa.
- `src`: Lähdetiedoston malli, joka tukee muuttujia `{lang}`, `{name}` ja `{path}`. Jos se jätetään pois, kohdetta käsitellään virtuaalisena sivuna, jolla on vain ulostulo.
- `view`: renderöinnin näkymän nimi, oletusarvo `doc`.
- `ignore`: ohitettavien tiedostonimien tai suhteellisten polkujen luettelo.
- `rss`: kun arvo on `true`, sivu lisätään oletusarvoiseen RSS-syötteeseen. Arvona voi olla myös kanavan nimi.
- `back`: Paluu-kohteeseen, joka sisältää `out`-polun, käännösavaimen `i18n` sekä tilan `mode` (`all` tai `mob`).
- `href_base`, `dir_base`, `img_base`: korvaavat asiakirjalinkkien, sisällysluettelon ja kuvien perusosoitteet.
- `ext_blank`: korvaa sen, avataanko ulkoiset linkit uudessa ikkunassa.

Asiakirjojen reitityksessä käytetään yhtenäisesti muotoa `doc/{path}` ja `href: doc`:

- `README.md` yhdistetään hakemistoreititykseen (juurihakemiston `README.md` tuotetaan polulle `doc` ja alihakemiston `<dir>/README.md` polulle `doc/<dir>`).
- Jos sivustolla on määritetty `{lang}`-muuttujaa sisältävä `doc/*`-reititys, `<doc_root>/index.nt`-tiedostossa on ilmoitettava ei-tyhjä sivupalkin järjestys (tukea on sekä tasallisille listoille että sisennetylle kartalle, ja kohteista voidaan jättää `.md`-päätteet pois). Jos järjestystä ei ole tai se on tyhjä, koonti keskeytyy välittömästi.
- Jos `index.nt`-tiedostossa jätetään `README` pois, asiakirjan aloitussivu `doc` pysyy silti ensimmäisenä; sivut, joita ei ole listattu, lisätään lopussa polkujen aakkosjärjestyksessä.
- Jos alihakemiston `name.md`-tiedosto sisältää frontmatterin poistamisen jälkeen vain yhden ensimmäisen tason otsikon (`# Otsikko`), sitä käytetään kyseisen hakemiston ryhmämerkintänä eikä siitä luoda erillistä sivua. Jos käännös puuttuu, käytetään lähdekielellistä otsikkoa. Sisältöä sisältävä `name.md` käsitellään edelleen tavallisena sivuna.

Sivut järjestetään vakaasti tulostuspolun perusteella, ja jokaisesta tulostuksesta säilytetään vain ensimmäinen osuman lähde.

- Julkaisun aikana lähdekoodin otsikossa oleva `publish: false` jättää kyseisen reitin, komponentin, sanakirjan ja monikielisen indeksen pois. Jos julkaistu komponentti tai sen esittely viittaa suoraan tai välillisesti luonnokseen, käännös luettelee riippuvuusketjun ja keskeyttyy.
- Jos julkaistun sivun käännös puuttuu, on tyhjä tai on merkitty erikseen luonnokseksi, käännös kokoaa virheet yhteen ja säilyttää aiemman julkaisukansion. Myös sanakirjasta puuttuvat sanat estävät julkaisun.
- Kehitystila (`webc dev`): `publish: false` -merkinnällä varustetut sivut ja komponentit esitetään silti tiivisteenä, päätekstinä ja demoina, ja kortissa sekä otsikossa näytetään "Julkaisematon" -tunniste, mutta ne eivät sisälly `llms.txt`:ään, `sitemap.xml`:ään eikä RSS-syötteeseen. Puuttuvat käännökset eivät estä olemassa olevien kielten selausta, ja kääntämättömän tiedoston tai blogikirjoituksen kielen polun avaus palauttaa virheen 404.

## Monikielinen indeksi

Aseta `site.nt`-tiedostossa `url`-kenttä virallisen sivuston täydelliseksi osoitteeksi, esimerkiksi `https://webc.site`. Sekä `page` että `s3` julkaisevat pääsivustolla kielihakemiston ja sivustokartan. Kehityspalvelin käyttää `page`-polkuja. Offline-sovellus tuottaa vain `index.html`- ja `app.js`-tiedostot.

- `/llms.txt` luetellaan indeksikirjoitukset kielittäin; oletuskieli on ensimmäisenä.
- `/zh/llms.txt` luetellaan otsikot, kuvaukset ja Markdown-osoitteet dokumentit-, blogit- ja komponenttiryhmissä. Muissa kielissä korvataan `zh` vastaavalla kielikoodilla.
- `/sitemap.xml` on hakukoneille lähetettävä pääindeksi. Jokainen kieli aloitetaan tiedostosta kuten `/zh/sitemap.xml.gz`. Jos osoitteiden määrä ylittää 50 000 tai tiedosto on puristamattomana yli 50 MiB, jatketaan tiedostoilla kuten `sitemap-2.xml.gz`. Julkaisussa palvellaan gzip-tiedostot sellaisenaan, jotta vältetään uudelleenpakkaus.
- Jokainen sivustokartan merkintä sisältää vain kanonisen verkkosivun osoitteen ja luettelee käytettävissä olevat käännökset sekä `lang.default`-asetukseen osoittavan `x-default`-arvon. Jos lähdetekstillä on muutoshistoria, `lastmod` lisätään. Käännöksillä ei ole erillistä muutoshistoriaa, joten tämä kenttä jätetään pois.

### Markdown-pääteksti

Vain lähetiedoston omaavat sivut viedään päätekstiksi. Koonti poistaa otsikoinnin metatiedot, ja arkistotiedostot sekä kuvat käyttävät uudelleen `md`-tiedoston perusosoitetta.

- `page` tarjoaa suoraan tiedostoja kuten `/zh/index.md` ja `/zh/doc/dev.md`. Päätekstit voivat viitata toisiinsa näiden polkujen kautta.
- S3-tilassa sisältö sijoitetaan resurssikokoelmaan, jossa avaimen nimi on `<hash>.md` ja tyyppi `text/markdown; charset=utf-8`. Koostin määrittää ensin sisällön osoitteen ja luo sen jälkeen kyseiseen osoitteeseen viittaavat sivut ja hakemiston.
- `s3`-tilassa päätekstissä olevat dokumenttien väliset linkit osoittavat kyseisen kielen verkkosivulle, jotta kahden dokumentin tiedostonimet eivät riipu toisistaan. Verkkosivu tarjoaa kyseisen version Markdown-osoitteen.

Ensimmäinen näkymä ja myöhemmät siirtymät jakavat moduulien lataustehtävät näkymätunnusten perusteella. Artikkelin vaihtuessa jo ladattu näkymäkoodi hyödynnetään uudelleen, mutta sivun sisältö ja kiinnitustila hallitaan edelleen nykyisellä sivulla. Latauksen epäonnistuessa seuraava siirtymä hakee moduulin uudelleen.

Verkkosivut viittaavat kielindeksiin `rel="describedby"`-attribuudilla ja varsinaiseen tekstiin `rel="alternate" type="text/markdown"`-attribuudilla. Sivun tai kielen vaihtaminen päivittää kansion osoitteen, kieliviestit, jakokuvauksen ja rakenteelliset tiedot yhdessä. 404-sivut merkitään `noindex`-merkinnällä.

Muodon viitteet: [llms.txt-ehdotus](https://llmstxt.org/), [verkkosivustokartta-protokolla](https://www.sitemaps.org/protocol.html) ja [Google monikielisten verkkosivujen opas](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Julkiset tiedostot

Projektin juurihakemiston `public/` vastaa verkkosivuston juuripolkua. Kehitystilassa Rsbuild tarjoaa tiedostot, ja `page` kopioi ne ulostulohakemistoon. S3-tilassa ne luetaan pääsivuston objektikokoelmaan. Offline-sovellus ei sisällä näitä tiedostoja.

- Sivuston kuvake luetaan sivustohakemiston tiedostosta `logo.svg`. Paikallisessa koontissa lähde tiedosto kopioituu nimellä `public/favicon.svg`. S3-tilassa samanniminen objekti luodaan muistiin. Molemmissa tiloissa tuotetaan myös `favicon.ico`, PNG-tiedosto sekä sovellusluettelo. Selain lukee välilehden kuvakkeen osoitteesta `/favicon.ico`.
- Kehityspalvelin lukee reititystä skannattaessa vain lähdekoodin. Kyseisen kielen käännökset haetaan vasta sivua, hakemistoa tai indeksiä käsiteltäessä. Sekä käännökset että puuttuvien käännösten tulokset välimuistitetaan seuraavaan skannaukseen asti. Julkaisun alla kaikkien sivujen käännökset tarkistetaan silti.
- Kehityspalvelin yhdistää sivuston, komponenttien ja laajennusten hakemistoihin lyhyen aikavälin kuluessa tehdyt tallennukset yhdeksi skannaukseksi. Skannaus suoritetaan järjestyksessä, ja onnistuessaan reitti vaihdetaan. Jos asetuksissa on virhe, olemassa olevat sivut säilytetään. Korjaa asetukset ja tallenna uudelleen – sen jälkeen skannaus yrittää uudelleen.
- Kehityspalvelin seuraa kuvakkeen lähdetiedostoa. Tallennuksen jälkeen kuvake luodaan uudelleen automaattisesti ja sivulle ilmoitetaan päivitys. Jos SVG:tä ei hetkessä pystytä jäsentelemään, aiempi kuvake säilytetään ja päivitys jatkuu korjaamisen jälkeen.
- Sovellusmanifesti tarjoaa 192:n ja 512:n pikselin kokoiset läpinäkyvät ja rajattavat kuvakkeet. Rajattavissa olevissa kuvakkeissa ja Apple-yhteydenottokuvakkeissa käytetään taustavärinä `favicon.bg`:tä. `favicon.pad` ilmaisee yksipuolisen varatilan 64 yksikön kokoisella kankaalla, oletusarvo on 12. Rajattavissa olevissa kuvakkeissa on pidettävä vähintään 14 yksikön varatilaa, jotta neliön muotoisen kuvion kaikki neljä kulmaa jäävät [ympyrän turvallisuusalueen](https://www.w3.org/TR/appmanifest/#icon-masks) sisään.
- Toimita kuvakkeen lähdetiedosto, sivuston konfiguraatio ja käsin ylläpidetyt julkiset tiedostot. `public/`-hakemistoon automaattisesti luotuja kuvakkeita ja sovellusmanifestia ei tarvitse toimittaa. Tiedostonimistä on luettelo projektin juurihakemistossa olevassa `.gitignore`-tiedostossa.
- Ensimmäisen käynnistyksen yhteydessä puuttuva `robots.txt` luodaan, mutta sen jälkeen käsin tehdyt muutokset säilytetään. Kun verkkotunnus muuttuu, päivitä sen sisältämän sivustokartan osoite vastaavasti.
- Verkkotunnuksen vahvistustiedosto voidaan sijoittaa hakemistoon `public/`. Sivustokartta ja RSS-syöte luodaan reitityksen perusteella, joten niitä ei tarvitse ylläpitää käsin.

## Apuvienti

Polun perusteella tuodessa saataville tulee myös seuraavat rakennukseen liittyvät apurajapinnat:

- `@webc.site/site/conf.js`:n `confLoad(options)`: parametrit sisältävät `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` ja `importmap`; palauttaa normalisoidun verkkosivuston asetukset.
- `@webc.site/site/dev.js`:n oletusviennit on kehityssivain käynnistysfunktio; parametrit sisältävät `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` ja `host`.
- `@webc.site/site/route.js`-tiedoston `routeScan(conf)`-funktio palauttaa `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Sivut, joilla on lähdetiedosto, lukevat pääsisällön `page.source.text(lang)`-funktiolla. Aiemmin `text.get(lang)`-funktiota kutsuneet kohdat korvataan tällä funktiolla, ja käännöksen olemassaolo tarkistetaan vertaamalla arvoa `undefined`-arvoon.
- [Komentorivityökalu](https://www.npmjs.com/package/@webc.site/cli) on jo määritetty käsittelemään käännösten ja komponenttien julkaisun takaisinkutsut.

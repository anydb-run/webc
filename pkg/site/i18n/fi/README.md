# Verkkosivuston rakennusrajapinta

Rakentaa verkkosivuston asetukset, Markdown-dokumentit, komponenttiorjottelut ja julkiset resurssit suhteutettavaksi staattiseksi verkkosivustoksi. Tuottaa lisäksi tarpeen mukaan ladattavia vuorovaikutussaarikkeita, kielipakkeja, sivukarttoja ja kuvakkeita. Tukee tiloja `page`, `app` ja `s3`.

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
- `setUiDir(dir)` määrää komponenttien hakemiston; jos jätetään pois, käytetään asetuksessa olevaa `ui_dir`- tai `ui`-arvoa.
- `setFromLang(lang)` määrää lähtekieleen; jos jätetään pois, käytetään asetuksessa olevaa `from`- tai `zh`-arvoa.
- `setMode(mode)` valitsee tilan `page`, `app` tai `s3`; oletuksena `page`.
- `setOut(dir)` määrää tulostuksen juuropolun; jos jätetään pois, käytetään asetuksessa olevaa `out`-arvoa. Todellinen tulos on kohdassa `<out>/<mode>`, ja `s3`-tilassa lisäksi sen alla `www`-hakemistossa. Rakennus siivoo nykyisen tilan tuloshakemiston.
- `setCacheDir(dir)` määrää välim
- `setExt(ext)` Asettaa sivun reitityksen tunniste. Oletusarvona tyhjä merkkijono. `app`-tilassa tunnustetta ei koskaan lisätä.
- `setImportmap(enable = true)` Ohjaa, käytetäänkö konfiguraatiossa määritettyjä tuontikartoituksia. Oletuksena käytössä.
- `setExtensionless(enable)` Ohjaa, jätetäänkö staattisten resurssien tunnisteet pois. Jätettäessä pois käytetään konfiguraatiossa määritettyä arvoa. `s3`-tilassa tunnisteet jätetään oletuksena pois.
- `setTran(enable)` Ohjaa, kutsutaanko käännösfunktiota ennen rakennusta. Jätettäessä pois käytetään konfiguraatiossa määritettyä `tran`-arvoa.
- `setWriteHistory(enable = true)` Ohjaa, kirjoitetaanko sivun historia. Kun poistetaan käytöstä, lukee vain jo olemassa olevan historian.

### Staattiset resurssit

- `setCdnOut(dir)` Asettaa resurssien lähtöhakemiston.
- `setCdnPrefix(prefix)` Asettaa resurssiosoitteen etuliitteen. Vinoviiva lisätään päätteeseen tarvittaessa.
- `setSuffix(suffix)` Määrittää yhtenäisen tunniste. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` ja `setBinSuffix` korvaavat sen yksittäisille resurssityypeille.
- `setEmit(emit)` Mukauttaa resurssien kirjoittamista. `emit(buf, kind, ext, hash)` vastaanottaa resurssin sisällön, tyypin numeron, tunniste ja sisällön hashin sekä palauttaa resurssin avaimen. Jätettäessä pois resurssit kirjoitetaan resurssihakemistoon. `s3`-tilassa kutsutaan lisäksi `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` Asettaa resurssien samanaikaisten kirjoitusten määrän.

### Esikatselu ja callbackit

- `setPreview(enable)` Käynnistää paikallisen esikatselupalvelun rakennuksen jälkeen.
- `setHost(host)` ja `setPort(port)` määrittävät esikatselupalvelun kuunteluosoitteen ja portin. Jätettäessä pois käytetään konfiguraatiossa määritettyjä `preview.host`- ja `preview.port`-arvoja.
- `setTranslate(translate)` Rekisteröi käännösfunktion. Kun käännös on käytössä, `translate(conf)` kutsutaan ennen rakennusta.
- `setPublish(publish)` Rekisteröi komponenttien julkaisufunktion. `page`-tilassa kutsutaan `publish(conf, cacheDir, version)`.

## Rakennustulokset

`await job.build()` Palauttaa tämän rakennuksen yhteenvedon:

- `mode`: Nykyinen rakennustila.
- `out_dir` ja `cdn_out_dir`: Sivuston juurihakemiston ja staattisten resurssien hakemiston absoluuttiset polut.
- `comp_li`: Rakennukseen osallistuvien komponenttien nimet.
- `lang_li`: Rakennuksessa käytettävät kielet.
- `route_li`: Sivujen lähtöpolut ilman kielen etuliitettä.
- `lang_hash_li`: Jokaisen kielen resurssien hashit muodossa `[i18n_hash, data_hash]`.
- `pfx_li`: Neljän resurssityypin etuliitteet: `[asset, data, i18n, font]`.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` on sivuston juuriosoite. `name` ja `author` käytetään sivujen metatiedoissa.
- `from`, `out`, `ui_dir` ja `ext` määrittävät rakennuksen oletusarvot, jotka tehtävän metodit voivat korvata.
- `pug`, `view`, `i18n`, `entry`, `history` ja `public` ovat sivuston hakemistoon tai projektin juureen suhteellisia polkuja.
- `doc_comp` määrittää Markdown-asiakirjoissa käytettävät komponentit. Oletuksena `Code`, `H1`, `Md` ja `O`.
- `css` on globaalien tyylitaulujen luettelo. `app`-tilassa se ohitetaan.
- `math.font` on kaavoja sisältävien sivujen lataaman fonttien tyylitaulukko, ja `md` hallitsee asiakirjalinkkien, sisällysluettelon ja kuvien perusosoitetta sekä ulkoisten linkkien uudessa ikkunassa avautumista.
- `favicon` hallitsee sivuston kuvakkeen lähdetiedostoa, taustaväriä, varatilaa, nimeä ja teemaväriä. `app`-tilassa kuvaketta ei luoda.
- `preview.host` ja `preview.port` ovat esikatselupalvelun oletusarvot.
- `not_found.view` määrittää 404-sivun näkymän. Jos jätetään pois, tarkistetaan, onko tiedosto `pug/404.pug` olemassa.

### Kohdekonfiguraatio ja julkaisu

Osiot `page`, `app` ja `s3` korvaavat vastaavien tilojen konfiguraatiot. `publish`-osoitteen JS-moduuli tuottaa oletusarvoisesti `{ page, app, s3 }`-objektin, joka yhdistetään vastaavaan kohdekonfiguraatioon.

- `prefix` määrittää staattisten resurssien osoitteiden etuliitteen. `page`:n oletusarvo on `/a/`, ja `s3` on asetettava osoitteeksi, joka on eri lähteestä kuin sivusto.
- `cdn_out` määrittää staattisten resurssien ulostulohakemiston, `suffix` resurssien tiedostopäätteet ja `ext` sivureittien laajennuksen.
- `extensionless` hallitsee, jätetäänkö resurssien tiedostopäätteet pois.
- `importmap` määrittää ulkoisten riippuvuuksien kartoituksen. Sekä nimet että osoitteet joko päättyvät merkkiin `/` tai eivät kumpikaan. `app`-tilassa on pakattava kaikki riippuvuudet etukäteen, eikä tuontikartoitusta saa jättää käyttöön.
- `s3.upload` vastaanottaa resurssin avaimen, sisällön ja MIME-tyypin staattisten resurssien lataamiseksi. Jos jätetään pois, resurssit kirjoitetaan vain paikalliseen hakemistoon.

### Navigointi ja reititys

`nav` määrittää navigointikohteet. Jokainen kohde sisältää `key`:n, `href`:n ja valinnaisen `match`:in. `key` vastaa käännösavainta, `href` on kohdesivun ulostulopolku ja `match` määrittää, korostetaanko kyseinen kohde.

`route` määrittää sivujen lähteet ja ulostulot. Jokaisen kohteen kentät ovat:

- `src`: lähdetiedoston malli, joka tukee muuttujia `{lang}`, `{name}` ja `{path}`. Jos jätetään pois, sivu tulkitaan sisältävän ainoastaan ulostulon.
- `out`: ulostulopolun malli, jossa voidaan käyttää samoja paikkamerkkejä kuin `src`:ssä.
- `view`: renderöinnin näkymän nimi, oletusarvo `doc`.
- `ignore`: ohitettavien tiedostonimien tai suhteellisten polkujen luettelo.
- `rss`: kun arvo on `true`, sivu lisätään oletusarvoiseen RSS-syötteeseen. Arvona voi olla myös kanavan nimi.
- `back`: paluukohde, joka sisältää `out`:in, käännösavaimen `label`:in ja `mode`:n (`all` tai `mob`).
- `href_base`, `dir_base`, `img_base`: korvaavat asiakirjalinkkien, sisällysluettelon ja kuvien perusosoitteet.
- `ext_blank`: korvaa sen, avataanko ulkoiset linkit uudessa ikkunassa.

Markdown-sivut, joiden frontmatterissa on `publish: false`, ohitetaan. Sivut järjestetään ulostulopolun mukaan vakaasti, ja samalle ulostulolle säilytetään vain ensimmäinen osuva lähde.

## Julkiset tiedostot

Projektin juurihakemistossa oleva `public/` vastaa sivuston juuripolkua. Kehitystilassa Rsbuild tarjoaa tiedostot suoraan, ja `page`:n ja `s3`:n rakentamisen aikana ne kopioidaan sivuston juurihakemistoon. Nämä tiedostot eivät sisälly offline-`app`:iin.

- Sivuston kuvake luetaan oletusarvoisesti tiedostosta `site/logo.svg`. `favicon.src`:llä voidaan määrittää suhteellinen polku sivuston konfiguraatiotiedostoon nähden. Rakennuksen aikana lähdetiedosto kopioidaan muuttumattomana kohteeseen `public/favicon.svg`, ja lisäksi luodaan `favicon.ico`, PNG-muotoinen versio sekä sovellusmanifesti. Selain lukee välilehtikuvakkeen osoitteesta `/favicon.ico`.
- Kehityspalvelin seuraa kuvakkeen lähdetiedostoa. Tallennuksen jälkeen kuvake luodaan uudelleen automaattisesti ja sivulle ilmoitetaan päivitys. Jos SVG:tä ei hetkessä pystytä jäsentelemään, aiempi kuvake säilytetään ja päivitys jatkuu korjaamisen jälkeen.
- Sovellusmanifesti tarjoaa 192:n ja 512:n pikselin kokoiset läpinäkyvät ja rajattavat kuvakkeet. Rajattavissa olevissa kuvakkeissa ja Apple-yhteydenottokuvakkeissa käytetään taustavärinä `favicon.bg`:tä. `favicon.pad` ilmaisee yksipuolisen varatilan 64 yksikön kokoisella kankaalla, oletusarvo on 12. Rajattavissa olevissa kuvakkeissa on pidettävä vähintään 14 yksikön varatilaa, jotta neliön muotoisen kuvion kaikki neljä kulmaa jäävät [ympyrän turvallisuusalueen](https://www.w3.org/TR/appmanifest/#icon-masks) sisään.
- Toimita kuvakkeen lähdetiedosto, sivuston konfiguraatio ja käsin ylläpidetyt julkiset tiedostot. `public/`-hakemistoon automaattisesti luotuja kuvakkeita ja sovellusmanifestia ei tarvitse toimittaa. Tiedostonimistä on luettelo projektin juurihakemistossa olevassa `.gitignore`-tiedostossa.
- Ensimmäisen käynnistyksen yhteydessä puuttuva `robots.txt` luodaan, mutta sen jälkeen käsin tehdyt muutokset säilytetään. Kun verkkotunnus muuttuu, päivitä sen sisältämän sivustokartan osoite vastaavasti.
- Verkkotunnuksen vahvistustiedosto voidaan sijoittaa hakemistoon `public/`. Sivustokartta ja RSS-syöte luodaan reitityksen perusteella, joten niitä ei tarvitse ylläpitää käsin.

## Apuvienti

Polun perusteella tuodessa saataville tulee myös seuraavat rakennukseen liittyvät apurajapinnat:

- `@webc.site/site/conf.js`-moduulin `confLoad(options)`: parametreina ovat `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` ja `importmap`. Palauttaa normalisoidun sivuston konfiguraation.
- `@webc.site/site/dev.js`-moduuli tuo oletusarvoisesti kehityspalvelimen käynnistysfunktion. Parametreina ovat `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` ja `host`.
- `@webc.site/site/route.js`-moduulin `routeScan(conf)`: palauttaa `{ comp_li, lang_li, page_li }`.
- `@webc.site/site/public.js`-moduulin `publicCopy({ public_dir, out_dir, worker_file })` kopioi julkiset tiedostot ja rakentaa Service Workerin. `faviconWatch(conf, cache_dir, reload)` seuraa kuvakkeen lähdetiedostoa.
- `@webc.site/site/history.js`-moduulin `historyRead(csv_path)` lukee sivuhistorian. `historySync(csv_path, item_li, cwd, now_iso?)` yhdistää ja kirjoittaa historian.
- [Komentorivityökalu](https://www.npmjs.com/package/@webc.site/cli) on jo määritetty käsittelemään käännösten ja komponenttien julkaisun takaisinkutsut.

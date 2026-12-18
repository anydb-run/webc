# @webc.site/rsbuild

WebC:lle suunnattu [Rsbuild](https://rsbuild.dev/)-käännöslisäosa, tyylien tarkistaja ja yhteinen aloituskoodin generaattori.

Vastaa Stylus-käännöksen liittämisestä ja komponenttien välistä tyylin rajoituksia tarkistamisesta, muokkaa `$i18n`-makroja komponentti- ja esittelyrajauksen mukaisesti, tarjoaa kehitysvaiheessa kielipaketteja tarpeen mukaan sekä SSE-palautusrajapinnan ja luo ajoajan polkukartan sekä aloituskoodin.

## Käyttö

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Luo WebC-Stylus- ja $i18n-käännöslisäosia sisältävä konfiguraatio
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Tarkista komponenttien tyylisäännöt (kielletty komponenttien väliset @import-käytöt _.styl-tiedostoissa)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rajapinnat

### rsbuildConf

`rsbuildConf(opts = {})` luo kokonaisen Rsbuild-konfiguraatio-objektin:

- `cwd`: projektin juurihakemisto, oletuksena `process.cwd()`.
- `entry`: Rsbuildin sisääntulo-objekti, esimerkiksi `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: tulosihakemisto suhteessa `cwd`:ään, oletuksena `'dist'`.
- `html_template`: sivun pohjan polku, voimassa vain jos HTML-laajennusta ei ole poistettu käytöstä.
- `asset_prefix`: resurssien osoite-etuliite; jos se jätetään pois, käytetään Rsbuildin oletusarvoa.
- `clean_dist`: määrittää, tyhjennetäänkö tulosihakemisto ennen koontia, oletuksena käytössä tuotantotilassa.
- `flat_hash`: kun arvo on `true`, resurssit levitetään tulosihakemiston juureen käyttäen 12-merkkistä sisällön hajautusarvoa ja `flat_ext_li`-parametrin määrittämää päätteettä. Esikatselu- ja sivuston koontitiloissa käytetään tätä tilaa.
- `single_bundle`: kun arvo on `true`, asynkroniset koodilohkot ja sisäistetyt tyylit poistetaan käytöstä sekä kuvat ja muut resurssit muunnetaan Data URL -muotoon, jolloin luodaan yksi offline-paketti.
- `imports`: ulkoisten riippuvuuksien kartoitus; avaimina toimivat moduulinimet tai `/`-merkillä päättyvät etuliitteet, ja vastaavat tuonnit säilytetään alkuperäisinä ESM-ulkoistuksina.
- `flat_ext_li`: `flat_hash`-tilassa käytettävä `[js, css, font, svg, png]`-päätteiden luettelo, oletuksena `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: lähtökieli, oletuksena `zh`.
- `is_prod`: määrittää, käytetäänkö tuotantotilaa, oletuksena `false`. Kun se on käytössä, asetetaan `mode: 'production'` ja arvo välitetään laajennuksille.
- `manifest` ja `demo_manifest`: tuotantotilan kielipakettien luetteloita, joilla luodaan `i18nReg` ja `i18nDemo`.
- `define`: käännösaikainen vakiojen korvaustaulukko.
- `disable_html`: kun arvo on `true`, HTML-laajennus poistetaan käytöstä.
- `emit_manifest`: kun arvo on `true`, luodaan Rsbuildin manifestitiedosto.
- `onI18n`: sanakirjan päivityskutsu `onI18n(comp_key)`; jos se jätetään pois, päivitykset lähetetään SSE-yhdyskäytävällä.
- `extra_plugins`: Rsbuild-laajennusten luettelo, joka lisätään WebC-laajennusten jälkeen.
- `extra_alias`: aikakäytön aliaasin polkujen laajennus, joka voi korvata sisäänrakennetut kartoitukset.

Konfiguraatiossa käytetään kiinnitettynä `web`-ympäristöä, ja valvonnassa sivuutetaan `.git`, `node_modules` sekä kaiken syvyysluvun `i18n`-hakemistot.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` tuodaan oletussisääntulosta; kaikki kentät voidaan jättää pois. `cwd` on oletuksena `process.cwd()`, `from_lang` oletuksena `zh`, `is_prod` oletuksena `false` ja luettelot oletuksena tyhjiä objekteja.

Kehityspyyntöjen etuliite `DEV_I18N_PREFIX` ja tapahtumavirran polku `I18N_WATCH_PATH` tuodaan moduulista `@webc.site/rsbuild/const.js`; arvot ovat `/_i18n/` ja `/_i18n_watch`. Laajennuksen toimintoihin kuuluvat:

- Muunnetaan `.styl`-tiedostot suorittamalla ensin `stylCheck` ja käännettämällä sitten `@1-/stylus`-moduulilla.
- Muunnetaan `.pug`-pohjat selaimessa toimiviksi DOM-päivitysmoduuleiksi.
- Muunnetaan `$i18n`-makron tuontia sisältävät moduulit käyttäen `@webc.site/compile`-moduulin `i18nFile`-toimintoa; etsitään lähin `i18n/<from_lang>/_.nt` ylöspäin ja muunnos katkaistaan automaattisesti `demo/`-hakemiston rajalle, jotta esittelytiedostot eivät käytä vahingossa komponentin omia merkintöjä.
- Tuotantotilassa pääpaketin merkinnät käsitellään `manifest`-luettelon avulla `i18nReg`-arvoksi ja esittelypaketin merkinnät `demo_manifest`-luettelon avulla `i18nDemo`-arvoksi.
- Kehityspalvelin tarjoaa `/_i18n/<comp_key>/<lang>.js`-rajapinnan tarpeen mukaan tapahtuvaan kääntämiseen sekä `/_i18n_watch`-SSE-lähetyksen. Kun `.nt`-tiedostoja muutetaan, kutsutaan `onI18n(comp_key)`-toimintoa; jos se on jätetty pois, päivitys lähetetään SSE-asiakkaille.

### boot ja runtimeMapBuild

Tuodaan moduulista `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: tulkitaan `@webc.site/rsbuild/css.js`- ja `@webc.site/pugc/rt.js`-moduulien todelliset polut ja palautetaan `{ alias, dl_map }`. `alias` auttaa Rsbuildia tulkitsemaan aikakäytön tuonnit, ja `dl_map` kartoittaa moduulinimet muotoon `[lataustiedostonimi, absoluuttinen polku]`.
- `i18nBootCode(opts)`: luo kieliohjauskoodin merkkijonon. `opts`-parametrissa voidaan määrittää seuraavat kentät:
  - `ui_root`: komponenttien hakemisto, jota käytetään `ui/$i18n/_.js`-tiedoston paikantamiseen.
  - `lang_li`: käytettävissä olevien kielten luettelo.
  - `from_lang`: lähtökieli, oletuksena tyhjä merkkijono.
  - `lang_expr`: alkukielenä välitettävä lauseke merkkijonona; jos se jätetään pois, aikakäyttö havaitsee kielen automaattisesti.
  - `lang_hash_li`: koko sivuston kielipakettien hajautusarvojen luettelo. Jos se välitetään, luodaan `setPacks(lang_base, lang_hash_li)`-kutsu.
  - `lang_base`: kielipakettien etuliite, oletuksena `'/'`.
  - `dev_watch`: kun arvo on `true`, `$i18n/dev.js`-tiedostosta tuodaan `devWatch` ja yhdistetään se kuumapäivitysten tapahtumavirtaan.

### stylCheck ja stylCompile

Tuo moduulista `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: tarkistaa kaikki `/_.styl`-päätteiset tiedostot `@import`-sääntöjen varalta. Jos komponenttien välisiä viittauksia havaitaan, heitetään `[10, message]`-muotoinen strukturoitu virhe ja suositellaan tuontia `_.js`-tiedostoon.
- `stylCompile(code, file_path)`: suorittaa ensin `stylCheck`-toiminnon ja kääntää sitten koodin `@1-/stylus`-moduulilla CSS-merkkijonoksi, joka säilyttää alkuperäisen lomituksen. Tätä sisäänkäyntipistettä käyttävät kehitysesikatselu, sivustojen koonti ja komponenttien jakelu.

### Tyylien syöttö ja tapahtumavirta

- `css(txt, root = globalThis.document)`: Tuodaan moduulista `@webc.site/rsbuild/css.js`. Sisällyttää tyylitekstin määritettyyn asiakirjaan tai Shadow Rootiin, poistaa duplikaatit säiliön perusteella ja palauttaa sisällytetyn `CSSStyleSheet`-olioin tai `<style>`-elementin; palauttaa `null`, jos sisältö on duplikaatti tai epäkelvollinen.
- `cssLoad(url, doc = globalThis.document)`: Sisällyttää asiakirjaan tyylitaulukkolinkin osoitteeseen `url`, poistaa duplikaatit osoitteen perusteella ja palauttaa `<link>`-elementin tai `null`.
- `sseHub()`: Tuodaan moduulista `@webc.site/rsbuild/sse.js` ja palauttaa `{ serve, broadcast, close }`. `serve(req, res)` ottaa haltuunsa SSE-vastauksen, `broadcast(data = 'reload')` lähettää viestin kaikille asiakkaille ja `close()` lopettaa sekä tyhjentää kaikki asiakasyhteydet.

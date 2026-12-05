# @webc.site/rsbuild

Web- ja [Lynx](https://lynxjs.org/)-puolen rakennukset yhdistävä [Rsbuild](https://rsbuild.dev/)-laajennuskokoelma ja kehityspalvelimen välitysohjelma.

Vastaa Stylus-käännöksen ja komponenttien välisten tyylirajoitusten tarkistuksen liittämisestä, `$i18n`-makrojen reaaliaikaisesta muunnostuksesta, kehitysvaiheen kielipakettipyyntörajapinnan ja tiedostomuutosten kuumakäytön tarjoamisesta sekä komponenttien esittelysivuston resurssien indeksi-rajapinnasta.

## Käyttö

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Luo Web-Rsbuild-konfiguraatio, joka sisältää esittelysivuston kehitysvälitysohjelman
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Luo Lynx-Rsbuild-konfiguraatio, joka sisältää SSE-uudelleenlatauskanavan
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Tarkista komponenttien tyylisäännöt (kielletty komponenttien väliset @import-käytöt _.styl-tiedostoissa)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Rajapinnat

### rsbuildConf

`await rsbuildConf(opts)` luo täydellisen Rsbuild-konfiguraatio-objektin:

- Yleiset asetukset: `cwd`, `target` (`'web'` tai `'lynx'`), `entry`, `out_dir` (oletus `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-puolen omat asetukset: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kun `target: 'lynx'` valitaan, ladataan [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), joka ohjaa `@webc.site/web`, `clip.js` ja `scroll.js` automaattisesti [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-paketin vastaaviin toteutuksiin ja määrittää `all-in-one`-paketinjakostrategian

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` sekä pysyvä tapahtumavirtapolku `I18N_WATCH_PATH` (`'/_i18n_watch'`) viedään oletuslähtökohtaan:

- Suoritetaan `stylCheck` ennen `.styl`-tiedostojen muuntamista
- Kun muunnetaan `$i18n`-merkintöjä sisältäviä `.js`-moduuleja, etsitään komponentin `i18n/<from_lang>/_.nt`-tiedosto yläsuunnasta ja kutsutaan `i18nTransform`
- Kehityspalvelin sisältää `/_i18n/<comp_key>/<lang>.js`-rajapinnan tarpeen mukaiseen käännökseen ja `.nt`-tiedostomuutosten tarkkailuun perustuvan SSE-lähetyksen

### stylCheck ja stylCompile

Tuo moduulista `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: tarkistaa, sisältävätkö kaikki `/_.styl`-päätyiset tiedostot `@import`-sääntöjä; jos komponenttien välinen viittaus havaitaan, heitetään strukturoitu virhe, joka ohjeistaa tuomaan moduulin `_.js`-tiedostoon
- `stylCompile(code, file_path, compress = false)`: suorittaa ensin `stylCheck`in ja kääntää sitten tiedoston puhtaaksi CSS-merkkijonoksi [Stylus](https://stylus-lang.com/)-kääntimellä

### pluginLynxReload ja lanIpFind

Tuo moduulista `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: rekisteröi `RELOAD_PATH` (`'/_webc_reload'`)-SSE-päätepisteen, joka lähettää isäntäasiakkaalle viestin `data: reload` jokaisen Lynx-puolen onnistuneen inkrementaalisen käännöksen jälkeen
- `lanIpFind()`: palauttaa koneen ensimmäisen ei-palautusverkon IPv4-paikkatunnisteen, jota voidaan käyttää mobiililaitteella QR-koodin skannaamiseen tai debuggauosoitteen syöttämiseen

### Esittelysivuston työkalut ja laajennukset

Tuo moduulista `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: estää esittelysivuston kehitystilassa pyynnöt poluille `/ls/<lang>.json` ja `/doc/<Comp>/<lang>.md` sekä palauttaa dynaamisesti komponenttiluettelon ja dokumentaation
- Apuviiennit: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

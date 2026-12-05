# @webc.site/rsbuild

Web eta [Lynx](https://lynxjs.org/) bi helburuetarako eraikitzaile unifikatuentzako [Rsbuild](https://rsbuild.dev/) plugin-multzoa eta garapen-zerbitzari middleware-a.

Stylus konpilazioa eta osagai arteko estilo-murrizketen egiaztapena montatzeko, `$i18n` makroak denbora errealean berridazteko, garapen-faseko hizkuntza-paketeen eskaketen interfazea eta fitxategi-aldaketen hot-reload-a emateko, baita osagai erakustalde gunearen baliabide-erreferentzien interfazea ere.

## Erabilera

Adibidea [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-tik:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Erakustalde gunearen garapen middleware-a duen Web Rsbuild konfigurazioa sortu
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE bikoizte-kanaletik Lynx Rsbuild konfigurazioa sortu
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Osagaien estilo arauak egiaztatu (_.styl fitxategietan osagai arteko @import debekatuta)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfazea

### rsbuildConf

`await rsbuildConf(opts)`-k Rsbuild konfigurazio-objektu osatua sortzen du:

- Aukera orokorrak: `cwd`, `target` (`'web'` edo `'lynx'`), `entry`, `out_dir` (lehenetsia: `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-eko aukera espezifikoak: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` hautatzean, [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) kargatzen da; `@webc.site/web`, `clip.js` eta `scroll.js` automatikoki bideratzen dira [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-ko baliokideen errealizazioetara, eta `all-in-one` zatiketa-estrategia konfiguratzen da

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` eta irabazi-iragankorraren gertaera-ibai bidea `I18N_WATCH_PATH` (`'/_i18n_watch'`) lehenetsitako sarreratik esportatzen dira:

- `.styl` bihurtzean, lehenik `stylCheck` exekutatu
- `$i18n` duen `.js` moduloak bihurtzean, gorailera osagaiaren `i18n/<from_lang>/_.nt` fitxategia lokalizatu eta `i18nTransform` deitu
- Garapen-zerbitzaileak `/_i18n/<comp_key>/<lang>.js` eskaera-araerako konpilazio interfazea eta `.nt` fitxategien aldaketak monitorizatzeko SSE bidalketak barne ditu

### stylCheck eta stylCompile

`@webc.site/rsbuild/stylCheck.js`-tik inportatuta:

- `stylCheck(code, file_path)`: `/_.styl`-en amaitzen diren fitxategi guztietan `@import` arauak agertzen diren begiratu; osagai arteko erreferentzia aurkitzean, egituratutako erroreaka sortu eta `_.js`-en inportatzeko gomendatu
- `stylCompile(code, file_path, compress = false)`: Lehenik `stylCheck` exekutatu, eta gero [Stylus](https://stylus-lang.com/) erabiliz CSS garbi gisa konpilatu

### pluginLynxReload eta lanIpFind

`@webc.site/rsbuild/lynxReload.js`-tik inportatuta:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE endpoint-a erregistratu; Lynx konpilazio inkremental batek erroreik ez duenean, ostalari-klientearentzat `data: reload` bidali
- `lanIpFind()`: Lokaleko lehen IPv4 LAN helbide ez-loopback-a itzuli, gailu mugikorrak QR kodea eskaneatzeko edo arakatze-helbidea sartzeko

### Erakustalde gunearen tresnak eta pluginak

`@webc.site/rsbuild/site.js`-tik inportatuta:

- `pluginSite({ cwd, ui_dir, from_lang })`: Erakustalde gunearen garapen moduan, `/ls/<lang>.json` eta `/doc/<Comp>/<lang>.md` blokeatu eta osagai zerrenda eta dokumentazioa dinamikoki itzuli
- Esportazio laguntzaileak: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

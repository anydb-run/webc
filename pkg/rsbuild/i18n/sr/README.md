# @webc.site/rsbuild

Skup plug-ina i posrednički sloj razvojnog servera za [Rsbuild](https://rsbuild.dev/) koji ujedinjuje izgradnju za Web i [Lynx](https://lynxjs.org/).

Odgovoran je za montiranje kompilacije Stylusa i provere stilskih ograničenja između komponenti, u realnom vremenu prepisivanje makra `$i18n`, obezbeđivanje interfejse za zahteve jezičkih paketa tokom razvoja i tople obnove pri promenama datoteka, kao i interfejse za indeksiranje resursa sajta za prikaz komponenti.

## Korišćenje

Demonstracija iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generiše Web Rsbuild konfiguraciju sa razvojnim posredničkim slojem sajta za prikaz
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generiše Lynx Rsbuild konfiguraciju sa SSE kanalom za ponovno učitavanje
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Validira pravila stilova komponenti (zabranjen @import između komponenti u _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfejsi

### rsbuildConf

`await rsbuildConf(opts)` generiše potpuni objekat Rsbuild konfiguracije:

- Opšte opcije: `cwd`, `target` (`'web'` ili `'lynx'`), `entry`, `out_dir` (podrazumevano `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcije specifične za Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kada je izabran `target: 'lynx'`, učitava se [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), nakon čega se `@webc.site/web`, `clip.js` i `scroll.js` automatski preusmeravaju na odgovarajuće implementacije u [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) i konfigurise strategija podeljenja paketa `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` i stalna putanja toka događaja `I18N_WATCH_PATH` (`'/_i18n_watch'`) izvoze se iz podrazumevanog ulaza:

- Pre konverzije `.styl` datoteka izvršava se `stylCheck`
- Pri konverziji `.js` modula koji sadrže `$i18n`, locira se komponenta `i18n/<from_lang>/_.nt` ka gore i poziva se `i18nTransform`
- Razvojni server ugrađuje interfejs za kompilaciju po potrebi `/_i18n/<comp_key>/<lang>.js` i SSE guranje praćenja datoteka `.nt`

### stylCheck i stylCompile

Uvoz iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Proverava da li se u svim datotekama koje se završavaju na `/_.styl` pojavljuju pravila `@import`; pri otkrivanju reference između komponenti baca strukturiranu grešku i upućuje na uvoz u `_.js`
- `stylCompile(code, file_path, compress = false)`: Prvo izvršava `stylCheck`, zatim koristi [Stylus](https://stylus-lang.com/) za kompilaciju u čist CSS niz

### pluginLynxReload i lanIpFind

Uvoz iz `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registruje SSE krajnju tačku `RELOAD_PATH` (`'/_webc_reload'`); nakon svake inkrementalne kompilacije Lynx-a bez grešaka, šalje `data: reload` domaćem klijentu
- `lanIpFind()`: Vraća prvu lokalnu IPv4 adresu mreže ovog računara koja nije petlja, za skeniranje QR koda ili unos adrese za otklanjanje grešaka sa mobilnog uređaja

### Alati i plug-inoi za sajt za prikaz

Uvoz iz `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: U razvojnom režimu sajta za prikaz presreće `/ls/<lang>.json` i `/doc/<Comp>/<lang>.md`, dinamički vraćajući spisak komponenti i dokumentaciju
- Pomoćni izvozi: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

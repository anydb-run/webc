# @webc.site/rsbuild

Kolekcija [Rsbuild](https://rsbuild.dev/) pluginova i posredni softver razvojnog poslužitelja za ujednoćenu izgradnju na Web i [Lynx](https://lynxjs.org/) platformama.

Ovlašten za povezivanje kompilacije Stylusa i provjere stilskih ograničenja između komponenti, u realnom vremenu prepisivanje makroa `$i18n`, pružanje sučelja za zahtjeve jezičnih paketa u razvojnom ciklusu i tople osvježavanje prilikom promjena datoteka, te sučelje za indeks resursa web-locale za prikaz komponenti.

## Korištenje

Primjer iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generira web Rsbuild konfiguraciju s posrednim softverom za razvoj prikaznog web-mjesta
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generira Lynx Rsbuild konfiguraciju s SSE kanalom za ponovno učitavanje
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Provjerava pravila komponentinskih stilova (zabrana međukomponentne @import u _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Sučelje

### rsbuildConf

`await rsbuildConf(opts)` generira potpun objekt Rsbuild konfiguracije:

- Opće opcije: `cwd`, `target` (`'web'` ili `'lynx'`), `entry`, `out_dir` (zadano `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specifične opcije: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Odabir `target: 'lynx'` učitava [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), automatski preusmjerava `@webc.site/web`, `clip.js` i `scroll.js` na odgovarajuće implementacije u [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) te konfigurira `all-in-one` strategiju podjele paketa

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` i stalna putanja event streama `I18N_WATCH_PATH` (`'/_i18n_watch'`) izvozena su iz zadane točke:

- Prije pretvorbe `.styl` pokreće `stylCheck`
- Prije pretvorbe `.js` modula koji sadrži `$i18n`, locira komponentni `i18n/<from_lang>/_.nt` i poziva `i18nTransform`
- Razvojni poslužitelj ugrađuje sučelje za kompilaciju po potrebi `/_i18n/<comp_key>/<lang>.js` i SSE push nadzor `.nt` datoteka

### stylCheck i stylCompile

Uvozi se iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Provjerava jesu li u svim datotekama koje se završavaju s `/_.styl` prisutna pravila `@import`; prilikom otkrivanja međukomponentnih referenci baca strukturiranu grešku uz preporuku da se uvozi u `_.js`
- `stylCompile(code, file_path, compress = false)`: Prvo pokreće `stylCheck`, zatim koristi [Stylus](https://stylus-lang.com/) za kompilaciju u čisti CSS string

### pluginLynxReload i lanIpFind

Uvozi se iz `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registrira SSE završnu točku `RELOAD_PATH` (`'/_webc_reload'`), nakon svakog uspješnog inkrementalnog kompiliranja Lynxa šalje `data: reload` domaćem klijentu
- `lanIpFind()`: Vraća prvu ne-loopback IPv4 LAN adresu lokalnog stroja, za skeniranje QR koda ili unos adresе za otklanjanje grešaka na mobilnim uređajima

### Alati i pluginovi za web-lokalu za prikaz

Uvozi se iz `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: U razvojnom načinu web-locale za prikaz presreće `/ls/<lang>.json` i `/doc/<Comp>/<lang>.md` te dinamički vraća popis komponenti i dokumentaciju
- Pomoćni izvoz: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

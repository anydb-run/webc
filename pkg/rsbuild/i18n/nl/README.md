# @webc.site/rsbuild

Een uniforme set [Rsbuild](https://rsbuild.dev/)-plugins en dev-server-middleware voor zowel de Web- als de [Lynx](https://lynxjs.org/)-target.

Verantwoordelijk voor het aansluiten van Stylus-compilatie en cross-component stijlbeperkingen, real-time herschrijven van `$i18n`-macro's, het bieden van een dev-time taalpakket-API en hot-reload bij bestandswijzigingen, alsook een bronindex-API voor de component-showcasesite.

## Gebruik

Voorbeeld uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer een Web Rsbuild-configuratie met showcase-dev-middleware
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genereer een Lynx Rsbuild-configuratie met een SSE-reloadkanaal
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valideer componentstijlregels (geen cross-component @import in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interface

### rsbuildConf

`await rsbuildConf(opts)` genereert een volledig Rsbuild-configuratieobject:

- Algemene opties: `cwd`, `target` (`'web'` of `'lynx'`), `entry`, `out_dir` (standaard `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specifieke opties: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Bij selectie van `target: 'lynx'` wordt [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) geladen; `@webc.site/web`, `clip.js` en `scroll.js` worden automatisch omgeleid naar de corresponderende implementaties in [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), met een `all-in-one`-bundelstrategie.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` en het persistente eventstream-pad `I18N_WATCH_PATH` (`'/_i18n_watch'`) worden geëxporteerd vanuit het standaard-ingangspunt:

- Voer `stylCheck` uit vóór de transformatie van `.styl`
- Bij transformatie van `.js`-modules met `$i18n` wordt de component's `i18n/<from_lang>/_.nt` omhoog opgezocht en wordt `i18nTransform` aangeroepen
- De dev-server bevat een ingebouwde `/_i18n/<comp_key>/<lang>.js`-onderaanvraag-compilieroutine en een SSE-push bij `.nt`-bestandswijzigingen

### stylCheck en stylCompile

Geïmporteerd uit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: controleert of bestanden die eindigen op `/_.styl` `@import`-regels bevatten; bij cross-component referenties wordt een gestructureerde fout gegooid met de aanwijzing om in `_.js` te importeren
- `stylCompile(code, file_path, compress = false)`: voert eerst `stylCheck` uit en compileert daarna met [Stylus](https://stylus-lang.com/) naar een pure CSS-reeks

### pluginLynxReload en lanIpFind

Geïmporteerd uit `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registreert het `RELOAD_PATH`-SSE-eindpunt (`'/_webc_reload'`) en stuurt na elke foutloze Lynx-incrementele compilatie `data: reload` naar de hostclient
- `lanIpFind()`: geeft het eerste niet-loopback IPv4-LAN-adres van de lokale machine terug, voor QR-code-scannen of invoer van een debug-adres op een mobiel apparaat

### Showcase-sitewerktuigen en -plugins

Geïmporteerd uit `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: in showcase-dev-modus worden `/ls/<lang>.json` en `/doc/<Comp>/<lang>.md` afgevangen en dynamisch een componentenlijst en documentatie teruggegeven
- Hullexporten: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

# @webc.site/rsbuild

Geünifiseerde [Rsbuild](https://rsbuild.dev/) pluginsameling en ontwikkelingsbediener-middleware vir twee-platform-opsbou van Web en [Lynx](https://lynxjs.org/).

Verantwoordlik vir die montering van Stylus-kompilering en inter-komponent-stylbeperkingskontrole, realtyd-herskrywing van `$i18n`-makros, verskaffing van talepak-versoek-interfaces en lêer-wysigings-warm herlaai tydens ontwikkeling, sowel as komponent-uitstallingstasie-bron-interfaces.

## Gebruik

Voorbeeld van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer Web Rsbuild-konfigurasie met uitstallingstasie-ontwikkeling-middleware
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genereer Lynx Rsbuild-konfigurasie met SSE-herlaaikanaal
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valideer komponent-stylreëls (@import oor komponente is verbied in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfaces

### rsbuildConf

`await rsbuildConf(opts)` genereer 'n volledige Rsbuild-konfigurasie-objek:

- Algemene opsies: `cwd`, `target` (`'web'` of `'lynx'`), `entry`, `out_dir` (standaard `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-eie opsies: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Wanneer `target: 'lynx'` gekies word, laai [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) in, stuur `@webc.site/web`, `clip.js` en `scroll.js` outomaties om na die ooreenstemmende implementasies in [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) en konfigureer die `all-in-one`-pak-opsplitsingstrategie

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` en die permanente stroom-pad `I18N_WATCH_PATH` (`'/_i18n_watch'`) word vanaf die verstek-ingang geëksporteer:

- Voer `stylCheck` uit voor die omskakeling van `.styl`
- By die omskakeling van `.js`-modules wat `$i18n` bevat, soek na bo die komponent `i18n/<from_lang>/_.nt` en roep `i18nTransform` aan
- Die ontwikkelingsbediener sluit 'n ingeboude `/_i18n/<comp_key>/<lang>.js`-op-versoek-kompilering-interfaces en `.nt`-lêerwaak-SSE-dus toe

### stylCheck en stylCompile

Ingevoer vanuit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontroleer of enige lêer wat op `/_.styl` eindig `@import`-reëls bevat; gooi 'n gestruktureerde fout uit by inter-komponent-verwysings en wys in dat dit in `_.js` geïmporteer moet word
- `stylCompile(code, file_path, compress = false)`: Voer eers `stylCheck` uit en gebruik dan [Stylus](https://stylus-lang.com/) om dit te kompyleer na 'n suiwer CSS-ting

### pluginLynxReload en lanIpFind

Ingevoer vanuit `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registreer die `RELOAD_PATH` (`'/_webc_reload'`)-SSE-eindpunt en stuur `data: reload` na die gasklient na elke Lynx-inkrementale foutvrye kompilering
- `lanIpFind()`: Gee die eerste nie-skietlug IPv4-plaaslike-netwerkadres van hierdie masien terug, vir mobiele toestelle om 'n QR-kode te skandeer of 'n onderhoudsadres in te tik

### Uitstallingstasie-nutsgereedskap en plugins

Ingevoer vanuit `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Intercept `/ls/<lang>.json` en `/doc/<Comp>/<lang>.md` in uitstallingstasie-ontwikkelingsmodus en gee dinamies komponent-lyste en dokumentasie terug
- Hulp-eksporte: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

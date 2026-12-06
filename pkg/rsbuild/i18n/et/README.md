# @webc.site/rsbuild

[Rsbuild](https://rsbuild.dev/) pluginaarv ja arendusselber middleware Webi ja [Lynx](https://lynxjs.org/) kahepoolse koostamise ühtlustamiseks.

Vastutab Styluse koostamise ja komponentidevaheliste stiilipiirangute kontrolli ühendamise, `$i18n` makro reaalajas ümberkirjutamise, arendusfaasi keelenpakete taotlusliidese ja failide muutuste soojakäivituse pakkumise ning komponentide demokaasa ressursside indeksi liidese eest.

## Kasutamine

Näide [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) failist:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereerib Webi Rsbuild seadistuse demokaasa arendusmooduliga
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genereerib Lynxi Rsbuild seadistuse SSE uuestikäivituskanaliga
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Kontrollib komponentide stiilireegleid (komponentidevaheline @import failis _.styl on keelatud)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Liides

### rsbuildConf

`await rsbuildConf(opts)` genereerib täieliku Rsbuild seadistuse objekti:

- Üldised valikud: `cwd`, `target` (`'web'` või `'lynx'`), `entry`, `out_dir` (vaikimisi `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Webi erivalikud: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Kui valitud on `target: 'lynx'`, laaditakse [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), mis suunab `@webc.site/web`, `clip.js` ja `scroll.js` automaatselt vastavatele [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) implementatsioonidele ning seadistab `all-in-one` jagamisstrateegia

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ja püsiva sündmuste voogu tee `I18N_WATCH_PATH` (`'/_i18n_watch'`) eksportitakse vaikimisi sisendpunkst:

- `stylCheck` käivitatakse enne `.styl` failide teisendamist
- Teisendades `.js` moodulit, mis sisaldab `$i18n`, leitakse ülespoole komponenti `i18n/<from_lang>/_.nt` fail ja kutsutakse `i18nTransform`
- Arendusselber sisaldab sisse ehitatud `/_i18n/<comp_key>/<lang>.js` vajadusel koostamise liidest ja `.nt` failide jälgimise SSE teavitusi

### stylCheck ja stylCompile

Impordeeritakse `@webc.site/rsbuild/stylCheck.js` failist:

- `stylCheck(code, file_path)`: kontrollib, kas failides, mis lõpevad `/_.styl`, esineb `@import` reegleid; komponentidevahelise viide avastamisel visatakse struktureeritud viga ja soovitatakse importida `_.js` failis
- `stylCompile(code, file_path, compress = false)`: käivitab esmalt `stylCheck`, seejärel koostab [Styluse](https://stylus-lang.com/) abil puhtaks CSS stringiks

### pluginLynxReload ja lanIpFind

Impordeeritakse `@webc.site/rsbuild/lynxReload.js` failist:

- `pluginLynxReload()`: registreerib `RELOAD_PATH` (`'/_webc_reload'`) SSE lõpupunkti; pärast iga Lynxi vigadeta inkrementaalset koostamist saadetakse peremehe kliendile `data: reload`
- `lanIpFind()`: tagastab selle masina esimese mitte-loopback IPv4 kohaliku võrgu aadressi mobiilseadmetele QR-koodi skannimiseks või debug aadressi sisestamiseks

### Demokaasa tööriistad ja pluginad

Impordeeritakse `@webc.site/rsbuild/site.js` failist:

- `pluginSite({ cwd, ui_dir, from_lang })`: demokaasa arendusrežiimis püüab üles `/ls/<lang>.json` ja `/doc/<Comp>/<lang>.md`, tagastades dünaamiliselt komponentide loendi ja dokumendid
- Abi-eksport: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

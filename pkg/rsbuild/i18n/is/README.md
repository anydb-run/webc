# @webc.site/rsbuild

Samegaður [Rsbuild](https://rsbuild.dev/) viðbótahópur og mellimil þjónustunnar í þróun fyrir Web- og [Lynx](https://lynxjs.org/)byggslur.

Hefur um stjórnun á Stylus-túlkun og stílviðmiðaskýrslu milli eyra, raðtímalegri endurskrift á `$i18n` skamramboð, þróunarátta fyrir tungumálspakka, hlýri endurnýjun við skráabreytingar og auðlindaskrá sýnisvæðis.

## Notkun

Sýnin kemur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Mynda Web-Rsbuild-stillingu með þróunarmellimil sýnisvæðis
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Mynda Lynx-Rsbuild-stillingu með SSE endurlæsingarátt
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Staðfesta stílrætur eyra (gildur @import milli eyra í _.styl er bannþáttur)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Gagnagripir

### rsbuildConf

`await rsbuildConf(opts)` myndar fullkominn Rsbuild-stillingarhlut:

- Almennt stillingargreini: `cwd`, `target` (`'web'` eða `'lynx'`), `entry`, `out_dir` (sjálfgefið `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-eiginleikar: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Þegar `target: 'lynx'` er valið, hlaða [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), senda `@webc.site/web`, `clip.js` og `scroll.js` sjálfvirkt á viðeigandi útgáfur í [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) og stilla `all-in-one` pökkunarstefnu

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` og varanlegur atburðaráttur `I18N_WATCH_PATH` (`'/_i18n_watch'`) er útflutt frá sjálfgefnu inngangi:

- Keyra `stylCheck` áður en `.styl` er túlkað
- Þegar `.js` einingar með `$i18n` eru túlkaðar, leita að `i18n/<from_lang>/_.nt` eyra efra og kalla `i18nTransform`
- Þjónustan í þróun hefur innbyggsan `/_i18n/<comp_key>/<lang>.js` þarfartúlkunarágrip og SSE endurkynningar fyrir `.nt` skrárnar

### stylCheck og stylCompile

Þessa er komið í gegnum `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Sér til hvort skrár sem enda á `/_.styl` hafa `@import` reglur; ef milliefra tilvísun finnst, kasta struktúruðu villu og mæla með innflutningi í `_.js`
- `stylCompile(code, file_path, compress = false)`: Keyrri fyrst `stylCheck`, svo túlkast í hrein CSS-streng með [Stylus](https://stylus-lang.com/)

### pluginLynxReload og lanIpFind

Þessa er komið í gegnum `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Skrá `RELOAD_PATH` (`'/_webc_reload'`) SSE-endapunkt; eftir hverja villulausa Lynx-innkoma senda `data: reload` til veðju
- `lanIpFind()`: Skila fyrsta eðallingslausa IPv4 LAN-heimilisfangi á vélinni, til QR-kóða eða inntalningar afgreiðsluáttar á farsímum

### Sýnisvæðistól og viðbótar

Þessa er komið í gegnum `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Í sýnisvæðisþróunarmynstri skrefa `/ls/<lang>.json` og `/doc/<Comp>/<lang>.md` og skila eyrastöflu og skjalið sjálfvirkt
- Aukarleg útflutningur: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

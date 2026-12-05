# @webc.site/rsbuild

Muunganisho wa vigezo na middleware ya seva ya maendeleo ya [Rsbuild](https://rsbuild.dev/) iliyojengwa kwa pamoja kwa Web na [Lynx](https://lynxjs.org/).

Inawajibika kwa kuunganisha ukokotoaji wa Stylus na ukaguzi wa vizuizi vya mitindo kati ya vipengele, kubadilisha makro ya `$i18n` kwa wakati halisi, kutoa kiungo cha ombi cha kifurushi cha lugha wakati wa maendeleo na kufanya refresh ya joto ya mabadiliko ya faili, pamoja na kutoa kiungo cha indeksi ya rasilimali za tovuti ya maonyesho ya vipengele.

## Matumizi

Onyesho linatokana na [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Zalisha usanidi wa Rsbuild wa Web wenye middleware ya maendeleo ya tovuti ya maonyesho
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Zalisha usanidi wa Rsbuild wa Lynx wenye njia ya upyaupya ya SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Thibitisha kanuni za mitindo ya vipengele (kuzuia @import kati ya vipengele katika _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Vigezo

### rsbuildConf

`await rsbuildConf(opts)` huzalisha kitu kamili cha usanidi wa Rsbuild:

- Chaguo za jumla: `cwd`, `target` (`'web'` au `'lynx'`), `entry`, `out_dir` (chaguo-msingi `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Chaguo maalumu za Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Ikiwa `target: 'lynx'` imechaguliwa, [lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) hapakuliwa; `@webc.site/web`, `clip.js` na `scroll.js` haelekezwa kiotomatiki kwenye utekelezaji unaolingana wa [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), na mikakati ya kugawanya kifurushi ya `all-in-one` hupangwa

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` pamoja na njia ya mtiririko wa matukio ya kudumu `I18N_WATCH_PATH`（`'/_i18n_watch'`）hutolewa kutoka kwenye ukingi wa kuingilia chaguo-msingi:

- Kabla ya kubadilisha `.styl`, `stylCheck` hutekelezwa
- Wakati wa kubadilisha moduli za `.js` zenye `$i18n`, hupata kwenye njia ya juu faili ya `i18n/<from_lang>/_.nt` ya kipengele na kuita `i18nTransform`
- Seva ya maendeleo ina kiungo cha ukokotoaji wa hitaji cha `/_i18n/<comp_key>/<lang>.js` pamoja na SSE push ya kusikiliza faili za `.nt`

### stylCheck na stylCompile

Iingize kutoka `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Inachunguza kama faili zote zinazoishia kwa `/_.styl` zina kanuni za `@import`; ikiwa marejeo kati ya vipengele yanapatikana, hutoa hitilafu yenye muundo na kuonaanisha kuongeza katika `_.js`
- `stylCompile(code, file_path, compress = false)`: Hatafuta kwanza `stylCheck`, kisha hutumia [Stylus](https://stylus-lang.com/) kuikokotoa kuwa mfuatano safi wa CSS

### pluginLynxReload na lanIpFind

Iingize kutoka `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Harejista kiungo cha SSE cha `RELOAD_PATH`（`'/_webc_reload'`); kila mara Lynx inapokamilisha ukokotoaji wa ongezeko bila makosa, hutumia `data: reload` kwenye mteja wa mwenyeji
- `lanIpFind()`: Hurejesha anwani ya kwanza ya IPv4 ya mtandao wa ndani ya kifaa ambayo si ya kurejea, ili vifaa vya mkononi viweze kukodisha msimbo au kuingiza anwani ya ukaguzi

### Zana na vigezo vya tovuti ya maonyesho

Iingize kutoka `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Katika hali ya maendeleo ya tovuti ya maonyesho, huzuia `/ls/<lang>.json` na `/doc/<Comp>/<lang>.md` na kurudisha orodha ya vipengele na maandiko kwa njia ya kiotomatiki
- Vitu vya kusaidia kutolewa: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

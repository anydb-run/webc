# @webc.site/rsbuild

Comhchomhlacht phlugáin [Rsbuild](https://rsbuild.dev/) agus meánachlár ginteora éifeachtaise a chomhcheanglaíonn tógáil dhá-thargéad Web agus [Lynx](https://lynxjs.org/).

Freagrach as aonad Stíl agus seiceáil srianta stíle tras-chomhpháirte, athscríobh beo na macra `$i18n`, cur ar fáil eangúir éileimh páirt cainte in am forbartha agus athlódáil teos athruithe comhaid, in ainneoin éireamh innéacs acmhainní láithreáin taispeána chomhpháirte.

## Úsáid

Taispeántas ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gin cumraíocht Rsbuild Web le meánachlár ginteora éifeachtaise don láithreán taispeána
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Gin cumraíocht Rsbuild Lynx le gcanáil athlódáil SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Seiceáil rialacha stíle an chomhpháirte (ní cheadaítear @import tras-chomhpháirte i lón_.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Eangúir

### rsbuildConf

Gineann `await rsbuildConf(opts)` oibacht chomhchoiteann cumraíochta Rsbuild:

- Roghanna ginearálta: `cwd`, `target` (`'web'` nó `'lynx'`), `entry`, `out_dir` (réamhshocraithe `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Roghanna ar leith do Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Nuair a roghnaítear `target: 'lynx'`, lódáiltear [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), ath-ghineann sé go huathoibríoch `@webc.site/web`, `clip.js` agus `scroll.js` chuig socruithe oiriúnacha i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) agus cumraíonn sé straitéise páipéadaithe `all-in-one`

### pluginWebc

Easpórtáiltear `pluginWebc({ cwd, from_lang, is_prod, manifest })` agus slí srutha imeartha buaite `I18N_WATCH_PATH` (`'/_i18n_watch'`) ón n-ionad réamhshocraithe:

- Rithtear `stylCheck` sular a aonad a aonad `.styl` a aonad
- Nuair a aonad a aonad `.js` a áirítear `$i18n`, a gineann sé an comhpháirt `i18n/<from_lang>/_.nt` os a thuaidh agus gairtear `i18nTransform`
- I gcláiríonna forbartha, cumtha istigh é an t-éireamh `/_i18n/<comp_key>/<lang>.js` chun aonad ar bhonn éileimh, agus SSE a ghreanlann ar athruithe `.nt`

### stylCheck agus stylCompile

Iompórtáiltear ó `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Seiceáil an bhfuil riail `@import` i ngach comhad a críochnaíonn le `/_.styl`; nuair a aimsítear tagairt tras-chomhpháirte, aistear earráid struchtúrtha agus a gheibh sé comhairle a iompórtáil i `_.js`
- `stylCompile(code, file_path, compress = false)`: Rithtear `stylCheck` ar dtús, ansin a aonad é le [Stylus](https://stylus-lang.com/) go n-éilimh CSS glan

### pluginLynxReload agus lanIpFind

Iompórtáiltear ó `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Cláraíonn sé an deireadhphointe SSE `RELOAD_PATH` (`'/_webc_reload'`), a chuireann sé an t-ábhar `data: reload` chuig an gcliant ós chionn i ngach aonad Lynx inchóramach gan earráid
- `lanIpFind()`: Filleann sé an chéad seoltas IPv4 eangúla neamh-lúb ar an ngléas seo, chun gairid a shíneáil nó seoladh díriochta a iontráil ar ghléasanna gluaiscthe

### Uirlisí agus plúgáin an láithreáin taispeána

Iompórtáiltear ó `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: I bhmodh forbartha an láithreáin taispeána, gnaocaigíonn sé `/ls/<lang>.json` agus `/doc/<Comp>/<lang>.md` go ndinimiciúil a filliú liosta chomhpháirte agus doiciméad
- Easpórtáil tacaíochta: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

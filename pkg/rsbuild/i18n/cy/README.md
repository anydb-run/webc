# @webc.site/rsbuild

Set plwginiau [Rsbuild](https://rsbuild.dev/) a chanolrwydd gweinydd datblygu sy'n uniffau adeiladu ar ddwy blatfform, Web a [Lynx](https://lynxjs.org/).

Yn gyfrifol am fowntio cyfieithu Stylus a gwirio cyfyngiadau arddull rhwng cydrannau, ailysgrifennu macrâu `$i18n` mewn amser real, darparu rhyngwyneb ceisiadau pecynnau iaith ar gyfer cyfnod datblygu a diweddaru poeth ar newid ffeiliau, yn ogystal â rhyngwyneb mynegai adnoddau safle arddangos cydrannau.

## Defnydd

Mae'r arddangosiad yn dod o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Cynhyrchu cyfluniad Rsbuild Web sy'n cynnwys canolrwydd datblygu safle arddangos
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Cynhyrchu cyfluniad Rsbuild Lynx sy'n cynnwys sianel ail-lwytho SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Gwiri rheolau arddull cydrannau (gwahardd @import rhwng cydrannau mewn ffeiliau _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Rhyngwynebau

### rsbuildConf

Mae `await rsbuildConf(opts)` yn cynhyrchu gwrthrych cyfluniad Rsbuild cyflawn:

- Dewisiadau cyffredinol: `cwd`, `target` (`'web'` neu `'lynx'`), `entry`, `out_dir` (yn ddiofyn `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Dewisiadau penodol i Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Pan ddewisir `target: 'lynx'`, mae'n llwytho [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), gan ailgyfeirio `@webc.site/web`, `clip.js` a `scroll.js` yn awtomatig at y gweithrediadau cyfatebol yn [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) a chyfluni strategaeth rhannu pecynnau `all-in-one`

### pluginWebc

Mae `pluginWebc({ cwd, from_lang, is_prod, manifest })` a'r llwybr llif digwyddiadau parhaus `I18N_WATCH_PATH` (`'/_i18n_watch'`) yn cael eu hollforio o'r mynediad diofyn:

- Cyn troi ffeiliau `.styl`, gweithredu `stylCheck`
- Pan drosir modiwlau `.js` sy'n cynnwys `$i18n`, canfod ffeil `i18n/<from_lang>/_.nt` y cydran i fyny a galw `i18nTransform`
- Mae'r gweinydd datblygu yn cynnwys rhyngwyneb cyfieithu ar alw `/_i18n/<comp_key>/<lang>.js` a thrawsnewidiadau SSE ar gyfer gwylio ffeiliau `.nt`

### stylCheck a stylCompile

Mewnforio o `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Gwiriwch a oes rheolau `@import` mewn unrhyw ffeiliau sy'n gorffen â `/_.styl`; os canfyddir cyfeiriadau rhwng cydrannau, taflwch gamgymeriad strwythuredig a chyngor i fewnosod yn `_.js`
- `stylCompile(code, file_path, compress = false)`: Gweithredu `stylCheck` yn gyntaf, yna defnyddio [Stylus](https://stylus-lang.com/) i gyfieithu i ddynodiad CSS pur

### pluginLynxReload a lanIpFind

Mewnforio o `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Cofrestru pwynt derfyn SSE `RELOAD_PATH` (`'/_webc_reload'`), a phob tro y bydd Lynx yn cyfieithu'n uwchchwydd heb gamgymeriadau, anfon `data: reload` i'r cleient gwesteiwr
- `lanIpFind()`: Dychwelyd cyfeiriad IPv4 rhwydwaith lleol cyntaf y peiriant nad yw'n ailgylch, ar gyfer sganio cod neu fewnosod cyfeiriad ar gyfer darganfod ar ddyfeisiau symudol

### Offer a phlwginiau safle arddangos

Mewnforio o `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Yn y modd datblygu safle arddangos, atal ceisiadau `/ls/<lang>.json` a `/doc/<Comp>/<lang>.md` a dychwelyd rhestr cydrannau a dogfennau'n ddeinamig
- Hollforion cymorth: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

# @webc.site/rsbuild

Cruinneach de phluganaichean [Rsbuild](https://rsbuild.dev/) is eadar-mheadhanairean seirbheis fòir-innse a tha a' cothlamachadh togail dhà-thargaidh Web is [Lynx](https://lynxjs.org/).

A' toirt seachad ceangal compilation Stylus is sgrùdadh cunnratan stoidhle eadar-chompàirteach, ath-sgrìobhadh beò air macro-in `$i18n`, earrannan iarrtais pacaid cànain airson ùine fòir-innse is ath-nuadachadh teòthachd atharrachaidh faidhle, is earrannan innleag stòran airson làrach taisbeanaidh compàirtean.

## A' cleachdadh

Eisimpleir bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Gineadh seataidh Rsbuild Web le eadar-mheadhanairean fòir-innse làrach taisbeanaidh
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Gineadh seataidh Rsbuild Lynx le slighe ath-luchdadh SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Dearbhadh riaghladan stoidhle compàirte (toirt air falbh @import eadar-chompàirteach ann an _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Earrannan

### rsbuildConf

`await rsbuildConf(opts)` gineadh oibseact seataidh Rsbuild gu tur:

- Roghainnean coitcheann: `cwd`, `target` (`'web'` no `'lynx'`), `entry`, `out_dir` (àbhaisteach `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Roghainnean sònraichte do Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Nuair a thèid `target: 'lynx'` a thaghadh, luchdaichidh e [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), a' toirt air falbh gu fèin-ghluasadach `@webc.site/web`, `clip.js` is `scroll.js` gu foillseachaidh co-fhreagarrach [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) is a' cur stratèigi gearraidh `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` is slighe sruth-tachair maireach `I18N_WATCH_PATH` (`'/_i18n_watch'`) air an toirt a-mach bho ionad àbhaisteach:

- A' ruith `stylCheck` mus tèid `.styl` a thionndadh
- Nuair a thèid mo-thudan `.js` a tha a' toirt a-steach `$i18n` a thionndadh, lorg `i18n/<from_lang>/_.nt` compàirt gu h-àrd agus gairm `i18nTransform`
- Tha an seirbheis fòir-innse a' toirt a-steach earrannan compilation air iarrtas `/_i18n/<comp_key>/<lang>.js` is putadh SSE do faireachdainn faidhlichean `.nt`

### stylCheck is stylCompile

Luchdaich bho `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sgrùdaidh e an e a bheil riaghailt `@import` ann an faidhle sam bith a tha a' deireadh le `/_.styl`; nuair a lorgar iomradh eadar-chompàirteach, thèid mearachd structarail a thogail is moladh a dh'èileadh ann an `_.js`
- `stylCompile(code, file_path, compress = false)`: a' ruith `stylCheck` an toiseach, an uairsin a' compile gu teacs CSS glan le [Stylus](https://stylus-lang.com/)

### pluginLynxReload is lanIpFind

Luchdaich bho `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: a' clàradh earrann SSE `RELOAD_PATH` (`'/_webc_reload'`), a' putadh `data: reload` gu cliant is-ealaidh às deidh gach compilation àicheil Lynx gun mhearachd
- `lanIpFind()`: a' tilleadh a' chiad sheòladh IPv4 LAN neo-chearcallach den ìomhaigh seo, airson leughadh QR no cur a-steach seòladh deuchainn air uidheam gluasaid

### Uisgean is pluganaichean làrach taisbeanaidh

Luchdaich bho `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: ann am modh fòir-innse làrach taisbeanaidh, a' gilleadh `/ls/<lang>.json` is `/doc/<Comp>/<lang>.md` gus liosta compàirtean is doicimeadan a thilleadh gu deasach
- Taisbeanan cuideachaidh: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

# @webc.site/rsbuild

Plug-in coimpiutaireachd, sgrùdaiche stoidhle agus gineadair stiùiridh choitcheann airson [Rsbuild](https://rsbuild.dev/) aig webc.

Os cionn mountadh coimpiutaireachd Stylus agus sgrùdadh cuingealachaidhean stoidhle eadar cho-phàirtean, ath-sgrìobhadh macrao `$i18n` aig crìochan co-phàirt/taisbeanaidh, pacaidean cànanach a rèir riatanas agus eadar-aghaidh ath-lìonadh teirmeach SSE a sholarachadh rè leasachaidh, agus mapaichean slighean ruith-ùine agus còd stiùiridh a ghineadh.

## A' cleachdadh

Eisimpleir bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Cruthaich rèiteachadh le plugain coimpiutaireachd WebC Stylus agus $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Dearbhadh riaghladan stoidhle compàirte (toirt air falbh @import eadar-chompàirteach ann an _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Earrannan

### rsbuildConf

`rsbuildConf(opts)` a' cruthachadh oibseact rèiteachaidh Rsbuild iomlan:

- Roghainnean coitcheann: `cwd`, `entry`, `out_dir` (bho thùs `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Roghainnean toraidh is duilleig: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

Tha `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` agus slighe sruth-thachartasan `I18N_WATCH_PATH` (`'/_i18n_watch'`) còmhla ris na gnìomhan cuideachaidh `compDirFind` agus `devLangLoad` air an às-mhalairt bhon phuing-tòiseachaidh àbhaisteach:

- A' ruith `stylCheck` mus tèid `.styl` a thionndadh
- Nuair a thionndaidhear modailean `.js` aig a bheil `$i18n` ann, lorg an `i18n/<from_lang>/_.nt` as fhaisge suas (agus gearr gu fèin-obrachail aig crìoch an dreachd `demo/` gus casg a chur air faidhlichean taisbeanaidh faclan bhon chomphàirt fhèin a chleachdadh gu mì-cheart thar crìche)
- Ann am modh cinneasachaidh, thèid faclan a' phrìomh phacaid a choimpiutaireachadh tro `manifest` gu `i18nReg`, agus faclan a' phacaid taisbeanaidh tro `demo_manifest` gu `i18nComp`; tha eadar-aghaidh coimpiutaireachd a rèir riatanas `/_i18n/<comp_key>/<lang>.js` agus putadh SSE airson sgrùdadh air faidhlichean `.nt` air an togail san fhrithealaiche leasachaidh

### boot agus runtimeMapBuild

Import bho `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: a' parsachadh slighe fìor `@webc.site/i18n` agus an t-inearsanair CSS stèidhichte, agus gu sioncronach a' tilleadh `alias` Rsbuild agus `dl_map` airson togail `dl`
- `i18nBootCode(opts)`: gine `langConf` cho-roinnte agus còd stiùiridh airson sgrùdadh leasachaidh `/_i18n_watch`

### stylCheck is stylCompile

Luchdaich bho `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sgrùdaidh e an e a bheil riaghailt `@import` ann an faidhle sam bith a tha a' deireadh le `/_.styl`; nuair a lorgar iomradh eadar-chompàirteach, thèid mearachd structarail a thogail is moladh a dh'èileadh ann an `_.js`
- `stylCompile(code, file_path, compress = false)`: a' ruith `stylCheck` an toiseach, an uairsin a' compile gu teacs CSS glan le [Stylus](https://stylus-lang.com/)

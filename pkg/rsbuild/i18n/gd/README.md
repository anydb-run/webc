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

`rsbuildConf(opts = {})` a' cruthachadh nì rèiteachaidh Rsbuild coileanta:

- `cwd`: freumh-fhilltean a' phròiseict, bunaiteach `process.cwd()`.
- `entry`: nì inntrigidh Rsbuild, mar eisimpleir `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: pasgan toraidh, co-cheangailte ri `cwd`, bunaiteach `'dist'`.
- `html_template`: slighe teamplaid na duilleige, chan eil e èifeachdach ach nuair nach eil am plugan HTML à comas.
- `asset_prefix`: ro-leasachan seòladh nan goireasan, nuair a dh'fhàgar às e thèid luach bunaiteach Rsbuild a chleachdadh.
- `clean_dist`: am bu chòir am pasgan toraidh a ghlanadh mus tèid a thogail, bunaiteach air a chomasachadh ann am modh toraidh.
- `flat_hash`: nuair a thèid a shuidheachadh gu `true`, thèid na goireasan a chur gu rèidh ann am freumh an toraidh, a' cleachdadh hash susbainte 12-caractar agus na h-àirmean a tha `flat_ext_li` a' sònrachadh. Bidh an ro-shealladh taisbeanaidh agus togail na làraich a' cleachdadh a' mhodh seo.
- `single_bundle`: nuair a thèid a shuidheachadh gu `true`, thèid blocaichean còd neo-shioncronach agus stoidhlichean in-loidhne a chur à comas agus thèid goireasan mar dhealbhan atharrachadh gu Data URL, a' cruthachadh aon phasgan far-loidhne.
- `imports`: mapadh eisimeileachdan a-muigh, 's e ainm a' mhodail no ro-leasachan le `/` aig an deireadh an iuchair, agus thèid in-mhalairt co-fhreagarrach a chumail mar in-mhalairt ESM tùsanach bho thùs a-muigh.
- `flat_ext_li`: an liosta àirmean `[js, css, font, svg, png]` ann am modh `flat_hash`, bunaiteach `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: an cànan tùsail, bunaiteach `zh`.
- `is_prod`: am bu chòir modh toraidh a chomasachadh, bunaiteach `false`. Nuair a thèid a chomasachadh, thèid `mode: 'production'` a shuidheachadh agus a chur chun nam plugan.
- `manifest` agus `demo_manifest`: clàr phasgan cànain a' mhodh toraidh, airson `i18nReg` agus `i18nDemo` a ghineadh.
- `define`: clàr ath-àiteachaidh sheasmhach air àm a' cho-chruinneachaidh.
- `disable_html`: nuair a thèid a shuidheachadh gu `true`, thèid am plugan HTML a chur à comas.
- `emit_manifest`: nuair a thèid a shuidheachadh gu `true`, thèid faidhle clàir Rsbuild a ghineadh.
- `onI18n`: ath-ghairm ùrachadh an fhaclair `onI18n(comp_key)`, nuair a dh'fhàgar às e thèid ùrachadh a chraoladh tro SSE.
- `extra_plugins`: liosta de phluganan Rsbuild a thèid a chur an dèidh plugan WebC.
- `extra_alias`: far-ainmean slighe a thèid a chur an dèidh far-ainmean àm-ruith, a dh'fhaodas mapadh togte a chòmhdach.

Tha an rèiteachad stèidhichte air an àrainneachd `web`; nuair a bhios e ag èisteachd, leigear seachad `.git`, `node_modules` agus fo-thaighean `i18n` aig ìre sam bith.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` air a thagairt bhon phrìomh phuing àbhaisteach; faodar a h-uile raon a leigeil seachad. Is e `process.cwd()` an luach àbhaisteach airson `cwd`, `zh` airson `from_lang`, `false` airson `is_prod`, agus structar falamh airson `manifest`.

Tha ro-ràdh iarrtasan leasachaidh `DEV_I18N_PREFIX` agus slighe sruth thachartasan `I18N_WATCH_PATH` air an toirt a-mach à `@webc.site/rsbuild/const.js`, agus is iad `/_i18n/` agus `/_i18n_watch` fa leth. Seo gnìomhan a' phlùgain:

- Mus tèid `.styl` a thionndadh, thèid `stylCheck` a chur an gnìomh, agus an uair sin thèid a choileanadh le `@1-/stylus`.
- Thèid teampaidhean `.pug` a choileanadh gu modulan ùrachaidh DOM air taobh a' bhrabhsair.
- Le `i18nFile` bho `@webc.site/compile`, thèid modulan a tha a' toirt a-steach an macrò `$i18n` a thionndadh. Lorgar `i18n/<from_lang>/_.nt` as fhaisge suas, agus thèid a ghearradh gu fèin-ghluasadach aig crìoch fo-thaigh `demo/`, gus casg a chur air faidhlichean taisbeanaidh bho bhith a' cleachdadh earrannan bhon phrìomh cho-phàirt thar nan crìochan.
- Ann am modh cinneasachaidh, thèid earrannan a' phacaid phrìomhach tro `manifest` a choileanadh gu `i18nReg`, agus earrannan a' phacaid taisbeanaidh tro `demo_manifest` gu `i18nDemo`.
- Tha an frithealaiche leasachaidh a' toirt seachad eadar-aghaidh coileanaidh air iarrtas aig `/_i18n/<comp_key>/<lang>.js` agus putadh SSE aig `/_i18n_watch`. Nuair a bhios atharrachadh ann an faidhle `.nt`, thèid `onI18n(comp_key)` a ghairm; ma thèid e a leigeil seachad, thèid an t-sanas a chraoladh gu luchd-ceangail SSE.

### boot agus runtimeMapBuild

Import bho `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Mìnichidh e slighean fìor `@webc.site/rsbuild/css.js` agus `@webc.site/pugc/rt.js`, agus tilleadh `{ alias, dl_map }`. Cleachdaidh Rsbuild `alias` gus toirt a-steach aig àm ruith a mhìneachadh, agus mapaidh `dl_map` ainm a' mhodul gu `[ainm-faidhle-luchdaich, slighe-iomlan]`.
- `i18nBootCode(opts)`: Gineadh sreath chòd stiùiridh cànan. Tha na raointean a leanas rim faighinn ann an `opts`:
  - `ui_root`: Fo-thaigh nan co-phàirtean, airson `ui/$i18n/_.js` a lorg.
  - `lang_li`: Liosta de chànanan rim faighinn.
  - `from_lang`: An cànan tùsail; mar àbhaist, sreath fhalamh.
  - `lang_expr`: Sreath abairt a thèid a chur a-steach mar an cànan tùsail; ma thèid a leigeil seachad, nì an t-àm ruith an sgrùdadh.
  - `lang_hash_li`: liosta hash de phacaidean cànain na làraich air fad; nuair a thèid a thoirt a-steach, ginear `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: ro-leasachan nam pacaidean cànain, am bun-roghainn `'/'`.
  - `dev_watch`: nuair a thèid a shuidheachadh gu `true`, thèid `devWatch` a thoirt a-steach à `$i18n/dev.js` agus ceangal ri sruth thachartasan an ùrachaidh theth.

### stylCheck is stylCompile

Luchdaich bho `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：sgrùd gach faidhle a chrìochnaicheas le `/_.styl` airson riaghailtean `@import`; nuair a lorgar iomraidhean eadar-co-phàirteach, leudaich `[10, message]` mar mhearachd structarail agus mol a thoirt a-steach ann an `_.js`.
- `stylCompile(code, file_path)`：dèan `stylCheck` an toiseach, an uair sin coilean tro `@1-/stylus` gu sreath CSS a chumas an neadachadh tùsail. Cleachdar an t-ionad-inntrigidh seo airson ro-shealladh leasachaidh, togail làraich agus sgaoileadh co-phàirtean.

### Stealladh stoidhle agus sruth thachartasan

- `css(txt, root = globalThis.document)`: Air a thogal bho `@webc.site/rsbuild/css.js`. Bidh e a’ cur teacsa stoidhle a-steach don sgrìobhainn no do Shadow Root air a mhìneachadh, a’ toirt air falbh dùblachadh a rèir a’ choinneimh, a’ tilleadh an `CSSStyleSheet` air a chur a-steach, an eileamaid `<style>`; ma tha e dùblach no mì-ìosal, thille e `null`.
- `cssLoad(url, doc = globalThis.document)`: Bidh e a’ cur ceangal clàr-stoidhle a tha a’ comharrachadh gu `url` a-steach don sgrìobhainn, a’ toirt air falbh dùblachadh a rèir an t-seòlaidh, a’ tilleadh an eileamaid `<link>` no `null`.
- `sseHub()`: Air a thogal bho `@webc.site/rsbuild/sse.js`, a’ tilleadh `{ serve, broadcast, close }`. Gluaiseach `serve(req, res)` ghabhail ri freagairt SSE, cuir `broadcast(data = 'reload')` teachdaireachd a-mach, agus cuir `close()` crìoch air agus glan na h-uile neach-dèiligidh.

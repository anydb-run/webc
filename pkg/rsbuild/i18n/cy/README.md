# @webc.site/rsbuild

Ar gyfer [Rsbuild](https://rsbuild.dev/) webc: plugin cyfaddarnadu, gwiryydd arddull a chynhyrchydd darganfio cyffredin.

Yn gyfrifol am gosod cyfaddarnadu Stylus a gwireiddio cyfyngiadau arddull rhwng cydrannau, ailysgrifennu macro `$i18n` yn ôl ffiniau cydran/dangos, darparu pecynnau iaith ar dymriwedd a rhyngwyneb adnewyddu llym SSE yn ystod datblygu, a chynhyrchu map llwybr rhedeg a chod darganfio.

## Defnydd

Mae'r arddangosiad yn dod o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Cynhyrchu cyfansoddiad gyda phlugin cyfaddarnadu WebC Stylus a $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Gwiri rheolau arddull cydrannau (gwahardd @import rhwng cydrannau mewn ffeiliau _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rhyngwynebau

### rsbuildConf

`rsbuildConf(opts = {})` yn cynhyrchu gwrthrych cyflawn o gyfluniad Rsbuild:

- `cwd`: gwreiddyn y prosiect, yn ddiofyn `process.cwd()`.
- `entry`: gwrthrych mynediad Rsbuild, er enghraifft `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: cyfeiriadur allbwn, mewn perthynas â `cwd`, yn ddiofyn `'dist'`.
- `html_template`: llwybr y templed tudalen, dim ond pan nad yw'r ategyn HTML wedi'i analluogi y mae'n effeithio.
- `asset_prefix`: rhagflaen cyfeiriad adnoddau; pan gaiff ei heithrio, defnyddir gwerth rhagosodedig Rsbuild.
- `clean_dist`: a ddylir clirio'r cyfeiriad allbynn cyn y broses adeiladu; mae'n cael ei actifadu'n rhagosodedig ym modd cynhyrchu.
- `flat_hash`: pan gaiff ei osod yn `true`, mae adnoddau yn cael eu platio i wrth y cyfeiriad allbynn, gan ddefnyddio hash cynnwys 12 digid a'r estyniad a nodir gan `flat_ext_li`. Defnyddir y modd hwn ar gyfer rhagolwg arddangos ac adeiladu safle.
- `single_bundle`: pan gaiff ei osod yn `true`, mae blociau cod asyncronig yn cael eu diffodd, steiliau yn cael eu mewnleinio, ac adnoddau fel delweddau yn cael eu trosi i Data URL, gan gynhyrchu un pecyn all-lein.
- `imports`: map dibyniaethau allanol; mae allweddau'n enwau modiwlau neu ragflaenau gyda `/` ar y diwedd, a chadwir mewnforion sy'n cyfateb fel mewnforion ESM brodorol allanol.
- `flat_ext_li`: rhestr estyniadau `[js, css, font, svg, png]` ym modd `flat_hash`, rhagosol `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: iaith y ffynhonnell, rhagosol `zh`.
- `is_prod`: a yw modd cynhyrchu wedi'i actifadu, rhagosol `false`. Pan gaiff ei actifadu, gosodir `mode: 'production'` a'i basio i'r ategolyn.
- `manifest` a `demo_manifest`: rhestr pecynnau iaith y modd cynhyrchu, a ddefnyddir i gynhyrchu `i18nReg` a `i18nDemo`.
- `define`: tabl disodli cysonion ar adeg cyfieithu.
- `disable_html`: pan gaiff ei osod yn `true`, mae'n analluogi'r ategyn HTML.
- `emit_manifest`: pan gaiff ei osod yn `true`, mae'n cynhyrchu ffeil rhestr Rsbuild.
- `onI18n`: y galwad ôl ar gyfer diweddaru'r geiriadur `onI18n(comp_key)`; os caiff ei hepgor, mae'n darlledu diweddariad trwy SSE.
- `extra_plugins`: rhestr o ategion Rsbuild a ychwanegir ar ôl ategion WebC.
- `extra_alias`: cyfeiriadau llwybr a ychwanegir ar ôl cyfeiriadau yr amser rhedeg, sy'n gallu gorchfygu'r mapio mewnol.

Mae'r gosodiad yn defnyddio'r amgylchedd `web` yn sefydlog; wrth wrando, mae'n anwybyddu `.git`, `node_modules` a phob cyfeiriadur `i18n` ar unrhyw lefel.

### pluginWebc

Mae `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` yn cael ei allforio o'r pwynt mynediad rhagosodedig; gellir hepgor pob maes. `cwd` yn rhagosodedig i `process.cwd()`, `from_lang` yn rhagosodedig i `zh`, `is_prod` yn rhagosodedig i `false`, a'r rhestr yn rhagosodedig i wrthrych gwag.

Mae'r rhagflaen cais datblygu `DEV_I18N_PREFIX` a llwybr y ffrwd digwyddiadau `I18N_WATCH_PATH` yn cael eu hallforio o `@webc.site/rsbuild/const.js`, sef `/_i18n/` a `/_i18n_watch` yn y drefn honno. Mae ymddygiad yr ategyn yn cynnwys:

- Cyn trosi `.styl`, mae'n gweithredu `stylCheck`, ac yna'n cyfieithu trwy `@1-/stylus`.
- Mae'n cyfieithu templedi `.pug` yn fodiwl diweddaru DOM ar y ochr porwr.
- Trwy `i18nFile` o `@webc.site/compile`, mae'n trosi modiwlau sy'n mewnforio'r macro `$i18n`, gan leoleiddio'r ffeil `i18n/<from_lang>/_.nt` agosaf i fyny, ac yn torri'n awtomatig ar ffin y cyfeiriadur `demo/` i atal ffeiliau arddangos rhag camddefnyddio eitemau'r corff cydran ar draws y ffin.
- Yn y modd cynhyrchu, mae eitemau'r prif becyn yn mynd trwy `manifest` i'w cyfieithu'n `i18nReg`, tra bod eitemau'r pecyn arddangos yn mynd trwy `demo_manifest` i'w cyfieithu'n `i18nDemo`.
- Mae'r gweinydd datblygu yn darparu'r rhyngwyneb cyfieithu ar alw `/_i18n/<comp_key>/<lang>.js` a rhuthro SSE `/_i18n_watch`. Ar ôl gwrando ar newidiadau i ffeiliau `.nt`, mae'n galw `onI18n(comp_key)`; os caiff ei hepgor, mae'n darlledu i gleientiaid SSE.

### boot a runtimeMapBuild

Importio o `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: mae'n datrys llwybrau go iawn `@webc.site/rsbuild/css.js` a `@webc.site/pugc/rt.js`, ac yn dychwelyd `{ alias, dl_map }`. Defnyddir `alias` gan Rsbuild i ddatrys mewnforion yr amser rhedeg, tra bod `dl_map` yn mapio enwau modiwlau i `[enw ffeil i'w lawrlwytho, llwybr absoliwt]`.
- `i18nBootCode(opts)`: mae'n cynhyrchu llinyn cod arweiniad iaith. Mae `opts` yn cefnogi'r meysydd canlynol:
  - `ui_root`: cyfeiriadur y cydrannau, a ddefnyddir i leoleiddio `ui/$i18n/_.js`.
  - `lang_li`: rhestr o ieithoedd sydd ar gael.
  - `from_lang`: yr iaith ffynhonnell, yn rhagosodedig i linyn gwag.
  - `lang_expr`: llinyn mynegiad a drosglwyddir fel yr iaith gychwynnol; os caiff ei hepgor, mae'r amser rhedeg yn ei ganfod.
  - `lang_hash_li`: rhestr o hachiau pecynnau iaith y safle cyfan; os caiff ei throsglwyddo, mae'n cynhyrchu `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: rhagflaen y pecynnau iaith, yn rhagosodedig i `'/'`.
  - `dev_watch`: pan gaiff ei osod yn `true`, mae'n mewnforio `devWatch` o `$i18n/dev.js` ac yn cysylltu â'r ffrwd digwyddiadau diweddaru poeth.

### stylCheck a stylCompile

Mewnforio o `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: mae'n gwirio pob ffeil sy'n gorffen â `/_.styl` am reolau `@import`; os darganfyddir cyfeiriad rhwng cydrannau, mae'n taflu gwall strwythuredig `[10, message]` ac yn awgrymu mewnforio yn `_.js`.
- `stylCompile(code, file_path)`: mae'n gweithredu `stylCheck` yn gyntaf, ac yna'n cyfieithu trwy `@1-/stylus` yn llinyn CSS sy'n cadw'r nythu gwreiddiol. Mae rhagolwg datblygu, adeiladu'r safle a dosbarthu cydrannau i gyd yn rhannu'r pwynt mynediad hwn.

### Mewnblannu arddulliau a'r ffrwd digwyddiadau

- `css(txt, root = globalThis.document)`：Mae'n cael ei fewnforio o `@webc.site/rsbuild/css.js`. Mae'n mewnosod testun arddull i'r ddogfen neu'r Shadow Root penodol, yn dileu dyblygiadau yn ôl y cynhwysydd, yn dychwelyd yr `CSSStyleSheet` a fewnforiwyd neu'r elfen `<style>`; mae'n dychwelyd `null` os yw'n ailadroddus neu'n annilys.
- `cssLoad(url, doc = globalThis.document)`：Mae'n mewnosod dolenni arddull sy'n pwyntio at `url` i'r ddogfen, yn dileu dyblygiadau yn ôl yr adres, yn dychwelyd yr elfen `<link>` neu `null`.
- `sseHub()`：Mae'n cael ei fewnforio o `@webc.site/rsbuild/sse.js`, ac yn dychwelyd `{ serve, broadcast, close }`. Mae `serve(req, res)` yn ymgymryd ag ymatebion SSE, mae `broadcast(data = 'reload')` yn darlledu neges, ac mae `close()` yn gorffen a chlirio'r holl gleientiaid.

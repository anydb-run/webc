# @webc.site/rsbuild

Web અને [Lynx](https://lynxjs.org/) બંને પ્લેટફોર્મ માટે બિલ્ડ એકીકૃત કરતા [Rsbuild](https://rsbuild.dev/) પ્લગઇનોનો સમૂહ અને ડેવલપમેન્ટ સર્વર મિડલવેર.

Stylus કમ્પાઇલેશન અને ક્રોસ-કમ્પોનન્ટ સ્ટાઇલ નિયંત્રણ ચકાસણીને સંકલિત કરે છે, `$i18n` મેક્રોને રીઅલ ટાઇમમાં ફરી લખે છે, ડેવલપમેન્ટ દરમિયાન ભાષા પૅક વિનંતી ઇન્ટરફેસ અને ફાઇલ ફેરફાર પર હોટ રીફ્રેશ પૂરાં પાડે છે, તેમજ કમ્પોનન્ટ શોકેસ સાઇટનો રિસોર્સ ઇન્ડેક્સ ઇન્ટરફેસ આપે છે.

## ઉપયોગ

ડેમો [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) માંથી લેવામાં આવ્યો છે：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// શોકેસ સાઇટ ડેવલપમેન્ટ મિડલવેર ધરાવતી Web Rsbuild રૂપરેખા બનાવો
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE રીલોડ ચેનલ ધરાવતી Lynx Rsbuild રૂપરેખા બનાવો
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// કમ્પોનન્ટ સ્ટાઇલ નિયમો ચકાસો（_.styl માં ક્રોસ-કમ્પોનન્ટ @import પર પ્રતિબંધ）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ઇન્ટરફેસ

### rsbuildConf

`await rsbuildConf(opts)` સંપૂર્ણ Rsbuild રૂપરેખા ઑબ્જેક્ટ બનાવે છે：

- સામાન્ય વિકલ્પો：`cwd`、`target`（`'web'` અથવા `'lynx'`）、`entry`、`out_dir`（મૂળભૂત `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Web માટેના ખાસ વિકલ્પો：`html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- `target: 'lynx'` પસંદ કરતાં [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) લોડ થાય છે， `@webc.site/web`、`clip.js` અને `scroll.js` ને આપોઆપ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ના અનુરૂપ અમલીકરણો પર રીડાયરેક્ટ કરે છે અને `all-in-one` ચંક-સ્પ્લિટિંગ વ્યૂહરચના ગોઠવે છે

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` અને કાયમી ઇવેન્ટ સ્ટ્રીમ પાથ `I18N_WATCH_PATH`（`'/_i18n_watch'`）ડિફૉલ્ટ એન્ટ્રી પોઇન્ટમાંથી એક્સપોર્ટ થાય છે：

- `.styl` ને રૂપાંતરિત કરતા પહેલાં `stylCheck` ચલાવવામાં આવે છે
- `$i18n` ધરાવતા `.js` મોડ્યૂલોને રૂપાંતરિત કરતી વખતે， ઉપરની ડિરેક્ટરીઓમાં જઈને કમ્પોનન્ટની `i18n/<from_lang>/_.nt` શોધે છે અને `i18nTransform` કૉલ કરે છે
- ડેવલપમેન્ટ સર્વરમાં `/_i18n/<comp_key>/<lang>.js` માટે ઑન-ડિમાન્ડ કમ્પાઇલેશન ઇન્ટરફેસ અને `.nt` ફાઇલોના ફેરફારો પર ફાઇલ-વોચ આધારિત SSE પુશ બિલ્ટ-ઇન છે

### stylCheck અને stylCompile

`@webc.site/rsbuild/stylCheck.js` માંથી આયાત કરો：

- `stylCheck(code, file_path)`：`/_.styl` પર સમાપ્ત થતી તમામ ફાઇલોમાં `@import` નિયમ છે કે નહીં તે તપાસે છે， ક્રોસ-કમ્પોનન્ટ સંદર્ભ મળે તો સ્ટ્રક્ચર્ડ એરર થ્રો કરે છે અને `_.js` માં આયાત કરવાનો સુઝાવ આપે છે
- `stylCompile(code, file_path, compress = false)`：પહેલા `stylCheck` ચલાવે છે， પછી [Stylus](https://stylus-lang.com/) વડે શુદ્ધ CSS સ્ટ્રિંગમાં કમ્પાઇલ કરે છે

### pluginLynxReload અને lanIpFind

`@webc.site/rsbuild/lynxReload.js` માંથી આયાત કરો：

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）SSE એન્ડપોઇન્ટ નોંધાવે છે， Lynx ના દરેક ભૂલરહિત ઇન્ક્રિમેન્ટલ કમ્પાઇલેશન પછી હોસ્ટ ક્લાયન્ટને `data: reload` પુશ કરે છે
- `lanIpFind()`：સ્થાનિક મશીનનું પ્રથમ નોન-લૂપબૅક IPv4 LAN સરનામું પરત આપે છે， જે મોબાઇલ ડિવાઇસ દ્વારા QR કોડ સ્કૅન કરવા અથવા ડિબગ સરનામું દાખલ કરવા માટે વપરાય છે

### શોકેસ સાઇટ સાધનો અને પ્લગઇનો

`@webc.site/rsbuild/site.js` માંથી આયાત કરો：

- `pluginSite({ cwd, ui_dir, from_lang })`：શોકેસ સાઇટના ડેવલપમેન્ટ મોડમાં `/ls/<lang>.json` અને `/doc/<Comp>/<lang>.md` ને અટકાવીને કમ્પોનન્ટ સૂચિ અને દસ્તાવેજો ગતિશીલ રીતે પરત આપે છે
- સહાયક એક્સપોર્ટ્સ：`DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`

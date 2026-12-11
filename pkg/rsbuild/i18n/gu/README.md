# @webc.site/rsbuild

webc માટેનું [Rsbuild](https://rsbuild.dev/) કમ્પાઇલ પ્લગ-ઇન, સ્ટાઇલ ચેકર અને સામાન્ય બૂટસ્ટ્રેપ જનરેટર.

Stylus કમ્પાઇલેશન અને ક્રોસ-કમ્પોનન્ટ સ્ટાઇલ કન્સ્ટ્રેન્ટ ચેકિંગ માઉન્ટ કરવાનું, કમ્પોનન્ટ/ડેમો સીમાઓ પ્રમાણે `$i18n` મેક્રો ફરીલખવાનું, ડેવલપમેન્ટ દરમિયાન ઇચ્છા પ્રમાણે ભાષા-પેક અને SSE હોટ-રિફ્રેશ ઇન્ટરફેસ પૂરું પાડવાનું, તથા રનટાઇમ પાથ મેપિંગ અને બૂટસ્ટ્રેપ કોડ જનરેટ કરવાનું.

## ઉપયોગ

ડેમો [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) માંથી લેવામાં આવ્યો છે：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus અને $i18n કમ્પાઇલ પ્લગ-ઇન ધરાવતું કન્ફિગરેશન જનરેટ કરો
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// કમ્પોનન્ટ સ્ટાઇલ નિયમો ચકાસો（_.styl માં ક્રોસ-કમ્પોનન્ટ @import પર પ્રતિબંધ）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ઇન્ટરફેસ

### rsbuildConf

`rsbuildConf(opts)` સંપૂર્ણ Rsbuild કૉન્ફિગરેશન ઑબ્જેક્ટ બનાવે છે:

- સામાન્ય વિકલ્પો: `cwd`, `entry`, `out_dir` (ડિફૉલ્ટ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- આઉટપુટ અને પેજ વિકલ્પો: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` તથા ઇવેન્ટ-સ્ટ્રીમ પાથ `I18N_WATCH_PATH` (`'/_i18n_watch'`) અને સહાયક ફંક્શન્સ `compDirFind`, `devLangLoad` ડિફૉલ્ટ એન્ટ્રીમાંથી એક્સપોર્ટ થાય છે:

- `.styl` ને રૂપાંતરિત કરતા પહેલાં `stylCheck` ચલાવવામાં આવે છે
- `$i18n` ધરાવતા `.js` મોડ્યુલનું રૂપાંતરણ કરતી વખતે, ઉપરની દિશામાં સૌથી નજીકનું `i18n/<from_lang>/_.nt` શોધો (અને `demo/` ડિરેક્ટરી સીમાએ સ્વચાલિત રીતે કાપી નાખો, જેથી ડેમો ફાઇલ કમ્પોનન્ટના મૂળ શબ્દોની ખોટી સંભળાવટથી રોકાય)
- પ્રોડક્શન મોડમાં મુખ્ય પેકેજના શબ્દો `manifest` દ્વારા `i18nReg` તરીકે કમ્પાઇલ થાય છે, જ્યારે ડેમો પેકેજના શબ્દો `demo_manifest` દ્વારા `i18nComp` તરીકે કમ્પાઇલ થાય છે; ડેવલપમેન્ટ સર્વરમાં `/_i18n/<comp_key>/<lang>.js` ઇચ્છા પ્રમાણે કમ્પાઇલ ઇન્ટરફેસ અને `.nt` ફાઇલ મોનિટરિંગ SSE પુશ સમાવિષ્ટ છે

### boot અને runtimeMapBuild

`@webc.site/rsbuild/boot.js` માંથી ઇમ્પોર્ટ:

- `runtimeMapBuild()`：`@webc.site/i18n` અને અંતર્નિહિત CSS ઇન્જેક્ટરના વાસ્તવિક પાથનું વિઘટન કરે છે, સમકાલીન રીતે Rsbuild `alias` અને `dl` બિલ્ડ માટેનો `dl_map` પાછો આપે છે
- `i18nBootCode(opts)`: શેર્ડ `langConf` અને `/_i18n_watch` ડેવલપમેન્ટ મોનિટરિંગ બૂટસ્ટ્રેપ કોડ જનરેટ કરે છે

### stylCheck અને stylCompile

`@webc.site/rsbuild/stylCheck.js` માંથી આયાત કરો：

- `stylCheck(code, file_path)`：`/_.styl` પર સમાપ્ત થતી તમામ ફાઇલોમાં `@import` નિયમ છે કે નહીં તે તપાસે છે， ક્રોસ-કમ્પોનન્ટ સંદર્ભ મળે તો સ્ટ્રક્ચર્ડ એરર થ્રો કરે છે અને `_.js` માં આયાત કરવાનો સુઝાવ આપે છે
- `stylCompile(code, file_path, compress = false)`：પહેલા `stylCheck` ચલાવે છે， પછી [Stylus](https://stylus-lang.com/) વડે શુદ્ધ CSS સ્ટ્રિંગમાં કમ્પાઇલ કરે છે

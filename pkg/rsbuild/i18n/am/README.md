# @webc.site/rsbuild

የ webc [Rsbuild](https://rsbuild.dev/) ማኑጠቂያ ፕላጊን፣ የስታይል ምርመራ እና የጋራ መነሻ ማመንጫ።

የ Stylus ማኑጠቂያን እና በኮምፖነንቶች መካከል የስታይል ገደብ ምርመራን የሚያገናኝ፣ በኮምፖነንት/ዲሞ ገደብ መሠረት `$i18n` ማክሮዎችን የሚያስተካክል፣ በልማት ወቅት በፍላጎት የቋንቋ ፓኬጆችን እና የ SSE ሙቅ ማሳወቂያ መሳሪያን የሚያቀርብ፣ እንዲሁም የሩጫ ጊዜ የመንገድ ማገናኛ እና መነሻ ኮድ የሚያመነጨ ነው።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) የተወሰደ ነው፦

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus እና $i18n የማኑጠቂያ ፕላጊኖችን ለያዘ ኮንፊገሬሽን ይመነጫል
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// የክፍል ስታይል ደንቦችን ማረጋገጥ (በ _.styl ውስጥ በክፍሎች መካከል @import ማድረግ የተከለከለ ነው)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ኢንተርፌስ

### rsbuildConf

`rsbuildConf(opts)` ሙሉ የ Rsbuild የአቀማማጅ ኦብጀክትን ይፈጥራል፦

- የጋራ አማራጮች፦ `cwd`፣ `entry`፣ `out_dir` (የመነሻ እሴት `'dist'`)፣ `from_lang`፣ `is_prod`፣ `manifest`፣ `demo_manifest`፣ `define`፣ `extra_plugins`፣ `extra_alias`
- የውጤት እና የገጽ አማራጮች፦ `html_template`፣ `asset_prefix`፣ `clean_dist`፣ `disable_html`፣ `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`፣ የኢቨንት ፍሰት መንገድ `I18N_WATCH_PATH` (`'/_i18n_watch'`) እና ረዳት ፈንክሽኖች `compDirFind`፣ `devLangLoad` ከመነሻ ማውጫ ይወጣሉ፦

- `.styl` ለመለወጥ ከመጀመሩ በፊት `stylCheck`ን ያስፈጽሙ
- `$i18n` ያለውን `.js` ሞዱል ሲቀይር፣ ወደ ላይ ያለውን ቅርብ `i18n/<from_lang>/_.nt` ይፈልጋል (በ `demo/` ዳይሬክቶሪ ገደብ ላይ በራሱ ይቋረጣል፣ ዲሞ ፋይሎች ከኮምፖነንቱ ዋና ቃላት ውጭ እንዳይጠቀሙ ለመከላከል)
- በምርት ሁነታ ውስጥ የዋና ፓኬጅ ቃላት በ `manifest` አማካይነት ወደ `i18nReg` ይመነጫሉ፤ የዲሞ ፓኬጅ ቃላት በ `demo_manifest` አማካይነት ወደ `i18nComp` ይመነጫሉ፤ የልማት ሰርቨሩ `/_i18n/<comp_key>/<lang>.js` በፍላጎት የማኑጠቂያ መሳሪያን እና `.nt` ፋይሎችን የሚቆጣጠር SSE ማሳወቂያን በውስጥ ይይዛል

### boot እና runtimeMapBuild

ከ `@webc.site/rsbuild/boot.js` ይመጣሉ፦

- `runtimeMapBuild()`：`@webc.site/i18n` እና የውስጥ CSS ኢንጀክተር እውነተኛ መንገዶችን ይተንተናል፣ በአድላጊነት ለRsbuild `alias` እና ለ`dl` ግንባታ የሚያገለግል `dl_map` ይመልሳል
- `i18nBootCode(opts)`፦ የጋራ `langConf` እና `/_i18n_watch` የልማት ቁጥጥር መነሻ ኮድ ይመነጫል

### stylCheck እና stylCompile

ከ `@webc.site/rsbuild/stylCheck.js` ያስገቡ፦

- `stylCheck(code, file_path)`፦ በ `/_.styl` የሚያበቁ ሁሉም ፋይሎች `@import` ሕግ ካላቸው ያረጋግጣል፤ ከኮምፖነንት የሚደረግ ማጣቀሻ ሲያገኝ የተዋቀረ ስህተት ይጥላል እና በ `_.js` ውስጥ እንዲያስገቡ ይጠቁማል
- `stylCompile(code, file_path, compress = false)`፦ መጀመሪያ `stylCheck`ን ያከናውናል፣ ከዚያ [Stylus](https://stylus-lang.com/)ን ተጠቅሞ ወደ ንጹሕ CSS ስትሪንግ ይቀይራል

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

`rsbuildConf(opts = {})` ሙሉ የRsbuild ኮንፊገሬሽን ኦብጀክትን ይፈጥራል፦

- `cwd`፦ የፕሮጀክቱ ሥርዝር፣ በነባሪ `process.cwd()`።
- `entry`፦ የRsbuild መግቢያ ኦብጀክት፣ ለምሳሌ `{ index: './ui/Demo/demo/_.js' }`።
- `out_dir`፦ የውጤት ማውጫ ሥርዝር፣ ከ`cwd` አንጻር፣ በነባሪ `'dist'`።
- `html_template`፦ የገጽ ቴምፕሌት መንገድ፣ HTML ፕላጊን ሳይከለከል በሚሆንበት ጊዜ ብቻ ይሠራል።
- `asset_prefix`፦ የሀብት አድራሻ ቅድመ ቅጥያ፤ ሲዘል የRsbuildን ነባሪ እሴት ይጠቀማል።
- `clean_dist`፦ ግንባታውን ከመጀመሩ በፊት የውጤት ማውጫ ሥርዝሩን መጽዳት ወይም አለመጽዳት፣ በነባሪ በምርት ሁነታ ይቀላቀላል።
- `flat_hash`፦ `true` ሲሆን ሀብቶችን ወደ የውጤት ሥርዝሩ ሥር በአንድ ረድፍ ያስቀምጣል፤ 12-አካል የይዘት ሃሽ እና በ`flat_ext_li` የተወሰነውን ማራዘሚያ ይጠቀማል። የምሳሌ ቅድመ እይታና የጣቢያ ግንባታ ይህንን ሁነታ ይጠቀማሉ።
- `single_bundle`፦ `true` ሲሆን አሲንክሮኒስ የኮድ ብሎኮችንና የውስጥ ስታይልን ይዘጋል፤ ምስሎችንና ሌሎች ሀብቶችንም ወደ Data URL በመቀየር አንድ ብቻ ያልተከፋፈለ ፓኬጅ ይፈጥራል።
- `imports`፦ የውጭ ጥገኝነቶች ማገናኛ፤ ቁልፎቹ የሞዱል ስሞች ወይም በመጨረሻ `/` ያላቸው ቅድመ ቅጥያዎች ናቸው፤ የሚዛመዱትን ገቢዎች እንደ ነባሪ ESM ውጭ ገቢዎች ይጠብቃል።
- `flat_ext_li`፦ በ`flat_hash` ሁነታ ውስጥ የሚጠቀሙት `[js, css, font, svg, png]` ማራዘሚያዎች ዝርዝር፣ በነባሪ `['.js', '.css', '.woff2', '.svg', '.png']`።
- `from_lang`፦ የምንጭ ቋንቋ፣ በነባሪ `zh`።
- `is_prod`፦ የምርት ሁነታን መቀላቀል ወይም አለመቀላቀል፣ በነባሪ `false`። ሲቀላቀል `mode: 'production'` ይወሰናል እና ለፕላጊኖች ይላካል።
- `manifest` እና `demo_manifest`፦ በምርት ሁነታ ውስጥ የቋንቋ ፓኬጅ ዝርዝሮች፤ `i18nReg` እና `i18nDemo`ን ለመፍጠር ይጠቀማሉ።
- `define`፦ በኮምፓይል ጊዜ የሚተኩ ቋሚ እሴቶች ሰንጠረዥ።
- `disable_html`፦ `true` ሲሆን HTML ፕላጊኑን ይዘጋል።
- `emit_manifest`፦ `true` ሲሆን የRsbuild ዝርዝር ፋይል ይፈጥራል።
- `onI18n`፦ የቃላት መዝገብ ሲዘምን የሚጠራው `onI18n(comp_key)` ኮልባክ፤ ሳይኖር ከተወሰደ በSSE በመላላት ያዘምናል።
- `extra_plugins`፦ ከWebC ፕላጊኖች በኋላ የሚጨመሩ የRsbuild ፕላጊኖች ዝርዝር።
- `extra_alias`፦ ከሩጫ ጊዜ አሊያሶች በኋላ የሚጨመሩና የውስጥ ማገናኛዎችን ሊተኩ የሚችሉ የመንገድ አሊያሶች።

አቀራረቡ በቋሚ ሁኔታ `web` አካባቢ ይጠቀማል፤ ማከታት ጊዜ `.git`፣ `node_modules` እና በማንኛውም ደረጃ ላይ ያለውን `i18n` ዳይረክተሪ ያስወግዳል።

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` ከዋና መግቢያ ይላካል፤ ሁሉም መስኮች ጥገኛ ናቸው፣ `cwd` በግምት `process.cwd()`፣ `from_lang` በግምት `zh`፣ `is_prod` በግምት `false`፣ ማንፌስቶች በግምት ባዶ አክሰፈት ናቸው።

የልማት ጥያቄ ቅደሚያ `DEV_I18N_PREFIX` እና የክስተት ዛሬት ገድፍ `I18N_WATCH_PATH` ከ `@webc.site/rsbuild/const.js` ይላካሉ፣ በቅደም ተከተል `/_i18n/` እና `/_i18n_watch` ናቸው። የፕሉጊን ተግባራት የሚከተሉትን ይጠቀላሉ፡

- `.styl` ሲቀየር ከፊት `stylCheck` ይሥራል፣ ከዚያ በ `@1-/stylus` ይሰራል።
- `.pug` ቅፍሎችን ወደ ብራውዘር-ጎድን DOM ማዘጋጀት ሞድዩላት ይቀይራል።
- ከ `@webc.site/compile` `i18nFile` በመጠቀም `$i18n` ማክሮን የሚያስገቡ ሞድዩላት ይቀይራል፣ ለላይ ቅርብ ያለውን `i18n/<from_lang>/_.nt` ይፈልጋል፣ እና በ `demo/` ዳይረክተሪ ድንበር ላይ በራስ-ራስ ይቆረጣል፣ የማሳያ ፋይሎች በድንበር ውስጥ የኮምፖነንት ቃላትን በስሟት መጠቀምን ያግክላል።
- በፍርግት ሁኔታ ዋና ፓኬጅ ቃላት በ `manifest` ይሰራሉ ወደ `i18nReg`፣ የማሳያ ፓኬጅ በ `demo_manifest` ይሰራሉ ወደ `i18nDemo`።
- የልማት ሰርቨር `/_i18n/<comp_key>/<lang>.js` በፍላጎት ግንባታ መስመር እና `/_i18n_watch` SSE ማስተላለፊያ ይሰጣል። `.nt` ፋይሎች ሲቀየሩ `onI18n(comp_key)` ይጠራል፤ ካልተጠቀሰ ለ SSE ጥቃቾች ይላካል።

### boot እና runtimeMapBuild

ከ `@webc.site/rsbuild/boot.js` ይመጣሉ፦

- `runtimeMapBuild()`፡ የ `@webc.site/rsbuild/css.js` እና `@webc.site/pugc/rt.js` እውነተኛ ገድፎችን ይፈታል፣ `{ alias, dl_map }` ይመልሳል። `alias` ለ Rsbuild የራንታይም ግባዎችን ለመፈታት ይጠቀማል፣ `dl_map` የሞድዩል ስምን ወደ `[የወርዳ ፋይል ስም, ሙሉ ገድፍ]` ይገልጻል።
- `i18nBootCode(opts)`፡ የቋንቋ ግሮጫ ኮድ ጆጎ ይፈጥራል። `opts` የሚከተሉትን መስኮች ያጋጥማል፡
  - `ui_root`፡ የኮምፖነንት ዳይረክተሪ፣ ለ `ui/$i18n/_.js` መፈለግ ይጠቀማል።
  - `lang_li`፡ ባለጥበብ ቋንቋዎች ዝርዝር።
  - `from_lang`፡ የመጀመሪያ ቋንቋ፣ በግምት ባዶ ጆጎ።
  - `lang_expr`፡ እንደ መጀመሪያ ቋንቋ የሚገባ የግምት ጆጎ፤ ካልተጠቀሰ በራንታይም ይታወቃል።
  - `lang_hash_li`፡ ሙሉ ጣቢያ የቋንቋ ፓኬጅ ሃሽ ዝርዝር፤ ሲገባ `setPacks(lang_base, lang_hash_li)` ይፈጥራል።
  - `lang_base`፡ የቋንቋ ፓኬጅ ቅደሚያ፣ በግምት `'/'`።
  - `dev_watch`፡ `true` ሲሆን ከ `$i18n/dev.js` `devWatch` ያስገባል እና ሙቀት-ያዞሪ ክስተት ዛሬት ይገናኛል።

### stylCheck እና stylCompile

ከ `@webc.site/rsbuild/stylCheck.js` ያስገቡ፦

- `stylCheck(code, file_path)`፡ ሁሉም በ `/_.styl` የሚጨርቁ ፋይሎች ውስጥ `@import` ሕግ ያለውን ይመሪታል። በኮምፖነቶች መካከል ማስገባት ሲገኝ `[10, message]` አቀራረብ-ስህተት ያወጣል እና በ `_.js` ውስጥ ማስገባትን ያሳድላል።
- `stylCompile(code, file_path)`፡ ፈርሶ `stylCheck` ይሥራል፣ ከዚያ በ `@1-/stylus` ወደ ተፈጥሯዊ ቁጥብጥብን የሚጠብቅ CSS ጆጎ ይቀይራል። የልማት ማሳያ፣ የጣቢያ ግንባታ እና የኮምፖነንት ስርጭት ይህን መግቢያ ይጋራሉ።

### ስታይል መግባት እና የክስተት ዛሬት

- `css(txt, root = globalThis.document)`：ከ `@webc.site/rsbuild/css.js` ይመጣል። የስታይል ጽሑፍን ወደ የተመዘገበው ሰነድ ወይም Shadow Root ያስገባል፤ በኮንቴነር መሠረት ደጋጊሞችን ያስወግዳል፤ የተካተተውን `CSSStyleSheet` ወይም `<style>` ኤለመንት ይመልሳል፤ ደጋጊም ወይም ያልተገባ ከሆነ `null` ይመልሳል።
- `cssLoad(url, doc = globalThis.document)`：ወደ ሰነዱ ወደ `url` የሚያመለክት የስታይል ሼት ሊንክ ያስገባል፤ በአድራሻ መሠረት ደጋጊሞችን ያስወግዳል፤ `<link>` ኤለመንትን ወይም `null` ይመልሳል።
- `sseHub()`：ከ `@webc.site/rsbuild/sse.js` ይመጣል፤ `{ serve, broadcast, close }` ይመልሳል። `serve(req, res)` የSSE ምላሹን ይቆጣጠራል፤ `broadcast(data = 'reload')` መልእክትን ያሰራጫል፤ `close()` ሂደቱን ያጠናቅቃልና ሁሉንም ደንበኞች ያጸዳል።

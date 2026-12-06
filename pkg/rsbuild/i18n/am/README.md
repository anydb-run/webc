# @webc.site/rsbuild

የዌብ እና [Lynx](https://lynxjs.org/) ሁለቱንም ጫፎች የሚያገናኝ የ[Rsbuild](https://rsbuild.dev/) ፕላጊን ስብስብንና የልማት ሰርቨር ሚድልዌርን አንድ ያድርግ።

የStylusን ኮምፓይል እና በኮምፖነንቶች መካከል ያለውን የስታይል ገደብ ምርመራ ለማስገጠም፣ `$i18n` ማክሮን በቀጥታ ለመለወጥ፣ በልማት ጊዜ የቋንቋ ፓኬጅ ጥያቄ ኢንተርፌስንና የፋይል ለውጥ ሙቅ ማሻሻያን ለማቅረብ፣ እንዲሁም የኮምፖነንት ማሳያ ጣቢያ የሀብት ኢንዴክስ ኢንተርፌስን ለማቅረብ ይሰራል።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) የተወሰደ ነው፦

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// የማሳያ ጣቢያ የልማት መካከለኛ ሎጂክን የሚያካትት የዌብ Rsbuild አወቃቀር ይፍጠር
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // የ SSE ኦቨርሎድ ቻነሎችን ለያዘ Lynx Rsbuild ኮንፊገሬሽን ይፍጠር
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// የክፍል ስታይል ደንቦችን ማረጋገጥ (በ _.styl ውስጥ በክፍሎች መካከል @import ማድረግ የተከለከለ ነው)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ኢንተርፌስ

### rsbuildConf

`await rsbuildConf(opts)` የRsbuild ሙሉ የጥቕል ግብዓት ይፈጥራል፦

- የጋራ አማራጮች፦ `cwd`፣ `target`（`'web'` ወይም `'lynx'`）፣ `entry`፣ `out_dir`（የመነሻ እሴት `'dist'`）፣ `from_lang`፣ `is_prod`፣ `manifest`፣ `define`፣ `extra_plugins`፣ `extra_alias`
- የዌብ ልዩ አማራጮች፦ `html_template`፣ `dist_root`፣ `asset_prefix`፣ `clean_dist`
- `target: 'lynx'`ን ሲመርጡ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ይጫናል፤ `@webc.site/web`፣ `clip.js` እና `scroll.js` ወደ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ተዛማጅ አተገባበር በራሳቸው ይመለሳሉ፣ እንዲሁም የ`all-in-one` የፓኬጅ ማከፋፈያ ስትራቴጂ ይዘጋጃል።

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` እና ቋሚ የኢቨንት ፍሰት መንገዱ `I18N_WATCH_PATH`（`'/_i18n_watch'`）ከነባሪ የገቢያ መንገዱ ይውጣሉ፦

- `.styl` ለመለወጥ ከመጀመሩ በፊት `stylCheck`ን ያስፈጽሙ
- `$i18n` የያዘ `.js` ሞዱልን ሲቀይሩ፣ ወደላይ በመውጣት ኮምፖነንቱን `i18n/<from_lang>/_.nt` ይፈልጉ እና `i18nTransform`ን ይጥሩ
- የልማት ሰርቨር በውስጡ `/_i18n/<comp_key>/<lang>.js` በፍላጎት ላይ የሚያመነጭ ኢንተርፌስ እና `.nt` ፋይሎችን የሚከታተል SSE ማስተላለፊያ አለው

### stylCheck እና stylCompile

ከ `@webc.site/rsbuild/stylCheck.js` ያስገቡ፦

- `stylCheck(code, file_path)`፦ በ `/_.styl` የሚያበቁ ሁሉም ፋይሎች `@import` ሕግ ካላቸው ያረጋግጣል፤ ከኮምፖነንት የሚደረግ ማጣቀሻ ሲያገኝ የተዋቀረ ስህተት ይጥላል እና በ `_.js` ውስጥ እንዲያስገቡ ይጠቁማል
- `stylCompile(code, file_path, compress = false)`፦ መጀመሪያ `stylCheck`ን ያከናውናል፣ ከዚያ [Stylus](https://stylus-lang.com/)ን ተጠቅሞ ወደ ንጹሕ CSS ስትሪንግ ይቀይራል

### pluginLynxReload እና lanIpFind

ከ `@webc.site/rsbuild/lynxReload.js` ይውሰዱ፦

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）SSE ኤንድፖይንትን ይመዝግባል፤ Lynx በጨማሪ ማንኛውንም ስህተት ሳይኖር በተሳካ ሁኔታ ከተሟረ በኩል ለአስተናጋጁ ክላይንት `data: reload`ን ይልካል።
- `lanIpFind()`：የራስን ማሽን የመጀመሪያውን ያልሽገገረ IPv4 የአካባቢያዊ አውታረ መረብ አድራሻ ይመልሳል፤ የሞባይል መሣሪያዎች ለስካን ወይም ለመተኮስ አድራሻ ለማስገባት ይጠቅማል

### የማሳያ ጣቢያ መሳሪያዎች እና ፕሊጌኖች

ከ `@webc.site/rsbuild/site.js` ይውሰዱ፦

- `pluginSite({ cwd, ui_dir, from_lang })`：በማሳያ ጣቢያ የልማት ሁነታ ውስጥ `/ls/<lang>.json` እና `/doc/<Comp>/<lang>.md`ን በመከለል የክፍል ዝርዝርንና ሰነዶችን በዳይናሚክ ሁኔታ ይመልሳል
- ረዳት ማውጣት፦ `DEFAULT_SITE`፣ `siteCompScan`፣ `siteLangScan`፣ `docRead`፣ `briefFromMd`፣ `lsBuild`፣ `catalogCodeGen`

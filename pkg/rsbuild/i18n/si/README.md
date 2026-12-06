# @webc.site/rsbuild

Web සහ [Lynx](https://lynxjs.org/) ද්වි-අන්ත ඉදිකිරීම් සඳහා ඒකාබද්ධ [Rsbuild](https://rsbuild.dev/) ප්ලගින් කට්ටලය සහ සංවර්ධන සේවාදායක මිඩ්ල්වෙයර්.

Stylus සම්පාදනය සහ කොටස් හරහා ශෛලීය සීමා පරීක්ෂාව සවි කිරීම, `$i18n` මැක්රෝ තත්ය කාලීනව නැවත ලිවීම, සංවර්ධන කාලයේ භාෂා පැකේජ ඉල්ලීම් අතුරු මුහුණත සහ ගොනු වෙනස්කම් තාප නැවුම්කිරීම, මෙන්ම කොටස් ප්‍රදර්ශන අඩවි සම්පත් දර්ශක අතුරු මුහුණත සඳහා වගකිව යුතුය.

## භාවිතය

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) වෙතින් නිරූපණය:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ප්‍රදර්ශන අඩවි සංවර්ධන මිඩ්ල්වෙයර් සහිත Web Rsbuild වින්‍යාසය ජනනය කරන්න
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE නැවත පූරණ නාලිකාව සහිත Lynx Rsbuild වින්‍යාසය ජනනය කරන්න
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// කොටස් ශෛලීය නීති සත්‍යාපනය කරන්න (_.styl තුළ කොටස් හරහා @import තහනම්)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## අතුරු මුහුණත්

### rsbuildConf

`await rsbuildConf(opts)` සම්පූර්ණ Rsbuild වින්‍යාස වස්තුවක් ජනනය කරයි:

- පොදු විකල්ප: `cwd`, `target` (`'web'` හෝ `'lynx'`), `entry`, `out_dir` (පෙරනිමිය `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web සුවිශේෂී විකල්ප: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` තෝරාගත් විට [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) පූරණය කර, `@webc.site/web`, `clip.js` සහ `scroll.js` ස්වයංක්‍රීයව [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) හි අදාළ ක්‍රියාත්මක කිරීම් වෙත නැවත හරවා `all-in-one` ඇසුරුම් කිරීමේ උපාය මාර්ගය වින්‍යාස කරයි

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` සහ ස්ථිර සිදුවීම් ධාරා මාර්ගය `I18N_WATCH_PATH` (`'/_i18n_watch'`) පෙරනිමි පිවිසුමෙන් අපනයනය කෙරේ:

- `.styl` පරිවර්තනය කිරීමට පෙර `stylCheck` ක්‍රියාත්මක කරයි
- `$i18n` අඩංගු `.js` මොඩියුල පරිවර්තනය කිරීමේදී, ඉහළට ගොස් `i18n/<from_lang>/_.nt` සංරචකය සොයාගෙන `i18nTransform` අමතන්න
- සංවර්ධන සේවාදායකයට අන්තර්ගත `/_i18n/<comp_key>/<lang>.js` අවශ්‍ය පරිදි සම්පාදන අතුරුමුහුණත සහ `.nt` ගොනු නිරීක්ෂණ SSE තල්ලු කිරීම්

### stylCheck සහ stylCompile

`@webc.site/rsbuild/stylCheck.js` වෙතින් ආයාත කරන්න:

- `stylCheck(code, file_path)`：`/_.styl` වලින් අවසන් වන සියලු ගොනුවල `@import` රීති දිස්වේදැයි පරීක්ෂා කරයි; සංරචක හරහා යොමු සොයාගත් විට ව්‍යුහගත දෝෂයක් විසි කර `_.js` තුළ ආයාත කරන්නැයි ඉඟි කරයි
- `stylCompile(code, file_path, compress = false)`：පළමුව `stylCheck` ක්‍රියාත්මක කර, පසුව [Stylus](https://stylus-lang.com/) භාවිතයෙන් පිරිසිදු CSS තන්තුවක් ලෙස සම්පාදනය කරයි

### pluginLynxReload සහ lanIpFind

`@webc.site/rsbuild/lynxReload.js` වෙතින් ආයාත කරන්න:

- `pluginLynxReload()`：`RELOAD_PATH` (`'/_webc_reload'`) SSE අන්ත ලක්ෂ්‍යය ලියාපදිංචි කරයි; සෑම Lynx වර්ධක දෝෂ රහිත සම්පාදනයකින් පසුවම සත්කාරක සේවාලාභියාට `data: reload` තල්ලු කරයි
- `lanIpFind()`：මෙහි පළමු ලූප්-නොවන IPv4 ලෑන් ලිපිනය ලබා දෙයි; ජංගම උපාංග මගින් ස්කෑන් කිරීමට හෝ නිදොස්කරණ ලිපිනය ඇතුළත් කිරීමට යොදාගත හැක

### ප්‍රදර්ශන අඩවි මෙවලම් සහ ප්ලගින

`@webc.site/rsbuild/site.js` වෙතින් ආයාත කරන්න:

- `pluginSite({ cwd, ui_dir, from_lang })`：ප්‍රදර්ශන අඩවි සංවර්ධන ප්‍රකාරයේදී `/ls/<lang>.json` සහ `/doc/<Comp>/<lang>.md` අතරමැදි කර සංරචක ලැයිස්තුව සහ ලේඛන ගතිකව ලබා දෙයි
- සහායක අපනයන: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

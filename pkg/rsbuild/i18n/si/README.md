# @webc.site/rsbuild

webc සඳහා [Rsbuild](https://rsbuild.dev/) සංකලන ප්ලගිනයක්, ශෛලී පරීක්ෂකයක් සහ පොදු ආරම්භක කේත ජනකයක්.

Stylus සංකලනය සහ සංරචක අතර ශෛලී සීමා පරීක්ෂාව සවි කිරීමට, සංරචක/ප්‍රදර්ශන සීමා අනුව `$i18n` මැක්‍රෝ ප්‍රතිසංස්කරණය කිරීමට, සංවර්ධන කාලයේදී අවශ්‍යතාව අනුව භාෂා පැකේජ සහ SSE තාප්‍රතිනවීකරණ අතුරුමුහුණත් සැපයීමට, තවමත් ක්‍රියාකාරී කාලීන මාර්ග සිතියම් සහ ආරම්භක කේත ජනනය කිරීමට වගකිව යුතුය.

## භාවිතය

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) වෙතින් නිරූපණය:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus සහ $i18n සංකලන ප්ලගින සහිත වින්‍යාසයක් ජනනය කිරීම
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// කොටස් ශෛලීය නීති සත්‍යාපනය කරන්න (_.styl තුළ කොටස් හරහා @import තහනම්)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## අතුරු මුහුණත්

### rsbuildConf

`rsbuildConf(opts)` මඟින් සම්පූර්ණ Rsbuild වින්‍යාස වස්තුවක් නිර්මාණය කරයි:

- සාමාන්‍ය විකල්ප: `cwd`, `entry`, `out_dir` (පෙරනිමියෙන් `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ප්‍රතිදාන සහ පිටු විකල්ප: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` සහ සිදුවීම් ප්‍රවාහ මාර්ගය `I18N_WATCH_PATH` (`'/_i18n_watch'`), තවද සහායක ශ්‍රිත `compDirFind`, `devLangLoad` යන ඒවා පෙරනිමි ප්‍රවේශ ලක්ෂ්‍යයෙන් අපනයනය කෙරේ:

- `.styl` පරිවර්තනය කිරීමට පෙර `stylCheck` ක්‍රියාත්මක කරයි
- `$i18n` අඩංගු `.js` මොඩියුලයක් පරිවර්තනය කරන විට, ඉහළ දිශාවෙන් සමීපතම `i18n/<from_lang>/_.nt` ගොනුව සොයාගනී (එමෙන්ම `demo/` නිෂ්පාදන පොළේ සීමාවේදී ස්වයංක්‍රීයව නවත්වයි, ප්‍රදර්ශන ගොනු සංරචකයේම පද වැරදි ලෙස භාවිත කිරීම වැළැක්වීමට)
- නිෂ්පාදන මෝඩයේදී ප්‍රධාන පැකේජයේ පද `manifest` හරහා `i18nReg` ලෙස සංකලනය කෙරේ; ප්‍රදර්ශන පැකේජයේ පද `demo_manifest` හරහා `i18nComp` ලෙස සංකලනය කෙරේ; සංවර්ධන සේවකය තුළ `/_i18n/<comp_key>/<lang>.js` අවශ්‍යතාව අනුව සංකලන අතුරුමුහුණතක් සහ `.nt` ගොනු නිරීක්ෂණ SSE ප්‍රචාරණයක් අන්තර්ගත වේ

### boot සහ runtimeMapBuild

`@webc.site/rsbuild/boot.js` වෙතින් ආයාත් කිරීම:

- `runtimeMapBuild()`：`@webc.site/i18n` සහ අභ්‍යන්තර CSS ඉන්ජෙක්ටරයේ සැබෑ මාර්ග විශ්ලේෂණය කර, Rsbuild `alias` සහ `dl` ගොඩනැගීම සඳහා අවශ්‍ය `dl_map` සමකාලීනව ආපසු ලබා දෙයි
- `i18nBootCode(opts)`: බෙදාගත් `langConf` සහ `/_i18n_watch` සංවර්ධන නිරීක්ෂණ ආරම්භක කේතය ජනනය කෙරේ

### stylCheck සහ stylCompile

`@webc.site/rsbuild/stylCheck.js` වෙතින් ආයාත කරන්න:

- `stylCheck(code, file_path)`：`/_.styl` වලින් අවසන් වන සියලු ගොනුවල `@import` රීති දිස්වේදැයි පරීක්ෂා කරයි; සංරචක හරහා යොමු සොයාගත් විට ව්‍යුහගත දෝෂයක් විසි කර `_.js` තුළ ආයාත කරන්නැයි ඉඟි කරයි
- `stylCompile(code, file_path, compress = false)`：පළමුව `stylCheck` ක්‍රියාත්මක කර, පසුව [Stylus](https://stylus-lang.com/) භාවිතයෙන් පිරිසිදු CSS තන්තුවක් ලෙස සම්පාදනය කරයි

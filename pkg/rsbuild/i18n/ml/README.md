# @webc.site/rsbuild

[Lynx](https://lynxjs.org/) ഉം Web ഉം എന്നിങ്ങനെ ഇരുപ്ലാറ്റ്ഫോമിലെയും ബിൽഡിലെ [Rsbuild](https://rsbuild.dev/) പ്ലഗിൻ കൂട്ടായ്മയും ഡെവൽപ്പ്മെന്റ് സർവർ മിഡിൽവെയറുകളും.

Stylus കംപൈലേഷനും ഓട്ടോ-കമ്പോണെന്റ് സ്റ്റൈൽ അളവുകളും പരിശോധിക്കൽ, `$i18n` മ്യാക്കോകൾ റയൽ-ടൈമിൽ പുനഃരൂപകൽപിക്കൽ, ഡെവൽപ്പ്മെന്റ് ഘട്ടത്തിൽ ഭാഷാ-പാക്ക് അഭ്യർത്ഥന ഇന്റർഫേസും ഫയൽ മാറ്റത്തിലെ ഹോട്ട് റീഫ്രഷും, കൂടാതെ കമ്പോണെന്റ് ഡിസ്പ്ലേ സൈറ്റ് റെസോഴ്സ് ഇൻഡക്സ് ഇന്റർഫേസും നൽകുന്നു.

## ഉപയോഗിക്കൽ

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ലെ ഉദാഹരണം:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ഡിസ്പ്ലേ സൈറ്റ് ഡെവൽപ്പ്മെന്റ് മിഡിൽവെയറുകളുള്ള Web Rsbuild കോൺഫിഗ് ജനറേറ്റ് ചെയ്യുന്നു
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE റീലോഡ് ചാനൽ ഉള്ള Lynx Rsbuild കോൺഫിഗ് ജനറേറ്റ് ചെയ്യുന്നു
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// കമ്പോണെന്റ് സ്റ്റൈൽ നിയമങ്ങൾ പരിശോധിക്കുന്നു (_.styl-ൽ ഓട്ടോ-കമ്പോണെന്റ് @import നിരോധിച്ചിരിക്കുന്നു)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ഇന്റർഫേസുകൾ

### rsbuildConf

`await rsbuildConf(opts)` ഒരു പൂർണ്ണ Rsbuild കോൺഫിഗ് ഓബ്ജക്റ്റ് ജനറേറ്റ് ചെയ്യുന്നു:

- സാമാന്യ ഓപ്ഷനുകൾ: `cwd`, `target` (`'web'` അല്ലെങ്കിൽ `'lynx'`), `entry`, `out_dir` (ഡിഫോൾട്ട് `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ലേക്ക് മാത്രം ഓപ്ഷനുകൾ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` തിരഞ്ഞെടുക്കുമ്പോൾ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ലോഡ് ചെയ്യുകയും `@webc.site/web`, `clip.js`, `scroll.js` എന്നിവ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-ലെ പരിഹാരങ്ങളിലേക്ക് ഓട്ടോമാറ്റിക്ക് റീഡയക്റ്റ് ചെയ്യുകയും `all-in-one` ചാങ്കിംഗ് രണനീതി കോൺഫിഗർ ചെയ്യുകയും ചെയ്യുന്നു

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` കൂടാതെ സ്ഥിര സിഗ്നൽ-പ്ലോ പാത്ത് `I18N_WATCH_PATH` (`'/_i18n_watch'`) ഡിഫോൾട്ട് എൻട്രിയിൽ നിന്ന് എക്സ്പോർട്ട് ചെയ്യുന്നു:

- `.styl` ട്രാൻസ്ഫോം ചെയ്യുന്നതിന് മുൻപ് `stylCheck` റൺ ചെയ്യുക
- `$i18n` ഉള്ള `.js` മൊഡ്യൂളുകൾ ട്രാൻസ്ഫോം ചെയ്യുമ്പോൾ, മുകളിലേക്ക് കമ്പോണെന്റ് `i18n/<from_lang>/_.nt` കണ്ടെത്തി `i18nTransform` വിളിക്കുക
- ഡെവൽപ്പ്മെന്റ് സർവറിൽ `/_i18n/<comp_key>/<lang>.js` ഡിമാൻഡ്-ബേസ്ഡ് കംപൈലേഷൻ ഇന്റർഫേസും `.nt` ഫയൽ വാച്ച് SSE പൂഷും ബിൽറ്റ്-ഇൻ ആണ്

### stylCheck ഉം stylCompile ഉം

`@webc.site/rsbuild/stylCheck.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുക:

- `stylCheck(code, file_path)`: `/_.styl`-ൽ അവസാനിക്കുന്ന എല്ലാ ഫയലുകളിലും `@import` നിയമങ്ങൾ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു; ഓട്ടോ-കമ്പോണെന്റ് റെഫറൻസ് കണ്ടെത്തുമ്പോൾ ഘടനാപരമായ എറർ ഓഫ് ചെയ്യുകയും `_.js`-ൽ ഇംപോർട്ട് ചെയ്യാനാവശ്യമാണെന്ന് സൂചിപ്പിക്കുകയും ചെയ്യുന്നു
- `stylCompile(code, file_path, compress = false)`: ആദ്യം `stylCheck` റൺ ചെയ്ത് [Stylus](https://stylus-lang.com/) ഉപയോഗിച്ച് ശുദ്ധ CSS സ്ട്രിംഗായി കംപൈൽ ചെയ്യുന്നു

### pluginLynxReload ഉം lanIpFind ഉം

`@webc.site/rsbuild/lynxReload.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുക:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE എൻഡ്പോയിൻറ് റിജിസ്റ്റർ ചെയ്യുന്നു; ഓരോ Lynx ഇൻക്രിമെന്റൽ എറർ-ഫ്രീ കംപൈലേഷന് ശേഷവും ഹോസ്റ്റ് ക്ലയന്റിന് `data: reload` പൂഷ് ചെയ്യുന്നു
- `lanIpFind()`: ഇപ്പോൾ-ഉള്ള ആദ്യത്തെ നോൺ-ലൂപ്പ്ബാക്ക് IPv4 ലാൻ ലോക്കൽ ഏഡ്രസ് മടക്കി നൽകുന്നു; മൊബൈൽ ഡിസ്പോളസുകൾക്ക് ക്യൂ-കോഡ് സ്കാൻ അല്ലെങ്കിൽ ഡീബഗ് ഏഡ്രസ് ഇൻപുട്ട് ചെയ്യാനാണ് ഉപയോഗിക്കുന്നത്

### ഡിസ്പ്ലേ സൈറ്റ് ടൂളുകളും പ്ലഗിനുകളും

`@webc.site/rsbuild/site.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുക:

- `pluginSite({ cwd, ui_dir, from_lang })`: ഡിസ്പ്ലേ സൈറ്റ് ഡെവൽപ്പ്മെന്റ് മോഡിൽ `/ls/<lang>.json` ഉം `/doc/<Comp>/<lang>.md` ഉം ഇന്റർസെപ്പ്റ്റ് ചെയ്ത് കമ്പോണെന്റ് ലിസ്റ്റും ഡോക്കുമെന്റേഷനും ഡൈനാമിക്കായി മടക്കി നൽകുന്നു
- സഹായക എക്സ്പോർട്ടുകൾ: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

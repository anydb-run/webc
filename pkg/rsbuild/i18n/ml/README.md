# @webc.site/rsbuild

webc-യിനായ [Rsbuild](https://rsbuild.dev/) കമ്പൈൽ പ്ലഗ്-ഇൻ, സ്റ്റൈൽ ചെക്കർ, കൂടാതെ പബ്ലിക് ബൂട്ട് ജനറേറ്റർ.

Stylus കമ്പൈലേഷൻ, ക്രോസ്-കമ്പോണന്റ് സ്റ്റൈൽ നിയന്ത്രണ പരിശോധന എന്നിവ മൗണ്ട് ചെയ്യുക; കമ്പോണന്റ്/ഡെമോ അതിരുകൾ അനുസരിച്ച് `$i18n` മാക്രോകൾ പുനർലിഖനം ചെയ്യുക; ഡെവലപ്‌മെന്റ് സമയത്ത് ആവശ്യാനുസരണം ഭാഷാ പാക്കുകളും SSE ഹോട്ട് റിഫ്രഷ് ഇന്റർഫേസും നൽകുക; കൂടാതെ റൺടൈം പാത്ത് മാപ്പുകളും ബൂട്ട് കോഡും ജനറേറ്റ് ചെയ്യുക.

## ഉപയോഗിക്കൽ

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ലെ ഉദാഹരണം:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus, `$i18n` കമ്പൈൽ പ്ലഗ്-ഇനുകളോടുകൂടിയ കോൺഫിഗറേഷൻ ജനറേറ്റ് ചെയ്യുക
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// കമ്പോണെന്റ് സ്റ്റൈൽ നിയമങ്ങൾ പരിശോധിക്കുന്നു (_.styl-ൽ ഓട്ടോ-കമ്പോണെന്റ് @import നിരോധിച്ചിരിക്കുന്നു)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ഇന്റർഫേസുകൾ

### rsbuildConf

`rsbuildConf(opts)` പൂർണ്ണമായ Rsbuild കോൺഫിഗറേഷൻ ഒബ്ജക്റ്റ് സൃഷ്ടിക്കുന്നു:

- സാമാന്യ ഓപ്ഷനുകൾ: `cwd`, `entry`, `out_dir` (ഡിഫോൾട്ട് `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ഔട്ട്പുട്ട്, പേജ് ഓപ്ഷനുകൾ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, ഇവന്റ് ഫ്ലോ പാത `I18N_WATCH_PATH` (`'/_i18n_watch'`), സഹായക ഫങ്ഷനുകളായ `compDirFind`, `devLangLoad` എന്നിവ ഡിഫോൾട്ട് എൻട്രിയിൽ നിന്ന് എക്സ്പോർട്ട് ചെയ്യുന്നു:

- `.styl` ട്രാൻസ്ഫോം ചെയ്യുന്നതിന് മുൻപ് `stylCheck` റൺ ചെയ്യുക
- `$i18n` ഉൾപ്പെടുന്ന `.js` മോഡ്യൂളുകൾ പരിവർത്തനം ചെയ്യുമ്പോൾ, മുകളിലേക്ക് ഏറ്റവും അടുത്തുള്ള `i18n/<from_lang>/_.nt` ഫയൽ കണ്ടെത്തുക (`demo/` ഡയറക്ടറി അതിരിൽ സ്വയംപ്രവർത്തനമായി നിർത്തുക, ഡെമോ ഫയലുകൾ കമ്പോണന്റ് യഥാർഥ പദങ്ങൾ തെറ്റിച്ച് ഉപയോഗിക്കാതിരിക്കാൻ)
- പ്രൊഡക്ഷൻ മോഡിൽ പ്രധാന പാക്കിന്റെ പദങ്ങൾ `manifest` വഴി `i18nReg` ആയി കമ്പൈൽ ചെയ്യുക; ഡെമോ പാക്കിന്റെ പദങ്ങൾ `demo_manifest` വഴി `i18nComp` ആയി കമ്പൈൽ ചെയ്യുക; ഡെവലപ്‌മെന്റ് സർവറിൽ `/_i18n/<comp_key>/<lang>.js` ആവശ്യാനുസരണം കമ്പൈൽ ചെയ്യുന്ന ഇന്റർഫേസും `.nt` ഫയലുകൾ നിരീക്ഷിക്കുന്ന SSE പുഷ് സേവനവും ഉൾക്കൊള്ളുന്നു

### boot, runtimeMapBuild

`@webc.site/rsbuild/boot.js`-ൽ നിന്ന് ഇമ്പോർട്ട് ചെയ്യുക:

- `runtimeMapBuild()`：`@webc.site/i18n`-ഉം അകപ്പെടുത്തിയ CSS ഇൻജെക്ടറിന്റെ യഥാർത്ഥ പാതകളും വിശകലനം ചെയ്ത്, Rsbuild-ന്റെ `alias`-ഉം `dl` ബിൽഡിനുള്ള `dl_map`-ഉം സിംഗ്രൊണസ്ലി തിരികെ നൽകുന്നു
- `i18nBootCode(opts)`: പങ്കിട്ട `langConf`-ഉം `/_i18n_watch` ഡെവലപ്‌മെന്റ് ലിസനിങ് ബൂട്ട് കോഡും ജനറേറ്റ് ചെയ്യുക

### stylCheck ഉം stylCompile ഉം

`@webc.site/rsbuild/stylCheck.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുക:

- `stylCheck(code, file_path)`: `/_.styl`-ൽ അവസാനിക്കുന്ന എല്ലാ ഫയലുകളിലും `@import` നിയമങ്ങൾ ഉണ്ടോ എന്ന് പരിശോധിക്കുന്നു; ഓട്ടോ-കമ്പോണെന്റ് റെഫറൻസ് കണ്ടെത്തുമ്പോൾ ഘടനാപരമായ എറർ ഓഫ് ചെയ്യുകയും `_.js`-ൽ ഇംപോർട്ട് ചെയ്യാനാവശ്യമാണെന്ന് സൂചിപ്പിക്കുകയും ചെയ്യുന്നു
- `stylCompile(code, file_path, compress = false)`: ആദ്യം `stylCheck` റൺ ചെയ്ത് [Stylus](https://stylus-lang.com/) ഉപയോഗിച്ച് ശുദ്ധ CSS സ്ട്രിംഗായി കംപൈൽ ചെയ്യുന്നു

# @webc.site/rsbuild

webc ಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಿದ [Rsbuild](https://rsbuild.dev/) ಕಂಪೈಲೇಶನ್ ಪ್ಲಗಿನ್, ಶೈಲಿ ಪರಿಶೀಲಕ ಮತ್ತು ಸಾಮಾನ್ಯ ಬೂಟ್‌ಸ್ಟ್ರ್ಯಾಪ್ ಜನರೇಟರ್.

Stylus ಕಂಪೈಲೇಶನ್ ಮತ್ತು ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ ಶೈಲಿ ನಿಯಂತ್ರಣ ಪರಿಶೀಲನೆಯನ್ನು ಮೌಂಟ್ ಮಾಡುವುದು, ಕಂಪೋನೆಂಟ್/ಡೆಮೊ ಗಡಿಗಳ ಪ್ರಕಾರ `$i18n` ಮ್ಯಾಕ್ರೋಗಳನ್ನು ಮರುರಚಿಸುವುದು, ಅಭಿವೃದ್ಧಿ ಸಮಯದಲ್ಲಿ ಅಗತ್ಯಾನುಸಾರ ಭಾಷಾ ಪ್ಯಾಕೇಜ್‌ಗಳು ಮತ್ತು SSE ಹಾಟ್ ರಿಫ್ರೆಶ್ ಇಂಟರ್‌ಫೇಸ್‌ಗಳನ್ನು ಒದಗಿಸುವುದು, ಹಾಗೆಯೇ ರನ್‌ಟೈಮ್ ಪಾತ್ ಮ್ಯಾಪಿಂಗ್ ಮತ್ತು ಬೂಟ್‌ಸ್ಟ್ರ್ಯಾಪ್ ಕೋಡ್ ಅನ್ನು ರಚಿಸುವುದು.

## ಬಳಕೆ

ಪ್ರದರ್ಶನವು [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ನಿಂದ ಪಡೆಯಲಾಗಿದೆ:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ಮತ್ತು $i18n ಕಂಪೈಲೇಶನ್ ಪ್ಲಗಿನ್‌ಗಳನ್ನು ಒಳಗೊಂಡ ಕಾನ್ಫಿಗರೇಶನ್ ಅನ್ನು ರಚಿಸಿ
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ಕಂಪೋನೆಂಟ್ ಶೈಲಿ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ (_.styl ಒಳಗೆ ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ @import ಅನ್ನು ನಿಷೇಧಿಸಿ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ಇಂಟರ್‌ಫೇಸ್

### rsbuildConf

`rsbuildConf(opts)` ಪೂರ್ಣ Rsbuild ಕಾನ್ಫಿಗರೇಶನ್ ಆಬ್ಜೆಕ್ಟ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ:

- ಸಾಮಾನ್ಯ ಆಯ್ಕೆಗಳು: `cwd`, `entry`, `out_dir` (ಡೀಫಾಲ್ಟ್ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ಔಟ್‌ಪುಟ್ ಮತ್ತು ಪುಟ ಆಯ್ಕೆಗಳು: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ಮತ್ತು ಇವೆಂಟ್-ಸ್ಟ್ರೀಮ್ ಪಾತ್ `I18N_WATCH_PATH` (`'/_i18n_watch'`), ಹಾಗೆಯೇ ಸಹಾಯಕ ಕಾರ್ಯಗಳಾದ `compDirFind`, `devLangLoad` ಅನ್ನು ಡೀಫಾಲ್ಟ್ ಎಂಟ್ರಿ ಪಾಯಿಂಟ್‌ನಿಂದ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲಾಗುತ್ತದೆ:

- `.styl` ಪರಿವರ್ತನೆಗೆ ಮುಂಚೆ `stylCheck` ಅನ್ನು ನಿರ್ವಹಿಸಿ
- `$i18n` ಒಳಗೊಂಡಿರುವ `.js` ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ಪರಿವರ್ತಿಸುವಾಗ, ಮೇಲ್ಭಾಗಕ್ಕೆ ಹೋಗಿ ಅತ್ಯಂತ ಸಮೀಪದ `i18n/<from_lang>/_.nt` ಅನ್ನು ಪತ್ತೆಹಚ್ಚಿ (ಮತ್ತು ಡೆಮೊ ಫೈಲ್‌ಗಳು ಕಂಪೋನೆಂಟ್‌ನ ಮೂಲ ಪದಗಳನ್ನು ತಪ್ಪಾಗಿ ಬಳಸುವುದನ್ನು ತಡೆಯಲು `demo/` ಡೈರೆಕ್ಟರಿಯ ಗಡಿಯಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತಡೆಹಿಡಿಯಿರಿ)
- ಉತ್ಪಾದನಾ ಮೋಡ್‌ನಲ್ಲಿ, ಮುಖ್ಯ ಪ್ಯಾಕೇಜ್‌ನ ಪದಗಳನ್ನು `manifest` ಮೂಲಕ `i18nReg` ಆಗಿ ಕಂಪೈಲ್ ಮಾಡಲಾಗುತ್ತದೆ; ಡೆಮೊ ಪ್ಯಾಕೇಜ್‌ನ ಪದಗಳನ್ನು `demo_manifest` ಮೂಲಕ `i18nComp` ಆಗಿ ಕಂಪೈಲ್ ಮಾಡಲಾಗುತ್ತದೆ. ಅಭಿವೃದ್ಧಿ ಸರ್ವರ್‌ನಲ್ಲಿ `/_i18n/<comp_key>/<lang>.js` ಅಗತ್ಯಾನುಸಾರ ಕಂಪೈಲೇಶನ್ ಇಂಟರ್‌ಫೇಸ್ ಮತ್ತು `.nt` ಫೈಲ್‌ಗಳನ್ನು ಮೇಲ್ವಿಚಾರಿಸುವ SSE ಪುಷ್ ಸೇವೆ ಒಳಗೊಂಡಿರುತ್ತದೆ

### boot ಮತ್ತು runtimeMapBuild

`@webc.site/rsbuild/boot.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `runtimeMapBuild()`：`@webc.site/i18n` ಮತ್ತು ಅಂತರ್ನಿರ್ಮಿತ CSS ಇಂಜೆಕ್ಟರ್‌ನ ನೈಜ ಪಥಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ, ಸಮಕಾಲೀನವಾಗಿ Rsbuild `alias` ಮತ್ತು `dl` ನಿರ್ಮಾಣಕ್ಕೆ ಬಳಸುವ `dl_map` ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ
- `i18nBootCode(opts)`: ಹಂಚಿಕೊಂಡ `langConf` ಮತ್ತು `/_i18n_watch` ಅಭಿವೃದ್ಧಿ ಮೇಲ್ವಿಚಾರಣಾ ಬೂಟ್‌ಸ್ಟ್ರ್ಯಾಪ್ ಕೋಡ್ ಅನ್ನು ರಚಿಸಿ

### stylCheck ಮತ್ತು stylCompile

`@webc.site/rsbuild/stylCheck.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `stylCheck(code, file_path)`: `/_.styl` ನಲ್ಲಿ ಮುಗಿಯುವ ಎಲ್ಲ ಫೈಲ್‌ಗಳಲ್ಲಿ `@import` ನಿಯಮಗಳು ಇವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ; ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ ಉಲ್ಲೇಖಗಳು ಪತ್ತೆಯಾದಾಗ ರಚನಾತ್ಮಕ ದೋಷವನ್ನು ಎಸೆಯಿರಿ ಮತ್ತು `_.js` ಒಳಗೆ ಇಂಪೋರ್ಟ್ ಮಾಡುವಂತೆ ಸೂಚಿಸಿ
- `stylCompile(code, file_path, compress = false)`: ಮೊದಲು `stylCheck` ಅನ್ನು ನಿರ್ವಹಿಸಿ, ನಂತರ [Stylus](https://stylus-lang.com/) ಬಳಸಿ ಶುದ್ಧ CSS ಸ್ಟ್ರಿಂಗ್ ಆಗಿ ಕಂಪೈಲ್ ಮಾಡಿ

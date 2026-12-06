# @webc.site/rsbuild

Web ಮತ್ತು [Lynx](https://lynxjs.org/) ಎರಡೂ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳಿಗೆ ಏಕರೂಪದ ನಿರ್ಮಾಣವನ್ನು ಒದಗಿಸುವ [Rsbuild](https://rsbuild.dev/) ಪ್ಲಗಿನ್ ಸಮೂಹ ಮತ್ತು ಡೆವಲಪ್‌ಮೆಂಟ್ ಸರ್ವರ್ ಮಿಡ್‌ವೇರ್.

Sylus ಕಂಪೈಲೇಷನ್ ಮತ್ತು ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ ಶೈಲಿ ನಿಯಂತ್ರಣ ಪರಿಶೀಲನೆಯನ್ನು ಮೌಂಟ್ ಮಾಡುವುದು, `$i18n` ಮ್ಯಾಕ್ರೋಗಳನ್ನು ರಿಯಲ್-ಟೈಮ್‌ನಲ್ಲಿ ಪರಿವರ್ತಿಸುವುದು, ಡೆವಲಪ್‌ಮೆಂಟ್ ಸಮಯದ ಭಾಷಾ ಪ್ಯಾಕೇಜ್ ಅನುರೋಧ ಇಂಟರ್‌ಫೇಸ್ ಮತ್ತು ಫೈಲ್ ಬದಲಾವಣೆಗಳ ಹಾಟ್ ರಿಫ್ರೆಶ್ ಅನ್ನು ಒದಗಿಸುವುದು, ಹಾಗೆಯೇ ಕಂಪೋನೆಂಟ್ ಡಿಸ್‌ಪ್ಲೇ ಸೈಟ್‌ನ ಸಂಪನ್ಮೂಲ ಸೂಚ್ಯಂಕ ಇಂಟರ್‌ಫೇಸ್ ಅನ್ನು ಒದಗಿಸುವುದು.

## ಬಳಕೆ

ಪ್ರದರ್ಶನವು [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ನಿಂದ ಪಡೆಯಲಾಗಿದೆ:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ಡಿಸ್‌ಪ್ಲೇ ಸೈಟ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಮಿಡ್‌ವೇರ್‌ನೊಂದಿಗೆ Web Rsbuild ಕಾನ್ಫಿಗರೇಷನ್ ಅನ್ನು ರಚಿಸಿ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE ರಿಲೋಡ್ ಚಾನೆಲ್‌ನೊಂದಿಗೆ Lynx Rsbuild ಕಾನ್ಫಿಗರೇಷನ್ ಅನ್ನು ರಚಿಸಿ
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ಕಂಪೋನೆಂಟ್ ಶೈಲಿ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ (_.styl ಒಳಗೆ ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ @import ಅನ್ನು ನಿಷೇಧಿಸಿ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ಇಂಟರ್‌ಫೇಸ್

### rsbuildConf

`await rsbuildConf(opts)` ಸಂಪೂರ್ಣ Rsbuild ಕಾನ್ಫಿಗರೇಷನ್ ಆಬ್ಜೆಕ್ಟ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ:

- ಸಾಮಾನ್ಯ ಆಯ್ಕೆಗಳು: `cwd`, `target` (`'web'` ಅಥವಾ `'lynx'`), `entry`, `out_dir` (ಡೀಫಾಲ್ಟ್ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web ವಿಶೇಷ ಆಯ್ಕೆಗಳು: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` ಆಯ್ಕೆಮಾಡಿದಾಗ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ಅನ್ನು ಲೋಡ್ ಮಾಡಿ, `@webc.site/web`, `clip.js` ಮತ್ತು `scroll.js` ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ನ ಅನುಗುಣವಾದ ಅನುಷ್ಠಾನಗಳಿಗೆ ರೀಡೈರೆಕ್ಟ್ ಮಾಡಿ ಮತ್ತು `all-in-one` ಪ್ಯಾಕೇಜ್ ವಿಭಜನಾ ತಂತ್ರವನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ಮತ್ತು ಸ್ಥಾಯಿ ಇವೆಂಟ್ ಸ್ಟ್ರೀಮ್ ಪಾತ್ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ಅನ್ನು ಡೀಫಾಲ್ಟ್ ಎಂಟ್ರಿ ಪಾಯಿಂಟ್‌ನಿಂದ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲಾಗುತ್ತದೆ:

- `.styl` ಪರಿವರ್ತನೆಗೆ ಮುಂಚೆ `stylCheck` ಅನ್ನು ನಿರ್ವಹಿಸಿ
- `$i18n` ಒಳಗೊಂಡಿರುವ `.js` ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ಪರಿವರ್ತಿಸುವಾಗ, ಮೇಲ್ಮುಖವಾಗಿ ಕಂಪೋನೆಂಟ್ `i18n/<from_lang>/_.nt` ಅನ್ನು ಪತ್ತೆಹಚ್ಚಿ `i18nTransform` ಅನ್ನು ಕರೆಯಿರಿ
- ಡೆವಲಪ್‌ಮೆಂಟ್ ಸರ್ವರ್‌ನಲ್ಲಿ `/_i18n/<comp_key>/<lang>.js` ಅನ್ನು ಅಗತ್ಯಾನುಸಾರ ಕಂಪೈಲ್ ಮಾಡುವ ಇಂಟರ್‌ಫೇಸ್ ಮತ್ತು `.nt` ಫೈಲ್‌ಗಳನ್ನು ಮೇಲ್ವಿಚಾರಿಸುವ SSE ಪುಷ್ ಅನ್ನು ನಿರ್ಮಿಸಲಾಗಿದೆ

### stylCheck ಮತ್ತು stylCompile

`@webc.site/rsbuild/stylCheck.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `stylCheck(code, file_path)`: `/_.styl` ನಲ್ಲಿ ಮುಗಿಯುವ ಎಲ್ಲ ಫೈಲ್‌ಗಳಲ್ಲಿ `@import` ನಿಯಮಗಳು ಇವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ; ಕ್ರಾಸ್-ಕಂಪೋನೆಂಟ್ ಉಲ್ಲೇಖಗಳು ಪತ್ತೆಯಾದಾಗ ರಚನಾತ್ಮಕ ದೋಷವನ್ನು ಎಸೆಯಿರಿ ಮತ್ತು `_.js` ಒಳಗೆ ಇಂಪೋರ್ಟ್ ಮಾಡುವಂತೆ ಸೂಚಿಸಿ
- `stylCompile(code, file_path, compress = false)`: ಮೊದಲು `stylCheck` ಅನ್ನು ನಿರ್ವಹಿಸಿ, ನಂತರ [Stylus](https://stylus-lang.com/) ಬಳಸಿ ಶುದ್ಧ CSS ಸ್ಟ್ರಿಂಗ್ ಆಗಿ ಕಂಪೈಲ್ ಮಾಡಿ

### pluginLynxReload ಮತ್ತು lanIpFind

`@webc.site/rsbuild/lynxReload.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE ಎಂಡ್‌ಪಾಯಿಂಟ್ ಅನ್ನು ನೋಂದಾಯಿಸಿ; Lynx ಇನ್‌ಕ್ರಿಮೆಂಟಲ್ ಕಂಪೈಲೇಷನ್ ಯಶಸ್ವಿಯಾದ ಪ್ರತಿ ಬಾರಿ ಹೋಸ್ಟ್ ಕ್ಲೈಂಟ್‌ಗೆ `data: reload` ಅನ್ನು ಪುಷ್ ಮಾಡಿ
- `lanIpFind()`: ಸ್ಥಳೀಯ ಯಂತ್ರದ ಮೊದಲ ನಾನ್-ಲೂಪ್‌ಬ್ಯಾಕ್ IPv4 ಲ್ಯಾನ್ ವಿಳಾಸವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; ಮೊಬೈಲ್ ಸಾಧನಗಳಿಂದ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಅಥವಾ ಡೀಬಗ್ ವಿಳಾಸವನ್ನು ನೇರವಾಗಿ ನಮೂದಿಸಲು ಬಳಸಬಹುದು

### ಡಿಸ್‌ಪ್ಲೇ ಸೈಟ್ ಉಪಕರಣಗಳು ಮತ್ತು ಪ್ಲಗಿನ್‌ಗಳು

`@webc.site/rsbuild/site.js` ನಿಂದ ಇಂಪೋರ್ಟ್ ಮಾಡಿ:

- `pluginSite({ cwd, ui_dir, from_lang })`: ಡಿಸ್‌ಪ್ಲೇ ಸೈಟ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಮೋಡ್‌ನಲ್ಲಿ `/ls/<lang>.json` ಮತ್ತು `/doc/<Comp>/<lang>.md` ಅನ್ನು ಇಂಟರ್‌ಸೆಪ್ಟ್ ಮಾಡಿ, ಕಂಪೋನೆಂಟ್ ಪಟ್ಟಿ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಡೈನಾಮಿಕ್ ಆಗಿ ಹಿಂತಿರುಗಿಸಿ
- ಸಹಾಯಕ ಎಕ್ಸ್‌ಪೋರ್ಟ್‌ಗಳು: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

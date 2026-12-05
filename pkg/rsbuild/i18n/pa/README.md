# @webc.site/rsbuild

ਵੈੱਬ ਅਤੇ [Lynx](https://lynxjs.org/) ਦੋ-ਪਲੇਟਫਾਰਮ ਬਿਲਡ ਲਈ ਇੱਕੀਕ੍ਰਿਤ [Rsbuild](https://rsbuild.dev/) ਪਲਗਿਨ ਸਮੂਹ ਅਤੇ ਡਿਵਲਪਮੈਂਟ ਸਰਵਰ ਮੀਡੀਏਟੀਅਰ।

Stylus ਕੰਪਾਇਲਿੰਗ ਅਤੇ ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ ਸਟਾਈਲ ਪਾਬੰਦੀਆਂ ਦੀ ਜਾਂਚ ਲੱਗਾਉਣ, ਰਿਅਲ-ਟਾਈਮ `$i18n` ਮੈਕਰੋ ਰਿਵ੍ਰਾਈਟਿੰਗ, ਡਿਵਲਪਮੈਂਟ ਸਮੇਂ ਭਾਸ਼ਾ ਪੈਕ ਅਨੁਰੋਦ ਇੰਟਰਫੇਸ ਅਤੇ ਫਾਈਲ ਬਦਲਾਅ ਹੋਟ ਰੀਫ੍ਰੈਸ਼, ਨਾਲ ਹੀ ਕੰਪੋਨੈਂਟ ਦਰਸ਼ਨ ਸਾਈਟ ਰਿਸੋਰਸ ਇੰਡੈਕਸ ਇੰਟਰਫੇਸ ਪ੍ਰਦਾਨ ਕਰਨ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ।

## ਵਰਤੋਂ

ਜੋਖੀਮ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ਤੋਂ ਹੈ:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ਦਰਸ਼ਨ ਸਾਈਟ ਡਿਵਲਪਮੈਂਟ ਮੀਡੀਏਟੀਅਰ ਵਾਲੀ Web Rsbuild ਕਨਫਿਗੁਰੇਸ਼ਨ ਜਨ੍ਰੇਟ ਕਰੋ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE ਰੀਲੋਡ ਚੈਨਲ ਵਾਲੀ Lynx Rsbuild ਕਨਫਿਗੁਰੇਸ਼ਨ ਜਨ੍ਰੇਟ ਕਰੋ
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ਕੰਪੋਨੈਂਟ ਸਟਾਈਲ ਨਿਯਮਾਂ ਦੀ ਜਾਂਚ ਕਰੋ (_.styl ਵਿੱਚ ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ @import ਦੀ ਪਾਬੰਦੀ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ਇੰਟਰਫੇਸ

### rsbuildConf

`await rsbuildConf(opts)` ਪੂਰਾ Rsbuild ਕਨਫਿਗੁਰੇਸ਼ਨ ਆਬਜ਼ੈਕਟ ਜਨ੍ਰੇਟ ਕਰਦਾ ਹੈ:

- ਸਾਧਾਰਨ ਵਿਕਲਪ: `cwd`, `target` (`'web'` ਜਾਂ `'lynx'`), `entry`, `out_dir` (ਮੂਲਰੂਪ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ਪਾਵਰਤਾ ਵਿਕਲਪ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` ਚੁਣੇ ਜਾਣ 'ਤੇ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ਲੋਡ ਹੁੰਦਾ ਹੈ, `@webc.site/web`, `clip.js` ਅਤੇ `scroll.js` ਨੂੰ ਆਪੋ-ਆਪ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ਦੀਆਂ ਅਦਾਇਗੀਆਂ ਵੱਲ ਰੀਡਾਇਰੈਕਟ ਕਰਦਾ ਹੈ ਅਤੇ `all-in-one` ਟੁੱਕੜਾ-ਕਰਨ ਦੀ ਰਣਨੀਤੀ ਸੈੱਟ ਕਰਦਾ ਹੈ

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ਅਤੇ ਸਥਿਰ ਈਵੰਟ-ਫਲੋ ਪਾਥ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ਡਿਫੌਲਟ ਐਂਟ੍ਰੀ ਤੋਂ ਐਕਸਪੋਰਟ ਹੁੰਦੇ ਹਨ:

- `.styl` ਤਬਦੀਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ `stylCheck` ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ
- `$i18n` ਵਾਲੇ `.js` ਮਾਡਿਊਲ ਤਬਦੀਲ ਕਰਦੇ ਸਮੇਂ, ਉੱਪਰ ਕੰਪੋਨੈਂਟ `i18n/<from_lang>/_.nt` ਲੱਭਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ `i18nTransform` ਕਿੱਤਿਆ ਜਾਂਦਾ ਹੈ
- ਡਿਵਲਪਮੈਂਟ ਸਰਵਰ ਵਿੱਚ ਅੰਦਰਲਾ `/_i18n/<comp_key>/<lang>.js` ਡਿਮੈਂਡ-ਅਨੁਸਾਰ ਕੰਪਾਇਲਿੰਗ ਇੰਟਰਫੇਸ ਅਤੇ `.nt` ਫਾਈਲ-ਵਾਚਰ SSE ਪੁਸ਼ ਸ਼ਾਮਲ ਹੈ

### stylCheck ਅਤੇ stylCompile

`@webc.site/rsbuild/stylCheck.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `stylCheck(code, file_path)`: ਸਾਰੀਆਂ ਫਾਈਲਾਂ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਜੋ `/_.styl` ਨਾਲ ਖ਼ਤਮ ਹੁੰਦੀਆਂ ਹਨ, ਕਿ ਕੀ ਉਨ੍ਹਾਂ ਵਿੱਚ `@import` ਨਿਯਮ ਮੌਜੂਦ ਹੈ; ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ ਰਿਫਰੈਂਸ ਮਿਲਣ 'ਤੇ ਢਾਂਚਾਗਤ ਗਲਤੀ ਪਾਈ ਜਾਂਦੀ ਹੈ ਅਤੇ `_.js` ਵਿੱਚ ਇੰਪੋਰਟ ਕਰਨ ਦੀ ਸੰਕੇਤ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ
- `stylCompile(code, file_path, compress = false)`: ਪਹਿਲਾਂ `stylCheck` ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ, ਫਿਰ [Stylus](https://stylus-lang.com/) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪਰਿਸ਼ੁੱਧ CSS ਸਤਰ ਵਿੱਚ ਕੰਪਾਇਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ

### pluginLynxReload ਅਤੇ lanIpFind

`@webc.site/rsbuild/lynxReload.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE ਐਂਡਪੁਆਇੰਟ ਪਹਿਚਾਣਦਾ ਹੈ, ਹਰ Lynx ਵਾਧਾਵੀ ਗਲਤੀ-ਰਾਹਤ ਕੰਪਾਇਲਿੰਗ ਤੋਂ ਬਾਅਦ ਹੋਸਟ ਕਲਾਈਂਟ ਨੂੰ `data: reload` ਪੁਸ਼ ਕਰਦਾ ਹੈ
- `lanIpFind()`: ਮਸ਼ੀਨ ਦਾ ਪਹਿਲਾ ਗੈਰ-ਲੂਪਬੈਕ IPv4 LAN ਪਤਾ ਵਾਪਸ ਕਰਦਾ ਹੈ, ਤਾਂ ਜੋ ਮੋਬਾਈਲ ਡਿਵਾਈਸ QR ਕੋਡ ਸਕੈਨ ਕਰ ਸਕੇ ਜਾਂ ਡਿਬੱਗਿੰਗ ਪਤਾ ਭਰ ਸਕੇ

### ਦਰਸ਼ਨ ਸਾਈਟ ਟੂਲਾਂ ਅਤੇ ਪਲਗਿਨ

`@webc.site/rsbuild/site.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `pluginSite({ cwd, ui_dir, from_lang })`: ਦਰਸ਼ਨ ਸਾਈਟ ਡਿਵਲਪਮੈਂਟ ਮੋਡ ਵਿੱਚ `/ls/<lang>.json` ਅਤੇ `/doc/<Comp>/<lang>.md` ਨੂੰ ਰੋਕ ਕੇ ਕੰਪੋਨੈਂਟ ਸੂਚੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਸਹਾਇਕ ਐਕਸਪੋਰਟ: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

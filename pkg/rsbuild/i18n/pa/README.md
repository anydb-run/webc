# @webc.site/rsbuild

webc ਲਈ [Rsbuild](https://rsbuild.dev/) ਕੰਪਾਈਲੇਸ਼ਨ ਪਲੱਗਇਨ, ਸਟਾਈਲ ਚੈੱਕਰ ਅਤੇ ਕਮਨ ਬੂਟਸਟਰੈਪ ਜਨਰੇਟਰ।

Sylus ਕੰਪਾਈਲੇਸ਼ਨ ਅਤੇ ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ ਸਟਾਈਲ ਪਾਬੰਦੀਆਂ ਦੀ ਜਾਂਚ ਨੂੰ ਮਾਊਂਟ ਕਰਨਾ, ਕੰਪੋਨੈਂਟ/ਡੈਮੋ ਸੀਮਾਵਾਂ ਅਨੁਸਾਰ `$i18n` ਮੈਕਰੋ ਨੂੰ ਦੁਬਾਰਾ ਲਿਖਣਾ, ਡਿਵੈਲਪਮੈਂਟ ਦੌਰਾਨ ਚਾਹੀਦੇ ਭਾਸ਼ਾ-ਪੈਕ ਪ੍ਰਦਾਨ ਕਰਨਾ ਅਤੇ SSE ਹੌਟ-ਰਿਫ੍ਰੈਸ਼ ਇੰਟਰਫੇਸ ਦੇਣਾ, ਨਾਲ ਹੀ ਰਨਟਾਈਮ ਪਾਥ ਮੈਪਿੰਗ ਅਤੇ ਬੂਟਸਟਰੈਪ ਕੋਡ ਜਨਰੇਟ ਕਰਨਾ।

## ਵਰਤੋਂ

ਜੋਖੀਮ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ਤੋਂ ਹੈ:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ਅਤੇ $i18n ਕੰਪਾਈਲੇਸ਼ਨ ਪਲੱਗਇਨਾਂ ਵਾਲਾ ਕੌਨਫਿਗ ਜਨਰੇਟ ਕਰੋ
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ਕੰਪੋਨੈਂਟ ਸਟਾਈਲ ਨਿਯਮਾਂ ਦੀ ਜਾਂਚ ਕਰੋ (_.styl ਵਿੱਚ ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ @import ਦੀ ਪਾਬੰਦੀ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ਇੰਟਰਫੇਸ

### rsbuildConf

`rsbuildConf(opts)` ਇੱਕ ਪੂਰਾ Rsbuild ਕੰਫਿਗੁਰੇਸ਼ਨ ਆਬਜੈਕਟ ਬਣਾਉਂਦਾ ਹੈ:

- ਆਮ ਵਿਕਲਪ: `cwd`, `entry`, `out_dir` (ਡਿਫਾਲਟ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ਆਉਟਪੁੱਟ ਅਤੇ ਪੇਜ ਵਿਕਲਪ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, ਇਵੈਂਟ-ਸਟ੍ਰੀਮ ਪਾਥ `I18N_WATCH_PATH` (`'/_i18n_watch'`), ਅਤੇ ਸਹਾਇਕ ਫੰਕਸ਼ਨ `compDirFind`, `devLangLoad` ਡਿਫਾਲਟ ਐਂਟਰੀ ਤੋਂ ਐਕਸਪੋਰਟ ਹੁੰਦੇ ਹਨ:

- `.styl` ਤਬਦੀਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ `stylCheck` ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ
- ਜਦੋਂ `$i18n` ਵਾਲੇ `.js` ਮੋਡੀਊਲ ਨੂੰ ਕਨਵਰਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਉੱਪਰ ਵੱਲ ਸਭ ਤੋਂ ਨੇੜਲਾ `i18n/<from_lang>/_.nt` ਲੱਭਿਆ ਜਾਂਦਾ ਹੈ (`demo/` ਡਾਇਰੈਕਟਰੀ ਦੀ ਸੀਮਾ 'ਤੇ ਆਪਣੇ ਆਪ ਰੋਕਿਆ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਡੈਮੋ ਫਾਈਲਾਂ ਕੰਪੋਨੈਂਟ ਦੀਆਂ ਮੂਲ ਟਰਮਾਂ ਦੀ ਗ਼ਲਤ ਵਰਤੋਂ ਨਾ ਕਰਨ)
- ਪ੍ਰੋਡਕਸ਼ਨ ਮੋਡ ਵਿੱਚ ਮੁੱਖ ਪੈਕੇਜ ਦੀਆਂ ਟਰਮਾਂ `manifest` ਰਾਹੀਂ `i18nReg` ਵਿੱਚ ਕੰਪਾਈਲ ਹੁੰਦੀਆਂ ਹਨ, ਜਦਕਿ ਡੈਮੋ ਪੈਕੇਜ ਦੀਆਂ ਟਰਮਾਂ `demo_manifest` ਰਾਹੀਂ `i18nComp` ਵਿੱਚ ਕੰਪਾਈਲ ਹੁੰਦੀਆਂ ਹਨ; ਡਿਵੈਲਪਮੈਂਟ ਸਰਵਰ ਵਿੱਚ `/_i18n/<comp_key>/<lang>.js` ਚਾਹੀਦਾ-ਕੰਪਾਈਲੇਸ਼ਨ ਇੰਟਰਫੇਸ ਅਤੇ `.nt` ਫਾਈਲਾਂ ਦੀ ਜਾਣਕਾਰੀ ਲਈ SSE ਪੁਸ਼ ਬਿਲਟ-ਇਨ ਹੁੰਦਾ ਹੈ

### boot ਅਤੇ runtimeMapBuild

`@webc.site/rsbuild/boot.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `runtimeMapBuild()`：`@webc.site/i18n` ਅਤੇ ਅੰਦਰੂਨੀ CSS ਇੰਜੈਕਟਰ ਦੇ ਅਸਲ ਪਾਥ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਕੇ, ਸਮਕਾਲੀ ਤੌਰ 'ਤੇ Rsbuild `alias` ਅਤੇ `dl` ਬਿਲਡ ਲਈ `dl_map` ਵਾਪਸ ਕਰਦਾ ਹੈ
- `i18nBootCode(opts)`: ਸਾਂਝਾ `langConf` ਅਤੇ `/_i18n_watch` ਡਿਵੈਲਪਮੈਂਟ ਲਿਸਨਿੰਗ ਬੂਟਸਟਰੈਪ ਕੋਡ ਜਨਰੇਟ ਕਰਦਾ ਹੈ

### stylCheck ਅਤੇ stylCompile

`@webc.site/rsbuild/stylCheck.js` ਤੋਂ ਇੰਪੋਰਟ ਕਰੋ:

- `stylCheck(code, file_path)`: ਸਾਰੀਆਂ ਫਾਈਲਾਂ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਜੋ `/_.styl` ਨਾਲ ਖ਼ਤਮ ਹੁੰਦੀਆਂ ਹਨ, ਕਿ ਕੀ ਉਨ੍ਹਾਂ ਵਿੱਚ `@import` ਨਿਯਮ ਮੌਜੂਦ ਹੈ; ਕ੍ਰਾਸ-ਕੰਪੋਨੈਂਟ ਰਿਫਰੈਂਸ ਮਿਲਣ 'ਤੇ ਢਾਂਚਾਗਤ ਗਲਤੀ ਪਾਈ ਜਾਂਦੀ ਹੈ ਅਤੇ `_.js` ਵਿੱਚ ਇੰਪੋਰਟ ਕਰਨ ਦੀ ਸੰਕੇਤ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ
- `stylCompile(code, file_path, compress = false)`: ਪਹਿਲਾਂ `stylCheck` ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ, ਫਿਰ [Stylus](https://stylus-lang.com/) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪਰਿਸ਼ੁੱਧ CSS ਸਤਰ ਵਿੱਚ ਕੰਪਾਇਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ

# @webc.site/rsbuild

Web ଓ [Lynx](https://lynxjs.org/)—ଉଭୟ ପ୍ଲାଟଫର୍ମ ପାଇଁ ନିର୍ମାଣ କରାଯାଉଥିବା [Rsbuild](https://rsbuild.dev/) ପ୍ଲଗିନ୍ ସେଟ୍ ଏବଂ ଡେଭେଲପମେଣ୍ଟ ସର୍ଭର୍ ମିଡୱେୟାର୍‌କୁ ଏକୀକୃତ କରେ।

Stylus କମ୍ପାଇଲେସନ୍ ଓ କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ ଷ୍ଟାଇଲ୍ ସୀମାବଦ୍ଧତା ଯାଞ୍ଚ ମାଉଣ୍ଟ କରିବା, `$i18n` ମ୍ୟାକ୍ରୋକୁ ରିଅଲ୍-ଟାଇମ୍‌ରେ ପୁନର୍ଲେଖନ କରିବା, ଡେଭେଲପମେଣ୍ଟ ସମୟରେ ଭାଷା-ପ୍ୟାକ୍ ଅନୁରୋଧ ଇଣ୍ଟରଫେସ୍ ଓ ଫାଇଲ୍ ପରିବର୍ତ୍ତନ ହଟ୍-ରିଫ୍ଲେଶ୍ ପ୍ରଦାନ କରିବା, ଏବଂ କମ୍ପୋନେଣ୍ଟ ଡିସ୍ପ୍ଲେ ସାଇଟ୍‌ର ସମ୍ବଳ ସୂଚୀ ଇଣ୍ଟରଫେସ୍ ଯୋଗାଇବା ପାଇଁ ଦାୟୀ।

## ବ୍ୟବହାର

ଡେମୋଟି [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)ରୁ ନିଆଯାଇଛି:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ଡିସ୍ପ୍ଲେ ସାଇଟ୍ ଡେଭେଲପମେଣ୍ଟ ମିଡୱେୟାର୍ ସହିତ Web Rsbuild କନଫିଗରେସନ୍ ସୃଷ୍ଟି କରନ୍ତୁ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE ରିଲୋଡ୍ ଚ୍ୟାନେଲ୍ ସହିତ Lynx Rsbuild କନଫିଗରେସନ୍ ସୃଷ୍ଟି କରନ୍ତୁ
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// କମ୍ପୋନେଣ୍ଟ ଷ୍ଟାଇଲ୍ ନିୟମ ଯାଞ୍ଚ କରନ୍ତୁ (_.styl ଭିତରେ କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ @import ନିଷେଧ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ଇଣ୍ଟରଫେସ୍

### rsbuildConf

`await rsbuildConf(opts)` ଏକ ସମ୍ପୂର୍ଣ୍ଣ Rsbuild କନଫିଗରେସନ୍ ଅବଜେକ୍ଟ ସୃଷ୍ଟି କରେ:

- ସାଧାରଣ ବିକଳ୍ପ: `cwd`, `target` (`'web'` କିମ୍ବା `'lynx'`), `entry`, `out_dir` (ଡିଫଲ୍ଟ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ନିର୍ଦ୍ଦିଷ୍ଟ ବିକଳ୍ପ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` ଚୟନ କରାଗଲେ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ଲୋଡ୍ କରାଯାଏ; `@webc.site/web`, `clip.js` ଏବଂ `scroll.js`କୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)ର ସମ୍ପୃକ୍ତ କାର୍ଯ୍ୟାନ୍ୱୟନକୁ ରିଡାଇରେକ୍ଟ କରାଯାଏ ଏବଂ `all-in-one` ପ୍ୟାକେଜ୍-ବିଭାଜନ ନୀତି କନଫିଗର୍ କରାଯାଏ

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ଏବଂ ସ୍ଥାୟୀ ଇଭେଣ୍ଟ-ଷ୍ଟ୍ରିମ୍ ପାଥ୍ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରିରୁ ଏକ୍ସପୋର୍ଟ ହୁଏ:

- `.styl` ରୂପାନ୍ତରଣ ପୂର୍ବରୁ `stylCheck` କାର୍ଯ୍ୟାନ୍ୱୟନ କରାଯାଏ
- `$i18n` ଥିବା `.js` ମଡ୍ୟୁଲ୍ ରୂପାନ୍ତରଣ କରିବାବେଳେ, ଉପର ଦିଗକୁ ଖୋଜି କମ୍ପୋନେଣ୍ଟର `i18n/<from_lang>/_.nt` ଚିହ୍ନଟ କରାଯାଏ ଏବଂ `i18nTransform` କରାଯାଏ
- ଡେଭେଲପମେଣ୍ଟ ସର୍ଭର୍‌ରେ `/_i18n/<comp_key>/<lang>.js` ଅନ୍-ଡିମାଣ୍ଡ କମ୍ପାଇଲେସନ୍ ଇଣ୍ଟରଫେସ୍ ଏବଂ `.nt` ଫାଇଲ୍ ଲିସେନିଂ SSE ପୁଶ୍ ସ୍ଥାୟୀ ଭାବେ ଅନ୍ତର୍ନିହିତ ରହେ

### stylCheck ଏବଂ stylCompile

`@webc.site/rsbuild/stylCheck.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `stylCheck(code, file_path)`: `/_.styl`ରେ ଶେଷ ହେଉଥିବା ସମସ୍ତ ଫାଇଲ୍‌ରେ `@import` ନିୟମ ଅଛି କି ନାହିଁ ଯାଞ୍ଚ କରେ; କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ ରେଫରେନ୍ସ ମିଳିଲେ ଏକ ଗଠିତ ତ୍ରୁଟି ଉତ୍ପନ୍ନ କରି `_.js`ରେ ଇମ୍ପୋର୍ଟ କରିବାକୁ ସୂଚନା ଦେଇଥାଏ
- `stylCompile(code, file_path, compress = false)`: ପ୍ରଥମେ `stylCheck` କାର୍ଯ୍ୟାନ୍ୱୟନ କରେ, ତା’ପରେ [Stylus](https://stylus-lang.com/) ବ୍ୟବହାର କରି ଏହାକୁ ଶୁଦ୍ଧ CSS ଷ୍ଟ୍ରିଙ୍ଗ୍‌ରେ କମ୍ପାଇଲ୍ କରେ

### pluginLynxReload ଏବଂ lanIpFind

`@webc.site/rsbuild/lynxReload.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE ଏଣ୍ଡପଏଣ୍ଟ ରେଜିଷ୍ଟର କରେ; Lynxର ପ୍ରତ୍ୟେକ ଇନ୍କ୍ରିମେଣ୍ଟାଲ୍ କମ୍ପାଇଲେସନ୍ ସଫଳ ହେବା ପରେ ହୋଷ୍ଟ କ୍ଲାଏଣ୍ଟକୁ `data: reload` ପୁଶ୍ କରେ
- `lanIpFind()`: ସ୍ଥାନୀୟ ଯନ୍ତ୍ରର ପ୍ରଥମ ନନ୍-ଲୁପ୍‌ବ୍ୟାକ୍ IPv4 ଲୋକାଲ୍-ଏରିଆ ନେଟୱର୍କ ଠିକଣା ଫେରାଏ, ଯାହାକୁ ମୋବାଇଲ୍ ଡିଭାଇସ୍‌ରେ QR କୋଡ୍ ସ୍କାନ୍ କିମ୍ବା ଡିବଗ୍ ଠିକଣା ଇନ୍‌ପୁଟ୍ କରିବା ପାଇଁ ବ୍ୟବହାର କରାଯାଇପାରେ

### ଡିସ୍ପ୍ଲେ ସାଇଟ୍ ଉପକରଣ ଓ ପ୍ଲଗିନ୍

`@webc.site/rsbuild/site.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `pluginSite({ cwd, ui_dir, from_lang })`: ଡିସ୍ପ୍ଲେ ସାଇଟ୍ ଡେଭେଲପମେଣ୍ଟ ମୋଡ୍‌ରେ `/ls/<lang>.json` ଏବଂ `/doc/<Comp>/<lang>.md`କୁ ଅଟକାଇ, କମ୍ପୋନେଣ୍ଟ ସୂଚୀ ଓ ଦସ୍ତାବେଜ୍ ଡାଇନାମିକ୍ ଭାବେ ଫେରାଏ
- ସହାୟକ ଏକ୍ସପୋର୍ଟ: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`

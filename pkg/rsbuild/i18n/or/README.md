# @webc.site/rsbuild

webc ପାଇଁ [Rsbuild](https://rsbuild.dev/) କମ୍ପାଇଲ୍ ପ୍ଲଗିନ୍, ଷ୍ଟାଇଲ୍ ଯାଞ୍ଚକାରୀ ଏବଂ ସାଧାରଣ ଗାଇଡ୍ ଜେନେରେଟର୍।

Stylus କମ୍ପାଇଲେସନ୍ ଓ କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ ଷ୍ଟାଇଲ୍ ସୀମାବଦ୍ଧତା ଯାଞ୍ଚ ମାଉଣ୍ଟ କରିବା, କମ୍ପୋନେଣ୍ଟ/ଡେମୋ ସୀମା ଅନୁସାରେ `$i18n` ମ୍ୟାକ୍ରୋକୁ ପୁନର୍ଲିଖନ କରିବା, ଡେଭେଲପମେଣ୍ଟ ସମୟରେ ଆବଶ୍ୟକତା ଅନୁସାରେ ଭାଷା ପ୍ୟାକ୍ ଏବଂ SSE ହଟ୍-ରିଫ୍ରେଶ୍ ଇଣ୍ଟରଫେସ୍ ଯୋଗାଇବା ସହିତ ରନ୍‌ଟାଇମ୍ ପାଥ୍ ମ୍ୟାପିଂ ଏବଂ ଗାଇଡ୍ କୋଡ୍ ଜେନେରେଟ୍ କରିବା।

## ବ୍ୟବହାର

ଡେମୋଟି [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)ରୁ ନିଆଯାଇଛି:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ଏବଂ $i18n କମ୍ପାଇଲ୍ ପ୍ଲଗିନ୍ ସହିତ କନଫିଗରେସନ୍ ଜେନେରେଟ୍ କରନ୍ତୁ
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// କମ୍ପୋନେଣ୍ଟ ଷ୍ଟାଇଲ୍ ନିୟମ ଯାଞ୍ଚ କରନ୍ତୁ (_.styl ଭିତରେ କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ @import ନିଷେଧ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ଇଣ୍ଟରଫେସ୍

### rsbuildConf

`rsbuildConf(opts)` ଏକ ସମ୍ପୂର୍ଣ୍ଣ Rsbuild କନଫିଗୁରେସନ୍ ଅବ୍ଜେକ୍ଟ ଗଠନ କରେ:

- ସାଧାରଣ ବିକଳ୍ପ: `cwd`, `entry`, `out_dir` (ଡିଫଲ୍ଟ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ଆଉଟପୁଟ୍ ଏବଂ ପେଜ୍ ବିକଳ୍ପ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ଏବଂ ଇଭେଣ୍ଟ-ଫ୍ଲୋ ପାଥ୍ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ସହିତ ସହାୟକ ଫଙ୍କସନ୍ `compDirFind`, `devLangLoad` ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରିରୁ ଏକ୍ସପୋର୍ଟ ହୁଏ:

- `.styl` ରୂପାନ୍ତରଣ ପୂର୍ବରୁ `stylCheck` କାର୍ଯ୍ୟାନ୍ୱୟନ କରାଯାଏ
- `$i18n` ଥିବା `.js` ମଡ୍ୟୁଲ୍‌ଗୁଡ଼ିକୁ ରୂପାନ୍ତର କରିବାବେଳେ, ଉପର ଦିଗକୁ ଯାଇ ସବୁଠାରୁ ନିକଟସ୍ଥ `i18n/<from_lang>/_.nt` ଖୋଜାଯାଏ (ଏବଂ `demo/` ଡିରେକ୍ଟୋରି ସୀମାରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଅଟକାଇଦିଆଯାଏ, ଡେମୋ ଫାଇଲ୍‌ଗୁଡ଼ିକୁ କମ୍ପୋନେଣ୍ଟର ମୂଳ ଶବ୍ଦାବଳୀରୁ ଅନଧିକୃତ ଭାବେ ବ୍ୟବହାର କରିବା ରୋକିବା ପାଇଁ)
- ପ୍ରଡକ୍ସନ୍ ମୋଡ୍‌ରେ ମୁଖ୍ୟ ପ୍ୟାକ୍‌ର ଶବ୍ଦାବଳୀ `manifest` ମାଧ୍ୟମରେ `i18nReg` ଭାବେ କମ୍ପାଇଲ୍ ହୁଏ, ଡେମୋ ପ୍ୟାକ୍‌ର ଶବ୍ଦାବଳୀ `demo_manifest` ମାଧ୍ୟମରେ `i18nComp` ଭାବେ କମ୍ପାଇଲ୍ ହୁଏ; ଡେଭ ସର୍ଭର୍‌ରେ `/_i18n/<comp_key>/<lang>.js` ଆବଶ୍ୟକତା ଅନୁସାରେ କମ୍ପାଇଲେସନ୍ ଇଣ୍ଟରଫେସ୍ ଏବଂ `.nt` ଫାଇଲ୍ ଲିସେନିଂ SSE ପୁଶ୍ ସମାବେଶିତ ଥାଏ

### boot ଏବଂ runtimeMapBuild

`@webc.site/rsbuild/boot.js` ରୁ ଇମ୍ପୋର୍ଟ କରାଯାଏ:

- `runtimeMapBuild()`：`@webc.site/i18n` ଏବଂ ଅନ୍ତର୍ନିହିତ CSS ଇଞ୍ଜେକ୍ଟରର ପ୍ରକୃତ ପାଥ୍‌କୁ ବିଶ୍ଳେଷଣ କରି, Rsbuildର `alias` ଏବଂ `dl` ବିଲ୍ଡ ପାଇଁ ଆବଶ୍ୟକ `dl_map`କୁ ଏକାସାଙ୍ଗରେ ଫେରାଏ
- `i18nBootCode(opts)`: ସେୟାର୍ଡ `langConf` ଏବଂ `/_i18n_watch` ଡେଭେଲପମେଣ୍ଟ ଲିସେନିଂ ଗାଇଡ୍ କୋଡ୍ ଜେନେରେଟ୍ କରେ

### stylCheck ଏବଂ stylCompile

`@webc.site/rsbuild/stylCheck.js`ରୁ ଇମ୍ପୋର୍ଟ କରନ୍ତୁ:

- `stylCheck(code, file_path)`: `/_.styl`ରେ ଶେଷ ହେଉଥିବା ସମସ୍ତ ଫାଇଲ୍‌ରେ `@import` ନିୟମ ଅଛି କି ନାହିଁ ଯାଞ୍ଚ କରେ; କ୍ରସ୍-କମ୍ପୋନେଣ୍ଟ ରେଫରେନ୍ସ ମିଳିଲେ ଏକ ଗଠିତ ତ୍ରୁଟି ଉତ୍ପନ୍ନ କରି `_.js`ରେ ଇମ୍ପୋର୍ଟ କରିବାକୁ ସୂଚନା ଦେଇଥାଏ
- `stylCompile(code, file_path, compress = false)`: ପ୍ରଥମେ `stylCheck` କାର୍ଯ୍ୟାନ୍ୱୟନ କରେ, ତା’ପରେ [Stylus](https://stylus-lang.com/) ବ୍ୟବହାର କରି ଏହାକୁ ଶୁଦ୍ଧ CSS ଷ୍ଟ୍ରିଙ୍ଗ୍‌ରେ କମ୍ପାଇଲ୍ କରେ

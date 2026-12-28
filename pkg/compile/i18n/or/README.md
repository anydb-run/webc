# @webc.site/compile

OXC ଦ୍ୱାରା JS parse, eslint-scope ଦ୍ୱାରା import binding ଚିହ୍ନଟ, ଏବଂ MagicString ଦ୍ୱାରା source code rewrite ଓ source map generation କରାଯାଏ।

ତିନୋଟି ମୂଳ କମ୍ପାଇଲେସନ୍ କାର୍ଯ୍ୟ ସମ୍ପୂର୍ଣ୍ଣ କରେ: କମ୍ପୋନେଣ୍ଟ ମଧ୍ୟରେ ଥିବା `$i18n` କଲ୍ ପୁନଃଲେଖନ, `.nt` ଅନୁବାଦ ପ୍ରବେଶକୁ ଯାଞ୍ଚ କରି ସଂକ୍ଷିପ୍ତ ଭାଷା ପ୍ୟାକ୍‌ରେ ପ୍ୟାକ୍ କରା, ଓ ସୋର୍ସ କୋଡ୍‌ର ତୁଳନାତ୍ମକ ଓ ତୃତୀୟ-ପକ୍ଷ ପ୍ୟାକ୍‌ ଡିପେଣ୍ଡେନସି ସ୍କାନ୍ କରା।

## ପ୍ରୟୋଗ

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) ରୁ ଡେମୋ:

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'ନମସ୍କାର,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## ଇଣ୍ଟରଫେସ

### i18nFile

`@webc.site/compile` ରୁ import ହୁଏ। compiler `$i18n/_.js` ରୁ relative import ହୋଇଥିବା `$i18n` ଚିହ୍ନଟ କରେ, import alias ସମର୍ଥନ କରେ। inner function ରେ same-name parameter କିମ୍ୱ local variable ଅପରିବର୍ତ୍ତିତ ରହେ। macro କୁ କେବଳ directly call କରାଯାଇପାରିବ, ଏକ arrow function ଗ୍ରହଣ କରେ। macro କୁ ଅନ୍ୟ variable ରେ assign କରିବା, multiple argument pass କରିବା କିମ୍ୱ destructured parameter ବ୍ୟବହାର କଲେ `ERR_MACRO_ARG` trigger ହୁଏ। parameter ନାମ source dictionary ରେ ରହିବା ଆବଶ୍ୟକ।

- `i18nFile(code, file_path, root, from_lang, options)` ର `code` module source code, `file_path` module absolute path, `root` component root directory, `from_lang` source language। `options` ରେ `mode`, `manifest` ଓ `demo_manifest` ରହିଥାଏ, `mode` `dev`, `prod` କିମ୍ୱ `comp` ହୋଇପାରେ, ପରେ ଦୁଇଟି `compileNt` ଦ୍ୱାରା ଗଠିତ manifest। import macro ନାହିଁବେ `undefined` return ହୁଏ, caller original text ରଖେ। macro match ହଲେ `{ code, map }` return ହୁଏ, standalone component mode `comp` ରେ source map ଗଠନ ନକରାଯାଏ, `map` `null` ହୁଏ।
- compiler current module ରୁ up-ward source dictionary ଖୋଜେ, `demo/` କିମ୍ୱ project root directory ପର୍ଯ୍ୟନ୍ତ। component entry ଓ subdirectory ର helper module ମଧ୍ୟ same rule follow କରନ୍ତି।
- dev mode `dev` ରେ source dictionary ଦ୍ୱାରା key name directly verify କରାଯାଏ, key name ଦ୍ୱାରା destructured, `$i18n/dev.js` ରୁ `i1nDev` automatically import ହୁଏ। hot update ରେ entry order change କରାଯାଇପାରିବ। `devLangCode` କେବଳ requested component ଓ language compile କରେ।
- production callback source dictionary ର numeric index ଦ୍ୱାରା destructured। ଯଦି `copy` ର index 0, `failed` 2, callback `(failed, copy) => …` compile ହୁଏ `({2:failed,0:copy}) => …` ଭାବେ।
- production mode `prod` ରେ `manifest` ଦ୍ୱାରା `i18nReg` ଗଠନ କରାଯାଏ, `demo_manifest` ଦ୍ୱାରା online demo ପାଇଁ `i18nDemo` ଗଠନ କରାଯାଏ। standalone component mode `comp` ରେ `i18nComp(import.meta.url, …)` ବ୍ୟବହାର କରି component ର ନିଜ language package identify କରେ।

`@webc.site/compile/intl/compile.js` ରୁ ଆମଦାନି କରାଯାଇଥିବା ଭାଷା ସଂକଳନ ସହାୟକ ଫଙ୍କସନ୍:

- `devLangCode(comp_dir, from_lang, lang)`: component ର source dictionary ଓ specified language entry ପଢ଼େ, dev mode ର language package module code return କରେ। target language missing ଥିଲେ source language fallback ବ୍ୟବହାର ହୁଏ।
- `compRead(dir, from_lang)`: component ର ସମସ୍ତ language ପଢ଼େ, `{ keys, lang_li, fb_li, lang_map }` return କରେ, source dictionary ନାହିଁଲେ `undefined` return ହୁଏ। `keys` key name ରୁ numeric index mapping, `lang_map` language ରୁ dictionary object mapping।

### ସ୍ୱାଧୀନ ଘଟକ ପ୍ରକାଶନ

`webc dl` ପ୍ରତ୍ୟେକ component ର ନିଜ dictionary directly ପଢ଼େ, `compAssets` reuse କରି language package ଗଠନ କରେ, recursive scan ଓ subdirectory entry mix-up ଟାଲେ।

`@webc.site/compile/pub.js` ରୁ `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` import ହୁଏ। `code` publish କରିବାକୁ ଥିବା module ର source code, `comp` component name, omit କଲେ shared block ଭାବେ handle ହୁଏ, `min_css` `cssLoad` call ରେ inline ହେଉଥିବା style text, `svg_hash_li` module header ରେ import କରିବାକୁ ପଡ଼ିବ shared SVG hash list। function rewrite ହୋଇଥିବା source code string return କରେ, download version ର relative path କୁ CDN path ରେ rewrite କରେ, CSS ଓ shared SVG inject କରେ, ଏବଂ import ହୋଇଥିବା `i18nComp` call କୁ `./i18n/<comp>/` ଆଡ଼କୁ point କରେ।

component ର global default config same directory ର `default.js` ରେ ରହେ। `webc dl` editable source code ରଖେ ଓ its dependency collect କରେ, `webc pub` entry କୁ `组件名.default.js` ଭାବେ publish କରେ, `./_.js` ଓ ଅନ୍ୟ component ର relative import କୁ synchronously rewrite କରେ।

### file ଓ type utility

`@webc.site/compile/fs.js` ରୁ ଆମ୍ପୋର୍ଟ:

- `posNorm(path_str)`: uniformly POSIX forward-slash path ରେ convert କରେ, empty string ହେଲେ `'.'` return ହୁଏ।
- `realDir(path_str)`: normalized, symlink resolve ପରେ real directory path ଦେ, path exist ନାହିଁଲେ resolved absolute path return ହୁଏ।
- `isDir(path_str)`: path exist କରେ କି ନାହିଁ ଏବଂ directory କି ନାହିଁ ତାହା ଯାଞ୍ଚ କରେ।
- `isPathIn(parent, child)`: `child` `parent` ଭିତରେ ଅଛି କିମ୍ୱ `parent` ସହ same କି ନାହିଁ ତାହା ଯାଞ୍ଚ କରେ।
- `dirClean(dir)`: directory recursively delete କରିବା ପରେ empty directory recreate କରେ।
- `fileCopy(src, dst)`: target parent directory create କରି file copy କରେ।
- `sha(input, len = 12, enc = 'base64url')`: truncated SHA-256 digest compute କରେ।
- `csvSplit(li = [])`: comma-separated parameter list split କରି duplicate ଓ empty remove କରେ।
- `pkgVerRead(dir, fallback = '0.1.0')`: target directory ର `package.json` version number ପଢ଼େ।

`@webc.site/compile/escape.js` ରୁ `attrEsc(val)`, `htmlEsc(val)` ଓ `xmlEsc(val)` import ହୁଏ, respectively attribute value, HTML text ଓ XML text escape ପାଇଁ। ତିନୋଟି ମଧ୍ୟମେ `&`, `<`, `>` ଓ `"` escape କରନ୍ତି, ପରେ ଦୁଇଟି respectively single quote କୁ `&#39;` ଓ `&apos;` ରେ escape କରନ୍ତି।

`@webc.site/compile/type.js` ରୁ ଟାଇପ୍ ଯାଞ୍ଚ ଫଙ୍କସନ୍ `isStr(val)`, `isArr(val)`, `isBuf(val)` ଏବଂ `isObj(val)` ଆମଦାନି କରନ୍ତୁ। ଏଗୁଡ଼ିକ କନ୍ଷ୍ଟ୍ରକ୍ଟର୍ ଆଧାରରେ ମୌଳିକ ଟାଇପ୍ ନିର୍ଣ୍ଣୟ କରେ, `typeof` କିମ୍ବା କ୍ରସ୍-ରିଆଲ୍ମ ଯାଞ୍ଚ ବ୍ୟବହାର କରେ ନାହିଁ।

### scan ଓ AST utility

`@webc.site/compile/scan.js` ରୁ import ହୁଏ:

- `dirSubList(dir)` : directory ରେ ଥିବା subdirectory ନାମଗୁଡ଼ିକର ତାଲିକା ଫେରାଏ, ନାମ ଅନୁଯାୟୀ କ୍ରମାନ୍ୱୟରେ, dot ଦ୍ୱାରା ଆରମ୍ଭ ହେଉଥିବା items ଗୁଡ଼ିକୁ ଉପେକ୍ଷା କରେ।
- `walkFiles(dir, skip_name = '')` : recursively directory ଠାରୁ ସମସ୍ତ file path ଗୁଡ଼ିକ ଫେରାଏ, ନିର୍ଦ୍ଦିଷ୍ଟ ନାମର top-level items ଗୁଡ଼ିକୁ skip କରିପାରିବ।
- `compScan(ui_root)` : `_.js` କିମ୍ବା `_.styl` ଥିବା component directories scan କରି `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` ତାଲିକା ଫେରାଏ।
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)` : components ଏବଂ extra directories ରେ ଥିବା language codes ମିଶାଇ, କ୍ରମାନ୍ୱୟ ଓ ଦୂରୀକରଣ ପରେ ତାଲିକା ଫେରାଏ। `comp_li` ରେ ପୂର୍ବରୁ `compScan` ର ଫଳାଫଳ ଦେଇ ପ୍ରୟୋଗ କରିପା

`@webc.site/compile/ast.js` ରୁ ଆମଦାନି କରନ୍ତୁ:

- `jsParse(code, file_path = 'input.js', range = false)`: oxc ବ୍ୟବହାର କରି ESM ପାର୍ସ କରେ, ପ୍ରୋଗ୍ରାମ୍‌ର AST ଫେରାଏ, ସିଣ୍ଟାକ୍ସ ତ୍ରୁଟି ସମୟରେ `[ERR_MACRO_ARG, file_path, message]` ଥ୍ରୋ କରେ।
- `astVisit(program, handlers)`: oxc `Visitor` ଦ୍ୱାରା AST ଟ୍ରାଭର୍ସ କରେ, `handlers` ରେ ନୋଡ୍ ଟାଇପ୍ କୁ କି ଭାବରେ ବ୍ୟବହାର କରାଯାଏ।

### compileNt

`@webc.site/compile/nt.js` ରୁ `compileNt` ଏବଂ `checkNt` ଆମଦାନି କରନ୍ତୁ। ଡିରେକ୍ଟୋରି ତାଲିକା ପ୍ରଥମ ପାରାମିଟରରେ ଦିଅନ୍ତୁ। ପ୍ରତ୍ୟେକ କଲ୍ ସ୍ୱାଧୀନ ଭାବରେ କନଫିଗ୍ ପଢ଼େ, ଏବଂ ସମସମାନ୍ତରାଳ କମ୍ପାଇଲ୍ କରିପାରିବ।

`await compileNt(dir_li, options)` ନିର୍ଦ୍ଦିଷ୍ଟ ଡିରେକ୍ଟୋରି ଅଧୀନରେ ଥିବା `i18n/<ଭାଷା>/_.nt` ଇଣ୍ଟ୍ରିଗୁଡ଼ିକୁ ସ୍କାନ୍ କରେ ଏବଂ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ଓ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ମାଧ୍ୟମରେ ଭାଷା ପ୍ୟାକରେ କମ୍ପାଇଲ୍ କରେ:

- `options` କୁ ବାଦ୍ ଦିଆଯାଇପାରେ। `cwd` ର ଡିଫଲ୍ଟ ମୂଲ୍ୟ ବର୍ତ୍ତମାନର କାର୍ଯ୍ୟ ଡିରେକ୍ଟୋରି, `from_lang` ର ଡିଫଲ୍ଟ ମୂଲ୍ୟ `zh`, `mode` ର ଡିଫଲ୍ଟ ମୂଲ୍ୟ `prod`, `suffix` ର ଡିଫଲ୍ଟ ମୂଲ୍ୟ `.js`।
- `accept(dir)` ଡିରେକ୍ଟୋରିରେ ପ୍ରବେଶ କରିବା ପୂର୍ବରୁ ସ୍କାନ୍ କରିବା କି ନାହିଁ ନିର୍ଣ୍ଣୟ କରେ। `dict_map` ପ୍ରଦାନ କଲେ, ପ୍ରତ୍ୟେକ ଡିରେକ୍ଟୋରି ଅନୁସାରେ ପାର୍ସ ହୋଇଥିବା ଡିକ୍ସନାରୀ ସଂରକ୍ଷଣ କରାଯାଇ ସମାନ ବିଲ୍ଡରେ ପୁନଃବ୍ୟବହାର କରାଯାଇପାରିବ। ସାଇଟ୍ ଅନ୍ତିମ ବାଇଟ୍ ଅନୁସାରେ ସମ୍ବଳର ନାମ ଦିଏ, `suffix: null` ସେଟ୍ କଲେ ମଧ୍ୟବର୍ତ୍ତୀ ଫାଇଲନାମର ହ୍ୟାସ୍ ଗଣନା ଛାଡ଼ି ଦିଆଯାଏ।
- ଡିଫଲ୍ଟ ଭାବରେ ଡେମୋକୁ ଛାଡ଼ି ଦିଆଯାଏ। `include_demo: true` ବ୍ୟବହାର କରି ଡେମୋକୁ ଅନ୍ତର୍ଭୁକ୍ତ କରନ୍ତୁ, କିମ୍ବା `demo_only: true` ବ୍ୟବହାର କରି କେବଳ ଡେମୋ କମ୍ପାଇଲ୍ କରନ୍ତୁ। କେବଳ ଡେମୋ କମ୍ପାଇଲ୍ କରିବା ସମୟରେ ଡେମୋ ଡିକ୍ସନାରୀ ନ ଥିବା ଅବସ୍ଥା ଅନୁମୋଦିତ, ଖାଲି ମ୍ୟାନିଫେଷ୍ଟ ଏବଂ ଖାଲି ରିସୋର୍ସ ତାଲିକା ଫେରାଯାଏ। ଅନ୍ୟ ମୋଡରେ ଉତ୍ସ ଡିକ୍ସନାରୀ ନ ମିଳିଲେ ତ୍ରୁଟି ଦିଆଯାଏ।
- ESM ମଡ୍ୟୁଲ୍ ଆଉଟପୁଟ୍ କରାଯାଏ, ଆବଶ୍ୟକତା ଅନୁସାରେ HTML ଏସ୍କେପିଂ ଅନ୍ତର୍ନିହିତ କରାଯାଏ। ପ୍ରତ୍ୟେକ `manifest` ଏଣ୍ଟ୍ରିରେ କମ୍ପୋନେଣ୍ଟ ନମ୍ବର `id`, କୀ ନାମରୁ ଇଣ୍ଡେକ୍ସକୁ ମ୍ୟାପ୍ `keys` ଏବଂ ଭାଷା ତାଲିକା `lang_li` ଅଛି। ଡିକ୍ସନାରୀରେ ସମସ୍ତ ଉତ୍ସ ଭାଷାର କୀ ରଖାଯାଏ, ଉତ୍ସ ଫାଇଲ୍ କ୍ରମ ଅନୁସାରେ ସଜ୍ଜିତ।
- `dev` କମ୍ପୋନେଣ୍ଟ ଅନୁସାରେ କୀ-ନାମ ଅବଜେକ୍ଟ ଆଉଟପୁଟ୍ କରେ, ହଟ୍ ଅପଡେଟ୍ ସମୟରେ ଏଣ୍ଟ୍ରି ସନ୍ନିବେଶ ଓ ପୁନଃକ୍ରମକୁ ସମର୍ଥନ କରେ। `comp` ହେଉଛି ସ୍ୱାଧୀନ କମ୍ପୋନେଣ୍ଟ ଏବଂ ଅନଲାଇନ୍ ଡେମୋ ପାଇଁ ଇଣ୍ଡେକ୍ସ ଅନୁସାରେ ପଢ଼ାଯାଉଥିବା ଆରେ। ଉଭୟର ଫାଇଲ୍ ପାଥ୍ `<comp_key>/<lang>.js`।
- `prod` ଭାଷା ଅନୁସାରେ ମୁଖ୍ୟ କମ୍ପୋନେଣ୍ଟ ଆରେକୁ ସଂକଳ୍ପିତ କରେ ଏବଂ SHA-256 ର ପ୍ରଥମ 12 ଅକ୍ଷର base64url କୁ ଫାଇଲ୍ ନାମ ଭାବରେ ବ୍ୟବହାର କରେ; ଅଭାବକ୍ରୀ ଏଣ୍ଟ୍ରି ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଉତ୍ସ ଭାଷାର ଫଲ୍‌ବ୍ୟାକ୍ ଉପରେ ପୂର୍ଣ୍ଣ କରାଯାଏ ଏବଂ `diag_li` ରେ ଲେଖାଯାଏ
- `{ manifest, asset_li, diag_li }` ପ୍ରତିଲେଖନ କରେ

### checkNt

`await checkNt(dir_li, cwd, from_lang)` କମ୍ପୋନେଣ୍ଟ ଏବଂ ଡେମୋ ଡିକ୍ସନାରୀକୁ ଯାଞ୍ଚ କରେ। ଚାଳନା ଡିରେକ୍ଟୋରୀ ଉପେକ୍ଷିତ ହେଲେ ବର୍ତ୍ତମାନର ଡିରେକ୍ଟୋରୀ ବ୍ୟବହାର କରାଯାଏ। ଉତ୍ସ ଭାଷା ଉପେକ୍ଷିତ ହେଲେ ସମସ୍ତ ଭାଷା ଯାଞ୍ଚ କରାଯାଏ, ନିର୍ଦ୍ଦିଷ୍ଟ କଲେ କେବଳ ସେହି ଭାଷା ଯାଞ୍ଚ କରାଯାଏ।

- ପ୍ରତ୍ୟେକ ଭାଷା ଡିରେକ୍ଟୋରୀରେ ଅଧିକସ୍ତ ଗୋଟିଏ `_.nt` ଫାଇଲ୍‌ ଅତିଥା ବୋଲି ବାଧ୍ୟ କରେ, ଟିକି ନାମ ଚିହ୍ନାପ୍ରତୀକ ନିୟମ ଅନୁସରଣ କରେ ଓ ମୂଲ୍ୟ କେବଳ ଷ୍ଟ୍ରିଂ କିମ୍ବା ଷ୍ଟ୍ରିଂ ଆରେଇରେ ସୀମିତ, ଓ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ଭେରିଏବଲ୍ ସ୍ଳଟ୍ ବୈଧତା ଯାଞ୍ଚ କରେ

### ନିର୍ଭରତା ସ୍କାନ୍ ଓ ଯାଞ୍ଚ

`@webc.site/compile/dep_li.js` ରୁ ଆମ୍ପଣ୍ଟ୍:

- `specScan(code, file_path)` ସାପେକ୍ଷ ପଥ, ସମ୍ପୂର୍ଣ୍ଣ ମଡ୍ୟୁଲ୍ ନାମ, ଏକ୍ସପୋର୍ଟ ଅଛି କି ନାହିଁ ଏବଂ ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ ଅଛି କି ନାହିଁ ତାହା ଫେରାଏ; ସ୍ଥିର ଇମ୍ପୋର୍ଟ, ପୁନଃ-ଏକ୍ସପୋର୍ଟ ଏବଂ ଷ୍ଟ୍ରିଙ୍ଗ୍ କିମ୍ବା ଇଣ୍ଟରପୋଲେସନ୍ ବିହୀନ ଟେମ୍ପଲେଟ୍ ବ୍ୟବହାର କରୁଥିବା ଡାଇନାମିକ୍ ଇମ୍ପୋର୍ଟକୁ ଚିହ୍ନଟ କରେ।
- `importScan(code, file_path = 'input.js')`：ଷ୍ଟାଟିକ୍ `import` ଓ ଲିଟେରାଲ୍ ଡାଇନାମିକ୍ `import()`କୁ ପାର୍ସ କରି `{ rel_li, pkg_li }` ଫେରାଏ; ସ୍ୱୟଂଚାଳିତ ଭାବେ ଡୁପ୍ଲିକେଟ୍ ହଟାଏ ଏବଂ `node:` ଓ `bun:` ଅନ୍ତର୍ନିହିତ ପ୍ରୋଟୋକଲ୍‌କୁ ଫିଲ୍ଟର୍ କରେ

`@webc.site/compile/source.js` ରୁ `depGraph` ଏବଂ `depWalk` ଆମଦାନି କରନ୍ତୁ।

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` ସ୍ଥାନୀୟ ଓ ବାହ୍ୟ କମ୍ପୋନେଣ୍ଟ ରୁଟ୍ ଡିରେକ୍ଟୋରିଗୁଡ଼ିକୁ ତାଲିକାଭୁକ୍ତ କରେ। `alias_root` ହେଉଛି `@webc.site/ui/` ଯାହାକୁ ସୂଚାଉଛି ସେହି ଡିରେକ୍ଟୋରି। ସଫ୍ଟ ଲିଙ୍କ୍‌ଗୁଡ଼ିକ ପ୍ରୋଜେକ୍ଟ ଭିତରର ଲଜିକାଲ୍ ପାଥ୍‌କୁ ସଂରକ୍ଷିତ ରଖେ।
- `scan(file)` ପ୍ରତ୍ୟେକ ବିଲ୍ଡରେ ସମାନ ଫାଇଲ୍‌କୁ କେବଳ ଥରେ ପାର୍ସ କରେ, ରେଫରେନ୍ସ ଓ ଏକ୍ସପୋର୍ଟ ସୂଚନାକୁ ସଂରକ୍ଷିତ ରଖେ ଏବଂ ସିଣ୍ଟାକ୍ସ ଟ୍ରିକୁ ମୁକ୍ତ କରେ। `expand(spec, follow)` ଭର୍ଚୁଆଲ୍ ମଡ୍ୟୁଲ୍ ଓ ଫ୍ରେମ୍‌ୱାର୍କ ଆଲିଆସ୍‌ର ଫାଇଲ୍‌ଗୁଡ଼ିକୁ ପୂରଣ କରିପାରେ।
- `dependencies(dir, demo = false, entry_li = [])` ଡିରେକ୍ଟୋରି ଓ ଅତିରିକ୍ତ ଏଣ୍ଟ୍ରିଗୁଡ଼ିକୁ ସ୍କାନ୍ କରି, କମ୍ପୋନେଣ୍ଟ ଡିରେକ୍ଟୋରିରୁ ମଧ୍ୟବର୍ତ୍ତୀ ପାଥ୍‌କୁ ମ୍ୟାପିଂ ଫେରାଏ। ଡିଫଲ୍ଟରେ ଡେମୋ ଡିରେକ୍ଟୋରିକୁ ଛାଡ଼ିଦିଆଯାଏ, କିନ୍ତୁ ସ୍ପଷ୍ଟ ଭାବେ ଆମଦାନି କରାଯାଇଥିବା ଡେମୋ ଫାଇଲ୍‌ଗୁଡ଼ିକ ତଥାପି ଯାଞ୍ଚରେ ଅଂଶଗ୍ରହଣ କରନ୍ତି।
- `depWalk` ପ୍ରତ୍ୟେକ ନୂତନ ଡିରେକ୍ଟୋରିରେ ପହଞ୍ଚିଲେ `check(dir, chain)` କୁ କଲ୍ କରେ। ଫଳାଫଳକୁ ନିର୍ଭରତା ଆଗରେ ରହିବା କ୍ରମରେ ସଜାଯାଏ। ସ୍କାନ୍ ସ୍ଥିର ଆମଦାନି, ପୁନଃ-ଏକ୍ସପୋର୍ଟ, ଡାଇନାମିକ୍ ଆମଦାନି, ରିସୋର୍ସ ଆଡ୍ରେସ୍, ଷ୍ଟାଇଲ୍ ଏବଂ ଟେମ୍ପଲେଟ୍ ଅନ୍ତର୍ଭୁକ୍ତତାକୁ ଅନ୍ତର୍ଭୁକ୍ତ କରେ। ଅଶାବ୍ଦିକ ଡାଇନାମିକ୍ ଆମଦାନିକୁ ରନ୍‌ଟାଇମ୍ ଲୋଡିଂ ଭାବେ ସ୍ପଷ୍ଟ ଭାବେ ଚିହ୍ନିତ କରିବାକୁ ପଡ଼ିବ।

### SVG ସମ୍ବଳ ଉପକରଣ

- `@webc.site/compile/svgDataUrl.js` ଡିଫଲ୍ଟ ଗୁଡ଼ରେ `svgDataUrl(source)` ଏକ୍ସପୋର୍ଟ କରେ:
- `@webc.site/compile/svgShare.js` ଦ୍ୱାରା `svgShare(css_map, share)` default export କରାଯାଏ: `css_map` ହେଉଛି ରିସୋର୍ସ କିରୁ CSS ଟେକ୍ସ୍ଟ ପର୍ଯ୍ୟନ୍ତ mapping, `share(hash, definition, owner_set)` shared SVG ଡିଫିନିସନ୍‌ର hash, `--w_<hash>` ଭେରିଏବଲ୍ ଡିଫିନିସନ୍ ଏବଂ ସମ୍ବନ୍ଧିତ ରିସୋର୍ସ କି ସେଟ୍ ଗ୍ରହଣ କରେ। ଏକକ ରିସୋର୍ସ ପୁନର୍ବାର ବ୍ୟବହୂତ ହେଲେ ନିଜ stylesheet ଭିତରେ ରହେ; ଅନେକ ରିସୋର୍ସରେ shared ଡିଫିନିସନ୍ callback କୁ ଧରିଯାଆଯାଏ, ଫଙ୍କସନ୍ `css_map` କୁ in-place ପରିବର୍ତ୍ତନ କରେ।

### ତ୍ରୁଟି କୋଡ୍ ଓ ଧ୍ରୁବକ

`@webc.site/compile/const.js` ରୁ ଆମ୍ପୋର୍ଟ:

- ସଂଖ୍ୟାତ୍ମକ ତ୍ରୁଟି କୋଡ୍: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- ମୋଡ୍ କନଷ୍ଟାଣ୍ଟ: `MODE_DEV`、`MODE_COMP`、`MODE_PROD`

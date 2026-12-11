# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ଓ [magic-string](https://www.npmjs.com/package/magic-string) ଉପରେ ଆଧାରିତ ଫ୍ରଣ୍ଟ-ଏଣ୍ଡ କମ୍ପାଇଲେସନ୍-କାଳୀ ଟୁଲ୍ ଲାଇବ୍ରେରୀ।

ତିନୋଟି ମୂଳ କମ୍ପାଇଲେସନ୍ କାର୍ଯ୍ୟ ସମ୍ପୂର୍ଣ୍ଣ କରେ: କମ୍ପୋନେଣ୍ଟ ମଧ୍ୟରେ ଥିବା `$i18n` କଲ୍ ପୁନଃଲେଖନ, `.nt` ଅନୁବାଦ ପ୍ରବେଶକୁ ଯାଞ୍ଚ କରି ସଂକ୍ଷିପ୍ତ ଭାଷା ପ୍ୟାକ୍‌ରେ ପ୍ୟାକ୍ କରା, ଓ ସୋର୍ସ କୋଡ୍‌ର ତୁଳନାତ୍ମକ ଓ ତୃତୀୟ-ପକ୍ଷ ପ୍ୟାକ୍‌ ଡିପେଣ୍ଡେନସି ସ୍କାନ୍ କରା।

## ପ୍ରୟୋଗ

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) ରୁ ଡେମୋ:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// $i18n କ୍ୟାବ୍‌ବ୍ୟାକ୍‌ ଫଙ୍କସନ୍‌କୁ ପ୍ରୋଡକ୍ସନ୍ ଆରେଇ ଇଣ୍ଡେକ୍ସ ଆକ୍ସେସ୍‌ରେ ପରିବର୍ତ୍ତନ କରି, source map ଗେନେରେଟ୍ କରେ
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ସୋର୍ସ କୋଡ୍‌ରୁ ତୁଳନାତ୍ମକ ମୋଡ୍ୟୁଲ୍ ପାଥ୍ ଓ ତୃତୀୟ-ପକ୍ଷ npm ପ୍ୟାକ୍‌ ନାମ ବାହାର କରେ
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ଭାଷା ପ୍ୟାକେଜ୍‌କୁ ଯାଞ୍ଚ କରି ତିଆରି କରନ୍ତୁ
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ନମସ୍କାର, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## ଇଣ୍ଟରଫେସ

### i18nTransform

`@webc.site/compile` ର ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରି ରୁ ଏକ୍ସପୋର୍ଟ୍, ସାଇଗ୍ନେଚର `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` ରୁ ଆସୁଥିବା `$i18n` ଆମ୍ପୋର୍ଟ ଓ କଲ୍‌କୁ `i18nReg` (ପ୍ରୋଡକ୍ସନ୍ ମୋଡ୍) କିମ୍ବା `i18nDev` (ଡେଭଲପମେଣ୍ଟ ମୋଡ୍) ରେ ପରିବର୍ତ୍ତନ କରେ
- କ୍ୟାବ୍‌ବ୍ୟାକ୍‌ ଅରୋ ଫଙ୍କସନ୍ ହେବା ଆବଶ୍ୟକ ଓ ସମସ୍ତ ଫର୍ମ-ପାରାମିଟର ପୂର୍ଣ୍ଣ ଚିହ୍ନାପ୍ରତୀକ ହେବା ଆବଶ୍ୟକ ବୋଲି ଯାଞ୍ଚ କରେ, ସ୍କୋପ୍ ଚେନ୍ ମଧ୍ୟରେ ଅନ୍ଧାର-ମୁକ୍ତ ପାରାମିଟର ରେଫରେନ୍ସକୁ ସୁରକ୍ଷିତ ଭାବେ ପୁନଃଲେଖନ କରେ (ଅବଜେକ୍ଟ ସ୍ମୱଡେନ୍ସ ପ୍ରପର୍ଟି ଏକ୍ସପାନସନ୍ ଯଥା `{ hello }` -> `{ hello: _l[0] }` ସହାୟତା କରେ)
- `{ code, map, changed }` ପ୍ରତିଲେଖନ କରେ; `$i18n` ସମ୍ପୃକ୍ତ ନଥାଲେ ମୂଳ ଅବସ୍ଥାରେ `changed: false` ଧରି ପ୍ରତିଲେଖନ କରେ

### ସ୍ୱାଧୀନ କମ୍ପୋନେଣ୍ଟ ବଣ୍ଡଲ୍ ପରିବର୍ତ୍ତନ

ଏହା ମଧ୍ୟ `@webc.site/compile` ର ଡିଫଲ୍ଟ ଏଣ୍ଟ୍ରି ରୁ ଏକ୍ସପୋର୍ଟ୍:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` କୁ ସ୍ୱାଧୀନ ESM ରଣ୍ଟାଇମ୍ କଲ୍ `i18nComp(import.meta.url, ...)` ରେ ପୁନଃଲେଖନ କରେ
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: ପ୍ରଥମ ପଦକ୍ଷେପର ପ୍ରତ୍ୟାହାରରେ ଥିବା `cssLoad` ଓ `../` ତୁଳନାତ୍ମକ ଆମ୍ପୋର୍ଟକୁ ପ୍ରକାଶ ଉତ୍ସ ପରିକଳା ସଂରଚନାରେ ପୁନଃଲେଖନ କରେ, ସଂକୋଚିତ CSS ଓ ଦୁଇବାର-ମୁକ୍ତ `./svg/<hash>.js` ରେଫରେନ୍ସ ଇନ୍ଜେକ୍ଟ କରି `./i18n/<comp>/` କୁ ପୁନଃମୁକ୍ତି କରେ

### ଉପକରଣ ଓ ସଂସ୍କରଣ ପଠନ

`@webc.site/compile/fs.js` ରୁ ଆମ୍ପୋର୍ଟ:

- `posNorm(path_str)`: ସମସ୍ତକୁ POSIX ଫରୱାର୍ଡ-ସ୍ଲ୍ୟାଶ ପାଥ୍‌ରେ ସମୀକରଣ କରେ
- `realDir(path_str)`: ସିମବୋଲିକ୍ ଲିଙ୍କ୍ ଧରିବା ପରେ ମୂଳ ଡିରେକ୍ଟୋରୀ ପାଥ୍ ନିର୍ଦ୍ଧାରଣ କରେ
- `isDir(path_str)`: ପାଥ୍ ଅତିଥା ଓ ଡିରେକ୍ଟୋରୀ ହେଉଛି କି ନାହିଁ ନିର୍ଦ୍ଧାରଣ କରେ
- `sha(input, len = 12, enc = 'base64url')`：କ୍ଷିଣ୍ଟିତ SHA-256 ଡାଇଜେଷ୍ଟ ଗଣନା କରେ
- `csvSplit(li)`：କମା-ବିଭକ୍ତ ଓ ଡୁପ୍ଲିକେଟ୍-ହିତାବସ୍ଥାରେ ଖାଲି ପାରାମିଟର ତାଲିକାକୁ ବିଭକ୍ତ କରେ
- `pkgVerRead(dir, fallback = '0.1.0')`：ଲକ୍ଷ୍ୟ ଡିରେକ୍ଟୋରିର `package.json` ସଂସ୍କରଣ ନମ୍ବର ପଢ଼େ

### compileNt

`@webc.site/compile/nt.js` ରୁ ଆମ୍ପୋର୍ଟ, ନିର୍ଦ୍ଦିଷ୍ଟ ଡିରେକ୍ଟୋରୀ ତଳେ `i18n/<ଭାଷା>/_.nt` ପ୍ରବେଶ ସ୍କାନ୍ କରି [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ଓ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ଦ୍ୱାରା ଭାଷା ପ୍ୟାକ୍‌ରେ କମ୍ପାଇଲ୍ କରେ:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` କନଫିଗରେସନ୍ ଗ୍ରହଣ କରେ
- ଡିଫଲ୍ଟ ଏକ୍ସପୋର୍ଟ ESM ଆରେ ଏବଂ ଆରୋ-ଫଙ୍କସନ୍ ମଡ୍ୟୁଲ୍ ଆଉଟପୁଟ୍ କରେ; ଆବଶ୍ୟକତା ଅନୁସାରେ ସରଳ HTML ଏସ୍କେପ୍ ଅନ୍ତର୍ନିହିତ କରେ; ପ୍ରତ୍ୟେକ `manifest` ଆଇଟମ୍‌ରେ `lang_li` ମଧ୍ୟ ରେକର୍ଡ କରେ
- ଡେଭ୍‌ଲପମେଣ୍ଟ ଅବସ୍ଥା କିମ୍ବା `demo_only` ମୋଡ୍‌ରେ `<comp_key>/<lang>.js` ଅନୁସାରେ ସ୍ୱାଧୀନ କମ୍ପୋନେଣ୍ଟ/ଡେମୋ ପ୍ୟାକେଜ୍ ଆଉଟପୁଟ୍ କରେ; ପ୍ରଡକ୍ସନ୍ ଅବସ୍ଥାରେ ଭାଷା ଅନୁସାରେ ମୁଖ୍ୟ କମ୍ପୋନେଣ୍ଟକୁ ସଂକଳନ କରେ ଏବଂ SHA-256ର ପ୍ରଥମ 12 ବିଟ୍‌ର base64urlକୁ ଫାଇଲ୍ ନାମ ଭାବେ ବ୍ୟବହାର କରେ; ଅନୁପସ୍ଥିତ ଇନ୍‌ଟ୍ରିଗୁଡ଼ିକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ମୂଳ ଭାଷାର ଡିଫଲ୍ଟ ମୂଲ୍ୟରେ ପୂରଣ କରି `diag_li`ରେ ରେକର୍ଡ କରେ
- `{ manifest, asset_li, diag_li }` ପ୍ରତିଲେଖନ କରେ

### checkNt

`@webc.site/compile/nt.js` ରୁ ଆମ୍ପୋର୍ଟ, ଷ୍ଟାଟିକ୍ ସଂରଚନା ଓ ସିଣ୍ଟାକ୍ସ ପ୍ରି-ଯାଞ୍ଚ ଅଧ୍ୟୟନ କରେ:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` ବିନ୍ୟାସ ଗ୍ରହଣ କରେ
- ପ୍ରତ୍ୟେକ ଭାଷା ଡିରେକ୍ଟୋରୀରେ ଅଧିକସ୍ତ ଗୋଟିଏ `_.nt` ଫାଇଲ୍‌ ଅତିଥା ବୋଲି ବାଧ୍ୟ କରେ, ଟିକି ନାମ ଚିହ୍ନାପ୍ରତୀକ ନିୟମ ଅନୁସରଣ କରେ ଓ ମୂଲ୍ୟ କେବଳ ଷ୍ଟ୍ରିଂ କିମ୍ବା ଷ୍ଟ୍ରିଂ ଆରେଇରେ ସୀମିତ, ଓ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ଭେରିଏବଲ୍ ସ୍ଳଟ୍ ବୈଧତା ଯାଞ୍ଚ କରେ

### ନିର୍ଭରତା ସ୍କାନ୍ ଓ ଯାଞ୍ଚ

`@webc.site/compile/deps.js`ରୁ ଆମଦାନି କରେ:

- `importScan(code, file_path = 'input.js')`：ଷ୍ଟାଟିକ୍ `import` ଓ ଲିଟେରାଲ୍ ଡାଇନାମିକ୍ `import()`କୁ ପାର୍ସ କରି `{ rel_li, pkg_li }` ଫେରାଏ; ସ୍ୱୟଂଚାଳିତ ଭାବେ ଡୁପ୍ଲିକେଟ୍ ହଟାଏ ଏବଂ `node:` ଓ `bun:` ଅନ୍ତର୍ନିହିତ ପ୍ରୋଟୋକଲ୍‌କୁ ଫିଲ୍ଟର୍ କରେ
- `bareImportFind(out_dir, skip_name = '')`：ବିଲ୍ଡ ଫଳାଫଳର `.js` ଫାଇଲ୍‌ଗୁଡ଼ିକୁ ରିକର୍ସିଭ୍ ଭାବେ ସ୍କାନ୍ କରି, ଏବେ ବି ନିର୍ବାଧ npm ପ୍ୟାକେଜ୍ `import` ଥିବା ପ୍ରଥମ `[rel, pkg_li]` ଫେରାଏ (ସମସ୍ତ ଦୂର ହେଲେ `null` ଫେରାଏ)

### ତ୍ରୁଟି କୋଡ୍ ଓ ଧ୍ରୁବକ

`@webc.site/compile/const.js` ରୁ ଆମ୍ପୋର୍ଟ:

- ସଂଖ୍ୟାତ୍ମକ ତ୍ରୁଟି କୋଡ୍: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- ମୋଡ୍ କନ୍ଷ୍ଟାଣ୍ଟ୍‌: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`

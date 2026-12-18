# @webc.site/compile

በ [oxc-parser](https://www.npmjs.com/package/oxc-parser) እና [magic-string](https://www.npmjs.com/package/magic-string) ላይ የተመሠረተ የፊት-ክፍል የማኑፋክቸሪንግ ጊዜ መሣሪያ ላይብረሪ።

ሦስት ዋና ዋና የማከማቸት ተግባራትን ማጠናቀቅ፦ በክፍሉ ውስጥ ያሉትን `$i18n` ጥሪዎች እንደገና መጻፍ፣ የ`.nt` ትርጉም ግብረ መልእክቶችን በመፈተሽና በማሸግ ወደ ቀለል የሆነ የቋንቋ ጥቅል ማዋል፣ እንዲሁም የመነሻ ኮዱን የአንጻራዊና የሦስተኛ ወገን ፓኬጅ ጥገኝነቶች መመርመር።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) የተወሰደ ነው፦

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

// የ $i18n ካልባክ ፈንክሽንን ወደ የምርት ሁኔታ የአረፊተ ነገር የመለያ ቁጥር መዳረሻነት ወደሚቀይር ማስተላለፊያ ማድረግ እና የ source map መፍጠር
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ከመነሻ ኮዱ የአንጻራዊ ሞዱል መንገድን እና የሦስተኛ ወገን npm ፓኬጅ ስምን ማውጣት
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM የቋንቋ ጥቅልን አረጋግጦ ይገንባል
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ሰላም፣ $[name]\n'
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

## መሳሪያ

### i18nTransform

ከ `@webc.site/compile` መነሻ ምንጭ በነባሪ ሁኔታ የሚያወጣው፣ ፊርማው `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`፦

- ከ `@webc.site/i18n` የሚመጣውን `$i18n` ማስገባትና መጠቀም በ `i18nReg` (የምርት ሁነታ) ወይም በ `i18nDev` (የማዳበሪያ ሁነታ) ይተኩ
- የማረጋገጫ ካልባክ የረጅም ምልክት ፋንክሽን መሆን አለበት፣ የፓራሜትሮቹም ሁሉ ንጹሕ መለያዎች መሆን አለባቸው፤ በስኮፕ ሰንሰለቱ ውስጥ ሳይደበቁ የተጠቀሱትን ፓራሜትሮች በሰላም ይቀይራል (`{ hello }` -> `{ hello: _l[0] }` እንደ የአካል ምልክት ማጭበርበርን ይደግፋል)
- `{ code, map, changed }`ን ይመልሳል፤ `$i18n` ሲኖር ባለመሳሰል `changed: false`ን እንደቀድሞ ይመልሳል።

### የተነጠሉ ክፍሎችን ለመጠቅለልና ለመቀየር

እንደዚሁ ከ `@webc.site/compile` መነሻ ምንጭ በነባሪ ሁኔታ ይውጣል፦

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`፦ `$i18n(...)`ን ወደ ነጻ ESM ራንታይም `i18nComp(import.meta.url, ...)` ጥራይ እንዲጠቀም ዳግም ጽፈዋል
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`፦ በመጀመሪያው ደረጃ ከተፈጠረው ውጤት ውስጥ ያሉትን `cssLoad` እና `../` ተመሳሳይ ገቢዎች ወደ የህትመት ሥርዓት መዋቅር ዳግም ይዘርጋል፤ የተጫነ CSSን እና የተደጋጋሚነት የተሰረዘውን `./svg/<hash>.js` ማጣቀሻ ያስገባል፣ እንዲሁም `./i18n/<comp>/`ን ዳግም ይመራል

### መሳሪያዎችንና ስሪቶችን መንበብ

ከ `@webc.site/compile/fs.js` ውስጥ ይግቡ፦

- `posNorm(path_str)`፦ መንገድን ወደ POSIX ቀጥ ያለ ሰሌዳ መንገድ ይቀይረዋል
- `realDir(path_str)`፦ ምልክታዊ ገጸጭን ካስተካከለ በኋላ የእውነተኛውን የዳይሬክቶሪ መንገድ ያስተካክላል
- `isDir(path_str)`፦ መንገዱ ሲኖርና ዳይሬክቶሪ ሲሆን ይገነዘባል
- `sha(input, len = 12, enc = 'base64url')`፦ የተቆረጠ SHA-256 ማጠቃለያን ይሰላል
- `csvSplit(li)`፦ በኮማ የተከፋፈለ፣ ደጋጭና ባዶ ንግግሮችን ለቀንሰ ዝርዝርን ይከፋፍላል
- `pkgVerRead(dir, fallback = '0.1.0')`፦ በዒላማው ዳይሬክቶሪ ውስጥ ያለውን የ`package.json` ስሪት ቁጥር ያንብባል

### compileNt

ከ `@webc.site/compile/nt.js` ውስጥ ይግቡ፤ በተገለጸው ዳይሬክቶሪ ውስጥ ያሉትን `i18n/<ቋንቋ>/_.nt` ቃላትን ይዘርጋል፣ እንዲሁም በ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) እና [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) አማካኝነት ወደ ቋንቋ ጥቅል ይሰራቸዋል፦

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` የሚለውን አወቃቀር ይቀበላል
- በነባሪነት ESM አርሬይንና የአሮ ፈንክሽን ሞዱሎችን ያውጣል፤ በፍላጎትም እጅግ ቀላል የHTML ማምለያን ያካትታል፤ እያንዳንዱ የ`manifest` አባል `lang_li`ንም ይመዘግባል
- በማዳበሪያ ሁኔታ ወይም በ`demo_only` ሁነታ፣ በ`<comp_key>/<lang>.js` ቅርጽ ለየቅድሚያ ኮምፖነንቶችን/የምሳሌ ጥቅሎችን ያውጣል፤ በምርት ሁኔታ ግን በቋንቋ ለመሠረታዊ ኮምፖነንቶች ያጠቃልላል፣ የSHA-256ን የመጀመሪያ 12 ቢቶችን በbase64url ሆኖ እንደ ፋይል ስም ይጠቀማል፤ የሚጎዱትን ግብዓቶች በመገንባት ቋንቋ በራሱ ይሙላልና በ`diag_li` ውስጥ ይመዘግባቸዋል
- `{ manifest, asset_li, diag_li }` ይመልሳል

### checkNt

ከ `@webc.site/compile/nt.js` ውስጥ ይግቡ፤ የስታቲክ አወቃቀርና የስነ-ቃል ቅድመ ምርመራን ያከናውናል፦

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` የሚል አወቃቀርን ይቀበላል
- በእያንዳንዱ የቋንቋ ዳይሬክቶሪ ውስጥ ከአንድ በላይ `_.nt` ፋይል እንዳይኖር ያስገድዳል፣ የቁልፍ ስሞች የመለያ ደንቦችን እንዲከተሉ፣ እሴቶቹም ገለልተኛ ገረጣዎች ወይም የገረጣዎች አረፊተ ነገሮች ብቻ እንዲሆኑ ያደርጋል፤ እንዲሁም የ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ተለዋዋጭ ቦታዎችን ቅቡልነት ይፈትሻል

### ጥገኝነቶችን መመርመርና መፈተሽ

ከ`@webc.site/compile/deps.js` ይመጫል፦

- `importScan(code, file_path = 'input.js')`፦ የቋሚ `import` ጥሪዎችንና በሊተራል የሚገለጹትን ዳይናሚክ `import()` ይተነትናል፤ `{ rel_li, pkg_li }`ን ይመልሳል፣ ደጋጭነትንም በራሱ ይሰርዛል፣ የ`node:` እና የ`bun:` ውስጣዊ ፕሮቶኮሎችንም ይገድባል
- `bareImportFind(out_dir, skip_name = '')`፦ የግንባታውን ውጤት የሆኑትን `.js` ፋይሎች በደረጃ ይመርምራል፤ ገናም ቁጥጥር የለሹን npm ጥገኝነት `import` ያለውን የመጀመሪያ `[rel, pkg_li]` ይመልሳል፤ ሁሉም ከተወገዱ `null` ይመልሳል

### የስህተት ኮዶች እና ቋሚዎች

ከ `@webc.site/compile/const.js` ውስጥ ይግቡ፦

- የቁጥር ስህተት ኮዶች፦ `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- የሞድ ቋሚዎች፦ `MODE_DEV`፣ `MODE_PROD`፣ `IDENT_RE`

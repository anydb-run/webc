# @webc.site/compile

OXCን በመጠቀም JSን ያብራሉ፣ eslint-scopeን በመጠቀም የግቤ ባይንዲንጎችን ይለያሉ፣ MagicStringንም በመጠቀም የመነሻ ኮድን ያስተካክላሉ እና የመነሻ ካርታ ይፈጥራሉ።

ሦስት ዋና ዋና የማከማቸት ተግባራትን ማጠናቀቅ፦ በክፍሉ ውስጥ ያሉትን `$i18n` ጥሪዎች እንደገና መጻፍ፣ የ`.nt` ትርጉም ግብረ መልእክቶችን በመፈተሽና በማሸግ ወደ ቀለል የሆነ የቋንቋ ጥቅል ማዋል፣ እንዲሁም የመነሻ ኮዱን የአንጻራዊና የሦስተኛ ወገን ፓኬጅ ጥገኝነቶች መመርመር።

## አጠቃቀም

ምሳሌው ከ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) የተወሰደ ነው፦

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
  ['zh', 'ሰላም፣'],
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

## መሳሪያ

### i18nFile

ከ `@webc.site/compile` ይገቡ። ኮምፓይለሩ ከ `$i18n/_.js` በአንጻራዊ ግቤ መንገድ የሚገባውን `$i18n` ይለያል፣ የግቤ አብሪዎችንም ይደግፋል። በውስጣዊ ፈንክሽን ውስጥ ተመሳሳይ ስም ያላቸው ፓራሜትሮች ወይም የአካባቢ ተለዋዋጮች እንደነበሩ ይቆያሉ። ማክሮዎች በቀጥታ ብቻ ሊጠሩ ይችላሉ፣ አንድ አሮስ ፈንክሽንም ይቀበላሉ። ማክሮን ለሌላ ተለዋዋጭ ማስገባት፣ ብዙ እውነተኛ አርጉመንቶችን መላክ ወይም የዲስትራክቸር ቅርጽ መጠቀም `ERR_MACRO_ARG`ን ያስነሳል። የፓራሜትር ስሞች በመነሻው ቃላት መዝገበ ቃላት ውስጥ መኖር አለባቸው።

- `i18nFile(code, file_path, root, from_lang, options)` ውስጥ `code` የሞዱሉ የመነሻ ኮድ ሲሆን፣ `file_path` የሞዱሉ ሙሉ መንገድ፣ `root` የኮምፖነንቱ መሠረታዊ ዳይሬክቶሪ፣ `from_lang` ደግሞ የመነሻ ቋንቋ ነው። `options` `mode`፣ `manifest` እና `demo_manifest`ን ይይዛል፤ `mode` `dev`፣ `prod` ወይም `comp` ሊሆን ይችላል፣ የኋላ ሁለቱም `compileNt` የሚያመነጫቸው ዝርዝሮች ናቸው። ማክሮ ካልተገባ `undefined` ይመልሳል፣ ጠሪውም የመነሻውን ጽሑፍ ይጠብቃል። ማክሮ ከተገኘ በኋላ `{ code, map }` ይመልሳል፤ የነጻ ኮምፖነንት ሁነታ `comp` የመነሻ ካርታ ስለማይፈጥር `map` `null` ነው።
- ኮምፓይለሩ ከአሁኑ ሞዱል ወደ ላይ ወደ `demo/` ወይም ወደ ፕሮጀክቱ መሠረታዊ ዳይሬክቶሪ ድረስ የመነሻውን ቃላት መዝገበ ቃላት ይፈልጋል። የኮምፖነንት መግቢያዎች እና በቅርንጫፍ ዳይሬክቶሪዎች ውስጥ ያሉ ረዳት ሞዱሎችም ተመሳሳይ ደንብን ይከተላሉ።
- ማዳበሪያ ሁነታ `dev` የመነሻውን ቃላት መዝገበ ቃላት በቀጥታ ለመፈተሽ ይጠቀማል፣ በቃላት ስሞች መሠረትም ዲስትራክቸር ያደርጋል፤ ከ `$i18n/dev.js` ውስጥ `i18nDev`ን በራሱ ይገባል። ሞቃት ማዘመን የቃላትን ቅደም ተከተል ሊቀይር ይችላል። `devLangCode` የሚያዳብረው የተጠየቀውን ኮምፖነንትና ቋንቋ ብቻ ነው።
- በምርት ሁነታ የሚጠራው ኮልባክ በመነሻው ቃላት መዝገበ ቃላት ውስጥ ባሉት ቁጥራዊ ኢንዴክሶች መሠረት ዲስትራክቸር ያደርጋል። የ `copy` ኢንዴክስ 0፣ የ `failed` ኢንዴክስ ደግሞ 2 ከሆነ፣ `(failed, copy) => …` የሚለው ኮልባክ `({2:failed,0:copy}) => …` ሆኖ ይዳብራል።
- ምርት ሁነታ `prod` በ `manifest` መሠረት `i18nReg`ን ይፈጥራል፤ በ `demo_manifest` መሠረትም ለመስመር ላይ ማሳያ `i18nDemo`ን ይፈጥራል። የነጻ ኮምፖነንት ሁነታ `comp` የኮምፖነንቱን የራሱ የቋንቋ ጥቅል ለመለየት `i18nComp(import.meta.url, …)`ን ይጠቀማል።

ከ `@webc.site/compile/intl/compile.js` የሚገቡት የቋንቋ ዳቢሪ ረዳት ፈንክሽኖች፦

- `devLangCode(comp_dir, from_lang, lang)`፦ የኮምፖነንቱን የመነሻ ቃላት መዝገበ ቃላትና የተወሰነውን ቋንቋ ቃላት ያንብባል፣ የማዳበሪያ ሁነታ የቋንቋ ጥቅል ሞዱል ኮድንም ይመልሳል። የዒላማው ቋንቋ ካልተገኘ የመነሻውን ቋንቋ እንደ ምትክ ይጠቀማል።
- `compRead(dir, from_lang)`፦ የኮምፖነንቱን ሁሉንም ቋንቋዎች ያንብባል፣ `{ keys, lang_li, fb_li, lang_map }`ንም ይመልሳል፤ የመነሻ ቃላት መዝገበ ቃላት ካልተገኘ `undefined` ይመልሳል። `keys` ከቃላት ስሞች ወደ ቁጥራዊ ኢንዴክሶች የሚያደርግ ማገናኛ ሲሆን፣ `lang_map` ደግሞ ከቋንቋዎች ወደ መዝገበ ቃላት ኦብጀክቶች የሚያደርግ ማገናኛ ነው።

### የነጻ ኮምፖነንት ለቀቂያ

`webc dl` የእያንዳንዱን ኮምፖነንት የራሱ መዝገበ ቃላት በቀጥታ ያንብባል፣ `compAssets`ን እንደገና በመጠቀም የቋንቋ ጥቅሎችን ይፈጥራል፤ ይህም ደራራ ማጥናትንና ከቅርንጫፍ ዳይሬክቶሪዎች ቃላትን ማዋሃድን ይከላከላል።

ከ `@webc.site/compile/pub.js` ውስጥ `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`ን ይገቡ። `code` ለለቀቂያ የሚዘጋጀው የሞዱል የመነሻ ኮድ ሲሆን፣ `comp` የኮምፖነንቱ ስም ነው፤ ካልተጠቀሰ እንደ የጋራ ብሎክ ይቆጠራል፣ `min_css` በ `cssLoad` ጥሪ ውስጥ በቀጥታ የሚካተተው የስታይል ጽሑፍ ሲሆን፣ `svg_hash_li` ደግሞ በሞዱሉ ራስ ላይ መግባት የሚያስፈልጉ የጋራ SVG ሃሽ ዝርዝር ነው። ፈንክሽኑ የተሻሻለውን የመነሻ ኮድ ስትሪንግ ይመልሳል፤ የማውረጃ ስሪቱን አንጻራዊ መንገድ ወደ CDN መንገድ ይቀይራል፣ CSSንና የጋራ SVGዎችን ያስገባል፣ እንዲሁም የተገባውን `i18nComp` ጥሪ ወደ `./i18n/<comp>/` ያመራል።

የኮምፖነንቱ ግሎባል ዲፎልት አቀማመጥ በተመሳሳይ ማጠራቀሪያ ውስጥ ያለው `default.js` ውስጥ ይቆጠባል። `webc dl` ሊጻፍ የሚችል ምንጭ ኮድን ይጠብቃል እና ክፍሎቹን ይሰብስባል፣ `webc pub` ገቢውን ወደ `የኮምፖነንት-ስም.default.js` ይጫኛል፣ ለ `./_.js` እና ለሌሎች ኮምፖነንቶች ያሉ ግምታዊ መግባቶችንም በተመጣጣኝ ይጻፋል።

### የፋይሎችና የገብ መሣሪያዎች

ከ `@webc.site/compile/fs.js` ውስጥ ይግቡ፦

- `posNorm(path_str)`፡ ሁሉንም መንገዶችን ወደ POSIX ቀጥ-ቀስቶ (forward slash) መንገድ ያስተካክላል፤ ባዶ ሰረወት ሲሆን `'.'` ይመልሳል።
- `realDir(path_str)`፡ ሲሙብሊክ ሊንኮችን ከተፈቀደ በኋላ ያለውን ትክክለኛ መጠሪያ መንገድ በመስፋፋት ያስተካክላል፤ መንገዱ ከሌለ ከተፈቀደ በኋላ ያለውን ሙሉ (absolute) መንገድ ይመልሳል።
- `isDir(path_str)`፡ መንገዱ መገኘት እና መጠሪያ መሆን መፈተሽ።
- `isPathIn(parent, child)`፡ `child` በ `parent` ውስጥ መሆን ወይም ከ `parent` ጋር መጠፋፋት መፈተሽ።
- `dirClean(dir)`፡ መጠሪያውን በተመጣጣኝ (recursive) ዘዴ ከወገደ በኋላ ባዶ መጠሪያ ይፍጠራል።
- `fileCopy(src, dst)`፡ ግብ መጠሪያ (parent directory) ይፍጠራል እና ፋይሉን ይቅዳል።
- `sha(input, len = 12, enc = 'base64url')`፡ ወረፋ-ተካ (truncated) SHA-256 ማረጋገጫ ይሰላል።
- `csvSplit(li = [])`፡ ኮማ-ተካ ዓይነት ናሙናዎችን በመቅንፋት ድጋፋማ እና ባዶ ነገሮችን ቀሪ በማድረግ ይከፍላል።
- `pkgVerRead(dir, fallback = '0.1.0')`፡ ግብ መጠሪያ ውስጥ ያለው `package.json` ቨርሽን ቁጥር ያነበባል።

ከ `@webc.site/compile/escape.js` ውስጥ `attrEsc(val)`፣ `htmlEsc(val)` እና `xmlEsc(val)` ይመጣሉ፤ በቅድመ-ዋናነት ገጣጭ ዋጋ፣ HTML ጽሕፈት እና XML ጽሕፈት ለማደመዘር (escaping) ይጠቀማሉ። ሦስቱም `&`፣ `<`፣ `>` እና `"` ያደምዘራሉ፤ የመጨረሻ ሁለቱም ቁልፍ ቅጂን (single quote) በቅድመ-ዋናነት `&#39;` እና `&apos;` ያደምዘራሉ።

ከ `@webc.site/compile/type.js` የዓይነት ማወቂያ ፋንክሽኖችን `isStr(val)`፣ `isArr(val)`፣ `isBuf(val)` እና `isObj(val)` ያስገቡ። እነዚህ በኮንስትራክተር አንጻር መሠረታዊ ዓይነቶችን ይወስናሉ፤ `typeof`ን ወይም በተለያዩ realm መካከል ያለውን ምርመራ አይጠቀሙም።

### ማጭስና AST መሣሪያዎች

ከ `@webc.site/compile/scan.js` ውስጥ ይመጣሉ፡

- `dirSubList(dir)`：ማጣጫው ውስጥ ያሉ፣ በስም የተደራጁ፣ በነጠላ እጅገታ የሚጀምሩን ንጥረ-ገጽታዎችን የሚገድቡ የንድፈ-ገጽ ማጣጫዎች ስም ዝርዝር ይመልሳል።
- `walkFiles(dir, skip_name = '')`：በዳግማዊ ዘዴ ማጣጫው ውስጥ ያሉ ሁሉንም የፋይል መጋጠሚያዎችን ይመልሳል፤ በተወሰነ ስም የሚለያዩ የላዕለዋይ ደረጃ ንጥረ-ገጽታዎችን ማለፍ ይቻላል።
- `compScan(ui_root)`：`_.js` ወይም `_.styl` የሚያካትቱ ውድባዊ ማጣጫዎችን ይቀመጣል፣ `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` ዝርዝር ይመልሳል።
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：የውድባዊ እና ተጨማሪ ማጣጫዎች ውስጥ ያሉ ቋንቋ ኮዶችን ያጣራል፣ የተደራጁና ከቁጥብጥብ የተጫፈፈ ዝርዝር ይመልሳል። `comp_li` ያለውን `compScan` ውጤት ለጭማሪ ማስተላለፍ ይቻላል።

ከ`@webc.site/compile/ast.js` ይመጫል፦

- `jsParse(code, file_path = 'input.js', range = false)`፡ oxcን በመጠቀም ESMን ይተነትናል፣ የፕሮግራሙን AST ይመልሳል፤ የሰዋስው ስህተት ሲኖር `[ERR_MACRO_ARG, file_path, message]`ን ይወረወራል።
- `astVisit(program, handlers)`፡ የ oxc `Visitor`ን በመጠቀም ASTን ይጎበኛል፣ `handlers` ደግሞ የኖድ ዓይነቶችን እንደ ቁልፎች ይጠቀማል።

### compileNt

ከ `@webc.site/compile/nt.js` ውስጥ `compileNt` እና `checkNt`ን ያስገቡ። የዳይሬክቶሪ ዝርዝሩ በመጀመሪያው ፓራሜትር ይተላለፋል። እያንዳንዱ ጥሪ ኮንፊግሬሽኑን በራሱ ያነባል፣ ስለዚህ በቅንጅት ኮምፓይል ማድረግ ይቻላል።

`await compileNt(dir_li, options)` በተጠቀሱት ዳይሬክቶሪዎች ስር ያሉትን `i18n/<ቋንቋ>/_.nt` የቃላት ግብዓቶች ይቃኛል፣ እና በ[@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) እና [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) አማካኝነት ወደ ቋንቋ ፓኬጅ ያክማቸዋል፡

- `options`ን ማስወገድ ይቻላል። `cwd` በነባሪ የአሁኑን የሥራ ዳይሬክቶሪ ይወስዳል፣ `from_lang` በነባሪ `zh` ሲሆን `mode` በነባሪ `prod`፣ `suffix` ደግሞ በነባሪ `.js` ነው።
- `accept(dir)` ወደ ዳይሬክቶሪው ከመግባት በፊት ስካን የሚሆን ወይም ማይሆን የሚወስነው ነው። `dict_map`ን በማስገባት ለእያንዳንዱ ዳይሬክቶሪ ተተርጎሙ የቃላት መዝገብ ይቆጠባል፣ በተመሳሳይ የግንባታ ጊዜ ለእንደገና መጠቀም ይቻላል። ሳይቱ ሀብቶችን በመጨረሻዊ ባይቶቻቸው ይሰይማል፤ `suffix: null`ን በማስገባት የመካከለኛ የፋይል ስም ሃሽ ስሌትን ይተዋል።
- በነባሪ ምሳሌዎችን ይዘልቃል። ምሳሌዎችን ለማካተት `include_demo: true`ን፣ ወይም ምሳሌዎቹን ብቻ ለማካከል `demo_only: true`ን ይጠቀሙ። ምሳሌዎችን ብቻ ሲካክሉ የምሳሌ ቃላት መኖር አያስፈልግም፤ በዚህ ጊዜ ባዶ ዝርዝር እና ባዶ የሪሶርስ ዝርዝር ይመለሳል። በሌሎች ሁነታዎች የምንጭ ቃላት ሳይገኙ ስህተት ይለቃል።
- የ ESM ሞዱሎችን ያወጣል፣ እንደ ፍላጎትም የ HTML ማምለጫን ያካትታል። እያንዳንዱ የ `manifest` አባል የክፍል መለያ `id`፣ ከቁልፍ ስም ወደ ኢንዴክስ የሚያዛግድ ካርታ `keys` እና የቋንቋዎች ዝርዝር `lang_li` ይይዛል። ቃላት መዝገቡ የሁሉንም የምንጭ ቋንቋ ቁልፎች በምንጭ ፋይሉ ቅደም ተከተል ይጠብቃል።
- `dev` በክፍል መሠረት የቁልፍ ስሞችን ኦብጀክት ያወጣል፤ በሙቅ ማዘመን ወቅትም አባላትን በማስገባትና በማደራጀት ይደግፋል። `comp` ለገለልተኛ ክፍሎችና ለመስመር ላይ ማሳያዎች በኢንዴክስ የሚነበቡ አሬዎችን ያወጣል። የሁለቱም የፋይል መንገድ `<comp_key>/<lang>.js` ነው።
- `prod` የዋና ክፍሎችን አሬዎች በቋንቋ ያጠቃልላል፤ የ SHA-256ን የመጀመሪያ 12 ቁምፊዎችን በ base64url ቅርጸት እንደ ፋይል ስም ይጠቀማል። የጎደሉ አባላት በራስ-ሰር በምንጭ ቋንቋ ተመልሰው ይሞላሉ፣ እንዲሁም በ `diag_li` ውስጥ ይመዘገባሉ
- `{ manifest, asset_li, diag_li }` ይመልሳል

### checkNt

`await checkNt(dir_li, cwd, from_lang)` የክፍሎችንና የማሳያ ቃላት መዝገቦችን ይመረምራል። የሥራ ማውጫው ከተዘለለ የአሁኑን ማውጫ ይጠቀማል። የምንጭ ቋንቋው ከተዘለለ ሁሉንም ቋንቋዎች ይመረምራል፤ ከተገለጸ ግን ያንን ቋንቋ ብቻ ይመረምራል።

- በእያንዳንዱ የቋንቋ ዳይሬክቶሪ ውስጥ ከአንድ በላይ `_.nt` ፋይል እንዳይኖር ያስገድዳል፣ የቁልፍ ስሞች የመለያ ደንቦችን እንዲከተሉ፣ እሴቶቹም ገለልተኛ ገረጣዎች ወይም የገረጣዎች አረፊተ ነገሮች ብቻ እንዲሆኑ ያደርጋል፤ እንዲሁም የ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ተለዋዋጭ ቦታዎችን ቅቡልነት ይፈትሻል

### ጥገኝነቶችን መመርመርና መፈተሽ

ከ `@webc.site/compile/dep_li.js` ግባ：

- `specScan(code, file_path)` አንጻራዊ መንገድን፣ ሙሉ የሞዱል ስምን፣ አውጪ መኖሩን እና መደበኛ አውጪ መኖሩን ይመልሳል፤ ቀጥተኛ ገቢዎችን፣ እንደገና የሚያውጡ ገቢዎችን፣ እንዲሁም ስትሪንግ ወይም ምትኬ የሌለው ቴምፕሌት በሚጠቀሙ ዳይናሚክ ገቢዎችን ይለይታል።
- `importScan(code, file_path = 'input.js')`፦ የቋሚ `import` ጥሪዎችንና በሊተራል የሚገለጹትን ዳይናሚክ `import()` ይተነትናል፤ `{ rel_li, pkg_li }`ን ይመልሳል፣ ደጋጭነትንም በራሱ ይሰርዛል፣ የ`node:` እና የ`bun:` ውስጣዊ ፕሮቶኮሎችንም ይገድባል

ከ `@webc.site/compile/source.js` `depGraph` እና `depWalk`ን ያስገቡ።

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` የአካባቢያዊ እና የውጭ ክፍሎችን ሥር ዳይሬክቶሪዎችን ይዘረዝራል። `alias_root` `@webc.site/ui/` የሚያመለክተው ዳይሬክቶሪ ነው። ሶፍት ሊንኮች በፕሮጀክቱ ውስጥ ያሉትን ሎጂካዊ መንገዶች ይጠብቃሉ።
- `scan(file)` በእያንዳንዱ ግንባታ አንድ አይነት ፋይልን አንዴ ብቻ ይተነትናል፤ የማጣቀሻ እና የማውጣት መረጃዎችን ይጠብቃል፣ የስንታክስ ዛፉን ይለቃል። `expand(spec, follow)` ምናባዊ ሞዱሎችን እና የፍሬምወርክ አሊያሶች ጋር የተያያዙ ፋይሎችን ሊጨምር ይችላል።
- `dependencies(dir, demo = false, entry_li = [])` ዳይሬክቶሪዎችን እና ተጨማሪ የግቤት ነጥቦችን ይመርምራል፤ ከክፍሎች ዳይሬክቶሪዎች ወደ መካከለኛ መንገዶች የሚሰጥ ማጣቀሻ ይመልሳል። በነባሪ የምርኢት ዳይሬክቶሪዎችን ይዘልላል፤ በግልጽ የተገቡ የምርኢት ፋይሎች ግን በምርመራው ውስጥ ይሳተፋሉ።
- `depWalk` ወደ አዲስ ዳይሬክቶሪ በሚደርስበት ጊዜ `check(dir, chain)`ን ይጠራል። ውጤቶቹ በጥገኝነት ቅደም ተከተል ይደረደራሉ። ምርመራው የቋሚ ግቤትን፣ እንደገና ማውጣትን፣ ዳይናሚክ ግቤትን፣ የሀብት አድራሻዎችን፣ የስታይል እና የሞዴል ማካተቶችን ይሸፍናል። ለማይሆኑ ሊቴራል ዳይናሚክ ግቤቶች በግልጽ ለጊዜ ማስኬያት እንደሚጫኑ መግለጽ ያስፈልጋል።

### የ SVG ሀብት መሣሪያዎች

- `@webc.site/compile/svgDataUrl.js` በነባሪ `svgDataUrl(source)`ን ያወጣል፦ በቀላል SVG ውስጥ ያሉትን ባዶ ቦታዎችና ጥቅሶች ይጨምቃል፤ በ CSS ውስጥ በቀጥታ ሊጻፍ የሚችል `data:image/svg+xml,` አድራሻ ይመልሳል። ጽሑፍ፣ CDATA ወይም የተቀላቀሉ ጥቅሶች ካሉበት የመጀመሪያውን መዋቅር ይጠብቃል።
- `@webc.site/compile/svgShare.js` በነባሪ `svgShare(css_map, share)`ን ያወጣል፦ `css_map` ከሀብት ቁልፎች ወደ CSS ጽሑፍ የሚያዛግድ ካርታ ሲሆን፣ `share(hash, definition, owner_set)` የተካፈለውን SVG ትርጓሜ ሃሽ፣ የ `--w_<hash>` ተለዋዋጭ ትርጓሜ እና ባለቤት የሚሆኑባቸውን የሀብት ቁልፎች ስብስብ ይቀበላል። ትርጓሜው በአንድ ሀብት ውስጥ በተደጋጋሚ ሲጠቀም በዚያው ሀብት የቅጥ አሠራር ሉህ ውስጥ ይቆያል፤ በብዙ ሀብቶች የሚካፈሉ ትርጓሜዎች ግን ለኮልባክ ይሰጣሉ፤ ፋንክሽኑ `css_map`ን በራሱ ቦታ ይለውጣል።

### የስህተት ኮዶች እና ቋሚዎች

ከ `@webc.site/compile/const.js` ውስጥ ይግቡ፦

- የቁጥር ስህተት ኮዶች፦ `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- የሁነታ ቋሚዎች፦ `MODE_DEV`፣ `MODE_COMP`፣ `MODE_PROD`

# @webc.site/compile

OXC ကို JS parse လုပ်ရန် သုံးပြီး၊ eslint-scope ဖြင့် import binding များကို အသိမှတ်ပြုကာ၊ MagicString ဖြင့် source code ကို ပြောင်းလဲရေးသားပြီး source map များကို ဖန်တီးသည်။

အဓိက compile မျိုးသုံးရပ်ကို ပြီးစီးစေသည်- component အတွင်းရှိ `$i18n` ခေါ်ဆိုမှုများကို ပြန်ရေးခြင်း၊ `.nt` ဘာသာပြန်စာလုံးများကို စစ်ဆေးပြီး compact language pack အဖြစ် package လုပ်ခြင်း၊ source code ရှိ relative နှင့် third-party package dependency များကို scan လုပ်ခြင်း။

## အသုံးပြုနည်း

နမူနာသည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) မှ ရယူထားသည်-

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
  ['zh', 'မင်္ဂလာ၊'],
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

## API

### i18nFile

`@webc.site/compile` မှ import လုပ်ပါ။ compiler သည် `$i18n/_.js` မှ relative import လုပ်ထားသော `$i18n` ကို အသိမှတ်ပြုပြီး import alias များကို support လုပ်သည်။ inner function ထဲတွင် အမည်တူ parameter သို့မဟုတ် local variable များကို မပြောင်းလဲဘဲ ကိုယ်ပိုင်အခြေပေါ် ထားရှိသည်။ macro သည် direct call လုပ်၍ arrow function တစ်ခုတည်းကို accept လုပ်သည်သာ ဖြစ်သည်။ macro ကို အခြား variable ထဲသို့ assign လုပ်ခြင်း၊ argument များစွာ ပေးသွင်းခြင်း သို့မဟုတ် destructuring parameter သုံးခြင်းတို့သည် `ERR_MACRO_ARG` ကို trigger လုပ်စေသည်။ parameter အမည်များသည် source dictionary တွင် ပါဝင်ရမည်။

- `i18nFile(code, file_path, root, from_lang, options)` တွင် `code` သည် module source code ဖြစ်ပြီး၊ `file_path` သည် module ၏ absolute path ဖြစ်သည်၊ `root` သည် component root directory ဖြစ်ပြီး၊ `from_lang` သည် source language ဖြစ်သည်။ `options` တွင် `mode`၊ `manifest` နှင့် `demo_manifest` ပါဝင်ပြီး၊ `mode` သည် `dev`၊ `prod` သို့မဟုတ် `comp` ဖြစ်နိုင်သည်၊ နောက်နှစ်ခုသည် `compileNt` မှ ဖန်တီးထားသော manifest များဖြစ်သည်။ macro import မပါဝင်လျှင် `undefined` ကို return လုပ်ပြီး caller သည် original text ကို ထိန်းသိမ်းသည်။ macro ကို နှိမ့်မိပါက `{ code, map }` ကို return လုပ်ပြီး၊ standalone component mode `comp` တွင် source map မဖန်တီးပါ၊ `map` သည် `null` ဖြစ်သည်။
- compiler သည် current module မှ အပေါ်သို့ source dictionary ကို ရှာဖွေပြီး `demo/` သို့မဟုတ် project root directory အထိ ဆက်ရှာသည်။ component entry နှင့် subdirectory ထဲရှိ helper module များသည် အတူတူပင် rule ကို လိုက်နာသည်။
- dev mode `dev` တွင် source dictionary ကို တိုက်ရိုက်သုံး၍ key name များကို validate လုပ်ပြီး၊ key name ဖြင့် destructuring လုပ်ကာ၊ `$i18n/dev.js` မှ `i18nDev` ကို အလိုအလျောက် import လုပ်သည်။ hot update တွင် entry စီစဉ်မှုကို adjust လုပ်နိုင်သည်။ `devLangCode` သည် request လုပ်ထားသော component နှင့် language များကိုသာ compile လုပ်သည်။
- production callback သည် source dictionary ၏ numeric index ဖြင့် destructuring လုပ်သည်။ `copy` ၏ index သည် 0၊ `failed` ၏ index သည် 2 ဖြစ်ပါက callback `(failed, copy) => …` ကို `({2:failed,0:copy}) => …` ဟု compile လုပ်သည်။
- Production mode `prod` သည် `manifest` အရ `i18nReg` ကို ဖန်တီးပြီး၊ `demo_manifest` အရ online demo အတွက် `i18nDemo` ကို ဖန်တီးသည်။ Standalone component mode `comp` သည် `i18nComp(import.meta.url, …)` ကိုသုံး၍ component ၏ ကိုယ်ပိုင် language pack ကို ဖွေမှားသည်။

`@webc.site/compile/intl/compile.js` မှ ထုတ်ယူသော ဘာသာစကား compile အကူအညီ ဖန်ရှင်များ：

- `devLangCode(comp_dir, from_lang, lang)` — component ၏ source dictionary နှင့် သတ်မှတ်ထားသော language ၏ entries များကို ဖတ်ပြီး development mode language pack module code ကို return လုပ်သည်။ Target language မရှိပါက source language ဖြင့် ပြန်သုံးသည်။
- `compRead(dir, from_lang)`: ကွန်ပုနည်း၏ဘာသာစကားအားလုံးကို ဖတ်ယူပြီး `{ keys, lang_li, fb_li, lang_map }` ပြန်အပ်သည်၊ ပင်မစကားလုံးအပ် မရှိပါက `undefined` ပြန်အပ်သည်။ `keys` သည် key အမည်မှ ဂဏန်း index သို့ mapping ဖစ်ပြီး၊ `lang_map` သည် ဘာသာစကားမှ စကားလုံးအပ် object သို့ mapping ဖစ်သည်။

### သီးခြားအစိတ်အပိုင်း ထုတ်လွှင့်မှု

`webc dl` တွင် ကွန်ပျုန်တစ်ခုစီရဲ့ သဒ္ဒာကို တိုက်ရိုက်ဖတ်ပြီး `compAssets` ကို ပြန်သုံးကာ ဘာသာစကား package မှန်လှုပ်၊ recursive scan လုပ်တာနဲ့ ခေါင်းစဉ်ခွဲမှ ဝေါဟာရများ ရောထွေးဝင်တာ ကာကွယ်သည်။

`@webc.site/compile/pub.js` မှ `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` ကို အတင်းအကျပ်တင်ယူပါ။ `code` သည် ဖြန့်ဝေရန်စိတ်ကြိုက်မော်ဂျူး၏ မူလကုဒ်ဖြစ်ပြီး၊ `comp` သည် ကော်ပိုနန့်အမည်ဖြစ်သည်။ ၎င်းကို မဖော်ပြပါက မျှဝေထားသော ဘလောက်အဖြစ် ကိုင်တွယ်မည်။ `min_css` သည် `cssLoad` ခေါ်ဆိုမှုထဲသို့ တိုက်ရိုက်ထည့်သွင်းမည့် စတိုင်စာသားဖြစ်ပြီး၊ `svg_hash_li` သည် မော်ဂျူး၏အစပိုင်းတွင် အတင်းအကျပ်တင်ယူရမည့် မျှဝေထားသော SVG ဟက်ရှ်စာရင်းဖြစ်သည်။ ဖန်ရှင်က ပြန်လည်ပြင်ဆင်ထားသော မူလကုဒ်စာသားကို ပြန်ပေးမည်။ ၎င်းသည် ဒေါင်းလုဒ်ဗားရှင်း၏ နှိုင်းရလမ်းကြောင်းများကို CDN လမ်းကြောင်းများအဖြစ် ပြောင်းလဲပေးပြီး၊ CSS နှင့် မျှဝေထားသော SVG များကို ထည့်သွင်းပေးမည်။ ထို့ပြင် အတင်းအကျပ်တင်ယူထားသော `i18nComp` ခေါ်ဆိုမှုကို `./i18n/<comp>/` သို့ လမ်းညွှန်ပေးမည်။

ကွန်ပိုနင့်၏ ဂလိုဘယ် default configuration များကို အားလုံး တူညီသော directory ရှိ `default.js` တွင် ချထားသည်။ `webc dl` သည် edit လုပ်နိုင်သော source code ကို ထိန်းသိမ်းပြီး ၎င်း၏ dependency များကို စုဆွဲသည်၊ `webc pub` သည် entry point ကို `组件名.default.js` အဖြစ် publish လုပ်ကာ `./_.js` နှင့် အခြား component များသို့ relative import များကို အလိုအလျောက် rewrite လုပ်သည်။

### ဖိုင်နှင့် type utility များ

`@webc.site/compile/fs.js` မှ import လုပ်သည်-

- `posNorm(path_str)` : POSIX forward slash path အဖြစ် ပေါင်းစပ် ပြောင်းလဲသည်၊ empty string ဆိုပါက `'.'` ပြန်သည်။
- `realDir(path_str)` : symbolic link ကို resolve ပြီးနောက် ပင်မ directory path ကို ပြန်သည်၊ path မရှိလျှင် resolve ပြီးသော absolute path ကို ပြန်သည်။
- `isDir(path_str)` : path ရှိမရှိ၊ directory ဖြစ်မဖြစ် စစ်ဆေးသည်။
- `isPathIn(parent, child)` : `child` သည် `parent` ထဲတွင် ရှိမရှိ သို့မဟုတ် `parent` နှင့် တူညီမရှိ စစ်ဆေးသည်။
- `dirClean(dir)` : directory ကို recursively delete လုပ်ပြီး ပြန်လည် empty directory ကို ဖန်တီးသည်။
- `fileCopy(src, dst)` : target parent directory ကို ဖန်တီးပြီး file ကို copy လုပ်သည်။
- `sha(input, len = 12, enc = 'base64url')` : truncated SHA-256 digest ကို တွက်ချက်သည်။
- `csvSplit(li = [])` : comma ဖြင့် သတ်မှတ်ထားပြီး duplicate ကင်း၊ empty ကင်း parameter list ကို ခွဲခြားသည်။
- `pkgVerRead(dir, fallback = '0.1.0')` : target directory ထဲက `package.json` မှ version number ကို ဖတ်သည်။

`@webc.site/compile/escape.js` မှ `attrEsc(val)`၊ `htmlEsc(val)` နှင့် `xmlEsc(val)` ကို import လုပ်သည်။ အစဉ်လိုက် attribute value၊ HTML text နှင့် XML text escape အတွက် သုံးသည်။ သုံးခုလုံး `&`၊ `<`၊ `>` နှင့် `"` ကို escape လုပ်ပြီး၊ ပြီးဆုံးသော နှစ်ခုသည် single quote ကို `&#39;` နှင့် `&apos;` အဖြစ် escape လုပ်သည်။

`@webc.site/compile/type.js` မှ type check function များ `isStr(val)`၊ `isArr(val)`၊ `isBuf(val)`၊ `isU8(val)` နှင့် `isObj(val)` ကို import လုပ်သည်။ constructor function အရ basic type များကို ခွဲခြားပြုစုပြီး `typeof` သို့မဟုတ် cross-realm check မသုံးပါ။

### Scan နှင့် AST utility များ

`@webc.site/compile/scan.js` မှ import များ -

- `dirSubList(dir)`：ဖိုင်လှည့်အောက်ရှိ ဖိုင်လှည့်ငယ်များ၏ အမည်စာရင်းကို ပြန်ပေးသည် (အမည်အလိုက် စီ၊ အမှတ်ဖြင့် စတင်သော အရာများကို ချန်လှပ်ထားသည်)။
- `walkFiles(dir, skip_name = '')`：ဖိုင်လှည့်အောက်ရှိ ဖိုင်လမ်းကြောင်းအားလုံးကို ပြန်လည်ရှာဖွေပြီး ပြန်ပေးသည်။ သတ်မှတ်ထားသော အမည်ရှိ အထွတ်အထိပ်အရာများကို ချန်လှပ်နိုင်သည်။
- `compScan(ui_root)`：`_.js` သို့မဟုတ် `_.styl` ပါဝင်သော ကော်ပိုနန့်ဖိုင်လှည့်များကို ရှာဖွေပြီး `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` စာရင်းကို ပြန်ပေးသည်။
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：ကော်ပိုနန့်များနှင့် အပိုဖိုင်လှည့်များရှိ ဘာသာစကားကုဒ်များကို ပေါင်းစပ်ပြီး စီထား၊ ထပ်တလဲလဲဖယ်ရှားထားသော စာရင်းကို ပြန်ပေးသည်။ `comp_li` တွင် ရှိပြီးသား `compScan` ရလဒ်ကို ပြန်လည်အသုံးပြုရန် ပေးစွပ်နိုင်သည်။

`@webc.site/compile/ast.js` မှ တင်သွင်းသည်：

- `jsParse(code, file_path = 'input.js', range = false)`：oxc ဖြင့် ESM ကို ဖတ်ရှုပြီး ပရိုဂရမ် AST ကို ပြန်ပေးသည်။ ဝါကျအမှားရှိပါက `[ERR_MACRO_ARG, file_path, message]` ကို ပစ်ခတ်သည်။
- `astVisit(program, handlers)`：oxc `Visitor` ဖြင့် AST ကို လှည့်ပတ်ဖတ်ရှုသည်။ `handlers` သည် နိုဒ်အမျိုးအစားများကို အချက်အဖြစ် သတ်မှတ်ထားသည်။

### compileNt

`@webc.site/compile/nt.js` မှ `compileNt` နှင့် `checkNt` တို့ကို တင်သွင်းသည်။ ဖိုင်လှည့်စာရင်းကို ပထမပါရာမီတာတွင် ထည့်သည်။ ခေါ်ဆိုမှုတစ်ခုစီတွင် ကိုယ်ပိုင်ချိန်ညှိမှုကို ဖတ်ရှုသဖြင့် တစ်ပြိုင်နက် ဖွဲ့စည်းနိုင်သည်။

`await compileNt(dir_li, options)` သည် သတ်မှတ်ထားသော ဖိုင်လှည့်များအောက်ရှိ `i18n/<ဘာသာစကား>/_.nt` စာလုံးများကို ရှာဖွေပြီး [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) နှင့် [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) တို့ဖြင့် ဘာသာစကားပါက်များအဖြစ် ဖွဲ့စည်းသည်：

- `options` ကို ချန်လှပ်နိုင်သည်။ `cwd` သည် ယေဘုယျအားဖြင့် လက်ရှိလုပ်ငန်းဖိုင်လှည့်ကို ယူသည်၊ `from_lang` သည် `zh` ဖြစ်ပြီး၊ `mode` သည် `prod` ဖြစ်ကာ `suffix` သည် `.js` ဖြစ်သည်။
- ယေဘုယျအားဖြင့် နမူနာများကို ချန်လှပ်ထားသည်။ `include_demo: true` ဖြင့် နမူနာများကို ထည့်သွင်းနိုင်ပြီး `demo_only: true` ဖြင့် နမူနာများကိုသာ ဖွဲ့စည်းနိုင်သည်။ နမူနာများကိုသာ ဖွဲ့စည်းသည့်အခါ နမူနာစာလုံး မရှိပါက စာရင်းအလွတ်နှင့် အရင်းအမြစ်စာရင်းအလွတ်ကို ပြန်ပေးသည်။ အခြားပုံစံများတွင် မူလစာလုံး မတွေ့ပါက အမှားပေးသည်။
- ESM မော်ဂျူးများကို ထုတ်ပေးပြီး လိုအပ်သည့်အခါ HTML အထူးသင်္ကေတပြောင်းပြုပြင်မှုကို အတွင်းပိုင်းတွင် ထည့်သွင်းထားသည်။ `manifest` အပိုင်းတစ်ခုစီတွင် ကော်ပိုနန့်နံပါတ် `id`၊ အမည်မှ အညွှန်းအထိ မြေပုံ `keys` နှင့် ဘာသာစကားစာရင်း `lang_li` ပါဝင်သည်။ စာလုံးများတွင် မူလဘာသာစကားအမည်အားလုံးကို ထိန်းသိမ်းပြီး မူလဖိုင်အစဉ်အလိုက် စီထားသည်။
- `dev` က အစိတ်အပိုင်းအလိုက် key object များကို output ပေးပြီး hot update အစဉ်တွင် item များကို ထည့်သွင်းခြင်းနှင့် အစဉ်ပြန်စီခြင်းကို ထောက်ပံ့သည်။ `comp` သည် သီးခြားအစိတ်အပိုင်းနှင့် အွန်လိုင်း demo များအတွက် index ဖြင့်ဖတ်ရယူသော array ကို output ပေးသည်။ နှစ်ခုစလုံး၏ file path သည် `<comp_key>/<lang>.js` ဖြစ်သည်။
- `prod` က ဘာသာစကားအလိုက် အဓိကအစိတ်အပိုင်း array များကို စုစည်းပြီး SHA-256 ၏ ပထမ 12 ခုကို base64url ဖြင့် filename အဖြစ် အသုံးပြုသည်။ မရှိသော item များကို source language fallback ဖြင့် အလိုအလျောက်ဖြည့်ပြီး `diag_li` တွင် မှတ်တမ်းတင်သည်။
- `{ manifest, asset_li, diag_li }` ကို ပြန်ပေးသည်

### checkNt

`await checkNt(dir_li, cwd, from_lang)` သည် အစိတ်အပိုင်းနှင့် demo စာကဏ္ဍများကို စစ်ဆေးသည်။ working directory ကိုချန်လှပ်ထားပါက လက်ရှိ directory ကို အသုံးပြုသည်။ source language ကိုချန်လှပ်ထားပါက ဘာသာစကားအားလုံးကို စစ်ဆေးပြီး သတ်မှတ်ထားပါက ထိုဘာသာစကားကိုသာ စစ်ဆေးသည်။

- ဘာသာစကား directory တစ်ခုစီတွင် `_.nt` ဖိုင်တစ်ခုသာ ရှိနိုင်ကြောင်း၊ key အမည်များသည် identifier standard နှင့် ကိုက်ညီကြောင်း၊ value များသည် string သို့မဟုတ် string array သာ ဖြစ်နိုင်ကြောင်း အတင်းအကျပ် စစ်ဆေးပြီး [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variable slot များ၏ တရားဝင်မှုကိုလည်း စစ်ဆေးသည်

### အမှီအခိုများ ရှာဖွေစစ်ဆေးခြင်း

`@webc.site/compile/dep_li.js` မှ ထည့်သွင်းရန်：

- `pkgNameOf(spec)`: module specifier မှ package name ကို ဆွဲထုတ်ပြီး scoped package များကို `@scope/name` အတိုင်း ထိန်းသိမ်းသည်။
- `importScan(code, file_path = 'input.js')`：စတေးတစ် `import` များနှင့် စာလုံးအဖြင့်ရေးသားထားသော ဒိုင်းနမစ် `import()` များကို ဖတ်ဖွင့်ပြီး `{ rel_li, pkg_li }` ကို ပြန်ပေးသည်။ အလိုအလျောက် ထပ်တလဲလဲများကို ဖယ်ရှားကာ `node:` နှင့် `bun:` တို့ကဲ့သို့သော အတွင်းပိုင်းပရိုတိုကောများကို ဖြတ်တောက်ပေးသည်
- `bareImportFind(out_dir, skip_name = '', allow_set = null)`: build output များရှိ `.js` များကို recursively scan ပြီး bare npm package import များ ဆက်ပါဝင်နေသော ပထမဆုံး `[rel, pkg_li]` ကို ပြန်ပေးသည်။ အားလုံးဖယ်ရှားပြီးသွားပါက `null` ပြန်ပေးသည်။ `skip_name` သည် သတ်မှတ်ထားသော name ရှိ top-level item များကို skip ပြီး `allow_set` ထဲရှိ package name များကို ကျန်ရှိမှုအဖြစ် မရေတွက်ပေ။
- `bareImportAssert(out_dir, err_code, skip_name = '', allow_set = null)`: `bareImportFind` ကို ခေါ်ဆိုပြီး ကျန်ရှိမှုတွေ့ရှိပါက `[err_code, message]` ကို throw လုပ်သည်။

### SVG resource tools

- `@webc.site/compile/svgDataUrl.js` သည် default export အဖြစ် `svgDataUrl(source)` ကို ပေးသည်: ရိုးရှင်းသော SVG များ၏ whitespace နှင့် quote များကို compress ပြီး CSS တွင် တိုက်ရိုက်ရေးသွင်းနိုင်သော `data:image/svg+xml,` address ကို ပြန်ပေးသည်။ text၊ CDATA သို့မဟုတ် mixed quote များပါဝင်ပါက မူလဖွဲ့စည်းပုံကို ထိန်းသိမ်းသည်။
- `@webc.site/compile/svgShare.js` သည် default export အဖြစ် `svgShare(css_map, share)` ကို ပေးသည်: `css_map` သည် resource key မှ CSS text သို့ mapping ဖြစ်ပြီး `share(hash, definition, owner_set)` က shared SVG definition ၏ hash၊ `--w_<hash>` variable definition နှင့် owner resource key set များကို လက်ခံသည်။ resource တစ်ခုတည်း ထပ်ခါတလဲလဲအသုံးပြုပါက ၎င်း၏ own stylesheet ထဲတွင် ဖြစ်ရောက်ပြီး resource အများအပြား shared ဖြစ်သော definition များကို callback သို့ လွှဲသည်။ function သည် `css_map` ကို in-place rewrite လုပ်သည်။

### Error code များနှင့် constant များ

`@webc.site/compile/const.js` မှ import လုပ်သည်-

- numeric error code များ- `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- mode constant များ: `MODE_DEV`၊ `MODE_COMP`၊ `MODE_PROD`

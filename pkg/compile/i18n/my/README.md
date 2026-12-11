# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) နှင့် [magic-string](https://www.npmjs.com/package/magic-string) တို့အပေါ် အခြေခံသော frontend compile-time utility library တစ်ခု။

အဓိက compile မျိုးသုံးရပ်ကို ပြီးစီးစေသည်- component အတွင်းရှိ `$i18n` ခေါ်ဆိုမှုများကို ပြန်ရေးခြင်း၊ `.nt` ဘာသာပြန်စာလုံးများကို စစ်ဆေးပြီး compact language pack အဖြစ် package လုပ်ခြင်း၊ source code ရှိ relative နှင့် third-party package dependency များကို scan လုပ်ခြင်း။

## အသုံးပြုနည်း

နမူနာသည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) မှ ရယူထားသည်-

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

// `$i18n` callback function များကို production state array index access အဖြစ် ပြောင်းလဲပြီး source map ဖန်တီးခြင်း
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// source code မှ relative module path များနှင့် third-party npm package အမည်များကို ထုတ်ယူခြင်း
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ဘာသာစကား package ကို စစ်ဆေးကာ တည်ဆောက်ခြင်း
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: မင်္ဂလာပါ၊ $[name]\n'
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

## API

### i18nTransform

`@webc.site/compile` ၏ default entry မှ export လုပ်ထားသည်၊ signature သည် `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)` ဖြစ်သည်-

- `@webc.site/i18n` မှ ရယူသော `$i18n` import နှင့် call များကို `i18nReg` (production mode) သို့မဟုတ် `i18nDev` (dev mode) အဖြစ် အစားထိုးသည်
- callback သည် arrow function ဖြစ်ရမည်၊ parameter များအားလုံး pure identifier ဖြစ်ရမည်ကို စစ်ဆေးပြီး scope chain အတွင်း မshadow ခံထားရသော parameter reference များကို ဘေးကင်းစွာ ပြန်ရေးသည် (`{ hello }` -> `{ hello: _l[0] }` ကဲ့သို့ object shorthand property expansion ကို ထောက်ပံ့သည်)
- `{ code, map, changed }` ကို ပြန်ပေးသည်။ `$i18n` မပါဝင်ပါက `changed: false` ဖြင့် မူလအတိုင်း ပြန်ပေးသည်

### သီးခြား component package ပြောင်းလဲမှု

`@webc.site/compile` ၏ default entry မှ ထပ်မံ export လုပ်ထားသည်-

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`- `$i18n(...)` ကို သီးခြား ESM runtime call `i18nComp(import.meta.url, ...)` အဖြစ် ပြန်ရေးသည်
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`- ပထမအဆင့်ထုတ်လုပ်မှုရှိ `cssLoad` နှင့် `../` relative import များကို release root directory structure အဖြစ် ပြန်ရေးပြီး minified CSS နှင့် deduplicated `./svg/<hash>.js` reference များကို ထည့်သွင်းကာ `./i18n/<comp>/` ကို redirect လုပ်သည်

### ကိရိယာနှင့် ဗားရှင်း ဖတ်ရှုခြင်း

`@webc.site/compile/fs.js` မှ import လုပ်သည်-

- `posNorm(path_str)`- POSIX forward-slash path အဖြစ် တစ်သမတ်တည်း ပြောင်းလဲခြင်း
- `realDir(path_str)`- symlink များကို resolve ပြီးနောက်ရှိ တကယ့် directory path ကို ပုံမှန်ပြုခြင်း
- `isDir(path_str)`- path သည် တည်ရှိပြီး directory ဖြစ်ကြောင်း စစ်ဆေးခြင်း
- `sha(input, len = 12, enc = 'base64url')`：ချိတ်တွတ်ထားသော SHA-256 ချုပ်ချုပ်ချက်ကို တွက်ချက်ခြင်း
- `csvSplit(li)`：ကော်မာဖြင့်ခွဲထားသော ပါရာမီတာစာရင်းကို ခွဲထုတ်ပြီး ထပ်တလဲလဲနှင့် အလွတ်များကို ဖယ်ရှားခြင်း
- `pkgVerRead(dir, fallback = '0.1.0')`：ရည်ရွယ်ထားသော ဒိုင်ရက်တိုရီအောက်ရှိ `package.json` ၏ ဗားရှင်းနံပါတ်ကို ဖတ်ရှုခြင်း

### compileNt

`@webc.site/compile/nt.js` မှ import လုပ်ပြီး သတ်မှတ် directory အတွင်းရှိ `i18n/<ဘာသာစကား>/_.nt` စာလုံးများကို scan လုပ်ကာ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) နှင့် [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) တို့ဖြင့် language pack အဖြစ် compile လုပ်သည်-

- ကွန်ဖစ် `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` ကို လက်ခံသည်
- မူလတင်းပို့ ESM အာရေးနှင့် အမြှောက်ဖန်ရှင် မော်ဂျူးများကို ထုတ်ပေးပြီး လိုအပ်ပါက အလွန်ရိုးရှင်းသော HTML ဖြစ်ပုံပြင်ခြင်းကို အတွင်းပိုင်းတွင် ထည့်သွင်းပေးသည်။ `manifest` အပိုင်းတစ်ခုစီတွင် `lang_li` ကိုလည်း တွဲဖက်မှတ်တမ်းတင်သည်
- ဖွံ့ဖြိုးရေးအခြေအနေ သို့မဟုတ် `demo_only` မုဒ်တွင် `<comp_key>/<lang>.js` အတိုင်း အသီးသီးသော ကော်ပိုနန့်/ပြသမှုပါကက်များကို ထုတ်ပေးသည်။ ထုတ်လုပ်မှုအခြေအနေတွင် ဘာသာစကားအလိုက် အဓိကကော်ပိုနန့်များကို စုစည်းပြီး SHA-256 ၏ အရှေ့ပိုင်း ဂဏန်း ၁၂ ခု base64url ကို ဖိုင်အမည်အဖြစ် အသုံးပြုသည်။ မရှိသော အပိုင်းများကို မူလဘာသာစကားဖြင့် အလိုအလျောက် ပြန်လည်ဖြည့်စွက်ပြီး `diag_li` တွင် မှတ်တမ်းတင်သည်
- `{ manifest, asset_li, diag_li }` ကို ပြန်ပေးသည်

### checkNt

`@webc.site/compile/nt.js` မှ import လုပ်ပြီး static structure နှင့် syntax ကို ကြိုတင်စစ်ဆေးသည်-

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` config ကို လက်ခံသည်
- ဘာသာစကား directory တစ်ခုစီတွင် `_.nt` ဖိုင်တစ်ခုသာ ရှိနိုင်ကြောင်း၊ key အမည်များသည် identifier standard နှင့် ကိုက်ညီကြောင်း၊ value များသည် string သို့မဟုတ် string array သာ ဖြစ်နိုင်ကြောင်း အတင်းအကျပ် စစ်ဆေးပြီး [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variable slot များ၏ တရားဝင်မှုကိုလည်း စစ်ဆေးသည်

### အမှီအခိုများ ရှာဖွေစစ်ဆေးခြင်း

`@webc.site/compile/deps.js` မှ တင်းပို့ခြင်း-

- `importScan(code, file_path = 'input.js')`：စတေးတစ် `import` များနှင့် စာလုံးအဖြင့်ရေးသားထားသော ဒိုင်းနမစ် `import()` များကို ဖတ်ဖွင့်ပြီး `{ rel_li, pkg_li }` ကို ပြန်ပေးသည်။ အလိုအလျောက် ထပ်တလဲလဲများကို ဖယ်ရှားကာ `node:` နှင့် `bun:` တို့ကဲ့သို့သော အတွင်းပိုင်းပရိုတိုကောများကို ဖြတ်တောက်ပေးသည်
- `bareImportFind(out_dir, skip_name = '')`：တည်ဆောက်မှုရလဒ် `.js` ဖိုင်များကို အလွှာလိုက် ရှာဖွေပြီး နဂါးငွေ့ npm ပါကက်တင်းပို့မှုများ ဆက်လက်ပါဝင်နေသော ပထမဆုံး `[rel, pkg_li]` ကို ပြန်ပေးသည် (အားလုံးဖယ်ရှားပြီးပါက `null` ပြန်ပေးသည်)

### Error code များနှင့် constant များ

`@webc.site/compile/const.js` မှ import လုပ်သည်-

- numeric error code များ- `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- mode ကိန်းသေများ - `MODE_DEV`၊ `MODE_PROD`၊ `IDENT_RE`

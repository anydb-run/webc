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
  "import { $txt } from '@webc.site/web'\n" +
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

// Web ESM နှင့် Lynx JSON language pack များကို စစ်ဆေးပြီး သီးခြား build လုပ်ခြင်း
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
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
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

### File path ကိရိယာများ

`@webc.site/compile/fs.js` မှ import လုပ်သည်-

- `posNorm(path_str)`- POSIX forward-slash path အဖြစ် တစ်သမတ်တည်း ပြောင်းလဲခြင်း
- `realDir(path_str)`- symlink များကို resolve ပြီးနောက်ရှိ တကယ့် directory path ကို ပုံမှန်ပြုခြင်း
- `isDir(path_str)`- path သည် တည်ရှိပြီး directory ဖြစ်ကြောင်း စစ်ဆေးခြင်း

### compileNt

`@webc.site/compile/nt.js` မှ import လုပ်ပြီး သတ်မှတ် directory အတွင်းရှိ `i18n/<ဘာသာစကား>/_.nt` စာလုံးများကို scan လုပ်ကာ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) နှင့် [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) တို့ဖြင့် language pack အဖြစ် compile လုပ်သည်-

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` config ကို လက်ခံသည်
- `target: 'web'` (default export ESM array နှင့် arrow function module များကို output ပြုလုပ်၊ လိုအပ်သည့်အခါ အလွန်ရိုးရှင်းသော HTML escaping ကို built-in ထည့်သွင်း) နှင့် `target: 'lynx'` (compact JSON fragment array များကို output ပြုလုပ်) ကို ထောက်ပံ့သည်
- dev mode တွင် `<comp_key>/<lang>.js` အတိုင်း component package တစ်ခုစီ output ပြုလုပ်သည်။ prod mode တွင် ဘာသာစကားအလိုက် component အားလုံးကို စုစည်းပြီး SHA-256 ၏ ပထမ 12 ဂဏန်း base64url ကို filename အဖြစ် အသုံးပြုသည်။ မရှိသောစာလုံးများကို source language ဖြင့် အလိုအလျောက် fallback ဖြည့်စွက်ပြီး `diag_li` တွင် မှတ်တမ်းတင်သည်
- `{ manifest, asset_li, diag_li }` ကို ပြန်ပေးသည်

### checkNt

`@webc.site/compile/nt.js` မှ import လုပ်ပြီး static structure နှင့် syntax ကို ကြိုတင်စစ်ဆေးသည်-

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` config ကို လက်ခံသည်
- ဘာသာစကား directory တစ်ခုစီတွင် `_.nt` ဖိုင်တစ်ခုသာ ရှိနိုင်ကြောင်း၊ key အမည်များသည် identifier standard နှင့် ကိုက်ညီကြောင်း၊ value များသည် string သို့မဟုတ် string array သာ ဖြစ်နိုင်ကြောင်း အတင်းအကျပ် စစ်ဆေးပြီး [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variable slot များ၏ တရားဝင်မှုကိုလည်း စစ်ဆေးသည်

### importScan

`@webc.site/compile/deps.js` မှ import လုပ်ပြီး `importScan(code, file_path = 'input.js')` သည် static `import` နှင့် literal dynamic `import()` များကို parse လုပ်သည်-

- `{ rel_li, pkg_li }` ကို ပြန်ပေးပြီး အလိုအလျောက် deduplicate လုပ်ကာ `node:` နှင့် `bun:` built-in protocol များကို ဖြတ်တောက်သည်။ `webc add` မှ component dependency များကို recursive ဖြင့် resolve လုပ်ရာနှင့် package အမည်များကို စုဆောင်းရာတွင် အသုံးပြုသည်

### Error code များနှင့် constant များ

`@webc.site/compile/const.js` မှ import လုပ်သည်-

- numeric error code များ- `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- mode နှင့် target constant များ- `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`

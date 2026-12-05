# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ഉം [magic-string](https://www.npmjs.com/package/magic-string) ഉം അടിസ്ഥാനമാക്കിയുള്ള ഫ്രണ്ട്‌എൻഡ് കോംപൈൽ-ടൈം ടൂൾ ലൈബ്രറി.

മൂന്ന് പ്രധാന കോംപൈലേഷൻ ചുമതലകൾ പൂർത്തിയാക്കുന്നു: ഘടകങ്ങളിലെ `$i18n` വിളവുകൾ പുനഃലിഖിക്കുക, `.nt` തർജ്ജുമാ ഘടകങ്ങൾ പരിശോധിച്ച് compact language pack ആയി പാക്കേജ് ചെയ്യുക, സ്രോതസ്സ് കോഡിലെ ആപേക്ഷികവും മൂന്നാം വ്യക്തി പാക്കേജുകളെയും ആശ്രിതത്വങ്ങൾ സ്കാൻ ചെയ്യുക.

## ഉപയോഗം

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)-ൽ നിന്നുള്ള നിർദർശനം:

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

// `$i18n` കാൽബാക്ക് ഫംഗ്ഷനുകളെ പ്രൊഡക്ഷൻ അറേ ഇൻഡക്സ് ആക്സിലേക്കു മാറ്റുക, source map ജനിപ്പിക്കുക
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// സ്രോതസ്സ് കോഡിലെ ആപേക്ഷിക മൊഡ്യൂൾ പാതകളും മൂന്നാം വ്യക്തി npm പാക്കേജ് നാമങ്ങളും എടുക്കുക
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// പരിശോധിച്ച് Web ESM ഉം Lynx JSON language pack-ുകളും പ്രത്യേകമായി build ചെയ്യുക
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ഹലോ, $[name]\n'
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

## ഇന്റർഫേസ്

### i18nTransform

`@webc.site/compile` default entry-യിൽ നിന്ന് export ചെയ്യുന്നു, signature `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-ൽ നിന്നുള്ള `$i18n` import-ുകളും call-ുകളും `i18nReg` (production mode) അല്ലെങ്കിൽ `i18nDev` (development mode) ആയി substitute ചെയ്യുന്നു
- callback arrow function ആയിരിക്കണമെന്ന് വാലിഡേറ്റ് ചെയ്യുന്നു, formal parameters എല്ലാം pure identifiers ആയിരിക്കണം, scope chain-ൽ shadowing-ില്ലാത്ത parameter references-കൾ സുരക്ഷിതമായി rewrite ചെയ്യുന്നു (object shorthand property expansion അനുവദിക്കുന്നു, `{ hello }` -> `{ hello: _l[0] }` പോലുള്ളവ)
- `{ code, map, changed }` return ചെയ്യുന്നു; `$i18n` ഉൾപ്പെടാത്തപ്പോൾ `changed: false` എന്ന് അതേപടി return ചെയ്യുന്നു

### സ്വതന്ത്ര ഘടക ബൻഡിലിംഗ് റൂപാന്തരണം

`@webc.site/compile` default entry-യിൽ നിന്ന് export ചെയ്യുന്നു (മുകളിലെതുപോലെ):

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`-നെ standalone ESM runtime call `i18nComp(import.meta.url, ...)` ആയി rewrite ചെയ്യുന്നു
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: ആദ്യത്തെ step-ന്റെ output-ൽ `cssLoad` ഉം `../` relative imports-ഉം publish root directory structure-ക്കായി rewrite ചെയ്യുന്നു, minified CSS inject ചെയ്യുക, `./svg/<hash>.js` references dedupe ചെയ്യുക, `./i18n/<comp>/` redirect ചെയ്യുക

### ഫയൽ പാത്ത് യൂട്ടിലിറ്റികൾ

`@webc.site/compile/fs.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു:

- `posNorm(path_str)`: POSIX ഫോർവേഡ്-സ്ലാഷ് പാത്തുകളിലേക്ക് ഏകീകൃതമായി മാറ്റുന്നു
- `realDir(path_str)`: സിംലിങ്കുകൾ പരിഹരിച്ച് നോർമലൈസ്ഡ് യഥാർത്ഥ ഡയറക്ടറി പാത്ത് നൽകുന്നു
- `isDir(path_str)`: പാത്ത് അസ്തിത്വമുള്ളതും ഡയറക്ടറിയുമാണെന്ന് പരിശോധിക്കുന്നു

### compileNt

`@webc.site/compile/nt.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു; നിർദ്ദിഷ്ട ഡയറക്ടറികളിലെ `i18n/<ഭാഷ>/_.nt` എൻട്രികളെ സ്കാൻ ചെയ്ത് [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ഉം [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ഉം വഴി ഭാഷാ പാക്കേജുകളായി കംപൈൽ ചെയ്യുന്നു:

- കോൺഫിഗറേഷൻ `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` സ്വീകരിക്കുന്നു
- `target: 'web'` (ഡിഫോൾട്ട്-എക്സ്പോർട്ട് ESM അറേയും ഏറോ-ഫംഗ്ഷൻ മോഡ്യൂളുകളും ഔട്ട്പുട്ട് ചെയ്യുന്നു, ആവശ്യത്തിന് ഘടനാപരമായ കുറച്ച് HTML എസ്കേപ്പിംഗ്) ഉം `target: 'lynx'` (കംപാക്ട് JSON ഫ്രാഗ്മെന്റ് അറേകൾ ഔട്ട്പുട്ട് ചെയ്യുന്നു) ഉം സപ്പോർട്ട് ചെയ്യുന്നു
- ഡെവ് മോഡിൽ `<comp_key>/<lang>.js` എന്ന രീതിയിൽ സിംഗിൾ കോമ്പോണന്റ് പാക്കേജ് ഔട്ട്‌പുട്ട് ചെയ്യുന്നു; പ്രൊഡക്ഷൻ മോഡിൽ ഭാഷവേറോട് എല്ലാ കോമ്പോണന്റുകളും ഒരുമിപ്പിച്ചുകൂട്ടുകയും SHA-256-ന്റെ ആദ്യ 12 അക്ഷരങ്ങൾ base64url ആയി ഫയൽനാമമായി ഉപയോഗിക്കുകയും, നഷ്ടപ്പെട്ട എൻട്രികൾ ഓട്ടോമേറ്റിക്‌ലി സ്രോതസ്സ് ഭാഷയിൽ നിന്ന് ഫിൽ ചെയ്ത് `diag_li`-ൽ രേഖപ്പെടുത്തുകയും ചെയ്യുന്നു
- `{ manifest, asset_li, diag_li }` തിരികെ നൽകുന്നു

### checkNt

`@webc.site/compile/nt.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു; സ്ഥിരഘടനയും സിന്റാക്സിനായുള്ള മുൻ‌പരിശോധന നടത്തുന്നു:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` കോൺഫിഗ് അക്സപ്റ്റ് ചെയ്യുന്നു
- ഓരോ ഭാഷാ ഡയറക്ടറിയിലും പരമാവധി ഒരു `_.nt` ഫയൽ മാത്രമേ ഉണ്ടാകൂ; കീപേരുകൾ ഐഡന്റിഫയർ നോമേഷൻ പാലിക്കുകയും വാല്യൂകൾ സ്ട്രിംഗ് അല്ലെങ്കിൽ സ്ട്രിംഗ് അറേ മാത്രമായി പരിമിതപ്പെടുത്തുകയും ചെയ്യുന്നു; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) വേരിയബിൾ സ്ലോട്ട് വൈധവ്യം പരിശോധിക്കുന്നു

### importScan

`@webc.site/compile/deps.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു; `importScan(code, file_path = 'input.js')` സ്ഥിര `import`-ഉം ലിറ്റ്റൽ ഡൈനാമിക് `import()`-ഉം പാർസ് ചെയ്യുന്നു:

- `{ rel_li, pkg_li }` തിരികെ നൽകുന്നു; ഓട്ടോമേറ്റിക്‌ലി ഡിഡ്യൂപ്ലിക്കേഷൻ നടത്തി `node:` ഉം `bun:` ഇൻബിൽറ്റഡ് പ്രോട്ടോക്കോളുകൾ ഫിൽട്ടർ ചെയ്യുന്നു; `webc add` റെക്കർസീവ് കോമ്പോണന്റ് ഡിപെൻഡൻസി വിശകലനത്തിനും പാക്കേജ് നാമം ശേഖരണത്തിനും ഉപയോഗിക്കുന്നു

### എറർ കോഡുകളും കോൺസ്റ്റന്റുകളും

`@webc.site/compile/const.js`-ൽ നിന്ന് ഇംപോർട്ട് ചെയ്യുന്നു:

- നമ്പറിക് എറർ കോഡുകൾ: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- മോഡും ടാർഗെറ്റും കോൺസ്റ്റന്റുകൾ: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

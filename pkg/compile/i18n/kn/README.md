# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ಮತ್ತು [magic-string](https://www.npmjs.com/package/magic-string) ಆಧಾರದ ಮೇಲೆ ನಿರ್ವಹಿಸುವ ಫ್ರಂಟ್-ಎಂಡ್ ಕಂಪೈಲ್-ಟೈಮ್ ಟೂಲ್‌ಲಿಬ್ರೆರಿ.

ಮೂರು ಮುಖ್ಯ ಕಂಪೈಲೇಶನ್ ಕಾರ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ: ಘಟಕದ ಒಳಗಿನ `$i18n` ಕರೆಗಳನ್ನು ಪುನರ್‌ಲಿಖಿಸುವುದು, `.nt` ಅನುವಾದ ಪದಬಳಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಸಂಕೋಚಿತ ಭಾಷಾ ಪ್ಯಾಕೇಜ್ ಆಗಿ ಪ್ಯಾಕೇಜ್ ಮಾಡುವುದು, ಮೂಲ ಕೋಡಿನ ಸಾಪೇಕ್ಷ ಮತ್ತು ಮೂರನೇ ಪಕ್ಷದ ಪ್ಯಾಕೇಜ್ ಅವಲಂಬನೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು.

## ಬಳಕೆ

ಅಭಿಮಾನ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) ಇಂದ:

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

// $i18n ಕ್ಲಿಕ್‌ಬ್ಯಾಕ್ ಫಲನವನ್ನು ಪ್ರೊಡಕ್ಷನ್ ಸ್ಥಿತಿಯ ಅರೇ ಇಂಡೆಕ್ಸ್ ಆಕ್ಸೆಸ್ ಆಗಿ ಪರಿವರ್ತಿಸಿ ಮತ್ತು source map ಉತ್ಪಾದಿಸಿ
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ಮೂಲ ಕೋಡಿನ ಸಾಪೇಕ್ಷ ಮಾಡ್ಯೂಲ್ ಪಥಗಳನ್ನು ಮತ್ತು ಮೂರನೇ ಪಕ್ಷದ npm ಪ್ಯಾಕೇಜ್ ನಾಮಗಳನ್ನು ತೆಗೆದಹರಿ
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// ಪರಿಶೀಲಿಸಿ ಮತ್ತು Web ESM ಮತ್ತು Lynx JSON ಭಾಷಾ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನಿರ್মাಣ ಮಾಡಿ
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ನಮಸ್ಕಾರ, $[name]\n'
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

## ಇಂಟರ್‌ಫೇಸ್

### i18nTransform

`@webc.site/compile` ನ ಅಲ್ಪ್ತ ಸ್ಥಿತ ಪ್ರವೇಶದಿಂದ ರಫ್ತ, ಸಿಗ್ನೆಚರ್ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` ನಿಂದ ಬರುವ `$i18n` ಆಮದ್ ಮತ್ತು ಕರೆಗಳನ್ನು `i18nReg` (ಪ್ರೊಡಕ್ಷನ್ ಮೋಡ್) ಅಥವಾ `i18nDev` (ಡಿವಲಪ್‌ಮೆಂಟ್ ಮೋಡ್) ಆಗಿ ಬದಲಾಯಿಸಿ
- ಕ್ಲಿಕ್‌ಬ್ಯಾಕ್ ಫಲನವು ಅರೋ ಫಲನವಾಗಿದ್ದು ಫಾರ್ಮಲ್ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಎಲ್ಲಾ ಶುದ್ಧ ಗುರುತುಗಳಾಗಿರಬೇಕು, ಸ್ಕೋಪ್ ಚೇನ್ ಒಳಗೆ ಬಚ್ಚುಬಿಡದ ಪ್ಯಾರಾಮೀಟರ್ ರೆಫರೆನ್ಸ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪುನರ್‌ವರ್ತಿಸಿ (ಔಬ್ಜೆಕ್ಟ್ ಸಂಪೀಕೃತ ಗುಣಲಕ್ಷಣ ವಿಸ್ತರಣೆ ಬೆಂಬಲ, ಉದಾಹರಣೆಗೆ `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` ಮರಳಿಸಿ; `$i18n` ಅಳಸಿಲ್ಲದಿದ್ದಾಗ `changed: false` ಮೂಲ ರೂಪದಲ್ಲಿ ಮರಳಿಸಿ

### ಸ್ವತಂತ್ರ ಘಟಕ ಪ್ಯಾಕೇಜ್ ಪರಿವರ್ತನೆ

ಸಹ `@webc.site/compile` ಅಲ್ಪ್ತ ಸ್ಥಿತ ಪ್ರವೇಶದಿಂದ ರಫ್ತ:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ಅನ್ನು ಸ್ವತಂತ್ರ ESM ರನ್‌ಟೈಮ್ ಕರೆಯಾದ `i18nComp(import.meta.url, ...)` ಆಗಿ ಪುನರ್‌ಲಿಖಿಸಿ
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: ಮೊದಲ ಹಂತದ ಫಲಿತಾಂಶದಲ್ಲಿನ `cssLoad` ಮತ್ತು `../` ಸಾಪೇಕ್ಷ ಆಮದ್‌ಗಳನ್ನು ಪ್ರಕಟಣೆ ಮೂಲ ಡೈರೆಕ್ಟರಿ ರಚನೆಯಾಗಿ ಪುನರ್‌ಲಿಖಿಸಿ, ಸಂಕೋಚಿತ CSS ಮತ್ತು ಡೀ-ಡ್ಯುಪ್ಲಿಕೇಟೆಡ್ `./svg/<hash>.js` ರೆಫರೆನ್ಸ್‌ಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು `./i18n/<comp>/` ಅನ್ನು ಪುನರ್‌ನಿರ್ದೇಶಿಸಿ

### ಫೈಲ್ ಪಥ ಉಪಕರಣಗಳು

`@webc.site/compile/fs.js` ನಿಂದ ಆಮದ್:

- `posNorm(path_str)`: POSIX ಪಛಿಮ ಸ್ಲಾಷ್ ಪಥಕ್ಕೆ ಏಕರೂಪವಾಗಿ ಪರಿವರ್ತಿಸಿ
- `realDir(path_str)`: ಸಿಂಬೋಲ್‌ಲಿಂಕ್ ಪರಿಹರಿಸಿದ ನಂತರದ ನಿಜವಾದ ಡೈರೆಕ್ಟರಿ ಪಥವನ್ನು ನಿಯಮಾತ್ಮಕವಾಗಿ ಪರಿಹರಿಸಿ
- `isDir(path_str)`: ಪಥ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ ಮತ್ತು ಡೈರೆಕ್ಟರಿಯಿದೆಯೆ ಎಂದು ಪರಿಶೀಲಿಸಿ

### compileNt

`@webc.site/compile/nt.js` ನಿಂದ ಆಮದ್, ನಿರ್ದಿಷ್ಟ ಡೈರೆಕ್ಟರಿಯ ಅಡಿಯಲ್ಲಿನ `i18n/<ಭಾಷೆ>/_.nt` ಪದಬಳಿಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಮತ್ತು [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ಮತ್ತು [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ಮೂಲಕ ಭಾಷಾ ಪ್ಯಾಕೇಜ್ ಆಗಿ ಸಂಯೋಜಿಸಿ:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` ಸಂರಚನೆಯನ್ನು ಅಂಗೀಕರಿಸಿ
- `target: 'web'` (ಅಲ್ಪ್ತ ರಫ್ತ ESM ಅರೇ ಮತ್ತು ಅರೋ ಫಲನ ಮಾಡ್ಯೂಲ್ ಅನ್ನು ನಿರ್ಗತಿಸಿ, ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಅತ್ಯಂತ ಸರಳ HTML ಏಸ್ಕ್ಯೇಪ್ ಅನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ) ಮತ್ತು `target: 'lynx'` (ಸಂಕೋಚಿತ JSON ಫ್ರ್ಯಾಕ್ಮೆಂಟ್ ಅರೇ ಅನ್ನು ನಿರ್ಗತಿಸಿ) ಬೆಂಬಲಿಸುತ್ತದೆ
- ಡಿವಲಪ್‌ಮೆಂಟ್ ಸ್ಥಿತಿಯಲ್ಲಿ `<comp_key>/<lang>.js` ಪ್ರಕಾರ ಏಕೈಕ ಘಟಕ ಪ್ಯಾಕೇಜ್ ಅನ್ನು ನಿರ್ಗತಿಸಿ; ಪ್ರೊಡಕ್ಷನ್ ಸ್ಥಿತಿಯಲ್ಲಿ ಭಾಷೆಯ ಪ್ರಕಾರ ಎಲ್ಲಾ ಘಟಕಗಳನ್ನು ಸಂರೂಪಿಸಿ ಮತ್ತು SHA-256 ನ ಮೊದಲ 12 ಅಕ್ಷರಗಳ base64url ಅನ್ನು ಫೈಲ್ ನಾಮವಾಗಿ ಬಳಸಿ, ಕ್ಷುಣ್ಣ ಪದಬಳಿಗಳಿಗೆ ಸ್ವಯಂ ಮೂಲ ಭಾಷೆಯ ಬ್ಯಾಕ್‌ಫಾಲ್ಟ್‌ನಿಂದ ಭರ್ತಿ ಮಾಡಲಾಗುತ್ತದೆ ಮತ್ತು `diag_li` ನಲ್ಲಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ
- `{ manifest, asset_li, diag_li }` ಮರಳಿಸಿ

### checkNt

`@webc.site/compile/nt.js` ನಿಂದ ಆಮದ್, ಸ್ಥಿರ ರಚನೆ ಮತ್ತು ಸಂಯೋಜನೆ ಮೊದಲ ಪರಿಶೀಲನೆಯನ್ನು ಏರ್ಪಡಿಸಿ:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` ಸಂರಚನೆಯನ್ನು ಅಂಗೀಕರಿಸಿ
- ಪ್ರತಿ ಭಾಷೆ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ ಏಕೈಕ `_.nt` ಫೈಲ್ ಮಾತ್ರ ಅಸ್ತಿತ್ವದಲ್ಲಿರಬೇಕು, ಕೀ ನಾಮಗಳು ಗುರುತು ನಿರ್ದಿಷ್ಟಿಕೆಗೆ ಸಮವಾಗಬೇಕು ಮತ್ತು ಮೌಲ್ಯಗಳು ಕೇವಲ ಸ್ಟ್ರಿಂಗ್ ಅಥವಾ ಸ್ಟ್ರಿಂಗ್ ಅರೇ ಮಾತ್ರ, ಮತ್ತು [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ವೇರಿಯಬಲ್ ಸ್ಲಾಟ್ ಲೆಜಿಟಿಸಿಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ

### importScan

`@webc.site/compile/deps.js` ನಿಂದ ಆಮದ್, `importScan(code, file_path = 'input.js')` ಸ್ಥಿರ `import` ಮತ್ತು ಲಿಟರಲ್ ಡೈನಾಮಿಕ್ `import()` ಅನ್ನು ವಿಶ್ಲೇಷಿಸಿ:

- `{ rel_li, pkg_li }` ಮರಳಿಸಿ, ಸ್ವಯಂ ಡೀ-ಡ್ಯುಪ್ಲಿಕೇಟ್ ಮಾಡಿ ಮತ್ತು `node:` ಮತ್ತು `bun:` ಬಿಲ್ಟ್-ಇನ್ ಪ್ರೊಟೊಕಾಲ್‌ಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ, `webc add` ಗೆ ರೆಕರ್ಸಿವ್ ಘಟಕ ಅವಲಂಬನೆ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಪ್ಯಾಕೇಜ್ ನಾಮಗಳ ಸಂಗ್ರಹಣೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ

### ದೋಷ ಕೋಡ್‌ಗಳು ಮತ್ತು ಸ್ಥಿರಾಂಕಗಳು

`@webc.site/compile/const.js` ನಿಂದ ಆಮದ್:

- ಸಂಖ್ಯಾತ್ಮಕ ದೋಷ ಕೋಡ್‌ಗಳು: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- ಮೋಡ್ ಮತ್ತು ಟಾರ್ಗೆಟ್ ಸ್ಥಿರಾಂಕಗಳು: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`

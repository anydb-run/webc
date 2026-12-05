# @webc.site/compile

Isang frontend tool library para sa compile-time processing na nakabase sa [oxc-parser](https://www.npmjs.com/package/oxc-parser) at [magic-string](https://www.npmjs.com/package/magic-string).

Kumukumpleto ng tatlong pangunahing gawain sa compilation: muling pagsulat ng mga tawag sa `$i18n` sa loob ng mga component, pag-verify at pag-package ng mga `.nt` translation entry para maging compact na language pack, at pag-scan sa mga relative at third-party package dependency ng source code.

## Gamitin

Demo mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// I-convert ang $i18n callback function sa production-ready na array index access, at bumuo ng source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Kunin ang relative module path ng source code at ang pangalan ng third-party npm package
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// I-validate at i-build nang hiwalay ang mga language pack para sa Web ESM at Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    hello: Hello, $[name]\n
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

## Interface

### i18nTransform

Ine-export mula sa default entry point ng `@webc.site/compile`, na may signature na `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Palitan ang pag-import at pag-tawag ng `$i18n` mula sa `@webc.site/i18n` sa `i18nReg` (production mode) o `i18nDev` (development mode)
- Ang validation callback ay dapat isang arrow function at ang lahat ng formals nito ay dapat purong identifier; ligtas na isusulat muli ang mga parameter reference sa loob ng scope chain nang hindi naitatabon ang mga ito (sinusuportahan ang object shorthand property expansion tulad ng `{ hello }` -> `{ hello: _l[0] }`)
- Ibabalik ang `{ code, map, changed }`; kung hindi kasama ang `$i18n`, ibabalik nang buo ang `changed: false`

### Pag-convert at pag-package ng mga independent component

Katulad ng pag-export mula sa default entry point ng `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Palitan ang `$i18n(...)` ng isang hiwalay na ESM runtime call na `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：Baguhin ang `cssLoad` at `../` relative import mula sa produkto ng unang hakbang upang maging istruktura ng root directory ng release, i-inject ang compressed CSS at de-duplicated na `./svg/<hash>.js` reference, at i-redirect ang `./i18n/<comp>/`

### Mga tool para sa file path

Import mula sa `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: I-standardize at i-convert sa POSIX na path na may positibong slash
- `realDir(path_str)`: I-normalize at i-resolve ang tunay na directory path pagkatapos ng symbolic link
- `isDir(path_str)`: Suriin kung umiiral ang path at ito ay isang directory

### compileNt

Import mula sa `@webc.site/compile/nt.js`, i-scan ang mga entry sa `i18n/<wika>/_.nt` sa loob ng tinukoy na directory, at i-compile ang mga ito bilang language package gamit ang [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) at [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Tumatanggap ng configuration na `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Sinusuportahan ang `target: 'web'` (mag-output ng default-exported ESM array at arrow function module, na may minimal na built-in HTML escaping kung kinakailangan) at `target: 'lynx'` (mag-output ng compact na JSON fragment array)
- Sa development mode, mag-output ng isang component package bawat isa ayon sa `<comp_key>/<lang>.js`; sa production mode, pagsamahin ang lahat ng component ayon sa wika at gamitin ang unang 12 character ng SHA-256 base64url bilang filename. Kung may kulang na entry, awtomatikong gamitin ang source language bilang fallback at itala ito sa `diag_li`
- Ibalik ang `{ manifest, asset_li, diag_li }`

### checkNt

Import mula sa `@webc.site/compile/nt.js`, isagawa ang pre-check sa static na istruktura at syntax:

- Tumatanggap ng configuration na `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Pilitin na sa bawat language directory ay mayroong isang `_.nt` file lamang, ang mga key name ay sumusunod sa identifier specification at ang mga value ay limitado sa string o string array lamang, at i-validate ang legalidad ng mga variable slot ng [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Import mula sa `@webc.site/compile/deps.js`, ang `importScan(code, file_path = 'input.js')` ay i-parse ang static na `import` at literal dynamic na `import()`:

- Ibalik ang `{ rel_li, pkg_li }`, awtomatikong alisin ang duplicates at i-filter ang mga built-in protocol na `node:` at `bun:`, para sa recursive na pag-parse ng mga component dependency at pangangailangan ng package name gamit ang `webc add`

### Mga error code at constant

Import mula sa `@webc.site/compile/const.js`:

- Mga numeric error code: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Mga constant para sa mode at target: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`

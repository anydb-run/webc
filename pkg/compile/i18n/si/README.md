# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) සහ [magic-string](https://www.npmjs.com/package/magic-string) මත පදනම් වූ ෆ්‍රොන්ට්-එන්ඩ් කේතන කාලීන මෙවලම් පුස්තකාලයක්.

ප්‍රධාන කේතන කාර්යයන් තුනක් සම්පූර්ණ කරයි: සංරචක තුළ ඇති `$i18n` කැල් කිරීම් නැවත ලිවීම, `.nt` පරිවර්තන පද පරීක්ෂා කර සංක්ෂිප්ත භාෂා පැකේජ ලෙස පැකේජ කිරීම, සහ මූල කේතයේ සාපේක්ෂ හා තෙවන-පාර්ශ්ව පැකේජ අනුයෝජන ස්කෑන් කිරීම.

## භාවිතය

ප්‍රදර්ශනය [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) සිට ලබා ගෙන ඇත:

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

// $i18n ප්‍රතිචාර ශ්‍රිතය නිෂ්පාදන තත්ත්වයේ ඇරේ අංක ප්‍රවේශයක් බවට පරිවර්තනය කර, source map එකක් නිර්මාණය කරයි
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// මූල කේතයේ සාපේක්ෂ මොඩියුල් මාර්ග සහ තෙවන-පාර්ශ්ව npm පැකේජ නම් අවහිමි කරයි
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// පරීක්ෂා කර Web ESM සහ Lynx JSON භාෂා පැකේජ වෙන වෙනම නිර්මාණය කරයි
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ආයුබෝන්, $[name]\n'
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

## අතුරුමුහුණත

### i18nTransform

`@webc.site/compile` හි ඩිෆෝල්ට් ප්‍රවේශයෙන් අපනයනය වන අතර, අත්සන `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)` වේ:

- `@webc.site/i18n` වෙතින් ආයාත් කරන `$i18n` ආයාත් සහ කැල් කිරීම් `i18nReg` (නිෂ්පාදන මෝඩය) හෝ `i18nDev` (සංවර්ධන මෝඩය) වෙත ප්‍රතිස්ථාපනය කරයි
- ප්‍රතිචාර ශ්‍රිතය අනිවාර්යයෙන්ම අරෝ ශ්‍රිතයක් විය යුතු අතර, එහි පරාමිති සියල්ලම පිරිසිදු හඳුනාගැනීම් විය යුතුයි; ව්‍යාප්ති දාමය තුළ සැඟවුණු නොවූ පරාමිති යොමු ආරක්ෂිතව නැවත ලියයි (`{ hello }` -> `{ hello: _l[0] }` වැනි වස්තු සංක්ෂිප්ත ගුණාංග ප්‍රසාරණයට සහාය දක්වයි)
- `{ code, map, changed }` ආපසු ලබා දෙයි; `$i18n` සම්බන්ධ නොවන්නේ නම් `changed: false` සහිතව මුල් අගයම ආපසු ලබා දෙයි

### ස්වාධීන සංරචක පැකේජ පරිවර්තනය

එලෙසම `@webc.site/compile` හි ඩිෆෝල්ට් ප්‍රවේශයෙන් අපනයනය වේ:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ස්වාධීන ESM රන්-ටයිම් කැල් කිරීමක් වන `i18nComp(import.meta.url, ...)` වෙත නැවත ලියයි
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: පළමු පියවරේ නිෂ්පාදනයේ ඇති `cssLoad` සහ `../` සාපේක්ෂ ආයාත් ප්‍රකාශනයේ මූල ඩිරෙක්ටරි ව්‍යුහයට නැවත ලියයි; සංක්ෂිප්ත CSS සහ ද්විත්ව ඉවත් කළ `./svg/<hash>.js` යොමු ඇතුළත් කර, `./i18n/<comp>/` වෙත යළි යොමු කරයි

### ගොනු මාර්ග මෙවලම්

`@webc.site/compile/fs.js` වෙතින් ආයාත් කරයි:

- `posNorm(path_str)`: POSIX ඉදිරි-ඇළ (/) මාර්ග බවට ඒකාකෘතික කරයි
- `realDir(path_str)`: සංකේතාත්මක සබැඳි විසඳා සැබෑ ඩිරෙක්ටරි මාර්ගය සම්මත කරයි
- `isDir(path_str)`: මාර්ගය පවතින්නේද, ඩිරෙක්ටරියක්ද යන්න තීරණය කරයි

### compileNt

`@webc.site/compile/nt.js` වෙතින් ආයාත් කරයි; නිර්ණය කළ ඩිරෙක්ටරියක ඇති `i18n/<භාෂාව>/_.nt` පද ස්කෑන් කර, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) සහ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) භාවිතයෙන් භාෂා පැකේජ බවට කේතනය කරයි:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` වින්‍යාසය පිළිගනී
- `target: 'web'` (ඩිෆෝල්ට් අපනයනය ESM අරේ සහ අරෝ ශ්‍රිත මොඩියුල්; අවශ්‍යතාව අනුව අති-සරල HTML එස්කේප් ඇතුළත්) සහ `target: 'lynx'` (සංක්ෂිප්ත JSON කැබලි අරේ) දෙකටම සහාය දක්වයි
- සංවර්ධන තත්ත්වයේදී `<comp_key>/<lang>.js` අනුව එක් සංරචක පැකේජයක් නිකුත් කරයි; නිෂ්පාදන තත්ත්වයේදී සියලු සංරචක භාෂාව අනුව එක්රැස් කර, SHA-256 හි පළමු අංක 12 base64url නම් ලෙස භාවිත කරයි; අඩු පද සඳහා මූල භාෂාවෙන් පසුබැසීමේ අගයන් ස්වයංක්‍රීයව පුරවා, `diag_li` තුළ සටහන් කරයි
- `{ manifest, asset_li, diag_li }` ආපසු ලබා දෙයි

### checkNt

`@webc.site/compile/nt.js` වෙතින් ආයාත් කරයි; ස්ථිතික ව්‍යුහය සහ ව්‍යාකරණ පූර්ව පරීක්ෂාව සිදු කරයි:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` වින්‍යාසය පිළිගනී
- සෑම භාෂා ඩිරෙක්ටරියක් තුළ එක් `_.nt` ගොනුවක් පමණක් තිබිය යුතු අතර, යතුරු නම් හඳුනාගැනීමේ ප්‍රමිතීන්ට අනුකූල විය යුතු අතර, අගයන් ව්‍යාජ හෝ ව්‍යාජ අරේ විතරක් විය යුතුයි; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) විචල්‍ය ස්ථානවල වලංගුතාවද පරීක්ෂා කරයි

### importScan

`@webc.site/compile/deps.js` වෙතින් ආයාත් කරයි, `importScan(code, file_path = 'input.js')` ස්ථිතික `import` සහ අත්‍යාංශික ගතික `import()` විශ්ලේෂණය කරයි:

- `{ rel_li, pkg_li }` ආපසු ලබා දෙයි; ස්වයංක්‍රීයව ද්විත්ව ඉවත් කර `node:` සහ `bun:` ඇතුළත් ප්‍රොටෝකෝල පෙරළා, `webc add` මඟින් සංරචක අනුයෝජන සහ පැකේජ නම් පුනරාවර්තීව විශ්ලේෂණය කිරීමට භාවිතා කරයි

### දෝෂ කේත සහ නියතයන්

`@webc.site/compile/const.js` වෙතින් ආයාත් කරයි:

- සංඛ්‍යාත්මක දෝෂ කේත: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- මෝඩය සහ ඉලක්ක නියතයන්: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

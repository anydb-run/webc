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
  "import { $txt } from '../dom/_.js'\n" +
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

// වෙබ් ESM භාෂා පැකේජය සත්‍යාපනය කර ගොඩනඟයි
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

### මෙවලම් සහ සංස්කරණ කියවීම

`@webc.site/compile/fs.js` වෙතින් ආයාත් කරයි:

- `posNorm(path_str)`: POSIX ඉදිරි-ඇළ (/) මාර්ග බවට ඒකාකෘතික කරයි
- `realDir(path_str)`: සංකේතාත්මක සබැඳි විසඳා සැබෑ ඩිරෙක්ටරි මාර්ගය සම්මත කරයි
- `isDir(path_str)`: මාර්ගය පවතින්නේද, ඩිරෙක්ටරියක්ද යන්න තීරණය කරයි
- `sha(input, len = 12, enc = 'base64url')`：කෙටි කරන ලද SHA-256 සාරාංශය ගණනය කිරීම
- `csvSplit(li)`：කම්මාල්-විභාජිත පරාමිති ලැයිස්තුවකින් වෙන් කර, නැවත ඇති අගයන් හා හිස් අගයන් ඉවත් කිරීම
- `pkgVerRead(dir, fallback = '0.1.0')`：ලක්ෂිත directory තුළ ඇති `package.json` සංස්කරණ අංකය කියවීම

### compileNt

`@webc.site/compile/nt.js` වෙතින් ආයාත් කරයි; නිර්ණය කළ ඩිරෙක්ටරියක ඇති `i18n/<භාෂාව>/_.nt` පද ස්කෑන් කර, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) සහ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) භාවිතයෙන් භාෂා පැකේජ බවට කේතනය කරයි:

- පිළිගන්නා වින්යාසය `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- පෙර නියමිත ESM array සහ arrow-function module අපනයනය කිරීම; අවශ්‍යතාවය අනුව අවම HTML escape ස්වයංක්‍රීයව ඇතුළත් කිරීම; සෑම `manifest` entry එකටම `lang_li` ද සටහන් කිරීම
- dev තත්ත්වය හෝ `demo_only` mode එකේදී `<comp_key>/<lang>.js` අනුව ස්වායත්ත component/demo package අපනයනය කිරීම; production තත්ත්වයේදී භාෂා අනුව ප්‍රධාන component සාරාංශ කිරීම සහ SHA-256 හි පළමු අකුරු 12 base64url ලෙස ගොනු නාමය ලෙස භාවිත කිරීම; අඩු ඇතුළත් කිරීම් ස්වයංක්‍රීයව මූල භාෂාවෙන් fallback පිරවීම සහ `diag_li` තුළ සටහන් කිරීම
- `{ manifest, asset_li, diag_li }` ආපසු ලබා දෙයි

### checkNt

`@webc.site/compile/nt.js` වෙතින් ආයාත් කරයි; ස්ථිතික ව්‍යුහය සහ ව්‍යාකරණ පූර්ව පරීක්ෂාව සිදු කරයි:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` වින්‍යාසය පිළිගනී
- සෑම භාෂා ඩිරෙක්ටරියක් තුළ එක් `_.nt` ගොනුවක් පමණක් තිබිය යුතු අතර, යතුරු නම් හඳුනාගැනීමේ ප්‍රමිතීන්ට අනුකූල විය යුතු අතර, අගයන් ව්‍යාජ හෝ ව්‍යාජ අරේ විතරක් විය යුතුයි; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) විචල්‍ය ස්ථානවල වලංගුතාවද පරීක්ෂා කරයි

### පරාපෝෂිත ස්කෑන් සහ පරීක්ෂාව

`@webc.site/compile/deps.js` වෙතින් import කිරීම：

- `importScan(code, file_path = 'input.js')`：static `import` සහ literal dynamic `import()` විශ්ලේෂණය; `{ rel_li, pkg_li }` ආපසු ලබාදීම; ස්වයංක්‍රීයව නැවත ඇති අගයන් ඉවත් කිරීම සහ `node:` හා `bun:` built-in protocol පෙරීම
- `bareImportFind(out_dir, skip_name = '')`：build output `.js` පුනරාවර්තීව ස්කෑන් කිරීම; තවමත් bare npm package import එකක් ඇති පළමු `[rel, pkg_li]` ආපසු ලබාදීම (සියල්ල ඉවත් වූ විට `null` ආපසු ලබාදීම)

### දෝෂ කේත සහ නියතයන්

`@webc.site/compile/const.js` වෙතින් ආයාත් කරයි:

- සංඛ්‍යාත්මක දෝෂ කේත: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- මෝඩ් නියතයන්: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`

# @webc.site/compile

Китоби асбобҳои даврони компилатсияи frontend, ки бар [oxc-parser](https://www.npmjs.com/package/oxc-parser) ва [magic-string](https://www.npmjs.com/package/magic-string) асос ёфтааст.

Се корҳои асосии компилатсияро иҷро мекунад: навиштани дубораи даъватҳои `$i18n` дар дохили компонент, санҷиш ва пакунии ахборҳои тарҷумавии `.nt` ба пайкасти мӯҳи забонӣ, скан кардани вобастагиҳои сарчашма ба модулҳои нисбӣ ва бастаҳои сеюмин ҷониб.

## Истифода

Намудорӣ аз [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Функцияи callback-и $i18n-ро ба дастрасии индексии массиви ҳолати истеҳсолӣ табдил медиҳад ва source map-ро тавлид мекунад
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ҷудокунии роҳҳои нисбии модулҳои сарчашма ва номҳои бастаҳои npm-и сеюмин ҷониб
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Санҷидан ва сохтани бастаи забони Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: салом, $[name]\n'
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

## Интерфейс

### i18nTransform

Аз нуқтаи илмии муқаррарии `@webc.site/compile` содир мешавад, имзо `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Истифода ва даъвати `$i18n` аз `@webc.site/i18n`-ро ба `i18nReg` (режими истеҳсолӣ) ё `i18nDev` (режими пешниҳод) иваз мекунад
- Санҷиш мекунад, ки callback бояд функсияи arrow бошад ва ҳамаи параметрҳои шаклӣ аломатҳои сода бошанд; истинодҳое, ки дар зинҷири scope пинҳон нашудаанд, бо бехатарӣ дубора менависад (дастгирӣ кардани васеъкунии хосияти кӯтоҳи объект, масалан `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }`-ро бармегардонад; агар `$i18n` набошад, бе тағйироти `changed: false` бармегардонад

### Табдили пакунии компненти мустақил

Ҳам аз нуқтаи илмии муқаррарии `@webc.site/compile` содир мешавад:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: даъвати `$i18n(...)`-ро ба даъвати runtime-и ESM-и мустақили `i18nComp(import.meta.url, ...)` дубора менависад
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: `cssLoad` ва истифодаҳои нисбии `../`-ро дар маҳсули қадами якум ба сохтори директори решаи интишор дубора менависад, CSS-и фишурдашуда ва истинодҳои такрорнашудаи `./svg/<hash>.js`-ро ҷойгир мекунад ва `./i18n/<comp>/`-ро ба самти дигар гардониш мекунад

### Хондани абзорҳо ва версияҳо

Аз `@webc.site/compile/fs.js` ворид мешавад:

- `posNorm(path_str)`: ба роҳи POSIX бо косоянкаи мусбат якҷоя табдил медиҳад
- `realDir(path_str)`: роҳи воқеии директориро пас аз ҳалли пайвасти символикӣ мепакунад
- `isDir(path_str)`: муайян мекунад, ки оё роҳ вуҷуд дорад ва директори аст
- `sha(input, len = 12, enc = 'base64url')`: ҳисоб кардани хулосаи кӯтоҳшудаи SHA-256
- `csvSplit(li)`: тақсим кардани рӯйхати параметрҳои бо вергул ҷудошуда, хориҷ кардани такрорҳо ва қиматҳои холӣ
- `pkgVerRead(dir, fallback = '0.1.0')`: хондани рақами версия аз `package.json` дар паҳлуи ҳадаф

### compileNt

Аз `@webc.site/compile/nt.js` ворид мешавад, ахборҳои `i18n/<забон>/_.nt`-ро дар директори муайян скан мекунад ва тавассути [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ва [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ба пайкасти забонӣ компилатсия мекунад:

- Қабули конфигуратсияи `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Ба таври пешфарз массиви ESM ва модули функсияи стрелкагӣ содир мешавад; вобаста ба зарурат, тарҷумаи ҳадди ақали HTML ба таври дохилӣ иҷро мегардад; ҳар як моддаи `manifest` ҳамзамон `lang_li`-ро сабт мекунад
- Дар режими таҳиякорӣ ё `demo_only` файлҳои ҷузъиёти мустақил/бастаҳои намоишӣ бо шакли `<comp_key>/<lang>.js` содир мешаванд; дар режими истеҳсолӣ ҷузъиёти асосӣ мувофиқи забон ҷамъбаст шуда, 12 рамзи аввали SHA-256 бо рамзгузории base64url ҳамчун номи файл истифода мешаванд; моддаҳои нодидашуда ба таври худкор бо забони манбаъ пур карда шуда, ба `diag_li` сабт мегарданд
- `{ manifest, asset_li, diag_li }`-ро бармегардонад

### checkNt

Аз `@webc.site/compile/nt.js` ворид мешавад, санҷиши пешакӣ сохтор ва синтаксисро иҷро мекунад:

- Пасандгирӣ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`-ро қабул мекунад
- Дар ҳар як директори забон ҳадди ақал як файли `_.nt`-ро қатъ мекунад, номи калонҳоро мувофиқи меъёри аломатҳо меафзояд ва қиматҳоро маҳдуд ба қатор ё массиви қаторҳо мекунад, ва дурустии слагҳои тағйирёбандаи [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-ро санҷиш мекунад

### Сканир кардани вобастагиҳо ва санҷиш

Ворид кардан аз `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: таҳлили `import`-ҳои статикӣ ва `import()`-ҳои динамикӣ дар шакли литералӣ; бармегардонад `{ rel_li, pkg_li }`, худкор такрорҳоро хориҷ карда, протоколҳои дохилии `node:` ва `bun:`-ро филтр мекунад
- `bareImportFind(out_dir, skip_name = '')`: скани кардани рекурсивии файлҳои `.js`-и маҳсулоти сохташуда; бармегардонад аввалин `[rel, pkg_li]`-ро, ки ҳанӯз воридкунии бастаи npm-и голро дорад (ҳангоми аз байн бурдани ҳамаашон `null` бармегардонад)

### Кодҳои хато ва доимӣҳо

Аз `@webc.site/compile/const.js` ворид мешавад:

- Кодҳои ададии хато: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Доимии реҷаҳо: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

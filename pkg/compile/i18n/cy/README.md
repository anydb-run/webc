# @webc.site/compile

Llyfrgell offer amser cyfansoddi'r ymyl ymlaen sy'n seiliedig ar [oxc-parser](https://www.npmjs.com/package/oxc-parser) a [magic-string](https://www.npmjs.com/package/magic-string).

Yn cyflawni tair tasg gyfansoddi ganolog: ail-ysgrifio galwadau `$i18n` o fewn cydrannau, gwireddo a phacio eitemau cyfieithiad `.nt` i bâciau iaith grynodedig, a chanfod dibyniaethau modwlau perthnastig a phwysau treifind y ffynhonnell.

## Defnyddio

Mynegiant o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Trosi ffwythiannau ad-dal $i18n i fynediad arweinydd arae yn y modd cynhyrchu, a chreu map ffynhonnell
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Tynnu llwybrau modwl perthnastig y ffynhonnell a enwau pwcyn npm treifind
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Gwireddo ac adeiladu'n wahanol bâciau iaith Web ESM a Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Helo, $[name]\n'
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

## Rhyngwyneb

### i18nTransform

Allgwnodig o'r mewnflwm osbar `@webc.site/compile`, isyniad `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Yn disodli mewnlwyth a galw `$i18n` o `@webc.site/i18n` â `i18nReg` (modd cynhyrchu) neu `i18nDev` (modd datblygu)
- Yn gwireddo bod yr ad-dal yn ffwythiant saeth a bod pob paramedr ffurfiol yn adnabyddur pur, yn ail-ysgrifio cyfeiriadau paramedrau heb eu cluddo'n ddiogel o fewn y gadwyn ystod (yn cefnogi estyniad eiddo syml eitem o beth fel `{ hello }` -> `{ hello: _l[0] }`)
- Yn dychwelyd `{ code, map, changed }`; pan nad yw `$i18n` wedi'i gyfeirio, yn dychwelyd `changed: false` fel y mae

### Trosi pacio cydran annibynnol

Yn cael ei allgwnodi hefyd o'r mewnflwm osbar `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Yn ail-ysgrifio `$i18n(...)` i galw gweithredfa ESM annibynnol `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Yn ail-ysgrifio `cssLoad` a mewnfyrrdd perthnastig `../` yn y nwyddau cyntaf i strwythur gwreiddiol cyhoeddi, yn mewnosod CSS grynodedig a chyfeiriadau `./svg/<hash>.js` wedi'u hynun a chyfeirio `./i18n/<comp>/`

### Offer llwybrau ffeil

Yn cael ei fewnfuddo o `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Yn unffurfio i llwybr gorchwên POSIX
- `realDir(path_str)`: Yn normalizeio llwybr cyfeiriad go iawn ar ôl dadansoddi dolenni arddel
- `isDir(path_str)`: Yn penderfynu a yw llwybr yn bodi ac yn gyfeiriad

### compileNt

Yn cael ei fewnfuddo o `@webc.site/compile/nt.js`, yn canfod eitemau `i18n/<iaith>/_.nt` o fewn cyfeiriad penodol ac yn eu cyfansoddi i bâciau iaith drwy [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Yn derbyn gosodiad `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Yn cefnogi `target: 'web'` (yn allbwn arae ESM â allgwnodiant osbar a modwl ffwythiannau saeth, â throsglwyddiad HTML gwleidyddol wedi'i fewnosod yn ymreolus) a `target: 'lynx'` (yn allbwn arae ddarnion JSON grynodedig)
- Yn y modd datblygu, yn allbwn bâcyn cydran sengl yn ôl `<comp_key>/<lang>.js`; yn y modd cynhyrchu, yn crynhoi pob cydran yn ôl iaith ac yn defnyddio 12 llythyren cyntaf base64url SHA-256 fel enw ffeil, yn awtomatig llenwi eitemau coll gyda throslad iaith ffynhonnell ac yn eu cofnodi yn `diag_li`
- Yn dychwelyd `{ manifest, asset_li, diag_li }`

### checkNt

Yn cael ei fewnfuddo o `@webc.site/compile/nt.js`, yn gweithredu arholiad cyn-gramadegol a strwythurol statig:

- Yn derbyn gosodiad `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Yn gorfodi bod ffeil `_.nt` unigol yn unig o fewn pob cyfeiriad iaith, bod enwau allweddol yn cyfateb i safon adnabyddur a bod gwerthoedd yn rhestri neu arae rhestri yn unig, ac yn gwirio dilysdeb slotiau newidynnyn [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Yn cael ei fewnfuddo o `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` yn dadansoddi `import` statig a `import()` dynamig llythrennol:

- Yn dychwelyd `{ rel_li, pkg_li }`, yn awtomatig gael gwared ar ddyblygion ac yn hollti protocolau mewnol `node:` a `bun:`, ar gyfer dadansoddi dibyniaethau cydrannau arbydus a chasglu enwau pwcyn gan `webc add`

### Codau gwall a chynfyddion

Yn cael eu mewnfuddio o `@webc.site/compile/const.js`:

- Codau gwall rhifol: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Cynfyddion modd a tharged: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

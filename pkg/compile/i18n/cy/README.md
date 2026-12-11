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
  "import { $txt } from '../dom/_.js'\n" +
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

// Gwiriadu a chreu pecynnau iaith Web ESM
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

### Darllen offer a fersiynau

Yn cael ei fewnfuddo o `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Yn unffurfio i llwybr gorchwên POSIX
- `realDir(path_str)`: Yn normalizeio llwybr cyfeiriad go iawn ar ôl dadansoddi dolenni arddel
- `isDir(path_str)`: Yn penderfynu a yw llwybr yn bodi ac yn gyfeiriad
- `sha(input, len = 12, enc = 'base64url')`：cyfrifo crynodroelliad SHA-256 toroledig
- `csvSplit(li)`：rhannu rhestr baramedrau wedi'u gwahanu gan gamau, tynnu ailadroddiadau a gynnwys gwag
- `pkgVerRead(dir, fallback = '0.1.0')`：darllen rhif fersiwn `package.json` yn y cyfeiriadur targed

### compileNt

Yn cael ei fewnfuddo o `@webc.site/compile/nt.js`, yn canfod eitemau `i18n/<iaith>/_.nt` o fewn cyfeiriad penodol ac yn eu cyfansoddi i bâciau iaith drwy [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Derbyn y cyfluniad `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Allbynnu fframwaith ESM sy'n allforio arwyddo a ffwythiannau saeth yn ddiofyn, gyda thrawsnewid HTML syml wedi'i ymgorffori os oes angen; cofnodir `lang_li` ar gyfer pob cofnod `manifest` hefyd
- Yn y modd datblygu neu `demo_only`, allbynnu pecynnau cydrannau/dangosfeydd unigol fel `<comp_key>/<lang>.js`; yn y modd cynhyrchu, crynhoi prif gydrannau yn ôl iaith a defnyddio 12 cymeriad cyntaf SHA-256 mewn base64url fel enw ffeil; os oes cofnodion ar goll, llenwir yn awtomatig yn ôl yr iaith ffynhonnell fel gwrthdaro a chofnodir hyn yn `diag_li`
- Yn dychwelyd `{ manifest, asset_li, diag_li }`

### checkNt

Yn cael ei fewnfuddo o `@webc.site/compile/nt.js`, yn gweithredu arholiad cyn-gramadegol a strwythurol statig:

- Yn derbyn gosodiad `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Yn gorfodi bod ffeil `_.nt` unigol yn unig o fewn pob cyfeiriad iaith, bod enwau allweddol yn cyfateb i safon adnabyddur a bod gwerthoedd yn rhestri neu arae rhestri yn unig, ac yn gwirio dilysdeb slotiau newidynnyn [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Sganio a gwirio dibyniaethau

Mewnforio o `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：dadansoddi `import` sefydlog a `import()` dynamig mewn llythreni, gan ddychwelyd `{ rel_li, pkg_li }`; tynnir ailadroddiadau'n awtomatig a hidlo'r protocolau mewnol `node:` a `bun:`
- `bareImportFind(out_dir, skip_name = '')`：scanio'n ailadroddol ffeiliau `.js` mewn canlyniadau'r broses, a ddychwelyd y `[rel, pkg_li]` cyntaf sy'n dal i gynnwys mewnforio pecyn npm noeth (dychwelyd `null` pan fydd pob un wedi'i ddileu)

### Codau gwall a chynfyddion

Yn cael eu mewnfuddio o `@webc.site/compile/const.js`:

- Codau gwall rhifol: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Cysonion modd: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

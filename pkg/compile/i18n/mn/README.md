# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) болон [magic-string](https://www.npmjs.com/package/magic-string)-д суурилсан фронтендийн компиляцийн үеийн хэрэгслын сан.

Гурван суурь компиляцийн даалгаврыг гүйцэтгэнэ: компонент доторх `$i18n` дуудлагыг хувиргах, `.nt` орчуулгын зурвасуудыг шалгаж нягт хэлний баг болгон багтаах, эх кодын харьцангуй болон гуравдугаар этгээдийн багны хамаарлыг скан хийх.

## Хэрэглэх

Жишээ нь [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)-ээс:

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

// $i18n буцаж олох функцийг үйлдвэрлэлийн горимд цэсгийн дарааллаар хандах болгон хувиргах, мөн source map үүсгэх
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Эх кодын харьцангуй модулийн зам болон гуравдугаар этгээдийн npm багны нэрүүдийг гаргах
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Шалгаж Web ESM болон Lynx JSON хэлний багуудыг тусгаарлан барьцах
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Сайн уу, $[name]\n'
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

## Интерфейс

### i18nTransform

`@webc.site/compile`-ийн суурь оролтын цэгээс экспортлогдох, гариг нь `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-ээс ирсэн `$i18n` импортыг болон дуудлагыг `i18nReg` (үйлдвэрлэлийн горим) эсвэл `i18nDev` (хөгжүүлэх горим)-өөр солих
- Буцаж олох функт нь зөвхөн тухайн функт (arrow function) байх ёстой бөгөөд параметрүүд нь цэвэр ижилдүүрэлтэй байх шаардлагатай, хэрэглээний хөрөөнд аюулгүйгаар бүслэгдээгүй параметрийн заалтыг дахин бичнэ (объектийн товчилсон атрибутын тэлэлтийг дэмжинэ, жишээ нь `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` буцааж өгнө; `$i18n`-д оролцохгүй үед `changed: false`-ийг өөрчлөлгүй буцааж өгнө

### Тусгаар Компонентын баглах хувиргалт

Мөн `@webc.site/compile`-ийн суурь оролтын цэгээс экспортлогддог:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`-ийг тусгаар ESM ажиллагааны дуудлага `i18nComp(import.meta.url, ...)`-гаар хувиргах
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Эхний алхмын үр дүнд `cssLoad` болон `../` харьцангуй импортуудыг pub суурь каталогийн бүтцээр өөрчлөх, шахсан CSS болон давхардлаас зайлсхийсэн `./svg/<hash>.js` заалтуудыг оруулах, `./i18n/<comp>/`-ийг дахин чиглүүлэх

### Файлын замын хэрэгслүүд

`@webc.site/compile/fs.js`-ээс импортлогдох:

- `posNorm(path_str)`: нэгдсэн POSIX эерэг налуу замыг хувиргах
- `realDir(path_str)`: зэрэгцээ холбоог заагласны дараах бодит каталогийн замыг нормализац хийх
- `isDir(path_str)`: зам оршин байгаа бөгөөд каталог эсэхийг шалгах

### compileNt

`@webc.site/compile/nt.js`-ээс импортлогдох, тодорхой каталог дорх `i18n/<хэл>/_.nt` зурвасуудыг скан хийж [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) болон [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-аар хэлний баг болгон компилах:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` тохиргоог хүлээн зэвшигдэг
- `target: 'web'` (суурь экспорт ESM цэс болон тухайн функт модулиг гаргах, шаардлагатай үед маш бага HTML хувиргагыг дотоодгүйлсэн) болон `target: 'lynx'` (нягт JSON өлгий цэс гаргах)-ийг дэмждэг
- Хөгжүүлэх горимд `<comp_key>/<lang>.js`-ээр нэг компонентын баг гаргах; Үйлдвэрлэлийн горимд хэлээр бүх компонентыг нэгтгэн SHA-256-ийн эхний 12 тэмдгийн base64url-ийг файлаар нэр хэрэглэх, дутал зурвасуудыг эх хэлээр автоматаар буцааж бөглөж `diag_li`-д тэмдэглэх
- `{ manifest, asset_li, diag_li }` буцааж өгнө

### checkNt

`@webc.site/compile/nt.js`-ээс импортлогдох, статик бүтэц ба хэлэх дүрмийн урьдчилсан шалгалтыг гүйцэтгэх:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` тохиргоог хүлээн зэвшигдэг
- Хэлний каталог бүрд цорын ганц `_.nt` файл зөвхөн оршин байхыг шаардах, түлхүүрийн нэр ижилдүүрэлтийн дүрмэд нийцэх бөгөөд утга нь зөвхөн задрал эсвэл задралын цэс байх, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) хувьсагчийн зайны зөвлөлийг шалгах

### importScan

`@webc.site/compile/deps.js`-ээс импортлогдох, `importScan(code, file_path = 'input.js')` статик `import` болон ойлболт динамик `import()`-ийг зааглах:

- `{ rel_li, pkg_li }` буцааж өгнө, автоматаар давхардлыг хасах, `node:` болон `bun:` дотоод протоколуудыг хассан, `webc add`-д компонентын хамаарлыг рекурсив зааглах болон багны нэрүүдийг цуглулахад хэрэглэгдэнэ

### Алдааны код болон тогтмолууд

`@webc.site/compile/const.js`-ээс импортлогдох:

- Тоон алдааны кодууд: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Горим болон зорилтын тогтмолууд: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

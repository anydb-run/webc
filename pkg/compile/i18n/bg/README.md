# @webc.site/compile

Библиотека за инструменти за компилиране на фронтенд в компиляционна фаза, базирана на [oxc-parser](https://www.npmjs.com/package/oxc-parser) и [magic-string](https://www.npmjs.com/package/magic-string).

Изпълнява три основни задачи по компилиране: пренаписва извикванията на `$i18n` в компонентите, валидира и пакетира преводните записи от тип `.nt` в компактни езикови пакети и сканира изходния код за относителни и третофасови пакетни зависимости.

## Използване

Демонстрацията е от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Преобразува обратните извиквания на $i18n в достъп по индекс в масив за производствена среда и генерира source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Извлича относителните пътни имена на модули и имената на третофасови npm пакети от изходния код
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Проверка и изграждане на езиков пакет за Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Здравей, $[name]\n'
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

Експортира се от входната точка по подразбиране на `@webc.site/compile`, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Заменете импорта и повиките на `$i18n` от `@webc.site/i18n` с `i18nReg` (режим на производство) или `i18nDev` (режим на разработка)
- Проверете дали обратният звънък е стрелкова функция и всички формални параметри са чисти идентификатори, и безопасно пренапишете незасенчените параметри в рамките на веригата на обхвата (поддържа се съкращено разширение на обектни атрибути като `{ hello }` -> `{ hello: _l[0] }`)
- Връща `{ code, map, changed }`; ако `$i18n` не е засегнат, връща непроменено `changed: false`

### Конвертиране на пакет за самостоятелен компонент

Също експортирано от основния вход на `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: пренаписва `$i18n(...)` в самостоятелно ESM времево извикване `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: пренаписва `cssLoad` и относителните импорти `../` от резултата на първата стъпка в структурата на коренната директория за публикуване, инжектира компресиран CSS и дедуплицирани препратки `./svg/<hash>.js` и пренасочва `./i18n/<comp>/`

### Четене на инструменти и версии

Импортирано от `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: унифицирано превеждане в POSIX път с прям наклонник
- `realDir(path_str)`: нормализирано разрешаване на реалния директориен път след следване на символични връзки
- `isDir(path_str)`: определя дали пътят съществува и е директория
- `sha(input, len = 12, enc = 'base64url')`：изчислява отсечен SHA-256 хеш
- `csvSplit(li)`：разделя списък с параметри, разделени със запетаи, и премахва дубликатите и празните елементи
- `pkgVerRead(dir, fallback = '0.1.0')`：чете версията от `package.json` в целевата директория

### compileNt

Импортирано от `@webc.site/compile/nt.js`, сканира записите `i18n/<език>/_.nt` в посочените директории и ги компилира в езикови пакети чрез [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Приема конфигурация `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Извежда ESM масив и модул с функции-стрелки като основен експорт; при необходимост включва минимално HTML екраниране; всеки елемент на `manifest` записва и `lang_li`
- В режим на разработка или при `demo_only` извежда отделни компоненти/демонстрационни пакети като `<comp_key>/<lang>.js`; в производствен режим обобщава основните компоненти по език и използва първите 12 символа от SHA-256 в base64url като имена на файлове; липсващите записи автоматично се попълват чрез езика по подразбиране и се записват в `diag_li`
- Връща `{ manifest, asset_li, diag_li }`

### checkNt

Импортирано от `@webc.site/compile/nt.js`, изпълнява предварителна проверка на статичната структура и синтакса:

- Приема конфигурация `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Изисква максимум един `_.nt` файл в директорията на всеки език, имената на ключовете да съответстват на конвенцията за идентификатори, а стойностите да са изключително строки или масиви от строки, и валидира допустимостта на променливите слотове на [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Сканиране и проверка на зависимости

Импорт от `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：разпознава статичните `import` и динамичните `import()` в литерален вид, връща `{ rel_li, pkg_li }`, автоматично премахва дубликатите и филтрира вградените протоколи `node:` и `bun:`
- `bareImportFind(out_dir, skip_name = '')`：рекурсивно сканира генерираните `.js` файлове и връща първия `[rel, pkg_li]`, който все още съдържа необработен npm импорт (ако всички са премахнати, връща `null`)

### Кодове за грешки и константи

Импортирано от `@webc.site/compile/const.js`:

- Числови кодове за грешки: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Константи за режими: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

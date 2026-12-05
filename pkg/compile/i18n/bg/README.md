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
  "import { $txt } from '@webc.site/web'\n" +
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

// Валидира и съответно събира езикови пакети за Web ESM и Lynx JSON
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

Експортира се от входната точка по подразбиране на `@webc.site/compile`, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Заменете импорта и повиките на `$i18n` от `@webc.site/i18n` с `i18nReg` (режим на производство) или `i18nDev` (режим на разработка)
- Проверете дали обратният звънък е стрелкова функция и всички формални параметри са чисти идентификатори, и безопасно пренапишете незасенчените параметри в рамките на веригата на обхвата (поддържа се съкращено разширение на обектни атрибути като `{ hello }` -> `{ hello: _l[0] }`)
- Връща `{ code, map, changed }`; ако `$i18n` не е засегнат, връща непроменено `changed: false`

### Конвертиране на пакет за самостоятелен компонент

Също експортирано от основния вход на `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: пренаписва `$i18n(...)` в самостоятелно ESM времево извикване `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: пренаписва `cssLoad` и относителните импорти `../` от резултата на първата стъпка в структурата на коренната директория за публикуване, инжектира компресиран CSS и дедуплицирани препратки `./svg/<hash>.js` и пренасочва `./i18n/<comp>/`

### Инструменти за файлови пътища

Импортирано от `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: унифицирано превеждане в POSIX път с прям наклонник
- `realDir(path_str)`: нормализирано разрешаване на реалния директориен път след следване на символични връзки
- `isDir(path_str)`: определя дали пътят съществува и е директория

### compileNt

Импортирано от `@webc.site/compile/nt.js`, сканира записите `i18n/<език>/_.nt` в посочените директории и ги компилира в езикови пакети чрез [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Приема конфигурация `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Поддържа `target: 'web'` (извежда модул с ESM масив от експорти по подразбиране и стрелкови функции, с вградено минимално HTML екраниране при необходимост) и `target: 'lynx'` (извежда компактен масив от JSON фрагменти)
- В разработъчен режим извежда индивидуален компонентен пакет по `<comp_key>/<lang>.js`; в производствен режим обобщава всички компоненти по език и използва първите 12 знака base64url на SHA-256 като име на файл, липсващите записи се попълват автоматично с fallback на изходния език и се записват в `diag_li`
- Връща `{ manifest, asset_li, diag_li }`

### checkNt

Импортирано от `@webc.site/compile/nt.js`, изпълнява предварителна проверка на статичната структура и синтакса:

- Приема конфигурация `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Изисква максимум един `_.nt` файл в директорията на всеки език, имената на ключовете да съответстват на конвенцията за идентификатори, а стойностите да са изключително строки или масиви от строки, и валидира допустимостта на променливите слотове на [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Импортирано от `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` разпознава статични `import` и литерални динамични `import()`:

- Връща `{ rel_li, pkg_li }`, автоматично дедуплицира и филтрира вградените протоколи `node:` и `bun:`, използвано в `webc add` за рекурсивно разпознаване на зависимостите на компонентите и събиране на имена на пакети

### Кодове за грешки и константи

Импортирано от `@webc.site/compile/const.js`:

- Числови кодове за грешки: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Константи за режим и цел: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

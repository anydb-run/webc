# @webc.site/compile

Фронтенд-библиотека на этапе компиляции на основе [oxc-parser](https://www.npmjs.com/package/oxc-parser) и [magic-string](https://www.npmjs.com/package/magic-string).

Выполняет три ключевые задачи компиляции: переписывание вызовов `$i18n` в компонентах, валидацию и упаковку переводных записей `.nt` в компактные языковые пакеты, сканирование относительных и сторонних зависимостей в исходном коде.

## Использование

Пример из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Преобразует функции обратного вызова $i18n в доступ по индексу массива в режиме продакшена и генерирует source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Извлекает пути к относительным модулям и имена сторонних npm-пакетов из исходного кода
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Проверка и сборка языкового пакета Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Привет, $[name]\n'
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

Экспортируется из корневого входа `@webc.site/compile`, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Заменяет импорты и вызовы `$i18n` из `@webc.site/i18n` на `i18nReg` (режим продакшена) или `i18nDev` (режим разработки)
- Проверяет, что обратный вызов является стрелочной функцией, а все формальные параметры — чистые идентификаторы; безопасно переписывает несраженные ссылки на параметры в цепочке областей видимости (поддерживает расширение сокращённых свойств объекта, например `{ hello }` -> `{ hello: _l[0] }`)
- Возвращает `{ code, map, changed }`; если `$i18n` не задействован, возвращает как есть со значением `changed: false`

### Трансформация для сборки автономного компонента

Также экспортируется из корневого входа `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: переписывает `$i18n(...)` в автономный вызов ESM-рантайма `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: переписывает `cssLoad` и относительные импорты `../` из результата первого шага в структуру корня публикационного каталога, вставляет минифицированный CSS и дедуплицированные ссылки `./svg/<hash>.js`, перенаправляет `./i18n/<comp>/`

### Чтение инструментов и версий

Импортируется из `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: унифицированно преобразует в пути POSIX с прямыми слэшами
- `realDir(path_str)`: нормализует и разрешает реальный путь к каталогу после раскрытия символьных ссылок
- `isDir(path_str)`: проверяет, существует ли путь и является ли он каталогом
- `sha(input, len = 12, enc = 'base64url')`: вычисляет усечённую хэш-сумму SHA-256
- `csvSplit(li)`: разделяет список параметров, разделённых запятыми, и удаляет дубликаты и пустые элементы
- `pkgVerRead(dir, fallback = '0.1.0')`: считывает номер версии из файла `package.json` в указанной директории

### compileNt

Импортируется из `@webc.site/compile/nt.js`, сканирует записи `i18n/<язык>/_.nt` в указанных каталогах и компилирует их в языковые пакеты через [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- принимает конфигурацию `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- по умолчанию выводит массив ESM и модули со стрелочными функциями; при необходимости встраивает минимальное экранирование HTML; для каждой записи `manifest` также указывается `lang_li`
- в режиме разработки или при `demo_only` выводит отдельные компоненты/демонстрационные пакеты по пути `<comp_key>/<lang>.js`; в производственном режиме объединяет основные компоненты по языкам и использует первые 12 символов SHA-256 в кодировке base64url в качестве имени файла; отсутствующие записи автоматически заполняются из исходного языка и добавляются в `diag_li`
- Возвращает `{ manifest, asset_li, diag_li }`

### checkNt

Импортируется из `@webc.site/compile/nt.js`, выполняет предварительную проверку статической структуры и синтаксиса:

- Принимает конфигурацию `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Требует не более одного файла `_.nt` в каталоге каждого языка, имена ключей должны соответствовать конвенциям идентификаторов, значения ограничены строками или массивами строк; также валидирует корректность слотов переменных [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Сканирование и проверка зависимостей

импорт из `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: анализирует статические `import` и динамические `import()` в виде литералов, возвращает `{ rel_li, pkg_li }`; автоматически удаляет дубликаты и фильтрует встроенные протоколы `node:` и `bun:`
- `bareImportFind(out_dir, skip_name = '')`: рекурсивно сканирует сгенерированные `.js`-файлы и возвращает первую пару `[rel, pkg_li]`, в которой всё ещё встречаются импорты необработанных npm-пакетов (при полном устранении возвращает `null`)

### Коды ошибок и константы

Импортируется из `@webc.site/compile/const.js`:

- Числовые коды ошибок: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Константы режимов: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

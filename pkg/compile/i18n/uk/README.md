# @webc.site/compile

Бібліотека фронтенд-інструментів для компілювання, побудована на [oxc-parser](https://www.npmjs.com/package/oxc-parser) та [magic-string](https://www.npmjs.com/package/magic-string).

Виконує три основні завдання компілювання: переписування викликів `$i18n` у компонентах, валідацію та пакування перекладних записів `.nt` у компактний пакет мови, а також сканування відносних і сторонніх залежностей у вихідному коді.

## Використання

Демонстрація з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Перетворює функцію-зворотний виклик $i18n на звернення до масиву за індексом у режимі production і генерує source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Видобуває відносні шляхи модулів та назви сторонніх npm-пакетів з вихідного коду
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Перевірити та зібрати мовний пакет Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Привіт, $[name]\n'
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

## Інтерфейс

### i18nTransform

Експортується з вихідної точки `@webc.site/compile` за замовчуванням, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Замінює імпорт та виклики `$i18n` з `@webc.site/i18n` на `i18nReg` (режим production) або `i18nDev` (режим розробки)
- Перевіряє, що зворотний виклик є функцією-стрілкою, а формальні параметри — чисті ідентифікатори, та безпечно переписує посилання на параметри, які не затінено, у ланцюгу областей видимості (підтримує скорочений розгорт об'єктних атрибутів, наприклад `{ hello }` -> `{ hello: _l[0] }`)
- Повертає `{ code, map, changed }`; якщо `$i18n` не задіяно, повертає незмінно `changed: false`

### Пакування та перетворення незалежних компонентів

Також експортується з вихідної точки `@webc.site/compile` за замовчуванням:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: переписує `$i18n(...)` у незалежний виклик ESM-часу виконання `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: переписує `cssLoad` та відносні імпорти `../` з першого кроку в структуру кореня публікації, вставляє стиснутий CSS та дедупліковані посилання `./svg/<hash>.js`, а також перенаправляє `./i18n/<comp>/`

### Зчитування інструментів і версій

Імпорт з `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: уніфіковано перетворює шлях у формат POSIX з прямими слешами
- `realDir(path_str)`: повертає нормалізований реальний шлях каталогу після розкриття символічних посилань
- `isDir(path_str)`: перевіряє, чи існує шлях і чи є він каталогом
- `sha(input, len = 12, enc = 'base64url')`: обчислює урізаний дайджест SHA-256
- `csvSplit(li)`: розбиває список параметрів, розділених комами, та видаляє дублікати й порожні значення
- `pkgVerRead(dir, fallback = '0.1.0')`: зчитує номер версії з `package.json` у цільовій директорії

### compileNt

Імпорт з `@webc.site/compile/nt.js`, сканує записи `i18n/<мова>/_.nt` у вказаному каталозі та компілює їх у пакет мови за допомогою [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) та [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Приймає конфігурацію `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- За замовчуванням виводить масив ESM із типовим експортом та модулі зі стрілковими функціями; за потреби вбудовує мінімальне екранування HTML; кожен елемент `manifest` одночасно містить `lang_li`
- У режимі розробки або за `demo_only` виводить окремі компоненти/демопакети за шаблоном `<comp_key>/<lang>.js`; у виробничому режимі об'єднує основні компоненти за мовами та використовує перші 12 символів SHA-256 у base64url як назви файлів; відсутні записи автоматично заповнюються даними вихідної мови та додаються до `diag_li`
- Повертає `{ manifest, asset_li, diag_li }`

### checkNt

Імпорт з `@webc.site/compile/nt.js`, виконує попередню перевірку статичної структури та синтаксису:

- Приймає конфігурацію `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Вимагає, щоб у кожному каталозі мови існувало не більше одного файла `_.nt`, назви ключів відповідали нормам ідентифікаторів, а значення були лише рядками або масивами рядків; також перевіряє коректність змінних слотів [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Сканування та перевірка залежностей

Імпортується з `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: аналізує статичні `import` і динамічні `import()` у вигляді літералів, повертає `{ rel_li, pkg_li }`, автоматично видаляє дублікати та фільтрує вбудовані протоколи `node:` і `bun:`
- `bareImportFind(out_dir, skip_name = '')`: рекурсивно сканує результати збірки у форматі `.js` і повертає перше `[rel, pkg_li]`, що все ще містить імпорти необроблених npm-пакетів (якщо всі усунуто — повертає `null`)

### Коды помилок та константи

Імпорт з `@webc.site/compile/const.js`:

- Чисельні коди помилок: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Константи режимів: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

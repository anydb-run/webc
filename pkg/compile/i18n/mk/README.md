# @webc.site/compile

Библиотека за алатки за компилирање на фронтенд во фаза на изработка, заснована врз [oxc-parser](https://www.npmjs.com/package/oxc-parser) и [magic-string](https://www.npmjs.com/package/magic-string).

Извршува три основни задачи на компилирање: ги преписува повиците на `$i18n` во компонентите, ги проверува и спакува преводните записи од типот `.nt` во компактни јазични пакети и ги скенира релативните зависности од изворниот код и зависностите од пакети на трети страни.

## Употреба

Демонстрацијата е преземена од [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Ги претвора повратните функции на `$i18n` во пристап преку индекс на производна низа и генерира source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ги извлекува релативните патеки на модулите и имињата на npm-пакетите на трети страни од изворниот код
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Ги проверува и одделно ги изградува јазичните пакети во формати Web ESM и Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Здраво, $[name]\n'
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

## Интерфејс

### i18nTransform

Се извезува од стандардниот влез на `@webc.site/compile`, со сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Ги заменува увозите и повиците на `$i18n` од `@webc.site/i18n` со `i18nReg` (производен режим) или `i18nDev` (режим за развој)
- Проверува дека повратната функција мора да биде стрелка и дека сите нејзини параметри мора да бидат чисти идентификатори; безбедно ги преписува референците кон параметрите што не се засенчени во синџирот на опсези (ја поддржува кратката нотација за проширување на својствата во објекти, како `{ hello }` -> `{ hello: _l[0] }`)
- Враќа `{ code, map, changed }`; ако нема промени поврзани со `$i18n`, враќа непроменето `changed: false`

### Конверзија и пакување на независни компоненти

Исто така се извезува од стандардниот влез на `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Ги преписува повиците `$i18n(...)` во независни ESM-повици во време на извршување `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Ги преписува `cssLoad` и релативните увози `../` од производот на првиот чекор во структура со корен на објавувањето, ги вметнува компресираните CSS-датотеки и референците `./svg/<hash>.js` без дуплирање, а потоа ги пренасочува `./i18n/<comp>/`

### Алатки за патеки на датотеки

Се увезуваат од `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Конзистентно ги претвора патеките во POSIX-формат со наклонети црти
- `realDir(path_str)`: Ги нормализира и разрешува патеките до реалните директории по симболичните врски
- `isDir(path_str)`: Проверува дали патеката постои и претставува директория

### compileNt

Се увезуваат од `@webc.site/compile/nt.js` и ги скенираат записите `i18n/<јазик>/_.nt` во зададената директория, а потоа ги компилираат во јазични пакети преку [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Прифаќа конфигурација `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Го поддржуваат `target: 'web'` (извезува ESM-низи со стандардно извезување и модули со стрелка, со по потреба вградено минимално HTML-екранирање) и `target: 'lynx'` (извезува компактни низи од JSON-фрагменти)
- Во режим за развој извезува поединечни пакети на компоненти според `<comp_key>/<lang>.js`; во производен режим ги обединува сите компоненти по јазик и користи првите 12 бита од SHA-256 во base64url како имиња на датотеки. Недостасувачките записи автоматски се пополнуваат со преводите од изворниот јазик и се бележат во `diag_li`
- Враќа `{ manifest, asset_li, diag_li }`

### checkNt

Се увезуваат од `@webc.site/compile/nt.js` и извршуваат претходна проверка на статичката структура и синтаксата:

- Прифаќа конфигурација `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- На силува секоја директория на јазик да содржи најмногу една датотека `_.nt`, имената на клучевите да ги исполнуваат правилата за идентификатори, а вредностите да бидат само низи или низи од низи; исто така ја проверува валидноста на променливите слотови на [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Се увезуваат од `@webc.site/compile/deps.js`, а `importScan(code, file_path = 'input.js')` ги анализира статичките `import` и динамичките `import()` во литерална форма:

- Враќа `{ rel_li, pkg_li }`, автоматски ги отстранува дупликатите и ги филтрира вградените протоколи `node:` и `bun:`, за да се користи при рекурзивното анализирање на зависностите на компонентите и собирањето имиња на пакети со `webc add`

### Кодови на грешки и константи

Се увезуваат од `@webc.site/compile/const.js`:

- Бројни кодови на грешки: `ERR_NT_NESTED`(1), `ERR_NT_KEY`(2), `ERR_NT_VAR`(3), `ERR_MACRO_ARG`(4), `ERR_KEY_MISSING`(5), `ERR_NT_MULTI`(6), `ERR_NT_EMPTY`(7)
- Константи за режим и цел: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

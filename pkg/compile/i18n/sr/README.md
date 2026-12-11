# @webc.site/compile

Библиотека алата за компилацију на фронту заснована на [oxc-parser](https://www.npmjs.com/package/oxc-parser) и [magic-string](https://www.npmjs.com/package/magic-string).

Обавља три основна задатка компилације: преписује позиве `$i18n` у компонентама, проверава и спакује преводне записе из `.nt` у компактан језички пакет, и скенира релативне и зависности од пакета трећих страна у изворном коду.

## Коришћење

Демонстрација потиче из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Претвара повратне функције `$i18n` у приступ индекса масива у производном режиму и генерише source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Издваја релативне путеве модула и називе npm пакета трећих страна из изворног кода
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Проверка и изградба језичког пакета за Web ESM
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

## Интерфејс

### i18nTransform

Излази из подразумеване улазне тачке `@webc.site/compile`, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Заменя увоз и позиве `$i18n` из `@webc.site/i18n` са `i18nReg` (производни режим) или `i18nDev` (режим развоја)
- Проверава да повратна функција мора бити стрелчаста функција и да сви формални параметри морају бити чисти идентификатори; безбедно преписује референце параметара које нису засенчене у ланцу области важења (подржава скраћено проширење својстава објекта попут `{ hello }` -> `{ hello: _l[0] }`)
- Враћа `{ code, map, changed }`; ако `$i18n` није присутан, враћа непромењено са `changed: false`

### Конверзија и паковање независних компоненти

Такође излази из подразумеване улазне тачке `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Преписује `$i18n(...)` у независан ESM позив у време извршавања `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Преписује `cssLoad` и релативне увозе `../` из производа првог корака у структуру коренског каталога за објављивање, убацује компримовани CSS и дедупликоване референце `./svg/<hash>.js` и преусмерава `./i18n/<comp>/`

### Читање алата и верзија

Увози се из `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Уједначује путеве на POSIX формат са правим косим цртама
- `realDir(path_str)`: Нормализује стварни пут каталога након разрешавања симболичких линкова
- `isDir(path_str)`: Проверава да ли пут постоји и представља каталог
- `sha(input, len = 12, enc = 'base64url')` — израчунава скраћени SHA-256 хеш
- `csvSplit(li)` — раздваја листу параметара раздвојених зарезима и уклања дупликате и празне вредности
- `pkgVerRead(dir, fallback = '0.1.0')` — чита број верзије из датотеке `package.json` у циљном директоријуму

### compileNt

Увози се из `@webc.site/compile/nt.js`; скенира записе `i18n/<језик>/_.nt` у задатом каталогу и компилира их у језичке пакете помоћу [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Прихвата конфигурацију `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Излаз је подразумевани ESM низ и модули са стреластим функцијама; по потреби укључује минимално екранирање HTML-а; сваки унос у `manifest` истовремено бележи и `lang_li`
- У развојном режиму или режиму `demo_only` излаз су засебне компоненте/демо пакети по обрасцу `<comp_key>/<lang>.js`; у производном режиму главне компоненте се групишу по језику, а назив датотеке је првих 12 знакова SHA-256 хеша у base64url формату; недостајући уноси се аутоматски попуњавају изворним језиком и бележе у `diag_li`
- Враћа `{ manifest, asset_li, diag_li }`

### checkNt

Увози се из `@webc.site/compile/nt.js`; извршава претходну проверу статичке структуре и синтаксе:

- Прихвата конфигурацију `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Наметање правила да у каталогу сваког језика постоји највише један `_.nt` фајл, да називи кључева одговарају спецификацији идентификатора и да вредности могу бити само ниске или масиви ниски, те провера важећности променљивих слотова [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Скенирање и провера зависности

Увоз из `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')` — анализира статичке `import` изјаве и динамичке `import()` у литералима, враћа `{ rel_li, pkg_li }`, аутоматски уклања дупликате и филтрира уграђене протоколе `node:` и `bun:`
- `bareImportFind(out_dir, skip_name = '')` — рекурзивно скенира `.js` датотеке у резултатима изградње и враћа први `[rel, pkg_li]` који и даље садржи увоз npm пакета без префикса (ако су сви уклоњени, враћа `null`)

### Кодови грешака и константе

Увози се из `@webc.site/compile/const.js`:

- Бројчани кодови грешака: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Константе режима: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

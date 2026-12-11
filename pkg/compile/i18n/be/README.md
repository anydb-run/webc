# @webc.site/compile

Інструментальная бібліятэка для фронтэнду на этапе кампіляцыі, заснаваная на [oxc-parser](https://www.npmjs.com/package/oxc-parser) і [magic-string](https://www.npmjs.com/package/magic-string).

Выконвае тры асноўныя задачы кампіляцыі: перапісванне выклікаў `$i18n` у кампанентах, праверка і пакаванне запісаў перакладу `.nt` у кампактныя мовныя пакеты, сканаванне адносных і трэцяахвярніцкіх залежнасцей пакаў у зыходным кодзе.

## Выкарыстанне

Дэманстрацыя з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Пераўтварае зваротныя функцыі `$i18n` у даступ па індыксе масіў у прадукцыйным рэжыме і генеруе source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Вылучае адносныя шляхі да модуляў і назвы npm-пакаў трэціх асобаў са зыходнага коду
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Праверка і стварэнне моўнага пакета Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Добры дзень, $[name]\n'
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

## Інтэрфейс

### i18nTransform

Экспартуецца з пункта па змаўчанні `@webc.site/compile`, подпіс `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Замяняе імпарты і выклікі `$i18n` з `@webc.site/i18n` на `i18nReg` (прадукцыйны рэжым) або `i18nDev` (рэжым разпрацоўкі)
- Валідуе, што зваротная функцыя павінна быць стрэлкавай, а фармальныя параметры — чыстымі ідэнтыфікатарамі; бяспечна перапісвае непакрытыя спасылкі на параметры ў ланцугу абсяг дзеяння (падтрымка скарочаных уласцівасцей аб'ектаў, напрыклад `{ hello }` -> `{ hello: _l[0] }`)
- Вяртае `{ code, map, changed }`; калі `$i18n` не выкарыстоўваецца, вяртае без зменаў з `changed: false`

### Конвертацыя пакавання незалежных кампанентаў

Таксама экспартуецца з пункта па змаўчанні `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: перапісвае `$i18n(...)` у выклік незалежнага ESM-рантайму `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: перапісвае `cssLoad` і адносныя імпарты `../` у выніку першага этапу на структуру коранёвага каталогу публікацыі, унекае сціснуты CSS і дэдупікаваныя спасылкі `./svg/<hash>.js`, пераадрасоўвае `./i18n/<comp>/`

### Чытанне інструментаў і версій

Імпартуецца з `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: пераўтварае ў аднародны шлях POSIX з правай нахіленай (/)
- `realDir(path_str)`: нармалізуе і вырашае сапраўды каталогавы шлях пасля разгортвання сімвалічных спаслак
- `isDir(path_str)`: азначае, ці існуе шлях і ці з'яўляецца ён каталогам
- `sha(input, len = 12, enc = 'base64url')`：вылічвае скарочаную хэш-суму SHA-256
- `csvSplit(li)`：разбівае спіс параметраў, падзеленых коскамі, і выдаляе дублікаты ды пустыя элементы
- `pkgVerRead(dir, fallback = '0.1.0')`：чытае нумар версіі з файла `package.json` у мэтавым каталогу

### compileNt

Імпартуецца з `@webc.site/compile/nt.js`, скануе запісы `i18n/<мова>/_.nt` у зададзеным каталозе і кампілюе іх у мовны пакет праз [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) і [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Прымае канфігурацыю `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Па змаўчанні выводзіць модулі з масівам ESM і стрэлкавымі функцыямі; пры неабходнасці ўбудавана выконвае мінімальнае экранираванне HTML; кожны элемент `manifest` таксама змяшчае `lang_li`
- У рэжыме распрацоўкі або пры ўключаным `demo_only` выводзіць асобныя кампаненты/дэма-пакеты па шляху `<comp_key>/<lang>.js`; у рэжыме прадукцыі зводзіць асноўныя кампаненты паводле моў і выкарыстоўвае першыя 12 сімвалаў SHA-256 у фармаце base64url у якасці назвы файла; адсутныя запісы аўтаматычна запаўняюцца зыходнай мовай і дадаюцца ў `diag_li`
- Вяртае `{ manifest, asset_li, diag_li }`

### checkNt

Імпартуецца з `@webc.site/compile/nt.js`, выконвае статыстычную праверку структуры і сінтаксісу:

- Прымае канфігурацыю `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Абавязвае, каб у кожным каталозе мовы было не больш за адзін файл `_.nt`, імя ключоў адпавядала нарматывам ідэнтыфікатараў, а значэнні абмяжоўваліся радковымі або масівамі радкоў; таксама працуе валідацыя карэктнасці зменных слотаў [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Сканаванне і праверка залежнасцей

Імпартаваць з `@webc.site/compile/deps.js`：

- `importScan(code, file_path = 'input.js')`：аналізуе статычныя `import` і дынамічныя `import()` у выглядзе літаралаў і вяртае `{ rel_li, pkg_li }`; аўтаматычна выдаляе дублікаты і фільтруе ўбудаваныя пратаколы `node:` і `bun:`
- `bareImportFind(out_dir, skip_name = '')`：рэкурсіўна скануе згенераваныя `.js`-файлы і вяртае першыя знойдзеныя `[rel, pkg_li]`, дзе ўсё яшчэ застаюцца імпартаваныя npm-пакеты без шляху (калі ўсе выдалены, вяртае `null`)

### Коды памылак і канстанты

Імпартуецца з `@webc.site/compile/const.js`:

- Лікавыя коды памылак: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Канстанты рэжымаў: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

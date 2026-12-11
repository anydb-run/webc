# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) һәм [magic-string](https://www.npmjs.com/package/magic-string) нигезендә фронт-энд compile вакыты кораллар китапханәсе.

Өч төп compile буынны башкара: компонент эчендәге `$i18n` чакыруларын яңадан язу, `.nt` тәрҗемә сүчләрен тикшереп тыгыз тел пакетына җыю, чыганок кодтагы чагыштырмча һәм өченче тараф пакет бәйләнешләрен сканерлау.

## Куллану

Демо [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) файлыннан:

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

// $i18n callback функциясен production режимында массив индексы буенча мөрәҗәгатькә әйләндерә һәм source map түзеп чыгара
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Чыганок кодтагы чагыштырмча модуль юлларын һәм өченче тараф npm пакет исемнәрен ала
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM тел пакетларын тикләү һәм төзү
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Сәлам, $[name]\n'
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

`@webc.site/compile` төп керү ноктасыннан экспортлана, сигнатура `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` дан `$i18n` импорт һәм чакыруларын `i18nReg` (production режим) яки `i18nDev` (эзләү режим) белән алмаштыра
- callback функциясы стрелка функциясы булырга тиеш һәм барлык параметрлар чиста идентификаторлар булырга тиеш, scope чылбырында яшерелмәгән параметр мөрәҗәгатьләрен имин яңадан яза (объект кыскартылган үзенчәлек киңәйтүләренә дәсти, мәсәлән `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` кайтара; `$i18n` катнашмаганда `changed: false` кайтара

### Мәстәүлек компонент пакетлау әйләндерү

Шулай ук `@webc.site/compile` төп керү ноктасыннан экспортлана:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ны мәстәүлек ESM runtime чакыру `i18nComp(import.meta.url, ...)` итеп яңадан яза
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: беренче адым җитештермәсендәге `cssLoad` һәм `../` чагыштырмча импортларны чыгара root директория структурасына яңадан яза, кысылган CSS һәм дупликатсыз `./svg/<hash>.js` референсларын кертеп `./i18n/<comp>/` redirect ясый

### Кораллар һәм версияләрне уку

`@webc.site/compile/fs.js` дан импортлана:

- `posNorm(path_str)`: бөтен POSIX өрмәк юлларына берләштереп әйләндерә
- `realDir(path_str)`: символлы линкләрне аңлаштырганнан соң чын директория юлын нормальләштерә
- `isDir(path_str)`: юл барлыктамы һәм ул директорияме икәнен ачыклый
- `sha(input, len = 12, enc = 'base64url')`：кисерелгән SHA-256 хэш-йомгагын исәпләү
- `csvSplit(li)`：комалар белән аерылган параметрлар исемлеген бүлү, кабатланган һәм буш элементларны бетерү
- `pkgVerRead(dir, fallback = '0.1.0')`：максат каталогындагы `package.json` файлындагы версия номерын уку

### compileNt

`@webc.site/compile/nt.js` дан импортлана, билгеләнгән директория астындагы `i18n/<төл>/_.nt` сүчләрен сканерлап, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) һәм [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) аша тел пакетына compile итә:

- Кабул ителә: `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` конфигурациясе
- Чыгарылыш: стандарт рәвештә ESM массивы һәм стрелка функциясе модуле экспортлана; ихтыяҗ буенча минималь HTML-билгеләрне кодлау кертелә; һәр `manifest` юнәлешендә шулай ук `lang_li` теркәлә
- Үстерү режимында яки `demo_only` режимында компонентлар/дәреслек пакетлары аерым рәвештә `<comp_key>/<lang>.js` форматында чыгарыла; җитештерү режимында төп компонентлар телләр буенча берләштерелә һәм файл исеменә SHA-256ның беренче 12 символын base64url форматында кулланыла; булмаган кертемнәр автоматик рәвештә чыганак телендәге версия белән тултырыла һәм `diag_li` исемлегенә кертелә
- `{ manifest, asset_li, diag_li }` кайтара

### checkNt

`@webc.site/compile/nt.js` дан импортлана, статик структура һәм синтаксис алдан тикшерүен башкара:

- Конфиг `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` кабул итә
- Әлләр тел директориясендә иң күбе бер `_.nt` файлы булырга тиеш, ачкыч исемнәре идентификатор стандартына туры килергә тиеш һәм кыйммәтләр бары тик символ яки символ массивы булырга тиеш, шулай ук [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) җәдвал урыннарының дөреслеген тикшерә

### Бәйлелекләрне сканерлау һәм тикшерү

`@webc.site/compile/deps.js` файлыннан импортлау:

- `importScan(code, file_path = 'input.js')`：статик `import` һәм литераль динамик `import()` кертемнәрен анализлау; `{ rel_li, pkg_li }` нәтиҗәсен кайтара, автоматик рәвештә кабатланганнарын бетерә һәм `node:` белән `bun:` эчке протоколларын фильтрлый
- `bareImportFind(out_dir, skip_name = '')`：төзү нәтиҗәләрендәге `.js` файлларын рекурсив рәвештә сканерлау; ялангач npm-пакет кертемен саклап калган беренче `[rel, pkg_li]` нәтиҗәсен кайтара (барысы да бетерелгәч `null` кайтара)

### Хата кодлары һәм константалар

`@webc.site/compile/const.js` дан импортлана:

- Сан хата кодлары: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Режим константалары: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`

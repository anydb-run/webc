# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) жана [magic-string](https://www.npmjs.com/package/magic-string) негизинде иштелген фронтенддик компиляциялык куралдар жыйындысы.

Компиляциянын үч негизги тапшырмасын аткарат: компоненттердеги `$i18n` чакырууларын кайра жазуу, `.nt` котормо элементтерин текшерип кысылган тил пакеттерине таңгактоо жана булагындагы салыштырмалуу жана үчүнчү тарап пакеттеринин көз карандылыктарын сканерлөө.

## Колдонуу

Демо [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) файлынан алынган:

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

// $i18n колбэк функциясын өндүрүштүк режимдеги массив индекси аркылуу жеткирүүгө айландырып, source map түзөт
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Булагындагы салыштырмалуу модулдардын жолдорун жана үчүнчү тарап npm пакеттеринин аталыштарын бөлүп алат
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM тил пакетин текшерип, куруу
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Салам, $[name]\n'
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

## Интерфейстер

### i18nTransform

`@webc.site/compile` пакетинин демейки кирүү чекитинен экспорттолот, колдонулушу `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` пакетинен импорттолгон `$i18n` импортторун жана чакырууларын `i18nReg` (өндүрүштүк режим) же `i18nDev` (иштеп чыгуу режим) менен алмаштырат
- Колбэк сөзсүз стрелкалуу функция болуп, анын параметрлери таза идентификаторлордон турарын текшерет жана камтылган параметрлердин шилтемелерин scope чынжырында коопсуз кайра жазат (`{ hello }` -> `{ hello: _l[0] }` сыяктуу объекттин кыскартылган касиеттерин кеңейтүүнү колдойт)
- `{ code, map, changed }` натыйжасын кайтарат; `$i18n` колдонулбаса, өзгөртүүсүз `changed: false` кайтарат

### Ажыратылган компоненттерди таңгактоо жана айландыруу

`@webc.site/compile` пакетинин демейки кирүү чекитинен ушул сыяктуу эле экспорттолот:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` чакырууларын ажыратылган ESM иштетүүчү чөйрөдөгү `i18nComp(import.meta.url, ...)` чакырууларына кайра жазат
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: биринчи кадамдагы натыйжадагы `cssLoad` жана `../` салыштырмалуу импортторун чыгарылыштын түпкү каталогунун түзүмүнө ылайык кайра жазат, кысылган CSS жана кайталанбаган `./svg/<hash>.js` шилтемелерин киргизет, ошондой эле `./i18n/<comp>/` шилтемелерин кайра багыттайт

### Куралдарды жана версияларды окуу

`@webc.site/compile/fs.js` файлынан импорттолот:

- `posNorm(path_str)`: жолду бир калыпка келтирип, POSIX форматындагы оң кыйгач белгилер менен жазат
- `realDir(path_str)`: символикалык шилтемелерди чечмелеп, реалдуу каталогдун жолун нормалдаштырат
- `isDir(path_str)`: жолдун бар экенин жана ал каталог экенин аныктайт
- `sha(input, len = 12, enc = 'base64url')`: кыскартылган SHA-256 хэшин эсептейт
- `csvSplit(li)`: үбөлү менен бөлүнгөн жана кайталануучу же бош элементтери алынып салынган параметрлер тизмесин бөлөт
- `pkgVerRead(dir, fallback = '0.1.0')`: белгиленген каталогдогу `package.json` файлынан версия номерин окуйт

### compileNt

`@webc.site/compile/nt.js` файлынан импорттолот; белгиленген каталогдогу `i18n/<тил>/_.nt` элементтерин сканерлеп, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) жана [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) аркылуу тил пакеттерине компиляциялайт:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` конфигурациясын кабыл алат
- Демейки түрдө ESM массивин жана жебе функциясы модулулуун экспорттоот, зарыл болсо жөнөкөй HTML-эскейпти киргизет; ар бир `manifest` жазуусуна `lang_li` да кошуп белгилейт
- Иштеп чыгуу режиминде же `demo_only` режиминде компоненттерди/демонстрациялык пакеттерди `<comp_key>/<lang>.js` форматында өзүнчө чыгарат; өндүрүш режиминде негизги компоненттерди тил боюнча бириктирип, SHA-256нын алгачкы 12 белгисинин base64url версиясын файл аты катары колдонот; жетишпеген жазуулар автоматтык түрдө баштапкы тилдеги маани менен толтурулуп, `diag_li` тизмесине жазылат
- `{ manifest, asset_li, diag_li }` натыйжасын кайтарат

### checkNt

`@webc.site/compile/nt.js` файлынан импорттолот жана статикалык түзүм менен синтаксистин алдын ала текшерүүсүн жүргүзөт:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` конфигурациясын кабыл алат
- Ар бир тил каталогунда бир гана `_.nt` файлы болушун, ачкычтардын идентификатор стандарттарына ылайыктуу болушун жана маанилердин тек гана сап же саптар массиви болушун талап кылат, ошондой эле [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) өзгөрмөлөрүнүн слотторунун жарактуулугун текшерет

### Көз карандылыктарды сканерлөө жана текшерүү

`@webc.site/compile/deps.js` файлынан импорттоо:

- `importScan(code, file_path = 'input.js')`: статикалык `import` жана литералдык динамикалык `import()` оператордорун талдап, `{ rel_li, pkg_li }` натыйжасын кайтарат; автоматтык түрдө кайталануучуларын алып салып, `node:` жана `bun:` ички протоколдорун чыгарып салат
- `bareImportFind(out_dir, skip_name = '')`: курулган чыгарындылардагы `.js` файлдарын рекурсивдүү сканерлеп, ичинде али да жалаң npm-пакет импортун камтыган биринчи `[rel, pkg_li]` жупун кайтарат (баары алынып салынса, `null` кайтарат)

### Каталардын коддору жана туруктуу маанилер

`@webc.site/compile/const.js` файлынан импорттолот:

- Сандык каталардын коддору: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Режим туруктуу маанилери: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) мен [magic-string](https://www.npmjs.com/package/magic-string) негізінде жасалған алдыңғы жақта компиляция кезіндегі құралдар жинағы.

Үш негізгі компиляция тапсырмасын орындайды: компонент ішіндегі `$i18n` шақыруларын қайта жазу, `.nt` аудару терминдерін тексеріп тығыз тіл пакетіне орау, бастапқы кодтағы салыстырмалы және үшінші жақты пакет тәуелділіктерін сканерлеу.

## Қолдану

Демо [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) файлынан:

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

// $i18n қайтарымдық функциясын өндірістік режимде массив индексіне қол жеткізуге айналдырып, source map жасайды
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Бастапқы кодтан салыстырмалы модуль жолдарын және үшінші жақты npm пакет атауларын бөліп алады
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM және Lynx JSON тіл пакеттерін жеке тексеріп құрастырады
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Сәлем, $[name]\n'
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

`@webc.site/compile` негізгі кіру нүктесінен экспортталынады, сигнатура – `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-нан келетін `$i18n` импорттарын және шақыруларын `i18nReg` (өндірістік режим) немесе `i18nDev` (дамыту режимі) алмастырады
- Қайтарымдық функция стрелкалық функция болуы және барлық параметрлер таза идентификатор болуы керектігін тексереді; қаму тізбегінде бастыралмаған параметр сілтемесін қауіпсіз қайта жазады (объектінің қысқартылған қасиет кеңейтімдерін қолдайды, мысалы `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` қайтарады; `$i18n` тигіспегенде бастапқы күйінде `changed: false` ретінде қайтарады

### Тәуелсіз компонентті орау түрлендіруі

Сол `@webc.site/compile` негізгі кіру нүктесінен экспортталынады:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`-ды тәуелсіз ESM орын орындау шақыруы `i18nComp(import.meta.url, ...)` ретінде қайта жазады
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: бірінші кезең нәтижесіндегі `cssLoad` және `../` салыстырмалы импорттарды жайлау түбір қатырмасы құрылымына қайта жазады, сығылған CSS және қайталанбаған `./svg/<hash>.js` сілтемесін енгізіп, `./i18n/<comp>/`-ге қайта бағыттайды

### Файл жолдар құралдары

`@webc.site/compile/fs.js`-тен импортталады:

- `posNorm(path_str)`: POSIX оң слеш жолына бірыңғаю айналдырады
- `realDir(path_str)`: симболдық сілтемелерді шешкеннен кейінгі нақты бұрамша жолын нормалайды
- `isDir(path_str)`: жолдың бар екенін және бұрамша екенін анықтайды

### compileNt

`@webc.site/compile/nt.js`-тен импортталады, белгілі бір бұрамшадағы `i18n/<тіл>/_.nt` терминдерін сканерлеп, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) және [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) арқылы тіл пакетіне компиляциялайды:

- Конфигурация қабылдайды: `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- `target: 'web'` (дефолтты экспорт ESM массиві мен стрелкалық функция модулін шығарады, қажет болғанда минималды HTML эскаптығын іске қосады) және `target: 'lynx'` (тығыз JSON бөліктер массивін шығарады) қолдамақ
- Дамыту режимінде `<comp_key>/<lang>.js` бойынша жекелей компонент пакеті шығарылады; өндірістік режимінде тіл бойынша барлық компоненттер жиынтығын пайдаланып, SHA-256 алғашқы 12 таңбасын base64url ретінде файл атауына қолданады, жетіспеген терминдер автоматты түрде бастапқы тілмен толтырылып, `diag_li`-ға тіркеледі
- `{ manifest, asset_li, diag_li }` қайтарады

### checkNt

`@webc.site/compile/nt.js`-тен импортталады, статикалық құрылым мен синтаксис алдын ала тексерісін орындайды:

- Конфигурация қабылдайды: `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Әр тіл бұрамшасында ең көбіне бір `_.nt` файлы болуын, кілтер атаулары идентификатор нормасына сәйкес келуін және мәндер тек қатарма немесе қатарма массиві болуын міндеттейді, сондай-ақ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) айнымалы слоттардың заңдылығын тексереді

### importScan

`@webc.site/compile/deps.js`-тен импортталады, `importScan(code, file_path = 'input.js')` статикалық `import` және литералдық динамалық `import()` талдайды:

- `{ rel_li, pkg_li }` қайтарады, автоматты түрде қайталануды жою және `node:` мен `bun:` ішкі протоколдарды сүзеді; `webc add` арқылы компонент тәуелділіктерін рекурсивті талдау мен пакет атауларын жинау үшін қолданылады

### Қате кодтары мен тұрақтылар

`@webc.site/compile/const.js`-тен импортталады:

- Сандық қате кодтары: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Режим және мақсат тұрақтылары: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

# @webc.site/compile

Priekšpuses kompilācijas laika rīku bibliotēka, kas balstīta uz [oxc-parser](https://www.npmjs.com/package/oxc-parser) un [magic-string](https://www.npmjs.com/package/magic-string).

Izpilda trīs galvenos kompilācijas uzdevumus: pārraksta komponentos esošos `$i18n` izsaukumus, validē un iepakoj `.nt` tulkojumu ierakstus kompaktos valodu pakos, kā arī skenē avota koda relatīvās un trešo pušu pakotņu atkarības.

## Izmantošana

Piemērs no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Pārvērš `$i18n` atpakaļsauciena funkcijas ražošanas režīma masīva indeksu piekļuvē un ģenerē source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Izvelk avota koda relatīvos moduļu ceļus un trešo pušu npm pakotņu nosaukumus
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Pārbaudīt un izveidot Web ESM valodas pakotni
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Sveiki, $[name]\n'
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

## Interfeiss

### i18nTransform

Eksportēts no `@webc.site/compile` noklusējuma ieejas punkta ar parakstu `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Aizstāj no `@webc.site/i18n` importētos `$i18n` importus un izsaukumus ar `i18nReg` (ražošanas režīmā) vai `i18nDev` (izstrādes režīmā)
- Validē, ka atgriešanas funkcija ir bultiņas funkcija un visi tās parametri ir tīri identifikatori; droši pārraksta parametru atsauces slēgvārdu ķēdē, ja tās nav aizēnotas (atbalsta objektu īsās sintakses paplašināšanu, piemēram, `{ hello }` -> `{ hello: _l[0] }`)
- Atgriež `{ code, map, changed }`; ja `$i18n` nav izmantots, atgriež nemainītu rezultātu ar `changed: false`

### Atsevišķu komponentu iepakojuma pārveidošana

Tāpat eksportēts no `@webc.site/compile` noklusējuma ieejas punkta:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: pārraksta `$i18n(...)` kā atsevišķu ESM izpildlaika izsaukumu `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: pārveido pirmā posma rezultātā esošos `cssLoad` un `../` relatīvos importus par publicēšanas saknes direktorijas struktūru, ievieto saspiestu CSS un neatkārtojamus `./svg/<hash>.js` atsauces, kā arī pāradresē `./i18n/<comp>/`

### Rīku un versiju nolasīšana

Importēts no `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: vienveidīgi pārveido ceļu par POSIX ceļu ar pozitīvām slīpsvītrām
- `realDir(path_str)`: normalizē un izšķīdina simboliskās saites, lai iegūtu reālo direktorijas ceļu
- `isDir(path_str)`: pārbauda, vai ceļš pastāv un ir direktorija
- `sha(input, len = 12, enc = 'base64url')`: aprēķina saīsinātu SHA-256 pārskatu
- `csvSplit(li)`: sadalina ar komatiem nošķirtu parametru sarakstu, noņem dublikātus un tukšos elementus
- `pkgVerRead(dir, fallback = '0.1.0')`: nolasa mērķa direktorijā esošā `package.json` faila versijas numuru

### compileNt

Importēts no `@webc.site/compile/nt.js`; skenē norādītās direktorijas `i18n/<valoda>/_.nt` ierakstus un, izmantojot [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) un [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt), kompilē tos valodu pakotnēs:

- Pieņem konfigurāciju `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Izvada noklusējuma eksportēto ESM masīvu un bultiņfunkciju moduļus, nepieciešamības gadījumā iekļaujot minimālu HTML eskape; katrs `manifest` ieraksts vienlaikus reģistrē arī `lang_li`
- Izstrādes režīmā vai režīmā `demo_only` izvada neatkarīgus komponentu/demonstrācijas pakotnes formātā `<comp_key>/<lang>.js`; ražošanas režīmā apkopo galvenos komponentus pēc valodas un izmanto SHA-256 pirmos 12 base64url simbolus kā faila nosaukumu; trūkstošos ierakstus automātiski aizpilda ar avota valodas saturu un pievieno `diag_li`
- Atgriež `{ manifest, asset_li, diag_li }`

### checkNt

Importēts no `@webc.site/compile/nt.js`; veic statiskās struktūras un sintakses priekšpārbaudi:

- Pieņem konfigurāciju `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Prasīgs, lai katras valodas direktorijā būtu ne vairāk par vienu `_.nt` failu, atslēgu nosaukumi atbilstu identifikatoru standartiem, bet vērtības būtu tikai virknes vai virkņu masīvi; turklāt validē [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) mainīgo slota derīgumu

### Atkarību skenēšana un pārbaude

Importē no `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: izanalizē statiskos `import` un literalos dinamiskos `import()`, atgriež `{ rel_li, pkg_li }`, automātiski noņem dublikātus un filtrē iekšējos `node:` un `bun:` protokolus
- `bareImportFind(out_dir, skip_name = '')`: rekursīvi skenē veidošanas rezultātā iegūtos `.js` failus un atgriež pirmo `[rel, pkg_li]`, kurā joprojām satur tiešus npm pakotņu importus (ja visi ir novērsti, atgriež `null`)

### Kļūdu kodi un konstantes

Importēts no `@webc.site/compile/const.js`:

- Skaitliskie kļūdu kodi: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Režīma konstantes: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

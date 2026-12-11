# @webc.site/compile

’n Frontend-kompilasietyd-biblioteek gebaseer op [oxc-parser](https://www.npmjs.com/package/oxc-parser) en [magic-string](https://www.npmjs.com/package/magic-string).

Vervul drie kernkompilasietake: herskryf `$i18n`-oproepe binne komponente, valideer en pak `.nt`-vertalingsterme in kompakte taalpakke, en skandeer relatiewe en derdeparty-pakketafhanklikhede in die bronkode.

## Gebruik

Die demonstrasie kom uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Skakel `$i18n`-terugroeifunksies om na produksietoestand-toegang deur middel van array-indekse en genereer ’n bronkaart
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extraheer relatiewe modulusseine en derdeparty-npm-pakkette se name uit die bronkode
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valideer en bou die Web ESM-taalpakket
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hallo, $[name]\n'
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

## Koppelvlak

### i18nTransform

Geëksporteer vanaf die verstek-invoerpunt van `@webc.site/compile`, met die handtekening `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- Vervang die invoer en aanroep van `$i18n` van `@webc.site/i18n` met `i18nReg` (produsiemodus) of `i18nDev` (ontwikkelingsmodus)
- Die validerings-terugroei moet 'n pylfunksie wees en alle vormparameters moet suiwer identifikators wees; skryf onverskuilde parameterverwysings binne die omslagketting veilig om (ondersteun objek-kortskrif-eigenskapuitbreiding soos `{ hello }` -> `{ hello: _l[0] }`)
- Gee `{ code, map, changed }` terug; as `$i18n` nie betrokke is nie, gee `changed: false` ongewys terug

### Onafhanklike komponentpakketkonversie

Soortgelyk aan die uitvoer vanaf die verstekingangspunt van `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Oorskryf `$i18n(...)` na ’n onafhanklike ESM-tydoproep van `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：Omskep die relatiewe invoere van `cssLoad` en `../` in die eerste stap se output na die publikasie se wortelkatalogusstruktuur, voeg ingekorte CSS en herhalingsvrye `./svg/<hash>.js`-verwysings in, en herlei `./i18n/<comp>/`

### Lees hulpmiddels en weergawes

Voer in vanaf `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverteer konsekwent na POSIX-pad met regte skuinsstrepe
- `realDir(path_str)`: Normaliseer en los simboliese skakels op vir die werklike gidsbaan
- `isDir(path_str)`: Bepaal of die pad bestaan en 'n gids is
- `sha(input, len = 12, enc = 'base64url')`: Bereken 'n afgekapte SHA-256-opvatting
- `csvSplit(li)`: Splits 'n parameterlys wat deur komma's geskei is en verwyder duplisate en leë items
- `pkgVerRead(dir, fallback = '0.1.0')`: Lees die weergawenummer uit `package.json` in die doelgids

### compileNt

Voer in vanaf `@webc.site/compile/nt.js`, skandeer die `i18n/<taal>/_.nt`-inskrywings in die gespesifiseerde gids en kompileer dit met behulp van [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) en [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) na ’n taalpakkie:

- Aanvaar die konfigurasie `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Standaardvoer is 'n ESM-koppelstuk en pylfunksiemodule, met opsionele ingeboude minimale HTML-ontwyking; elke `manifest`-inskrywing registreer ook `lang_li`
- In ontwikkelingsmodus of `demo_only`-modus word onafhanklike komponente/demonstrasiepakkette as `<comp_key>/<lang>.js` uitgevoer; in produksiemodus word hoofkomponente per taal saamgevat en word die eerste 12 karakters van SHA-256 base64url as lêernaam gebruik; ontbrekende inskrywings word outomaties met die brontaal opgevul en aan `diag_li` toegevoeg
- Lever `{ manifest, asset_li, diag_li }` terug

### checkNt

Voer vanuit `@webc.site/compile/nt.js` ’n statiese struktuur- en sintaksisvoorondersoek uit:

- Aanvaar die konfigurasie `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Dwing dat daar hoogstens een `_.nt`-lêer in elke taalkatalogus bestaan, dat sleutelname aan identifikatorreëls voldoen en dat waardes slegs strings of stringarrés mag wees; verifieer ook die geldigheid van [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelgleuwe

### Afhangigheidsopsporing en -kontrole

Voer in vanaf `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Ontleed statiese `import`-instruksies en letterlike dinamiese `import()`; gee `{ rel_li, pkg_li }` terug; duplisate word outomaties verwyder en `node:`- en `bun:`-ingeboude protokolle word gefiltreer
- `bareImportFind(out_dir, skip_name = '')`: Skeur rekursief die `.js`-konstruksieprodukte deur en gee die eerste `[rel, pkg_li]` terug wat steeds 'n onversierde npm-pakketimport bevat (gee `null` terug wanneer almal uitgeskakel is)

### Foutkodes en konstantes

Voer vanuit `@webc.site/compile/const.js` in:

- Numeriese foutkodes: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Moduskonstantes: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

# @webc.site/compile

Ett verktygsbibliotek för kompilering i frontend-utveckling baserat på [oxc-parser](https://www.npmjs.com/package/oxc-parser) och [magic-string](https://www.npmjs.com/package/magic-string).

Utför tre centrala kompileringstjänster: skriv om `$i18n`-anrop i komponenter, validera och paketera `.nt`-översättningstermer till kompakta språkpaket samt skanna källkoden efter relativa beroenden och beroenden från tredjepartspaket.

## Användning

Exemplet kommer från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konverterar `$i18n`-callbackfunktioner till indexbaserad åtkomst i produktionsläge och genererar en source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extraherar relativa modulsökvägar och tredjeparts npm-paketnamn ur källkoden
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validera och bygg Web ESM-språkpaket
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hej, $[name]\n'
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

## Gränssnitt

### i18nTransform

Exporteras från standardingången `@webc.site/compile` med signaturen `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Erstätter `$i18n`-importer och -anrop från `@webc.site/i18n` med `i18nReg` (produktionsläge) eller `i18nDev` (utvecklingsläge)
- Validerar att callbacken måste vara en pilfunktion och att alla formella parametrar är rena identifierare. Skriver om parametrreferenser säkert inom scope-kedjan utan att skugga dem (stödjer förkortad objekt-syntax som `{ hello }` -> `{ hello: _l[0] }`)
- Returnerar `{ code, map, changed }`; om inga `$i18n`-anrop förekommer returneras `changed: false` oförändrat

### Omvandling och paketering av fristående komponenter

Exporteras också från standardingången `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Skriver om `$i18n(...)` till ett fristående ESM-runtime-anrop `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Ändrar `cssLoad`- och `../`-relativa importer i resultatet från första steget till en struktur baserad på publiceringsroten. Injicerar komprimerad CSS och omdirigerar dubbletter av `./svg/<hash>.js`-referenser samt `./i18n/<comp>/`

### Verktyg och versionsläsning

Importeras från `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverterar enhetligt till en POSIX-sökväg med snedstreck
- `realDir(path_str)`: Normaliserar och löser upp den faktiska katalogstigen för symboliska länkar
- `isDir(path_str)`: Avgör om en sökväg existerar och är en katalog
- `sha(input, len = 12, enc = 'base64url')`：Beräknar ett trunkerat SHA-256-hashvärde
- `csvSplit(li)`：Delar upp en kommateckensseparerad parameterlista och tar bort dubbletter och tomma element
- `pkgVerRead(dir, fallback = '0.1.0')`：Läser versionsnumret från `package.json` i målmappen

### compileNt

Importeras från `@webc.site/compile/nt.js` för att skanna efter `i18n/<språk>/_.nt`-termer i en angiven katalog och kompilera dem till språkpaket med [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) och [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Accepterar konfigurationen `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Exporterar som standard en ESM-array och en pilfunktionmodul, med valfri inbyggd minimal HTML-escapning; varje `manifest`-post registrerar även `lang_li`
- I utvecklingsläge eller `demo_only`-läge exporteras oberoende komponenter/demonstrationspaket som `<comp_key>/<lang>.js`; i produktionsläge sammanställs huvudkomponenterna per språk och de första 12 tecknen av ett SHA-256-hashvärde i base64url används som filnamn. Saknade poster fylls automatiskt med källspråket och loggas i `diag_li`
- Returnerar `{ manifest, asset_li, diag_li }`

### checkNt

Importeras från `@webc.site/compile/nt.js` för att utföra en förhandskontroll av statisk struktur och syntax:

- Accepterar konfigurationen `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Tvingar fram att högst en `_.nt`-fil får finnas i varje språkkatalog, att nyckelnamn följer identifierarkonventioner och att värden endast får vara strängar eller strängarrayer. Validerar även giltigheten hos [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelplatser

### Skanning och kontroll av beroenden

Importera från `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：Analyserar statiska `import`-sats och dynamiska `import()`-anrop skrivna som literaler, och returnerar `{ rel_li, pkg_li }`. Dubletter tas automatiskt bort och de inbyggda protokollen `node:` och `bun:` filtreras bort
- `bareImportFind(out_dir, skip_name = '')`：Skannar rekursivt de genererade `.js`-filerna och returnerar den första `[rel, pkg_li]` som fortfarande innehåller en import av ett ospecificerat npm-paket (returnerar `null` när alla har tagits bort)

### Felkoder och konstanter

Importeras från `@webc.site/compile/const.js`:

- Numeriska felkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Lägeskonstanter: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

# @webc.site/compile

Een frontend-buildtijd-bibliothek, gebaseerd op [oxc-parser](https://www.npmjs.com/package/oxc-parser) en [magic-string](https://www.npmjs.com/package/magic-string).

Voltooiert drie kerncompilatietaken: het herschrijven van `$i18n`-oprops binnen componenten, het valideren en verpakken van `.nt`-vertalingstermen naar compacte talenpakketten, en het scannen van broncode naar relatieve en derdenpakket-afhankelijkheden.

## Gebruik

Voorbeeld uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Converteert $i18n-callbackfuncties naar array-indextoegang in productiemodus en genereert een source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extraheert relatieve modulepaden en derden-npm-pakketnamen uit de broncode
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valideer en bouw Web ESM-taalpakket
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

## API

### i18nTransform

Geëxporteerd via de standaardimport van `@webc.site/compile`, met signatuur `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Vervangt `$i18n`-importen en-oproepen uit `@webc.site/i18n` door `i18nReg` (productiemodus) of `i18nDev` (ontwikkelmodus)
- Valideert dat de callback een pijlfunctie moet zijn waarvan alle formele parameters zuivere identificatoren zijn, en schrijft niet-geschaduwde parameterverwijzingen binnen de scopeketen veilig om (ondersteunt object-afgekorte eigenschapsexpansie zoals `{ hello }` -> `{ hello: _l[0] }`)
- Geeft `{ code, map, changed }` terug; wanneer geen `$i18n` betrokken is, wordt ongewijzigd `changed: false` teruggegeven

### Verpakkingstransformatie voor losse componenten

Eveneens geëxporteerd via de standaardimport van `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: herschrijft `$i18n(...)` naar een losse ESM-runtime-oproep `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: herschrijft `cssLoad` en `../`-relatieve importen in de uitvoer van de eerste stap naar de publicatie-rootstructuur, injecteert gecomprimeerde CSS en gededupliceerde `./svg/<hash>.js`-referenties en herleidt `./i18n/<comp>/`

### Hulpmiddelen en versie-inlezen

Geïmporteerd uit `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converteert uniform naar POSIX-paden met forward slashes
- `realDir(path_str)`: normaliseert en lost het werkelijke mappad op na symbolische koppelingen
- `isDir(path_str)`: controleert of het pad bestaat en een map is
- `sha(input, len = 12, enc = 'base64url')`: berekent een afgeknotte SHA-256-hash
- `csvSplit(li)`: splitst een door komma's gescheiden parameterlijst en verwijdert dubbele en lege waarden
- `pkgVerRead(dir, fallback = '0.1.0')`: leest de versie uit `package.json` in de doelmap

### compileNt

Geïmporteerd uit `@webc.site/compile/nt.js`, scant `i18n/<taal>/_.nt`-termen in opgegeven mappen en compileert ze via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) en [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) naar talenpakketten:

- accepteert de configuratie `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- exporteert standaard een ESM-array en pijlfunctiemodules, met optionele minimale HTML-escaping; elk `manifest`-item bevat tevens `lang_li`
- in de ontwikkelmodus of bij `demo_only` worden onafhankelijke componenten/demopakketten uitgegeven als `<comp_key>/<lang>.js`; in de productiemodus worden hoofdcomponenten per taal samengevoegd en wordt de eerste 12 tekens van de SHA-256-hash in base64url als bestandsnaam gebruikt; ontbrekende vermeldingen worden automatisch opgevuld met de brontaal en genoteerd in `diag_li`
- Geeft `{ manifest, asset_li, diag_li }` terug

### checkNt

Geïmporteerd uit `@webc.site/compile/nt.js`, voert een statische structuur- en syntaxispre-check uit:

- Accepteert configuratie `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Forceert maximaal één `_.nt`-bestand per taalmapp, sleutelnamen die aan de identifierconventie voldoen en waarden beperkt tot strings of string-arrays, en valideert de geldigheid van [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelen-slots

### Scannen en controleren van afhankelijkheden

importeren uit `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analyseert statische `import`-statements en letterlijke dynamische `import()`-aanroepen, retourneert `{ rel_li, pkg_li }`; dubbele vermeldingen en de ingebouwde `node:` en `bun:`-protocollen worden automatisch gefilterd
- `bareImportFind(out_dir, skip_name = '')`: scant recursief de gebouwde `.js`-bestanden en retourneert de eerste `[rel, pkg_li]` met nog steeds een onbewerkte npm-pakketimport (als alle zijn opgelost, wordt `null` geretourneerd)

### Foutcodes en constanten

Geïmporteerd uit `@webc.site/compile/const.js`:

- Numerieke foutcodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modusconstanten: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

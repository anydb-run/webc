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
  "import { $txt } from '@webc.site/web'\n" +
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

// Valideert en bouwt respectievelijk Web ESM- en Lynx JSON-talenpakketten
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

### Bestandspadgereedschap

Geïmporteerd uit `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converteert uniform naar POSIX-paden met forward slashes
- `realDir(path_str)`: normaliseert en lost het werkelijke mappad op na symbolische koppelingen
- `isDir(path_str)`: controleert of het pad bestaat en een map is

### compileNt

Geïmporteerd uit `@webc.site/compile/nt.js`, scant `i18n/<taal>/_.nt`-termen in opgegeven mappen en compileert ze via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) en [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) naar talenpakketten:

- Accepteert configuratie `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Ondersteunt `target: 'web'` (geeft een ESM-array met standaardexport en pijlfunctiemodule uit, met op aanvraag ingebouwde minimale HTML-escaping) en `target: 'lynx'` (geeft een compacte JSON-fragmentarray uit)
- In ontwikkelfase wordt per `<comp_key>/<lang>.js` een enkel componentpakket uitgevoerd; in productiefase worden alle componenten per taal geaggregeerd en worden de eerste 12 base64url-tekens van SHA-256 als bestandsnaam gebruikt; ontbrekende termen worden automatisch met de brontaal als fallback gevuld en in `diag_li` gelogd
- Geeft `{ manifest, asset_li, diag_li }` terug

### checkNt

Geïmporteerd uit `@webc.site/compile/nt.js`, voert een statische structuur- en syntaxispre-check uit:

- Accepteert configuratie `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Forceert maximaal één `_.nt`-bestand per taalmapp, sleutelnamen die aan de identifierconventie voldoen en waarden beperkt tot strings of string-arrays, en valideert de geldigheid van [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelen-slots

### importScan

Geïmporteerd uit `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` parseert statische `import` en letterlijke dynamische `import()`:

- Geeft `{ rel_li, pkg_li }` terug, dedupliceert automatisch en filtreert ingebouwde `node:`- en `bun:`-protocols, gebruikt door `webc add` voor recursieve component-afhankelijkheidsoplossing en pakketnaamverzameling

### Foutcodes en constanten

Geïmporteerd uit `@webc.site/compile/const.js`:

- Numerieke foutcodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modus- en doelconstanten: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

# @webc.site/compile

Et frontendentekompilationsværktøjsbibliotek baseret på [oxc-parser](https://www.npmjs.com/package/oxc-parser) og [magic-string](https://www.npmjs.com/package/magic-string).

Udfører tre centrale kompileringsopgaver: omskrivning af `$i18n`-kald i komponenter, validering og pakning af `.nt`-oversættelsesindgange som kompakte sprogpakker samt scanning af relaterede og tredjepartspakkeafhængigheder i kildekoden.

## Bruger

Demo fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Omkonverterer $i18n-kallback-funktioner til produktionsmæssig array-indexadgang og genererer source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Udtager relative modulstier og tredjeparts npm-pakkenavne fra kildekoden
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validerer og bygger separat Web ESM- og Lynx JSON-sprogpakker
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

## Grænseflade

### i18nTransform

Eksporteret fra standardindgangen i `@webc.site/compile` med signatur `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Erstatter `$i18n`-import og -kald fra `@webc.site/i18n` med `i18nReg` (produktionsmode) eller `i18nDev` (udviklermode)
- Validerer at callback'en skal være en piltfunktion og at alle formelle parametre er rene identifikatorer; omskriver uskyggede parameterreferencer sikkert i scopekæden (understøtter objektforkortelsesudvidelse som `{ hello }` -> `{ hello: _l[0] }`)
- Returnerer `{ code, map, changed }`; ved ingen `$i18n`-brug returneres `changed: false` uændret

### Uafhængig komponentpakningstransformation

Samme eksport fra standardindgangen i `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: omskriver `$i18n(...)` til uafhængigt ESM-runtime-kald `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: omskriver `cssLoad` og `../`-relative import i første skridts output til publikationsroddirectory-struktur, injicerer komprimeret CSS og deduplicated `./svg/<hash>.js`-referencer og omdirigerer `./i18n/<comp>/`

### Filstiværktøjer

Importeret fra `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: konverterer ensartet til POSIX-stier med fremadskråstreger
- `realDir(path_str)`: normaliserer den reelle mappesti efter symlinks-opløsning
- `isDir(path_str)`: prøver om stien findes og er en mappe

### compileNt

Importeret fra `@webc.site/compile/nt.js`, scannerer `i18n/<sprog>/_.nt`-indgange i angivne mapper og kompillerer dem til sprogpakker via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Accepterer konfiguration `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Understøtter `target: 'web'` (output af standard-eksporterede ESM-arrays og piltfunktionsmoduler, med indbygget minimal HTML-escape efter behov) og `target: 'lynx'` (output af kompakte JSON-fragmentarrays)
- I udviklermode output'er pakke pr. komponent som `<comp_key>/<lang>.js`; i produktionsmode samles alle komponenter pr. sprog og de første 12 base64url-karakterer af SHA-256 bruges som filnavn, manglende indgange fyldes automatisk med source-sprog-fallback og logges i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

Importeret fra `@webc.site/compile/nt.js`, udfører statisk struktur- og syntaksprøve:

- Accepterer konfiguration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Kræver højst én `_.nt`-fil pr. sprogmappe, at nøglenavne overholder identifikatorspecifikationen og at værdier begrænses til strenge eller strengarrays, samt validerer [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variablerammer

### importScan

Importeret fra `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` parserer statiske `import` og literal dynamiske `import()`:

- Returnerer `{ rel_li, pkg_li }`, automatisk dedupliserer og filtrerer `node:`- og `bun:`-indbyggede protokoller, brugt til rekursiv afhængighedsopløsning af komponenter og pakkenavnsamling i `webc add`

### Fejlkoder og konstanter

Importeret fra `@webc.site/compile/const.js`:

- Numeriske fejlkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Mode- og target-konstanter: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

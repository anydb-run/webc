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
  "import { $txt } from '../dom/_.js'\n" +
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

// Valider og opbyg Web ESM-sprogpakken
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

### Læsning af værktøjer og versioner

Importeret fra `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: konverterer ensartet til POSIX-stier med fremadskråstreger
- `realDir(path_str)`: normaliserer den reelle mappesti efter symlinks-opløsning
- `isDir(path_str)`: prøver om stien findes og er en mappe
- `sha(input, len = 12, enc = 'base64url')`: Beregner afkortet SHA-256-resumé
- `csvSplit(li)`: Opdeler en kommaadskilt parameterliste og fjerner duplikater samt tomme elementer
- `pkgVerRead(dir, fallback = '0.1.0')`: Læser versionsnummeret fra `package.json` i målmappen

### compileNt

Importeret fra `@webc.site/compile/nt.js`, scannerer `i18n/<sprog>/_.nt`-indgange i angivne mapper og kompillerer dem til sprogpakker via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Accepterer konfigurationen `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Udgiver som standard en ESM-array og pilefunktionsmoduler, med minimal HTML-escape indbygget efter behov; hvert `manifest`-element registrerer samtidig `lang_li`
- I udviklingstilstand eller `demo_only`-tilstand udskrives individuelle komponenter/demopakker som `<comp_key>/<lang>.js`; i produktionstilstand samles hovedkomponenterne pr. sprog, og de første 12 tegn af SHA-256-hashet bruges som filnavn i base64url. Manglende poster suppleres automatisk med kildesproget som faldbacke og registreres i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

Importeret fra `@webc.site/compile/nt.js`, udfører statisk struktur- og syntaksprøve:

- Accepterer konfiguration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Kræver højst én `_.nt`-fil pr. sprogmappe, at nøglenavne overholder identifikatorspecifikationen og at værdier begrænses til strenge eller strengarrays, samt validerer [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variablerammer

### Scanning og kontrol af afhængigheder

Importér fra `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Fortolker statiske `import`-sætninger og litterale dynamiske `import()`-kald, returnerer `{ rel_li, pkg_li }`, fjerner automatisk duplikater og filtrerer de indbyggede `node:`- og `bun:`-protokoller fra
- `bareImportFind(out_dir, skip_name = '')`: Gennemgår rekursivt de byggede `.js`-produkter og returnerer den første `[rel, pkg_li]`, der stadig indeholder import af bare npm-pakker (returnerer `null`, når alle er fjernet)

### Fejlkoder og konstanter

Importeret fra `@webc.site/compile/const.js`:

- Numeriske fejlkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modekonstanter: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

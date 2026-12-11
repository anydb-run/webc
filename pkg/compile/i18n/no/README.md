# @webc.site/compile

Et frontend-verktøybibliotek for kompileringsfasen, basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) og [magic-string](https://www.npmjs.com/package/magic-string).

Utfører tre sentrale kompileringsoppgaver: omskriving av `$i18n`-anrop i komponenter, validering og pakking av `.nt`-oversettelsesposter til kompakte språkpakker, samt skanning av relative og tredjepartsavhengigheter i kildekoden.

## Bruk

Eksemplet er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konverterer `$i18n`-tilbakekallfunksjoner til indeksbasert arraytilgang i produksjonsmodus og genererer en source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Henter relative modulstier og tredjeparts npm-pakkenavn fra kildekoden
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valider og bygg Web ESM språkpakke
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hei, $[name]\n'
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

## Grensesnitt

### i18nTransform

Eksporteres fra standardinngangen i `@webc.site/compile` med signaturen `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Erstatter importen og anropene av `$i18n` fra `@webc.site/i18n` med `i18nReg` (produksjonsmodus) eller `i18nDev` (utviklingsmodus)
- Validerer at tilbakekallet er en piltfunksjon og at alle formale parametere er rene identifikatorer, og omskriver trygt ikke-skyggelagte parameterreferanser i omfangskjeden (støtter objektforkortelsesutvidelse som `{ hello }` -> `{ hello: _l[0] }`)
- Returnerer `{ code, map, changed }`; uten `$i18n` returneres `changed: false` uendret

### Pakke- og konvertering av uavhengige komponenter

Eksporteres fra standardinngangen i `@webc.site/compile` på samme måte:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Omskriver `$i18n(...)` til et uavhengig ESM-runtimeanrop `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Omskriver `cssLoad`- og `../`-relative importanrop i første trinn til publiseringsrotstrukturen, injiserer komprimert CSS og dedupliserte referanser til `./svg/<hash>.js` og omdirigerer `./i18n/<comp>/`

### Lesing av verktøy og versjoner

Importeres fra `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverterer til enhetlige POSIX-stier med forward-skjær
- `realDir(path_str)`: Normaliserer og løser symboliske lenker for å returnere den faktiske katalogstien
- `isDir(path_str)`: Returnerer om stien eksisterer og er en katalog
- `sha(input, len = 12, enc = 'base64url')`: Beregner et avkortet SHA-256-digest
- `csvSplit(li)`: Deler opp en kommaseparert parameterliste og fjerner duplikater og tomme verdier
- `pkgVerRead(dir, fallback = '0.1.0')`: Lese versjonsnummeret fra `package.json` i målkatalogen

### compileNt

Importeres fra `@webc.site/compile/nt.js`, skanner `i18n/<språk>/_.nt`-poster i den angitte katalogen og kompilerer dem til språkpakker via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Godtar konfigurasjonen `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Skriver som standard ut ESM-tabell og piltfunksjonsmoduler med default-eksport; inkluderer ved behov minimal HTML-escaping. Hvert `manifest`-element registrerer samtidig `lang_li`
- I utviklingsmodus eller `demo_only`-modus skrives uavhengige komponent-/demopakker som `<comp_key>/<lang>.js`; i produksjonsmodus samles hovedkomponentene per språk, og de første 12 tegnene av SHA-256 som base64url brukes som filnavn. Manglende oppføringer fylles automatisk fra kilde-språket og registreres i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

Importeres fra `@webc.site/compile/nt.js` og utfører forhåndsvalidering av statisk struktur og syntaks:

- Godtar konfigurasjonen `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Pålegger at det maks kan finnes én `_.nt`-fil per språkkatalog, at nøkkelnavn oppfyller identifikatorreglene, og at verdier er begrenset til strenger eller strengarrayer. Validerer også gyldigheten til [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelsporer

### Skanning og kontroll av avhengigheter

Importerer fra `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Analyserer statiske `import`-uttalelser og dynamiske `import()`-kall skrevet som literaler, returnerer `{ rel_li, pkg_li }`. Fjerner automatisk duplikater og filtrerer ut innebygde protokoller som `node:` og `bun:`
- `bareImportFind(out_dir, skip_name = '')`: Skanner rekursivt byggproduktets `.js`-filer og returnerer den første `[rel, pkg_li]` som fortsatt inneholder import av en naken npm-pakke (returnerer `null` når alle er fjernet)

### Feilkoder og konstanter

Importeres fra `@webc.site/compile/const.js`:

- Numeriske feilkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Moduskonstanter: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

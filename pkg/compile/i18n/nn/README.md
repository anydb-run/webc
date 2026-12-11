# @webc.site/compile

Frontend-verktøgbibliotek for kompileringstid basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) og [magic-string](https://www.npmjs.com/package/magic-string).

Utfører tre sentrale kompileringoppgaver: å skrive om `$i18n`-kall i komponentar, å gjelde og pakke `.nt`-oversettordstykke til kompakte språkpakkar, og å skanne kjeldekoden etter relative og tredjeparts-pakkeavhengigheiter.

## Bruk

Demonstrasjon frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konvertere $i18n-kalbackautane til produksjonsmodus-arrayindeksaksess og generere source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Utrekne relative modulpadar og tredjeparts-npm-pakkenamn frå kjeldekoden
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Valider og bygg Web ESM-språkpakke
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

Eksportert frå standardinngangen i `@webc.site/compile`, signatur `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Bytte ut `$i18n`-importar og -kall frå `@webc.site/i18n` med `i18nReg` (produksjonsmodus) eller `i18nDev` (utviklingsmodus)
- Verifisere at kalbackauten er ei pyle-funksjon der alle formelle parameter er rene identifikatorar, og trygt omskrive parameterreferansar som ikkje er dekt til i scope-kjeda (støtte for objektforkortings-atskildjar som `{ hello }` -> `{ hello: _l[0] }`)
- Returnerer `{ code, map, changed }`; ved ikkje-implisering av `$i18n` returnerer ukendret med `changed: false`

### Pakkeoverføring for uavhengige komponentar

Likegjes eksportert frå standardinngangen i `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: omskrive `$i18n(...)` til uavhengig ESM-runtime-kall `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: omskrive `cssLoad` og `../`-relative importar i førsteproduktet til publiseringsrotdirektiv, injisere komprimert CSS og dedupliserte `./svg/<hash>.js`-referansar og omdirigere `./i18n/<comp>/`

### Lesing av verktøy og versjonar

Importert frå `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: konvertere samla til POSIX-skråstrek-padar
- `realDir(path_str)`: normalisere og analysere den faktiske mappeløypa etter symbolsle lenker
- `isDir(path_str)`: avgjere om påsta eksisterer og er ein mappe
- `sha(input, len = 12, enc = 'base64url')`: Reknar ut avkorta SHA-256-hash
- `csvSplit(li)`: Deler opp ein komma-skilteken-parameterliste og fjernar duplikat og tomme element
- `pkgVerRead(dir, fallback = '0.1.0')`: Leser versjonsnummeret frå `package.json` i målmappe

### compileNt

Importert frå `@webc.site/compile/nt.js`, skanner `i18n/<språk>/_.nt`-ordstykke i spesifiserte mappar og kompilerer dei til språkpakkar via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Godtek konfigurasjonen `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Skriver ut default-eksporterte ESM-arrayar og pilfunksjonsmodular, og innebygger ved behov minimal HTML-escape; kvart `manifest`-oppføringspunkt lagrar òg `lang_li`
- I utviklingsmodus eller `demo_only`-modus skriv ein ut separate komponent-/demopakkar som `<comp_key>/<lang>.js`; i produksjonsmodus samlast hovudkomponentane etter språk, og dei første 12 teikna av SHA-256-haschen i base64url blir brukte som filnamn. Manglande oppføringer blir automatisk fylte ut med kjeldespråket og lagde i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

Importert frå `@webc.site/compile/nt.js`, utføre statisk struktur- og syntaksforhand:

- Mottar konfigurasjon `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Krevje at det høgst finst éin `_.nt`-fil per språkmappe, at nøkkelnamn samsvarar identifikatorspesifikasjonar og at verdiar er avgrensa til strenger eller strengarray, og verifisere gyldigheit til [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelstader

### Skanning og kontroll av avhengnader

Importer frå `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Analyserer statiske `import`-setningar og dynamiske `import()`-kall skrivne som literalar, og returnerer `{ rel_li, pkg_li }`. Duplikat blir automatisk fjerna, og dei innebygde protokollane `node:` og `bun:` blir filtrerte bort
- `bareImportFind(out_dir, skip_name = '')`: Skannar rekursivt `.js`-filene i byggjeproduktet og returnerer den første `[rel, pkg_li]` som framleis inneheld import av ein npm-pakke utan pakkenamn (returnerer `null` når alle er fjerna)

### Feilkodar og konstantar

Importert frå `@webc.site/compile/const.js`:

- Tallege feilkodar: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Moduskonstantar: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

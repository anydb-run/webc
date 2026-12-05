# @webc.site/compile

Pakiet alata za kompilaciju frontenda temeljen na [oxc-parser](https://www.npmjs.com/package/oxc-parser) i [magic-string](https://www.npmjs.com/package/magic-string).

Osvršava tri centralna zadatka kompilacije: prepisivanje poziva `$i18n` u komponentama, provjera i pakiranje stavki prijevoda `.nt` u kompaktne jezične pakete te skeniranje ovisnosti o relativnim i trećim paketima u izvornom kodu.

## Korištenje

Primjer dolazi iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Pretvara povratnu funkciju $i18n u pristup indeksu niza u produkcijskom načinu i generira source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Izdvaja relativne staze modula iz izvornog koda i nazive trećih npm paketa
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Provjerava i zasebno izgrađuje jezične pakete Web ESM i Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Bok, $[name]\n'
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

## Sučelje

### i18nTransform

Izvezeno s zadanskog uvoznog mjesta `@webc.site/compile`, potpis `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Zamjenjuje uvoz i pozive `$i18n` iz `@webc.site/i18n` s `i18nReg` (producijski način) ili `i18nDev` (razvojni način)
- Provjerava da povratna funkcija mora biti strelicasta i da su svi formalni parametri čisti identifikatori, sigurno prepisuje reference parametara koje nisu zasjenjene u lancu opsega (podržava proširenje skraćenih objektivnih svojstava npr. `{ hello }` -> `{ hello: _l[0] }`)
- Vraća `{ code, map, changed }`; ako `$i18n` nije prisutan, vraća nepromijenjeno s `changed: false`

### Transformacija neovisnih komponenti

Također izvezeno s zadanskog uvoznog mjesta `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: prepisuje `$i18n(...)` u neovisan ESM runtime poziv `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: prepisuje `cssLoad` i relativne uvoze `../` iz proizvoda prvog koraka u strukturu korijenskog direktorija objave, ubacuje komprimirani CSS i deduplirane reference `./svg/<hash>.js` te preusmjerava `./i18n/<comp>/`

### Alati za staze datoteka

Uvozeno iz `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: jedinstvena konverzija u POSIX stazu s kosim crtama
- `realDir(path_str)`: normalizirana stvarna staza direktorija nakon rezolucije simbolnih veza
- `isDir(path_str)`: provjerava postoji li staza i je li to direktorij

### compileNt

Uvozeno iz `@webc.site/compile/nt.js`, skenira stavke `i18n/<jezik>/_.nt` u navedenom direktoriju i kompilira ih u jezični paket pomoću [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Prima konfiguraciju `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Podržava `target: 'web'` (izlaz: ESM nizi s default exportom i strelicastim funkcijama, s ugrađenim minimalnim HTML escapeom po potrebi) i `target: 'lynx'` (izlaz: kompaktan niz JSON fragmenata)
- U razvojnem načinu izlazi pojedinačni paket komponente kao `<comp_key>/<lang>.js`; u produkcijskom načinu agregira sve komponente po jeziku i koristi prve 12 znakova SHA-256 base64url kao naziv datoteke, nedostajuće stavke automatski se popunjavaju izvornim jezikom i upisuju u `diag_li`
- Vraća `{ manifest, asset_li, diag_li }`

### checkNt

Uvozeno iz `@webc.site/compile/nt.js`, izvršava statičku strukturu i predinspekciju sintakse:

- Prima konfiguraciju `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Obavezuje da u svakom jezičkom direktoriju postoji najviše jedan `_.nt` datoteka, da nazivi ključeva odgovaraju identifikatorskoj specifikaciji i da su vrijednosti ograničene na string ili niz stringova, te provjerava ispravnost varijabličkih mjesta u [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Uvozeno iz `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` parsira statičke `import` i literalne dinamičke `import()`:

- Vraća `{ rel_li, pkg_li }`, automatski de-duplira i filtrira ugrađene protokole `node:` i `bun:`, koristi se za rekurzivnu rezoluciju ovisnosti komponenti i prikupljanje naziva paketa u `webc add`

### Kodevi grešaka i konstante

Uvozeno iz `@webc.site/compile/const.js`:

- Numerički kodevi grešaka: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstante načina i cilja: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

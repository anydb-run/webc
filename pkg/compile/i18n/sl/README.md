# @webc.site/compile

Orodna knjižnica za obdobje kompilacije frontenda na podlagi [oxc-parser](https://www.npmjs.com/package/oxc-parser) in [magic-string](https://www.npmjs.com/package/magic-string).

Izvede tri jedrne naloge kompilacije: prepis klicev `$i18n` v komponentah, preverjanje in paketiranje `.nt` prevodnih stavkov v kompaktni jezikovni paket ter snemanje odvisnosti relativnih in tretjih paketov v izvorni kodi.

## Uporaba

Prikaz iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Pretvori klicne funkcije $i18n v dostop po indeksu polja v produkcijskem načinu in generira source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Izvleče relativne poti modulov in imena paketov tretjih strani npm iz izvorne kode
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Preveri in ločeno zgradi jezikovna paketa za Web ESM in Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Zdravo, $[name]\n'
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

## Vmesnik

### i18nTransform

Izvoženo iz privzete točke vhoda `@webc.site/compile`, podpis `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Zamenja uvoze in klice `$i18n` iz `@webc.site/i18n` s `i18nReg` (produkcijski način) ali `i18nDev` (razvojni način)
- Preveri, da je klicna funkcija puščična funkcija in da so vsi formalni parametri čisti identifikatorji; varno prepisuje reference parametrov, ki niso zakrite v verigi delovanja (podpira razširitev poenostavljenih lastnosti predmeta, npr. `{ hello }` -> `{ hello: _l[0] }`)
- Vrne `{ code, map, changed }`; če `$i18n` ni vključen, vrne nespremenjeno `changed: false`

### Pretvorba samostojnega pakiranja komponent

Iz privzete točke vhoda `@webc.site/compile` se izvozi tudi:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: prepisuje `$i18n(...)` v samostojni ESM klic ob izvršanju `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: prepisuje `cssLoad` in relativne uvoze `../` iz izdelka prvega koraka v strukturo korenne mape za objavo, vstavi stisnjen CSS in deduplicirane reference `./svg/<hash>.js` ter preusmeri `./i18n/<comp>/`

### Orodja za poti datotek

Uvoženo iz `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: združena pretvorba v POSIX pot s pravimi poševnicami
- `realDir(path_str)`: normalizirana prava pot do mape po reševanju simbolnih povezav
- `isDir(path_str)`: preveri, ali pot obstaja in je mapa

### compileNt

Uvoženo iz `@webc.site/compile/nt.js`; preiska stavke `i18n/<jezik>/_.nt` v določeni mapi in prek [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ter [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) prevede v jezikovni paket:

- Sprejme nastavitev `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Podpira `target: 'web'` (privzeti izvoz ESM polja in modula s puščičnimi funkcijami, z minimalnim vgrajenim HTML prenosom po potrebi) in `target: 'lynx'` (kompaktno polje JSON odsekov)
- V razvojnem načinu izpiše posamezen paket komponente po `<comp_key>/<lang>.js`; v produkcijskem načinu povzame vse komponente po jeziku in uporabi prve 12 znakov SHA-256 v base64url kot ime datoteke, manjkajoči stavki se samodejno izpolnijo z jezikom izvora in zabeležijo v `diag_li`
- Vrne `{ manifest, asset_li, diag_li }`

### checkNt

Uvoženo iz `@webc.site/compile/nt.js`; izvede statično predverjanje strukture in sintakse:

- Sprejme nastavitev `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Zahteva, da v vsaki jezikovni mapi obstaja največ ena datoteka `_.nt`, da imena ključev ustrezajo pravilom za identifikatorje in da vrednosti izključno zajemajo niz ali polje nizov, ter preveri veljavnost spremenljivskih mest [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Uvoženo iz `@webc.site/compile/deps.js`; `importScan(code, file_path = 'input.js')` razčleni statične `import` in literalne dinamične `import()`:

- Vrne `{ rel_li, pkg_li }`, samodejno odstrani duplikate in filtrira vgrajeni protokoli `node:` in `bun:`, namenjeno rekurzivnemu razčlanjanju odvisnosti komponent ter zbiranju imen paketov v `webc add`

### Koda napak in konstante

Uvoženo iz `@webc.site/compile/const.js`:

- Številčne kode napak: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstante načinov in ciljev: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

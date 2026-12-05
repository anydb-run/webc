# @webc.site/compile

Front-endinių programų kompiliavimo laiko įrankių biblioteka, paremta [oxc-parser](https://www.npmjs.com/package/oxc-parser) ir [magic-string](https://www.npmjs.com/package/magic-string).

Atlieka tris pagrindines kompiliavimo užduotis: perrašo komponentuose esančius `$i18n` kvietimus, patikrina ir supakuoja `.nt` vertimo terminus į kompaktiškus kalbos paketus, nuskaudo šaltinio kodo santykinius bei trečiųjų šalių pakuočių priklausomybes.

## Naudojimas

Pavyzdys paimtas iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konvertuoja $i18n atgalinę funkciją į gamybos režimo masyvo indeksavimo prieigą ir sukuria šaltinio žemėlapį
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ištraukia šaltinio kodo santykinių modulių kelius ir trečiųjų šalių npm pakuočių pavadinimus
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Patikrina ir atskirai sudaro Web ESM bei Lynx JSON kalbos paketus
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Labas, $[name]\n'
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

## Interfeisas

### i18nTransform

Eksportuojama iš `@webc.site/compile` numatytojo įvesties, pasirašymas `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Pakeičia iš `@webc.site/i18n` importuotus `$i18n` importus ir kvietimus į `i18nReg` (gamybos režimu) arba `i18nDev` (plėtotojo režimu)
- Patikrina, kad atgalinė funkcija būtų rodyklės funkcija, o visi formali parametrai – grynais identifikatoriais; saugiai perrašo neužslengtas parametrų nuorodas veikimo srities grandinėje (palaiko objekto supaprastintas savybes platinimui, pvz., `{ hello }` -> `{ hello: _l[0] }`)
- Grąžina `{ code, map, changed }`; jei `$i18n` nėra, grąžoma nekeista su `changed: false`

### Nepriklausomo komponento pakuotės konvertavimas

Taip pat eksportuojama iš `@webc.site/compile` numatytojo įvesties:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: perrašo `$i18n(...)` į nepriklausomą ESM vykdymo laiko kvietimą `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: perrašo pirmo žingsnio produktų `cssLoad` ir `../` santykinį importą į publikavimo šaknies katalogo struktūrą, įterpia suspaustą CSS ir deduplikuotus `./svg/<hash>.js` nuorodas bei nukreipia `./i18n/<comp>/`

### Failų kelio įrankiai

Importuojama iš `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: suvienodina į POSIX tiesinių brūkšnių kelio formatą.
- `realDir(path_str)`: normalizuotai išsprendžia simbolines nuorodas ir grąžina tikrą katalogo kelią.
- `isDir(path_str)`: nustato, ar kelias egzistuoja ir ar tai katalogas.

### compileNt

Importuojama iš `@webc.site/compile/nt.js`, nuskaudo nurodyto katalogo po `i18n/<kalba>/_.nt` terminus ir per [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) bei [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) juos kompiliuoja į kalbos paketus:

- Priima konfigūraciją `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Palaiko `target: 'web'` (išvedžia numatytą eksportą ESM masyvu ir rodyklių funkcijų modulį, pagal poreikį įterpžia minimalų HTML maskavimą) ir `target: 'lynx'` (išvedžia kompaktiškus JSON fragmentų masyvus)
- Plėtotojo režimu pagal `<comp_key>/<lang>.js` išvedžiamas atskiras komponento paketas; gamybos režimu pagal kalbą suvesti visi komponentai ir naudojamas SHA-256 pirmi 12 base64url ženklų kaip failo pavadinimas, trūkstami terminai automatiškai užpildomi šaltine kalba ir įrašomi į `diag_li`
- Grąžina `{ manifest, asset_li, diag_li }`

### checkNt

Importuojama iš `@webc.site/compile/nt.js`, vykdo statinę struktūros ir sintaksės priešpatikrą:

- Priima konfigūraciją `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Privalu, kad kiekviename kalbos kataloge būtų daugiausia vienas `_.nt` failas, raktų pavadinimai atitiktų identifikatorių specifikacijas, o reikšmės būtų tik eilutės arba eilučių masyvai; taip pat patikrinama [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) kintamųjų vietų tinkamumas

### importScan

Importuojama iš `@webc.site/compile/deps.js`; `importScan(code, file_path = 'input.js')` analizuoja statinius `import` bei literalaus dinaminės `import()`:

- Grąžina `{ rel_li, pkg_li }`, automatiškai deduplikuoja ir filtruoja `node:` bei `bun:` integruotus protokolus, naudojama `webc add` rekursyviam komponentų priklausomybių sprendimui ir pakuočių pavadinimų surinkimui.

### Klaidų kodai ir konstantos

Importuojama iš `@webc.site/compile/const.js`:

- Skaitmeniniai klaidų kodai: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Režimo ir tikslų konstantos: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

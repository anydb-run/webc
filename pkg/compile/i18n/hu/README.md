# @webc.site/compile

A(z) [oxc-parser](https://www.npmjs.com/package/oxc-parser) és a(z) [magic-string](https://www.npmjs.com/package/magic-string) alapú frontend fordítási idejű eszközkönyvtár.

Három alapvető fordítási feladat teljesítése: a komponensekben található `$i18n` hívások újrakódolása, a `.nt` fordítási bejegyzések ellenőrzése és tömör nyelvi csomagba csomagolása, a forráskód relatív és harmadik féltől származó csomagfüggőségeinek beolvasása.

## Használat

A bemutató forrása: [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// A $i18n visszahívó függvényeket production módú tömbindex-eléréssé alakítja, és forrás-térképet generál
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Kinyeri a forráskód relatív modulútvonalait és a harmadik féltől származó npm-csomagneveket
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Ellenőrzi és külön-külön építi a Web ESM és a Lynx JSON nyelvi csomagokat
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Szia, $[name]\n'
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

## Interfész

### i18nTransform

Exportálva a(z) `@webc.site/compile` alapértelmezett belépési pontjából, aláírás: `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- A(z) `@webc.site/i18n`-ből származó `$i18n` importokat és hívásokat lecseréli `i18nReg`-re (termelési mód) vagy `i18nDev`-re (fejlesztői mód)
- Ellenőrzi, hogy a visszahívó függvény nyilfüggvény legyen, és minden formális paramétere tiszta azonosító legyen, a hatókör-láncon belül biztonságosan átírja a nem árnyékolt paraméterhivatkozásokat (támogatja az objektumrövidített tulajdonság-bővítést, pl. `{ hello }` -> `{ hello: _l[0] }`)
- Visszaadja: `{ code, map, changed }`; ha nincs `$i18n` érintve, változatlanul visszatér `changed: false` értékkel

### Független komponens-csomagolási transzformáció

Ugyancsak a(z) `@webc.site/compile` alapértelmezett belépési pontjából exportálva:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: a(z) `$i18n(...)` hívást független ESM futásidejű hívássá írogatja: `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: az első lépés kimenetében a(z) `cssLoad` és a `../` relatív importokat a kiadói gyökérkönyvstruktúrára alakítja, beszúrja a tömörített CSS-t és a deduplikált `./svg/<hash>.js` hivatkozásokat, továbbá átirányítja a `./i18n/<comp>/` utat

### Fájlútvonal-eszközök

Importálva a(z) `@webc.site/compile/fs.js`-ből:

- `posNorm(path_str)`: egységesen POSIX előnévvel (pozitív ferdevonal) ellátott útvonallá konvertál
- `realDir(path_str)`: normalizálva feloldja a szimbolikus linkeket, és a valódi könyvtárútvonalat adja vissza
- `isDir(path_str)`: megállapítja, hogy az útvonal létezik és könyvtár-e

### compileNt

Importálva a(z) `@webc.site/compile/nt.js`-ből, beolvassa a megadott könyvtárak alatti `i18n/<nyelv>/_.nt` bejegyzéseket, és [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) és [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) segítségével nyelvi csomagokká fordítja:

- Acceptált konfiguráció: `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Támogatja a(z) `target: 'web'` (alapértelmezett export ESM-tömb és nyilfüggvény modul kimenete, igény esetén beépített minimális HTML-escapinngel) és a(z) `target: 'lynx'` (tömör JSON-törzskönyv-tömbök kimenete)
- Fejlesztői módban `<comp_key>/<lang>.js` szerint külön-külön komponens-csomagot ad ki; terméi módban nyelv szerint aggregálja az összes komponenst, a SHA-256 első 12 karakterét base64url formában használva fájlnévként; a hiányzó bejegyzéseket automatikusan forrásnyelvi visszaeséssel tölti ki és bejegyzésbe rögzíti a `diag_li`-ban
- Visszaadja: `{ manifest, asset_li, diag_li }`

### checkNt

Importálva a(z) `@webc.site/compile/nt.js`-ből, statikus szerkezeti és szintaktikai elővizsgálatot futtat:

- Acceptált konfiguráció: `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Kötelezi, hogy minden nyelvkönyvtárban legfeljebb egyetlen `_.nt` fájl létezzen, a kulcsnévek feleljenek meg az azonosítói konvenciónak, az értékek csak sztringek vagy sztringtömbök legyenek, továbbá ellenőrzi a(z) [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) változóhelyek érvényességét

### importScan

Importálva a(z) `@webc.site/compile/deps.js`-ből, a(z) `importScan(code, file_path = 'input.js')` statikus `import` és literál dinamikus `import()` utasításokat elemez:

- Visszaadja: `{ rel_li, pkg_li }`, automatikus deduplikációval és a `node:` valamint `bun:` beépült protokollok szűrésével, a(z) `webc add` rekurzív komponensfüggőség-feldolgozására és csomagnév-gyűjtésére szolgál

### Hibakódok és konstansok

Importálva a(z) `@webc.site/compile/const.js`-ből:

- Számszerű hibakódok: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Mód- és cél-konstansok: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`

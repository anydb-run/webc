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
  "import { $txt } from '../dom/_.js'\n" +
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

// Ellenőrzi és létrehozza a Web ESM nyelvi csomagot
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

### Eszközök és verziólekérés

Importálva a(z) `@webc.site/compile/fs.js`-ből:

- `posNorm(path_str)`: egységesen POSIX előnévvel (pozitív ferdevonal) ellátott útvonallá konvertál
- `realDir(path_str)`: normalizálva feloldja a szimbolikus linkeket, és a valódi könyvtárútvonalat adja vissza
- `isDir(path_str)`: megállapítja, hogy az útvonal létezik és könyvtár-e
- `sha(input, len = 12, enc = 'base64url')`：számítja a csonkolt SHA-256-összegzést
- `csvSplit(li)`：feldarabolja a vesszővel elválasztott, duplikált és üres elemeket eltávolító paraméterlistát
- `pkgVerRead(dir, fallback = '0.1.0')`：lekéri a megadott könyvtárban található `package.json` verziószámát

### compileNt

Importálva a(z) `@webc.site/compile/nt.js`-ből, beolvassa a megadott könyvtárak alatti `i18n/<nyelv>/_.nt` bejegyzéseket, és [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) és [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) segítségével nyelvi csomagokká fordítja:

- Elfogadja a `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` konfigurációt
- Alapértelmezés szerint ESM-tömböt és nyílvesszőfüggvény-modult exportál, szükség esetén beépített minimális HTML-escape-t alkalmaz; minden `manifest`-bejegyzés egyben a `lang_li` értéket is rögzíti
- Fejlesztési vagy `demo_only` módban `<comp_key>/<lang>.js` formátumban külön komponenseket/demócsomagokat ír ki; termelési módban a fő komponenseket nyelv szerint összesíti, és a SHA-256 első 12 karakterének base64url-kódolását használja fájlnevként; hiányzó bejegyzéseket automatikusan a forrásnyelvből pótolja, és a `diag_li` listába ír
- Visszaadja: `{ manifest, asset_li, diag_li }`

### checkNt

Importálva a(z) `@webc.site/compile/nt.js`-ből, statikus szerkezeti és szintaktikai elővizsgálatot futtat:

- Acceptált konfiguráció: `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Kötelezi, hogy minden nyelvkönyvtárban legfeljebb egyetlen `_.nt` fájl létezzen, a kulcsnévek feleljenek meg az azonosítói konvenciónak, az értékek csak sztringek vagy sztringtömbök legyenek, továbbá ellenőrzi a(z) [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) változóhelyek érvényességét

### Függőségek vizsgálata és ellenőrzése

Importálás a `@webc.site/compile/deps.js` modulból:

- `importScan(code, file_path = 'input.js')`：elemzi a statikus `import` utasításokat és a literális dinamikus `import()` hívásokat, majd visszaadja a `{ rel_li, pkg_li }` objektumot; automatikusan eltávolítja a duplikátumokat, és kiszűri a `node:` valamint a `bun:` beépített protokollokat
- `bareImportFind(out_dir, skip_name = '')`：rekurzívan végigvizsgálja a buildtermék `.js` fájljait, és visszaadja az első olyan `[rel, pkg_li]` párost, amely még tartalmaz csupasz npm-csomag importját (ha minden ilyen hivatkozás megszűnik, `null` értéket ad vissza)

### Hibakódok és konstansok

Importálva a(z) `@webc.site/compile/const.js`-ből:

- Számszerű hibakódok: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Módkonstansok: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`

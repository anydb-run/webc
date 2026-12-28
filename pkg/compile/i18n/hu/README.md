# @webc.site/compile

JS-feldolgozás OXC-vel, import-bindings azonosítása eslint-scope-vel, forráskód átalakítása és forrástérképek generálása MagicString-vel.

Három alapvető fordítási feladat teljesítése: a komponensekben található `$i18n` hívások újrakódolása, a `.nt` fordítási bejegyzések ellenőrzése és tömör nyelvi csomagba csomagolása, a forráskód relatív és harmadik féltől származó csomagfüggőségeinek beolvasása.

## Használat

A bemutató forrása: [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Szia,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Interfész

### i18nFile

`@webc.site/compile`-ből importálva. A fordító az `$i18n/_.js`-ből relativ importot azonosít `$i18n`-ként, import-aliásokkal is. Belső függvényben azonos nevű paraméter vagy helyi változó változatlanul marad. A makró csak közvetlenül hívható, egy nyíl-függvényt vár. Ha a makrót más változóba rendeljük, több argumentumot adunk, vagy szétcsomagolt formaparamétert használunk, `ERR_MACRO_ARG` hibát jelez. A paraméterneveknek szerepelniük kell a forrásszótárban.

- `i18nFile(code, file_path, root, from_lang, options)` esetén a `code` a modul forráskódja, a `file_path` a modul abszolút elérési útja, a `root` a komponens gyökérkörnyezete, a `from_lang` a forrásnyelv. Az `options` tartalmazza a `mode`-t, a `manifest`-t és a `demo_manifest`-t; a `mode` értéke `dev`, `prod` vagy `comp` lehet, a latter kettőt a `compileNt` generálja. Ha nincs importált makró, `undefined`-t ad vissza, a hívó megtartja az eredeti szöveget. Makrótalálat esetén `{ code, map }`-t ad vissza; a `comp` önálló komponens módban nem generál forrástérképet, a `map` értéke `null`.
- A fordító a jelenlegi modultól felfelé keresi a forrásszótárat, a `demo/` vagy a projektgyökérkörnyezetéig. A komponens belépési pontja és az almappákban lévő segédmodulok is ugyanerre a szabályra vonatkoznak.
- A `dev` fejlesztői módban közvetlenül a forrásszótárral ellenőrzi a kulcsneveket, kulcsnév szerint csomagolja szét, és automatikusan importálja az `i18nDev`-et a `$i18n/dev.js`-ből. A forrófrissítéssel a szócikk-sorrend átrendezhető. A `devLangCode` csak a kért komponens és nyelv fordítását végzi.
- A gyártási visszahívás a forrásszótár számindexei szerint csomagolja szét. Ha a `copy` indexe 0, a `failed`-é pedig 2, akkor a `(failed, copy) => …` visszahívás `({2:failed,0:copy}) => …` alakban fordul le.
- A `prod` gyártási módban a `manifest` alapján `i18nReg`-t generál, a `demo_manifest` alapján pedig `i18nDemo`-t az online demónak. A `comp` önálló komponens módban az `i18nComp(import.meta.url, …)` azonosítja a komponens saját nyelicsomagját.

A `@webc.site/compile/intl/compile.js`-ből importált nyelvi fordítási segédfüggvények:

- `devLangCode(comp_dir, from_lang, lang)`: beolvassa a komponens forrásszótárát és a megadott nyelv szócikkeit, fejlesztői módbeli nyelicsomag modul-kódot ad vissza. Ha a célnyelv hiányzik, a forrásnyelvre esik vissza.
- `compRead(dir, from_lang)`: beolvassa a komponens összes nyelvét, `{ keys, lang_li, fb_li, lang_map }`-t ad vissza; forrásszótár hiányában `undefined`-t. A `keys` a kulcsnév–számindex megfeleltetés, a `lang_map` a nyelv–szótár-objektum megfeleltetés.

### Önálló komponens közzététele

A `webc dl` közvetlenül beolvassa a komponensek saját szótárait, és újrahasznosítja a `compAssets`-t a nyelicsomagok generálásához, így kerülve el a rekurzív keresést és az almappák szócikkeinek keveredését.

`@webc.site/compile/pub.js`-ből importálva: `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. A `code` a közzéteendő modul forráskódja, a `comp` a komponens neve (elhagyás esetén megosztott blokkként kezeli), a `min_css` a `cssLoad` hívásba inlineolt stílus-szöveg, a `svg_hash_li` azokat a megosztott SVG-hash-értékek listája, amelyeket a modul fejléjébe kell importálni. A függvény a módosított forráskód-sztringet adja vissza: a letöltős változat relatív útvonalait CDN-útvonalakkal helyettesíti, beinjektálja a CSS-t és a megosztott SVG-t, valamint az importált `i18nComp` hívást a `./i18n/<comp>/`-re irányítja.

A komponensek globális alapértelmezett konfigurációja a könyvtárban lévő `default.js` fájlban található. A `webc dl` megőrzi a szerkeszthető forráskódot és összegyűjti annak függőségeit, a `webc pub` pedig `Komponenstev.default.js` néven publikálja a belépési pontot, miközben szinkronizálva átírja a `./_.js` és az egyéb komponensek iránti relatív importokat.

### Fájlok és típusok hasznos eszközei

Importálva a(z) `@webc.site/compile/fs.js`-ből:

- `posNorm(path_str)`: POSIX-irányú perjellel ( / ) ellátott útvonalra konvertálja; üres sztring esetén `'.'`-t ad vissza.
- `realDir(path_str)`: szimbolikus linkeket feloldva a tényleges könyvtárútvonalat normalizálva adja vissza; ha az útvonal nem létezik, a feloldott abszolút útvonalat adja vissza.
- `isDir(path_str)`: megvizsgálja, hogy az útvonal létezik-e és könyvtár-e.
- `isPathIn(parent, child)`: megvizsgálja, hogy a `child` a `parent`-ben van-e, vagy azonos-e a `parent`-tel.
- `dirClean(dir)`: rekurzív módon törli a könyvtárat, majd üres könyvtárként újjakreálja.
- `fileCopy(src, dst)`: létrehozza a cél szülőkönyvtárát és lemásolja a fájlt.
- `sha(input, len = 12, enc = 'base64url')`: lemetszett SHA-256 összefoglalót számol.
- `csvSplit(li = [])`: vesszővel tagolt paraméterlistát szétválogat, eltávolítva a duplikátumokat és az üres értékeket.
- `pkgVerRead(dir, fallback = '0.1.0')`: kiolvassa a megadott könyvtár `package.json` fájljának verziószámát.

A `@webc.site/compile/escape.js`-ből importálva: `attrEsc(val)`, `htmlEsc(val)` és `xmlEsc(val)`, amelyek rendre attribútumértékek, HTML-szöveg és XML-szöveg escapingjére szolgálnak. Mind a három a `&`, `<`, `>` és `"` karaktereket escape-lja, a másik kettő pedig rendre az egyenes idézőjelet `&#39;`-re illetve `&apos;`-re konvertálja.

Az `@webc.site/compile/type.js` fájlból importálja a típusvizsgáló függvényeket: `isStr(val)`, `isArr(val)`, `isBuf(val)` és `isObj(val)`. Ezek a konstruktor alapján határozzák meg az alapvető típusokat, `typeof` operátor vagy cross-realm ellenőrzés nélkül.

### Szkennelés és AST eszközök

A `@webc.site/compile/scan.js`-ből importálva:

- `dirSubList(dir)`：A megadott könyvtár alkönyvtérneveit adja vissza név szerint rendezve, a ponttal kezdődő elemeket kihagyva.
- Rekurzívan visszaadja az adott könyvtár összes fájlútvonalát, és lehetővé teszi egy megadott nevű felsőszintű elem kihagyását.
- `compScan(ui_root)`：Átvizsgálja a `_.js` vagy `_.styl` fájlokat tartalmazó komponenskönyvtárakat, és `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` elemekből álló listát ad vissza.
- A komponensek és a további könyvtárak nyelvkódjait egyesíti, majd rendezett, duplikátumoktól megtisztított listát ad vissza. A `comp_li` paraméterként átadhatók a `compScan` korábbi eredményei.

A következőből importálva: `@webc.site/compile/ast.js`

- Az oxc segítségével elemzi az ESM-t, és visszaadja a program AST-jét; szintaktikai hiba esetén `[ERR_MACRO_ARG, file_path, message]` hibát dob.
- Az oxc `Visitor` segítségével végigjárja az AST-t; a `handlers` paraméter a csomóponttípusokat használja kulcsként.

### compileNt

A következőből importálva: `@webc.site/compile/nt.js` — `compileNt` és `checkNt`. A könyvtárlista az első paraméter. Minden hívás külön olvasja be a konfigurációt, így párhuzamosan is fordíthatók.

A `compileNt(dir_li, options)` várakozással végrehajtva átvizsgálja a megadott könyvtárak `i18n/<nyelv>/_.nt` bejegyzéseit, majd a [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) és a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) segítségével nyelvi csomagokká fordítja őket:

- A `options` elhagyható. A `cwd` alapértelmezés szerint a jelenlegi munkakönyvtár, a `from_lang` értéke `zh`, a `mode` értéke `prod`, a `suffix` értéke pedig `.js`.
- Az `accept(dir)` függvény eldönti, hogy vizsgálnak-e egy könyvtárat, mielőtt belépne abba. A `dict_map` paraméter átadásával könyvtáronként megőrzi a már feldolgozott szótárakat, hogy az adott build során újra felhasználhatók legyenek. Az oldal a végső bájtok alapján nevezi el az erőforrásokat; a `suffix: null` beállítás kihagyja a köztes fájlnév hash-számítását.
- A bemutatókat alapértelmezés szerint kihagyja. Az `include_demo: true` bekapcsolja őket, míg a `demo_only: true` kizárólag a bemutatókat fordítja le. Ilyenkor a bemutatószótár hiánya is elfogadható, és üres listát, illetve üres erőforráslistát ad vissza. Más módban hiba jelentkezik, ha a forrásszótár nem található meg.
- ESM-modulokat állít elő, és szükség szerint beépíti az HTML-escape-t. Minden `manifest`-bejegyzés tartalmazza a komponens `id` azonosítóját, a kulcsneveket az indexekhez rendező `keys` tömböt, valamint a `lang_li` nyelvlistát. A szótár megőrzi az összes forrásnyelv kulcsát, és a forrásfájlok sorrendje szerint rendezi őket.
- A `dev` mód komponensenként kulcsnevekből álló objektumokat állít elő, támogatva a forró frissítések során történő beillesztést és átrendezést. A `comp` mód önálló komponensek és online bemutatók esetén index alapján olvasott tömböket állít elő. Mindkettő fájlútvonala `<comp_key>/<lang>.js`.
- A `prod` mód nyelvenként összesíti a fő komponens tömböket, és a SHA-256 első 12 karakterének base64url-kódolásával nevezi el a fájlokat. Hiányzó bejegyzések esetén automatikusan a forrásnyelv értékeivel pótolja őket, és a `diag_li` listába menti.
- Visszaadja: `{ manifest, asset_li, diag_li }`

### checkNt

A `checkNt(dir_li, cwd, from_lang)` várakozással végrehajtva ellenőrzi a komponens- és bemutatószótárakat. A munkakönyvtár elhagyása esetén a jelenlegi könyvtár kerül felhasználásra. A forrásnyelv elhagyása esetén az összes nyelv, megadása esetén csak az adott nyelv vizsgálata történik.

- Kötelezi, hogy minden nyelvkönyvtárban legfeljebb egyetlen `_.nt` fájl létezzen, a kulcsnévek feleljenek meg az azonosítói konvenciónak, az értékek csak sztringek vagy sztringtömbök legyenek, továbbá ellenőrzi a(z) [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) változóhelyek érvényességét

### Függőségek vizsgálata és ellenőrzése

Importálás a `@webc.site/compile/dep_li.js`-ből:

- Az `specScan(code, file_path)` függvény visszaadja a relatív elérési utat, a modul teljes nevét, valamint azt, hogy vannak-e exportok és van-e alapértelmezett export; felismeri a statikus importokat, az újratelepített exportokat, valamint a karakterláncot vagy interpoláció nélküli sablont használó dinamikus importokat.
- `importScan(code, file_path = 'input.js')`：elemzi a statikus `import` utasításokat és a literális dinamikus `import()` hívásokat, majd visszaadja a `{ rel_li, pkg_li }` objektumot; automatikusan eltávolítja a duplikátumokat, és kiszűri a `node:` valamint a `bun:` beépített protokollokat

A `depGraph` és a `depWalk` importálása az `@webc.site/compile/source.js` fájlból.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- A `root_li` a helyi és a külső komponensek gyökérkönyvtárait sorolja fel. Az `alias_root` az a könyvtár, amelyre az `@webc.site/ui/` mutat. A szoftlinkek megőrzik a projekten belüli logikai útvonalakat.
- A `scan(file)` minden buildnél csak egyszer elemzi ugyanazt a fájlt, megőrzi a hivatkozási és exportált információkat, majd felszabadítja a szintaktikus fát. Az `expand(spec, follow)` kiegészítheti a virtuális modulokhoz és a keretrendszer-aliasokhoz tartozó fájlokat.
- A `dependencies(dir, demo = false, entry_li = [])` átvizsgálja a megadott könyvtárat és a további belépési pontokat, és a komponenskönyvtárak a köztes útvonalakhoz való leképezését adja vissza. Alapértelmezés szerint kihagyja a bemutatókönyvtárat; a kifejezetten importált bemutatófájlok azonban továbbra is részt vesznek az ellenőrzésben.
- A `depWalk` minden új könyvtárnál meghívja a `check(dir, chain)` függvényt. Az eredményeket úgy rendezik, hogy a függőségek a függő elemek előtt álljanak. A vizsgálat lefedi a statikus importokat, a reexportálásokat, a dinamikus importokat, az erőforrás-címeket, valamint a stílus- és sablonbefoglalásokat. A nem literális dinamikus importokat kifejezetten futásidejű betöltésként kell jelölni.

### SVG-erőforrás-eszközök

- A `@webc.site/compile/svgDataUrl.js` alapértelmezés szerint exportálja az `svgDataUrl(source)` függvényt: egyszerű SVG-k üres karaktereit és idézőjeleit tömöríti, majd visszaad egy közvetlenül CSS-be írható `data:image/svg+xml,` címet. Szöveg, CDATA vagy vegyes idézőjelek esetén megőrzi az eredeti szerkezetet.
- A `@webc.site/compile/svgShare.js` alapértelmezés szerint exportálja az `svgShare(css_map, share)` függvényt: a `css_map` az erőforráskulcsokat CSS-szöveghez rendezi, míg a `share(hash, definition, owner_set)` fogadja a megosztott SVG-definíció hashét, a `--w_<hash>` változódefinícióját és a hozzá tartozó erőforráskulcsok halmazát. Ha egy erőforrás többször is felhasználásra kerül, a definíció az saját stíluslapjában marad; több erőforrás által közösen használt definíciókat a callback kezeli, a függvény pedig helyben módosítja a `css_map`-et.

### Hibakódok és konstansok

Importálva a(z) `@webc.site/compile/const.js`-ből:

- Számszerű hibakódok: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Módkonstansok: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

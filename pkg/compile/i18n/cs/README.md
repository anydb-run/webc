# @webc.site/compile

Používá OXC ke zkoumapání JS, eslint-scope k identifikaci importovaných vazeb, MagicString k přepisu zdrojového kódu a generování map zdrojů.

Plní tři klíčové kompilační úlohy: přepis volání `$i18n` uvnitř komponent, validaci a balení překladových položek `.nt` do kompaktních jazykových balíčků, skenování relativních i závislostí na balících třetích stran ve zdrojovém kódu.

## Použití

Ukázka ze souboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Ahoj,'],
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

## Rozhraní

### i18nFile

Importované z `@webc.site/compile`. Kompilátor rozpoznává `$i18n` relativně importovaný z `$i18n/_.js` a podporuje aliasy importů. Parametry nebo lokální proměnné se stejným názvem ve vnitřních funkcích zůstávají beze změny. Makro lze volat pouze přímo a přijímá jednu šipkovou funkci. Přirazení makra do jiné proměnné, předání více argumentů nebo použití destrukturních parametrů spustí `ERR_MACRO_ARG`. Název parametru se musí objevit ve zdrojovém slovníku.

- U `i18nFile(code, file_path, root, from_lang, options)` – `code` je zdrojový kód modulu, `file_path` je absolutní cesta modulu, `root` je kořenový adresář komponenty, `from_lang` je zdrojový jazyk. `options` zahrnuje `mode`, `manifest` a `demo_manifest`. `mode` může být `dev`, `prod` nebo `comp`. Poslední dvě položky jsou manifesty generované funkcí `compileNt`. Při absenci importovaného makra se vrátí `undefined` a volající zachová originální text. Při shodě s makrem se vrátí `{ code, map }`. V režimu nezávislé komponenty `comp` se mapy zdrojů nevytvářejí, `map` je `null`.
- Kompilátor vyhledává zdrojový slovník od aktuálního modulu směrem nahoru, až po adresář `demo/` nebo kořen projektu. Vstupní bod komponenty i pomocné moduly v podadresářích dodržují stejné pravidlo.
- Režim vývoje `dev` ověřuje názvy klíčů přímo proti zdrojovému slovníku, dekomponuje podle názvů klíčů a automaticky importuje `i18nDev` z `$i18n/dev.js`. Přehotová aktualizace umožňuje upravit pořadí položek. `devLangCode` kompiluje pouze požadovanou komponentu a jazyk.
- Produkční kallback se dekomponuje podle číselných indexů ze zdrojového slovníku. Pokud je index `copy` roven 0 a `failed` 2, kallback `(failed, copy) => …` se zkompiluje do `({2:failed,0:copy}) => …`.
- Produkční režim `prod` generuje `i18nReg` na základě `manifest` a pro online prezentaci `i18nDemo` na základě `demo_manifest`. Režim nezávislé komponenty `comp` používá `i18nComp(import.meta.url, …)` k lokalizaci vlastního jazykového balíčku komponenty.

Funkce pro kompilaci jazyků importované z `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Načte zdrojový slovník komponenty a položky pro zadaný jazyk a vrátí kód modulu jazykového balíčku pro vývojový režim. Pokud chybí cílový jazyk, použije se jako záložní zdrojový jazyk.
- `compRead(dir, from_lang)`: Načte všechny jazyky komponenty a vrátí `{ keys, lang_li, fb_li, lang_map }`; pokud zdrojový slovník neexistuje, vrátí `undefined`. `keys` je mapování názvů klíčů na číselné indexy a `lang_map` je mapování jazyků na objekty slovníků.

### Publikování samostatné komponenty

`webc dl` přímo načte vlastní slovníky jednotlivých komponent, opětuje `compAssets` ke generování jazykových balíčků a předejde rekurzivnímu skenování i zapojení položek z podsložek.

Z `@webc.site/compile/pub.js` importujte `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` je zdrojový kód modulu určeného k publikaci, `comp` je název komponenty (pokud je vynechán, modul se zpracuje jako sdílený blok), `min_css` je text stylů vložený do volání `cssLoad` a `svg_hash_li` je seznam sdílených SVG hashů, které je třeba importovat do hlavičky modulu. Funkce vrací upravený řetězec zdrojového kódu: relativní cesty z verze ke stažení přepíše na cesty CDN, vloží CSS a sdílená SVG a přesměruje volání `i18nComp` na `./i18n/<comp>/`.

Globální výchozí konfiguraci komponenty umístěte do souboru `default.js` ve stejném adresáři. `webc dl` zachovává editovatelný zdrojový kód a sbírá jeho závislosti, `webc pub` publikuje vstupní bod jako `název_komponenty.default.js` a synchronně přepisuje relativní importy vůči `./_.js` a dalším komponentám.

### Nástroje pro soubory a typy

Importováno z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Unifikačně převádí na POSIX cestu s přímým lomítkem; prázdný řetězec vrátí `'.'`.
- `realDir(path_str)`: Normalizuje a vrací skutečnou cestu adresáře po rozbalení symbolických odkazů; pokud cesta neexistuje, vrátí rozbalenou absolutní cestu.
- `isDir(path_str)`: Zjistí, zda daná cesta existuje a je adresářem.
- `isPathIn(parent, child)`: Zjistí, zda se `child` nachází uvnitř `parent`, nebo zda je s ním totožná.
- `dirClean(dir)`: Rekurzivně smaže adresář a znovu ho vytvoří jako prázdný.
- `fileCopy(src, dst)`: Vytvoří cílový nadřazený adresář a zkopíruje soubor.
- `sha(input, len = 12, enc = 'base64url')`: Vypočte oříznutý SHA-256 otisk.
- `csvSplit(li = [])`: Rozdělí čárkou oddělený seznam parametrů a odstraní duplicitní i prázdné položky.
- `pkgVerRead(dir, fallback = '0.1.0')`: Přečte číslo verze ze souboru `package.json` v cílovém adresáři.

Z `@webc.site/compile/escape.js` se importuje `attrEsc(val)`, `htmlEsc(val)` a `xmlEsc(val)`, které slouží k escapování hodnot atributů, HTML textu a XML textu. Všechny tři eskapují znaky `&`, `<`, `>` a `"`, přičemž `htmlEsc` a `xmlEsc` navíc eskapují jednoduché uvozovky jako `&#39;` a `&apos;` (podle toho, o kterou funkci jde).

Z `@webc.site/compile/type.js` importujte funkce pro určení typu `isStr(val)`, `isArr(val)`, `isBuf(val)` a `isObj(val)`. Určují základní typ podle konstruktoru a nepoužívají `typeof` ani kontrolu napříč realm-y.

### Nástroje pro skenování a AST

Z `@webc.site/compile/scan.js` se importuje:

- `dirSubList(dir)` : Vrátí seznam názvů podadresářů v daném adresáři seřazených podle názvu, přičemž se ignorují položky začínající tečkou.
- `walkFiles(dir, skip_name = '')` : Rekurzivně vrátí všechny cesty k souborům v daném adresáři, lze přitom přeskočit položku s daným názvem na nejvyšší úrovni.
- `compScan(ui_root)` : Prohledá adresáře komponent obsahující `_.js` nebo `_.styl` a vrátí seznam ve tvaru `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)` : Spojí jazykové kódy z komponent a dodatečných adresářů a vrátí seřazený seznam bez duplicit. Do `comp_li` lze předat již existující výsledek z `compScan` k opakovému použití.

Importujte z `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)` : Pomocí oxc analyzuje ESM a vrátí AST programu; při syntaktické chybě vyhodí `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)` : Prochází AST pomocí oxc `Visitor`, přičemž `handlers` mapuje typy uzlů na obslužné funkce.

### compileNt

Importujte z `@webc.site/compile/nt.js` funkce `compileNt` a `checkNt`. Seznam adresářů se předává jako první parametr. Každé volání samostatně načte konfiguraci, takže kompilaci lze provádět souběžně.

`await compileNt(dir_li, options)` prohledá v zadaných adresářích položky `i18n/<jazyk>/_.nt` a pomocí [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) je zkompiluje do jazykových balíčků:

- Parametr `options` lze vynechat. `cwd` výchozě používá aktuální pracovní adresář, `from_lang` výchozě `zh`, `mode` výchozě `prod`, `suffix` výchozě `.js`.
- `accept(dir)` rozhoduje o skenování před vstupem do adresáře. Předáním `dict_map` lze pro daný adresář zachovat již analyzovaný slovník pro opětovné využití v rámci stejné kompilace. Stránka pojmenovává zdroje podle jejich konečných bajtů; nastavením `suffix: null` se přeskočí výpočet hashe prozatímních názvů souborů.
- Výchozce se ukázky přeskočí. Pomocí `include_demo: true` je zahrňte nebo pomocí `demo_only: true` kompilujte pouze ukázky. Při kompilaci pouze ukázek je přípustné, že chybí slovník ukázky; v takovém případě se vrátí prázdný manifest a prázdný seznam zdrojů. V ostatních režimech chyba nastane, pokud se zdrojový slovník nenajde.
- Výstup ESM modulů s vestavěným HTML escapováním dle potřeby. Každá položka `manifest` obsahuje číslo komponenty `id`, mapování názvů klíčů na indexy `keys` a seznam jazyků `lang_li`. Slovník zachovává všechny klíče zdrojového jazyka, seřazené podle pořadí v zdrojových souborech.
- `dev` pro každou komponentu vygeneruje objekt s názvy klíčů a podporuje vložení i přeuspořádání položek při teplých aktualizacích. `comp` vygeneruje pole čtené podle indexu pro samostatné komponenty a živé dema. Oba používají cestu souboru `<comp_key>/<lang>.js`.
- `prod` agreguje pole hlavních komponent podle jazyka a jako název souboru používá prvních 12 znaků SHA-256 v base64url; chybějící položky se automaticky doplní zpětným výplňováním zdrojovým jazykem a zapíší se do `diag_li`
- Vrací `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontroluje slovníky komponent i dem. Pokud je pracovní adresář vynechan, použije se aktuální adresář. Pokud je zdrojový jazyk vynechan, kontrolují se všechny jazyky; pokud je zadán, kontroluje se pouze onen jazyk.

- Vynucuje, aby v adresáři každého jazyka existoval nejvýše jeden soubor `_.nt`, aby názvy klíčů odpovídaly pravidlům identifikátorů a aby hodnoty byly pouze řetězci nebo poli řetězců; dále validuje platnost proměnných slotů [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skenování a kontrola závislostí

Import z `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` vrací relativní cestu, úplný název modulu, přítomnost exportů a přítomnost výchozího exportu; rozpoznává statické importy, reexporty a dynamické importy pomocí řetězců nebo šablon bez interpolace.
- `importScan(code, file_path = 'input.js')`：Analyzuje statické `import` i dynamické `import()` v podobě literálů, vrací `{ rel_li, pkg_li }`; automaticky odstraňuje duplikáty a filtruje vestavěné protokoly `node:` a `bun:`

Z `@webc.site/compile/source.js` importujte `depGraph` a `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` uvádí kořenové adresáře místních a externích komponent. `alias_root` je adresář, na který odkazuje `@webc.site/ui/`. Symbolické odkazy zachovávají logickou cestu v rámci projektu.
- `scan(file)` analyzuje stejný soubor při každé kompilaci pouze jednou, zachovává informace o referencích a exportech a uvolňuje syntaktický strom. `expand(spec, follow)` může doplnit soubory odpovídající virtuálním modulům a aliasům frameworku.
- `dependencies(dir, demo = false, entry_li = [])` skenuje adresář a další vstupní body a vrací mapování adresářů komponent na mezilehlé cesty. Výchozím nastavením je přeskočení demonstračních adresářů; explicitně importované demonstrační soubory jsou však stále zahrnuty do kontroly.
- `depWalk` při každém vstupu do nového adresáře zavolá `check(dir, chain)`. Výsledky jsou seřazeny podle pořadí závislostí. Skenování zahrnuje statické importy, opětovné exporty, dynamické importy, adresy zdrojů a zahrnutí stylů a šablon. Dynamické importy, které nejsou literály, musí být explicitně označeny jako načítané v době spuštění.

### Nástroje pro SVG zdroje

- `@webc.site/compile/svgDataUrl.js` výchozí export `svgDataUrl(source)`: komprimuje mezery a uvozovky ve jednoduchých SVG a vrátí adresu `data:image/svg+xml,` kterou lze přímo zapísat do CSS. Pokud obsahuje text, CDATA nebo míchané uvozovky, zachovává původní strukturu.
- `@webc.site/compile/svgShare.js` výchozí export `svgShare(css_map, share)`: `css_map` je mapování klíčů zdrojů na CSS text; `share(hash, definition, owner_set)` přijímá hash sdílené SVG definice, definici proměnné `--w_<hash>` a množinu vlastnických klíčů zdrojů. Pokud je zdroj znovu použit pouze jednou, zůstává ve vlastním listu stylů; definice sdílené mezi více zdroji se předají zpětnému volání; funkce upravená na místě reálně přepisuje `css_map`.

### Kódy chyb a konstanty

Importováno z `@webc.site/compile/const.js`:

- Číselné kódy chyb: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Konstanty režimů: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

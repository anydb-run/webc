# @webc.site/compile

Použite OXC na analýzu JS, eslint-scope na identifikáciu viazaní importov a MagicString na úpravu zdrojového kódu a generovanie zdrojových máp.

Splní tri hlavné kompilačné úlohy: prepisuje volania `$i18n` v komponentoch, overuje a balí prekladové položky `.nt` do kompaktných jazykových balíkov a skenuje relatívne aj závislosti na balíkoch tretích strán vo zdrojovom kóde.

## Použitie

Ukážka pochádza zo súboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Ahoj,']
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

## Rozhranie

### i18nFile

Importujte z `@webc.site/compile`. Kompilátor rozpozná `$i18n` importované relatívne z `$i18n/_.js` a podporuje aliasy importov. Parametre alebo lokálne premenné s rovnakým menom vo vnútorných funkciách sa ponechajú bez zmeny. Makro možno iba priamo zavolať a prijíma jednu šípkovú funkciu. Priradenie makra inej premennej, odovzdanie viacerých argumentov alebo použitie dekonštrukcie spustí chybu `ERR_MACRO_ARG`. Mená argumentov musia byť uvedené v zdrojovom slovníku.

- `i18nFile(code, file_path, root, from_lang, options)` má `code` ako zdrojový kód modulu, `file_path` ako absolútnu cestu modulu, `root` ako koreňový adresár komponentu a `from_lang` ako zdrojový jazyk. `options` obsahuje `mode`, `manifest` a `demo_manifest`. `mode` môže mať hodnotu `dev`, `prod` alebo `comp`; posledné dve položky sú zoznamy vygenerované funkciou `compileNt`. Ak nie je žiadne makro importované, funkcia vráti `undefined` a volajúci kód ponechá pôvodný text. Po nájdení makra vráti `{ code, map }`. V režime nezávislých komponentov `comp` sa zdrojová mapa negeneruje a `map` má hodnotu `null`.
- Kompilátor vyhľadáva zdrojový slovník smerom nahor od aktuálneho modulu až po adresár `demo/` alebo koreň projektu. Vstupné súbory komponentov a pomocné moduly v podadresároch dodržiavajú rovnaké pravidlo.
- V režime vývoja `dev` sa názvy kľúčov overujú priamo v zdrojovom slovníku a dekonštruujú podľa názvov kľúčov. Funkcia `i18nDev` sa automaticky importuje z `$i18n/dev.js`. Pri horúcej aktualizácii možno meniť poradie položiek. `devLangCode` kompiluje iba požadovaný komponent a jazyk.
- Vo výrobe sa dekonštrukcia spätnej výzvy vykonáva podľa číselných indexov v zdrojovom slovníku. Ak má `copy` index 0 a `failed` index 2, spätná výzva `(failed, copy) => …` sa skompiluje na `({2:failed,0:copy}) => …`.
- Režim výroby `prod` generuje `i18nReg` podľa `manifest` a pre online ukážky generuje `i18nDemo` podľa `demo_manifest`. Režim nezávislých komponentov `comp` používa `i18nComp(import.meta.url, …)` na lokalizáciu vlastného jazykového balíka komponentu.

Funkcie na pomoc pri kompilácii jazykov importované z `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: načíta zdrojový slovník komponentu a položky určeného jazyka a vráti kód modulu jazykového balíka v režime vývoja. Ak chýba cieľový jazyk, použije sa zdrojový jazyk ako záložná možnosť.
- `compRead(dir, from_lang)`: načíta všetky jazyky komponentu a vráti `{ keys, lang_li, fb_li, lang_map }`. Ak zdrojový slovník neexistuje, vráti `undefined`. `keys` predstavuje mapovanie názvov kľúčov na číselné indexy a `lang_map` mapuje jazyky na objekty slovníka.

### Uverejňovanie nezávislých komponentov

`webc dl` priamo načíta vlastné slovníky jednotlivých komponentov a opätovne použije `compAssets` na generovanie jazykových balíkov, čím sa zabráni rekurzívnemu skenovaniu a zahrnutiu položiek z podadresárov.

Importujte `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` z `@webc.site/compile/pub.js`. `code` je zdrojový kód modulu určený na uverejnenie, `comp` je názov komponentu; ak sa vynechá, modul sa spracuje ako zdieľaný blok. `min_css` obsahuje štýly vložené do výzvy `cssLoad` a `svg_hash_li` je zoznam hashov zdieľaných obrázkov SVG, ktoré treba importovať na začiatku modulu. Funkcia vráti upravený zdrojový kód ako reťazec. Prepíše relatívne cesty stiahnutej verzie na cesty CDN, vloží CSS a zdieľané SVG a presmeruje volanie importovaného `i18nComp` na `./i18n/<comp>/`.

Globálne predvolené nastavenie komponentu sa nachádza v súbore `default.js` v rovnakom adresári. `webc dl` zachová editovateľný zdrojový kód a zberá jeho závislosti, `webc pub` publikuje vstupný bod ako `názovKomponentu.default.js` a synchronne prepíše relatívne dovozy pre `./_.js` a iné komponenty.

### Nástroje pre súbory a typy

Importované z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Unifikovane prevedie na cestu s pozitívnou kosou útlakou v formáte POSIX, pre prázdny reťazec vráti `'.'`.
- `realDir(path_str)`: Normalizovaná skutočná adresa adresára po vyriešení symbolických odkazov; ak cesta neexistuje, vráti vyriešenú absolútnu cestu.
- `isDir(path_str)`: Zistí, či cesta existuje a je adresárom.
- `isPathIn(parent, child)`: Zistí, či `child` sa nachádza vo vnútri `parent` alebo je rovnaký ako `parent`.
- `dirClean(dir)`: Rekurzívne vymaže adresár a následne ho znova vytvorí ako prázdny.
- `fileCopy(src, dst)`: Vytvorí cieľový rodičovský adresár a skopíruje súbor.
- `sha(input, len = 12, enc = 'base64url')`: Vypočíta skrátený súhrn SHA-256.
- `csvSplit(li = [])`: Rozdelí zoznam parametrov oddelených čiarkou a odstráni duplikáty aj prázdne položky.
- `pkgVerRead(dir, fallback = '0.1.0')`: Prečíta verziu z `package.json` v cieľovom adresári.

Z `@webc.site/compile/escape.js` sa importujú `attrEsc(val)`, `htmlEsc(val)` a `xmlEsc(val)`, určené resp. pre escapovanie hodnoty atribútu, HTML textu a XML textu. Všetky tri escapujú `&`, `<`, `>` a `"`, pritom posledné dva jednokótovku escapujú resp. do `&#39;` a `&apos;`.

Z `@webc.site/compile/type.js` importujte funkcie na určovanie typu `isStr(val)`, `isArr(val)`, `isBuf(val)` a `isObj(val)`. Základné typy určujú podľa konštruktora, bez použitia `typeof` ani kontroly naprieč realmami.

### Nástroje na skenovanie a AST

Z `@webc.site/compile/scan.js` sa importujú:

- `dirSubList(dir)`: Vráti zoznam mien podadresárov v danom adresári, zoradených podľa mena, pričom položky začínajúce bodkou sa ignorujú.
- `walkFiles(dir, skip_name = '')`: Rekurzívne vráti cesty ku všetkým súborom v danom adresári; umožňuje preskočiť políku s uvedeným menom na najvyššej úrovni.
- `compScan(ui_root)`: Prehľadá adresáre komponentov obsahujúce súbory `_.js` alebo `_.styl` a vráti zoznam objektov `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Spojí jazykové kódy z komponentov a dodatočných adresárov a vráti zoradený zoznam bez duplikátov. Do `comp_li` možno odovzdať už existujúce výsledky z `compScan` na opätovné využitie.

Importovať z `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Pomocou oxc analyzuje ESM a vráti AST programu. V prípade syntaktickej chyby vyhodí `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Prejde AST pomocou návštevníka oxc `Visitor`; `handlers` mapuje typy uzlov ako kľúče.

### compileNt

Importovať z `@webc.site/compile/nt.js` funkcie `compileNt` a `checkNt`. Zoznam adresárov sa odovzdáva ako prvý parameter. Každé volanie samostatne načíta konfiguráciu, takže kompiláciu možno vykonávať paralelne.

`await compileNt(dir_li, options)` prehľadá položky `i18n/<jazyk>/_.nt` v uvedených adresároch a pomocou [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ich skompiluje do jazykových balíkov:

- Možno vynechať `options`. `cwd` predvolene používa aktuálny pracovný adresár, `from_lang` predvolene `zh`, `mode` predvolene `prod`, `suffix` predvolene `.js`.
- `accept(dir)` rozhoduje pred vstupom do adresára, či sa má skenovať. Preposlaním `dict_map` sa analyzované slovníky uložia podľa adresára a dajú opäť použiť v rámci tej istej kompilácie. Stránka pomenúva zdroje podľa konečného bytového obsahu; nastavením `suffix: null` sa preskočí výpočet hashu medziľahlých názvov súborov.
- Predvolene sa preskočí ukážka. Pomocou `include_demo: true` zahrnite ukážku, alebo pomocou `demo_only: true` kompilujte iba ukážku. Pri kompilácii iba ukážky je povolená absencia slovníka ukážky – vráti sa prázdny manifest a prázdny zoznam zdrojov. V ostatných režimoch sa pri nájdení chýbajúceho zdrojového slovníka vygeneruje chyba.
- Výstupom je modul ESM s integrovaným HTML escapovaním podľa potreby. Každá položka `manifest` obsahuje číslo komponentu `id`, mapovanie názvov kľúčov na indexy `keys` a zoznam jazykov `lang_li`. Slovník zachováva všetky kľúče zdrojových jazykov, zoradené podľa poradia v zdrojových súboroch.
- `dev` výstupuje objekty s názvami kľúčov podľa komponentu, podporuje vkladanie a preskupovanie položiek pri horúcej aktualizácii. `comp` pre samostatné komponenty a online ukážku výstupuje pole čítané podľa indexov. Súbory oboch režimov majú cestu `<comp_key>/<lang>.js`.
- `prod` zhromažďuje pole hlavných komponentov podľa jazyka a používa prvých 12 znakov SHA-256 v base64url ako názvy súborov. Chýbajúce položky sa automaticky doplnia fallbackom zo zdrojového jazyka a zaznamenajú sa do `diag_li`
- Vracia `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontroluje komponenty a slovníky ukážok. Pri vynechaní pracovného adresára sa použije aktuálny adresár. Pri vynechaní zdrojového jazyka sa skontrolujú všetky jazyky, pri zadaní iba uvedený jazyk.

- Vyžaduje, aby v adresári každého jazyka existoval najviac jeden súbor `_.nt`, aby názvy kľúčov spĺňali pravidlá pre identifikátory a aby hodnoty boli iba reťazce alebo polia reťazcov; zároveň overuje platnosť premenných slotov [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skenovanie a kontrola závislostí

Importovať z `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` vracia relatívnu cestu, úplný názov modulu, prítomnosť exportu a prítomnosť predvoleného exportu. Rozoznáva statické importy, reexporty a dynamické importy s použitím reťazcov alebo šablón bez interpolácie.
- `importScan(code, file_path = 'input.js')`: Vyčíta štatické `import` aj literálne dynamické `import()`, vráti `{ rel_li, pkg_li }`, automaticky odstráni duplikáty a filteruje vestavané protokoly `node:` a `bun:`

Z `@webc.site/compile/source.js` importujte `depGraph` a `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` obsahuje zoznam koreňových priečinkov lokálnych a externých komponentov. `alias_root` je priečinok, na ktorý odkazuje `@webc.site/ui/`. Symbolické odkazy zachovávajú logickú cestu v rámci projektu.
- `scan(file)` pri každej kompilácii analyzuje rovnaký súbor iba raz, zachová informácie o referenciách a exportoch a uvoľní syntaktický strom. `expand(spec, follow)` môže doplniť súbory zodpovedajúce virtuálnym modulom a aliasom frameworku.
- `dependencies(dir, demo = false, entry_li = [])` skenuje priečinok a ďalšie vstupné body a vracia mapovanie priečinkov komponentov na medzipriečinky. Predvolene preskakuje priečinky s ukážkami, no explicitne importované ukážkové súbory sa stále zapájajú do kontroly.
- `depWalk` po vstupe do každého nového priečinka zavolá `check(dir, chain)`. Výsledky sú zoradené tak, aby závislosti boli uvedené pred nimi. Skenovanie zahŕňa statické importy, reexporty, dynamické importy, adresáre zdrojov, štýly a inklúzie šablón. Dynamické importy, ktoré nie sú literálmi, musia byť explicitne označené ako načítanie počas behu.

### Nástroje pre SVG zdroje

- `@webc.site/compile/svgDataUrl.js` predvolene exportuje `svgDataUrl(source)`: komprimuje medzery a úvodzovky v jednoduchých SVG a vráti adresu `data:image/svg+xml,`, ktorú možno priamo zapísať do CSS. Pri prítomnosti textu, CDATA alebo zmiešaných úvodzoviek zachová pôvodnú štruktúru.
- `@webc.site/compile/svgShare.js` predvolene exportuje `svgShare(css_map, share)`: `css_map` je mapovanie kľúčov zdrojov na text CSS, `share(hash, definition, owner_set)` prijíma hash zdieľanej SVG definície, definíciu premennej `--w_<hash>` a množinu kľúčov zdrojov, ktorým definícia patrí. Pri opätovnom použití v jedinom zdroji zostáva vo vlastnej tabuľke štýlov; definíciu zdieľanú viacerými zdrojmi spracuje spätné volanie. Funkcia priamo upraví `css_map`.

### Kódy chýb a konštanty

Importované z `@webc.site/compile/const.js`:

- Číselné kódy chýb: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konštanty režimov: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

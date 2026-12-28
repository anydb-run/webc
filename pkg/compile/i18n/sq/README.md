# @webc.site/compile

Përdoret OXC për analizimin e JS, eslint-scope për njohjen e lidhjeve të importuara, dhe MagicString për rishkrirjen e kodit burimor dhe gjenerimin e hartës së burimit.

Përfundon tri detyra kryesore të kompilimit: rishkrimi i thirrjeve `$i18n` brenda komponentëve, verifikimi dhe paketimi i termave të përkthimit `.nt` në paketa gjuhëje të ngjeshme, skanimi i varësive relative dhe të paketa të palëve të treta në kodin burimor.

## Përdorimi

Shembull vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Përshëndetje,'],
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

## Interfasi

### i18nFile

Importohet nga `@webc.site/compile`. Kompiluesi njeh `$i18n` të importuar relativisht nga `$i18n/_.js` dhe mbështet alias-et e importimit. Parametrat ose variablat lokale me emër të njëjtë brenda funksionit të brendshëm lihen siç janë. Makrot thërrret vetëm drejtpërdrejt dhe pranon një funksion shigjetë. Caktimi i makros për një variabël tjetër, kalimi i më shumë se një argumenti ose përdorimi i formimit të dekonstruimit shkakton `ERR_MACRO_ARG`. Emri i parametrat duhet të jetë i pranishëm në fjalorin e burimit.

- Te `i18nFile(code, file_path, root, from_lang, options)`, `code` është kodi burimor i modulit, `file_path` është shtegu absolut i modulit, `root` është direktorja rrënjë e komponentit, `from_lang` është gjuha e burimit. `options` përmban `mode`, `manifest` dhe `demo_manifest`; `mode` mund të jetë `dev`, `prod` ose `comp`, dy të fundit janë manifestet e gjeneruara nga `compileNt`. Pa importim makros kthen `undefined` dhe thirrësi mban tekstin origjinal. Pas goditjes së makros kthen `{ code, map }`; në mënyrën e komponentit të pavarur `comp` s'gjenerohet hartë burimi, `map` është `null`.
- Kompiluesi kërkon fjalorin e burimit nga moduli aktual drejt lart, deri te `demo/` ose rrënja e projektit. Hyrja e komponentit dhe modulat ndihmëse në nëndirectorë ndjekin të njëjtin rregull.
- Në mënyrën e zhvillimit `dev`, emrat e çelëve verifikohen drejtpërdrejt me fjalorin e burimit, dekonstruhen sipas emrit të çelësit dhe importohet automatikisht `i18nDev` nga `$i18n/dev.js`. Përditësimi i nxehtë mund të rregullojë rendin e artikujve. `devLangCode` kompilon vetëm komponentin dhe gjuhën e kërkuar.
- Thirrja kthimore e prodhimit dekonstruagon sipas nëndeksit numerik të fjalorit të burimit. Nëse nëndeksi i `copy` është 0 dhe ai i `failed` është 2, thirrja kthimore `(failed, copy) => …` kompilohet si `({2:failed,0:copy}) => …`.
- Në mënyrën e prodhimit `prod`, gjenerohet `i18nReg` sipas `manifest` dhe `i18nDemo` për demonstrimin në internet sipas `demo_manifest`. Në mënyrën e komponentit të pavarur `comp` përdoret `i18nComp(import.meta.url, …)` për të vendosur paketën e gjuhës së vet komponentit.

Funksionet ndihmëse për kompilimin e gjuhëve të importuara nga `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: lexon fjalorin e burimit të komponentit dhe artikujt e gjuhës së caktuar, kthen kodin e modulit të paketës së gjuhës për mënyrën e zhvillimit. Kur gjuha e synuar mungon, përdoret gjuha e burimit si mbulim.
- `compRead(dir, from_lang)`: lexon të gjitha gjuhët e komponentit, kthen `{ keys, lang_li, fb_li, lang_map }` dhe `undefined` kur s'ka fjalor burimi. `keys` është marrja nga emri i çelësit te nëndeksi numerik, `lang_map` është marrja nga gjuha te objekti i fjalorit.

### Publikimi i komponentëve të pavarur

`webc dl` lexon direkt fjalorin e vet të secilit komponent, ripërdor `compAssets` për gjenerimin e paketeve gjuhësore, duke shmangur skanimin rekursiv dhe përzienjen e artikujve nga nëndirectorët.

Importohet nga `@webc.site/compile/pub.js` `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` është kodi burimor i modulit për publikim, `comp` është emri i komponentit, kur lëhet bosh trajtohet si blok i përbashkët, `min_css` është teksti i stilit i vendosur brenda thirrjes `cssLoad`, `svg_hash_li` është lista e hash-ve të përbashkët SVG që duhen importuar në krye të modulit. Funksioni kthen vargun e kodit burimor të rishkuruar, rishkruan shtegjet relative të botimit të shkarkimit si shtegje CDN, injektues CSS dhe SVG të përbashkët dhe e drejton thirrjen e importuar `i18nComp` drejt `./i18n/<comp>/`.

Konfigurimi parazgjedhur global i komponentit vendoset në `default.js` në të njëjtën direktorë. `webc dl` ruaj burimin e redaktueshëm dhe merr varësitë e tij, ndërsa `webc pub` publikon hyrjen si `emri_i_komponentit.default.js`, duke rishkruar sinkron importimet relative ndaj `./_.js` dhe komponentëve tjerë.

### Mjete skedarësh dhe llojesh

Importohet nga `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konvertim i bashkueshëm në rrugë POSIX me pjeshka të drejtë; kthen `'.'` për varg bosh.
- `realDir(path_str)`: Rruga e vërtetë e direktorisë pas rezolutimit të lidhjeve simbolike; kur rruga nuk ekziston, kthen rrugën absolute të rezolvuar.
- `isDir(path_str)`: Verifikon nëse rruga ekziston dhe është direktorë.
- `isPathIn(parent, child)`: Verifikon nëse `child` ndodhet brenda `parent` ose është identike me `parent`.
- `dirClean(dir)`: Fshin direktorin rekursisht dhe e krijon përsëri si direktor bosh.
- `fileCopy(src, dst)`: Krijon direktorin prind të destinacionit dhe kopjon skedarin.
- `sha(input, len = 12, enc = 'base64url')`: Llogarit përmirësimin (digest) të shkurtuar SHA-256.
- `csvSplit(li = [])`: Ndaj listën e parametra të ndarë me presje, duke hequr përsërdytjet dhe boshtat.
- `pkgVerRead(dir, fallback = '0.1.0')`: Lexon numrin e versionit nga `package.json` në direktorin e destinacionit.

Importuar nga `@webc.site/compile/escape.js`: `attrEsc(val)`, `htmlEsc(val)` dhe `xmlEsc(val)`, të përdorura përkatësisht për shfryrjen e vlerave të attributeve, tekstit HTML dhe tekstit XML. Të tre shfryrojnë `&`, `<`, `>` dhe `"`; dytja dhe e terta shfryrojnë përkatësisht veçoren e vetme si `&#39;` dhe `&apos;`.

Importoni nga `@webc.site/compile/type.js` funksionet e kontrollit të tipit `isStr(val)`, `isArr(val)`, `isBuf(val)` dhe `isObj(val)`. Ato përcaktojnë tipet bazë sipas konstruktorit, pa përdorur `typeof` as pa kryer kontrolle ndërmjet realm-eve.

### Mjete skanimi dhe AST

Importuar nga `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Kthen listën e emrave të nëndrejtorive nën `dir`, të renditura sipas emrit dhe duke anashkaluar ato që fillojnë me pikë.
- `walkFiles(dir, skip_name = '')`: Kthen rekursivisht të gjitha shtigjet e skedarëve nën `dir`; mund të anashkalohet elementi i nivelit të sipërm me emër të caktuar.
- `compScan(ui_root)`: Skanon drejtoritë e komponentëve që përmbajnë `_.js` ose `_.styl` dhe kthen një listë me `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Bashkon kodet gjuhësore nga komponentët dhe drejtoritë shtesë dhe kthen një listë të renditur dhe pa përsëritje. `comp_li` mund të përdorë rezultatet ekzistuese të `compScan` për ripërdorim.

Importoni nga `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Përdor oxc për të analizuar ESM, kthen AST-në e programit; në rast gabimi sintaksor, hedh `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Përdor `Visitor`-in e oxc për të përshkuar AST-në; `handlers` përdor llojet e nyjeve si çelësa.

### compileNt

Importoni `compileNt` dhe `checkNt` nga `@webc.site/compile/nt.js`. Lista e drejtorive vendoset si parametri i parë. Çdo thirrje lexon konfigurimin në mënyrë të pavarur, ndaj kompilimi mund të kryhet paralelisht.

`await compileNt(dir_li, options)` skanon fjalët `i18n/<gjuhë>/_.nt` në drejtoritë e caktuara dhe i kompilon në paketa gjuhësore duke përdorur [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dhe [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` mund të anashkalohet. `cwd` si parazgjedhur merr direktorinë aktuale të punës, `from_lang` si parazgjedhur është `zh`, `mode` si parazgjedhur është `prod`, `suffix` si parazgjedhur është `.js`.
- `accept(dir)` vendos nëse do të skanohet një direktori përpara hyrjes në të. Duke i kaluar `dict_map`, mund të ruhen fjalorët e analizuar sipas direktorive për përdorim të mëvonshëm gjatë së njëjtës ndërtim. Faqja i emëron burimet sipas byte-ve përfundimtarë; vendosja e `suffix: null` anashkalon llogaritjen e hash-it të emrave të skedarëve ndërmjetës.
- Si parazgjedhur, demonstrimi anashkalohet. Përdorni `include_demo: true` për ta përfshirë demonstrimin ose `demo_only: true` për të kompiluar vetëm demonstrimin. Kur kompilohet vetëm demonstrimi, lejohet të mos ketë fjalor demonstrimi; kthen listë bosh manifesti dhe listë bosh burimesh. Në modalitetet e tjera, nëse fjalori burim nuk gjendet, jepet gabim.
- Prodhon module ESM dhe, sipas nevojës, integron eskapimin e HTML-it. Çdo hyrje e `manifest` përmban numrin e komponentit `id`, hartimin nga emrat e çelësave te indekset `keys` dhe listën e gjuhëve `lang_li`. Fjalori ruan të gjitha çelësat e gjuhëve burim dhe i rendit sipas renditjes së skedarit burim.
- `dev` prodhon sipas komponentit objekte me emra çelësash, duke mbështetur futjen dhe rirreshtimin e terma gjatë përditësimit të nxehtë. `comp` prodhon për komponentët e pavarur dhe demonstrimet online vektorë që lexohen sipas indekstit. Për të dyja, rruga e skedarit është `<comp_key>/<lang>.js`.
- `prod` i përbledh sipas gjuhës vektorët e komponentit kryesor dhe përdor 12 bitët e parë të SHA-256 të koduar me base64url si emër skedari; terma që mungojnë plotësohen automatikisht me rikthimin në gjuhën burim dhe shënohen në `diag_li`
- Kthen `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrollon fjalorët e komponentëve dhe të demonstrimeve. Nëse direktoria e punës anashkalohet, përdoret direktoria aktuale. Nëse gjuha burim anashkalohet, kontrollohen të gjitha gjuhët; nëse specifikohet, kontrollohet vetëm ajo gjuhë.

- Detyron që në secilin direktori gjuhëje të ekzistojë vetëm një skedar `_.nt`, emrat e çelave të përmbushin normat e identifikuesve dhe vlerat të jenë vetëm secila ose masë secilash, dhe verifikon ligjshmërinë e vendeve të ndryshoreshve [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skanimi dhe kontrolli i varësive

Importo nga `@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` kthen rrugën relative, emrin e plotë të modulit, nëse ka eksporte dhe nëse ka një eksport parazgjedhor, duke identifikuar importet statike, ri-eksportet si dhe importet dinamike që përdorin vargje ose shabllone pa interpolim.
- `importScan(code, file_path = 'input.js')`：shkëput `import`-et statike dhe `import()`-et dinamike me letra, duke kthyer `{ rel_li, pkg_li }`; heq automatikisht duplikatat dhe filtron protokollet e integruara `node:` dhe `bun:`

Importo `depGraph` dhe `depWalk` nga `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` liston drejtoritë rrënjësore të komponentëve lokalë dhe të jashtëm. `alias_root` është drejtoria drejt së cilës tregon `@webc.site/ui/`. Lidhjet simbolike ruajnë rrugët logjike brenda projektit.
- `scan(file)` e analizon të njëjtin skedar vetëm një herë në çdo ndërtim, ruan informacionin e referencave dhe eksporteve dhe liron pemën sintaksore. `expand(spec, follow)` mund të plotësojë skedarët që korrespondojnë me module virtuale dhe aliaset e kornizës.
- `dependencies(dir, demo = false, entry_li = [])` skanon drejtorinë dhe hyrjet shtesë, duke kthyer një hartë nga drejtoritë e komponentëve te rrugët e ndërmjetme. Si parazgjedhje anashkalon drejtorinë e demonstrimit; skedarët e demonstrimit të importuar në mënyrë të shprehur vazhdojnë të marrin pjesë në kontroll.
- `depWalk` sa herë që arrin në një drejtori të re, thërret `check(dir, chain)`. Rezultatet renditen sipas radhës ku varësitë vijnë të parat. Skanimi mbulon importet statike, ri-eksportet, importet dinamike, adresat e burimeve, stilet dhe përfshirjet e shablloneve. Importet dinamike jo-letrale duhet të shënohen në mënyrë të shprehur si ngarkime në kohën e ekzekutimit.

### Mjete për burime SVG

- `@webc.site/compile/svgDataUrl.js` eksporton si parazgjedhje `svgDataUrl(source)`: kompreson hapësirat e bardha dhe thonjëzat në SVG-të e thjeshta, duke kthyer një adresë `data:image/svg+xml,` që mund të shkruhet drejtpërdrejt në CSS. Kur përmban tekst, CDATA ose thonjëza të përziera, ruhet struktura origjinale.
- `@webc.site/compile/svgShare.js` eksporton si parazgjedhje `svgShare(css_map, share)`: `css_map` është hartësim nga çelësat e burimeve te teksti CSS, `share(hash, definition, owner_set)` merr hash-in e përkufizimit të ndarë të SVG, përkufizimin e ndryshores `--w_<hash>` dhe bashkësinë e çelësave të burimeve të cilave u përket. Kur një burim përdoret përsëri, përkufizimi mbetet brenda fletës së vetë të stilit; përkufizimet e përbashkëta për disa burime i kalojnë thirrjes së kthimit, funksioni e modifikon `css_map` në vend.

### Kodet e gabimeve dhe konstantet

Importohet nga `@webc.site/compile/const.js`:

- Kodet numerike të gabimeve: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstantet e modalitetit: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

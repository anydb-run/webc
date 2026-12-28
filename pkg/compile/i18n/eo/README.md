# @webc.site/compile

Uzu OXC por analizi JS, uzu eslint-scope por rekoni importitajn ligojn, kaj uzu MagicString por reformi la fontkodon kaj generi fontmapojn.

Plenumas tri kernajn kompiltaskojn: reeskrivi `$i18n`-vokojn ene de komponentoj, kontroli kaj paki `.nt`-tradovortojn en kompresajn lingvaĵopakaĵojn, kaj skani relativajn kaj tripartajn pakaĵodependecojn en la fontkodo.

## Uzo

Ekzemplo venas de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Saluton,'],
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

## Interfaco

### i18nFile

Importu el `@webc.site/compile`. La kompililo rekonas `$i18n` relative importitan el `$i18n/_.js` kaj subtenas importajn aliajn nomojn. En interna funkcio, parametroj aŭ lokaj variabloj kun la sama nomo restas senŝanĝitaj. Makroj povas esti nur rekte alvokitaj kaj akceptas unu sagofunkcion. Asigni makron al alia variablo, transdoni plurajn argumentojn aŭ uzi maldetalan sintakson aktivigas `ERR_MACRO_ARG`. La nomoj de la argumentoj devas troviĝi en la fonta vortaro.

- En `i18nFile(code, file_path, root, from_lang, options)`, `code` estas la fontkodo de la modulo, `file_path` estas la absoluta vojo de la modulo, `root` estas la radika katalogo de la komponento, kaj `from_lang` estas la fonta lingvo. `options` enhavas `mode`, `manifest` kaj `demo_manifest`; `mode` povas esti `dev`, `prod` aŭ `comp`, kaj la lastaj du estas manifestoj generitaj de `compileNt`. Se neniuj makroj estas importitaj, la funkcio returnas `undefined`, kaj la alvokanto konservu la originalan tekston. Post trovita makro, ĝi returnas `{ code, map }`; en la sendependa komponenta reĝimo `comp`, fontmapo ne estas generata, do `map` estas `null`.
- La kompililo serĉas la fontan vortaron supren de la nuna modulo ĝis `demo/` aŭ la radika katalogo de la projekto. Eniraj moduloj de komponentoj kaj helpaj moduloj en subkatalogoj sekvas la saman regulon.
- La disvolva reĝimo `dev` rekte kontrolas la ŝlosilnomojn per la fonta vortaro, maldetale ilin laŭ tiuj nomoj, kaj aŭtomate importas `i18nDev` el `$i18n/dev.js`. Varma ĝisdatigo povas ŝanĝi la ordon de eniroj. `devLangCode` kompilas nur la petitan komponenton kaj lingvon.
- Produktaj retrovokiloj maldetale laŭ la nombraj indeksoj de la fonta vortaro. Se `copy` havas indekson 0 kaj `failed` havas indekson 2, la retrovokilo `(failed, copy) => …` estas kompilita kiel `({2:failed,0:copy}) => …`.
- La produktada reĝimo `prod` generas `i18nReg` laŭ `manifest` kaj `i18nDemo` por retaj demonstracioj laŭ `demo_manifest`. La sendependa komponenta reĝimo `comp` uzas `i18nComp(import.meta.url, …)` por trovi la propran lingvopakon de la komponento.

De `@webc.site/compile/intl/compile.js` importitaj helpaj funkcioj por lingva kompilado:

- `devLangCode(comp_dir, from_lang, lang)`: legas la fontan vortaron de la komponento kaj la enirojn de la specifita lingvo, kaj returnas la modulokodon de la lingvopako por la disvolva reĝimo. Se la celolingvo mankas, ĝi retiriĝas al la fonta lingvo.
- `compRead(dir, from_lang)`: legas ĉiujn lingvojn de la komponento kaj returnas `{ keys, lang_li, fb_li, lang_map }`; se la fonta vortaro mankas, ĝi returnas `undefined`. `keys` estas mapo de ŝlosilnomoj al nombraj indeksoj, kaj `lang_map` estas mapo de lingvoj al vortarobjektoj.

### Eldono de sendependaj komponentoj

`webc dl` rekte legas la proprajn vortarojn de ĉiu komponento kaj reuzas `compAssets` por generi lingvopakojn, evitante rekursian skanadon kaj miksadon de eniroj el subkatalogoj.

Importu `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` el `@webc.site/compile/pub.js`. `code` estas la fontkodo de la modulo por eldono, `comp` estas la nomo de la komponento (se preterlasita, ĝi estas traktata kiel komuna bloko), `min_css` estas la stila teksto enliniigita en la alvokon `cssLoad`, kaj `svg_hash_li` estas listo de komunalaj SVG-haŝoj, kiuj devas esti importitaj ĉe la komenco de la modulo. La funkcio returnas la modifitan fontkodon kiel ĉenon; ĝi anstataŭigas relativajn vojojn de la elŝutita versio per CDN-vojoj, injektas CSS-on kaj komunalajn SVG-ojn, kaj direktas la importitan alvokon `i18nComp` al `./i18n/<comp>/`.

La ĝeneralaj defaŭltaj agordoj de komponento troviĝas en `default.js` en la sama katalogo. `webc dl` konservu la redakteblan fontkodon kaj kolektu ĝiajn dependaĵojn; `webc pub` eldonu la enirpunkton kiel `komponenta_nomo.default.js` kaj samtempe reskribu relativajn importojn al `./_.js` kaj aliaj komponentoj.

### Iloj por dosieroj kaj tipoj

Importita el `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: unueigas la vojon al POSIX-formo kun pozitivaj oblikvoj; malplena ĉeno returnas `'.'`.
- `realDir(path_str)`: normaligas kaj analizas la realan katalogvojon post sekvado de simbolaj ligiloj; se la vojo ne ekzistas, ĝi returnas la analizitan absolutan vojon.
- `isDir(path_str)`: kontrolas, ĉu la vojo ekzistas kaj estas katalogo.
- `isPathIn(parent, child)`: kontrolas, ĉu `child` troviĝas ene de `parent` aŭ estas sama kiel `parent`.
- `dirClean(dir)`: rekursie forigas la katalogon kaj poste kreas novan malplenan katalogon.
- `fileCopy(src, dst)`: kreas la celan patran katalogon kaj kopias la dosieron.
- `sha(input, len = 12, enc = 'base64url')`: kalkulas trunĉitan SHA-256-kovrilon.
- `csvSplit(li = [])`: dividas argumentliston apartigitan per komoj kaj forigas duoblojn kaj malplenajn elementojn.
- `pkgVerRead(dir, fallback = '0.1.0')`: legas la version el `package.json` en la celkatalogo.

Importu `attrEsc(val)`, `htmlEsc(val)` kaj `xmlEsc(val)` el `@webc.site/compile/escape.js`; ili respektive eskapas atributvalorojn, HTML-tekston kaj XML-tekston. Ĉiuj tri eskapas `&`, `<`, `>` kaj `"`; la lastaj du ankaŭ eskapas unuopajn apostrofojn kiel `&#39;` kaj `&apos;`.

Oni importas el `@webc.site/compile/type.js` la funkciojn por determini tipojn `isStr(val)`, `isArr(val)`, `isBuf(val)` kaj `isObj(val)`. Ili determinas bazajn tipojn laŭ la konstruantoj, sen uzi `typeof` aŭ kontrolon inter realm-oj.

### Iloj por skanado kaj AST

Importu el `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Returnas liston de nomoj de subdirektorioj sub la direktorio, ordigitajn laŭ nomo kaj ignorante elementojn komenciĝantajn per punkto.
- `walkFiles(dir, skip_name = '')`：Recursie returnas ĉiujn dosierajn vojojn sub la direktorio, kun eblo preterlasi supranivelan elementon kun donita nomo.
- `compScan(ui_root)`：Skanas komponentajn direktoriojn enhavantajn `_.js` aŭ `_.styl`, kaj returnas liston de `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Kunigas lingvokodojn el komponentoj kaj kromaj direktorioj, kaj returnas ordigitan liston sen duplikatoj. `comp_li` povas enhavi jam akiritajn rezultojn de `compScan` por repuzo.

Importu el `@webc.site/compile/ast.js`：

- `jsParse(code, file_path = 'input.js', range = false)`：Uzas oxc por analizi ESM kaj returnas la programan AST; ĉe sintaksa eraro ĝi ĵetas `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Travisas la AST per oxc `Visitor`, kie `handlers` estas objekto kun nodo-tipoj kiel ŝlosiloj.

### compileNt

Importu `compileNt` kaj `checkNt` el `@webc.site/compile/nt.js`. La direktorian liston oni metas kiel la unuan parameteron. Ĉiu voko memstare legas la agordojn, do kompiloj povas esti farataj paralele.

`await compileNt(dir_li, options)` skanas la terminojn en `i18n/<lingvo>/_.nt` sub la donitaj direktorioj kaj kompilas ilin en lingvopakojn per [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) kaj [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)：

- `options` povas esti preterlasita. `cwd` defaŭlte estas la nuna labora direktorio, `from_lang` defaŭlte estas `zh`, `mode` defaŭlte estas `prod`, kaj `suffix` defaŭlte estas `.js`.
- `accept(dir)` decidas, ĉu skani, antaŭ ol eniri la direktorion. Se oni transdonas `dict_map`, oni povas konservi jam analizitajn vortarojn laŭ direktorioj por repuzo dum la sama konstruado. La retejo nomas rimedojn laŭ iliaj finaj bajtoj; agordu `suffix: null` por preterlasi la kalkuladon de la haso de la interaj dosiernomoj.
- Demonstracioj estas preterlasataj defaŭlte. Uzu `include_demo: true` por inkluzivi demonstraciojn aŭ `demo_only: true` por kompili nur demonstraciojn. Kiam oni kompilas nur demonstraciojn, manko de demonstracia vortaro estas permesata; oni returnas malplenan liston kaj malplenan rimedaron. En aliaj reĝimoj, manko de fonta
- Ekipas ESM-modulon, enhavas HTML-ŝancelon laŭ bezono. Ĉiu `manifest`-ero enhavas komponilan numeron `id`, mapadon de ĉelnomoj al subindeksoj `keys` kaj lingvan liston `lang_li`. La vortaro konservas ĉiujn font-lingvajn ĉelojn, ordigitajn laŭ la font-dosiera ordo.
- `dev` ekipas po komponilo ĉelnoman objekton, subtenante enmeton kaj reordon de vortar-eroj ĉe varm-aktualigo. `comp` ekipas subindekse legeblan vicon por neependaj komponiloj kaj enreta demonstrado. Ambaŭ dosieraj vojoj estas `<comp_key>/<lang>.js`.
- `prod` kolektas po lingo la ĉefan komponilan vicon kaj uzas la unuajn 12 signojn de SHA-256 en base64url kiel dosiernomon; mankantaj vortar-eroj aŭtomate plenas per la font-lingva valoro kiel rezervo kaj registriĝas en `diag_li`
- Redon `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrolas komponilajn kaj demonstraciajn vortarojn. Ĉe forlaso de la labora direktorio, la nuna direktorio uzatas. Ĉe forlaso de la font-lingvo, ĉiuj lingvoj kontrolatas; kiam specifita, nur tiu lingvo kontrolatas.

- Postulas ke en ĉiu lingva dosierujo ekzistu aldone nur unu `_.nt`-dosiero, ke ĉiuj ŝlosilnomoj estu validaj identigoj kaj ke valoroj estu nur tekstŝnuroj aŭ tekstŝnuraj araroj, kaj kontrolas la validecon de la variablofenoj de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Dependecaĵ-skanado kaj kontrolo

Importu el `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` returnas la relativan vojon, la plenan modulnomon, ĉu ekzistas eksportoj kaj ĉu ekzistas defaŭlta eksporto, kaj identigas statikajn importojn, reeksportojn kaj dinamikajn importojn uzantajn ĉenojn aŭ ŝablonojn sen interpolado.
- `importScan(code, file_path = 'input.js')`: analizas statikajn `import`-ojn kaj literalaĵajn dinamikajn `import()`-ojn; returnas `{ rel_li, pkg_li }`; aŭtomate forigas duplikatojn kaj filtras la enkonstruitajn protokolojn `node:` kaj `bun:`

Importu `depGraph` kaj `depWalk` el `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` listigas la radikajn dosierujojn de lokaj kaj eksteraj komponantoj. `alias_root` estas la dosierujo, al kiu indikas `@webc.site/ui/`. Simbolaj ligiloj konservas la logikan vojon ene de la projekto.
- `scan(file)` analizas la saman dosieron nur unufoje en ĉiu konstruado, konservas referencajn kaj eksportajn informojn, kaj liberigas la sintaksan arbon. `expand(spec, follow)` povas aldoni dosierojn respondantajn al virtualaj moduloj kaj kadraj aliasoj.
- `dependencies(dir, demo = false, entry_li = [])` skanas la dosierujon kaj kromajn enirpunktojn, kaj returnas mapadon de komponantaj dosierujoj al mezaj vojoj. Defaŭlte ĝi preterlasas la demonstran dosierujon, sed eksplicite importitaj demonstraj dosieroj ankoraŭ partoprenas en la kontrolado.
- Ĉiufoje, kiam `depWalk` atingas novan dosierujon, ĝi vokas `check(dir, chain)`. La rezultoj estas ordigitaj tiel, ke dependaĵoj aperas unue. La skanado kovras statikajn importojn, reeksportojn, dinamajn importojn, rimedajn adresojn, inkluzivojn de stiloj kaj ŝablonoj. Dinamaj importoj, kiuj ne estas literaloj, devas esti eksplicite markitaj kiel ŝarĝataj dum funkciado.

### SVG-resurc-iloj

- `@webc.site/compile/svgDataUrl.js` defaŭlte eksportas `svgDataUrl(source)`: premas blankaĵojn kaj citaĵojn en simplaj SVG-dosieroj, revenigas `data:image/svg+xml,`-adreson rektaŭ skribeblan en CSS. Kiam enhavas tekston, CDATA-on aŭ miksitajn citaĵojn, la originala strukturo konservatas.
- `@webc.site/compile/svgShare.js` defaŭlte eksportas `svgShare(css_map, share)`: `css_map` estas mapado de resurc-ĉeloj al CSS-teksto; `share(hash, definition, owner_set)` ricevas la haŝon de komuna SVG-defino, la variablan difinon `--w_<hash>` kaj la ensembleon de resurc-ĉeloj kiuj apartenas. Kiam unuopa resurco estas reuzata, ĝi restas en sia propra stiltabelo; difinojn komune uzatajn de pluraj resurcoj oni lasas al la rekomandilo; la funkcio reeskrivas `css_map` surloke.

### Erarkodoj kaj konstantoj

Importita el `@webc.site/compile/const.js`:

- Nombraj erarkodoj: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Reĝimaj konstantoj: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

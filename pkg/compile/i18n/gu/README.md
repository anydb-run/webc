# @webc.site/compile

OXC વડે JS પાર્સ કરવામાં આવે છે, eslint-scope વડે import bindings ઓળખવામાં આવે છે, MagicString વડે સોર્સ કોડ રિવાઇટ કરવામાં આવે છે અને source map જનરેટ કરવામાં આવે છે.

ત્રણ મુખ્ય કમ્પાઇલેશન કાર્યો પૂર્ણ કરે છે: કમ્પોનન્ટોની અંદરના `$i18n` કૉલ્સને પુનઃલેખિત કરવા, `.nt` અનુવાદ એન્ટ્રીઓને ચકાસીને કૉમ્પેક્ટ ભાષા પૅકોમાં પૅક કરવા અને સોર્સ કોડની રિલેટિવ તથા તૃતીય-પક્ષ પૅકેજ ડિપેન્ડન્સીઓને સ્કેન કરવા.

## ઉપયોગ

ડેમો [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)માંથી લેવામાં આવ્યો છે:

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
  ['zh', 'નમસ્તે,'],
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

## ઇન્ટરફેસ

### i18nFile

`@webc.site/compile` માંથી import કરવામાં આવે છે. કંપાઇલર `$i18n/_.js` થી relative import થયેલ `$i18n` ની ઓળખ કરે છે, import alias નો સપોર્ટ કરે છે. અંદરની function માં સમાન નામ ધરાવતો parameter કે local variable મૂળ સ્વરૂપે રહે છે. macro ફક્ત સીધું call થઈ શકે છે, એક arrow function accept કરે છે. macro ને અન્ય variable માં assign કરવા, multiple arguments પાસે આપવા કે destructured parameter વાપરવાથી `ERR_MACRO_ARG` ઉદ્ભવે છે. parameter નામ source dictionary માં હોવું અનિવાર્ય છે.

- `i18nFile(code, file_path, root, from_lang, options)` માં `code` module નો સોર્સ કોડ છે, `file_path` module નો absolute path છે, `root` component નું root directory છે, `from_lang` source language છે. `options` માં `mode`, `manifest` અને `demo_manifest` છે; `mode` `dev`, `prod` અથવા `comp` હોઈ શકે છે, છેલ્લા બે `compileNt` દ્વારા જનરેટ થયેલ manifests છે. macro import ના હોવા પર `undefined` return થાય છે, caller મૂળ કોડ જાળવી રાખે છે. macro match થવા પછી `{ code, map }` return થાય છે; standalone component mode `comp` માં source map જનરેટ થતી નથી, `map` `null` હોય છે.
- કંપાઇલર વર્તમાન module થી ઉપર દિશામાં source dictionary શોધે છે, `demo/` અથવા project root directory સુધી. Component નું entry point અને subdirectory માંના auxiliary modules એ જ નિયમ અનુસરે છે.
- Development mode `dev` માં source dictionary વડે સીધું key name verify થાય છે, key name પ્રમાણે destructure થાય છે, અને `$i18n/dev.js` માંથી `i18nDev` auto-import થાય છે. Hot update દ્વારા entry ની ક્રમ ગોઠવણી કરી શકાય છે. `devLangCode` ફક્ત request કરેલ component અને language જ compile કરે છે.
- Production callback source dictionary ના numeric index પ્રમાણે destructure થાય છે. જો `copy` નો index 0 અને `failed` નો 2 હોય, તો callback `(failed, copy) => …` `({2:failed,0:copy}) => …` તરીકે compile થાય છે.
- Production mode `prod` માં `manifest` પર આધારિત `i18nReg` જનરેટ થાય છે, `demo_manifest` પર આધારિત online demo માટે `i18nDemo` જનરેટ થાય છે. Standalone component mode `comp` માં `i18nComp(import.meta.url, …)` વડે component નો પોતેનો language pack સ્થાનિત થાય છે.

`@webc.site/compile/intl/compile.js` માંથી આયાત કરેલા ભાષા સંકલન સહાયક ફંક્શનો:

- `devLangCode(comp_dir, from_lang, lang)`: component ની source dictionary અને specified language ના entries વાંચે છે, development mode language pack module code return કરે છે. Target language ઉપલબ્ધ ન હોવા પર source language પર fallback થાય છે.
- `compRead(dir, from_lang)`: component ની બધી languages વાંચે છે, `{ keys, lang_li, fb_li, lang_map }` return કરે છે; source dictionary ન હોવા પર `undefined` return થાય છે. `keys` key name થી numeric index નું mapping છે, `lang_map` language થી dictionary object નું mapping છે.

### Standalone Component નું Publication

`webc dl` દરેક component ની પોતાની dictionary સીધી વાંચે છે, `compAssets` reuse કરીને language pack જનરેટ કરે છે, recursive scanning અને subdirectory entries ની ભેળવણી ટાળે છે.

`@webc.site/compile/pub.js` માંથી `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` import કરવામાં આવે છે. `code` પબ્લિશ કરવાના module નો સોર્સ કોડ છે, `comp` component નું નામ છે, તેને છોડી દેવાથી shared block તરીકે પ્રોસેસ થાય છે, `min_css` એ `cssLoad` call માં inline થતી style text છે, `svg_hash_li` એ module header માં import કરવાની shared SVG hash ની list છે. Function રિવાઇટ કરેલો સોર્સ કોડ સ્ટ્રિંગ return કરે છે, download version ના relative path ને CDN path તરીકે rewrite કરે છે, CSS અને shared SVG inject કરે છે, તથા import કરેલા `i18nComp` call ને `./i18n/<comp>/` તરફ નિર્દેશિત કરે છે.

Component નું global default configuration એ જ directory માં `default.js` માં રાખવામાં આવે છે. `webc dl` editable source code જાળવી રાખે છે અને તેની dependencies collect કરે છે, `webc pub` entry ને `component_name.default.js` તરીકે publish કરે છે, `./_.js` અને અન્ય components સાથેના relative imports ને સમકક્ષ રીતે rewrite કરે છે.

### File અને Type Utilities

`@webc.site/compile/fs.js`માંથી ઇમ્પોર્ટ કરો:

- `posNorm(path_str)`: POSIX forward-slash path માં uniform convert કરે છે, empty string હોય તો `'.'` return કરે છે.
- `realDir(path_str)`: symbolic link resolve થયા પછીનું real directory path normalize કરે છે, path existing ન હોય તો resolve થયેલ absolute path return કરે છે.
- `isDir(path_str)`: path existing છે કે નહીં અને directory છે કે નહીં તે નક્કી કરે છે.
- `isPathIn(parent, child)`: `child` `parent` ની અંદર છે કે `parent` થી identical છે તે નક્કી કરે છે.
- `dirClean(dir)`: directory recursive delete કરી પછી નવી empty directory બનાવે છે.
- `fileCopy(src, dst)`: target નું parent directory બનાવે છે અને file copy કરે છે.
- `sha(input, len = 12, enc = 'base64url')`: truncated SHA-256 digest calculate કરે છે.
- `csvSplit(li = [])`: comma-separated parameter list ને split કરે છે અને duplicate તથા empty entries ને દૂર કરે છે.
- `pkgVerRead(dir, fallback = '0.1.0')`: target directory માં `package.json` ની version number વાંચે છે.

`@webc.site/compile/escape.js` માંથી `attrEsc(val)`, `htmlEsc(val)` અને `xmlEsc(val)` import કરવામાં આવે છે, ક્રમશઃ attribute value, HTML text અને XML text ની escaping માટે વપરાય છે. ત્રણે જ `&`, `<`, `>` અને `"` escape કરે છે, છેલ્લા બે અનુક્રમે single quote ને `&#39;` અને `&apos;` તરીકે escape કરે છે.

`@webc.site/compile/type.js` માંથી પ્રકાર નિર્દારણ ફંક્શન `isStr(val)`, `isArr(val)`, `isBuf(val)` અને `isObj(val)` import કરો. તેઓ કન્સ્ટ્રક્ટરના આધારે મૂળભૂત પ્રકાર નક્કી કરે છે; `typeof` અથવા cross-realm ચકાસણીનો ઉપયોગ કરતા નથી.

### Scanning અને AST Utilities

`@webc.site/compile/scan.js` માંથી import:

- `dirSubList(dir)`：ડિરેક્ટરી હેઠળ નામ પ્રમાણે ક્રમબદ્ધ, ડોટથી શરૂ થતી આઇટમોને અવગણીને સબડિરેક્ટરી નામોની યાદી પરત કરે છે.
- `walkFiles(dir, skip_name = '')`：પુનરાવર્તનથી ડિરેક્ટરી હેઠળના તમામ ફાઇલ પાથ પરત કરે છે, નિર્દિષ્ટ નામની ટોપ-લેવલ આઇટમ છોડી શકાય છે.
- `compScan(ui_root)`：`_.js` અથવા `_.styl` ધરાવતી કમ્પોનન્ટ ડિરેક્ટરીઓને સ્કેન કરે છે, અને `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` ની યાદી પરત કરે છે.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：કમ્પોનન્ટ અને વધારાની ડિરેક્ટરીઓમાંની ભાષા કોડ્સને મર્જ કરે છે, અને ક્રમબદ્ધ અને ડુપ્લિકેટ દૂર કરેલી યાદી પરત કરે છે. `comp_li` માં પહેલેથી હાજર `compScan` પરિણામ પાસ કરીને તેનો પુનઃઉપયોગ કરી શકાય છે.

`@webc.site/compile/ast.js` માંથી આયાત કરો：

- `jsParse(code, file_path = 'input.js', range = false)` : oxc વાપરી ESM parse કરે છે, પ્રોગ્રામ AST પરત કરે છે, syntax error વખતે `[ERR_MACRO_ARG, file_path, message]` throw કરે છે.
- `astVisit(program, handlers)` : oxc `Visitor` દ્વારા AST પર traversal કરે છે, `handlers` માં node type ને key તરીકે વાપરે છે.

### compileNt

`@webc.site/compile/nt.js` માંથી `compileNt` અને `checkNt` import કરે છે. directory list પ્રથમ parameter તરીકે આપો. દરેક call configuration સ્વતંતર રીતે વાંચે છે, તેથી concurrent compilation શક્ય બને છે.

`await compileNt(dir_li, options)` નિર્દિષ્ટ directory હેઠળના `i18n/<language>/_.nt` entries scan કરે છે અને [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) અને [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) વાપરી language bundle માં compile કરે છે:

- `options` છોડી શકાય છે. `cwd` દ્વારાત્મિક રીતે વર્તમાન working directory, `from_lang` દ્વારાત્મિક રીતે `zh`, `mode` દ્વારાત્મિક રીતે `prod`, `suffix` દ્વારાત્મિક રીતે `.js`.
- `accept(dir)` ડિરેક્ટરીમાં પ્રવેશતાં પહેલાં scan કરવો કે નહીં તે નક્કી કરે છે. `dict_map` pass કરવાથી ડિરેક્ટરી પ્રમાણે parse કરેલી dictionary રાખી શકાય છે, જેથી સમાન build માં તેનું ફરી ઉપયોગ થાય. site અંતિમ byte પર આધારિત રીતે resource નું નામ આપે છે; `suffix: null` set કરવાથી વચ્ચેના ફાઇલ નામની hash ગણતરી skip થાય છે.
- દ્વારાત્મિક રીતે demo skip થાય છે. `include_demo: true` વાપરી demo સમાવો, અથવા `demo_only: true` વાપરી માત્ર demo compile કરો. માત્ર demo compile કરતી વખતે demo dictionary ન હોય તો પણ ચાલે, ખાલી manifest અને ખાલી resource list પરત થાય છે. અન્ય mode માં source dictionary ન મળે તો error આવે છે.
- ESM મોડ્યુલ આઉટપુટ કરો, જરૂર પડે ત્યારે HTML એસ્કેપિંગ અંતર્નિહિત રીતે કરો. દરેક `manifest` એન્ટ્રીમાં કમ્પોનન્ટ નંબર `id`, કી-નામથી ઇન્ડેક્સનું મેપિંગ `keys` અને ભાષાની યાદી `lang_li` સામેલ છે. ડિક્શનરીમાં તમામ સ્રોત-ભાષાની કીઓ જાળવી રાખો અને તેમને સ્રોત ફાઇલના ક્રમ મુજબ ગોઠવો.
- `dev` કમ્પોનન્ટ પ્રમાણે કી-નામવાળી ઑબ્જેક્ટ્સ આઉટપુટ કરે છે અને હોટ અપડેટ દરમિયાન એન્ટ્રીઓ ઉમેરવા તથા પુનઃગોઠવવાને સપોર્ટ કરે છે. `comp` સ્વતંત્ર કમ્પોનન્ટ્સ અને ઑનલાઇન ડેમોના આઉટપુટ માટે ઇન્ડેક્સ પ્રમાણે વાંચાતી એરે છે. બંનેના ફાઇલ પાથ `<comp_key>/<lang>.js` છે.
- `prod` ભાષા પ્રમાણે મુખ્ય કમ્પોનન્ટ એરેને સારાંશિત કરે છે અને SHA-256ના પ્રથમ 12 બિટના base64urlને ફાઇલ નામ તરીકે ઉપયોગમાં લે છે. ગુમાવેલી એન્ટ્રીઓ માટે સ્વચાલિત રીતે સ્રોત-ભાષાનું ફૉલબૅક ભરાણ ઉપયોગમાં લેવામાં આવે છે અને તેને `diag_li`માં નોંધવામાં આવે છે.
- `{ manifest, asset_li, diag_li }` પાછું આપે છે

### checkNt

`await checkNt(dir_li, cwd, from_lang)` કમ્પોનન્ટ્સ અને ડેમો ડિક્શનરીની તપાસ કરે છે. વર્કિંગ ડિરેક્ટરી છોડી દેવામાં આવે તો વર્તમાન ડિરેક્ટરીનો ઉપયોગ થાય છે. સ્રોત-ભાષા છોડી દેવામાં આવે તો તમામ ભાષાઓની તપાસ થાય છે; નિર્દિષ્ટ કરવામાં આવે તો માત્ર તે ભાષાની તપાસ થાય છે.

- દરેક ભાષા ડિરેક્ટરીમાં મહત્તમ એક જ `_.nt` ફાઇલ હોવી જોઈએ, કી નામો આઇડેન્ટિફાયર નિયમોને અનુરૂપ હોવા જોઈએ અને મૂલ્યો માત્ર સ્ટ્રિંગ અથવા સ્ટ્રિંગ એરે હોવા જોઈએ તેને ફરજિયાત ચકાસે છે; તેમજ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) વેરિએબલ સ્લોટની વૈધતા ચકાસે છે

### ડિપેન્ડન્સી સ્કૅનિંગ અને તપાસ

`@webc.site/compile/dep_li.js` માંથી import કરો:

- `specScan(code, file_path)` સાપેક્ષ path, સંપૂર્ણ module નામ, exports છે કે નહીં અને default export છે કે નહીં, તે return કરે છે. static imports, re-exports, અને string અથવા interpolation-રહિત template વાપરતા dynamic imports ઓળખે છે.
- `importScan(code, file_path = 'input.js')`：સ્થિત `import` અને લિટરલ ડાયનેમિક `import()`નું વિશ્લેષણ કરે છે અને `{ rel_li, pkg_li }` પાછું આપે છે; સ્વચાલિત રીતે ડુપ્લિકેટ દૂર કરે છે તથા `node:` અને `bun:` બિલ્ટ-ઇન પ્રોટોકોલને ફિલ્ટર કરે છે

`@webc.site/compile/source.js` માંથી `depGraph` અને `depWalk` આયાત કરો.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` સ્થાનિક અને બાહ્ય ઘટકોની રૂટ ડિરેક્ટરીઓની યાદી આપે છે. `alias_root` એ `@webc.site/ui/` જે ડિરેક્ટરી તરફ સૂચિત કરે છે તે છે. સોફ્ટ લિંક્સ પ્રોજેક્ટની અંદરના તાર્કિક પાથ જાળવી રાખે છે.
- `scan(file)` દરેક બિલ્ડમાં સમાન ફાઇલને માત્ર એક વાર પાર્સ કરે છે, રેફરન્સ અને એક્સપોર્ટ માહિતી જાળવી રાખે છે, અને સિન્ટેક્સ ટ્રી મુક્ત કરે છે. `expand(spec, follow)` વર્ચ્યુઅલ મોડ્યુલ્સ અને ફ્રેમવર્ક એલિયાસ સંબંધિત ફાઇલો પૂરકરી શકે છે.
- `dependencies(dir, demo = false, entry_li = [])` ડિરેક્ટરી અને વધારાના એન્ટ્રી પોઇન્ટ્સને સ્કેન કરે છે, ઘટક ડિરેક્ટરીઓથી મધ્યવર્તી પાથ સુધીનું મેપિંગ પાછું આપે છે. ડિફૉલ્ટ રીતે ડેમો ડિરેક્ટરીઓ છોડી દેવામાં આવે છે, પરંતુ સ્પષ્ટપણે આયાત કરેલ ડેમો ફાઇલો તપાસમાં સામેલ રહે છે.
- `depWalk` દરેક નવી ડિરેક્ટરીએ પહોંચીને `check(dir, chain)` કૉલ કરે છે. પરિણામો નિર્ભરતા પહેલાંના ક્રમમાં ગોઠવાય છે. સ્કેનિંગ સ્ટેટિક આયાતો, પુનઃએક્સપોર્ટ, ડાયનામિક આયાતો, રિસોર્સ એડ્રેસ, સ્ટાઇલ અને ટેમ્પ્લેટ ઇન્ક્લુઝનને આવરી લે છે. નોન-લિટરલ ડાયનામિક આયાતોને રનટાઇમ પર લોડ થવાનું સ્પષ્ટપણે ચિહ્નિત કરવું પડે છે.

### SVG રિસોર્સ ટૂલ્સ

- `@webc.site/compile/svgDataUrl.js` ડિફૉલ્ટ એક્સપોર્ટ `svgDataUrl(source)` છે: સરળ SVGની ખાલી જગ્યાઓ અને કોટિશને સંકોચીને, CSSમાં સીધું લખી શકાય તેવું `data:image/svg+xml,` સરનામું પાછું આપે છે. ટેક્સ્ટ, CDATA અથવા મિશ્ર કોટિશ હોય ત્યારે મૂળ સંરચના જાળવવામાં આવે છે.
- `@webc.site/compile/svgShare.js` ડિફૉલ્ટ એક્સપોર્ટ `svgShare(css_map, share)` છે: `css_map` એ સંસાધન કીથી CSS ટેક્સ્ટ સુધીનું મેપિંગ છે, અને `share(hash, definition, owner_set)` શેર કરાયેલ SVG ડેફિનિશનના હેશ, `--w_<hash>` વેરિયબલ ડેફિનિશન અને સંબંધિત સંસાધન કી સેટ સ્વીકારે છે. એક જ સંસાધન વારંવાર ઉપયોગમાં આવે તો તે પોતાની સ્ટાઇલશીટમાં રહે છે, અનેક સંસાધનો દ્વારા વપરાતી ડેફિનિશન કૉલબેકને સોંપવામાં આવે છે, અને ફંક્શન `css_map`ને જગ્યાએ જ ફેરવે છે.

### એરર કોડ અને કોન્સ્ટન્ટ્સ

`@webc.site/compile/const.js`માંથી ઇમ્પોર્ટ કરો:

- ન્યૂમેરિક એરર કોડ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- મોડ કોન્સ્ટન્ટ્સ: `MODE_DEV`、`MODE_COMP`、`MODE_PROD`

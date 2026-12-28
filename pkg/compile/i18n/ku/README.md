# @webc.site/compile

OXC ji bo şîrkirina JS tê bikaranîn, eslint-scope ji bo naskirina girêdanên importê, MagicString jî ji bo nûvekirina çavkoda mezin û çêkirina mapbûna çavkoyê.

Sê karên sereke yên kompîlasyonê temam dike: nûvekirina bixwehişandinên `$i18n` di nav modulên navxweyî de, piştrastkirin û pakkirina gotinên wergiyariya `.nt` wek pakkên zimanî yên kompakt, û lêgerîna ginandîna modulên nîvî û pakêtên sêyemîn di koda çavkaniyê de.

## Bikaranîn

Nîşandana ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Silav,'],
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

## Rûkar

### i18nFile

Ji `@webc.site/compile` tê importkirin. Komîler `$i18n` ku ji `$i18n/_.js` bi awayekî rêjeyî tê importkirin, nas dike; wekheviya importê tê piştgirîkirin. Parametreyên an guhêrbarên xweyî heman nav di fonksiyonên hundirîn de bê guherandin tên hilgirtin. Makro tenê rasterast tê birayîn û yek fonksiyona tîrêjê werdigire. Danana makroyê li guhêrbarê din, veguhastina gelek argumenan an bikaranîna formên dekonstruktîfê `ERR_MACRO_ARG` dide pêş. Navê parametreyan divê di lûgata çavkoyê de xuya bibe.

- Di `i18nFile(code, file_path, root, from_lang, options)` de `code` çavkoda modûlê ye, `file_path` rêya mutleqa modûlê ye, `root` rêjeya bingehî ya komponentê ye, `from_lang` zimana çavkoyê ye. Di `options` de `mode`, `manifest` û `demo_manifest` hene; `mode` dikare `dev`, `prod` an `comp` be; du yekên paşê lîsteya ku ji hêla `compileNt` ve hatiye çêkirin in. Heke importkirina makro nebe, `undefined` vedigere û alîkar nivîsa orîjînal diparêze. Piştî lêgirtina makroyê `{ code, map }` vedigere; di moda komponentê serbixwe `comp` de mapbûna çavkoyê nayê çêkirin, `map` dibe `null`.
- Komîler ji modûla niha ber bi jor ve lûgata çavkoyê digeriye, heta `demo/` an jî rêjeya bingehî ya pirsê. Rêba vekirina komponentê û modûlên alîkar di ji-alî de heman rêbazê biştwirin.
- Di moda pêşxistina `dev` de, navên têgihan rasterast bi lûgata çavkoyê tên kontrolkirin, bi navên têgihan tên dekonstruktîf kirin, û bi awayekî xweser `i18nDev` ji `$i18n/dev.js` tê importkirin. Nûvekirina germ dikare rêza gotinan biguherîne. `devLangCode` tenê komponent û zimana ku hatiye xwestin kompile dike.
- Xizûyên meşê li gorî jêmarên lûgata çavkoyê tên dekonstruktîf kirin. Heke jêmarê `copy` 0 be û `failed` 2 be, xizûya `(failed, copy) => …` wek `({2:failed,0:copy}) => …` kompile dibe.
- Di moda meşê `prod` de, `i18nReg` li gorî `manifest` tê çêkirin, û ji bo nîşandana serhêl `i18nDemo` li gorî `demo_manifest` tê çêkirin. Di moda komponentê serbixwe `comp` de, `i18nComp(import.meta.url, …)` tê bikaranîn da ku pakêza zimana komponentê xwe dîtin.

Ji `@webc.site/compile/intl/compile.js` fonksiyona alîkariya wergerandina ziman tê importkirin:

- `devLangCode(comp_dir, from_lang, lang)`: lûgata çavkoyê ya komponentê û gotinên zimanê hatî diyarkirin dixwîne, koda modûla pakêza zimanê moda pêşxistine vedigire. Heke zimanê armancê tune be, zimana çavkoyê wek veqetandinê tê bikaranîn.
- `compRead(dir, from_lang)`: hemû zimani komponentê dixwîne, `{ keys, lang_li, fb_li, lang_map }` vedigire; heke lûgata çavkoyê nebe `undefined` vedigire. `keys` nûvekirina navên têgihan bo jêmaran e, `lang_map` nûvekirina zimanan bo objeyên lûgata e.

### Weşandina komponentê serbixwe

`webc dl` rasterast lûgata her komponentê xwe dixwîne, `compAssets` dubare bikar tîne da ku pakêza zimanê çêbike, lêgirtina rekursîf û têketina gotinên ji-alîyan diparêze.

Ji `@webc.site/compile/pub.js` `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` tê importkirin. `code` çavkoda modûla ku divê were weşandin e, `comp` navê komponentê ye; heke were pejandin wek beşa parvekirî tê destûrkirin, `min_css` nivîsa sêrbaziya ku di baskirina `cssLoad` de tê navxweyîkirin e, `svg_hash_li` lîsteya hashên SVG parvekirî yên ku divê serê modûlê de bên importkirin e. Fonksiyon rêze çavkoda nûvekirî vedigire, rêyên rêjeyî yên awayê dakêşanê bo rêyên CDN diguhêre, CSS û SVG parvekirî dixe nav, û baskirina `i18nComp` a hatî importkirin ber bi `./i18n/<comp>/` dixe.

Konfigurasyona giştî ya standard a pêkhateyan di `default.js`-a heman pirtûkxaneyê de tê danîn. `webc dl` koda çavkaniyê ya sererastkirî diparêze û girêdayiyên wê berhev dike; `webc pub` xala destpêkê wekî `navêPêkhate.default.js` belav dike û di heman demê de importên nisbî yên ber bi `./_.js` û pêkhateyên din ve ji nû ve dinivîse.

### Amûrên dosye û cureyan

Ji `@webc.site/compile/fs.js` tê xwarin:

- `posNorm(path_str)`：Rêçeyan yekser vediguherîne rêça POSIX-ê bi şemitoka rast; ji bo rêzek vala `'.'` vedigerîne.
- `realDir(path_str)`：Rêya rastîn a pirtûkxaneyê piştî çareserkirina girêdanên sembolî standard dike; heke rê nebin, rêya mutleq a çareserkirî vedigerîne.
- `isDir(path_str)`：Dibîne ka rê heye û pirtûkxane ye an na.
- `isPathIn(parent, child)`：Dibîne ka `child` di hundirê `parent` de ye an bi `parent` re wekî ye.
- `dirClean(dir)`：Pirtûkxaneyê bi awayekî gerokî dipakije û paşê pirtûkxaneyeke vala ji nû ve diafirîne.
- `fileCopy(src, dst)`：Pirtûkxaneya dêbav a hedefê diafirîne û dosyeyê kopî dike.
- `sha(input, len = 12, enc = 'base64url')`：Xulaseya SHA-256 ya kurtkirî hesab dike.
- `csvSplit(li = [])`：Lîsteya parametreyan a bi komayî veqetandî dabeş dike û dubare û vala jê diparêze.
- `pkgVerRead(dir, fallback = '0.1.0')`：Ji `package.json`-a di pirtûkxaneya hedefê de hejmara guhertoyê dixwîne.

Ji `@webc.site/compile/escape.js` fonksiyonên `attrEsc(val)`、`htmlEsc(val)` û `xmlEsc(val)` werdigire; ew bi rêzê ji bo nêzkirina nirxên taybetmendiyan, naveroka HTML û naveroka XML tên bikaranîn. Her sê jî `&`、`<`、`>` û `"` nêz dikin; her du yên dawî jî aposîfê bi rêzê wekî `&#39;` û `&apos;` nêz dikin.

Ji `@webc.site/compile/type.js` fonksiyonên naskirina cureyê `isStr(val)`, `isArr(val)`, `isBuf(val)` û `isObj(val)` werbigirin. Ew bi konstruktoreyan cureyên bingehîn diyar dikin, ne `typeof` bikar tînin û ne jî kontrola derbasî realmên cuda.

### Amûrên skanê û AST

Ji `@webc.site/compile/scan.js` werdigire:

- `dirSubList(dir)`: lîsteya navên peldankên binpeldankê yên di bin peldankê de vedigere, li gorî navê hatine rêzkirin û yên bi xalê destpêkirî têne paşguhkirin.
- `walkFiles(dir, skip_name = '')`: bi awayê recursîv hemû rêyên pelên di bin peldankê de vedigere, dikare hêmanên asta jorîn bi navê diyarkirî paşguh bike.
- `compScan(ui_root)`: peldankên pêkhateyan yên ku `_.js` an `_.styl` dihewînin vedikole û lîsteya `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` vedigere.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: kodên zimanî yên di pêkhateyan û peldankên zêde de yek dike û lîsteyeke rêzkirî û bê dubare vedigere. `comp_li` dikare encamên berê yên `compScan` veguherîne ji bo bikaranîna dî.

Ji `@webc.site/compile/ast.js` werbigirin:

- `jsParse(code, file_path = 'input.js', range = false)`: bi oxc ESM-analîz dike û AST-a bernameyê vedigere; dema xeletiya gramerî derbas bibe `[ERR_MACRO_ARG, file_path, message]` derdixe.
- `astVisit(program, handlers)`: bi `Visitor`-a oxc AST-ê vedigere, `handlers` bi cureyê girêkê wekî mifte.

### compileNt

Ji `@webc.site/compile/nt.js` `compileNt` û `checkNt` werbigirin. Lîsteya peldankan di parametreya yekem de tê danîn. Her banga bi serê xwe mîhengan dixwîne û kompîlasyona hevdem mumkîn e.

`await compileNt(dir_li, options)` têgeyên `i18n/<ziman>/_.nt` di binê peldanka diyarkirî de vedikole û bi [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) û [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) wan berhevkirî dibe paka zimanî:

- `options` dikare were paşguhkirin. `cwd` bi awayê bingehîn peldanka niha ya xebatê digire, `from_lang` bi awayê bingehîn `zh` e, `mode` bi awayê bingehîn `prod` e û `suffix` bi awayê bingehîn `.js` e.
- `accept(dir)` berî ku bikeve nav peldankê biryar dide ka dê were skankirin an na. Bi derbasîkirina `dict_map` lîsteya peyvên ji bo peldankê hatî parçevîkirin tê parastin, ji bo bikaranîna dubare di heman avakirinê de. Malper çavkaniyan bi navê byteên dawî dinivîse; bi danîna `suffix: null`, hesabkirina hashê ji bo navên pelên navîn tê derbas kirin.
- Bi awayê bingehîn nîşandan tê derbaskirin. Bi `include_demo: true` nîşandan tê deynîn, an bi `demo_only: true` tenê nîşandan tê berhevkirin. Dema tenê nîşandan tê berhevkirin, heke lîsteya peyvan a nîşandanê tune be jî destûr tê dayîn; lîsteya vala û lîsteya çavkaniyên vala vedigerin. Di modên din de, heke lîsteya peyvan a çavkanî neyê dîtin, xeletî tê dayîn.
- Modûla ESM derdixe û veguhertina HTML-ê li gorî pêdiviyê di hundirê xwe de dihewîne. Her keteya `manifest`ê hejmara pêkhateyê `id`, nexşeya ji navê mifteyê ber bi indeksê ve `keys` û lîsteya zimanî `lang_li` dihewîne. Lîsteya peyvan hemû mifteyên zimanê çavkanî diparêze û li gorî rêza pelên çavkanî rêk dixe.
- `dev` li gorî pêkhateyan objektên navên mifteyan derdixe û di nûvekirina germ de zêdekirin û ji nû ve rêzkirina têgeyan piştgirî dike. `comp` ji bo pêkhateyên serbixwe û nîşandana serhêl, lîsteyeke li gorî indeksê dixwîne. Rêçên pelên her duyan jî `<comp_key>/<lang>.js` in.
- `prod` lîsteyên pêkhateyên sereke li gorî ziman kom dike û 12 karakterên pêşîn ên SHA-256 bi base64url wek navê pelê bi kar tîne. Têgeyên kêm bi awayê xweber bi zimanê çavkanî tên tijîkirin û di `diag_li` de tên tomarkirin.
- `{ manifest, asset_li, diag_li }` vedigerîne

### checkNt

`await checkNt(dir_li, cwd, from_lang)` lîsteyên peyvan ên pêkhateyan û nîşandanê kontrol dike. Heke peldanka xebatê were paşguhkirin, peldanka niha tê bikaranîn. Heke zimanê çavkanî were paşguhkirin, hemû ziman tên kontrolkirin; heke were diyarkirin, tenê ew ziman tê kontrolkirin.

- Di katalogê her zimane de herî zû yek dosya `_.nt` maf dike, navên kîjan divê li gorî nîşaneyên saf bin û nirx tenê zîncîrkirin an rêza zîncîrkirinan bin, û wergiraniya qulên guherbaran yên [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) piştrast dike

### Skanîkirin û kontrolkirina girêdayîyan

هاوردە لە `@webc.site/compile/dep_li.js`ەوە：

- `specScan(code, file_path)` rêya nisbî, navê modûlê yê temam, hebûna exportan û hebûna default exportê vedigere; nas dike: importên statîk, re-export û importên dînamîk ên ku string an template bê interpolation bikar tînin.
- `importScan(code, file_path = 'input.js')`: `import`ên statîk û `import()`ên dînamîk ên literal analîz dike, `{ rel_li, pkg_li }` vedigere; xweber dubareyan radike û protokolên hundirîn ên `node:` û `bun:` filtre dike

Ji `@webc.site/compile/source.js` `depGraph` û `depWalk` tên girtin.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` rêçên bingehîn ên pêkhateyên herêmî û yên derve rêz dike. `alias_root` ew rêç e ku `@webc.site/ui/` lê nîşan dide. Girêdanên nerm rêçên mentiqî yên navxweyî yên projeyê diparêzin.
- `scan(file)` di her avakirinê de heman file tenê carekê analîz dike, agahiyên referans û exportê diparêze û dara sintaksê berdidide. `expand(spec, follow)` dikare fileyên li hember modulên virtual û aliasên frameworkê zêde bike.
- `dependencies(dir, demo = false, entry_li = [])` rêç û xalên destpêkê yên zêde dişopîne, nexşandina rêça pêkhateyê ber bi rêça navîn vedigere. Bi bihêvî rêça nîşandanê tê derbas kirin; fileyên nîşandanê yên bi awayekî eşkere hatine girtin hîn jî di kontrolê de beşdar dibin.
- `depWalk` her car ku digihîje rêçeke nû, `check(dir, chain)` bang dike. Encam li gorî rêza ku girêdayî berê tên rêzkirin. Şopandin imporên statîk, re-export, imporên dînamîk, navnîşanên çavkaniyan, şêwe û têxistina şablonan digire nav xwe. Imporên dînamîk ên ne-literal in divê bi awayekî eşkere wekî barandina dema pêkanînê bên nîşankirin.

### Amûrên çavkaniyên SVG

- `@webc.site/compile/svgDataUrl.js` bi awayê bingehîn `svgDataUrl(source)` derdixe：valahî û nîşanên ajotinê yên SVG-yên hêsan kêm dike，navnîşaneke `data:image/svg+xml,` vedigere ku rasterast dikare were nivîsandina CSS-yê。Dema naverok、CDATA an nîşanên ajotinê yên tevlihev hebin，avahiya orîjînal tê parastin。
- `@webc.site/compile/svgShare.js` bi awayê bingehîn `svgShare(css_map, share)` derdixe：`css_map` nexşek e ku mifteyên çavkaniyan bi nivîsên CSS-yê ve girêdide，`share(hash, definition, owner_set)` hash-a pênaseya SVG-ya parvekirî、pênaseya guhêrbara `--w_<hash>` û komeka mifteyên çavkaniyên xwediyê wê werdigire。Dema çavkaniyek tenê carekê tê bikaranîn，pênase di tabloya xwe ya şêwazê de dimîne；pênaseyên ku çend çavkanî bi hevpar bi kar tînin tên dayîn fonksiyona paşvebangê，fonksiyon `css_map` li cihê xwe vediguherîne。

### Kodên xeletiyê û domander

Ji `@webc.site/compile/const.js` tê xwarin:

- Kodên hejmarî yên xeletiyê: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Kewlîkên modê：`MODE_DEV`、`MODE_COMP`、`MODE_PROD`

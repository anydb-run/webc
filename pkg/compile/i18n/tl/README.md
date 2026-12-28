# @webc.site/compile

Ginagamit ang OXC para i-parse ang JS, ginagamit ang eslint-scope para kilalanin ang mga import binding, at ginagamit ang MagicString para baguhin ang source code at gumawa ng source map.

Kumukumpleto ng tatlong pangunahing gawain sa compilation: muling pagsulat ng mga tawag sa `$i18n` sa loob ng mga component, pag-verify at pag-package ng mga `.nt` translation entry para maging compact na language pack, at pag-scan sa mga relative at third-party package dependency ng source code.

## Gamitin

Demo mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Kamusta,'],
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

## Interface

### i18nFile

Ini-import mula sa `@webc.site/compile`. Kinukilala ng compiler ang `$i18n` na relative import mula sa `$i18n/_.js` at sinusuportahan ang mga import alias. Ang mga parameter o local variable na may kaparehong pangalan sa loob ng inner function ay mananatiling hindi nababago. Ang macro ay maaaring tawagin nang direktang lamang at tumatanggap ng isang arrow function. Ang pag-assign ng macro sa ibang variable, pagpasa ng maraming argument, o paggamit ng destructuring na magdudulot ng `ERR_MACRO_ARG`. Ang mga pangalan ng parameter ay dapat na naroon sa source dictionary.

- Sa `i18nFile(code, file_path, root, from_lang, options)`, ang `code` ay ang source code ng module, ang `file_path` ay ang absolute path ng module, ang `root` ay ang root directory ng component, at ang `from_lang` ay ang source language. Kasama sa `options` ang `mode`, `manifest`, at `demo_manifest`. Ang `mode` ay maaaring `dev`, `prod`, o `comp`; ang huling dalawa ay mga manifest na binuo ng `compileNt`. Kung walang na-import na macro, ibinabalik ang `undefined` at pananatilihin ng tumatawag ang orihinal na teksto. Kapag tumugma sa isang macro, ibinabalik ang `{ code, map }`. Sa `comp` mode para sa independent component, hindi binubuo ang source map, kaya `null` ang `map`.
- Hinahanap ng compiler ang source dictionary mula sa kasalukuyang module pataas, hanggang sa `demo/` o sa project root. Ang component entry at mga helper module sa subdirectory ay sumusunod sa parehong rule.
- Ang development mode na `dev` ay direktang ginagamit ang source dictionary upang i-verify ang key names, nagde-destructure gamit ang key names, at awtomatikong nag-iimport ng `i18nDev` mula sa `$i18n/dev.js`. Ang hot update ay maaaring i-adjust ang order ng mga entries. Ang `devLangCode` ay nagco-compile lamang ng hiniling na component at wika.
- Ang production callback ay nagde-destructure gamit ang numeric index ng source dictionary. Kung ang index ng `copy` ay 0 at ng `failed` ay 2, ang callback na `(failed, copy) => …` ay nagaawa ng `({2:failed,0:copy}) => …`.
- Ang production mode na `prod` ay nagpapa-generate ng `i18nReg` batay sa `manifest`, at `i18nDemo` para sa online demo batay sa `demo_manifest`. Ang standalone component mode na `comp` ay gumagamit ng `i18nComp(import.meta.url, …)` upang hanapin ang sariling language pack ng component.

Mga auxiliary function para sa language compilation na in-import mula sa `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Nagbabasa ng source dictionary ng component at mga entries ng tinagong wika, ibinabalik ang code ng language pack module sa development mode. Ginagamit ang source language fallback kapang walang target language.
- `compRead(dir, from_lang)`: Nagbabasa ng lahat ng wika ng component, ibinabalik ang `{ keys, lang_li, fb_li, lang_map }`, at `undefined` kapang walang source dictionary. Ang `keys` ay mapping ng key names papuntang numeric index, ang `lang_map` ay mapping ng wika papuntang dictionary object.

### Pag-publish ng Standalone Component

Ang `webc dl` ay direktang nagbabasa ng sariling dictionary ng bawat component, nagre-reuse ng `compAssets` upang i-generate ang language pack, upang maiwasan ang recursive scan at paghahalo ng entries mula sa mga subdirectory.

Naiimport mula sa `@webc.site/compile/pub.js` ang `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. Ang `code` ay source code ng module na dapat i-publish, ang `comp` ay pangalan ng component, kapang walang ibinigay ay tinitingnan bilang shared block, ang `min_css` ay style text na i-inline sa tawag ng `cssLoad`, at ang `svg_hash_li` ay listahan ng shared SVG hashes na kailangang i-import sa tuktok ng module. Ibinabalik ng function ang naka-rewrite na source code string, nagsusulat muli ang mga relative paths ng download version papuntang CDN paths, nag-i-inject ng CSS at shared SVG, at pinupunta ang tinawag na `i18nComp` papuntang `./i18n/<comp>/`.

Ang global default config ng component ay nakalagay sa `default.js` sa parehong directory. Ang `webc dl` ay nagpapanatili ng editable source code at nagsasangkap ng kanyang mga dependencies, ang `webc pub` ay nagpupublish ng entry bilang `component_name.default.js`, sabay na nagsusulat muli ng mga relative import para sa `./_.js` at sa ibang mga component.

### Mga File at Type Tools

Import mula sa `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Isinasama sa POSIX na forward-slash path; ang empty string ay nagbabalik ng `'.'`.
- `realDir(path_str)`: Nagbibigay ng resolved real na directory path pagkatapos ng pag-resolve ng symbolic links; kung walong path, nagbabalik ng resolved absolute path.
- `isDir(path_str)`: Tinatanaw kung umiiral ang path at isa itong directory.
- `isPathIn(parent, child)`: Tinatanaw kung nasa loob ng `parent` ang `child` o katumbas ang dalawa.
- `dirClean(dir)`: Tinatanggal nang recursive ang directory at nililikha muli ang empty directory.
- `fileCopy(src, dst)`: Nililikha ang parent directory ng destination at kinokopya ang file.
- `sha(input, len = 12, enc = 'base64url')`: Kinukuwahan ang truncated SHA-256 digest.
- `csvSplit(li = [])`: Hinihilahag ang comma-separated list at tinatanggal ang duplicates at empty items.
- `pkgVerRead(dir, fallback = '0.1.0')`: Binabasa ang version number sa `package.json` sa target directory.

Mula sa `@webc.site/compile/escape.js` ay in-import ang `attrEsc(val)`, `htmlEsc(val)` at `xmlEsc(val)`, para sa attribute values, HTML text at XML text escaping, ayon sa pagkakasunod. Lalahat silang nag-e-escape ng `&`, `<`, `>` at `"`; ang huling dalawa ay nag-e-escape ng single quote sa `&#39;` at `&apos;`, ayon sa pagkakasunod.

Mula sa `@webc.site/compile/type.js`, i-import ang mga type-checking function na `isStr(val)`, `isArr(val)`, `isBuf(val)`, at `isObj(val)`. Tinutukoy ng mga ito ang basic type ayon sa constructor, at hindi gumagamit ng `typeof` o cross-realm check.

### Pagscan at mga AST Tool

Mula sa `@webc.site/compile/scan.js` ay in-import:

- Ibabalik ng `dirSubList(dir)` ang listahan ng mga pangalan ng subdirectory sa ilalim ng `dir`, nakaayos ayon sa pangalan, at hindi isinasama ang mga item na nagsisimula sa tuldok.
- Ibabalik ng `walkFiles(dir, skip_name = '')` nang recursive ang lahat ng file path sa ilalim ng `dir`; maaaring laktawan ang isang top-level item na may partikular na pangalan.
- I-scan ng `compScan(ui_root)` ang mga component directory na naglalaman ng `_.js` o `_.styl`, at ibalik ang isang listahan ng `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- Pagsamahin ng `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)` ang mga language code mula sa mga component at sa mga karagdagang directory, at ibalik ang nakaayos at walang-duplicate na listahan. Maaaring ipasa ang umiiral na resulta ng `compScan` bilang `comp_li` para muling gamitin.

Import mula sa `@webc.site/compile/ast.js`:

- Gamit ang oxc, ipapagana ng `jsParse(code, file_path = 'input.js', range = false)` ang ESM at ibabalik ang program AST; kapag may syntax error, mag-throw ng `[ERR_MACRO_ARG, file_path, message]`.
- I-traverse ng `astVisit(program, handlers)` ang AST gamit ang `Visitor` ng oxc; ang `handlers` ay gumagamit ng mga node type bilang key.

### compileNt

Import ang `compileNt` at `checkNt` mula sa `@webc.site/compile/nt.js`. Ilagay ang listahan ng directory sa unang parameter. Bawat tawag ay hiwalay na magbabasa ng configuration, kaya maaaring mag-compile nang concurrent.

`await compileNt(dir_li, options)` ay i-scan ang mga `i18n/<language>/_.nt` entry sa tinukoy na directory at i-compile ang mga ito bilang language package gamit ang [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) at [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Pwede ring laktawan ang `options`. Ang `cwd` ay default ang kasalukuyang working directory, ang `from_lang` ay default ang `zh`, ang `mode` ay default ang `prod`, at ang `suffix` ay default ang `.js`.
- Tinatayang ng `accept(dir)` kung i-scan ang directory bago pumasok. Kung ipapasa ang `dict_map`, mapapanatili ang mga na-parse na dictionary ayon sa directory para magamit muli sa parehong build. Pinapangalanan ng site ang mga resource batay sa final bytes; itakda ang `suffix: null` para laktawan ang hash computation ng intermediate filename.
- By default, nilalaktawan ang demo. Gamitin ang `include_demo: true` para isama ang demo, o ang `demo_only: true` para i-compile lamang ang demo. Kapag i-compile lamang ang demo, pinapayagan kung walang demo dictionary; magbabalik ito ng walang laman na manifest at walang laman na list of resources. Sa ibang mode, magkakaroon ng error kung hindi mahanap ang source dictionary.
- Maglalabas ito ng ESM module, at naka-embed ang HTML escaping ayon sa pangangailangan. Bawat `manifest` entry ay naglalaman ng component ID na `id`, mapping ng key name patungo sa index na `keys`, at list of languages na `lang_li`. Pinapanatili ng dictionary ang lahat ng source language key, naka-ayos ayon sa pagkakasunod-sunod ng source file.
- Ang `dev` ay naglalabas ng key name object bawat component, na sumusuporta sa pag-insert at pagsasaayos ng mga entry kapag may hot update. Ang `comp` ay naglalabas ng array na binabasa ayon sa index para sa standalone component at online demo. Ang file path ng pareho ay `<comp_key>/<lang>.js`.
- Ang `prod` ay pinagsasama-sama ang main component array ayon sa wika at ginagamit ang unang 12 characters ng SHA-256 na naka-base64url bilang file name. Ang mga nawawalang entry ay awtomatikong pupunan gamit ang source language fallback at itatala sa `diag_li`
- Ibalik ang `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` ay sinusuri ang mga component at demo dictionary. Kung lalaktawan ang working directory, gagamitin ang kasalukuyang directory. Kung lalaktawan ang source language, susuriin ang lahat ng wika; kung may tinukoy, susuriin lamang ang wikang iyon.

- Pilitin na sa bawat language directory ay mayroong isang `_.nt` file lamang, ang mga key name ay sumusunod sa identifier specification at ang mga value ay limitado sa string o string array lamang, at i-validate ang legalidad ng mga variable slot ng [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Pag-scan at Pagsusuri ng mga Dependency

I-import mula sa `@webc.site/compile/dep_li.js`:

- Ibinabalik ng `specScan(code, file_path)` ang relative path, buong module name, kung may export, at kung may default export. Kinikilala nito ang static import, re-export, at dynamic import na gumagamit ng string o template na walang interpolation.
- `importScan(code, file_path = 'input.js')`: Sinusuri ang mga static na `import` at literal na dynamic na `import()`, at nagbabalik ng `{ rel_li, pkg_li }`; awtomatikong inaalis ang mga duplicate at sinasala ang mga built-in na protocol na `node:` at `bun:`

Mula sa `@webc.site/compile/source.js`, i-import ang `depGraph` at `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- Inililista ng `root_li` ang mga root directory ng lokal at panlabas na component. Ang `alias_root` ay ang directory na tinutukoy ng `@webc.site/ui/`. Pinapanatili ng soft link ang logical path sa loob ng proyekto.
- Sa bawat build, isang beses lang sinusuri ng `scan(file)` ang parehong file, pinapanatili ang impormasyon ng reference at export, at pinapakawalan ang syntax tree. Ang `expand(spec, follow)` ay maaaring magdagdag ng mga virtual module at mga file na tumutugma sa mga alias ng framework.
- Ini-scan ng `dependencies(dir, demo = false, entry_li = [])` ang directory at mga karagdagang entry point, at ibinabalik ang mapping mula sa mga component directory patungo sa mga intermediate path. Sa default, nilalaktawan nito ang mga demo directory, ngunit kasama pa rin sa pagsusuri ang mga demo file na hayagang ini-import.
- Sa bawat pagdating ng `depWalk` sa isang bagong directory, tinatawag nito ang `check(dir, chain)`. Ang mga resulta ay nakaayos ayon sa pagkakasunod-sunod kung saan nauuna ang mga dependency. Sakop ng pag-scan ang static import, re-export, dynamic import, mga address ng resource, style, at template include. Ang mga dynamic import na hindi literal ay dapat hayagang markahan bilang i-lo-load sa runtime.

### Mga tool para sa SVG resource

- `@webc.site/compile/svgDataUrl.js` ay default export ang `svgDataUrl(source)`: kinokompres ang whitespace at quotes sa simpleng SVG, at ibinabalik ang `data:image/svg+xml,` URL na pwedeng direktang isulat sa CSS. Kung may text, CDATA, o mixed quotes, pinapanatili ang orihinal na istruktura.
- `@webc.site/compile/svgShare.js` ay default export ang `svgShare(css_map, share)`: ang `css_map` ay mapping mula sa resource key patungo sa CSS text, at ang `share(hash, definition, owner_set)` ay tumatanggap ng hash ng shared SVG definition, `--w_<hash>` variable definition, at set ng mga resource key na may-ari. Kapag paulit-ulit na ginamit ang isang resource, nananatili ito sa sarili nitong stylesheet; ang mga shared definition ng maraming resource ay ipinapasa sa callback. Binabago ng function ang `css_map` nang in-place.

### Mga error code at constant

Import mula sa `@webc.site/compile/const.js`:

- Mga numeric error code: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Mga mode constant: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

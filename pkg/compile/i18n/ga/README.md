# @webc.site/compile

Úsáidtear OXC chun JS a pharsáil, eslint-scope chun naisc allais a aithint, agus MagicString chun an cód foinse a athscríobh agus léarscáileanna foinse a ghiniúint.

Comhlánaíonn trí theasc láithreacha compaifil: athscríobhú glaochanna `$i18n` laistigh de chomhpháir, seiceáil agus pacáil iontrálacha aistrithe `.nt` ina bpacáistí teanga dlúth, agus anailís ar bhuan-rochtainní choibhéiseacha agus ar phacáistí treaspháirtí sa bhunacramh.

## Úsáid

Sampla ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Dia duit,'],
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

## Comhéagair

### i18nFile

Allasaithe ó `@webc.site/compile`. Aithníonn an comhchlódaí `$i18n` a allasófar go coibhneasta ó `$i18n/_.js` agus tacaíonn sé le hainmneacha allais. Coinnítear paraiméadair nó athróga áitiúla den ainm céanna laistigh de fheidhmeanna inmheánacha mar atá. Ní féidir na macrónna a thoghairm ach go díreach agus ní ghlacann siad ach feidhm shaigheade amháin. Má chuirtear macrón i leithriú eile, má thugtar níos mó ná argóint amháin dó, nó má úsáidtear dístruchtúrú, spreagfar `ERR_MACRO_ARG`. Caithfidh ainm an pharaiméadair a bheith sa fhoclóir foinse.

- An t-`i18nFile(code, file_path, root, from_lang, options)` a bhfuil `code` mar chód modúil, `file_path` mar shiúlán absalóideach an mhodúil, `root` mar fhoinsephort an chomhpháirtna, agus `from_lang` mar an teanga foinse. Tá `mode`, `manifest` agus `demo_manifest` i `options`; is féidir `mode` a bheith `dev`, `prod` nó `comp`, agus is liostaí iad an dá cheann deireanach a ghineann `compileNt`. Mura n-iompraítear aon mhacra, tagraíonn sé `undefined`, agus coinníonn an t-aghaidheoir an buntheideal. Má thiteann macra, tagraíonn sé `{ code, map }`. I mód comhpháirt neamhspleách `comp`, ní ghintear mhap foinse, agus mar sin tá `map` mar `null`.
- An t-compiler searches upward from the current module for the source dictionary, up to `demo/` or the project root directory. The entry point of a component and the helper modules in its subdirectories follow the same rule.
- In development mode `dev`, the key names are validated directly against the source dictionary, and the values are destructured by key name. `i18nDev` is automatically imported from `$i18n/dev.js`. Hot updates can adjust the order of entries. `devLangCode` compiles only the requested component and language.
- In production, callbacks are destructured according to the numeric indices in the source dictionary. If `copy` has index 0 and `failed` has index 2, the callback `(failed, copy) => …` is compiled to `({2:failed,0:copy}) => …`.
- In production mode `prod`, `i18nReg` is generated based on `manifest`, and `i18nDemo` is generated for online demos based on `demo_manifest`. In independent component mode `comp`, `i18nComp(import.meta.url, …)` is used to locate the component's own language pack.

An fheidhm chúnta compordaithe teanga a allais ó `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Reads the component's source dictionary and the entries for the specified language, then returns the module code for the development-mode language pack. If the target language is missing, it falls back to the source language.
- `compRead(dir, from_lang)`: Reads all languages of the component and returns `{ keys, lang_li, fb_li, lang_map }`. If there is no source dictionary, it returns `undefined`. `keys` is a mapping from key names to numeric indices, and `lang_map` is a mapping from languages to dictionary objects.

### Releasing independent components

`webc dl` directly reads each component's own dictionary and reuses `compAssets` to generate language packs, avoiding recursive scanning and mixing in entries from subdirectories.

Import `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` from `@webc.site/compile/pub.js`. `code` is the source code of the module to be released, `comp` is the component name; if omitted, it is treated as a shared block. `min_css` is the style text inlined into the `cssLoad` call, and `svg_hash_li` is a list of shared SVG hashes that need to be imported at the top of the module. The function returns a modified source-code string. It rewrites relative paths in the downloaded version to CDN paths, injects CSS and shared SVGs, and redirects the imported `i18nComp` call to `./i18n/<comp>/`.

The component's global default configuration is placed in `default.js` in the same directory. `webc dl` retains editable source code and collects its dependencies, while `webc pub` publishes the entry point as `component-name.default.js` and simultaneously rewrites relative imports to `./_.js` and other components.

### File and type utilities

Ionchodaithe ó `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Converts the path string uniformly to a POSIX path using forward slashes. An empty string returns `'.'`.
- `realDir(path_str)`: Normalizes the actual directory path after resolving symbolic links. If the path does not exist, it returns the resolved absolute path.
- `isDir(path_str)`: Determines whether the path exists and is a directory.
- `isPathIn(parent, child)`: An bhfuil `child` laistigh de `parent` nó mar an gcéanna le `parent`?
- `dirClean(dir)`: Scriosann sé fillteán go hathchúrsach agus cruthaíonn sé fillteán folamh arís.
- `fileCopy(src, dst)`: Cruthaíonn sé an t-athairfillteán sprioc agus cóipeálann sé an comhad.
- `sha(input, len = 12, enc = 'base64url')`: Ríomhann sé digéist SHA-256 gearrtha.
- `csvSplit(li = [])`: Roinneann sé liosta arna scaradh le cuimilt agus baineann sé dúbláin agus iontrálacha folmha.
- `pkgVerRead(dir, fallback = '0.1.0')`: Léann sé uimhir leagain `package.json` sa fillteán sprioc.

Import `attrEsc(val)`, `htmlEsc(val)` agus `xmlEsc(val)` ó `@webc.site/compile/escape.js`. Úsáidtear iad chun luachanna airíonna, téacs HTML agus téacs XML a sheachaint, faoi seach. Seachnaíonn an triúr `&`, `<`, `>` agus `"`; seachnaíonn an dá cheann deireanach comharthaí aonair mar `&#39;` agus `&apos;` faoi seach.

Iompaítear feidhmeanna braite cineáil `isStr(val)`, `isArr(val)`, `isBuf(val)` agus `isObj(val)` ó `@webc.site/compile/type.js`. Braitear cineálacha bunúsacha bunaithe ar an tionscnóir, gan `typeof` ná seiceálacha idir-réimse a úsáid.

### Uirlisí scanadh agus AST

Import ó `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Tugann sé ar ais liosta ainmneacha fo-threallán faoi `dir` atá ordaithe de réir ainm, gan eilimintí a thosaíonn le ponc a chur san áireamh.
- Ar ais go hathchúrsach le gach bealach comhad faoi dir; féadfar an t-eilimint barrleibhéil ar ainm sonraithe a sheachaint.
- `compScan(ui_root)`: Scánaíonn sé trealláin chomhpháirteanna ina bhfuil `_.js` nó `_.styl`, agus tugann sé ar ais liosta `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- Comhcheanglaíonn sé cóid teanga na gcomhpháirteanna agus na dtreallán breise, agus tabharfaidh sé ar ais liosta ordaithe gan dúblach. Is féidir torthaí réamhcheannaigh `compScan` a sheoladh isteach mar `comp_li` chun iad a athúsáid.

Iompórtáil ó `@webc.site/compile/ast.js`:

- Úsáid oxc chun ESM a pharsáil; tabhair ar ais AST an phrógraim. Má bhíonn earráid chomhréire ann, scaoil `[ERR_MACRO_ARG, file_path, message]`.
- Trasnóidh sé AST le `Visitor` oxc; úsáidtear cineálacha nóid mar eochair i `handlers`.

### compileNt

Iompórtáil `compileNt` agus `checkNt` ó `@webc.site/compile/nt.js`. Cuir liosta na dtreallán sa chéad pharaiméadar. Léann gairm an t-choigeartú go neamhspleách, agus féadfar comhchlárú a dhéanamh.

Scánóidh sé eintitis `i18n/<teanga>/_.nt` faoi na trealláin arna sonrú, agus comhchlóscríobhfaidh sé iad ina bpacáistí teanga trí [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) agus [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Féadfar `options` a fhágáil ar lár. Is é `cwd` an treoirlán oibre reatha mar rogha réamhshocraithe; is é `zh` an `from_lang` réamhshocraithe; is é `prod` an `mode` réamhshocraithe; is é `.js` an `suffix` réamhshocraithe.
- Cinneann `accept(dir)` an ndéanfar scanadh sula dtéitear isteach sa chatalóg. Má thugtar `dict_map` isteach, coinnítear foclóirí tugtha le chéile cheana féin ag gach catalóg le haghaidh athúsáide sa tógáil chéanna. Ainmneoidh an suíomh acmhainní de réir a mbiteanna deiridh; má shocraítear `suffix: null`, seachnaítear ríomh hash ar ainmneacha comhad idirmheánacha.
- Seachantais na léirithe tosaigh. Úsáid `include_demo: true` chun na léirithe a chur san áireamh, nó `demo_only: true` chun na léirithe amháin a chomhchlárú. Nuair nach gcomhchláraitear ach na léirithe, ceadófar gan foclóir léirithe a bheith ann, agus tabharfar ar ais liostaí folúla do threalamh agus acmhainní. I módanna eile, má ní fhaightear an foclóir foinse, scaoilfear earráid.
- Aschuir modúl ESM, le heasnaithe HTML ionsuite de réir mar is gá. Áirítear gach iontráil `manifest` ar uimhir an chomhpháirt `id`, mapáil ó ainmneacha eochair go hinéacsanna `keys`, agus liosta teanga `lang_li`. Coinníonn an foclóir gach eochair de na teangacha foinse agus ordóidh sé iad de réir ord na gcomhad foinse.
- Sa mhód `dev`, aschuirtear réad ainm-eochair in aghaidh an chomhpháirt, agus tacaítear le heintitis a chur isteach agus a athordú le linn nuashonruithe teasa. Sa mhód `comp`, is feidhmchlár é a léitear de réir inéacs do chomhpháirteanna neamhspleácha agus do léirithe ar líne. Is é `<comp_key>/<lang>.js` bealach an chomhaid i gcás an dá mhód.
- Sa mhód `prod`, comhcheanglaítear na príomhchomhpháirteanna de réir teanga, agus úsáidtear an chéad 12 charachtar base64url de SHA-256 mar ainm comhaid. Má bhíonn eintis ar iarraidh, líontar iad go huathoibríoch le teanga foinse agus cuirtear nótaí faoi `diag_li`.
- Filleann `{ manifest, asset_li, diag_li }`

### checkNt

Seiceálann `checkNt` foclóirí na gcomhpháirteanna agus na léirithe. Má fhágtar an treoirlán oibre ar lár, úsáidtear an treoirlán reatha. Má fhágtar an teanga foinse ar lár, seiceáiltear na teangacha go léir; má shonraítear teanga, seiceáiltear an teanga sin amháin.

- Cuireann srian ar a mhéad aon fhaidhle `_.nt` amháin faoi gach eangaile teanga, go bhfuil ainmneacha eochrach i gcomhréir le rialacha aithintithe agus go gcríochnaíonn luachanna mar theaghlach nó mar liosta theaghlach, agus seiceáil leasacht sholáthan athróga [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Scanadh agus seiceáil spleáchais

Importáilte ón `@webc.site/compile/dep_li.js`:

- Tugann `specScan(code, file_path)` ar ais an bealach coibhneasta, an t-ainm iomlán modúil, an bhfuil aschur ann agus an bhfuil aschur réamhshocraithe ann. Aithníonn sé ionchuir statacha, athaschuir agus ionchuir dinimiciúla a úsáideann teaghráin nó teimpléid gan ionchorpú.
- `importScan(code, file_path = 'input.js')`：Díchódáil `import` statach agus `import()` dinimiciúil i bhfoirm litreacha; tairg `{ rel_li, pkg_li }`, neamhdhéanta agus scagtha prótacail ionsuithe `node:` agus `bun:` go huathoibríoch

Iompórtáil `depGraph` agus `depWalk` ó `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- Liostaíonn `root_li` comhadlanna fréimhe comhpháirteanna áitiúla agus seachtracha. Is é `alias_root` an chomhadlann a ndíríonn `@webc.site/ui/` uirthi. Caomhnaíonn naisc bhog cosáin loighciúla laistigh den tionscadal.
- Parsálann `scan(file)` an comhad céanna ach uair amháin in aghaidh gach tógála, coinníonn sé faisnéis tagartha agus easpórtála, agus scaoileann sé an crann comhréire. Is féidir le `expand(spec, follow)` comhaid bhreise a chur leis a fhreagraíonn do mhodúil fhíorúla agus d'ailiasanna creatlaí.
- Scanann `dependencies(dir, demo = false, entry_li = [])` comhadlanna agus pointí iontrála breise, agus tugann sé ar ais mapáil ó chomhadlanna comhpháirteanna go cosáin idirmheánacha. Fágtar comhadlanna taispeántais ar lár de réir réamhshocraithe; ach glacann comhaid taispeántais a allmhairítear go sainráite páirt sa tseiceáil fós.
- Glaonn `depWalk` ar `check(dir, chain)` gach uair a shroicheann sé comhadlann nua. Ordófar na torthaí ionas go dtagann na spleáchais ar dtús. Clúdaíonn an scanadh allmhairithe statacha, ath-easpórtálacha, allmhairithe dinimiciúla, seoltaí acmhainní, stíleanna agus cuimsithe teimpléad. Ní mór allmhairithe dinimiciúla neamhliteartha a mharcáil go sainráite mar luchtaithe ag am rite.

### Uirlisí acmhainní SVG

- Aschuireann `@webc.site/compile/svgDataUrl.js` `svgDataUrl(source)` mar rogha réamhshocraithe: déanann sé spásanna agus lúibíní i SVG simplí a chomhbhrú, agus tabharann sé ar ais seoladh `data:image/svg+xml,` is féidir a scríobh go díreach isteach i CSS. Má bhíonn téacs, CDATA nó lúibíní measctha ann, coinnítear an struchtúr bunaidh.
- Aschuireann `@webc.site/compile/svgShare.js` `svgShare(css_map, share)` mar rogha réamhshocraithe: is mapáil é `css_map` ó eochair acmhainne go téacs CSS; glacann `share(hash, definition, owner_set)` le hash sainmhínithe SVG a roinnt, sainmhíniú athróg `--w_<hash>`, agus tacar eochair acmhainní a bhaineann leis. Má úsáidtear acmhainn aonair arís, fanann sí ina foirnéis stíle féin; má roinntear sainmhíniú idir roinnt acmhainní, tugtar é don fheidhm aisghairme. Athraíonn an fheidhm `css_map` in situ.

### Códais earráide agus tairisigh

Ionchodaithe ó `@webc.site/compile/const.js`:

- Códais earráide uimhriúla: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constaintí mód: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

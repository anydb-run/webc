# @webc.site/compile

Cleachd OXC airson JS a pharsadh, cleachd eslint-scope airson ceanglaichean in-ghabhail aithneachadh, cleachd MagicString airson an tùs-chòd ath-sgrìobhadh agus mapaichean tùs a chruthachadh.

A' cur seachad trì gnìomhan crìche glèidheadh: ath-sgrìobhadh gairmean `$i18n` taobh a-staigh co-phàirtean, dearbhadh is pacadh earrachdan eadar-theangaichte `.nt` mar phacaidean cànain dhùmha, agus sganadh còd gualach airson eisimeileachdan pacaidean coimeasach is a' chiud phàrtaidh.

## Cleachdadh

Eilbh bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Halò,']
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

## Eadar-aghaidh

### i18nFile

Thoir a-steach bho `@webc.site/compile`. Aithnicheas an co-dhèantaire an `$i18n` a thèid a thoirt a-steach gu coimeasach bho `$i18n/_.js`, agus bheir e taic do ainmean-altail in-ghabhail. Ann am foincsean a-staigh, cumaidh paramadairean no caochladairean ionadail leis an aon ainm mar a tha iad. Chan fhaodar am macrò a ghairm ach gu dìreach, agus gabhaidh e aon ghnìomh saighead. Ma thèid am macrò a shònrachadh do chaochladair eile, ma thèid barrachd air aon argamaid a thoirt seachad, no ma thèid structar a chleachdadh airson paramadairean, thèid `ERR_MACRO_ARG` a thogail. Feumaidh ainmean nam paramadairean nochdadh san fhaclair tùs.

- Anns an `i18nFile(code, file_path, root, from_lang, options)`, is e `code` tùs-chòd a' mhodail, is e `file_path` slighe iomlan a' mhodail, is e `root` raigear a' cho-phàirt, agus is e `from_lang` an cànan tùsail. Tha `options` a' gabhail a-steach `mode`, `manifest` agus `demo_manifest`; faodaidh `mode` a bhith `dev`, `prod` no `comp`, agus is iad an dà rud mu dheireadh na liostaichean a chruthaich `compileNt`. Mura h-eil macrò air a thoirt a-steach, tillidh e `undefined` agus cumaidh an neach-gairm an tùs mar a bha e. Nuair a thèid macrò a lorg, tillidh e `{ code, map }`; ann am modh a' cho-phàirt neo-eisimeilich `comp`, cha chruthaichear mapa tùs agus bidh `map` na `null`.
- Nì an co-dhèantaire sgrùdadh suas bhon mhodal làithreach airson am faclair tùs, gus an ruig e `demo/` no raigear a' phròiseict. Lean modalan cuideachaidh ann am prìomh phuing a' cho-phàirt agus ann am fo-ealrain an aon riaghailt.
- Anns a' mhodh leasachaidh `dev`, thathar a' dèanamh dearbhadh air ainmean nan iuchraichean dìreach leis an fhaclair tùs, a' dèanamh structar a rèir ainmean nan iuchraichean, agus a' toirt a-steach `i18nDev` gu fèin-obrachail bho `$i18n/dev.js`. Faodaidh ùrachadh teirmeach òrdugh nam mìneachaidhean atharrachadh. Chan eil `devLangCode` a' co-dhèanamh ach a' cho-phàirt agus a' chànain a chaidh iarraidh.
- Anns a' mhodh cinneasachaidh, thathar a' dèanamh structar air an ais-ghairm a rèir chlàran àireamhach an fhaclair tùs. Ma tha clàr `copy` na 0 agus clàr `failed` na 2, thèid an ais-ghairm `(failed, copy) => …` a cho-dhèanamh mar `({2:failed,0:copy}) => …`.
- Bidh modh toraidh `prod` a' gineadh `i18nReg` bho `manifest`, agus a' gineadh `i18nDemo` bho `demo_manifest` airson an taisbeanaidh air-loidhne. Bidh modh co-phàirt neo-eisimeileach `comp` a' cleachdadh `i18nComp(import.meta.url, …)` gus pasgan cànain a' cho-phàirt fhèin a lorg.

An gnìomh cuideachaidh airson cànan a choileanadh, air a thoirt a-steach bho `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: a' leughadh faclair tùsach a' cho-phàirt agus inntrigidhean cànain ainmichte, agus a' tilleadh còd modal pasgan cànain modh leasachaidh. Nuair nach eil an cànan targaid ann, cleachdar an cànan tùsach mar chùl-taic.
- Leughaidh `compRead(dir, from_lang)` cànanan uile a' cho-phàirt agus tillidh e `{ keys, lang_li, fb_li, lang_map }`; mura h-eil faclair tùsail ann, tillidh e `undefined`. Is e `keys` mapadh bho ainmean iuchrach gu h-àireamhan-innse, agus is e `lang_map` mapadh bho chànanan gu nithean-faclair.

### Foillseachadh co-phàirtean neo-eisimeileach

Leughaidh `webc dl` faclairean gach co-phàirt fhèin gu dìreach, agus cleachdaidh e `compAssets` a-rithist gus pasganan-cànan a chruthachadh, a' seachnadh sgrùdadh ath-chùrsach agus eintreasan bho fho-fhòldairean a mheasgachadh a-steach.

Importaich `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` bho `@webc.site/compile/pub.js`. Is e `code` tùs-còd a' mhodail a tha ri fhoillseachadh, is e `comp` ainm a' cho-phàirt (ma thèid fhàgail às, làimhsichidh e e mar bhloig cho-roinnte), is e `min_css` an teacsa stoidhle a thèid a chur a-steach gu gairm `cssLoad`, agus is e `svg_hash_li` liosta de hachasan SVG co-roinnte a dh'fheumar a thoirt a-steach aig mullach a' mhodail. Tillidh an gnìomh sreath tùs-còd ath-sgrìobhte: atharraichidh e seòlaidhean coimeasach an dreach luchdaichte sìos gu seòlaidhean CDN, cuiridh e a-steach CSS agus SVG co-roinnte, agus stiùiridh e gairmean `i18nComp` air an importadh gu `./i18n/<comp>/`.

Thèid rèiteachadh bunaiteach uile-choitcheann a’ chompanain a chur ann an `default.js` san aon phasgan. Cumaidh `webc dl` an còd tùsail a ghabhas deasachadh agus cruinnichidh e a chuid eisimeileachdan, agus foillsichidh `webc pub` am faidhle inntrigidh mar `ainm-a-chompanain.default.js`, a’ ath-sgrìobhadh nan ion-phort dàimheil air `./_.js` agus air componantan eile aig an aon àm.

### Innealan airson faidhlichean agus seòrsaichean

A' cur a-steach bho `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: àbhaistichidh e slighean gu cruth POSIX le slaissean air adhart, agus ma tha an sreang falamh, tillidh e `'.'`.
- `realDir(path_str)`: Sluighean fìor-dreach air an suathadh a-mach às dèidh ceanglaichean simbolach; nuair nach eil an t-slighe ann, thèid an t-slighe absaloideach shuathadh a thilleadh.
- `isDir(path_str)`: A' dearbhadh a bheil an t-slighe ann agus a bheil i na dreuchd.
- `isPathIn(parent, child)`: A' dearbhadh a bheil `child` taobh a-staigh `parent` no co-ionann ri `parent`.
- `dirClean(dir)`: A' sguabadh às a' phasgan gu h-ath-thilleadh agus an uair sin a' cruthachadh pasgan falamh ùr.
- `fileCopy(src, dst)`：Cruthaich eòlaire pàrant a’ chinn-uidhe agus dèan lethbhreac den fhaidhle.
- `sha(input, len = 12, enc = 'base64url')`：Àireamhaich geàrr-chunntas SHA-256 giorraichte.
- `csvSplit(li = [])`：Sgar liosta paramadairean air a roinn le comaichean agus thoir air falbh dùblaichean is nithean falamh.
- `pkgVerRead(dir, fallback = '0.1.0')`：Leugh àireamh tionndaidh `package.json` san eòlaire-amais.

Ion-phortaich `attrEsc(val)`、`htmlEsc(val)` agus `xmlEsc(val)` bho `@webc.site/compile/escape.js`，airson luachan buadh，teacsa HTML agus teacsa XML a chur gu cruth teicheadh fa leth. Cuiridh an triùir aca `&`、`<`、`>` agus `"` gu cruth teicheadh；cuiridh an dà fhear mu dheireadh an aiseag singilte gu cruth teicheadh mar `&#39;` agus `&apos;` fa leth.

Thoir a-steach funcsan sgrùdadh seòrsa `isStr(val)`, `isArr(val)`, `isBuf(val)` agus `isObj(val)` bho `@webc.site/compile/type.js`. Mheasaidh iad seòrsa bunasach a rèir an t-àmhaisghearraich, gun a bhith a' cleachdadh `typeof` no sgrùdadh eadar-rèamh.

### Innealan sganaidh agus AST

Ion-phortaich bho `@webc.site/compile/scan.js`：

- `dirSubList(dir)`：aithisg liosta ainmean fo-thaigheadairean fo `dir`, air an òrdachadh a rèir ainm agus a' seachnadh nithean a thòisicheas le puing.
- `walkFiles(dir, skip_name = '')`：aithisg, gu h-athchùrsach, sligean a h-uile faidhle fo `dir`; faodar prìomh-nì le ainm sònraichte a sheachnadh.
- `compScan(ui_root)`：sgrùdadh air taigheadairean co-phàirtean aig a bheil `_.js` no `_.styl`, agus aithisg liosta de `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：co-aonadh chòdan cànanach bho cho-phàirtean agus bho thàigheadairean a bharrachd, agus aithisg liosta òrdaichte gun dùblachaidhean. Faodar toraidhean `compScan` a chleachd roimhe a chur a-steach mar `comp_li` airson an ath-chleachdadh.

Import bho `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: cleachd oxc gus ESM a pharsaidh, tilleadh AST a' phrògraim, cuir às do `[ERR_MACRO_ARG, file_path, message]` ma tha mearachd chomharrachaidh ann。
- `astVisit(program, handlers)`: siubhail tron AST le oxc `Visitor`; tha `handlers` a' cleachdadh seòrsaichean nòid mar iuchraich。

### compileNt

Import `compileNt` agus `checkNt` bho `@webc.site/compile/nt.js`. Cuir liosta nam pasganan dhan chiad pharamadair. Leugh am foirmeachadh gu neo-eisimeileach gach turas a chuirear air ghnìomh, agus faodar co-dhèantachd a dhèanamh。

`await compileNt(dir_li, options)` sgrùdaich earrannan `i18n/<cànan>/_.nt` fo phasgan sònraichte agus coilean iad gu pacaidean cànan tro [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) agus [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Faodar `options` fhàgail às. Gabhaidh `cwd` an stiùireadh obrach làithreach mar bhun-bheachd, `from_lang` mar `zh`, `mode` mar `prod`, agus `suffix` mar `.js`。
- Thèid `accept(dir)` a chleachdadh gus co-dhùnadh a dhèanamh a bheil sgrùdadh ri dhèanamh mus tèid a-steach don fho-sheòrsa. Le `dict_map` air a phasgadh, ghabh facal-làraich pharsaichte a chumail a rèir fo-sheòrsa, airson an cur an fheidhmh againn san aon thogail. Canar ris na goireasan a rèir nan bhiotaan deireannach; nuair a tha `suffix: null` air a shuidheachadh, thèid àireamhachadh easbhaidh nan ainmean eadar-mheadhanaich a leum thar.
- Leis a' bhun-bheachd, seachain an taisbeanadh. Cleachd `include_demo: true` gus an taisbeanadh a ghabhail a-steach, no `demo_only: true` gus an taisbeanadh a-mhàin a choileanadh. Nuair a thèid an taisbeanadh a-mhàin a choileanadh, ceadaich leabhar-latha taisbeanaidh a dhiùthainn; tilleadh liosta fhalamh agus liosta ghoireasan fhalamh. Ann am modhan eile, cuir às do mhearachd ma chaithear an leabhar-latha tùsail。
- Thoir a-mach modhan ESM, le tar-sgrìobhadh HTML air a chur a-steach a rèir feumaidh. Tha gach earrann `manifest` a' toirt a-steach àireamh a' cho-phàirt `id`, mapadh bho ainmean iuchair gu àireamhan-clàra `keys`, agus liosta nan cànanan `lang_li`. Glèidh an leabhar-latha a h-uile iuchair chànan tùsail, ann an òrdugh nam faidhlichean tùsail。
- `dev` a' toirt a-mach oidean ainmean-iuchair a rèir co-phàirt, a' toirt taic do chur a-steach agus ath-òrdachadh earrannan rè ùrachadh teth. `comp` a' toirt a-mach suimean a leughar a rèir àireamh-clàra airson co-phàirtean neo-eisimeileach agus taisbeanaidhean air-loidhne. Tha slighean nam faidhlichean dha an dà chuid mar `<comp_key>/<lang>.js`。
- `prod` a' cruinneachadh suimean nam prìomh cho-phàirtean a rèir cànan agus a' cleachdadh a' chiad 12 charactar base64url de SHA-256 mar ainm faidhle; ma tha earrannan a dhìth, cleachdar an cànan tùsail mar fhàgail-air-ais gus an lìonadh agus clàrar iad ann an `diag_li`
- A' tilleadh `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` sgrùdaich leabhraichean-latha nan co-phàirtean agus nan taisbeanaidhean. Ma thèid an stiùireadh obrach fhàgail às, cleachdar an stiùireadh làithreach. Ma thèid an cànan tùsail fhàgail às, sgrùdar a h-uile cànan; ma thèid a shònrachadh, sgrùdar an cànan sin a-mhàin。

- A' toirt a-steach gun a bhil aon `_.nt` aig a' char as motha anns gach dhireach cànain, gun a bhil ainmean earrachan a' leantainn cumhaichean aithnichean is luachan cuirte ri sreangan no arrayan sreangan, is a' dearbhadh cùiseilteachd slaidean caochladair [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Sgana is sgrùdadh eisimeileachdan

Import bho `@webc.site/compile/dep_li.js`:

- Thilleas `specScan(code, file_path)` slighe choimeasgach, ainm slàn an t-moduil, an eil easport ann, agus an eil easport àbhaisteach ann. Aithnicheas e import sgeòlach, ath-easport, agus import dinimigeach le seòr no le teimplid gun chur-a-steach.
- `importScan(code, file_path = 'input.js')`：Mìnic `import` statach is `import()` dinamach litireil, agus `{ rel_li, pkg_li }` a thilleadh; dubhlachdan a thoirt air falbh gu fèin-obrachail is pròtacalan togte `node:` is `bun:` a sgaoileadh

Importa `depGraph` agus `depWalk` bho `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- Tha `root_li` a’ liostadh phrìomh fho-threòraichean cho-phàirtean ionadail agus taobh a-muigh. Is e `alias_root` am fo-threòrachadh a tha `@webc.site/ui/` a’ comharrachadh. Glèidhidh na ceanglaichean bog na slighean loidsigeach taobh a-staigh a’ phròiseict.
- Tha `scan(file)` a’ mìneachadh an aon fhaidhle aon uair a-mhàin anns gach togail, a’ glèidheadh fiosrachaidh mu iomraidhean agus às-mhalairtean, agus a’ cur às don chraoinn sintagsaich. Faodaidh `expand(spec, follow)` faidhlichean a chur ris a fhreagras air modailean brìgheil agus ainmean-altair frèam.
- Tha `dependencies(dir, demo = false, entry_li = [])` a’ sgrùdadh an fho-threòraich agus phrìomh-fhaidhlichean a bharrachd, agus a’ tilleadh mapadh bho fho-threòraichean co-phàirtean gu slighean eadar-mheadhanach. San dòigh àbhaisteach, leigeas e seachad fo-threòraichean taisbeanaidh, ach bidh faidhlichean taisbeanaidh air an toirt a-steach gu soilleir fhathast an sàs anns an sgrùdadh.
- Gach uair a ruigeas `depWalk` fo-threòrachadh ùr, cumaidh e `check(dir, chain)`. Tha na toraidhean air an rèiteachadh a rèir an t-sreath far a bheil na crochaidhean an toiseach. Tha an sgrùdadh a’ còmhdach in-mhalairtean stèidhichte, às-mhalairtean a-rithist, in-mhalairtean dinimigeach, seòlaidhean ghoireasan, agus gabhail a-steach stoidhle is teampaidean. Feumar in-mhalairtean dinimigeach nach eil ann an cruth litearail a chomharrachadh gu soilleir mar luchdachadh aig àm ruith.

### Ullsachaidhean goireasan SVG

- `@webc.site/compile/svgDataUrl.js` a' toirt a-mach gu dearbhach `svgDataUrl(source)`: dì-dhùmhlachadh spàs falamh agus òrdan ann an SVG sìmplidh, agus tilleadh seòladh `data:image/svg+xml,` a ghabhas sgrìobhadh gu dìreach do CSS. Ma tha teacsa, CDATA, no òrdan measgaichte ann, glèidh an structar tùsail。
- `@webc.site/compile/svgShare.js` a' toirt a-mach gu dearbhach `svgShare(css_map, share)`: tha `css_map` na mhapadh bho iuchraichean goireas gu teacsa CSS; gabhaidh `share(hash, definition, owner_set)` hash mìneachaidh SVG co-roinnte, mìneachadh caochladair `--w_<hash>`, agus seata iuchraichean goireas aig a bheil e. Ma chleachdar aon ghoireas a-rithist, fàg am mìneachadh anns an stoidhle-làrach aige fhèin; ma roinneas grunn ghoireasan e, thoir am mìneachadh don ghairm-aisig. Atharraichidh an gnìomh `css_map` ann an àite。

### Còdan mearachd is seasmhaichean

A' cur a-steach bho `@webc.site/compile/const.js`:

- Còdan mearachd àireamhaichte: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Cunbhalain modh: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

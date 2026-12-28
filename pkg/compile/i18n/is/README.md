# @webc.site/compile

OXC notar til að greina JS, eslint-scope til að skilgreina innslitahendingar, MagicString til að endurrita upprunakóða og mynda upprunakort.

Útfærir þrír meginverkefni samsetningar: endurskirifar `$i18n`-kall í einingum, sannvar og pakkar `.nt`-þýðingarhlutum í þéttan tungumálapakka, og skannar frumkóða fyrir slóð- og þriðja aðila pakka-háðskapi.

## Notkun

Dæmi úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Halló,'],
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

## Viðmót

### i18nFile

Innritað úr `@webc.site/compile`. Forritarinn skilgreinir `$i18n` sem er innritað af `$i18n/_.js` sem skammvæðing og styður innritastöfn. Stafir eða staðbundnar breytur með sömu heimi í innri fallum eru óhjálpandi. Makró getur aðeins verið beint kallað og tekur við einum öxlufalli. Að skilgreina makró sem aðra breytu, senda fleiri en eitt stilliefni eða nota aftengslunotkun valdir `ERR_MACRO_ARG`. Stafiheiti verða að vera til staðar í upprunalegri orðabók.

- Í `i18nFile(code, file_path, root, from_lang, options)` er `code` upprunakóði einingar, `file_path` heilsleypt slóð að einingunni, `root` rætskrun hluta og `from_lang` upprunaleg mál. `options` inniheldur `mode`, `manifest` og `demo_manifest`; `mode` getur verið `dev`, `prod` eða `comp`, og seinni tveir eru skrár sem `compileNt` framleiðir. Eftirfari án makróinnritunar skilar `undefined` og kallarinn heldur upprunalegum texta. Ef makró ber á skilar `{ code, map }`; í sjálfstæðum hlutastíli `comp` er ekki mynt upprunakort, `map` er `null`.
- Forritarinn leitar upprunalegrar orðabókar frá núverandi einingu upp á við þar til `demo/` eða rætfólkið er náð. Inngangspunktur hluta og hjálparhleðslur í undirmökkum fylgja sömu reglu.
- Í þróunarstíli `dev` er upprunaleg orðabók notuð beint til að staðfesta lykila, aftengslunotkun fer eftir lykilnavni og `i18nDev` er sjálfvirkt innritað úr `$i18n/dev.js`. Hetur endurhiti getur stillt röð færsla. `devLangCode` kembar aðeins hlut og mál sem er beðið um.
- Í framleiðslu er eftirfari aftengt eftir tölulegum vísunum upprunalegrar orðabókar. Ef `copy` hefur vísun 0 og `failed` hefur vísun 2 kembar eftirfarið `(failed, copy) => …` í `({2:failed,0:copy}) => …`.
- Í framleiðslustíli `prod` er `i18nReg` framleitt eftir `manifest` og `i18nDemo` framleitt eftir `demo_manifest` fyrir netdýrð. Í sjálfstæðum hlutastíli `comp` er `i18nComp(import.meta.url, …)` notað til að finna eigin málpakka hluta.

Frá `@webc.site/compile/intl/compile.js` innflutt hjálparföll fyrir tungumálavinnslu:

- `devLangCode(comp_dir, from_lang, lang)`: Les upprunalega orðabók hluta og færslur fyrir tiltekna mál og skilar forritakóða fyrir málpakka í þróunarstíl. Ef markmál vantar er upprunaleg mál notuð sem óhefðbundin.
- `compRead(dir, from_lang)`: Les allar tungumál hluta og skilar `{ keys, lang_li, fb_li, lang_map }`; skilar `undefined` ef engin upprunaleg orðabók er til staðar. `keys` er yfirlit frá lykila til tölulegrar vísunar, `lang_map` er yfirlit frá mál til orðabókarhluta.

### Útgáfa sjálfstæðra hluta

`webc dl` les beint eigin orðabók hvers hluta, endurnýtir `compAssets` til að framleiða málpakka og forðast endurtekið skoðun og blöndun færsla úr undirmökkum.

Innritað úr `@webc.site/compile/pub.js`: `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` er upprunakóði einingar sem á að gefa út, `comp` er nafn hluta (að skiljast á er hann taldur sameiginlegur blok), `min_css` er stillitexti sem er innfelldur í `cssLoad` kalli og `svg_hash_li` er listi yfir sameiginlegar SVG-högunir sem þarf að innrita í haus einingarinnar. Fallið skilar endurríkkuðri forritastrengju, umbreytir skammvæðum slóðum í niðurhalinu í CDN-slóðir, setur inn CSS og sameiginlegar SVG og stefnur innritað `i18nComp` kalli á `./i18n/<comp>/`.

Heildarágjörð hluta er í `default.js` í sömu möppu. `webc dl` heldur ritanlegum upprunakóða og safnar háðum, `webc pub` gefur út inngangspunkt sem `hlutanafn.default.js` og endurrifar samstundis skammvæðar innritanir til `./_.js` og annarra hluta.

### Skjal- og tegundartól

Innleitt frá `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Umbreytir slóð í staðlað POSIX slóð með frummykjan; skilar `'.'` fyrir tómum strengi.
- `realDir(path_str)`: Skilgreinir raunspekta slóð möppu eftir að tenglar eru leystir; skilar upplausðri heilsleypt slóð ef slóðin er ekki til staðar.
- `isDir(path_str)`: Greinir hvort slóð er til staðar og er mappa.
- `isPathIn(parent, child)`: Greinir hvort `child` liggi innan `parent` eða sé það sama og `parent`.
- `dirClean(dir)`: Eyðir möppu endurtekið og bugar henni upp aftur tóm.
- `fileCopy(src, dst)`: Bugar móðirmöppu markmiðs og afritar skjal.
- `sha(input, len = 12, enc = 'base64url')`: Reiknar klippaða SHA-256 undirstöðu.
- `csvSplit(li = [])`: Skrar kommu-skiptan lista og fjarlægir tvítegni og tómum gildum.
- `pkgVerRead(dir, fallback = '0.1.0')`: Les útgáfunúmer úr `package.json` í áfangamöppunni.

Innritað úr `@webc.site/compile/escape.js`: `attrEsc(val)`, `htmlEsc(val)` og `xmlEsc(val)`, notað til að forritarhvíla eiginleikagildi, HTML-texta og XML-texta. Allir þrír hvílir `&`, `<`, `>` og `"`; seirri tveir hvílir einfelda á `&#39;` og `&apos;` aðeins.

Frá `@webc.site/compile/type.js` eru innleidd tegundargreiningarföllin `isStr(val)`, `isArr(val)`, `isBuf(val)` og `isObj(val)`. Þau greina grunnar tegundir eftir smiðufalli, án þess að nota `typeof` eða skoðanir milli ríkja.

### Skoðun og AST-tól

Innritað úr `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Skilar lista yfir undirskrárheiti í skránni, raðað eftir nafni, þar sem liðir sem upphafast við punkt eru sleppt.
- `walkFiles(dir, skip_name = '')`: Endurkvæmt skilar öllum skráarleiðum í skránni; hægt er að sleppa efstu liði með tilteknu nafni.
- `compScan(ui_root)`: Skannar íhlutaskrár sem innihalda `_.js` eða `_.styl` og skilar lista yfir `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Sameinar tungumálakóða úr íhlutum og viðbótarskrám og skilar sortuðum lista án tvítekninga. Hægt er að færa inn fyrri `compScan`-útkomu í `comp_li` til að endurnýta hana.

Flytja úr `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Greinir ESM með oxc og skilar forrits-AST; við útsagnarvillu er kastað `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Fer yfir AST með oxc `Visitor`; `handlers` notar hnútatögn sem lyklann.

### compileNt

Flytja `compileNt` og `checkNt` úr `@webc.site/compile/nt.js`. Skráralisti er í fyrsta rökkaura. Sérhver köll les stillingar sjálfstæðar og hægt er að þýða samhliða.

`await compileNt(dir_li, options)` skannar `i18n/<tungumál>/_.nt` orðaskrár í tilteknum skrárum og þýðir þær í tungumálapakka með [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Hægt er að sleppa `options`. `cwd` notar núverandi vinnuskrá sem staðal, `from_lang` notar `zh`, `mode` notar `prod` og `suffix` notar `.js` sem staðal.
- `accept(dir)` ákvarðar hvort skannað eigi að gerast áður en komið er inn í mappuna. Ef `dict_map` er veitt er hægt að geyma skilgreindar orðabökur í möppum til endurnýtingar við sömu byggingu. Vefurinn nefnir auðlindir eftir lokabítum; setningin `suffix: null` sleppir hafssvöðum fyrir millieleiðir.
- Sem staðal eru sýnishorn sleppt. Notaðu `include_demo: true` til að taka sýnishorn með, eða `demo_only: true` til að þýða aðeins sýnishorn. Þegar aðeins sýnishorn eru þýdd er leyfilegt að sýnishornsorðaskrá sé
- Úttak ESM-eininga, HTML-tilhvarfun innbyggt eftir þörf. Hvert `manifest`-atriði inniheldur íhlutaauðkennu `id`, vörpun frá lyklunöfnum yfir í vísu `keys` og tungumálalista `lang_li`. Orðabókin varðveitir alla lykla upprunatungumálsins, raðaðar í röð upprunaskrárrinnar.
- `dev` úttakar lyklunöfnahlut fyrir hvern íhlut, styður innsetningu og endurröðun atriða við heita uppfærslu. `comp` úttakar fylki lesið eftir vísu fyrir sjálfstæða íhluti og línsýningar. Skráarleiðir beggja eru `<comp_key>/<lang>.js`.
- `prod` safnar aðalfylkjum eftir tungumáli og notar fyrstu 12 stafina af SHA-256 í base64url sem skráarnafn; vantarandi atriði eru sjálfkrafa fyllt með upprunatungumáls-fallgilda og skráð í `diag_li`
- Skilar `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` athugar íhluta- og sýningarorðabækur. Ef vinnuskrá er sleppt er núverandi skrá notuð. Ef upprunatungumál er sleppt eru öll tungumál athuguð; sé tiltekið er aðeins það tungumál athugað.

- Þvingar að hámark eitt `_.nt` skrá sé til í hverju tungumál-efni, að lyklarnöfnin séu skilgreiningarnöfn og gildi takmörkuð við strengi eða strengja-röð, og sannvar [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) breytistæðileg

### Skönnun og eftirlit háðra

Taktu inn úr `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` skilar fráslóð, heilu nafni áhlutaeiningar, hvort til séu framangeng og hvort til sé sjálfgefin framangeng, og greinir statískar innleiðslur, endurgreiningar og óvægar innleiðslur sem nota strengi eða mynstrastrengi án innfyllingar.
- `importScan(code, file_path = 'input.js')`: Greinir stöðugar `import`-tilvísanir og bókstaflegar `import()`-dýnamískar, skilar `{ rel_li, pkg_li }`, fjarlægir sjálfkrafa tvítekningar og sía innbyggða `node:`- og `bun:`-samskiptareglurnar

Importera `depGraph` og `depWalk` frá `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` listar rótarskráir staðbundinna og ytri íhluta. `alias_root` er skráin sem `@webc.site/ui/` vísar til. Mjúk tengi varðveita rökuleiðina innan verkefnisins.
- `scan(file)` greinir sömu skrá aðeins einu sinni við hverja byggingu, varðveitir tilvísanir og útflutningsupplýsingar og losar málfræðitré. `expand(spec, follow)` getur bætt við skrár sem samsvara sýndareiningum og skammnöfum ramma.
- `dependencies(dir, demo = false, entry_li = [])` skannar skrár og viðbótarinnganga og skilar kortun frá skráum íhluta á millileiðir. Sjálfgefið er sleppt yfir sýningarskrá, en sýningarskrár sem eru innfluttar með skýrum hætti taka samt þátt í athuguninni.
- `depWalk` kallar á `check(dir, chain)` þegar hún kemur að hverri nýrri skrá. Niðurstöðurnar eru raðaðar þannig að háðir einingar komi fyrst. Skönnunin nær yfir kyrrstæð innflutning, endurútflutning, kvika innflutning, slóðir að auðlindum, stíl og innifalnar sniðmátaskrár. Kvik innflutning sem er ekki bókstaflegt gildi verður að merkja skýrt sem hleðslu á keyrslutíma.

### SVG-auðlindatæki

- `@webc.site/compile/svgDataUrl.js` útflýtur sjálfgefið `svgDataUrl(source)`: þjappar hvítdauða og gætum í einföldum SVG-skjám og skilar `data:image/svg+xml,`-fangi sem má skrifa beint í CSS. Ef skráin inniheldur texta, CDATA eða blandaðar gætur er upprunaleg uppbygging varðveitt.
- `@webc.site/compile/svgShare.js` útflýtur sjálfgefið `svgShare(css_map, share)`: `css_map` er vörpun frá auðlindarlyklum yfir í CSS-teksta; `share(hash, definition, owner_set)` tekur við hashi sameiginlegrar SVG-skilgreiningar, skilgreiningu breytunnar `--w_<hash>` og safni auðlindarlykla sem skilgreiningin tilheyrir. Ef ein auðlind endurnýtir skilgreiningu er hún látin vera í eigin stílskrá; skilgreiningar deildar milli fleiri auðlinda er afgreidd með afturkalli; fallið endurritar `css_map` á staðnum.

### Villukóðar og fastar

Innleitt frá `@webc.site/compile/const.js`:

- Tölulegir villukóðar: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Stöðulvar fyrir ham: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

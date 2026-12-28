# @webc.site/compile

Defnyddir OXC i ddadansoddu JS, eslint-scope i adnabod cysylltiadau mewnforio, a MagicString i ailgyfansoddi cod ffynhonnell a chreu cerflunau ffynhonnell.

Yn cyflawni tair tasg gyfansoddi ganolog: ail-ysgrifio galwadau `$i18n` o fewn cydrannau, gwireddo a phacio eitemau cyfieithiad `.nt` i bâciau iaith grynodedig, a chanfod dibyniaethau modwlau perthnastig a phwysau treifind y ffynhonnell.

## Defnyddio

Mynegiant o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['cy', 'Helo,'],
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

## Rhyngwyneb

### i18nFile

Mae'n cael ei fewforio o `@webc.site/compile`. Mae'r cyfansoddyn yn adnabod `$i18n` sydd wedi'i fewforio'n gymharol o `$i18n/_.js`, gan gefnogi enwau arall ar gyfer mewnforio. Mae paramedrau neu newidion lleol â'r un enw mewn ffwythiannau mewnol yn aros yn annewidiol. Gellir galw macros yn unig yn uniongyrchol, gan dderbyn un ffwythiad saeth. Mae gosod macros at newidyn arall, pasio nifer o baramedrau neu ddefnyddio dadleoliadau amgodweddedig yn achosi `ERR_MACRO_ARG`. Rhaid i enwau paramedrau ymddangos yn y geirflun ffynhonnell.

- `i18nFile(code, file_path, root, from_lang, options)` – mae `code` yn cod ffynhonnell y modwl, `file_path` yn llwybr absoliweddol y modwl, `root` yn gyfeiriad gwreiddyn y cydran, a `from_lang` yn iaith ffynhonnell. Mae `options` yn cynnwys `mode`, `manifest` a `demo_manifest`; gall `mode` fod yn `dev`, `prod` neu `comp`, ac mae'r ddau olaf yn rhestri a gynhyrchir gan `compileNt`. Os nad oes macros wedi'u mewnforio, mae'n dychwelyd `undefined`, gan adael yr ymlaenwr â'r testun gwreiddiol. Ar ôl taro macro, mae'n dychwelyd `{ code, map }`; mae modd cydran annibynnol `comp` ddim yn creu cerflunau ffynhonnell, mae `map` yn `null`.
- Mae'r cyfansoddyn yn chwilio am y geirflun ffynhonnell i fyny o'r modwl presennol, hyd at `demo/` neu gyfeiriad gwreiddyn y prosiect. Mae prif fewnffyrdd y cydran a modwlau help mewn isgyfeiriadau yn dilyn yr un rheol.
- Mae modd datblygu `dev` yn gwirio enwau allwedd yn uniongyrchol gyda'r geirflun ffynhonnell, gan dadleoliad yn ôl enw allwedd, ac yn mewnforio `i18nDev` yn awtomatig o `$i18n/dev.js`. Gall diweddaru twymol addasu trefn y termau. Mae `devLangCode` ond yn cyfansoddi'r cydran a'r iaith a ofynnir amdanyn.
- Mae ymlatrymiadau cynhyrchu yn dadleoliad yn ôl is rhifol y geirflun ffynhonnell. Os yw is `copy` yn 0 ac is `failed` yn 2, mae'r ymlatrymiad `(failed, copy) => …` yn cael ei gyfansoddi yn `({2:failed,0:copy}) => …`.
- Mae modd cynhyrchu `prod` yn creu `i18nReg` o `manifest` a `i18nDemo` ar gyfer arddangosion ar-lein o `demo_manifest`. Mae modd cydran annibynnol `comp` yn defnyddio `i18nComp(import.meta.url, …)` i leoli bag iaith ei hun i'r cydran.

Swyddogaethau cynorthwyol ar gyfer cyfieithu iaith a fewnforir o `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: mae'n darllen geirflun ffynhonnell y cydran a thermiaid yr iaith a benodir, yn dychwelyd cod modwl bag iaith modd datblygu. Mae'n defnyddio iaith ffynhonnell fel cwympiad pan nad oes yr iaith targed.
- `compRead(dir, from_lang)`: mae'n darllen pob iaith y cydran, yn dychwelyd `{ keys, lang_li, fb_li, lang_map }`; os nad oes geirflun ffynhonnell, mae'n dychwelyd `undefined`. Mae `keys` yn fapio o enwau allwedd at is rhifol, a `lang_map` yn fapio o iaith at gwrthrych geirflun.

### Rhoi allan cydrannau annibynnol

Mae `webc dl` yn darllen geirflunau unigol pob cydran yn uniongyrchol, yn aildefnyddio `compAssets` i gynhyrchu bagiau iaith, gan osgoi sganiad adgylchynhennu a chynnau termaid isgyfeiriadau.

Mae `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` wedi'i fewforio o `@webc.site/compile/pub.js`. Mae `code` yn cod ffynhonnell y modwl i'w gyhoeddi, `comp` yn enw'r cydran – pan fo'n cael ei gyrraedd, mae'n cael ei drin fel bloc cydffarodol – `min_css` yn destun arddull wedi'i fewnosod mewn galwadau `cssLoad`, a `svg_hash_li` yn restr hashiau SVG cydffarodol sydd eu hanghen eu mewnforio yn bennod y modwl. Mae'r ffwythiad yn dychwelyd string cod ffynhonnell wedi'i ailgyfansoddi, yn ailgyfansoddi llwybrau cymharol fersiwn lawrlwytho i llwybrau CDN, yn mewnlosi CSS a SVG cydffarodol, ac yn pwylio galwadau `i18nComp` a fewforwyd at `./i18n/<comp>/`.

Mae gosodiadau diofyn byd-eang y cydran wedi'u rhoi mewn `default.js` yn yr un cyfeiriad. Mae `webc dl` yn cadw cod ffynhonnell gweithredadwy ac yn casglu ei ddatganiannau, ac mae `webc pub` yn cyhoeddi'r mewnbwn fel `enw_cydran.default.js`, yn ailgyfansoddi mewnforiadau cymharol at `./_.js` a chydrannau eraill yn unffurfol.

### Offer ffeiliau a mathau

Yn cael ei fewnfuddo o `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: yn unffurfio i llwybrau POSIX â llinellau hyrbyin; mae'n dychwelyd `'.'` ar gyfer string gwag.
- `realDir(path_str)`: yn parthu gwir lwybr cyfeiriad ar ôl datrys cysylltiadau symbolig; os nad yw'r llwybr yn bodoli, mae'n dychwelyd y llwybr absoliweddol wedi'i datrys.
- `isDir(path_str)`: yn penderfynu a yw'r llwybr yn bodoli ac a yw'n gyfeiriad.
- `isPathIn(parent, child)`: yn penderfynu a yw `child` yn gorwedd o fewn `parent` neu'r un peth â `parent`.
- `dirClean(dir)`: yn dileu cyfeiriad yn adgylchynhennu ac yn ailgru cyfeiriad gwag.
- `fileCopy(src, dst)`: yn creu cyfeiriad rhieni'r targed ac yn copïo'r ffeil.
- `sha(input, len = 12, enc = 'base64url')`: yn cyfrifo crynhoi SHA-256 wedi'i wrthod.
- `csvSplit(li = [])`: yn hanner rhestr baramedrau wedi'u gwahanu gan goma, gan dileu dublydd a gweithiau gwag.
- `pkgVerRead(dir, fallback = '0.1.0')`: yn darllen rhif fersiwn `package.json` yn y cyfeiriad targed.

Mae `attrEsc(val)`, `htmlEsc(val)` ac `xmlEsc(val)` wedi'u fewforio o `@webc.site/compile/escape.js`, ar gyfer gwrthod gwerthoedd nodwedd, testun HTML a testun XML yn y drefn honno. Mae'r tri yn gwrthod `&`, `<`, `>` a `"`; mae'r ddau olaf yn gwrthod dyluniad un-llinell yn `&#39;` ac `&apos;` yn y drefn honno.

Mewnforir y ffwythiannau gwirio math `isStr(val)`, `isArr(val)`, `isBuf(val)` a `isObj(val)` o `@webc.site/compile/type.js`. Maent yn penderfynu mathau sylfaenol yn ôl y cyd-adeiladur, heb ddefnyddio `typeof` na chwirio traws-realm.

### Offer sganio a AST

Wedi'u fewforio o `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Dychwylir rhestr o enwau is-gyfeiriaduron dan y cyfeiriadur, wedi'u trefnu yn ôl enw ac yn anwybyddu eitemau sy'n dechrau â phwynt.
- `walkFiles(dir, skip_name = '')`: Yn ailadroddol yn dychwelyd llwybrau pob ffeil dan y cyfeiriadur, gyda'r opsiwn o neilltuo eitem lefel uchaf yn ôl enw penodol.
- Mae `compScan(ui_root)` yn sganio cyfeiriaduron cydrannau sy'n cynnwys `_.js` neu `_.styl`, gan ddychwelyd rhestr `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- Mae `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)` yn cyfuno codau iaith o gydrannau a chyfeiriaduron ychwanegol, gan ddychwelyd rhestr wedi'i threfnu a dileu dyblygiadau. Gellir pasio canlyniad `compScan` presennol trwy `comp_li` i'w ailddefnyddio.

Mewnforio o `@webc.site/compile/ast.js`:

- Mae `jsParse(code, file_path = 'input.js', range = false)` yn defnyddio oxc i ddadansoddi ESM, gan ddychwelyd AST y rhaglen; pan fo gwall cystrawen, mae'n taflu `[ERR_MACRO_ARG, file_path, message]`.
- Mae `astVisit(program, handlers)` yn trosglwyddo trwy'r AST gan ddefnyddio `Visitor` oxc, gyda `handlers` yn defnyddio mathau o nodau fel allweddi.

### compileNt

Mewnforio `compileNt` a `checkNt` o `@webc.site/compile/nt.js`. Rhoddir y rhestr cyfeiriaduron yn y paramedr cyntaf. Mae pob galwad yn darllen y ffurfweddiad yn annibynnol, felly gellir cyfieithu ar y cyd.

Mae `await compileNt(dir_li, options)` yn sganio cofnodion `i18n/<iaith>/_.nt` o dan y cyfeiriaduron a bennir ac yn eu cyfieithu'n becynnau iaith trwy [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Gellir hepgor `options`. Y gwerth rhagosodedig ar gyfer `cwd` yw'r cyfeiriadur gwaith presennol, ar gyfer `from_lang` yw `zh`, ar gyfer `mode` yw `prod`, ac ar gyfer `suffix` yw `.js`.
- Mae `accept(dir)` yn penderfynu a sganir neu beidio cyn mynd i mewn i'r cyfeiriadur. Os cyflwynir `dict_map`, gellir cadw'r geiriaduron a ddehonglwyd yn ôl cyfeiriadur er mwyn eu hailddefnyddio wrth yr un adeiladwaith. Mae'r safle yn enwi adnoddau yn ôl y byciau terfynol; gosod `suffix: null` yn neidio cyfrifo hash enwau ffeiliau canolradd.
- Yn ôl y rhag-osodiad, caiff y demos eu hepgor. Defnyddiwch `include_demo: true` i gynnwys y demos, neu `demo_only: true` i gyfieithu'r demos yn unig. Wrth gyfieithu'r demos yn unig, caniateir bod heb eiriadur demo, a dychwelir rhestr wag a rhestr adnoddau wag. Mewn moddau eraill, pan na ellir dod o hyd i'r geiriadur ffynhonnell, codir gwall.
- Allbynnu modiwl ESM, gyda dihangfa HTML wedi'i chynnwys yn ôl yr angen. Mae pob cofnod `manifest` yn cynnwys rhif y gydran `id`, map o enwau allweddi i ddewisynnau `keys`, a rhestr ieithoedd `lang_li`. Mae'r geiriadur yn cadw pob allwedd o'r iaith ffynhonnell, wedi'u trefnu yn ôl trefn y ffeil ffynhonnell.
- Mae `dev` yn allbynnu gwrthrych o enwau allweddi fesul cydran, gan gefnogi mewnosod ac aildrefnu cofnodion wrth ddiweddaru'n boeth. Mae `comp` yn allbynnu, ar gyfer cydrannau annibynnol a demos ar-lein, arae a ddarllenir yn ôl dewisyn. Llwybr y ffeil yn y ddau achos yw `<comp_key>/<lang>.js`.
- Mae `prod` yn crynhoi araeau'r prif gydrannau fesul iaith ac yn defnyddio'r 12 nod cyntaf o SHA-256 mewn base64url fel enw ffeil; mae cofnodion ar goll yn cael eu llenwi'n awtomatig trwy ddisgyn yn ôl i'r iaith ffynhonnell ac yn cael eu cofnodi yn `diag_li`
- Yn dychwelyd `{ manifest, asset_li, diag_li }`

### checkNt

Mae `await checkNt(dir_li, cwd, from_lang)` yn gwirio geiriaduron cydrannau a demos. Pan hepgorir y cyfeiriadur gwaith, defnyddir y cyfeiriadur presennol. Pan hepgorir yr iaith ffynhonnell, gwiriwn bob iaith; pan bennir un, gwiriwn yr iaith honno'n unig.

- Yn gorfodi bod ffeil `_.nt` unigol yn unig o fewn pob cyfeiriad iaith, bod enwau allweddol yn cyfateb i safon adnabyddur a bod gwerthoedd yn rhestri neu arae rhestri yn unig, ac yn gwirio dilysdeb slotiau newidynnyn [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Sganio a gwirio dibyniaethau

Mewnsoddi o `@webc.site/compile/dep_li.js`:

- Mae `specScan(code, file_path)` yn dychwelyd y llwybr cymharol, enw'r modiwl llawn, a oes allforiadau a oes allforiad rhagosodedig, gan adnabod mewnforiadau statig, ailallforiadau a mewnforiadau dynamig sy'n defnyddio llythrennau neu dempledi heb ddiweddariad.
- `importScan(code, file_path = 'input.js')`：dadansoddi `import` sefydlog a `import()` dynamig mewn llythreni, gan ddychwelyd `{ rel_li, pkg_li }`; tynnir ailadroddiadau'n awtomatig a hidlo'r protocolau mewnol `node:` a `bun:`

Mewnfewnforir `depGraph` a `depWalk` o `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- Mae `root_li` yn rhestru cyfeiriaduron gwreiddiol cydrannau lleol ac allanol. Mae `alias_root` yn y cyfeiriadur y mae `@webc.site/ui/` yn pwyntio ato. Mae dolenni meddal yn cadw llwybrau rhesymegol y prosiect.
- Mae `scan(file)` yn dadansoddi'r un ffeil unwaith yn unig ym mhob adeiladu, gan gadw gwybodaeth cyfeirio ac allforio, a rhyddhau'r coeden gramer. Gall `expand(spec, follow)` ychwanegu ffeiliau sy'n cyfateb i fodiwlau rhithwir ac enwau cyfatebol fframwaith.
- Mae `dependencies(dir, demo = false, entry_li = [])` yn sganio cyfeiriaduron a mynedfeydd ychwanegol, gan ddychwelyd mapio o gyfeiriaduron cydrannau i lwybrau canolradd. Yn ddiofyn, neillteir cyfeiriaduron arddangos, ond mae ffeiliau arddangos a eu mewnfewnforir yn benodol yn dal i gymryd rhan yn y gwireddiad.
- Wrth i `depWalk` gyrraedd pob cyfeiriadur newydd, mae'n galw `check(dir, chain)`. Trefnir canlyniadau gyda dibyniaethau yn gyntaf. Mae'r sgan yn cwmpasu mewnforiadau statig, ailallforiadau, mewnforiadau dinamig, cyfeiriadau adnoddau, arddulliau, a chynnwys templedau. Rhaid marcio mewnforiadau dinamig nad ydynt yn llyteralau'n benodol fel llwythi amser rhedeg.

### Offer adnoddau SVG

- Mae `@webc.site/compile/svgDataUrl.js` yn allforio'n ragosodedig `svgDataUrl(source)`: mae'n cywasgu bylchau a dyfynodau SVG syml, gan ddychwelyd cyfeiriad `data:image/svg+xml,` y gellir ei ysgrifennu'n uniongyrchol i CSS. Pan fo testun, CDATA, neu gymysgedd o ddyfynodau ynddo, cedwir y strwythur gwreiddiol.
- Mae `@webc.site/compile/svgShare.js` yn allforio'n ragosodedig `svgShare(css_map, share)`: mae `css_map` yn fap o allweddi adnoddau i destun CSS, ac mae `share(hash, definition, owner_set)` yn derbyn hash diffiniad SVG a rennir, diffiniad y newidyn `--w_<hash>`, a'r set o allweddi adnoddau perthynol. Pan ddefnyddir un adnodd droeon, arhosir ef yn ei daflen arddull ei hun; pan fo diffiniad yn cael ei rannu gan sawl adnodd, trosglwyddir ef i'r alwad yn ôl i'w drin, ac mae'r ffwythiant yn ailysgrifennu `css_map` yn ei le.

### Codau gwall a chynfyddion

Yn cael eu mewnfuddio o `@webc.site/compile/const.js`:

- Codau gwall rhifol: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Cysonion modd: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

# @webc.site/compile

Erabili OXC JSa aztertzeko, eslint-scope inportatutako loturak identifikatzeko eta MagicString iturri-kodea berridazteko eta iturri-mapiak sortzeko.

Konpilazio-zeregin nagusi hiru egiten ditu: osagaietako `$i18n` deak berridaztea, `.nt` itzulpen-sarrera baliozkotu eta pakete linguistiko trinko gisa paketatzea, eta iturri-kodeko erlatibo zein hirugarrenen mende-dagoen paketeen mendekotasunak eskaneatzea.

## Erabilera

Adibidea [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) fitxategitik dator:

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
  ['zh', 'Kaixo,'],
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

## Interfazea

### i18nFile

`@webc.site/compile`-tik inportatzen da. Konpilatzaileak `$i18n/_.js`-tik bide erlatibo bidez inportatutako `$i18n` detektatzen du, inportazio-aliasak onartzen ditu. Barruko funtzioetan izen bereko parametro edo aldagai lokalak beren izenarekin mantentzen dira. Makroak zuzenean deitu ahal dira soilik, gezi-funtzio bat jasoz. Makroak beste aldagai batzuei esleitzea, anitz argumentu pasatzea edo desegituraturiko formaletasunak erabiltzeak `ERR_MACRO_ARG` eragingo du. Parametro-izenek iturburu-hiztegian agertu behar dute.

- `i18nFile(code, file_path, root, from_lang, options)`-ean `code` moduluen iturburu-kodea da, `file_path` moduluen bide absolutua, `root` osagaiaren oinarrizko direktorioa, `from_lang` iturburu-hizkuntza. `options`-ek `mode`, `manifest` eta `demo_manifest` barrotzen ditu; `mode` `dev`, `prod` edo `comp` izan daiteke, azken biak `compileNt`-k sortutako manifestuak. Makrorik inportatu gabe `undefined` itzultzen du, deitzaileak testu jatorria mantenduz. Makro bat egotekoan `{ code, map }` itzultzen du; osagai independentearen modu `comp`-ean ez da iturburu-mapa sortzen, `map` `null` da.
- Konpilatzaileak modulun korruntetik gora begiratzen du iturburu-hiztegia, `demo/` edo proiektuaren erroarte arte. Osagaien sarrera-puntuak eta azpiegitxeetako laguntza-moduluak erregel bera jarraitzen dute.
- Garapen-modua `dev`-k iturburu-hiztegia zuzenean erabiltzen du giltza-izenak balioztatzeko, giltza-izenen arabera desegitatzen du eta automatikoki `$i18n/dev.js`-tik `i18nDev` inportatzen du. Eguneratze beroak sarrera-ordena doitu dezake. `devLangCode`-k eskatutako osagaia eta hizkuntza soilik konpilatzen ditu.
- Ekoizpeneko atzera-deiak iturburu-hiztegiaren azpiderren zenbatsuen arabera desegitatzen du. `copy`-ren azpiderrena 0 bada eta `failed`-ena 2 bada, `(failed, copy) => …` atzera-deia `({2:failed,0:copy}) => …` bihurtzen da konpilazioan.
- Ekoizpen-modua `prod`-k `manifest`-aren oinarrian `i18nReg` sortzen du, eta `demo_manifest`-aren oinarrian online-erakustaldietarako `i18nDemo`. Osagai independentearen modua `comp`-k `i18nComp(import.meta.url, …)` erabiltzen du osagaiaren hizkuntza-paketea kokatzeko.

`@webc.site/compile/intl/compile.js` fitxategitik inportatutako hizkuntza-konpilaziorako laguntza-funtzioa:

- `devLangCode(comp_dir, from_lang, lang)`: osagaien iturburu-hiztegia eta zehaztutako hizkuntzako sarrerak irakurtzen ditu, garapen-moduko hizkuntza-pakete moduluko kodea itzultzen du. Helburu-hizkuntza faltatzen bada, iturburu-hizkuntzara jotzen da.
- `compRead(dir, from_lang)`: osagaien hizkuntza guztiak irakurtzen ditu, `{ keys, lang_li, fb_li, lang_map }` itzultzen du; iturburu-hiztegirik ez dagoenean `undefined` itzultzen du. `keys` giltza-izenak azpiderren zenbatsuetara mugatzen duen mapea da, eta `lang_map` hizkuntzak hiztegi-objektuetara mugatzen duena.

### Osagai independenteen argitaratzea

`webc dl`-k osagai baten hiztegia zuzenean irakurtzen du, `compAssets` berrerabiltzen du hizkuntza-paketak sortzeko, errekibo-eskaneatzea eta azpiegitxeetako sarrerak nahastea saihesten du.

`@webc.site/compile/pub.js`-tik inportatzen da `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` argitaratzeko moduluen iturburu-kodea da, `comp` osagaiaren izena da (ez badago, partekatutako bloke gisa tratatzen da), `min_css` `cssLoad` deialdietan barneratutako estilo-testua da, eta `svg_hash_li` moduluen goialdean inportatu beharreko partekatutako SVG hash zerrenda da. Funtzioak aldatutako iturburu-kodea itzultzen du: deskargako bide erlatiboak CDN bideetara erabat aldatzen ditu, CSS eta partekatutako SVG injeikatzen ditu, eta inportatutako `i18nComp` deialdia `./i18n/<comp>/`-era zuzten du.

Osagaien konfigurazio global lehenetsia direktorio berean `default.js`-n dago. `webc dl`-k editatu ahal izateko iturburu-kodea mantentzen du eta bere menpekotasunak bilduz, `webc pub`-k sarrera `osagai_izena.default.js` gisa argitaratzen du, `./_.js` eta beste osagaiei dagozkien inportazio erlatiboak sinkronikoki berridaziz.

### Fitxategi eta mota tresnak

`@webc.site/compile/fs.js`-tik inportatzen da:

- `posNorm(path_str)`: POSIX aurrerakoiz-izkinako bideei bideratzen du, kate hutsa `'.'` itzultzen du.
- `realDir(path_str)`: esteka sinbolikoak ebaztutakoan bide absolutu erreala normalizatzen du; bidea ez badago, ebaztutako bide absolutua itzultzen du.
- `isDir(path_str)`: bidea existitzen den eta direktorioa den egiaztatzen du.
- `isPathIn(parent, child)`: `child` `parent`-en barruan dagoen edo `parent`-rekin berdina den egiaztatzen du.
- `dirClean(dir)`: direktorioa errekiboki ezabatzen du eta huts-legean berriro sortzen du.
- `fileCopy(src, dst)`: helburuaren guraso-direktorioa sortzen du eta fitxategia kopiatzen du.
- `sha(input, len = 12, enc = 'base64url')`: SHA-256 laburpen moztua kalkulatzen du.
- `csvSplit(li = [])`: komatxoen bidez bereizitako parametro-zerrenda zatitzen du, bikoiztasunak eta balio hutsak kentzen ditu.
- `pkgVerRead(dir, fallback = '0.1.0')`: helburu-direktorioan `package.json`-eko bertsio-zenbakia irakurtzen du.

`@webc.site/compile/escape.js`-tik inportatzen dira `attrEsc(val)`, `htmlEsc(val)` eta `xmlEsc(val)`, hurrenez hurren atributu-balioen, HTML testuaren eta XML testuaren ihesapenerako. Hiruek `&`, `<`, `>` eta `"` ihesaperatzen dituzte; azken biak, hurrenez hurren, aho bakarra `&#39;` eta `&apos;` bihurtzen dituzte.

`@webc.site/compile/type.js` fitxategitik inportatzen dira mota-ezagutzeko funtzioak: `isStr(val)`, `isArr(val)`, `isBuf(val)` eta `isObj(val)`. Konstruktorearen bidez egiaztatzen dute oinarrizko motak, eta ez dute `typeof` erabiltzen, ezta realm arteko egiaztapenik ere.

### Eskaneatzeko eta AST tresnak

`@webc.site/compile/scan.js`-tik inportatzen dira:

- `dirSubList(dir)`: Direktorioan dauden azpi-direktorioen izen-zerrenda itzultzen du, izenez ordenatuta eta puntuarekin hasten direnak baztertuta.
- `walkFiles(dir, skip_name = '')`: Direktorioan dauden fitxategi guztien bideak modu errekursiboan itzultzen ditu; goi-mailako elementu jakin bat saltzeko izena zehaztu daiteke.
- `compScan(ui_root)`: `_.js` edo `_.styl` dituen osagai-direktorioak eskaneatzen ditu eta `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` zerrenda itzultzen du.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Osagaien eta direktorio gehigarrien hizkuntza-kodeak konbinatzen ditu, eta ordenatutako eta bikoiztugabeko zerrenda itzultzen du. `comp_li`-ri lehendik dagoen `compScan` emaitza pasa dakioke berrerabiltzeko.

`@webc.site/compile/ast.js` fitxategitik inportatzen dira:

- `jsParse(code, file_path = 'input.js', range = false)`: oxc erabiliz ESM analizatzen du eta programa AST-a itzultzen du; sintaxi-akatsik badago, `[ERR_MACRO_ARG, file_path, message]` jaurtitzen du.
- `astVisit(program, handlers)`: oxc `Visitor`-arekin AST-a zeharkatzen du; `handlers`-en gakoak nodo-motak dira.

### compileNt

`compileNt` eta `checkNt` `@webc.site/compile/nt.js` fitxategitik inportatzen dira. Direktorio-zerrenda lehen argumentuan jartzen da. Deialdi bakoitzak konfigurazioa modu independentean irakurtzen du, beraz paraleloan konpilatu daiteke.

`await compileNt(dir_li, options)` zehaztutako direktorioetan dauden `i18n/<hizkuntza>/_.nt` sarrerak eskaneatzen ditu eta [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) eta [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) bidez hizkuntza-paketeetan konpilatzen ditu:

- `options` ez da beharrezkoa. `cwd` lehenetsiz uneko lan-direktorioa da, `from_lang` lehenetsiz `zh`, `mode` lehenetsiz `prod`, `suffix` lehenetsiz `.js`.
- `accept(dir)` funtzioak direktorian sartu aurretik eskaneatzea erabakitzen du. `dict_map`-a pasatzen denean, deskribatutako hiztegiak direktorioaren arabera gordetzen dira, eraikuntza berean berriro erabiltzeko. Guneak azken byteen arabera izendatzen ditu baliabideak; `suffix: null` ezarriz gero, bitarteko fitxategi-izenen hash-kalkulua saltatzen da.
- Lehenetsita, demoak saltzen dira. `include_demo: true` erabiliz demoak sartzen dira, edo `demo_only: true` erabiliz demoak soilik konpilatzen dira. Demoak soilik konpilatzerakoan, demo-hiztegirik ez egotea onartzen da; manifestu hutsa eta baliabide-zerrenda hutsa itzultzen dira. Beste modu batzuetan, iturburu-hiztegirik aurkitzen ez bada, errorea ematen da.
- ESM modulua sortu, behar denean HTML-ihesketa barnekoa. `manifest` sarrera bakoitzak osagaiaren `id` zenbakia, gako-izenetatik indizera bitarteko mapatzea (`keys`) eta hizkuntza-zerrenda (`lang_li`) jasotzen ditu. Hiztegiak jatorrizko hizkuntzako gako guztiak gordetzen ditu, iturri-fitxategiaren ordenan.
- `dev`-ek osagai bakoitzeko gako-izenen objektua sortzen du, eta eguneraketa beroan sarrerak txertatzea eta berrantolatzea onartzen du. `comp`-ek, berriz, osagai autonomoetarako eta lineako demostraziorako indizearen arabera irakurtzen den arraya sortzen du. Bien fitxategi-bideak `<comp_key>/<lang>.js` dira.
- `prod`-ek hizkuntzaren arabera osagai nagusien arraya biltzen du, eta SHA-256ren lehen 12 karaktereen base64url bertsioa erabiltzen du fitxategi-izen gisa; falta diren sarrerak automatikoki jatorrizko hizkuntzarekin betetzen dira eta `diag_li`-n erregistratzen dira
- `{ manifest, asset_li, diag_li }` itzultzen du

### checkNt

`await checkNt(dir_li, cwd, from_lang)`-ek osagaien eta demostrazioen hiztegiak egiaztatzen ditu. Lan-direktorioa zehazten ez bada, uneko direktorioa erabiltzen da. Jatorrizko hizkuntza zehazten ez bada, hizkuntza guztiak egiaztatzen dira; zehazten bada, hizkuntza hori bakarrik egiaztatzen da.

- Hizkuntza bakoitzeko direktorioan `_.nt` fitxatura bakarra egotea derrikatzen du, gako-izenek identifikatzaile-norma betetzen dutela eta balioak kate edo kate-arraya besterik ez direla egiaztatuz, eta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) aldagailu-hutsen legalitatea egiaztatzen du

### Mendekotasunak eskaneatu eta egiaztatzea

Inportatu `@webc.site/compile/dep_li.js`-tik:

- `specScan(code, file_path)` funtzioak bide erlatiboa, moduluen izen osoa, esportaziorik dagoen ala ez eta esportazio estandarrarik dagoen ala ez itzultzen ditu; inportazio estatikoak, berriesportazioak eta kateak edo txertarik gabeko template-ak erabiltzen dituzten inportazio dinamikoak identifikatzen ditu.
- `importScan(code, file_path = 'input.js')`：`import` estatikoak eta `import()` dinamiko literalak analizatzen ditu, `{ rel_li, pkg_li }` itzultzen du, eta automatikoki bikoiztuak kentzen ditu eta `node:` nahiz `bun:` protokolo integratuak iragazten ditu

`@webc.site/compile/source.js` fitxategitik `depGraph` eta `depWalk` inportatu.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li`-k tokiko eta kanpoko osagaien erro-direktorioak zerrendatzen ditu. `alias_root` `@webc.site/ui/`-k seinalatzen duen direktorioa da. Esteka sinbolikoek proiektuko bide logikoa mantentzen dute.
- `scan(file)`-k eraikuntza bakoitzean fitxategi bera behin bakarrik aztertzen du, erreferentziak eta esportazio-informazioa gordetzen ditu, eta zuhaitz sintaktikoa askatzen du. `expand(spec, follow)`-k modulu birtualekin eta markoetako aliasen baliokide diren fitxategiak osatu ditzake.
- `dependencies(dir, demo = false, entry_li = [])`-k direktorioa eta sarrera gehigarriak eskaneatzen ditu, eta osagaien direktorioetatik bide bitarainoko mapaketa itzultzen du. Lehenetsiz, demo-direktorioak baztertzen dira; hala ere, modu argian inportatutako demo-fitxategiek azterketan parte hartzen dute.
- `depWalk`-k, direktorio berri batera iritsi behin eta berriz, `check(dir, chain)` deitzen du. Emaitzak mendekotasunak lehenago agertzen diren ordenan antolatzen dira. Eskaneaketak inportazio estatikoak, berreresportazioak, inportazio dinamikoak, baliabideen helbideak, estiloak eta txertatutako ereduak hartzen ditu barne. Literalak ez diren inportazio dinamikoek argi adierazi behar dute denboran kargatuko direla.

### SVG baliabideen tresnak

- `@webc.site/compile/svgDataUrl.js`-ek `svgDataUrl(source)` esportatzen du lehenespenez: SVG sinpleen zuriuneak eta komatxoak konprimitzen ditu, eta CSSn zuzenean idatz daitekeen `data:image/svg+xml,` helbidea itzultzen du. Testua, CDATA edo komatxo mistoak baditu, jatorrizko egitura mantentzen du.
- `@webc.site/compile/svgShare.js`-ek `svgShare(css_map, share)` esportatzen du lehenespenez: `css_map` baliabide-gakoetatik CSS testurako mapatzea da; `share(hash, definition, owner_set)`-ek partekatutako SVG definizioaren hash-a, `--w_<hash>` aldagaiaren definizioa eta jabetzako baliabide-gakoen multzoa jasotzen ditu. Baliabide bakar batek errepikatuta erabiltzen badu, bere estilo-orrian bertan geratzen da; hainbat baliabidek partekatutako definizioa callback-ari ematen zaio; funtzioak `css_map` tokian bertan berridazten du.

### Akats-kodeak eta konstanteak

`@webc.site/compile/const.js`-tik inportatzen da:

- Zenbetsuak: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Eredu-konstanteak: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

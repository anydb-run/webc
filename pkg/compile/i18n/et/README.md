# @webc.site/compile

OXC-i kasutatakse JS-i parsimiseks, eslint-scope'i imporditud sidemete tuvastamiseks ja MagicString'i lähtekoodi muutmiseks ning allikakaartide genereerimiseks.

Teostab kolm põhilist koostamistehtust: komponentide sisesete `$i18n` heliste ümberkirjutamine, `.nt` tõlketermide kontrollimine ja pakendamine kompaktseks keelepakkiks, lähtekoodi suhteliste ja kolmande osapoole pakkude sõltuvuste skaneerimine.

## Kasutus

Näide pärineb [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Tere,'],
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

## Liides

### i18nFile

Imporditakse moodulist `@webc.site/compile`. Kompileerija tuvastab `$i18n` suhtelise impordi failist `$i18n/_.js` ja toetab impordialiaase. Siseses funktsioonis sama nimega parameetrid või lokaalsed muutujad jäävad muutumatuks. Makro võib ainult otse kutsuda ja see võtab vastu ühe noolefunktsiooni. Makro määramine teisele muutujale, mitme tegeliku argumendi edastamine või destruktureerimise kasutamine käivitab vea `ERR_MACRO_ARG`. Parameetri nimi peab esinema lähtesõnastikus.

- `i18nFile(code, file_path, root, from_lang, options)` funktsiooni `code` on mooduli lähtekood, `file_path` on mooduli absoluutne asukoht, `root` on komponendi juurkataloog ja `from_lang` on lähtekeel. `options` sisaldab `mode`, `manifest` ja `demo_manifest`; `mode` võib olla `dev`, `prod` või `comp`, viimased kaks on `compileNt` genereeritud manifestid. Kui makrosid ei impordita, tagastatakse `undefined` ja kutseja säilitab algteksti. Makro leidumisel tagastatakse `{ code, map }`. Iseseisva komponendi režiimis `comp` ei genereerita lähtekaardist ja `map` on `null`.
- Kompileerija otsib lähtesõnastikku praegusest moodulist ülespoole, kuni `demo/`-ni või projekti juurkataloogini. Komponendi sisenemispunkt ja alamkataloogides asuvad abimoodulid järgivad sama reeglit.
- Arendusrežiimis `dev` kontrollitakse võimenaime otse lähtesõnastiku järgi, dekonstrueeritakse võimenaime järgi ja imporditakse automaatselt `$i18n/dev.js`-st `i18nDev`. Kuuma uuendusega saab muuta sõnede järjekorda. `devLangCode` kompileerib ainult päritud komponendi ja keele.
- Tootmiskäsitluses dekonstrueeritakse lähtesõnastiku numbriliste indeksite järgi. Kui `copy` indeks on 0 ja `failed` indeks on 2, kompileeritakse käsitlus `(failed, copy) => …` kujule `({2:failed,0:copy}) => …`.
- Tootmisrežiimis `prod` genereeritakse `manifest`-i põhjal `i18nReg` ja `demo_manifest`-i põhjal veebideskopile `i18nDemo`. Iseseisva komponendi režiimis `comp` kasutatakse komponendi enda keelepaketi asukoha määramiseks `i18nComp(import.meta.url, …)`.

`@webc.site/compile/intl/compile.js` failist imporditud keelte kompileerimise abifunktsioonid:

- `devLangCode(comp_dir, from_lang, lang)`: loeb komponendi lähtesõnastiku ja määratud keele sõnad ning tagastab arendusrežiimi keelepaketi moodulikoodi. Sihtkeele puudumisel kasutatakse lähtekeele taganemist.
- `compRead(dir, from_lang)`: loeb komponendi kõik keeled ja tagastab `{ keys, lang_li, fb_li, lang_map }`; lähtesõnastiku puudumisel tagastatakse `undefined`. `keys` on sõnenaime numbrilise indeksi seose sõnastik, `lang_map` on keele sõnastikuobjekti seose sõnastik.

### Iseseisvate komponentide avaldamine

`webc dl` loeb otse iga komponendi enda sõnastikku ja korduskasutab `compAssets` keelepaketi loomiseks, vältides rekursiivset skaneerimist ja alamkataloogide sõnade segunemist.

Impordi failist `@webc.site/compile/pub.js` funktsioon `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` on avaldamiseks mõeldud mooduli lähtekood, `comp` on komponendi nimi; kui see on vahelejäänud, käsitletakse seda jagatud blokkina. `min_css` on stiilitekst, mis sisestatakse `cssLoad`-kutsesse, ja `svg_hash_li` on jagatud SVG-de hashide loend, mis tuleb mooduli päisesse impordida. Funktsioon tagastab ümberkirjutatud lähtekoodi stringi: allalaaditava versiooni suhtelised teed muudetakse CDN-tee-deks, lisatakse CSS ja jagatud SVG-d ning imporditud `i18nComp`-kutsed suunatakse asukohta `./i18n/<comp>/`.

Komponendi ülemaailmne vaikeseadistus asub samas kataloogis failis `default.js`. `webc dl` säilitab redigeeritava lähtekoodi ja kogub selle sõltuvused, `webc pub` avaldab sisemooduli nimega `komponendinimi.default.js` ning kirjutab samal ajal ümber suhtelised impordid failidele `./_.js` ja teistele komponentidele.

### Faili- ja tüübitööriistad

Importitakse `@webc.site/compile/fs.js` failist:

- `posNorm(path_str)`: teisendab tee ühtselt POSIX-i standardi järgi kaldkriipsudega teeks; tühja stringi korral tagastab `'.'`.
- `realDir(path_str)`: normaliseerib sümbolilised lingid ja tagastab tegeliku kataloogitee; kui teed ei eksisteeri, tagastab lahendatud absoluutse teed.
- `isDir(path_str)`: kontrollib, kas tee eksisteerib ja on kataloog.
- `isPathIn(parent, child)`: kontrollib, kas `child` asub `parent`-i sees või on sellega identne.
- `dirClean(dir)`: kustutab kataloogi rekursiivselt ja loob seejärel uue tühja kataloogi.
- `fileCopy(src, dst)`: loob sihtfaili vanemkataloogi ja kopeerib faili.
- `sha(input, len = 12, enc = 'base64url')`: arvutab kärbitud SHA-256-digesti.
- `csvSplit(li = [])`: jagab komaga eraldatud parameetrite loendi, eemaldades duplikaadid ja tühjad elemendid.
- `pkgVerRead(dir, fallback = '0.1.0')`: loeb sihtkataloogi failist `package.json` versiooninumbri.

Importi failist `@webc.site/compile/escape.js` funktsioonid `attrEsc(val)`, `htmlEsc(val)` ja `xmlEsc(val)`, mida kasutatakse vastavalt atribuudiväärtuste, HTML-teksti ja XML-teksti escape'amiseks. Kõik kolm escape'ivad märke `&`, `<`, `>` ja `"`; kaks viimast escape'ivad lisaks ühekordsed jutumärgid vastavalt `&#39;` ja `&apos;`.

Impordi failist `@webc.site/compile/type.js` tüübikontrolli funktsioonid `isStr(val)`, `isArr(val)`, `isBuf(val)` ja `isObj(val)`. Need määravad põhitüübid konstruktori järgi, kasutamata `typeof`-i ega realmidevahelist kontrolli.

### Skaneerimise ja AST tööriistad

Importi failist `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: tagastab kaustas olevate alamkaustade nimede loendi, mis on sorteeritud nimede järgi ja millest on välja jäetud punktiga algavad elemendid.
- `walkFiles(dir, skip_name = '')`: tagastab rekursiivselt kaustas olevate failide teed ning võimaldab vahele jätta kindla nimega ülemise taseme elemendi.
- `compScan(ui_root)`: skaneerib komponentide kaustu, mis sisaldavad faili `_.js` või `_.styl`, ning tagastab loendi vormingus `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: ühendab komponentide ja lisakaustade keelekoodid ning tagastab sorteeritud ja duplikaatideta loendi. `comp_li` puhul saab üle anda olemasoleva `compScan` tulemuse taaskasutamiseks.

Impordi failist `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: kasutab oxc-iga ESM-i parsimiseks ning tagastab programmi AST. Süntaksiviga korral viskab välja `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: läbib AST-i oxc `Visitor`i abil, kus `handlers` on sõlmetüübi järgi võtmestatud.

### compileNt

Impordi failist `@webc.site/compile/nt.js` funktsioonid `compileNt` ja `checkNt`. Kaustade loend antakse esimese parameetrina. Iga kõne lugemist konfiguratsiooni eraldi, mistõttu on võimalik kompileerida paralleelselt.

`await compileNt(dir_li, options)` skaneerib määratud kaustas olevad `i18n/<keel>/_.nt` sõnastikuüksused ning kompileerib need pakettide [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ja [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) abil keelepakettideks:

- `options`i võib välja jätta. `cwd` vaikimisi võrdleb käesoleva töökaustaga, `from_lang` vaikimisi `zh`, `mode` vaikimisi `prod`, `suffix` vaikimisi `.js`.
- `accept(dir)` otsustab enne kataloogi sisenemist, kas seda skaneerida. `dict_map` edastamisel saab juba parsitud sõnastikke kataloogi kaupa alles hoida, et neid samas koostises uuesti kasutada. Sait nimetab ressursid lõplike baitide järgi; `suffix: null` seadistamine jätab vahepealsete failinimede räsiarvutuse vahele.
- Vaikimisi jäetakse demo välja. Demost lisamiseks kasutage `include_demo: true` või kompileerige ainult demot `demo_only: true` abil. Ainult demot kompileerimisel on demoleks sõnastikku olemata lubatud; tagastatakse tühi nimekiri ja tühi ressursside loend. Teistes režiimides tekib viga, kui lähtesõnastikku ei leita.
- Väljund on ESM-moodul, mis vajadusel sisaldab sisse ehitatud HTML-i kodeerimist. Iga `manifest`-kirje sisaldab komponendi numbrit `id`, võtmenimede kaardistust allindexteks `keys` ja keelte loendit `lang_li`. Sõnastik säilitab kõik lähtekeele võtmed, järjestatuna lähtefaili järjekorras.
- `dev` väljundab komponentide kaupa võtmenimede objekte ja toetab kuumuuendusel sõnastikukirjete lisamist ning uuesti paigutamist. `comp` väljundab iseseisvate komponentide ja veebidemo jaoks allindexte kaupa loetavaid massiive. Mõlema failitee on `<comp_key>/<lang>.js`.
- `prod` koondab keel kaupa peamiste komponentide massiive ja kasutab failinimena SHA-256-i esimese 12 base64url-märgi. Puuduvad sõnastikukirjed täidetakse automaatselt lähtekeele väärtustega ja kantakse kirja `diag_li`-sse
- Tagastab `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrollib komponentide ja demo sõnastikke. Kui töökaust on välja jäetud, kasutatakse käesolevat kausta. Kui lähtekeel on välja jäetud, kontrollitakse kõiki keeli; keele määramisel kontrollitakse ainult seda keelt.

- Jõuab iga keelekavus olema maksimaalselt üks `_.nt` fail, koodinimede peavad vastama identifikaatorite normidele ja väärtused peavad olema stringid või stringimassiivid, ning valideerib [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) muutujapaigade kehtivust

### Sõltuvuste skaneerimine ja kontroll

Importi `@webc.site/compile/dep_li.js`-st:

- `specScan(code, file_path)` tagastab suhtelise tee, mooduli täieliku nime, ekspordi olemasolu ja vaikeekspordi olemasolu ning tuvastab staatilised impordid, uuestiekspordid ning stringide või interpoleerimiseta mallidega tehtud dünaamilised impordid.
- `importScan(code, file_path = 'input.js')`: analüüsib staatilisi `import`-e ja kirjandilisi dünaamilisi `import()`-e ning tagastab `{ rel_li, pkg_li }`; eemaldab automaatselt duplikaadid ja filtreerib välja sisseehitatud `node:` ning `bun:` protokolld

Importi `depGraph` ja `depWalk` failist `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` loetleb kohalike ja väliste komponentide juurkataloogid. `alias_root` on kataloog, kuhu `@webc.site/ui/` viitab. Sümbolilised lingid säilitavad projekti sisemise loogilise tee.
- `scan(file)` analüüsib sama faili iga koostamise käigus ainult üks kord, säilitades viite- ja eksporditeabe ning vabastades süntaksipuu. `expand(spec, follow)` võib täiendada virtuaalseid mooduleid ja raamistiku aliasidele vastavaid faile.
- `dependencies(dir, demo = false, entry_li = [])` skaneerib kataloogi ja täiendavaid sisendfaile ning tagastab komponentide kataloogide ja vahepealsete teede vastavuse. Vaikimisi jäetakse demokataloogid vahele, kuid selgesõnaliselt imporditud demofailid osalevad kontrollis.
- Iga uue kataloogi puhul kutsub `depWalk` funktsiooni `check(dir, chain)`. Tulemused on järjestatud sõltuvuste eelnevuse järgi. Skaneerimine hõlmab staatilisi imporde, edasiimporde, dünaamilisi imporde, ressursiaadresse, stiile ja mallide kaasamisi. Mittekirjalikud dünaamilised impordid tuleb selgesõnaliselt märgistada käitusajal laaditavateks.

### SVG ressursside tööriistad

- `@webc.site/compile/svgDataUrl.js` eksportib vaikimisi `svgDataUrl(source)`-i: tihendab lihtsa SVG-i tühikuid ja jutumärke ning tagastab CSS-isse otse kirjutatava `data:image/svg+xml,`-aadressi. Kui sisaldab teksti, CDATA-d või segatud jutumärke, säilitatakse algne struktuur.
- `@webc.site/compile/svgShare.js` eksportib vaikimisi `svgShare(css_map, share)`-i: `css_map` on ressurssivõtmete kaardistus CSS-tekstideni, `share(hash, definition, owner_set)` võtab vastu jagatud SVG-määratluse häši, `--w_<hash>`-muutuja määratluse ja ressurssivõtmete hulga, millele see kuulub. Üksikordse ressursi puhul jääb määratlus selle enda lehtesse; mitme ressursi ühist määratlust edastatakse tagasisidefunktsioonile. Funktsioon kirjutab `css_map`-

### Veakoodid ja konstandid

Importitakse `@webc.site/compile/const.js` failist:

- Numerilised veakoodid: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Režiimikonstandid: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

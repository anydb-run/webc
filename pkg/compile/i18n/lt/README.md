# @webc.site/compile

Naudokite OXC JS analizuoti, eslint-scope importuotiems saitams atpažinti, o MagicString šaltinio kodui perrašyti ir šaltinio žemėlapiams generuoti.

Atlieka tris pagrindines kompiliavimo užduotis: perrašo komponentuose esančius `$i18n` kvietimus, patikrina ir supakuoja `.nt` vertimo terminus į kompaktiškus kalbos paketus, nuskaudo šaltinio kodo santykinius bei trečiųjų šalių pakuočių priklausomybes.

## Naudojimas

Pavyzdys paimtas iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Sveiki,'],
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

## Interfeisas

### i18nFile

Importuokite iš `@webc.site/compile`. Kompiliatorius atpažįsta `$i18n` santykinį importą iš `$i18n/_.js` ir palaiko importavimo aliasus. To paties pavadinimo parametrai arba vietiniai kintamieji vidinėse funkcijose paliekami nepakitę. Makrokomandas galima tiesiogiai kviesti, jos priima vieną rodyklinę funkciją. Bandymas priskirti makrokomandą kitam kintamajam, perduoti kelis argumentus arba naudoti dekonstrukciją sukelia `ERR_MACRO_ARG`. Parametrų pavadinimai turi būti šaltinio žodyne.

- `i18nFile(code, file_path, root, from_lang, options)` funkcijos `code` yra modulio šaltinio kodas, `file_path` – absoliutus modulio kelias, `root` – komponento šaknų katalogas, o `from_lang` – šaltinė kalba. `options` apima `mode`, `manifest` ir `demo_manifest`. `mode` gali būti `dev`, `prod` arba `comp`, o paskutiniai du yra `compileNt` sugeneruoti sąrašai. Jei makrokomandų neįrašyta, grąžinama `undefined`, o kviečiantysis kodas palieka originalų tekstą. Radus makrokomandą grąžinama `{ code, map }`. Nepriklausomų komponentų režime `comp` šaltinio žemėlapis negeneruojamas, todėl `map` yra `null`.
- Kompiliatorius nuo einamojo modulio ieško šaltinio žodyno aukštyn, iki `demo/` arba projekto šaknies. Tą pačią taisyklę taiko ir komponentų įėjimo taškai bei poįrašų pagalbiniai moduliai.
- Plėtros režime `dev` raktų pavadinimai tiesiogiai tikrinami pagal šaltinio žodyną, dekonstruojami pagal raktų pavadinimus, o `i18nDev` automatiškai importuojamas iš `$i18n/dev.js`. Karštasis atnaujinimas leidžia keisti įrašų tvarką. `devLangCode` kompiliuoja tik užklaususius komponentus ir kalbas.
- Gamybos skambučiuose dekonstrukcija atliekama pagal skaitmeninius šaltinio žodyno indeksus. Jei `copy` indeksas yra 0, o `failed` – 2, skambutis `(failed, copy) => …` kompiliuojamas į `({2:failed,0:copy}) => …`.
- Gamybos režime `prod` pagal `manifest` generuojamas `i18nReg`, o pagal `demo_manifest` internetinėms demonstracijoms – `i18nDemo`. Nepriklausomų komponentų režime `comp` naudojamas `i18nComp(import.meta.url, …)`, kad būtų nustatyta komponento savos kalbos paketo vieta.

Iš `@webc.site/compile/intl/compile.js` importuojama kalbų kompiliavimo pagalbinė funkcija:

- `devLangCode(comp_dir, from_lang, lang)`: įskaito komponento šaltinio žodyną ir nurodytos kalbos įrašus, grąžindama plėtros režimo kalbos paketo modulio kodą. Trūkstamą tikslinę kalbą pakeičia šaltinė kalba.
- `compRead(dir, from_lang)`: įskaito visas komponento kalbas ir grąžina `{ keys, lang_li, fb_li, lang_map }`. Jei šaltinio žodyno nėra, grąžinama `undefined`. `keys` yra raktų pavadinimų susiejimas su skaitmeniniais indeksais, o `lang_map` – kalbų susiejimas su žodynų objektais.

### Nepriklausomų komponentų skelbimas

`webc dl` tiesiogiai skaito kiekvieno komponento savus žodynus ir pernaudoja `compAssets` kalbų paketams generuoti, taip išvengiant rekursyvaus skenavimo ir poįrašų įrašų įtraukimo.

Importuokite `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` iš `@webc.site/compile/pub.js`. `code` – skelbtino modulio šaltinio kodas, `comp` – komponento pavadinimas; praleidus, modulis laikomas bendru bloku. `min_css` – į `cssLoad` skambutį įterpiamas stilių tekstas, o `svg_hash_li` – bendrų SVG maišų sąrašas, kurį reikia importuoti modulio pradžioje. Funkcija grąžina perrašytą šaltinio kodo eilutę: santykinius atsisiuntimo kelius pakeičia CDN keliais, įterpia CSS ir bendrus SVG, o importuoto `i18nComp` skambutį nukreipia į `./i18n/<comp>/`.

Globalios komponento numatytosios konfigūracijos laikomos to paties katalogo `default.js` faile. `webc dl` išsaugo redaguojamą šaltinį ir surenka jo priklausomybes, o `webc pub` įėjimą paskelbia kaip `komponento_pavadinimas.default.js` ir sinchroniškai perrašo santykinius importus į `./_.js` bei kitus komponentus.

### Failų ir tipų įrankiai

Importuojama iš `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: vienodai konvertuoja kelią į POSIX formatą su teigiamomis brūkšnelėmis; tuščią eilutę pakeičia į `'.'`.
- `realDir(path_str)`: normalizuoja simbolinių nuorodų išskirtą realų katalogo kelią; jei kelias neegzistuoja, grąžina išskirtą absoliutų kelią.
- `isDir(path_str)`: patikrina, ar kelias egzistuoja ir yra katalogas.
- `isPathIn(parent, child)`: patikrina, ar `child` yra `parent` viduje arba su juo sutampa.
- `dirClean(dir)`: rekursiškai ištrina katalogą ir iš naujo sukuria tuščią katalogą.
- `fileCopy(src, dst)`: sukuria tikslo katalogo tėvą ir nukopijuoja failą.
- `sha(input, len = 12, enc = 'base64url')`: apskaičiuoja apkarpytą SHA-256 maišą.
- `csvSplit(li = [])`: suskaido kableliais atskirtą parametrų sąrašą ir pašalina dublikatus bei tuščius įrašus.
- `pkgVerRead(dir, fallback = '0.1.0')`: įskaito tikslinio katalogo `package.json` versijos numerį.

Importuokite `attrEsc(val)`, `htmlEsc(val)` ir `xmlEsc(val)` iš `@webc.site/compile/escape.js`. Jos atitinkamai koduoja atributų vertes, HTML tekstą ir XML tekstą. Visos trys funkcijos koduoja `&`, `<`, `>` ir `"`; paskutinės dvi taip pat viengubą kabutę pakeičia į `&#39;` arba `&apos;`.

Iš `@webc.site/compile/type.js` importuojami tipų nustatymo funkcijos `isStr(val)`, `isArr(val)`, `isBuf(val)` ir `isObj(val)`. Jos pagal konstruktorius nustato bazinius tipus, nenaudodamos `typeof` ar patikros tarp skirtingų realmų.

### Skenavimo ir AST įrankiai

Importuokite iš `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: grąžina nurodyto katalogo poapakatalogų pavadinimų sąrašą, surūšintą pagal pavadinimą, ignoruojančių elementus, pradedančius tašku.
- `walkFiles(dir, skip_name = '')`: rekursyviai grąžina visus failų kelius po nurodytu katalogu; galima praleisti nurodytų pavadinimų viršutinio lygio elementus.
- `compScan(ui_root)`: skenuoja komponentų katalogus, kuriuose yra `_.js` arba `_.styl`, ir grąžina `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` sąrašą.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: sujungia komponentų ir papildomų katalogų kalbų kodus, grąžina surūšiuotą ir deduplikatuotą sąrašą. `comp_li` gali būti perduotas jau turimas `compScan` rezultatas pakartotiniam naudojimui.

Importuojama iš `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: naudoja oxc ESM analizei, grąžina programos AST; sintaksės klaidos metu išmeta `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: oxc `Visitor` pagrindu peržengia AST; `handlers` indeksuojamas pagal mazgo tipą.

### compileNt

Iš `@webc.site/compile/nt.js` importuojami `compileNt` ir `checkNt`. Katalogų sąrašas perduodamas kaip pirmasis argumentas. Kiekvienas iškvietimas nepriklausomai skaityti konfigūraciją, todėl galima kompiliuoti lygiagrečiai.

`await compileNt(dir_li, options)` nuskenoja `i18n/<kalbė>/_.nt` įrašus nurodytu katalogu ir per [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) bei [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) paverčia juos kalbų paketais:

- `options` galima palikti tuščią. `cwd` numatyta – dabartinis darbinis katalogas, `from_lang` – numatytasis `zh`, `mode` – numatytasis `prod`, `suffix` – numatytasis `.js`.
- `accept(dir)` nusprendžia, ar skenuoti katalogą, prieš į jį įeinant. Pateikus `dict_map`, išanalizuotus žodynus galima išsaugoti katalogo lygmeniu ir panaudoti per tą patį kompiliavimo kartą. Svetainė išteklius pavadina pagal galutinius baitus; nustačius `suffix: null`, praleidžiamas tarpinių failų pavadinimų maišos skaičiavimas.
- Demonstracijos pagal nutylėjimą pradedamos. Norint jas įtraukti, naudokite `include_demo: true`, o kompiliuoti tik demonstracijas – `demo_only: true`. Kompiliuojant tik demonstracijas leistinas atvejis, kai demonstracijų žodyno nėra, – grąžomas tuščias manifestas ir tuščias išteklių sąrašas. Kituose režimuose, jei šaltinio žodyno nerandama, išmetama klaida.
- Generuojami ESM moduliai, HTML kodinimas įtraukiamas pagal poreikį. Kiekvienas `manifest` įrašas apima komponento numerį `id`, raktų į indeksus žemėlapį `keys` ir kalbų sąrašą `lang_li`. Žodyne išlaikomi visi šaltinių kalbos raktai, išdėstyti pagal šaltinio failo tvarką.
- `dev` išvedžia raktų objektus pagal komponentą, palaikydamas žodžių įterpimą ir pertvarkymą šilto atnaujinimo metu. `comp` išvedžia masyvus, skaitomas pagal indeksą, skirtas nepriklausomiems komponentams ir tiesioginiams demonstracijoms. Abiejų failų kelias – `<comp_key>/<lang>.js`.
- `prod` sukuria pagrindinio komponento masyvą pagal kalbas ir naudoja SHA-256 pirmuosius 12 base64url simbolių kaip failo pavadinimą; trūkstami žodžiai automatiškai užpildomi šaltinio kalbos atkaima ir įrašomi į `diag_li`
- Grąžina `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` tikrina komponentų ir demonstracinių žodynus. Nepateikus darbinio katalogo, naudojamas dabartinis katalogas. Nepateikus šaltinės kalbos, tikrinamos visos kalbos; nurodžius – tik ta kalba.

- Privalu, kad kiekviename kalbos kataloge būtų daugiausia vienas `_.nt` failas, raktų pavadinimai atitiktų identifikatorių specifikacijas, o reikšmės būtų tik eilutės arba eilučių masyvai; taip pat patikrinama [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) kintamųjų vietų tinkamumas

### Priklausomybių nuskaitymas ir patikra

Importuoti iš `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` grąžina santykinį kelią, visą modulio pavadinimą, eksportų ir numatytojo eksporto buvimą, taip pat atpažįsta statinius importus, pakartotinius eksportus bei dinamines importacijas, naudojanties eilutes arba šablonus be interpoliacijos.
- `importScan(code, file_path = 'input.js')` – analizuoja statinius `import` ir tiesiogines dinamines `import()` išraiškas, grąžina `{ rel_li, pkg_li }`, automatiškai pašalina dublikatus ir filtruoja įtaisytuosius `node:` bei `bun:` protokolus

Iš `@webc.site/compile/source.js` importuoti `depGraph` ir `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` išvardija vietinius ir išorinius komponentų šaknių katalogus. `alias_root` – katalogas, į kurį nukreipia `@webc.site/ui/`. Simbolinės nuorodos išsaugo loginius kelius projekte.
- `scan(file)` kiekvieno sukūrimo metu tą patį failą analizuoja tik vieną kartą, išsaugo nuorodų ir eksportavimo informaciją bei išlaisvina sintaksinį medį. `expand(spec, follow)` gali papildyti failus, atitinkančius virtualius modulius ir karkaso aliasus.
- `dependencies(dir, demo = false, entry_li = [])` nuskaito katalogą ir papildomas įvesties vietas, grąžindama komponentų katalogų atitikimą tarpiniams keliams. Pagal nutylėjimą praleidžiamas demonstracinių komponentų katalogas, tačiau aiškiai importuoti demonstraciniai failai vis tiek įtraukiami į patikrą.
- Kaskart pasiekus naują katalogą `depWalk` iškviečia `check(dir, chain)`. Rezultatai išdėstyti tvarka, kurioje priklausomybės eina pirmiau. Nuskaitant apimami statiniai importai, pakartotiniai eksportai, dinaminiai importai, išteklių adresai, stilių ir šablonų įtraukimai. Dinaminiai importai, kurie nėra literaliniai, turi būti aiškiai pažymėti kaip įkeliami vykdymo metu.

### SVG išteklių įrankiai

- `@webc.site/compile/svgDataUrl.js` pagal numatymą eksportuoja `svgDataUrl(source)`: suspaudžia paprasto SVG baltuosius simbolius ir kabutes, grąžina `data:image/svg+xml,` adresą, kurį galima tiesiogiai įrašyti į CSS. Turint tekstą, CDATA ar mišrias kabutes išlaikoma pradinė struktūra.
- `@webc.site/compile/svgShare.js` pagal numatymą eksportuoja `svgShare(css_map, share)`: `css_map` yra išteklių raktų į CSS tekstą žemėlapis, `share(hash, definition, owner_set)` priima bendrų SVG apibrėžimų hash, `--w_<hash>` kintamojo apibrėžimą ir priklausančių išteklių raktų aibę. Vieno išteklio pakartotinis naudojimas paliekamas jo stilių lape, kelių išteklių bendri apibrėžimai perduodami atšaukiamajai funkcijai, funkcija perrašo `css_map` vietoje.

### Klaidų kodai ir konstantos

Importuojama iš `@webc.site/compile/const.js`:

- Skaitmeniniai klaidų kodai: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Režimo konstantos: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

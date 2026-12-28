# @webc.site/compile

Koristi se OXC za parsiranje JS-a, eslint-scope za identifikaciju import vezivanja i MagicString za izmenu izvora i generisanje source map-ova.

Обавља три основна задатка компилације: преписује позиве `$i18n` у компонентама, проверава и спакује преводне записе из `.nt` у компактан језички пакет, и скенира релативне и зависности од пакета трећих страна у изворном коду.

## Коришћење

Демонстрација потиче из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Здраво,'],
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

## Интерфејс

### i18nFile

Importuje se iz `@webc.site/compile`. Kompajler prepoznaje relativni import `$i18n` iz `$i18n/_.js` i podržava aliase za import. Parametri ili lokalne promenljive istog imena u unutrašnjim funkcijama ostaju nepromenjeni. Makro se može pozvati samo direktno i prima jednu streličnu funkciju. Dodjela makra drugoj promenljivoj, prosleđivanje više argumenata ili korišćenje dekonstruišućih parametara pokreće `ERR_MACRO_ARG`. Imena parametara moraju biti prisutna u izvornom rečniku.

- U `i18nFile(code, file_path, root, from_lang, options)` vrednost `code` predstavlja izvor modula, `file_path` je apsolutna putanja modula, `root` je korenski direktorijum komponente, a `from_lang` je izvorni jezik. `options` sadrži `mode`, `manifest` i `demo_manifest`; `mode` može biti `dev`, `prod` ili `comp`, pri čemu su posleda dva manifesti koje generiše `compileNt`. Ako makro nije importovan, vraća se `undefined`, a pozivatelj zadržava originalni tekst. Kada se makro uhvati, vraća se `{ code, map }`; u režimu nezavisne komponente `comp` ne generiše se source map, pa je `map` vrednost `null`.
- Kompajler traži izvorni rečnik od trenutnog modula nagaore, sve do `demo/` ili korenskog direktorijuma projekta. Ulazna tačka komponente i pomoćni moduli u poddirektorijumima prate isto pravilo.
- Režim razvoja `dev` direktno validira imena ključeva pomoću izvornog rečnika, dekonstruiše po imenima ključeva i automatski importuje `i18nDev` iz `$i18n/dev.js`. Vruće ažuriranje može menjati redosled stavki. `devLangCode` kompajlira samo traženu komponentu i jezik.
- Produkcijski callback se dekonstruiše po numeričkim indeksima izvornog rečnika. Ako je indeks za `copy` 0, a za `failed` 2, callback `(failed, copy) => …` se kompajlira u `({2:failed,0:copy}) => …`.
- Režim produkcije `prod` generiše `i18nReg` na osnovu `manifest`-a i `i18nDemo` za online demonstraciju na osnovu `demo_manifest`-a. Režim nezavisne komponente `comp` koristi `i18nComp(import.meta.url, …)` da locira sopstveni jezički paket komponente.

Функције за помоћ при компајловању језика увезене из `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: čita izvorni rečnik komponente i stavke za navedeni jezik, vraća kod modula jezičkog paketa za režim razvoja. Kada ciljni jezik ne postoji, koristi se fallback na izvorni jezik.
- `compRead(dir, from_lang)`: čita sve jezike komponente, vraća `{ keys, lang_li, fb_li, lang_map }`; ako nema izvornog rečnika, vraća `undefined`. `keys` je mapiranje imena ključeva na numeričke indekse, a `lang_map` je mapiranje jezika na objekat rečnika.

### Publikacija nezavisne komponente

`webc dl` direktno čita rečnike svake komponente, ponovo koristi `compAssets` za generisanje jezičkih paketa i izbegava rekurentno skeniranje kao i mešanje stavki iz poddirektorijuma.

Importuje se `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` iz `@webc.site/compile/pub.js`. `code` je izvor modula koji se publikuje, `comp` je ime komponente – ako je izostavljeno, tretira se kao deonjki blok, `min_css` je stilski tekst koji se inline-uje u poziv `cssLoad`, a `svg_hash_li` je lista deljenih SVG heševa koje treba importovati na vrhu modula. Funkcija vraća izmenjeni izvorni tekst: relativne putanje download verzije se prepisuju u CDN putanje, ubacuju se CSS i deljeni SVG-ovi, a importovani pozivi `i18nComp` se usmeravaju ka `./i18n/<comp>/`.

Globalna podrazumevana konfiguracija komponente nalazi se u `default.js` u istom direktorijumu. `webc dl` zadržava izvor koji se može urediti i skuplja njegove zavisnosti, dok `webc pub` publikuje ulaznu tačku kao `ImeKomponente.default.js`, istovremeno prepisujući relativne importe ka `./_.js` i drugim komponentama.

### Alati za datoteke i tipove

Увози се из `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: konvertuje u POSIX putanje sa kosom crtom; prazan niz vraća `'.'`.
- `realDir(path_str)`: normalizuje i rešava simlinks, vraća stvarnu putanju direktorijuma; ako putanja ne postoji, vraća rešenu apsolutnu putanju.
- `isDir(path_str)`: proverava da li putanja postoji i da li je direktorijum.
- `isPathIn(parent, child)`: proverava da li se `child` nalazi unutar `parent`-a ili je identičan `parent`-u.
- `dirClean(dir)`: rekurentno briše direktorijum pa ponovo kreira prazan direktorijum.
- `fileCopy(src, dst)`: kreira roditeljski direktorijum odredišta i kopira datoteku.
- `sha(input, len = 12, enc = 'base64url')`: računa presečeni SHA-256 digest.
- `csvSplit(li = [])`: razdvaja listu parametara razdvojenu zarezima, uklanja duplikate i prazne vrednosti.
- `pkgVerRead(dir, fallback = '0.1.0')`: čita verziju iz `package.json` u navedenom direktorijumu.

Importuju se `attrEsc(val)`, `htmlEsc(val)` i `xmlEsc(val)` iz `@webc.site/compile/escape.js`, koji služe za escape vrednosti atributa, HTML teksta i XML teksta. Sve tri funkcije eskapuju `&`, `<`, `>` i `"`; druge dve dodatno eskapuju jednostruku navodnicu u `&#39;` odnosno `&apos;`.

Импортујте функције за проверу типова `isStr(val)`, `isArr(val)`, `isBuf(val)` и `isObj(val)` из `@webc.site/compile/type.js`. Оне одређују основне типове на основу конструктора и не користе `typeof` нити провере преко realm-ова.

### Alati za skeniranje i AST

Importuje se iz `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Враћа листу имена поддиректоријума у наведеном директоријуму, сортираних по имену, прескачући ставке чије име почиње тачком.
- `walkFiles(dir, skip_name = '')`：Рекурзивно враћа путање до свих датотека у наведеном директоријуму, при чему се врхунске ставке наведеног имена могу прескочити.
- `compScan(ui_root)`：Скенира директоријуме компоненти који садрже `_.js` или `_.styl` и враћа листу објеката облика `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Обједињује језичке кодове из компоненти и додатних директоријума и враћа отсортирану листу без дупликата. Као `comp_li` могу се проследити већ постојећи резултати функције `compScan`.

Увезите из `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Парсира ESM помоћу oxc-а и враћа AST програма; у случају синтаксичке грешке баца `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Прелази AST помоћу oxc-овог `Visitor`-а, при чему су `handlers` мапа чији су кључеви типови чворова.

### compileNt

Увезите `compileNt` и `checkNt` из `@webc.site/compile/nt.js`. Листа директоријума иде у први параметар. Сваки позив независно учитава конфигурацију, омогућавајући паралелну компилацију.

`await compileNt(dir_li, options)` скенира уносе `i18n/<језик>/_.nt` у наведеном директоријуму и компилира их у пакете језика преко [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) и [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` се може изоставити. `cwd` подразумевано узима тренутни радни директоријум, `from_lang` подразумевано је `zh`, `mode` подразумевано је `prod`, а `suffix` подразумевано је `.js`.
- `accept(dir)` одлучује да ли ће се скенирати директоријум пре уласка у њега. Прослијеђивањем `dict_map` могуће је по директоријумима задржати већ парсиране речнике за поновну употребу у истој изради. Сајт назива ресурсе према коначним бајтовима; постављањем `suffix: null` прескаче се израчунавање хеша за привремена имена датотека.
- Демонстрације се подразумевано прескачу. Користите `include_demo: true` да укључите демонстрације или `demo_only: true` да компилирате само демонстрације. При компилацији само демонстрација допуштено је да демонстрациони речник не постоји; враћају се празан манифест и празна листа ресурса. У другим режимима, ако изворни речник није пронађен, пријављује се грешка.
- Излаз је ESM модул, са HTML екранирањем уграђеним према потреби. Сваки унос `manifest` садржи број компонента `id`, мапу назива кључева ка индексима `keys` и листу језика `lang_li`. Речник задржава све кључеве из изворних језика, поређане по редоследу изворних датотека.
- `dev` излази објекте назива кључева по компонентама, са подршком за уметање и преуређивање уносека при врућем ажурирању. `comp` за самосталне компоненте и онлајн демонстрације излази низове који се читају по индексу. Датотечне путање за оба јесу `<comp_key>/<lang>.js`.
- `prod` агрегира низове главних компоненти по језику и користи првих 12 карактера base64url SHA-256 хеша као име датотеке; недостајуће ставке се аутоматски попуњавају повратним прелазом на изворни језик и бележе се у `diag_li`
- Враћа `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` проверава речнике компоненти и демонстрација. Ако се радни директоријум изостави, користи се тренутни директоријум. Ако се изворни језик изостави, проверавају се сви језици; ако је наведен, проверава се само тај језик.

- Наметање правила да у каталогу сваког језика постоји највише један `_.nt` фајл, да називи кључева одговарају спецификацији идентификатора и да вредности могу бити само ниске или масиви ниски, те провера важећности променљивих слотова [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Скенирање и провера зависности

Uvoz iz `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` враћа релативну путању, пуно име модула, информације о постојању извоза и о постојању подразумеваног извоза, и препознаје статичке импорт, реизвозе и динамичке импорт који користе строкове или шаблоне без интерполације.
- `importScan(code, file_path = 'input.js')` — анализира статичке `import` изјаве и динамичке `import()` у литералима, враћа `{ rel_li, pkg_li }`, аутоматски уклања дупликате и филтрира уграђене протоколе `node:` и `bun:`

Импортујте `depGraph` и `depWalk` из `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` садржи коренске директоријуме локалних и спољашњих компоненти. `alias_root` је директоријум на који указује `@webc.site/ui/`. Симболичке везе задржавају логичке путање унутар пројекта.
- `scan(file)` анализира исту датотеку само једном при свакој изради, задржава информације о референцама и извозима и ослобађа синтаксичко стабло. `expand(spec, follow)` може допунити датотеке које одговарају виртуелним модулима и алијасима оквира.
- `dependencies(dir, demo = false, entry_li = [])` скенира директоријум и додатне улазне тачке, враћајући мапу директоријума компоненти на посредне путање. Подразумевано прескаче демонстрационе директоријуме, али се демонстрационе датотеке које су експлицитно увезене и даље укључују у проверу.
- Када `depWalk` стигне у нови директоријум, позива `check(dir, chain)`. Резултати су поређани тако да зависности које долазе раније буду наведене прве. Скенирање обухвата статичке увозе, поновне извозе, динамичке увозе, адресе ресурса, стилове и укључивања шаблона. Динамички увози који нису литерални морају бити експлицитно означени као учитавања у време извршавања.

### Алати за SVG ресурсе

- `@webc.site/compile/svgDataUrl.js` подразумевано извози `svgDataUrl(source)`: компримује празнине и наводнике у једноставним SVG датотекама и враћа `data:image/svg+xml,` URL који се може директно унети у CSS. Ако садржи текст, CDATA или мешовите наводнике, задржава се првобитна структура.
- `@webc.site/compile/svgShare.js` подразумевано извози `svgShare(css_map, share)`: `css_map` је пресликавање кључева ресурса у CSS текст, `share(hash, definition, owner_set)` прима хеш заједничке SVG дефиниције, дефиницију променљиве `--w_<hash>` и скуп кључева ресурса којима припада. Када се један ресурс користи више пута, дефиниција остаје у сопственој табели стилова; дефиниције заједничке за више ресурса уступају се колбеку, функција мења `css_map` на месту.

### Кодови грешака и константе

Увози се из `@webc.site/compile/const.js`:

- Бројчани кодови грешака: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Константе режима: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

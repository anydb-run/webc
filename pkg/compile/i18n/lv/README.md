# @webc.site/compile

OXC izmanto, lai parsētu JS, eslint-scope, lai atpazītu iekļaušanas saites, un MagicString, lai pārrakstītu avota kodu un ģenerētu avota karti.

Izpilda trīs galvenos kompilācijas uzdevumus: pārraksta komponentos esošos `$i18n` izsaukumus, validē un iepakoj `.nt` tulkojumu ierakstus kompaktos valodu pakos, kā arī skenē avota koda relatīvās un trešo pušu pakotņu atkarības.

## Izmantošana

Piemērs no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

## Interfeiss

### i18nFile

Iekļauj no `@webc.site/compile`. Kompilators atpazīst `$i18n`, kas tiek iekļauts relatīvi no `$i18n/_.js`, un atbalsta iekļaušanas pseidonimus. Iekšējā funkcijā vienāda nosaukuma parametru vai lokālo mainīgo nosaukumus atstāj neskartus. Makro var izsaukt tikai tieši, un tas pieņem vienu bultas funkciju. Makro piešķiršana citai mainīgajam, vairāku faktiskās argumentu pārnese vai destrukturizētu formālo parametru lietošana izpilda `ERR_MACRO_ARG`. Parametra nosaukumam jābūt esošam avota vārdnīcā.

- `i18nFile(code, file_path, root, from_lang, options)` – `code` ir moduļa avota kods, `file_path` ir moduļa absolūtais ceļš, `root` ir komponentes sakņu katalogs, `from_lang` ir avota valoda. `options` satur `mode`, `manifest` un `demo_manifest`; `mode` var būt `dev`, `prod` vai `comp`, un pēdējos divus ģenerē `compileNt`. Ja makro nav iekļauts, atgriež `undefined`, un izsaucejs saglabā sākotnējo tekstu. Ja makro ir trāpīts, atgriež `{ code, map }`; neatkarīgā komponentes režīmā `comp` avota karte netiek ģenerēta un `map` ir `null`.
- Kompilators meklē avota vārdnīcu no pašreizējā moduļa uz augšu, līdz `demo/` vai projekts saknes katalogam. Komponentes ieejas punkti un palīgmoduļi apakškatalogos seko tādai pašai kārtībai.
- Attīstības režīmā `dev` avota vārdnīca tiek izmantota tieši, lai validētu atslēgu nosaukumus, destrukturizējot pēc atslēgu nosaukumiem, un `i18nDev` tiek automātiski iekļauts no `$i18n/dev.js`. Karsto atjaunošanu var pielāgot ierakstu secību. `devLangCode` kompilē tikai pieprasīto komponenti un valodu.
- Produkcijas atpakaļsaiste destrukturizē pēc avota vārdnīcas skaitliskajiem indeksiem. Ja `copy` indekss ir 0 un `failed` – 2, atpakaļsaiste `(failed, copy) => …` tiek kompilēta kā `({2:failed,0:copy}) => …`.
- Produkcijas režīmā `prod` pēc `manifest` tiek ģenerēts `i18nReg`, un pēc `demo_manifest` – `i18nDemo` tiešsaistes demonstrācijai. Neatkarīgā komponentes režīmā `comp` tiek izmantots `i18nComp(import.meta.url, …)`, lai atrastu komponentes pašu valodu pakotni.

No `@webc.site/compile/intl/compile.js` importētā valodas kompilācijas palīgfunkcija:

- `devLangCode(comp_dir, from_lang, lang)`: izlasa komponentes avota vārdnīcu un noteiktās valodas ierakstus, atgriež attīstības režīma valodas pakotnes moduļa kodu. Ja mērķa valoda nav atrasta, tiek izmantots avota valodas atpakaļejošs risinājums.
- `compRead(dir, from_lang)`: izlasa visu komponentes valodas, atgriež `{ keys, lang_li, fb_li, lang_map }`; ja avota vārdnīca nav, atgriež `undefined`. `keys` ir atslēgu nosaukumu līdz skaitliskajiem indeksiem karte, `lang_map` – valodu līdz vārdnīcas objektu karte.

### Neatkarīgās komponentes publikācija

`webc dl` tieši izlasa katras komponentes pašu vārdnīcu, atkārtoti izmanto `compAssets`, lai ģenerētu valodas pakotnes, un izvairās no rekursīvās skenēšanas un apakškatalogu ierakstu sajaukšanas.

No `@webc.site/compile/pub.js` iekļauj `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` ir publicējamā moduļa avota kods, `comp` ir komponentes nosaukums (ja netiek norādīts, tiek apstrādāts kā kopīgs bloks), `min_css` ir stilu teksts, kas tiek ielīmēts `cssLoad` izsaukumā, `svg_hash_li` ir kopīgo SVG reižu saraksts, kas jāiekļauj moduļa sākumā. Funkcija atgriež pārrakstīto avota koda virkni: pārraksta lejupielādes versijas relatīvos ceļus uz CDN ceļiem, ievieto CSS un kopīgos SVG un novirza iekļautos `i18nComp` izsaukumus uz `./i18n/<comp>/`.

Komponenta globālā noklusējuma konfigurācija tiek uzglabāta tajā pašā kataloga `default.js` failā. `webc dl` saglabā rediģējamu avota kodu un savāc tā atkarības, `webc pub` publicē ieskates punktu kā `komponentesNosaukums.default.js`, sinhroni pārakstot relatīvos importus uz `./_.js` un citiem komponentiem.

### Failu un tipu rīki

Importēts no `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: vienmēr pārvērš uz POSIX ceļu ar slīpo kopsavīdu; tukša virkne atgriež `'.'`.
- `realDir(path_str)`: normalizēts, simbolisko saitu atrisinātais patiešais kataloga ceļš; ja ceļš neeksistē, atgriež atrisināto absolūto ceļu.
- `isDir(path_str)`: nosaka, vai ceļš eksistē un ir katalogs.
- `isPathIn(parent, child)`: nosaka, vai `child` atrodas `parent` iekšpusē vai ir identisks `parent`.
- `dirClean(dir)`: rekursīvi dzēš katalogu, pēc tam veido jaunu tukšu katalogu.
- `fileCopy(src, dst)`: izveido mērķa vecā katalogu un kopē failu.
- `sha(input, len = 12, enc = 'base64url')`: aprēķina nogrieztu SHA-256 rezime.
- `csvSplit(li = [])`: sadala ar komatu atdalītu parametru sarakstu, noņemot dublikātus un tukšas vērtības.
- `pkgVerRead(dir, fallback = '0.1.0')`: izlasa `package.json` versijas numuru no mērķa kataloga.

No `@webc.site/compile/escape.js` importē `attrEsc(val)`, `htmlEsc(val)` un `xmlEsc(val)`, kas attiecīgi paredzēti atribūtu vērtību, HTML teksta un XML teksta aizkodēšanai. Visas trīs funkcijas aizkodē `&`, `<`, `>` un `"`, bet pēdējās divas attiecīgi aizkodē vienkāršo pēdiņu kā `&#39;` un `&apos;`.

No `@webc.site/compile/type.js` importējiet tipu noteikšanas funkcijas `isStr(val)`, `isArr(val)`, `isBuf(val)` un `isObj(val)`. Tās nosaka pamatipus, balstoties uz konstruktoriem, neizmantojot `typeof` un neveicot pārbaudes starp dažādiem realm.

### Skenēšanas un AST rīki

No `@webc.site/compile/scan.js` importē:

- `dirSubList(dir)`：atgriež apakšmapju nosaukumu sarakstu mapē, kas ir sakārtots pēc nosaukuma un kurā ir ignorēti ar punktu sākoši elementi.
- `walkFiles(dir, skip_name = '')`：rekursīvi atgriež visu failu ceļus mapē; var izlaist augstākā līmeņa elementu ar norādīto nosaukumu.
- `compScan(ui_root)`：noskenē komponentu mapes, kurās ir `_.js` vai `_.styl` faili, un atgriež `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` sarakstu.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：apvieno valodu kodus no komponentiem un papildu mapēm un atgriež sakārtotu un no dublikātiem attīrītu sarakstu. `comp_li` var norādīt, lai atkārtoti izmantotu iepriekš iegūtos `compScan` rezultātus.

Importēt no `@webc.site/compile/ast.js`：

- `jsParse(code, file_path = 'input.js', range = false)`：izmanto oxc, lai parsētu ESM, atgriež programmas AST; sintakses kļūdas gadījumā izmet `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：apstaigā AST, izmantojot oxc `Visitor`; `handlers` ir objekts, kura atslēgas ir mezglu tipi.

### compileNt

Importēt `compileNt` un `checkNt` no `@webc.site/compile/nt.js`. Mapju saraksts tiek norādīts kā pirmais parametrs. Katra izsaukuma laikā konfigurācija tiek nolasīta neatkarīgi, tāpēc kompilāciju var veikt paralēli.

`await compileNt(dir_li, options)` noskenē norādītajā mapē esošos `i18n/<valoda>/_.nt` ierakstus un, izmantojot [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) un [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt), tos kompilē valodas paketē:

- `options` var izlaist. `cwd` pēc noklusējuma ir pašreizējā darba direktorija, `from_lang` — `zh`, `mode` — `prod`, `suffix` — `.js`.
- `accept(dir)` pirms ieejas katalogā nosaka, vai veikt skenēšanu. Pārvietojot `dict_map`, var saglabāt jau parsekto vārdnīcu pa katalogiem, lai to atkārtoti izmantotu tajā pašā būvēšanas sesijā. Vietne nosauc resursus pēc to gala baitiem; iestatot `suffix: null`, tiek izlaista starpfailu nosaukumu hešvērtību aprēķināšana.
- Pēc noklusējuma demonstrācija tiek izlaista. Izmantojiet `include_demo: true`, lai iekļautu demonstrāciju, vai `demo_only: true`, lai kompilētu tikai demonstrāciju. Kompilējot tikai demonstrāciju, drīkst trūkt demonstrācijas vārdnīcas; tad tiek atgriezts tukšs saraksts un tukšs resursu saraksts. Citos režīmos, ja avota vārdnīca netiek atrasta, tiek izraisīta kļūda.
- Tiek izvadīts ESM modulis, kas pēc nepieciešamības satur iebūvētu HTML apslāpēšanu. Katrs `manifest` ieraksts satur komponenta numuru `id`, atslēgu nosaukumu kartējumu pret indeksiem `keys` un valodu sarakstu `lang_li`. Vārdnīca saglabā visas avota valodu atslēgas, sakārtotas avota failu secībā.
- `dev` režīmā atslēgu nosaukumi tiek izvadīti kā objekti pēc komponentēm, atbalstot ierakstu ievietošanu un pārkārtošanu karstās atjaunināšanas laikā. `comp` režīmā neatkarīgiem komponentiem un tiešsaistes demonstrācijām tiek izvadīts masīvs, kurā ieraksti tiek lasīti pēc indeksa. Abiem režīmiem failu ceļš ir `<comp_key>/<lang>.js`.
- `prod` režīmā galvenā komponenta masīvi tiek apkopoti pēc valodas, un faila nosaukumam tiek izmantoti SHA-256 pirmo 12 base64url simboli; trūkstošie ieraksti tiek automātiski aizpildīti ar avota valodas vērtībām un reģistrēti `diag_li`.
- Atgriež `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` pārbauda komponentu un demonstrācijas vārdnīcas. Ja darba direktorija tiek izlaista, tiek izmantota pašreizējā direktorija. Ja avota valoda tiek izlaista, tiek pārbaudītas visas valodas; norādot valodu, tiek pārbaudīta tikai tā.

- Prasīgs, lai katras valodas direktorijā būtu ne vairāk par vienu `_.nt` failu, atslēgu nosaukumi atbilstu identifikatoru standartiem, bet vērtības būtu tikai virknes vai virkņu masīvi; turklāt validē [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) mainīgo slota derīgumu

### Atkarību skenēšana un pārbaude

Importēt no `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` atgriež relatīvo ceļu, pilno moduļa nosaukumu, informāciju par esošiem eksportiem un noklusējuma eksporta esamību, un atpazīst statiskos importus, atkārtotos eksportus un dinamiskos importus, kuros izmantotas virknes vai šabloni bez interpolācijas.
- `importScan(code, file_path = 'input.js')`: izanalizē statiskos `import` un literalos dinamiskos `import()`, atgriež `{ rel_li, pkg_li }`, automātiski noņem dublikātus un filtrē iekšējos `node:` un `bun:` protokolus

No `@webc.site/compile/source.js` importēt `depGraph` un `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` uzskaita lokālo un ārējo komponentu sakņu direktorijus. `alias_root` ir direktorijs, uz kuru norāda `@webc.site/ui/`. Mīkstās saites saglabā projektas iekšējos loģiskos ceļus.
- `scan(file)` katras uzbūves laikā to pašu failu analizē tikai vienreiz, saglabājot atsauču un eksporta informāciju, un atbrīvo sintakses koku. `expand(spec, follow)` var papildināt virtuālo moduļu un ietvaru aliasu atbilstošos failus.
- `dependencies(dir, demo = false, entry_li = [])` skenē direktoriju un papildu sākumpunktus, atgriežot kartējumu no komponentu direktorijām uz starpceļiem. Pēc noklusējuma demonstrācijas direktoriji tiek izlaisti, taču tieši importētie demonstrācijas faili joprojām tiek pārbaudīti.
- Katrā jaunā direktorijā `depWalk` izsauc `check(dir, chain)`. Rezultāti tiek sakārtoti tā, lai atkarības stāvētu pirmajā. Skenēšana aptver statiskos importus, atkārtotos eksportus, dinamiskos importus, resursu adreses, stilus un veidņu iekļaujumus. Neliterālos dinamiskos importus nepieciešams skaidri apzīmēt kā ielādējamus darbības laikā.

### SVG resursu rīki

- `@webc.site/compile/svgDataUrl.js` noklusējuma eksports `svgDataUrl(source)`: saspiež vienkārša SVG tukšumus un pēdiņas un atgriež adresi `data:image/svg+xml,`, ko var tieši ierakstīt CSS. Ja SVG satur tekstu, CDATA vai jauktas pēdiņas, sākotnējā struktūra tiek saglabāta.
- `@webc.site/compile/svgShare.js` noklusējuma eksports `svgShare(css_map, share)`: `css_map` ir kartējums no resursu atslēgām uz CSS tekstu; `share(hash, definition, owner_set)` pieņem koplietotās SVG definīcijas reizinājumu, `--w_<hash>` mainīgā definīciju un esošo resursu atslēgu kopu. Ja vienu resursu izmanto atkārtoti, definīcija paliek tā paša stilu lapā; definīcijas, ko koplieto vairāki resursi, tiek nodotas atgriezeniskajai funkcijai. Funkcija vietā pārraksta `css_map`.

### Kļūdu kodi un konstantes

Importēts no `@webc.site/compile/const.js`:

- Skaitliskie kļūdu kodi: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Režīma konstantes: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`

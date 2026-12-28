# @webc.site/compile

Koristite O

Osvršava tri centralna zadatka kompilacije: prepisivanje poziva `$i18n` u komponentama, provjera i pakiranje stavki prijevoda `.nt` u kompaktne jezične pakete te skeniranje ovisnosti o relativnim i trećim paketima u izvornom kodu.

## Korištenje

Primjer dolazi iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Zdravo,'],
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

## Sučelje

### i18nFile

Uvozi se iz `@webc.site/compile`. Kompilator prepoznaje `$i18n` relativno uvezeno iz `$i18n/_.js` i podržava pseudonime za uvoz. Parametri ili lokalne varijable istog imena u unutrašnjim funkcijama ostaju nepromijenjeni. Makro se može izravno pozvati i prima jednu streličastu funkciju. Dodjela makra drugoj varijabli, proslijeđivanje više stvarnih argumenata ili upotreba destrukcijskog obrasca parametara pokreće `ERR_MACRO_ARG`. Imena parametara moraju postojati u izvornom r

- `i18nFile(code, file_path, root, from_lang, options)` – `code` je izvorni kod modula, `file_path` apsolutna je putanja modula, `root` korijenski je direktorij komponente, a `from_lang` izvorni jezik. `options` sadrži `mode`, `manifest` i `demo_manifest`; `mode` može biti `dev`, `prod` ili `comp`, a zadana dva su manifesti koje generira `compileNt`. Ako nema uvezenih makronaredbi, vraća se `undefined`, a pozivatelj zadržava izvorni tekst. Nakon pronalaska makronaredbe vraća se `{ code, map }`; u načinu samostalne komponente `comp` ne generira se preslikavanje izvornog koda, pa je `map` `null`.
- Kompilator od trenutnog modula uzlazno traži izvorni rječnik, sve do direktorija `demo/` ili korijena projekta. Ulazne točke komponenti i pomoćni moduli u poddirektorijima slijede isto pravilo.
- U razvojnom načinu `dev` izvorni rječnik izravno se koristi za provjeru naziva ključeva; dekonstrukcija se vrši prema nazivu ključa, a iz `$i18n/dev.js` automatski se uvozi `i18nDev`. Vruće ažuriranje može mijenjati redoslijed stavki. `devLangCode` kompilira samo traženu komponentu i jezik.
- Produkcijski povratni pozivi dekonstruiraju se prema brojnim indeksima iz izvornog rječnika. Ako je indeks za `copy` 0, a za `failed` 2, povratni poziv `(failed, copy) => …` kompilira se u `({2:failed,0:copy}) => …`.
- Način za proizvodnju `prod` generira `i18nReg` prema `manifest`, a za internu demonstraciju prema `demo_manifest` generira `i18nDemo`. Način za neovisne komponente `comp` koristi `i18nComp(import.meta.url, …)` za lociranje vlastitog jezičnog paketa komponente.

Od `@webc.site/compile/intl/compile.js` uvezena pomoćna funkcija za kompilaciju jezika:

- `devLangCode(comp_dir, from_lang, lang)`: Čita izvorni rječnik komponente i stavke navedenog jezika te vraća kod modula jezičnog paketa za razvojni način. Ako ciljni jezik nedostaje, koristi se izvorni jezik kao rezervna opcija.
- `compRead(dir, from_lang)`: Čita sve jezike komponente te vraća `{ keys, lang_li, fb_li, lang_map }`; ako nema izvornog rječnika, vraća `undefined`. `keys` je preslikavanje naziva ključeva u brojčane indekse, a `lang_map` preslikavanje jezika u objekte rječnika.

### Objava neovisnih komponenti

`webc dl` izravno čita rječnike svake komponente, ponovno koristi `compAssets` za generiranje jezičnih paketa te izbjegava rekurzivno skeniranje i mješanje stavki iz podmapa.

Iz `@webc.site/compile/pub.js` uvozi se `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` je izvorni kod modula koji treba objaviti, `comp` je naziv komponente — ako se izostavi, obrađuje se kao zajednički blok, `min_css` je tekst stila koji se ugrađuje u poziv `cssLoad`, a `svg_hash_li` je popis hashova zajedničkih SVG datoteka koje se uvoze na početku modula. Funkcija vraća preuređeni izvorni kod kao niz: relativne putanje preuzetih verzija zamjenjuje CDN putanjama, ubacuje CSS i zajedničke SVG datoteke te poziv uvoženog `i18nComp` usmjerava na `./i18n/<comp>/`.

Globalne zadane postavke komponente nalaze se u datoteci `default.js` u istom direktoriju. `webc dl` zadržava uredive izvore i prikuplja njihove ovisnosti, dok `webc pub` objavljuje ulaznu točku kao `nazivKomponente.default.js`, istodobno prepisujući relativne uvoze koji upućuju na `./_.js` i druge komponente.

### Alati za datoteke i tipove

Uvozeno iz `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: ujednačeno pretvara putanje u POSIX format s kosom crtom; za prazan niz vraća `'.'`.
- `realDir(path_str)`: normalizira i razrješava putanju stvarnog direktorija nakon obrade simboličkih poveznica; ako putanja ne postoji, vraća razriješenu apsolutnu putanju.
- `isDir(path_str)`: provjerava postoji li putanja i jest li riječ o direktoriju.
- `isPathIn(parent, child)`: provjerava nalazi li se `child` unutar `parent` ili je s njim identičan.
- `dirClean(dir)`: rekurzivno briše direktorij, a zatim ponovno stvara prazan direktorij.
- `fileCopy(src, dst)`: stvara ciljani roditeljski direktorij i kopira datoteku.
- `sha(input, len = 12, enc = 'base64url')`: izračunava skraćeni SHA-256 sažetak.
- `csvSplit(li = [])`: razdvaja popis parametara odvojenih zarezima te uklanja duplikate i prazne elemente.
- `pkgVerRead(dir, fallback = '0.1.0')`: čita broj verzije iz datoteke `package.json` u ciljanom direktoriju.

Iz `@webc.site/compile/escape.js` uvoze se `attrEsc(val)`, `htmlEsc(val)` i `xmlEsc(val)`, koji se koriste za eskapiranje vrijednosti atributa, HTML teksta i XML teksta. Sve tri funkcije eskapiraju `&`, `<`, `>` i `"`, dok posljednje dvije pojedinačne navodnike eskapiraju kao `&#39;` odnosno `&apos;`.

Iz `@webc.site/compile/type.js` uvozite funkcije za provjeru tipova `isStr(val)`, `isArr(val)`, `isBuf(val)` i `isObj(val)`. One prema konstruktorskim funkcijama određuju osnovne tipove, bez upotrebe `typeof` ili provjera između različitih domena.

### Alati za skeniranje i AST

Iz `@webc.site/compile/scan.js` uvoze se:

- `dirSubList(dir)`：Vraća popis imena podmapa u mapi `dir`, poredanih po nazivu, s ignoriranjem stavki koje počinju točkom.
- `walkFiles(dir, skip_name = '')`：Rekurzivno vraća putanje svih datoteka u mapi `dir`, pri čemu se može preskočiti stavka vršnog razine s navedenim nazivom.
- `compScan(ui_root)`：Skenira mape komponenti koje sadržavaju `_.js` ili `_.styl` i vraća popis u obliku `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Spoja jezične kodove iz komponenti i dodatnih mapa te vraća poredan i deduplikirani popis. U `comp_li` mogu se prenijeti već dobiveni rezultati funkcije `compScan` radi ponovne uporabe.

Uvoz iz `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Parsira ESM pomoću oxc-a i vraća AST programa; pri sintaktičkoj pogrešci baca `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Prolazi kroz AST pomoću oxc-ovog `Visitora`, pri čemu su `handlers` ključani tipovima čvorova.

### compileNt

Iz `@webc.site/compile/nt.js` uvoze se `compileNt` i `checkNt`. Popis mapa nalazi se u prvom parametru. Svaki poziv zasebno čita konfiguraciju, pa se kompilacija može obavljati konkurentno.

`await compileNt(dir_li, options)` skenira zapise `i18n/<jezik>/_.nt` u navedenim mapama te ih, uz pomoć [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt), kompilira u jezične pakete:

- `options` se može izostaviti. `cwd` zadano uzima trenutačni radni direktorij, `from_lang` zadano je `zh`, `mode` zadano je `prod`, a `suffix` zadano je `.js`.
- `accept(dir)` prije ulaska u direktorij odlučuje hoće li se on skenirati. Prenošenjem `dict_map` moguće je po direktorijima sačuvati već analizirane rječnike i ponovno ih upotrijebiti tijekom iste izgradnje. Sajt resurse imenuje prema konačnim bajtovima; postavljanjem `suffix: null` preskače se izračunavanje hešova privremenih naziva datoteka.
- Zadano se demonstracije preskaču. Za uključivanje demonstracija upotrijebite `include_demo: true`, a za kompilaciju samo demonstracija `demo_only: true`. Pri kompilaciji samo demonstracija dopušteno je da rječnik demonstracija ne postoji; tada se vraćaju prazan popis i prazan popis resursa. U ostalim načinima pogreška se baca ako izvorni rječnik nije pronađen.
- Ispisuje ESM module i po potrebi uključuje HTML eskapiranje. Svaki unos `manifest` sadrži oznaku komponente `id`, preslikavanje naziva ključeva u indekse `keys` i popis jezika `lang_li`. Rječnik zadržava sve ključeve izvornih jezika, poredane prema redoslijedu u izvornim datotekama.
- `dev` ispisuje objekte s nazivima ključeva po komponentama i podržava umetanje te preuređivanje stavki tijekom vrućeg ažuriranja. `comp` je niz koji se čita po indeksu za zasebne komponente i ispis za internetske demonstracije. Putanje datoteka za oba oblika glase `<comp_key>/<lang>.js`.
- `prod` objedinjuje nizove glavnih komponenti po jezicima i koristi prvih 12 znakova SHA-256 hasha u formatu base64url kao naziv datoteke. Nedostajuće stavke automatski se popunjavaju povratkom na izvorni jezik i bilježe se u `diag_li`
- Vraća `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` provjerava rječnike komponenti i demonstracija. Ako se radni direktorij izostavi, koristi se trenutačni direktorij. Ako se izvorni jezik izostavi, provjeravaju se svi jezici; ako je naveden, provjerava se samo taj jezik.

- Obavezuje da u svakom jezičkom direktoriju postoji najviše jedan `_.nt` datoteka, da nazivi ključeva odgovaraju identifikatorskoj specifikaciji i da su vrijednosti ograničene na string ili niz stringova, te provjerava ispravnost varijabličkih mjesta u [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skeniranje i provjera ovisnosti

Uvoz iz `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` vraća relativnu putanju, potpuno ime modula, postojanje izvoza te postojanje zadanog izvoza, te prepoznaje statičke uvoze, ponovne izvoze i dinamičke uvoze koji koriste stringove ili predloške bez interpolacije.
- `importScan(code, file_path = 'input.js')`: parsira statičke `import` i dinamičke `import()` s literalnim argumentima te vraća `{ rel_li, pkg_li }`; automatski uklanja duplikate i filtrira ugrađene protokole `node:` i `bun:`

Iz `@webc.site/compile/source.js` uvoze se `depGraph` i `depWalk`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` navodi korijenske direktorije lokalnih i vanjskih komponenti. `alias_root` je direktorij na koji upućuje `@webc.site/ui/`. Simboličke poveznice zadržavaju logičke putanje unutar projekta.
- `scan(file)` pri svakoj izgradnji analizira istu datoteku samo jednom, zadržava informacije o referencama i izvozima te oslobađa sintaktičko stablo. `expand(spec, follow)` može dopuniti datoteke koje odgovaraju virtualnim modulima i aliasima okvira.
- `dependencies(dir, demo = false, entry_li = [])` skenira direktorij i dodatne ulazne točke te vraća preslikavanje s direktorija komponenti na međuputanje. Zadano se preskaču direktoriji demonstracija, no izričito uvezene datoteke demonstracija i dalje sudjeluju u provjeri.
- Svaki put kad `depWalk` dođe do novog direktorija, poziva `check(dir, chain)`. Rezultati su poredani tako da ovisnosti dolaze prije. Skeniranje obuhvaća statičke uvoze, ponovne izvoze, dinamičke uvoze, adrese resursa te uključivanja stilova i predložaka. Dinamički uvozi koji nisu literali moraju biti izričito označeni kao učitavanje u vrijeme izvršavanja.

### Alati za SVG resurse

- `@webc.site/compile/svgDataUrl.js` zadano izlučuje `svgDataUrl(source)`: komprimira praznine i navodnike u jednostavnim SVG datotekama te vraća adresu u obliku `data:image/svg+xml,` koju je moguće izravno zapisati u CSS. Ako sadrži tekst, CDATA ili miješane navodnike, zadržava izvornu strukturu.
- `@webc.site/compile/svgShare.js` zadano izlučuje `svgShare(css_map, share)`: `css_map` je preslikavanje ključeva resursa u CSS tekst, a `share(hash, definition, owner_set)` prima hash definicije dijeljenog SVG-a, definiciju varijable `--w_<hash>` i skup ključeva resursa kojima pripada. Ako se definicija ponovno koristi u samo jednom resursu, ostaje u njegovoj vlastitoj tablici stilova; definicije koje dijele više resursa prenose se povratnoj funkciji, a funkcija izravno prepravlja `css_map`.

### Kodevi grešaka i konstante

Uvozeno iz `@webc.site/compile/const.js`:

- Numerički kodevi grešaka: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstante načina rada: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
